# BestMove Chess — Coach Dialogue Bible v2: evidence-first coaching

**A natural, move-specific chess coach with a hardcoded dialogue library.**

This is the dialogue source of truth for Game Review. It is a content library and routing specification, not an engine, and it does not assert that the proposed detectors already exist. The coach speaks to the viewer about their own move or their opponent’s move. The user should feel as though a coach is watching the game with them, not as though every move has been fed through the same three-sentence report generator.

**Library size:** 269 scenario/fallback pools; 624 your-move variants, 591 opponent-move variants, 2,156 shared variants, and 421 modular details (3,792 listed dialogue entries; 3,770 distinct strings across the full library). Shared variants are not counted twice. The v2 additions are tagged; legacy variants require tone and evidence review before use.

## 0. Implementation contract

### Voice and length (v2; overrides earlier voice hints)

- Natural observations must normally describe the selected move's actual board change, consequence, or verified purpose. Personality comes from phrasing, not constant jokes. Do not invent thoughts, intentions, tactical consequences or a lesson when the facts do not support them.
- Target distribution across a completed game: **40% move-specific observations, 25% concrete explanations, 20% educational advice, at most 10% actual humour, 5% generic reactions.** These are target output shares, not a claim about the proportion of stored strings. A serious response may have a human voice without being a joke.
- Tag each selectable variant by primary mode (`OBS`, `EXPLAIN`, `TEACH`, `HUMOUR`, `REACTION`) and required facts. New evidence-first variants are explicitly tagged. Existing untagged strings are retained as a candidate bank; audit and tag them before enabling them under this policy. Old voice descriptions never override the new limit. Do not label every short reaction as humour; actual wordplay, comic metaphors and deliberate sarcasm belong in HUMOUR. Do not let humorous add-ons bypass the quota.
- For N completed reviewed plies, use at most floor(N * 0.10) humorous messages; allocate those slots deterministically to eligible non-critical moves during the game-wide selection pass. No minimum humour quota. Avoid adjacent jokes and humour on decisive losses by default. A short game may have none.
- Routine opening/middlegame target OBS 65%, EXPLAIN 15%, TEACH 10%, HUMOUR up to 5%, REACTION 5%; decisive tactics/errors target OBS 20%, EXPLAIN 40%, TEACH 35%, HUMOUR 0%, REACTION 5%; routine endgame target OBS 65%, EXPLAIN 10%, TEACH 10%, HUMOUR up to 10%, REACTION 5%. These are conditional tuning suggestions, subordinate to evidence and the global cap. “Still on track for mate” counts as OBS only with verified mate continuity. “Nice” is REACTION. Never force a specific claim to satisfy a quota.
- Educational responses should usually identify the concrete feature and then offer a transferable, relevant habit or comparison. Do not lecture on generic principles in a position where they fail. When an important error has a verified cause, avoid a standalone generic grade reaction. On critical moments, permit 2–4 sentences when useful, including the better move and the critical reply; on quiet moves, one line is enough.
- A template is a standalone alternative. EXPLAIN and TEACH can include multiple sentences, but do not append more simply because other motifs match. Optional detail must add a distinct, supported fact. Prefer a complete causal explanation over a list of motifs. Do not repeat the grade unnecessarily.
- Respect both players. Praise the opponent's strong ideas without congratulating the viewer; teach from the opponent's mistakes without mocking them. No jokes about intelligence or identity.

### Perspective and temporal semantics (mandatory)

`viewerColor` is fixed by the selected review perspective; `moverColor` comes from the selected PGN ply. If they match, pick **Your move**; otherwise pick **Opponent’s move**. **Shared standalone pool** may be used by either, after verification. Never use the Your move pool for the opponent, even when a mistake benefits the viewer. Never choose a pool from the sign of an evaluation. If the viewer is unknown, use shared colour-neutral wording or explicitly named White/Black, not “you”. Switching perspective should recompute the actor-specific text. Avoid “we” for opponent-facing praise.

A material event is not the same as a missed opportunity. If the viewer hangs a pawn on ply 30, use prospective wording (“They can take your pawn”). If the opponent actually takes it on ply 31, use the opponent pool for `pawn-lost-actual` (“Zoinks! Your pawn just got stolen!”). If the viewer actually wins an opponent pawn, use the Your move pool (“Yoink! A pawn for you”). A plain capture with adequate compensation is not a free pawn. Use `simple-capture` or `equivalent-trade` instead. The legacy `pawn-win-actual` is merged into `pawn-lost-actual` because both describe the same event from opposite perspectives; do not trigger both.

### Evidence, branches and claims

- Normalize engine scores to the mover’s perspective for grade/outcome comparisons. Keep viewer-relative evaluation separate. Use comparable search limits and scores; mate scores are not centipawns. Calibrate equal/winning/losing bands against the actual review classifier. Do not announce a mathematically forced win merely from a high centipawn score.
- Bind each detected motif to the actor, target colour, board state, branch (`played`, `preferred`, `opponentReply`, or `actualHistory`), and ply offset. A fork by the opponent in the reply is not a fork by the mover. Never describe an unplayed alternative as if it happened. The generic motif rows assume the mover creates the motif unless the criterion explicitly says the mover permits it; if target ownership or beneficiary differs, choose a correctly bound more specific scenario or a neutral line.
- Distinguish actual board facts from hypothetical lines. Use “can”, “if”, “in this line” for unplayed continuations. A PV demonstrates one continuation, not that every legal defence fails. Prove unique moves, forced sequences, perpetual, stalemate and draw claims as required. An engine mate score may support a qualified forced-mate statement if reliable; exact distances and shortest-mate statements require coherent comparable mate scores. Count attacking turns and account for the consumed ply. Use `mate-allowed` for defender errors, `mate-continues` for attacker progress, `mate-delayed` for a longer forced finish, `mate-still-winning` for mate-score loss with winning eval retained, and `missed-mate`/`mate-escaped` when the original forced route is missed. Actual checkmate is a board fact. A mate-net is not necessarily forced mate.
- A sound sacrifice must have verified compensation against credible acceptance and best defence. Do not call a hanging piece brilliant. Material value is net across a comparable horizon, not simply the first capture. A bare capture does not prove net gain. A check does not automatically gain a tempo or improve the position.
- “Only legal move” is different from “only good move”; use legal move count for Forced. “Many good options” requires at least three distinct verified good alternatives. Opening book membership must match position and move; a book exit is not automatically bad. Named mate patterns require exact geometry and actual mate. Claims of repetition and move-count draws must respect board rights and actual termination/claim rules.
- Grade-only templates can be used when the grade is known but no reason is verified. The old workbook’s evidence labels and statuses are retained as hints, not proof that the code supports them. Never invent detector output. Where a template makes a stronger claim than the scenario’s broad criteria, require its own additional proof or suppress it (e.g. unique move, forced capture, exact material, queen trade, shorter mate, specific escape square, result conversion). A template with missing placeholders is ineligible.

### Routing, variety and repetition control

1. If review is incomplete, keep the review gated behind the loading UI; Pending/Unrated copy is diagnostic only until review finishes. If a completed ply has no reliable grade, use Unrated. Do not fabricate grades for unclassified plies.
2. Resolve final board event (mate, actual draw, explicit resignation), then decisive outcome transitions, confirmed catastrophe/mating sequence, high-salience actual material events, verified combined grade+motif, single motifs, contextual phase/outcome overlays, then grade-only fallback. Multiple compatible candidates may compete by salience. Actual capture and earlier error are separate plies. Avoid routine praise if the final grade is adverse.
3. Build eligible pools by perspective and per-variant claims; prefer explicit actor lines (suggest 60–75%) over shared lines. For major moves, choose the most informative applicable scenario, prioritising the causal evidence-first cases in section 17. For routine moves, prefer a concise factual observation when available. Apply the v2 voice budget and per-template evidence gates. Never select a reaction that contradicts mover outcome or grade. For an opponent's accurate winning move, acknowledge it without congratulating the viewer.
4. Select one variant using deterministic seed `(gameId, ply, viewerColor, dialogueLibraryVersion)` plus local diversity scoring. Avoid the same exact line or phrase family in the previous 8–12 plies, avoid repeated openings (e.g. “Nice!”), and avoid near-duplicates on consecutive moves. If context is rare and pool small, relax recency without inventing facts. Store chosen ID per move so navigating back does not change the message; a new perspective may select differently.
5. Optional second or third sentence only when it adds a genuinely different verified fact or a relevant transferable lesson. Example: reaction “Zoinks!” + specific reply “Your opponent can win the queen with {reply}.” Never add two generic assessments or mix the alternative branch with the actual branch. Never turn an ordinary endgame move into a paragraph simply because a lengthy template exists.
6. Track per-template eligibility, selections and fallback counts in debug builds; test mirror perspective, actual vs hypothetical captures, forced-vs-only-good, quiet endgame, near tie, and every mate/draw boundary. No network LLM is needed; the actual engine remains responsible for chess evidence.

### Example selection (not mandatory output)

| Context | Your move | Opponent’s move |
| --- | --- | --- |
| Routine accurate winning endgame | Still winning. Carry on. | They’re still winning with accurate play. |
| Uncompensated pawn actually captured | Yoink! A pawn for you. | Zoinks! Your pawn just got stolen! |
| Pawn loss merely available | Careful! They can take your pawn. | Their pawn is up for grabs if you find the line. |
| Multiple strong moves missed | You had many good moves in this position, but this wasn’t one of them. | Your opponent had plenty of good choices. This was not one of them. |
| Forced mate continues | You’re still on the road to checkmate. | They’re still on the road to checkmating you. |
| Brilliant | What a find! | Credit where it’s due. They found a beauty. |



## 1. Review grades

### `brilliant` · Brilliant

**Criteria:** Displayed grade Brilliant and verified sound sacrifice with sufficient compensation. If classifier awards Brilliant without this evidence, use grade-only fallback, not sacrifice language.

**Grade:** Brilliant. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Your move**
- What a find! You saw past the material.
- You really went for it, and it works!
- You can put that one in the highlights.
- This is why we calculate beyond the first capture.
- Don't let the apparent loss of material fool you.
- This is the sort of move you stop and replay.
- Now we're cooking.
- Fancy seeing you in the highlights reel.


**Opponent’s move**
- That is a brilliant idea from your opponent.
- Credit where it's due. They found a beauty.
- Well, somebody came prepared.
- They found something special there.
- That was an impressive sacrifice from them.
- Their idea is worth a second look.
- Your opponent sees beyond the material.
- Credit to them: the offer is sound.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Now that is an idea!
- A sacrifice with substance.
- Beautiful calculation. The material offer is justified.
- The piece is on offer, but taking it isn't the whole story.
- There's more to this position than the material count.
- {move} deserves a closer look. The compensation makes the offer work.
- What a resource!
- A bold move backed up by the position.
- The material balance tells only half the story here.
- That's a sacrifice worth studying.
- {move}! The idea is worth more than the material offered.
- A very creative solution.
- The offer is sound, not just speculative.
- One for the highlights reel.
- That takes some vision.
- The board has more to say than the scoreboard.
- An excellent example of compensation in action.
- The risk is accounted for in the continuation.
- A terrific find. The sacrifice actually works.
- Material is negotiable when the compensation is real.
- That's chess with imagination and calculation.
- Hold on. That's actually brilliant!
- Well, that escalated beautifully.
- Excuse me while I replay that.
- This move has a plot twist.
- The material accountant is confused. The engine isn't.
- That's a pretty spectacular idea.
- A sacrifice? In this economy? And it works!
- That deserves a little fanfare.
- The board just got interesting.
- Okay, that was clever.
- There is some serious chess happening here.
- That's a very stylish solution.
- Well hello, tactical imagination.
- Didn't see that coming? Neither should anyone stop calculating.
- The piece can go, but the idea stays.
- That is absolutely worth a second viewing.


### `great` · Great

**Criteria:** The game awarded Great. Use a concrete tactical reason if one was found.

**Grade:** Great. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Your move**
- That's the move! You found it.
- Lovely work. That was a big decision.
- You deserve a replay of that one.
- The position called for accuracy and you delivered.
- You found the important move.


**Opponent’s move**
- Your opponent found the important move.
- That's a strong find from the other side.
- They got that one right.
- They read that position well.
- That is an important find from them.
- A strong decision on their side.
- Your opponent deserves credit for that move.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Excellent find!
- That's a significant move.
- Nicely spotted.
- {move} is a standout here.
- Worth remembering this position.
- A particularly strong decision.
- That was an important one to get right.
- Very well found.
- One of the key moments of the review.
- That's a move to be pleased with.
- A great response to the position.
- {move} deserves its highlight.
- That is a very convincing choice.
- Good calculation at an important moment.
- A move worth revisiting.
- There's a lot to like about this decision.
- Very sharp play.
- That gets the job done in style.
- Put a bookmark on this one.
- A strong moment in the game.
- Nicely handled!
- This is a highlight for a reason.
- That's the kind of decision that matters.
- Bingo!
- Now THAT was worth finding.
- A round of applause for {move}.
- The board approves.
- That'll do very nicely.
- There it is!
- Big move energy.
- Excellent timing.
- Put that one in the highlights.
- Very nicely done.
- The good stuff.
- That one's going on the fridge.
- A little moment of chess magic.
- A splendid bit of calculation.
- Love the move, not just the grade.


### `best` · Best

**Criteria:** The played move matches the top choice or is effectively tied with it.

**Grade:** Best. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Your move**
- Bang on.
- Yep, that's your move.
- You and the engine are in agreement.
- That's exactly what was needed from you.
- Nicely done.
- You're doing just fine here.
- You're on the right track.
- A move you can be happy with.
- The engine and you are on speaking terms.
- We'll take that.
- You and the engine agree on this one, more or less.
- Keep it up.
- Keep following that logic.
- Well played; move on.
- Carry on!
- Keep those coming.


**Opponent’s move**
- Your opponent is right on the money.
- They got it.
- No complaints about their choice.
- Your opponent plays it accurately.
- A sensible move from them.
- They keep it tidy.
- They found the right square.
- The engine agrees with their choice.
- Another accurate turn from them.
- They play the position correctly.
- No opening there for you.
- A good bit of chess from the other side.
- That is a solid choice from them.
- They are keeping up the accuracy.
- Their move is difficult to improve on.
- The other side gets a tick.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Right on the money.
- That's the engine's preferred move, or right alongside it.
- Nothing better needed here.
- Nicely played.
- {move} is among the strongest choices.
- Exactly the sort of move the position calls for.
- That works very well.
- A clean choice.
- No meaningful improvement to make here.
- Good judgement.
- Straight to the point.
- The engine likes this one.
- Another strong decision.
- That's as good as it gets in the current search.
- {move} holds up very well under analysis.
- The position has been handled accurately.
- Solid work.
- No need to get fancy.
- An accurate move.
- Well chosen.
- That's the right idea.
- A very sensible decision.
- No significant upgrade in the engine's search.
- This one passes the test.
- A good bit of precision.
- The engine is happy with {move}.
- Hard to improve on that.
- Clean chess.
- That's a keeper.
- {move} does the job.
- Very little to add here.
- Yep.
- That's the one.
- Precisely.
- Lovely stuff.
- Chef's choice.
- No notes.
- That checks out.
- Bingo.
- Approved.
- Not much to discuss. Next!
- That's the ticket.
- Nice and tidy.
- Exactly.
- Works a treat.
- Beautifully ordinary chess.
- Nothing to fix.
- All systems go.
- A good day for {move}.
- Solid as a rook.
- That's a move with its paperwork in order.
- Engine: satisfied.
- No fireworks, just accuracy.
- Tick.
- Very good. Proceed.
- Onwards!
- That'll do.
- Nothing dramatic to report.
- A move of few words.
- That's a perfectly good use of a turn.


### `excellent` · Excellent

**Criteria:** A strong move with only a small gap to the preferred option.

**Grade:** Excellent. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Your move**
- Nicely played. Almost the engine's favourite.
- You don't need to obsess over the tiny difference.
- Pretty sharp work from you.
- Well played. Compare {best} if you're curious.
- A tiny tweak, if you're feeling fancy.


**Opponent’s move**
- A strong choice from your opponent.
- They were very close to the top choice.
- Almost spot-on from them.
- They are a tiny step from the preferred move.
- Your opponent chose a very strong option.
- A good move, with a slightly stronger alternative available.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Very close to the top choice.
- A strong move, even if {best} has a slight edge.
- Nearly spot on.
- Good decision overall.
- {move} is a little behind {best}, but not by much.
- There's a small refinement available.
- The engine has a slight preference for {best}.
- Nothing major to correct.
- A solid choice with room for a tiny improvement.
- The difference here is relatively small.
- Almost the engine's first pick.
- Plenty to like about this move.
- Strong play.
- {move} holds up nicely.
- A minor difference rather than a major error.
- This is still very good chess.
- A fine choice.
- The engine finds a little extra in {best}.
- Close enough to deserve credit.
- Close enough for a small celebration.
- The engine is nitpicking a little.
- Nearly a bullseye.
- Very respectable indeed.
- That'll do nicely.
- Excellent will do!
- The difference isn't worth a dramatic soundtrack.
- Good stuff. Just a little room at the top.
- Not quite the chef's special, but very tasty.
- A strong contender.
- Nothing to write a tragedy about.
- Almost perfect according to the search.
- A little less shiny than Best, still excellent.


### `good` · Good

**Criteria:** A playable move with a modest cost.

**Grade:** Good. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Your move**
- That'll do!
- You can work with that.
- Not bad at all.
- You can build on this.
- We'll survive that decision.


**Opponent’s move**
- Your opponent makes a playable move.
- They have a reasonable idea.
- Nothing alarming about their choice.
- A decent decision from them.
- They have not done anything dramatic here.
- A functional choice from the other side.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Perfectly playable.
- A reasonable choice.
- Not the strongest, but it does enough.
- {best} is worth a look next time.
- Nothing disastrous here.
- A decent move with room for improvement.
- Fair enough.
- {move} is a viable option.
- The engine sees more in {best}.
- A little more precision would help.
- This is still a workable decision.
- There is a stronger option, but this is no catastrophe.
- A sensible move, just not the most accurate.
- The improvement is worth studying, not worrying about.
- Good enough to keep playing.
- A modest opportunity to improve.
- Take a look at {best} before moving on.
- There's a bit more available in the position.
- That'll work.
- Decent!
- It does the job.
- Not bad. Not the best. Not bad.
- Fair play.
- A solid enough turn.
- Could be sharper.
- The engine has another suggestion.
- A perfectly reasonable bit of chess.
- A little room for an upgrade.
- It's fine. Really.
- Not every move has to make the highlights.
- The move is doing enough, even if it could do more.
- A respectable option, not the first pick.


### `book` · Book

**Criteria:** The move matches a recognised opening-book position and entry.

**Grade:** Book. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You're still in the opening book.
- A familiar opening move from you.
- Nothing exotic from you yet.
- We're following opening theory.
- You're still on the book's map.
- We're still on the theory trail.


**Opponent’s move**
- Your opponent is following theory.
- They stick with a known line.
- They haven't left the book here.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Still in familiar territory.
- {move} is a known book move.
- All standard so far.
- This belongs to the {opening}.
- The opening book recognises this position.
- A well-established opening choice.
- Nothing unusual in theory here.
- The {opening} is on the board.
- This is a recognised route through the opening.
- Theory has been here before.
- Still following a known path.
- {move} has precedent in the opening book.
- A familiar opening setup.
- So far, so theoretical.
- On book.
- The opening is unfolding along recognised lines.
- This is established opening material.
- The opening book says hello.
- Nothing new under the chess sun.
- Still following the script.
- The book hasn't closed yet.
- A bit of opening déjà vu.
- The opening theorists know this one.
- The book is open at a familiar page.
- So far, nothing for the opening historians to panic about.
- Another recognised step.
- The {opening} makes an appearance.
- Theory, theory, theory.


### `forced` · Forced

**Criteria:** The mover had exactly one legal choice.

**Grade:** Forced. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- The rules chose this one for you.
- You had precisely one option.
- The board gives you exactly one choice.
- The position makes the decision for you.
- There's your answer.


**Opponent’s move**
- Your opponent had no legal alternative.
- They couldn't play anything else.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- There was no other legal move.
- One option. That's it.
- {move} was compulsory.
- No decision to make here.
- There is only one legal way to proceed.
- Everything else is illegal.
- This isn't a question of preference.
- {move} is the sole legal response.
- No alternatives to compare.
- The only door out.
- The move plays itself, legally speaking.
- Nothing to choose between.
- The rules dictate this move.
- One legal move available.
- No room for improvisation.
- On to the next decision.
- Well, that was a short decision.
- One item on the menu.
- The board has spoken.
- No alternate endings here.
- Nothing to negotiate.
- The rules have made this turn easy to choose.
- No need for a committee meeting.
- Next decision, please.
- All roads lead to the one legal move.
- The legal move list is not very long today.
- A one-option quiz.


### `inaccuracy` · Inaccuracy

**Criteria:** The move gives up a modest edge and there is a meaningful better option.

**Grade:** Inaccuracy. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Your move**
- A small wobble from you.
- You can find a slightly better move here.
- Not quite there, but no disaster.
- The better option was hiding in plain sight, if you look back at the candidates.


**Opponent’s move**
- Your opponent gives up a little ground.
- They could have been a bit sharper.
- A little imprecision from them.
- They leave a little precision on the table.
- A modest concession from them.
- They could have squeezed a bit more out of that turn.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A little less precise than it could be.
- {best} makes a better use of the position.
- Not a disaster, but there's a better option.
- A small opportunity slips away.
- The engine prefers {best}.
- This is a refinement worth learning.
- {move} costs a little ground.
- A modest step in the wrong direction.
- Not quite the most accurate approach.
- Compare {best} before settling on this.
- A small difference with a lesson attached.
- There's still plenty of chess to play.
- The move could have been sharper.
- A slight concession.
- Worth a second look, not a panic.
- Some precision is missing here.
- The position offers something better.
- This is where a little extra calculation helps.
- A small detour from the preferred route.
- The engine finds a more efficient option.
- A tiny wobble.
- Not quite the bullseye.
- Close, but no cigar.
- A minor detour.
- The engine raises one eyebrow.
- A little off the mark.
- Well, there's a slightly better way.
- A small bump in the road.
- Not the end of the world.
- The position had a little more to give.
- This one's more of a paper cut than a disaster.
- A small correction in aisle chess.
- Could use a touch of polish.
- One for the fine-tuning department.


### `mistake` · Mistake

**Criteria:** The grade shows a meaningful loss with a verified reason or reply.

**Grade:** Mistake. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Your move**
- Well, that wasn't the plan.
- You missed an important detail.
- That move costs you a fair bit.
- Time to look at the opponent's reply.
- Not the result you wanted from that move.
- This move is not doing you any favours.
- We may want to revisit that.


**Opponent’s move**
- Your opponent gives you something to work with.
- They overlooked a significant detail.
- A useful opportunity may have opened up for you.
- They have given up more than necessary.
- Their choice deserves a second look.
- A significant slip from your opponent.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- This costs more than it first appears.
- {best} was the stronger decision.
- An important detail was overlooked.
- {reply} is worth examining here.
- This is a meaningful setback.
- The position deserved a more careful look.
- There's a concrete improvement in {best}.
- Rewind this one and compare the options.
- The move gives up too much.
- A costly decision, but a useful lesson.
- This is a moment to recalculate.
- The engine is considerably less happy with {move}.
- The alternative is worth studying carefully.
- Something important changed here.
- Check what the other side can do now.
- A better move was available.
- The position has become more difficult.
- Don't dwell on it; find the difference.
- Well, that wasn't on the wish list.
- The board has filed a complaint.
- A bit of a plot twist, and not the helpful kind.
- Uh-oh.
- That move could use an undo button.
- The engine would like a word.
- Not the most productive use of a turn.
- There were better options on the menu.
- This one needs a second draft.
- A little too much generosity.
- The position deserved a better answer.
- The chess gods are raising an eyebrow.
- Not exactly a five-star decision.
- Oops. Let's see the better move.
- A rather unfortunate turn of events.
- The evaluation is not amused.


### `miss` · Miss

**Criteria:** Displayed grade Miss and a verified significant opportunity for the mover was overlooked; may be win, draw or material resource. Do not assume every Miss loses a win.

**Grade:** Miss. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Your move**
- You had a chance there!
- That was your moment to find {best}.
- The opportunity came and went.
- You had a stronger option here.
- The engine spotted something you didn't play.
- The chance was yours to take.
- If only we'd paused over {best}.


**Opponent’s move**
- They had a chance there, but didn't take it.
- Your opponent overlooks {best}.
- They let the opportunity pass.
- They had an opportunity and let it go.
- The stronger resource went unused by your opponent.
- They did not spot the better line.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The opportunity was there.
- That's a chance gone begging.
- {best} was worth finding.
- The stronger resource went unused.
- This was a moment to take advantage.
- The position offered more than {move} achieved.
- Revisit this position with fresh eyes.
- A missed opportunity rather than a forced choice.
- There was something better on the board.
- {best} is the move to investigate.
- The chance passed by.
- One to add to the training notebook.
- A resource worth learning to recognise.
- The important moment was before this move.
- The engine found a chance that the game didn't take.
- Worth looking beyond the first candidate move.
- A significant opportunity slipped away.
- The better line is the lesson here.
- Let's see what {best} had to offer.
- The opportunity just waved goodbye.
- So close to a useful find.
- A chance went past the window.
- There was a gift on the board.
- Well, that opportunity has left the chat.
- A missed invitation.
- That was the moment!
- The better move was ready and waiting.
- One for the replay button.
- An opportunity with an expiry date.
- There goes that resource.
- That's the one that got away.


### `blunder` · Blunder

**Criteria:** The move causes a major drop in the position.

**Grade:** Blunder. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Your move**
- Zoinks! That one's costly.
- You might want another look at that one.
- Oof. That's a serious setback for you.
- Check the opponent's resources before playing this one again.
- This is why we check the opponent's turn too.


**Opponent’s move**
- Your opponent just made a big error.
- Well, that's quite a mistake from them.
- The other side has given you a major opportunity.
- They have given you a serious opening.
- That is an expensive choice from them.
- The evaluation swings against them.
- They will want to revisit that one.
- Well, their position did not need that.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- That's a major change in the position.
- A very costly move.
- {reply} is the response to study.
- This is one to rewind.
- The evaluation takes a serious hit.
- Something important was missed here.
- A substantial setback.
- {best} was a much stronger choice.
- The position becomes considerably harder.
- The board had a nasty surprise waiting.
- This is a critical mistake.
- A lot of ground disappears with {move}.
- The consequence is much bigger than a small inaccuracy.
- That move needs a closer look.
- An error with serious consequences.
- A difficult moment in the game.
- This is an excellent position to learn from.
- The key is to understand what changed, not just the label.
- That one hurt the position.
- Zoinks!
- Well. That was expensive.
- Oh dear.
- The evaluation graph just developed a cliff.
- The engine is not amused.
- Not quite what the position ordered.
- That is going to need a rewind.
- The board has sent a strongly worded letter.
- Whoops. A costly one.
- That move has a rather unpleasant sequel.
- A moment for the replay button.
- The position has taken a serious hit.
- That was not the move.
- A sudden change of weather on the chessboard.
- Ouch. That costs quite a bit.
- Well, things just got complicated.
- The review has found a big problem.
- The board has delivered its verdict.
- A very expensive detour.
- The engine would like to return this move.
- The position did not appreciate that.
- A lot of trouble from one turn.
- That is a rather large oops.


### `catastrophe` · Catastrophe

**Criteria:** A roughly equal position conceded mate in one to three and the opponent converted in time.

**Grade:** Catastrophe. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Your move**
- Oh no. You went from level to a forced loss, and they found the mate.
- That is the moment your game came undone.
- A short mating sequence, and a very costly decision from you.
- From roughly level to a forced finish for the opponent.
- That's a catastrophic swing. The opponent found the mate.
- Mate appears in {distance}, and the opponent converts.
- The opponent doesn't let this chance go.
- The escape route closes, and the opponent finishes the job.
- Good heavens. That's a forced mate, and the opponent found it.
- The opponent was handed a finish and took it.
- A sudden ending, and not the one you wanted.
- The position went straight from a game to a mating puzzle for the opponent.
- The opponent's mate sequence was the final word.


**Opponent’s move**
- They went from level to a forced mate for you, and you finished it.
- Your opponent handed you the decisive mating chance.
- One major error from them, followed by your accurate finish.
- They gave you a short forced mate and you took it.
- From level to a decisive opportunity for you.
- Their final error made your mating sequence possible.
- The game turned sharply in your favour.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A sudden collapse: mate was conceded and delivered.
- The game changes completely here.
- The position was roughly even. Then came a forced mating sequence.
- A very short route from equality to checkmate.
- This is the decisive error.
- The game turns on one move, and the mating sequence is completed.
- A brutal change of fortune on the board.
- This wasn't just a drop in evaluation. It was a forced mate that actually happened.
- One move changes the whole ending.
- The final sequence starts here.
- The mate in {distance} is no longer theoretical; the game followed it through.
- A position worth reviewing carefully, especially the mating threat.
- Everything changes with {move}.
- A dramatic ending begins at this point.
- The position went from fine to final.
- Well, that took a dramatic turn.
- A very short and unfortunate final chapter starts here.
- The evaluation graph just fell off a cliff.
- From level to lights out on the chessboard.
- That was the last major turning point.
- The mating route went from unavailable to decisive.
- This is the chess equivalent of missing the last exit.
- A spectacularly unfortunate turn.
- That move belongs in the rewind-and-study collection.


### `pending` · Pending

**Criteria:** The move has yet to be reviewed.

**Grade:** Pending. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your move hasn't been reviewed yet.


**Opponent’s move**
- Their move hasn't been reviewed yet.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Still being reviewed.
- The analysis isn't ready for this move yet.
- Waiting for the search to finish.
- No judgement just yet.
- This move is in the analysis queue.
- The engine is working through the position.
- Review pending.
- Give the analysis a chance to settle.
- The grade is not available yet.
- Still checking the continuation.


### `unrated` · Unrated

**Criteria:** The search did not produce a reliable comparison.

**Grade:** Unrated. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- No dependable verdict on your move yet.


**Opponent’s move**
- No dependable verdict on their move yet.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The current search isn't decisive enough to classify {move}.
- More evidence is needed.
- The engine hasn't established a dependable comparison.
- No firm verdict here.
- Better to leave this ungraded than guess.
- The position is available, but the grade isn't reliable.
- The search hasn't settled on a dependable assessment.
- An inconclusive review result.
- This one needs further analysis.


## 2. Choosing a line

### `near-tie` · Two moves effectively tied

**Criteria:** Best and the played move are similarly strong.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You had two similarly strong ways to go.
- Choose between them based on the plans you understand.


**Opponent’s move**
- Your opponent had two similarly strong ways to go.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Either choice is fine here.
- {move} and {best} are nearly interchangeable in strength.
- A case of two good answers.
- The engine has very little between these moves.
- No need to chase a negligible difference.
- Both options hold up well.
- {best} isn't a meaningful upgrade in the current search.


### `better-plan` · The alternative improves the plan

**Criteria:** The preferred move has an independently verified purpose.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your move has a point, but {best} improves the plan.


**Opponent’s move**
- Their idea is reasonable; {best} improves it.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- {best} has a stronger purpose: {bestIdea}.
- Compare the two plans before choosing.
- With {move}, the idea is {playedIdea}. The alternative is {bestIdea}.
- The improvement is in the plan, not just the score.
- {best} gets more out of the position.
- There is a reason the engine favours the alternative.
- Think about what each move is trying to achieve.
- {move} has a purpose, but {best} improves on it.


### `evaluation-only` · The engine prefers another move

**Criteria:** Both scores are available but a concrete mechanism has yet to be identified.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- The search prefers {best} to your move.
- The engine's numbers give us a starting point, not the whole explanation.


**Opponent’s move**
- The search prefers {best} to their move.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The engine prefers {best}, but the exact reason isn't established here.
- The scores favour {best}: {bestEval} versus {eval}.
- There is an evaluation difference without a confirmed tactical explanation.
- Compare the lines rather than inventing a reason for the gap.
- {move} evaluates at {eval} from the mover's perspective.
- A stronger numerical option exists; the mechanism needs more investigation.
- The current search ranks {best} higher.


### `opponent-reply` · A tactical reply swings the line

**Criteria:** The best reply has a detected tactic and the played move incurred a meaningful loss.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Watch what they can do with {reply}.
- The tactical problem begins with the opponent's response.


**Opponent’s move**
- You have a tactical reply to examine: {reply}.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Pay attention to {reply}.
- {reply} is what makes this move costly.
- The reply changes the evaluation significantly.
- The other side has a concrete tactical answer.
- Look one move further: {reply}.
- This is a good reminder to calculate from both sides.
- The reason for the drop is in the reply, not just the move itself.


### `best-preview` · Preview of the engine move

**Criteria:** The user is viewing the candidate line instead of the recorded move.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Try {best} in place of your move.


**Opponent’s move**
- See what would have happened if they played {best}.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Here's the engine's preferred branch.
- Start with {best} and see how it develops.
- This is the alternative, not what happened in the game.
- Follow the sample continuation through {reply}.
- The first move is only the start of the idea.
- Try {best}, then examine {reply} and {followup}.
- Replay this line on its own terms.
- A useful branch to explore.


### `quiet-no-proof` · Quiet position with no clear tactic

**Criteria:** The score is available but there is no specific idea to assert.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- No specific tactic to pin on your move here.


**Opponent’s move**
- No specific tactic to pin on their move here.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Nothing concrete to add beyond the evaluation here.
- A quiet moment in the position.
- The engine puts the position at {eval}.
- The current search doesn't identify a specific tactic.
- No need to manufacture a dramatic explanation.
- This is a position to compare by playing through the lines.
- {reply} is the engine's preferred reply for now.
- Sometimes the best explanation is simply the evaluation.


### `forcing-order` · The order of moves changes the result

**Criteria:** Verify that the same moves in reverse order lose the chance.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You needed to change the order.
- Calculate what happens if you reverse the order.


**Opponent’s move**
- They needed to change the order.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The order matters.
- Same ideas, different timing.
- {best} needs to come first.
- Playing {move} first lets {reply} interfere.
- The sequence is stronger in the other order.
- Don't rush the second move before the first has done its job.
- A lesson in timing rather than a new tactic.


### `only-holds` · Only one move keeps the game level

**Criteria:** Exactly one legal move preserves equal/drawing outcome and all other legal moves worsen it; selected move or alternative must be bound explicitly. Do not imply played move is that move unless it is.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- There is only one way for you to keep this level.


**Opponent’s move**
- They have just one way to hold the balance.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- There is just one way to keep the position level.
- {best} is the sole move that holds.
- Everything else makes the position worse.
- A narrow defensive path.
- Only {best} preserves equality.
- This is a position where accuracy is essential.
- The other legal moves don't achieve the same result.
- One move stands between equality and a worse position.


### `only-wins` · Only one move keeps a winning position

**Criteria:** Exactly one legal move preserves winning outcome; verify all alternatives, bind selected/alternative branch explicitly.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You have one route that keeps the win.


**Opponent’s move**
- They have only one move that keeps their win.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Only {best} keeps the winning advantage.
- A surprisingly narrow route to the win.
- There is one winning choice in the checked alternatives.
- The other options give up the winning edge.
- The position is winning, but precision is essential.
- This is the move that keeps the win alive.
- Don't assume a winning position means every move works.
- {best} is the critical move.


### `bait` · An attractive move has a refutation

**Criteria:** Check the specific tempting move and the reply that refutes it.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Before you grab that, look at {reply}.
- Check the opponent's forcing replies before committing.


**Opponent’s move**
- Their tempting move runs into your {reply}.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Tempting, but look at {reply}.
- There's a catch.
- The attractive idea runs into a concrete refutation.
- {reply} is why the tempting move fails.
- Before taking the bait, calculate the answer.
- The first impression doesn't survive the next move.
- {move} looks promising until the response is on the board.


## 3. Mate and draw

### `mate-delivered` · Checkmate delivered

**Criteria:** The board is checkmate after the played move.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Your move**
- Checkmate! You got there.
- Game over. Well finished!
- And we're done!


**Opponent’s move**
- That's checkmate against you.
- Your opponent finishes the game here.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Checkmate!
- And that's game.
- The king has no legal escape.
- {move} ends it.
- No more moves to calculate.
- That's the finish.
- The final move seals the game.
- Checkmate on the board.
- Game over, by checkmate.
- Nicely completed.
- The king is in check with no legal answer.
- That is the last move.
- The board has reached its conclusion.
- And there it is.
- {move}. Checkmate.
- No escape, no block, no capture that saves the king.
- The final position says it all.
- That's all she wrote, in chess terms.
- The mating position is complete.
- The game ends here.
- That's all, folks.
- Checkmate. Curtain down.
- There it is!
- The board has spoken: checkmate.
- End of the road.
- Game, set, chess.
- The king has run out of options.
- Roll the credits.
- That's a wrap.
- Checkmate has entered the building.
- Final answer: mate.
- And scene.
- The king has no further appointments.
- The last move says it all.
- A final flourish.
- No next move. That's mate.
- Checkmate, plain and simple.
- The game's final punctuation mark.


### `mate-continues` · Mate kept on schedule

**Criteria:** Selected attacker move keeps forced mate and remains on shortest verified schedule after accounting for consumed ply; includes Catastrophe conversion sequence and ordinary mating endgames. Not final mate.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Your move**
- You're still on the road to checkmate.
- You keep the mate on schedule.
- Steady on. You've still got the forced mate.
- Next stop: checkmate, courtesy of you.
- You're getting there.
- Keep going.
- Just keep following the route.
- Keep the sequence rolling.
- More of the same, please.
- Keep following the signs to checkmate.


**Opponent’s move**
- They're still on the road to checkmating you.
- They keep the mating sequence going.
- Their forced finish remains intact.
- They're not letting the mate slip.
- They continue the forced finish.
- Their countdown continues.
- One step closer to mating your king.
- They keep the forced route intact.
- They are still on schedule.
- The mating net against you remains intact.
- They have another step of the finish sorted.
- No missed mate from them here.
- They still have the forced finish.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Still on the road to checkmate.
- Right on schedule.
- One step closer.
- The mating route is intact.
- The finish is getting nearer.
- Still on track.
- No detour needed.
- The sequence continues.
- The mate is still there.
- Another accurate step towards the finish.
- {move} keeps the forced mate intact.
- The countdown continues.
- Closer and closer.
- The forced finish remains on the board.
- Nothing has escaped the calculation.
- The plan is still working.
- The mating sequence stays on course.
- A clean step in the conversion.
- The end is in sight.
- Another move checked off the list.
- Still mate in {distance}.
- The finish hasn't changed course.
- One move at a time.
- No need to overcomplicate the finish.
- The route to mate stays open.
- The next chapter of the same mating sequence.
- The job isn't finished yet, but the path is clear.
- Still heading for the same conclusion.
- The calculation holds.
- Almost there.
- The forced sequence rolls on.
- The shortest route remains intact.
- Quiet or flashy, the finish stays on schedule.
- A precise continuation.
- The checkmate train is still running.
- Next stop: checkmate.
- Still on the itinerary.
- The finish line is getting closer.
- The mate countdown lives on.
- The mating plan remains intact.
- No change of destination.
- Nearly time to wrap up.
- The finish is still in sight.
- One more tick on the checklist.
- The attack is proceeding as planned.
- Nothing to change here.
- The route is still clear.
- That's another step towards the end.
- Still heading for the king's final square.
- The mate is not going anywhere.
- The engine is still counting down.
- Onward to the finish.
- The king's predicament is still unresolved.
- No sudden plot twist.
- The mating sequence stays alive.
- The endgame paperwork is nearly done.
- Another step in the right direction.
- The mating idea survives.
- Still travelling in the right direction.
- The attack is on course.
- No need for a speech here.


### `mate-finish` · Checkmate in a confirmed sequence

**Criteria:** The final mate closes out the game on schedule and is graded Great.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Your move**
- And there's your checkmate!
- You finish the job.


**Opponent’s move**
- Your opponent completes the sequence.
- They deliver the final check.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- And there it is!
- The sequence is complete.
- Right on cue: checkmate.
- That's the finish the calculation promised.
- {move} completes the mating route.
- No loose ends.
- The mate arrives on schedule.
- Everything comes together on the final move.
- A clean conclusion to the sequence.
- From the first move of the attack to the last, the route holds.
- Checkmate, exactly as planned by the line.
- That closes the book.
- The final step lands.
- The mating sequence has reached its destination.
- Job done.
- The finish is confirmed.
- A very tidy ending.
- That's the last piece of the puzzle.
- Destination reached: checkmate.
- And the finish is delivered.
- There goes the final escape.
- The countdown hits zero.
- The mating plan is complete.
- The sequence has arrived right on time.
- That's the end of the route.
- A tidy finish to the attack.
- The mating puzzle has its final answer.
- No more moves to calculate.
- Checkmate, just as the sequence promised.
- Well finished.


### `mate-forced` · A forced mate was found

**Criteria:** Played move preserves or creates a verified positive mate score for mover; distance measured from resulting position for correct side to move.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You've got a forced mate here.


**Opponent’s move**
- Your opponent has a forced mate against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- There is a forced mate here.
- The engine sees a finish.
- Mate in {distance} from the verified position.
- The route is now a mating sequence.
- {move} keeps a forced finish available.
- The king can't escape mate with best defence.
- A forced conclusion is on the board.
- The attack has become decisive.
- The mating line is worth replaying.
- The search has found a forced route to checkmate.
- No need to count material when mate is established.
- The next task is to follow the mate accurately.


### `mate-allowed` · A forced mate is available to the opponent

**Criteria:** The opponent has a verified mate after the played move.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Your move**
- Uh-oh. They have a forced mate now.
- The opponent now has a forced mate.
- The opponent's best play ends in checkmate.


**Opponent’s move**
- Their move gives you a forced mate.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- {reply} begins the mating route.
- The king is in danger that can't be resolved with best play.
- Mate in {distance} is available to the other side.
- The move concedes a forced finish.
- Look at the mating threat before anything else.
- The position now has a concrete mating answer.
- This is a king-safety emergency on the board.
- {move} allows a forced mating sequence.


### `missed-mate` · A forced mate was available but missed

**Criteria:** The preferred line forces mate and the played move drops the chance.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Your move**
- You had a forced mate available, but missed it.


**Opponent’s move**
- They overlooked a forced mate against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A forced mate was available.
- {best} was the mating move to find.
- The mate is no longer forced after {move}.
- The finishing chance goes unused.
- The king gets another opportunity to survive.
- The calculation needed to start with {best}.
- There was a direct route to checkmate in {distance}.
- A missed finish, not necessarily a lost game.
- The priority here was mate rather than material.
- The mating route slipped away.


### `back-rank` · Back-rank mate detail

**Criteria:** Selected move actually delivers back-rank mate; victim king confined on home rank by own pawns/pieces and controlled escapes. If only a threat, use mate-net or mate-allowed.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You caught the king on the back rank.


**Opponent’s move**
- Your king is caught on the back rank.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The back rank is the problem.
- The king's own pawns block its retreat.
- A classic back-rank finish.
- {move} exploits the trapped king.
- No room behind the pawn shield.
- The king can't step off its home rank.
- The back-rank weakness becomes checkmate.
- A useful pattern to remember when the king has no escape square.


### `stalemate` · Stalemate

**Criteria:** The other side is out of legal moves and is outside check.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Oops. You've left their king with no legal move, but no check.


**Opponent’s move**
- They've left you with no legal move, but no check.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- No legal moves, but no check.
- And that's a draw by stalemate.
- The king isn't in check, and the side to move cannot move.
- The game ends without mate.
- Stalemate! The distinction is the absence of check.
- {move} leaves no legal response without checking the king.
- The board is frozen, not checkmated.
- Always check for a legal move before closing out an ending.
- The game is drawn.
- The last available move has disappeared.
- Wait. That's not checkmate.
- Oops, no legal moves, no check.
- The king has nowhere to go, but it isn't in check.
- The game ends with a very different kind of finish.
- Stalemate!
- The final check is missing.
- A draw, not a mate.
- No legal moves left. No check. That's the distinction.


### `board-draw` · Other drawn board outcome

**Criteria:** Use the verified board rule or known draw reason.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your move ends this one in a draw.


**Opponent’s move**
- Their move ends this one in a draw.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The game ends drawn by {drawRule}.
- A draw is confirmed.
- The board rule settles the result.
- No winner here: {drawRule}.
- The game has reached a drawn conclusion.
- The applicable rule is {drawRule}.
- That's the end of the game, with honours even.
- A drawn result rather than checkmate.


### `missed-conversion` · A forced mate was allowed but the attacker let it slip

**Criteria:** Selected attacker move loses an established forced mate OR fails to preserve the shortest route. Use mate-delayed instead when mate remains forced and only distance grows; generic wording must not claim the win vanished.

**Grade:** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You didn't keep the original mating schedule.


**Opponent’s move**
- They didn't keep their original mating schedule.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The original mating schedule has slipped.
- The exact route was not followed.
- The attacker had a forced finish available earlier.
- {reply} changes the expected mating sequence.
- The shortest route is no longer intact.
- A reminder that finding the mate and converting it are different tasks.
- The attacking side lets the original schedule get away.
- Revisit the mating line at the point it diverged.


### `perpetual` · Perpetual check

**Criteria:** Verify a repeatable checking cycle and no way to escape without worsening the result.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You can keep the checks going.
- {side} can use repeated checks to hold.


**Opponent’s move**
- They have a perpetual checking resource against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The checks can keep repeating.
- A drawing resource built out of checks.
- The king cannot escape the cycle without worsening its position.
- The point is the repeatable pattern, not just the first check.
- There is a way to keep the game level by checking again and again.
- Watch how the checking route comes back to {square}.
- Perpetual check is the resource here.
- The attacker has enough checks to maintain the draw.
- A repeatable sequence keeps the position from getting worse.


### `draw-to-win` · A drawn position suddenly becomes winning

**Criteria:** Selected mover makes an error in a level position that gives the non-mover a verified winning chance; use the mover-relative post-move score and correct branch. Do not describe the chance as already converted.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You have given them a winning chance.
- The level position slips away from you.


**Opponent’s move**
- They have given you a winning chance.
- The position has tipped in your favour.


### `win-to-draw` · A winning position slips to a draw

**Criteria:** Verify the position was winning and the reply establishes a draw.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- Your winning advantage has slipped into draw territory.
- The opponent can now hold with accurate play.


**Opponent’s move**
- Their winning advantage has slipped; you can aim to hold.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The winning edge is gone.
- The position returns to draw territory.
- {reply} is the resource that holds.
- This is a big concession, even if no material disappears immediately.
- A win was available; now the game is drawable.
- The result band changes from winning to equal.
- This is why conversion requires precision.


### `mate-net` · A move constricts a king before mate is forced

**Criteria:** Verify escape squares newly covered by mover and do not claim forced mate unless separately proven.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're taking away the king's escape routes.


**Opponent’s move**
- They're tightening the net around your king.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The king's escape routes are shrinking.
- {square} is now covered.
- A little more pressure on the king's space.
- This is about restricting the king rather than assuming mate is forced.
- {move} tightens the net.
- Fewer squares for the king to use.
- The position is becoming more restrictive for the king.
- Look at the escape squares rather than just the checks.


### `smothered-mate` · Smothered mate

**Criteria:** Confirm a knight delivers mate and the victim's own pieces block its escapes.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your knight delivers smothered mate!


**Opponent’s move**
- Their knight smothers your king.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Smothered mate!
- The knight delivers the finish while the king's own pieces block it in.
- The king is surrounded by its own material.
- A classic knight mating pattern.
- {move} is the final knight check the king can't answer.
- The king has no breathing room.
- A beautiful example of a smothered king.
- The knight does the checking; the surrounding pieces do the blocking.


### `ladder-mate` · Ladder mate

**Criteria:** Confirm two long-range pieces take turns cutting off ranks or files.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're working your way up the ladder.


**Opponent’s move**
- They're using the ladder technique against your king.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Another step of the ladder.
- Keep cutting off ranks or files.
- The two long-range pieces work in turns.
- The king is being pushed towards the edge.
- The ladder technique is doing its job.
- One line at a time.
- The mating pattern is taking shape.
- The {pieces} cooperate to narrow the king's space.
- A textbook way to close down the board.
- Keep the barriers connected.


## 4. Tactics and material

### `fork` · Fork

**Criteria:** The moving piece attacks two named targets in the resulting position.

**Grade:** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Two targets for you. Lovely!
- The opponent needs to consider both threats.


**Opponent’s move**
- They have two of your targets under attack.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Two threats for the price of one.
- That's a fork.
- {target1} and {target2} are both under attack.
- The {piece} on {square} is multitasking.
- One piece, two targets.
- {move} makes a double attack.
- Look at the two targets before calculating the response.
- Double trouble.
- Two targets. One very busy piece.
- That is a fork, and not the cutlery kind.
- A two-for-one tactical special.
- The targets have a scheduling conflict.
- {target1} and {target2} are both in the attacker's sights.
- One move, two headaches.
- That's a satisfying bit of geometry.


### `check-fork` · Fork with check

**Criteria:** The mover checks the king while attacking a valuable piece.

**Grade:** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You get the check and another target.
- The opponent must answer the check while accounting for the second threat.


**Opponent’s move**
- You're in check, and they have another target too.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Check first, second target next.
- The king isn't the only target.
- A fork with check is particularly forcing.
- {move} checks the king and attacks {target}.
- The check is what makes this double attack awkward.
- Look beyond the king to {target}.
- Two problems arrive at once.
- Check, with a side order of another threat.
- Two problems, but the king gets priority.
- The check makes this fork particularly awkward.
- The target on {square} is in trouble too.
- A fork that arrives with tempo.
- The king has the first appointment.
- The check is the important extra ingredient.
- One attacker has the king and another target to think about.


### `pin` · Absolute pin

**Criteria:** The piece is lined up in front of its king.

**Grade:** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You've pinned a piece to their king.


**Opponent’s move**
- They've pinned one of your pieces to your king.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The {piece} is pinned to the king.
- That piece cannot legally expose its king.
- A useful absolute pin.
- The king behind the piece is what makes the pin work.
- Look down the line from {square}.
- The pinned piece has restricted movement.
- Moving off that line would put the king in check.
- The king is indirectly limiting its own piece.
- That piece is not going anywhere off the pin line.
- The king is the reason for this very awkward alignment.
- The piece has a king-sized responsibility.
- An absolute pin. Mind the line.
- That defender is tied to the king.
- The piece can't expose its own king to check.
- A little lesson in legal geometry.
- The pin restricts the piece's movement.


### `skewer` · Skewer

**Criteria:** The move checks a king with another valuable target behind it.

**Grade:** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You've lined up their king and a second target.


**Opponent’s move**
- Your king has to respond, and the piece behind it is at risk.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A skewer through the king.
- The king has to answer the check; the piece behind it is also in danger.
- Look at what sits behind the king.
- The {piece} on {square} is the second target.
- The alignment of the pieces is the tactical detail.
- Check comes first, pressure on the rear piece follows.
- Two targets lined up on one ray.
- The king cannot ignore the attack to protect the piece behind it.


### `discovered-attack` · Discovered attack

**Criteria:** Moving one piece uncovers a previously blocked line to a target.

**Grade:** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your move reveals a second attacking piece.


**Opponent’s move**
- They've uncovered an attack against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The move reveals another attacker.
- The real threat comes from behind.
- {move} opens a previously blocked attack.
- Look at the piece that didn't move.
- The {piece} on {square} has a newly opened line.
- One move activates another piece.
- The moving piece clears the way.
- The hidden attack is now visible.


### `discovered-check` · Discovered check

**Criteria:** Moving one piece uncovers a previously blocked line to the king.

**Grade:** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Nice! The check comes from your other piece.


**Opponent’s move**
- They've uncovered a check against your king.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The check comes from a different piece.
- A discovered check!
- {move} uncovers the checking line.
- Watch the ray from {square}.
- Moving the blocker is enough to give check.
- The piece that moves isn't the whole story.
- The king must answer the newly revealed check.
- The attack was waiting behind the moving piece.


### `loose-piece` · Loose piece captured

**Criteria:** The moved piece captures a minor piece or greater, with no immediate recapture on its square.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You've picked up the loose {piece}.
- The opponent cannot recapture on that square immediately.


**Opponent’s move**
- They've picked up your loose {piece}.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A clean capture on {square}.
- The {piece} comes off without an immediate recapture.
- {move} picks up a loose piece.
- A piece is available for the taking.
- This is why loose pieces deserve attention.
- The capture itself is straightforward.
- No immediate capture back on {square}.
- Finders keepers, at least on this square.
- One loose piece, collected.
- The {piece} has left the building.
- A little material shopping trip.
- That piece was available for collection.
- The {piece} is off the board, with no immediate recapture.
- The capture needs no immediate trade back.
- A tidy little pickup.


### `tempo` · Attacking a more valuable piece

**Criteria:** The moved piece creates a new direct threat against the named target.

**Grade:** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You've gained a tempo against {target}.
- The opponent must account for the new threat.


**Opponent’s move**
- They make you account for {target} while improving their position.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The move comes with an attack.
- {target} is now under pressure.
- An active move with tempo.
- The {piece} on {square} attacks a more valuable target.
- {move} asks a question of {target}.
- The move doesn't just change squares; it creates a threat.
- The target is now in the line of fire.


### `simple-capture` · Straight capture

**Criteria:** The move captured a named piece but no stronger tactical claim is available.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You take the {piece}.


**Opponent’s move**
- They take your {piece}.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- {move} takes the {piece}.
- A straightforward capture.
- The {piece} on {square} comes off the board.
- Nothing fancy about the capture itself.
- Now count the possible recaptures.
- A piece changes hands.
- The capture changes the material on the board.
- Don't judge the whole exchange by this move alone.


### `sacrifice-accepted` · Sacrifice has a concrete follow-up

**Criteria:** The accepted sacrifice was verified and has a known continuation.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your offer has a concrete follow-up if accepted.


**Opponent’s move**
- Their offer has a concrete follow-up if you accept.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The idea continues if the offer is accepted.
- After {reply}, look at {followup}.
- The accepted sacrifice has a concrete continuation.
- Taking the {piece} is not the end of the line.
- {followup} explains what the offer is trying to achieve.
- Look past the immediate material change.
- The offer has a follow-up, not just a hope.
- Play through the acceptance before judging it.


### `sacrifice-exposed` · Sacrifice exposes a different piece

**Criteria:** The sacrificed piece is exposed by the move and taken on a different square.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your move exposes a different piece for the idea.


**Opponent’s move**
- Their move exposes a different piece for the idea.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The offered piece is not the one that moves.
- Look at the {piece} on {square} after {move}.
- The move leaves another piece available.
- The sacrifice works through an indirect offer.
- The key material is elsewhere on the board.
- {move} exposes the {piece}; {followup} is the point of the continuation.
- Watch the piece left behind.
- The tactical idea depends on allowing that piece to be taken.


### `sacrifice-checks` · Sacrifice creates a sequence of checks

**Criteria:** The accepted line contains multiple verified checks.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your sacrifice leads to a checking sequence if accepted.


**Opponent’s move**
- Taking their offer leads to a sequence of checks against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Taking leads into a series of checks.
- The checks are the compensation to examine.
- Look at {checks}.
- The king becomes the focus after the offer is accepted.
- A sequence of checks follows the capture.
- Calculate the checks before counting the sacrifice.
- The continuation is forcing in the checked branch.
- The accepted line keeps asking questions of the king.


### `material-loss` · The reply wins material

**Criteria:** A verified line shows a meaningful net material loss over a shared comparison horizon.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Your move**
- Your move permits a material loss in the checked line.
- The trades don't add up in your favour.


**Opponent’s move**
- Their move permits you to win material in the checked line.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The line costs material.
- The loss becomes clear further down the variation.
- Don't stop at {reply}; look at {followup}.
- There is a net material loss in the checked line.
- The material account ends worse than it started.
- The capture sequence is worth counting all the way through.
- The line reveals a real material cost.
- This is more than a temporary exchange of pieces.
- The material accountant is unhappy.
- That line comes with a bill.
- A material deficit appears in the continuation.
- Keep an eye on the last capture, not just the first.
- A rather costly sequence.
- The full variation leaves less material on the mover's side.
- The loss is in the whole sequence.


### `recapture-still-loses` · The recapture fails to recover material

**Criteria:** A recapture occurs on the same square but the line still loses material.

**Grade:** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Your move**
- Even after your recapture, the material count goes against you.


**Opponent’s move**
- Even after they recapture, the material count goes in your favour.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Taking back doesn't make the exchange equal.
- The recapture is only part of the story.
- Count the entire sequence.
- Even after the recapture, {material} material points are lost.
- The pieces come off, but the ledger doesn't balance.
- {followup} doesn't recover everything that was given up.
- A recapture can look reassuring without being enough.
- Finish the calculation before counting the trade as even.


### `trade-then-loses` · An equal trade precedes a real loss

**Criteria:** Queens exchange evenly and a later capture causes the loss.

**Grade:** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Your move**
- The queen trade isn't where you lose material; look later.


**Opponent’s move**
- They lose material later, not in the queen trade itself.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The queen trade isn't the expensive part.
- Look at what happens after the queens come off.
- The later capture is where the loss occurs.
- {followup} is the critical move after the exchange.
- An even trade followed by an uneven outcome.
- The {piece} on {square} is the real issue.
- Don't blame the queen exchange for the later loss.
- The sequence needs to be counted beyond the queen trade.


### `material-gain` · The line wins material

**Criteria:** The engine's continuation ends ahead by at least two material points over the measured horizon.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You come out ahead in material in this continuation.


**Opponent’s move**
- They come out ahead in material in this continuation.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The continuation comes out ahead in material.
- The gain appears further down the line.
- A tangible material payoff.
- By {followup}, the gain is {material} material points.
- Follow the captures to see the advantage.
- The checked variation earns material.
- The sequence, rather than just the first move, produces the gain.
- Count the pieces at the end of the line.
- A little profit on the chessboard.
- The material count likes this line.
- The continuation pays off.
- A successful bit of material accounting.
- That combination brings home the goods.
- There's a real material gain at the end.
- The captures add up nicely.
- A material win in the checked sequence.


### `equivalent-trade` · The pieces trade evenly

**Criteria:** The capture and recapture balance out, with no meaningful material swing in the checked line.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your trade comes out even.


**Opponent’s move**
- Their trade comes out even.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The material balances out.
- An even exchange in the checked variation.
- Neither side wins material through this trade.
- The position changes, but the material count doesn't.
- {move} and {reply} are an even trade.
- Now judge the resulting position, not just the pieces exchanged.
- The captures cancel out materially.
- An even trade can still change the evaluation.


### `hanging-piece` · A move leaves a piece hanging

**Criteria:** Verify a legal profitable capture after the move and rule out compensation.

**Grade:** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You've left the {piece} available for a profitable capture.
- The opponent can take the {piece} without sufficient compensation for you.
- The opponent can help themselves to the {piece}.


**Opponent’s move**
- They've left their {piece} available for you to take.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The {piece} is left hanging.
- {reply} is the profitable capture.
- Look at what {move} leaves unprotected or inadequately defended.
- The piece on {square} is a tactical liability.
- A costly loose piece.
- Check what can be captured after every move.
- The material loss starts with {reply}.
- Uh-oh. The {piece} is on offer for the wrong reasons.
- The {piece} has been left out in the rain.
- That piece needed a little more attention.
- There is a material bill waiting after {reply}.
- The {piece} on {square} is not adequately protected.
- That is an expensive gift to leave lying around.
- A piece left unattended.


### `defender-removed` · Remove the defender

**Criteria:** Identify the defender, target and winning follow-up.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've taken away a crucial guard.


**Opponent’s move**
- They've removed one of your crucial guards.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Take away the guard first.
- The target loses an important defender.
- {move} removes the defender of {square}.
- Now {followup} becomes possible.
- The tactic works by removing the protection.
- One less piece standing in the way.
- The defender is the real tactical target.
- Look at what the captured defender was protecting.


### `deflection` · Deflect a defender

**Criteria:** Verify a forced or strong reply moves a defender away from its job.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're pulling a defender away from its job.


**Opponent’s move**
- They're pulling your defender away from its job.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The defender is pulled away from its job.
- A deflection makes the follow-up possible.
- The {piece} is diverted from {square}.
- {followup} takes advantage of the displaced defender.
- Make the guard leave before exploiting the target.
- The defensive assignment is interrupted.
- The key is moving the defender out of position.
- Watch what the piece can no longer protect.


### `decoy` · Lure a piece onto a square

**Criteria:** Verify that the response places the piece on the tactical target square.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're drawing their piece onto {square}.
- Look at the square the opponent is being invited to occupy.


**Opponent’s move**
- They're drawing your piece onto {square}.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The tactic invites a piece onto the wrong square.
- The target is drawn to {square}.
- {followup} works once the piece arrives there.
- A decoy rather than a direct attack on the final target.
- The destination of the opposing piece is the important detail.
- The response places the {piece} where the tactic works.
- The trap is in the resulting geometry.


### `overloaded-defender` · A defender has two incompatible jobs

**Criteria:** Verify each defensive job and the line where one must be abandoned.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've found a defender that can't do both jobs.


**Opponent’s move**
- Your defender can't do both jobs against their idea.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- One defender, two jobs.
- The {piece} cannot cover both tasks at once.
- The defender is overloaded.
- {target1} and {target2} need the same piece's attention.
- The tactic makes the defence choose.
- Too many responsibilities for one piece.
- Watch which defensive job has to be abandoned.
- The position exploits a conflict between two duties.


### `interference` · Interfere with a line of defence

**Criteria:** Verify that the move blocks a defender from reaching the target.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've cut a defensive connection.


**Opponent’s move**
- They've cut one of your defensive connections.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The defensive line gets interrupted.
- {move} cuts off a useful connection.
- The defender can no longer reach the target along that line.
- {followup} exploits the interruption.
- A piece gets between the defender and its job.
- The tactic is about blocking rather than capturing the guard.
- Look at the connection between {target1} and {target2}.
- The line of defence is no longer intact.


### `zwischenzug` · An in-between move

**Criteria:** Verify an inserted forcing move improves the line before an expected recapture.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Hold the recapture! You've got an in-between move.


**Opponent’s move**
- They've inserted a useful move before the expected recapture.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Wait! There's an in-between move.
- No need to recapture just yet.
- {move} inserts a forcing move first.
- A useful zwischenzug.
- The expected exchange can wait.
- The extra move changes the outcome of the sequence.
- Look for a forcing option before recapturing automatically.
- Timing makes this tactic work.


### `trapped-piece` · A trapped piece

**Criteria:** Check all relevant retreats and whether material is lost in the verified line.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've left their piece with no safe retreat.
- The opponent has no satisfactory way to save that piece.


**Opponent’s move**
- Your piece has no safe retreat in the checked line.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The piece has no safe retreat in the checked line.
- The {piece} on {square} is trapped.
- Its retreat squares are the issue.
- Check every possible exit before calling a piece trapped.
- The available escapes don't solve the tactical problem.
- The piece is running out of board.
- {reply} is the move to examine in the trapping line.


### `double-check` · Double check

**Criteria:** Verify two distinct checkers after the move.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Two checks at once from you!


**Opponent’s move**
- Double check against you. Your king must move.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Double check!
- Two pieces check the king at once.
- The king itself must move.
- {move} creates two simultaneous checks.
- Blocking just one checking line won't do.
- A very forcing kind of check.
- No ordinary interposition can answer both checks.
- The two attackers restrict the legal replies to king moves.


### `clearance` · Clear a square for a piece

**Criteria:** Verify the destination is freed and occupied by a later tactical move.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've made room for the follow-up.


**Opponent’s move**
- They've made room for their follow-up.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Make room first.
- {square} is freed for the next part of the tactic.
- {move} clears the landing square.
- The point is what occupies the square afterwards.
- {followup} uses the space that was opened.
- A clearance tactic.
- The first piece gets out of the way.
- Watch the square, not just the piece that moves.


### `x-ray` · Pressure through a piece

**Criteria:** Verify an actual shared line and its resulting tactical consequence.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your pressure extends through a piece.


**Opponent’s move**
- Their pressure extends through a piece.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The pressure continues through a piece.
- There's a tactical connection along the ray.
- An x-ray attack is the idea.
- Look beyond {target1} towards {target2}.
- The alignment matters even with a piece in between.
- The {piece} on {square} has indirect pressure down the line.
- The second target is the important detail.
- Trace the whole line rather than stopping at the first piece.


### `pawn-breakthrough` · Pawn breakthrough

**Criteria:** Prove that the pawn move or sacrifice produces an unstoppable passer.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your pawn breakthrough creates an unstoppable passer.


**Opponent’s move**
- Their pawn breakthrough creates an unstoppable passer.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The pawns break through.
- A route to an unstoppable passed pawn.
- The blockade is breached.
- The pawn on {square} is the one to follow.
- The pawn sacrifice or advance creates a way through.
- The breakthrough matters more than the first pawn exchange.
- Calculate the resulting passer's path to promotion.
- The pawn structure opens up a decisive route.


## 5. Strategy and special moves

### `castling` · Castling connects king safety and rook activity

**Criteria:** The move is legal castling. A claim of greater safety needs board evidence.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You've castled and repositioned the rook.


**Opponent’s move**
- They castle and reposition their rook.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The king and rook move together.
- Castling gets the rook closer to the action.
- {move} is castling.
- The king leaves its original square.
- A familiar opening manoeuvre.
- The rook gets a new role after castling.
- King and rook reorganised in one move.
- Castling is done; now assess the king's actual safety.


### `development` · Develop a minor piece and control the centre

**Criteria:** A knight or bishop leaves its home rank and gains verified central control.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You've brought a piece into the central fight.


**Opponent’s move**
- They bring another piece into the central fight.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A minor piece joins the game.
- Good central development.
- The {piece} gets into play on {square}.
- Another piece off its starting rank.
- The centre receives more attention.
- {move} develops with central influence.
- The piece now contributes to control of {squares}.
- Developing with a purpose is the idea.


### `pawn-centre` · Claim the centre with a pawn

**Criteria:** A central pawn advances from home and occupies or attacks central squares.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You're staking a claim in the centre.


**Opponent’s move**
- They're staking a claim in the centre.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A pawn stakes a claim in the centre.
- The central squares are the focus.
- {move} adds pawn control to {squares}.
- A useful central presence.
- The pawn becomes part of the fight for the middle.
- The centre is being contested early.
- The pieces now have a central pawn to work around.
- Control of the centre starts with moves like this.


### `open-file` · Rook enters an open file

**Criteria:** The rook changes files and the new file has no pawns.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your rook has found an open file.


**Opponent’s move**
- Their rook has found an open file.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The rook finds an open file.
- No pawns on the {file}-file.
- {move} puts the rook on an unobstructed pawn file.
- The rook gets room to operate.
- Open files are natural homes for rooks.
- The file is the strategic point.
- The rook now has access along the {file}-file.
- Look at the entry squares on this file next.


### `passed-pawn` · Advance a passed pawn

**Criteria:** Confirm no enemy pawn in front on the same or adjacent files.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your passer takes another step.


**Opponent’s move**
- Their passer takes another step.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The passer moves forward.
- Closer to promotion.
- {move} advances the passed pawn.
- No opposing pawn can stop it directly from its own or neighbouring files.
- The pawn reaches {square}.
- One more step for the passer.
- Keep an eye on the promotion route.
- The passed pawn becomes a more advanced threat to deal with.


### `retreat` · Move a piece out of attack

**Criteria:** The moving piece was attacked on its original square and is outside direct attack on the new one.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- You've moved the attacked piece away.


**Opponent’s move**
- They move their attacked piece away.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The attacked piece steps away.
- The {piece} leaves the attacked square.
- {move} gets the piece out of direct attack.
- A sensible moment to relocate.
- From {from} to {square}, away from the attack.
- The destination is not under direct attack.
- Sometimes moving backwards is the useful choice.
- The piece finds a square outside the immediate attack.


### `promotion` · Promotion

**Criteria:** The pawn reaches the back rank and the actual promotion piece is known.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Your move**
- Your pawn made it!


**Opponent’s move**
- Their pawn made it to promotion.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The pawn has made it!
- Promotion on the board.
- {move} brings a new {piece} into play.
- The journey to the back rank is complete.
- The pawn becomes a {piece}.
- A new piece appears on {square}.
- That's the reward for reaching the last rank.
- The pawn's work is finished; the new piece takes over.


### `underpromotion` · Underpromotion is important

**Criteria:** Verify why a queen fails or why another piece improves the line.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've found a better promotion than a queen.


**Opponent’s move**
- They've found a reason not to promote to a queen.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A queen isn't the best promotion here.
- The choice of piece is the clever detail.
- Underpromotion with a concrete purpose.
- {move} chooses a {piece} for a reason.
- Compare this with promoting to a queen.
- The continuation explains why less nominal material can be better.
- {followup} is the payoff for choosing a different piece.
- A reminder that promotion is a choice, not an automatic queen.


### `en-passant` · En passant capture

**Criteria:** Confirm the move flag and use the captured pawn's original square.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've pulled off en passant.


**Opponent’s move**
- They've captured your pawn en passant.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- En passant!
- A special pawn capture.
- {move} takes the pawn that just advanced two squares.
- The captured pawn is removed from {square}.
- The capturing pawn lands on the passed-over square.
- A rare-looking move with a perfectly normal rule behind it.
- This capture is only available immediately after the qualifying pawn advance.
- The pawn is captured as though it had advanced one square.


### `king-safety` · An actual threat is neutralised

**Criteria:** Compare the threatened checks or entry squares before and after the move.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've dealt with the specific threat to your king.
- Good attention to the opponent's idea.


**Opponent’s move**
- They've dealt with the specific threat to their king.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The immediate threat is dealt with.
- {move} takes away the attacking square.
- The king's safety is the priority.
- The attack can no longer use {square} in the same way.
- A defensive move with a concrete purpose.
- The threatening route has been neutralised.
- Covering the right square changes the attack.


### `rook-seventh` · Rook invades the seventh rank

**Criteria:** Verify relative rank and a concrete threat or restriction.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your rook is on the seventh rank.


**Opponent’s move**
- Their rook is on its seventh rank.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The rook reaches the seventh rank.
- A useful invasion by the rook.
- {target} comes under pressure from the seventh.
- The rook gets deep into the opposing position.
- The entry square matters here.
- {move} brings the rook into an active rank.
- The rook is no longer just working from a distance.
- A classic rank for rook activity.


### `rook-behind-pawn` · Rook supports or restrains a passed pawn from behind

**Criteria:** Verify colour, file, relative rank and clear line.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've put your rook behind the passer.


**Opponent’s move**
- They've put their rook behind the passer.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The rook goes behind the passer.
- A useful position for the rook relative to the pawn.
- The rook works along the passed pawn's file.
- {move} lines up the rook behind the pawn.
- The relationship between rook and passer matters.
- The rook has a clear role along that file.
- Behind the passed pawn is the idea.
- A standard rook-and-pawn endgame arrangement.


### `outpost` · Stable outpost

**Criteria:** Verify a protected square without a realistic enemy pawn challenge.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've secured a useful outpost.


**Opponent’s move**
- They've secured a useful outpost.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A stable square for the piece.
- {square} is a useful outpost.
- The {piece} has a foothold that enemy pawns can't readily challenge.
- A piece finds a lasting home.
- {move} establishes the outpost.
- The square is valuable because of its stability.
- Look at how difficult it is to dislodge the piece with a pawn.
- A strategic gain in placement.


### `pawn-structure` · Change the pawn structure

**Criteria:** Verify the exact change and a concrete benefit or cost.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your move changes the pawn structure.
- Pawn moves are difficult to undo, so check their lasting effects.


**Opponent’s move**
- Their move changes the pawn structure.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The pawn structure changes here.
- Look at the new arrangement of the pawns.
- The structural consequence matters beyond the immediate move.
- {move} changes how the pawns support each other.
- Compare the pawn shape before and after the move.
- The pawn on {square} is worth studying in the new structure.
- The position now has a different pawn structure to manage.


### `pawn-break` · Open or threaten a new line with a pawn

**Criteria:** Verify which line actually opens after the credible response.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're challenging the pawn chain.


**Opponent’s move**
- They're challenging the pawn chain.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Time to challenge the pawn chain.
- A pawn break opens possibilities.
- The {file}-file opens in the checked continuation.
- {move} challenges the structure directly.
- The exchange after {reply} changes the lines.
- The pawn move is about opening the position.
- Look at the newly available file after the response.
- The break is more important than the immediate pawn advance.


### `prophylaxis` · Prevent an opponent's specific idea

**Criteria:** Verify the threatened line before the move and its refutation afterwards.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've stopped their idea before it happens.
- The opponent's plan has been accounted for.
- A reminder to ask what the opponent wants next.


**Opponent’s move**
- They've stopped your idea before it happens.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Stop the idea before it happens.
- {move} prevents {threat}.
- A useful preventative move.
- Defence before the threat becomes reality.
- The key is what the other side can no longer do.
- The response to {threat} is built into the move.


### `improve-worst-piece` · Improve a passive piece

**Criteria:** Confirm measurable improvement in mobility or a named useful square.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've given your passive piece a useful job.


**Opponent’s move**
- They've given a passive piece a useful job.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Give the passive piece a job.
- The {piece} gets a more useful square.
- {move} improves the placement of the piece.
- A small repositioning with a practical purpose.
- The piece has more to contribute from {square}.
- Improvement doesn't always require a tactic.
- A useful way to make the pieces work harder.
- Look for the piece that has the least useful role.


### `simplify` · Trade into a favourable ending

**Criteria:** Compare the material and resulting position, rather than treating all trades as good.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're trading into a favourable ending.


**Opponent’s move**
- They're trading into an ending that favours them.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A favourable ending is the goal.
- The trade preserves the advantage.
- Less material, with the edge still intact.
- {move} heads into a favourable ending.
- The resulting position is still good for the mover.
- Simplification works because the advantage survives.
- Judge the ending before making the trade.
- A useful way to reduce the complexity of the position.


## 6. Endgame and game summary

### `opposition` · King opposition

**Criteria:** Verify the pawn-ending geometry and which side has the move.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've taken the opposition.
- The kings face off with the move order in your favour.


**Opponent’s move**
- They've taken the opposition.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The kings are in opposition.
- {move} takes the opposition.
- The other king is the one that must give way.
- King placement decides this moment.
- A classic pawn-ending technique.
- The turn to move is the critical detail.
- Small king moves can have large consequences.


### `king-activity` · Join the endgame with the king

**Criteria:** Verify the king can enter without walking into an actual tactic.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're bringing your king into the endgame.


**Opponent’s move**
- They're bringing their king into the endgame.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Bring the king into the game.
- The king becomes an active piece here.
- {move} brings the king closer to {target}.
- Useful king activity in the ending.
- The king has a job beyond staying safe.
- A step towards the important part of the board.
- The king is getting involved.
- Endgame technique starts with an active king.


### `pawn-race` · Promotion race

**Criteria:** Calculate legal ply order and checks. Verify who queens first and what it changes.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your pawn wins the race in the checked line.


**Opponent’s move**
- Their pawn wins the race in the checked line.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The race to promotion is the point.
- The timing works out in the checked line.
- Count the moves to the back rank.
- {move} wins the promotion race.
- The move order decides which pawn gets there in time.
- The promotion timing is more important than pawn count.
- Don't forget any checks along the way.
- {followup} is the critical timing detail.


### `blockade` · Blockade a passed pawn

**Criteria:** Verify that a specific piece establishes a sustainable block on the advance square.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've blocked the passer's advance.


**Opponent’s move**
- They've blocked the passer's advance.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The passer is blocked.
- The {piece} occupies the advance square.
- A useful blockade on {square}.
- The passed pawn cannot simply advance through the piece.
- Stop the pawn before it gets further.
- The piece takes up a defensive role in front of the passer.
- The pawn needs the blockade removed before progressing.
- A stable barrier against the passed pawn.


### `fortress` · Hold a fortress

**Criteria:** Use a proved defensive setup or a reliable tablebase result.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your defensive setup holds.


**Opponent’s move**
- Their defensive setup holds.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The defensive setup holds.
- No verified way through the fortress.
- The position has a reliable drawing barrier.
- The material balance isn't the whole story.
- {move} preserves the fortress.
- The attacker cannot break through with best play in the verified result.
- A good example of defensive structure outweighing material.
- The important thing is maintaining the setup.


### `zugzwang` · Zugzwang

**Criteria:** Verify that the obligation to move worsens the side's outcome.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've left them with only damaging choices.
- {move} leaves the opponent with only damaging choices.


**Opponent’s move**
- They've left you with only damaging choices.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The obligation to move is the problem.
- Any legal move makes the position worse.
- Zugzwang!
- The side to move would prefer to pass.
- The turn itself is the tactical disadvantage.
- Sometimes having to move is the worst part of chess.
- Every legal continuation gives something up.


### `tablebase` · Exact endgame result

**Criteria:** Use a legal tablebase result for the position, with applicable draw rules.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your move preserves the tablebase result.


**Opponent’s move**
- Their move preserves the tablebase result.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The ending has an exact result: {result}.
- The tablebase confirms the outcome.
- {move} preserves the known result.
- No approximation needed for this supported position.
- The ending is solved under the applicable rules.
- Best play leads to {result}.
- The tablebase is the reference here.
- This is an exact endgame verdict, not a centipawn estimate.


### `summary-turning-point` · Review highlight with the largest competitive swing

**Criteria:** Verified largest competitive swing from an undecided position; selected move is the swing event. Attribute mover correctly.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your move marks the biggest swing of this game.


**Opponent’s move**
- Their move marks the biggest swing of this game.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- This is the game to rewind at {move}.
- The biggest swing happens here.
- A key moment in the review.
- {move} changes the balance more than the other undecided moments.
- The result takes a major turn here.
- This is the review's most important swing.


### `summary-conversion` · Winning advantage converted

**Criteria:** Verify the lead stayed winning through the final stretch.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You kept the winning advantage through the finish.


**Opponent’s move**
- They kept the winning advantage through the finish.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The winning edge stayed intact through the finish.
- A clean conversion of the advantage.
- The final stretch preserves the win.
- Getting ahead is one thing; staying ahead is another.
- The winning side kept the result on track.
- The advantage was converted without giving it back.
- Study how the winning position was maintained.


### `summary-comeback` · A losing position recovered

**Criteria:** Verify which side was losing and the specific move that reversed the result.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've recovered from a losing position.


**Opponent’s move**
- They've recovered from a losing position.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The game turns back around here.
- A major change of fortune.
- The earlier disadvantage no longer decides the result.
- {move} marks the recovery.
- The comeback is the story of this stretch.
- A reminder to keep looking for resources in difficult positions.
- This is where the losing side finds a way back.


### `summary-repeated-theme` · Several important moments share a detected motif

**Criteria:** Link exact move numbers and the same verified motif.

**Grade:** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your move belongs to a pattern worth revisiting.


**Opponent’s move**
- Their move belongs to a pattern worth revisiting.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The same idea appears several times.
- Compare {move1} and {move2}.
- A recurring pattern worth practising.
- {motif} is a theme in this game.
- These positions share a tactical or strategic mechanism.
- Study the common idea, not just the individual moves.
- One theme links these important moments.
- The repeated pattern makes a useful training target.


## 7. Combined explanations

### `brilliant-perpetual` · Brilliant sacrifice secures perpetual check

**Criteria:** Displayed Brilliant grade, sound material offer with a verified repeatable checking route after acceptance and a supported draw against best defence. Require all credible alternatives to acceptance to be no worse than the appropriate baseline for the sacrificer. Do not say that accepting is forced unless proved; do not claim a rescue from a losing position unless a distinct prior history position was losing. Do not use if the move throws away a verified win. The checking side must be the mover. An engine score near zero and a few checks alone do not prove perpetual.

**Your move**
- [OBS] You've found a perpetual check by offering your {sacPiece}.
- [OBS] The material offer is backed by a repeatable checking sequence.
- [OBS] Your opponent can take the {sacPiece}, but the checking resource remains.
- [EXPLAIN] If they accept with {accept}, you have {checkSequence}. Their king cannot escape the verified checking cycle without conceding a worse result.
- [EXPLAIN] {move} offers your {sacPiece}. In the acceptance line, {cycleLine} is how you preserve the draw.
- [EXPLAIN] The compensation for the {sacPiece} is a draw, rather than winning the material back. {checkSequence} is the critical idea.
- [EXPLAIN] Your {checkingPiece} can return to {cycleSquare}, and the same checking pattern becomes available again.
- [TEACH] This is a useful defensive pattern: when you're considering a sacrifice, look for repeatable checks as well as material recovery.
- [TEACH] {move} works because the checks survive the acceptance. When calculating a similar sacrifice, check how the opponent can break the cycle before calling it perpetual.
- [TEACH] The important thing isn't just the first check. Follow {cycleLine} and look for the point where the position repeats.
- [TEACH] You don't have to win material for a sacrifice to be sound. Here the drawing resource is enough.
- [REACTION] Excellent resourcefulness.

**Opponent’s move**
- [OBS] Your opponent has offered a {sacPiece} to obtain perpetual check.
- [OBS] The material is available, but so is their checking resource.
- [OBS] They have found a way to keep the position drawable through checks.
- [EXPLAIN] If you accept with {accept}, your opponent can play {checkSequence}. The checking cycle is the compensation for the offer.
- [EXPLAIN] {move} is more than a material offer. After {accept}, {cycleLine} is the drawing continuation they have available.
- [EXPLAIN] Their {checkingPiece} can return to {cycleSquare}; taking the offered piece does not eliminate the recurring checks.
- [EXPLAIN] The {sacPiece} is available to take, but the verified acceptance line gives you no way to improve on a draw against their checks.
- [TEACH] Before accepting a sacrifice, calculate the checks the other side gets afterwards. Here {checkSequence} is what you need to examine.
- [TEACH] A material advantage isn't enough if your king cannot escape a checking cycle. Study {cycleLine} before deciding whether to accept.
- [TEACH] The useful lesson from their move is that a sacrifice can be justified by a draw, not just a material gain or checkmate.
- [TEACH] Compare the acceptance with the best decline, if one exists. Do not count the extra piece before checking the resulting position.
- [REACTION] A very resourceful find from your opponent.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [OBS] A sound offer with perpetual check as compensation.
- [OBS] The checking sequence preserves the draw after acceptance.
- [EXPLAIN] {cycleLine} shows why the offered material is not a straightforward gain.
- [EXPLAIN] The important feature is the recurring position, not the number of checks in isolation.
- [TEACH] To verify perpetual check, examine the king's legal alternatives and any interpositions or captures that could break the cycle.
- [TEACH] When assessing a sacrifice, compare the resulting game outcome, not just the material count.
- [TEACH] Calculate the complete cycle before deciding whether the sacrifice works.

### `brilliant-counterplay` · Counterattack

**Criteria:** Confirm the exposed piece was previously defensible and the counterattack compensates.

**Grade:** Brilliant. **Evidence:** sacrifice, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Your move**
- Your counterattack makes the offer work.


**Opponent’s move**
- Their counterattack makes the offer work.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Forget the hanging piece for a second. Look at the counterattack!
- A threat answered with a better resource.
- {followup} is the twist in this story.
- The exposed {piece} is not the whole picture.
- The compensation comes from active counterplay.
- That's a bold way to turn the tables.
- The piece may be taken, but the counterattack makes the offer sound.
- The real point of {move} lies in the response it sets up.


### `brilliant-exchange-position` · Exchange sacrifice

**Criteria:** Verify durable positional compensation and the most natural acceptance.

**Grade:** Brilliant. **Evidence:** sacrifice, position. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Your move**
- You've traded the exchange for real positional compensation.


**Opponent’s move**
- They've offered the exchange for real positional compensation.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A rook is worth five points, but a position isn't a receipt.
- The exchange goes; the compensation stays.
- {advantage} makes the investment worthwhile.
- A remarkably creative way to improve the position.
- This exchange sacrifice has a genuine positional foundation.
- The material deficit is justified by the lasting benefits.
- A move for the positional chess enthusiasts.
- Look beyond the rook and minor piece imbalance.


### `great-only-draw` · Only drawing move

**Criteria:** All legal alternatives must be compared or the drawing route proved.

**Grade:** Great. **Evidence:** all-roots, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Needs stronger verification.

**Your move**
- You found the only move that holds!
- There was exactly one way to hold, and you found it.
- The drawing resource is easy to appreciate once you see {followup}.


**Opponent’s move**
- They found the only move that holds.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Found the escape hatch!
- That is a tremendous save.
- {move} keeps the draw within reach when the other moves don't.
- One narrow path to safety. Nicely navigated.
- The position demanded precision.
- A well-earned half-point opportunity.


### `great-defence` · Difficult defence

**Criteria:** Verify the threat and the line defeating it.

**Grade:** Great. **Evidence:** line, threat. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Your move**
- You've put out the fire. Excellent defence.
- That's how you put out a fire.
- The defence makes sense once you follow {reply} and {followup}.


**Opponent’s move**
- They've neutralised your threat. Excellent defence.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The threat of {threat} is dealt with.
- A very important defensive find.
- {move} addresses the real problem.
- The attack meets a properly calculated answer.
- Nice! The defensive line holds together.
- Not all great moves involve attacking.


### `great-exploit` · Punishing an error

**Criteria:** Displayed Great; preceding opponent move created an opportunity and selected move exploits it. Verified history and line.

**Grade:** Great. **Evidence:** history, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Needs game-history evidence.

**Your move**
- You spotted their error and made it count.
- An invitation from the opponent, gladly accepted.
- You spotted the opportunity just in time.


**Opponent’s move**
- They spotted your error and made it count.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- That's how to punish an error.
- The previous move opened a window and {move} uses it.
- Good eye. That chance wasn't there a move ago.
- A terrific response to the change in the position.
- The opportunity didn't go unnoticed.
- The follow-up is {followup}; the previous mistake made it possible.


### `great-mate-sequence` · Mating sequence

**Criteria:** Verify the shortest attack and that the move preserves it.

**Grade:** Great. **Evidence:** mate, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Your move**
- You're keeping the shortest mate on track.
- Keep going; the mate is still there.


**Opponent’s move**
- They keep the shortest mate against you on track.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Still on the express train to checkmate.
- The attack stays on schedule.
- One step closer. Excellent.
- The shortest mating route survives {move}.
- No detours on this one.
- The finish is coming together nicely.
- That's exactly the precision the mating sequence needs.


### `miss-perpetual` · Perpetual checks

**Criteria:** Verify the checking route and an independently supported draw outcome.

**Grade:** Miss. **Evidence:** checks, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You had a perpetual available.


**Opponent’s move**
- They had a perpetual available against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The checking carousel was available!
- A useful perpetual goes begging.
- The checks could have kept coming.
- {best} keeps the king busy and the game level.
- The drawing loop was worth looking for.
- The missing resource is a recurring check, not a material win.
- There was a way to keep the attack going.
- A chance to repeat the position slips away.


### `miss-tactical` · Winning tactic

**Criteria:** The alternative must show a material gain on a comparable line.

**Grade:** Miss. **Evidence:** line, material. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You missed a material-winning tactic.


**Opponent’s move**
- They missed a material-winning tactic against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The {piece} was there for the taking!
- A material-winning tactic went unnoticed.
- {best} is the move to put under the microscope.
- There was a concrete payoff on {square}.
- The tactic was available, but it wasn't played.
- That was an opportunity to collect some material.
- Rewind and find the capture in the better line.
- A missed tactical chance, worth practising.


### `miss-drawing` · Draw resource

**Criteria:** Verify a meaningful outcome drop and the defensive alternative.

**Grade:** Miss. **Evidence:** line, draw. **Voice:** Dry humour or concern; no personal insults. **Status:** Limited detector or supported combination.

**Your move**
- You let the drawing resource slip.


**Opponent’s move**
- They let their drawing resource slip.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- There was still a lifeline.
- The drawing resource went unused.
- {best} offers a better defensive outcome.
- A chance to hold slipped through the net.
- This position had more resistance in it.
- Don't write off a difficult position before checking its resources.
- The alternative gives the defender something to work with.
- One to revisit for defensive training.


### `miss-endgame` · Endgame transition

**Criteria:** Compare the actual ending with the ending after the alternative.

**Grade:** Miss. **Evidence:** line, position. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You had a stronger endgame transition available.


**Opponent’s move**
- They had a stronger endgame transition available.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- There was a better ending on offer.
- The transition is the missed opportunity here.
- {best} takes the game towards a more favourable ending.
- The right ending can be worth more than a flashy move.
- A chance to make {advantage} count went unused.
- Compare the two resulting endings.
- The opportunity was in the change of position, not necessarily a tactic.
- That endgame was worth aiming for.


### `blunder-royal-fork` · Royal fork

**Criteria:** The opponent must be able to fork king and queen legally.

**Grade:** Blunder. **Evidence:** motif, material. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- Your king and queen are vulnerable to a fork.


**Opponent’s move**
- They've allowed you to fork their king and queen.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The royal family is having a terrible day.
- Uh-oh. King and queen, meet the fork.
- The check gets priority; the queen pays the bill.
- {reply} is a royal fork.
- That's a fork with a particularly expensive second target.
- The king has to answer the check while the queen is under threat.
- The queen on {square} is the material cost in this line.
- A classic king-and-queen fork worth recognising next time.


### `blunder-overload` · Overloaded defender

**Criteria:** Verify both defensive jobs and the failing reply.

**Grade:** Blunder. **Evidence:** motif, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You've asked one defender to do too much.


**Opponent’s move**
- They've asked one defender to do too much.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- One defender, two jobs, no good options.
- That piece needs a second pair of hands.
- The {piece} can't keep both targets safe in this line.
- {target1} and {target2} compete for the same defender.
- The defence has been stretched beyond its capacity.
- The overload is what makes the tactic work.
- One of the defensive jobs has to be abandoned.
- The problem starts with the duties assigned to the {piece}.


### `blunder-king-shield` · King safety

**Criteria:** Link the weakened pawn shield to a concrete attack.

**Grade:** Blunder. **Evidence:** threat, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You've opened a route to your own king.


**Opponent’s move**
- They've opened a route to their own king.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The king's security system has sprung a leak.
- That was an expensive opening of the king's shelter.
- The route through {square} is now available to the attack.
- {reply} shows why the king's cover mattered.
- The pawn shield was doing an important job.
- A check gets through where it couldn't before.
- The king is feeling the consequences of this move.
- The crucial change is the newly opened attacking line.


### `mistake-pawn-structure` · Pawn structure

**Criteria:** Verify the new structural weakness has a relevant consequence.

**Grade:** Mistake. **Evidence:** position, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You've created a pawn weakness that can be exploited.


**Opponent’s move**
- They've created a pawn weakness you can exploit.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A pawn move with a long memory.
- That weakness isn't going away by itself.
- The new target is {square}.
- The structural cost matters in the continuation.
- {reply} makes use of the weakness left behind.
- This is more than just a change in the pawn arrangement.
- Watch how the other side can exploit {square}.
- A better structure would have made life easier.


### `mistake-positional-edge` · Positional advantage

**Criteria:** Show the relevant positional advantage and how the move relinquishes it.

**Grade:** Mistake. **Evidence:** position, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You've given up an important positional asset.
- {advantage} is what you give up here.


**Opponent’s move**
- They've given up an important positional asset.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The position had something good going for it. Not so much now.
- An important positional asset slips away.
- The loss is positional rather than necessarily material.
- The reply changes the quality of the position.
- That concession makes the game harder.
- Compare the position before and after {reply}.
- The advantage was worth preserving.


### `inaccuracy-slow-development` · Development

**Criteria:** Compare time to development and the practical consequence.

**Grade:** Inaccuracy. **Evidence:** position, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- Your development could be a tempo faster.
- The pieces are still waiting for their invitation.


**Opponent’s move**
- Their development could be a tempo faster.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A little too much opening administration.
- {best} gets development moving.
- The move spends time without developing the relevant piece.
- This is a small loss of opening efficiency.
- Get the {piece} into the game with {best}.
- Opening tempi are precious.
- There is a more productive way to spend the turn.


### `catastrophe-conversion` · Mating conversion

**Criteria:** Confirm roughly equal prior evaluation and a mate in one to three actually converted on schedule.

**Grade:** Catastrophe. **Evidence:** mate, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Limited detector or supported combination.

**Your move**
- You conceded a short mate, and they delivered.
- From roughly even to mate, and the opponent delivers.
- The opponent found the entire mating route.


**Opponent’s move**
- They conceded a short mate, and you delivered.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The evaluation just fell through the floor.
- That was the beginning of the end.
- Mate in {distance}, converted on schedule.
- One move changes the story of this game completely.
- The position never recovers from the forced sequence.
- This is the decisive collapse, not just a theoretical scare.


### `best-quiet` · Quiet positional move

**Criteria:** Verify why the quiet move improves the position.

**Grade:** Best. **Evidence:** position, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Your move**
- You found the quiet improvement. Nice.


**Opponent’s move**
- They found a quiet improvement.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- No fireworks necessary.
- A quiet move with a useful job.
- Sometimes chess is just making the position a little better.
- {move} is a subtle improvement.
- The positional idea is {advantage}.
- No need to force matters here.
- Simple, understated, accurate.
- That is good chess without the special effects.


### `excellent-near-tie` · Near-equivalent moves

**Criteria:** Require comparable scores and stable alternatives.

**Grade:** Excellent. **Evidence:** evaluation, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your move is almost tied with the top choice.
- Not much separates them.


**Opponent’s move**
- Their move is almost tied with the top choice.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Almost a photo finish.
- The two choices are very close.
- {move} is just a shade behind {best}.
- A very respectable alternative.
- This is a small engine preference, not a major lesson in error.
- Both deserve a look.
- No need to lose sleep over the difference.


### `forced-evasion` · Check evasion

**Criteria:** The mover is in check and exactly one legal response exists.

**Grade:** Forced. **Evidence:** legality, checks. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- You had only one legal way out of check.


**Opponent’s move**
- They had only one legal way out of check.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The king has one legal escape from check.
- Not much of a menu here.
- {move} is the only legal check evasion.
- The choice has already been made by the position.
- Just one legal response.
- No alternative available. Carry on.
- The board says {move}, and that's that.
- There is nothing to compare on this turn.


### `book-transposition` · Opening transposition

**Criteria:** Match the position and move in the opening book despite different move order.

**Grade:** Book. **Evidence:** book, history. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- You've reached a known opening by another route.
- We're in the {opening} after all.


**Opponent’s move**
- They've reached a known opening by another route.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Different roads, same opening.
- A little move-order magic.
- The position is familiar even if the route was different.
- Theory recognises the transposition.
- The opening book has seen this destination before.
- New route, known address.
- {move} brings the position back into established theory.


### `checkmate-pattern` · Mating pattern

**Criteria:** Check actual mate and every necessary feature of the named pattern.

**Grade:** Great. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've finished with {motif}!


**Opponent’s move**
- They've checkmated you with {motif}.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A textbook finish!
- That's the {motif} pattern in action.
- The king's last escape is gone.
- A satisfying checkmate to remember.
- Notice how {square} is covered.
- {move} completes the pattern.
- A beautiful example of mating geometry.
- Put this pattern in the memory bank.


### `alternate-motifs` · Competing ideas

**Criteria:** Identify each motif on its own branch without mixing positions.

**Grade:** Mistake. **Evidence:** motif, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- Your idea and the engine's idea are different.


**Opponent’s move**
- Their idea and the engine's idea are different.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Right ingredients, different recipe.
- The alternatives rely on different ideas.
- {move} and {best} are trying to achieve different things.
- Compare {playedIdea} with {bestIdea}.
- The tactical point belongs to a different branch.
- The alternative uses a stronger mechanism.
- Don't mix the two continuations together.
- The choice between plans is the lesson here.


## 8. Tactical motifs

### `royal-fork` · Royal fork

**Criteria:** A single attacking piece legally threatens the king and queen.

**Grade:** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- Your fork hits king and queen. Royal double trouble!


**Opponent’s move**
- They've forked your king and queen. Uh-oh.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Royal trouble!
- King and queen on the same fork.
- The king is in check and the queen is attacked.
- That's the royal fork pattern.
- Two very important targets, one attacker.
- The queen would rather be somewhere else right now.
- A royal fork is a particularly powerful double attack.
- {move} puts both royal pieces under pressure.


### `pawn-fork` · Pawn fork

**Criteria:** The same pawn attacks two relevant targets after the move.

**Grade:** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- Your pawn has two targets!


**Opponent’s move**
- Their pawn attacks two of your targets.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The smallest piece just became a big problem.
- Two targets for the price of one pawn move.
- A pawn can fork too!
- {target1} and {target2} are both attacked.
- The pawn on {square} is doing double duty.
- That's an effective little fork.
- Don't underestimate a pawn's two diagonals.
- The two threats originate from the same pawn.


### `knight-fork` · Knight fork

**Criteria:** The same knight attacks both named targets.

**Grade:** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- Your knight has a double appointment.


**Opponent’s move**
- Their knight has two of your targets on the agenda.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The horse has two appointments.
- A knight fork!
- One knight, two targets.
- The knight attacks {target1} and {target2} together.
- The L-shaped move creates a double threat.
- That knight is earning its keep.
- A classic pattern to keep an eye out for.
- {move} makes the knight a problem for two pieces at once.


### `relative-pin` · Relative pin

**Criteria:** Moving the pinned piece is legal but exposes a more valuable target on the same ray.

**Grade:** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've pinned a piece against a more valuable target.


**Opponent’s move**
- They've pinned your piece against a more valuable target.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Legal to move, costly to move.
- That piece is in an awkward arrangement.
- The {piece} shields {target}.
- The pin is relative, not absolute.
- Moving the front piece exposes the more valuable target.
- The piece has freedom in the rules but a tactical constraint.
- The real pressure is on the piece behind.
- Watch the alignment rather than just the front piece.


### `attraction` · Attraction

**Criteria:** Verify a reply that moves the target onto the critical square.

**Grade:** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're drawing the target to the critical square.


**Opponent’s move**
- They're drawing your piece to the critical square.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Come a little closer...
- The tactical target is invited onto {square}.
- {followup} is the point of attracting the piece.
- The position changes once the {piece} reaches the critical square.
- That's a clever use of attraction.
- The invitation isn't the whole tactic.
- The destination makes the follow-up work.
- Study how the target is brought into range.


### `poisoned-material` · Poisoned material

**Criteria:** A plausible legal capture is refuted with a verified continuation.

**Grade:** Any. **Evidence:** line, material. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your move offers material that is costly for them to take.
- Not everything you can take is worth taking.
- Look before you grab.


**Opponent’s move**
- Their offer is not as free as it looks. Calculate before taking.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Free material? Read the fine print.
- That capture comes with a very expensive receipt.
- The tempting {reply} is tactically refuted.
- {followup} reveals the catch.
- The apparent bargain turns into a loss in the line.
- A classic example of poisoned material.


### `exchange-sacrifice` · Exchange sacrifice

**Criteria:** Verify a rook-for-minor imbalance and meaningful compensation.

**Grade:** Brilliant. **Evidence:** sacrifice, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're offering the exchange for compensation.


**Opponent’s move**
- They're offering the exchange for compensation.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A rook for a minor piece, with something extra in return.
- The exchange is offered for compensation.
- The material count goes down; {advantage} is the point.
- That is a sound exchange sacrifice.
- A creative use of the rook's value.
- The position justifies the imbalance.
- The exchange isn't the whole story.
- Study what the sacrificed material buys.


### `temporary-sacrifice` · Temporary sacrifice

**Criteria:** Verify later recovery along a credible response line.

**Grade:** Any. **Evidence:** sacrifice, material. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're lending material, not donating it.


**Opponent’s move**
- They recover the material later in the checked line.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Consider it a short-term loan.
- The material comes back later.
- The initial offer is not the final material balance.
- {followup} is where the recovery happens.
- A temporary sacrifice rather than a permanent one.
- Keep counting beyond the first capture.
- The first transaction looks worse than the full line.
- The return on the offer is in the continuation.


### `queen-sacrifice` · Queen sacrifice

**Criteria:** Verify legal queen capture and adequate compensation, without assuming acceptance is forced.

**Grade:** Brilliant. **Evidence:** sacrifice, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your queen offer actually works!


**Opponent’s move**
- Their queen offer actually works. Be careful about taking it.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The queen is on offer. There had better be a plan, and there is.
- Now that's a dramatic material investment.
- The queen can be taken, but the continuation justifies it.
- {followup} explains the whole idea.
- A sound queen sacrifice is a special find.
- The most valuable non-king piece is offered for genuine compensation.
- Don't stop calculating when the queen disappears.
- That's a move worth replaying.


### `counterattack` · Counterattack

**Criteria:** An opponent already threatens something and the played move answers with a concrete new threat.

**Grade:** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've answered their threat with one of your own.
- The opponent has something new to consider.


**Opponent’s move**
- They've answered your threat with one of their own.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Two can play at that game.
- Meet a threat with a threat.
- {move} creates pressure against {target} instead of merely waiting.
- A useful counterattacking resource.
- The response is active rather than purely defensive.
- The threats need to be compared in order.
- Counterplay changes the immediate problem.


### `tactical-retreat` · Tactical retreat

**Criteria:** Verify the retreat creates or preserves a concrete follow-up.

**Grade:** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're stepping back to set up something concrete.


**Opponent’s move**
- They're stepping back to set up a concrete idea.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- One step back for a very good reason.
- Retreating doesn't always mean surrendering.
- The point of {move} is {followup}.
- The tactical idea survives the backward step.
- A retreat with a purpose.
- The piece changes position to enable the continuation.
- A useful reminder that the board works backwards too.
- The follow-up is what makes the retreat interesting.


### `pawn-shield` · Pawn shield

**Criteria:** Verify a file or diagonal opened toward the king with a specific follow-up.

**Grade:** Any. **Evidence:** position, threat. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You've weakened the shelter around your king.


**Opponent’s move**
- They've weakened the shelter around their king.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The king's umbrella has a hole in it.
- The protective pawns no longer close this line.
- {square} gives the attack a route in.
- That change to the pawn shield matters.
- The king's shelter is less secure along the opened line.
- The pawn structure around the king has tactical consequences.
- Watch the file or diagonal that just opened.


### `open-diagonal` · Open diagonal

**Criteria:** A specific cleared diagonal links a long-range piece to the target.

**Grade:** Any. **Evidence:** position, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've opened a useful diagonal.


**Opponent’s move**
- They've opened a useful diagonal.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The diagonal is open for business.
- A new line from {from} to {square}.
- That opens up a long-range piece.
- The obstruction is gone.
- The diagonal now connects the attacking piece to its target.
- A useful change in the geometry.
- Watch the newly cleared diagonal.
- The point is the line that {move} uncovers.


### `repetition-resource` · Repetition

**Criteria:** Reconstruct matching board states including turn, castling rights and effective en passant rights.

**Grade:** Any. **Evidence:** history, draw. **Voice:** Observational, playful or educational. **Status:** Needs game-history evidence.

**Your move**
- Your line can return to the same position.
- Haven't we seen this position before?


**Opponent’s move**
- Their line can return to the same position.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The line can loop back to the same board state.
- Repetition is a possible resource here.
- The position can repeat after {move}.
- There is a route back to familiar territory.
- The rights and side to move matter, not just the piece placement.
- A repeated position may be useful to the defender.
- Follow the cycle rather than just counting checks.


### `promotion-tactic` · Promotion tactic

**Criteria:** Verify the promotion and its tactical effect on the following reply.

**Grade:** Any. **Evidence:** line, material. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your promotion comes with a threat.


**Opponent’s move**
- Their promotion comes with a threat.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A new piece arrives with an agenda.
- Promotion and a threat in the same move.
- {move} creates a threat against {target}.
- The pawn doesn't just promote; it changes the tactics.
- The new piece enters the game immediately.
- A promotion with extra purpose.
- Watch the threat created by the new piece.
- The tactical effect matters as much as the material gain.


### `defensive-sacrifice` · Defensive sacrifice

**Criteria:** Verify material is offered and the threat is neutralised against the best reply.

**Grade:** Any. **Evidence:** sacrifice, threat. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've offered material to neutralise the threat.


**Opponent’s move**
- They've offered material to neutralise your threat.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A little material for a lot of relief.
- The sacrifice takes the threat out of the equation.
- {move} offers the {piece} to stop {threat}.
- An active way to defend.
- The material offer is justified by the defensive result.
- Sometimes giving something up is the right way to survive.
- The threat is answered even at a material cost.
- The defence, not the capture, is the point.


### `counter-sacrifice` · Counter-sacrifice

**Criteria:** Verify both offers and the reply reversing the pressure.

**Grade:** Any. **Evidence:** sacrifice, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've answered their offer with one of your own.
- The offer is met with a material offer of your own.


**Opponent’s move**
- They've answered your offer with one of their own.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A sacrifice answered with another sacrifice!
- Well, that's an unexpected reply.
- {move} changes the tactical conversation.
- The counter-sacrifice deals with the pressure.
- The line is more complicated than simply accepting the first offer.
- Watch {followup} to see how the threat is answered.
- Both offers belong to the same calculated sequence.


## 9. Mate and draw

### `mate-one` · Mate in one

**Criteria:** Prove a legal move immediately produces mate. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.

**Grade:** Any. **Evidence:** mate. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You have mate in one available.


**Opponent’s move**
- They have mate in one available against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- One move. Game over.
- Checkmate is just a move away.
- {best} ends the game immediately.
- The finish is right there.
- Mate in one is available.
- There is no need for a long combination.
- Find the final check.
- The king has no escape after {best}.


### `mate-two` · Mate in two

**Criteria:** Verify an attack and mate on the next attacking turn against every legal defence. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.

**Grade:** Any. **Evidence:** mate, all-roots. **Voice:** Observational, playful or educational. **Status:** Needs stronger verification.

**Your move**
- You have a forced mate in two.


**Opponent’s move**
- They have a forced mate in two against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Two attacking turns to the finish.
- Mate in two. Neat!
- {best} is the opening move of a two-move mate.
- Every defence still allows the finish on the next attacking turn.
- The king's time is nearly up.
- A short forced mating puzzle.
- The finish is two moves away with best defence.
- Start with {best} and account for every reply.


### `mate-three` · Mate in three

**Criteria:** Verify a forced route with a three-turn maximum against the best defence. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.

**Grade:** Any. **Evidence:** mate, all-roots. **Voice:** Observational, playful or educational. **Status:** Needs stronger verification.

**Your move**
- You have a forced mate in three.


**Opponent’s move**
- They have a forced mate in three against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Three moves to the finish line.
- A little three-move mating puzzle.
- {best} starts a mate in three.
- The attack has a forced route within three attacking turns.
- The king has a short countdown.
- The continuation contains a forced finish.
- Look at {followup} as part of the mating idea.
- The mate is available even against the best defence.


### `mate-long` · Forced mate

**Criteria:** Reliable multi-ply mate proof or coherent mate score with appropriate uncertainty. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.

**Grade:** Any. **Evidence:** mate. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You have a forced mating route.


**Opponent’s move**
- They have a forced mating route against you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The engine sees a forced finish.
- There is a road all the way to mate.
- Mate is on the horizon.
- {best} starts the engine's mating line.
- A forced mating route has been found in the search.
- The attack is more than just pressure now.
- Mate in {distance} according to the verified search.
- Follow the mating line one step at a time.


### `mate-prevented` · Mate prevented

**Criteria:** Verify the previous mate threat and show how the played move defeats it.

**Grade:** Any. **Evidence:** mate, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've stopped their mating threat.


**Opponent’s move**
- They've stopped your mating threat.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Not today, checkmate.
- The mating threat has been stopped.
- {move} deals with the immediate danger.
- That defence covers {square}.
- The previous mate threat no longer works.
- A useful defensive intervention.
- The king lives to play another move.
- The critical square is now protected.


### `mate-delayed` · Mate delay

**Criteria:** Selected attacker move keeps a reliable forced mate but lengthens the shortest route versus the best alternative, after accounting for consumed ply. Not a defender move.

**Grade:** Any. **Evidence:** mate, line. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- You're taking the scenic route to mate, but it's still forced.
- You still have mate. Just a little later.
- We haven't lost the win. We have lost some efficiency.


**Opponent’s move**
- They've chosen a longer route to mating you.
- Their forced mate survives, though it takes longer.
- They have a longer journey to checkmate now.
- They missed the shortcut, but the mate remains forced.
- The finish survives for them, just not the fastest version.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Scenic route to the finish.
- Still winning. Just a longer trip.
- The win remains, but the shortest mating route may have slipped away.
- No need to panic; the winning outcome is preserved.
- A detour rather than a lost win.
- {best} is the more direct way forward.
- The engine sees a quicker finish elsewhere.
- The finish line hasn't disappeared.
- The scenic route it is, then.
- The destination is the same. The route is longer.
- An unnecessary detour.
- Still winning, but the express train was available.
- The engine would take the shortcut.
- No rush, apparently.
- The finish hasn't gone away.
- A little less direct, that's all.
- The position remains on the winning side.


### `mate-escaped` · Mate escaped

**Criteria:** Selected attacker move loses the previously verified forced mate; king has an escape in the checked branch. No claim of equality unless separately verified.

**Grade:** Any. **Evidence:** mate, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Needs game-history evidence.

**Your move**
- You've let the forced mate slip.


**Opponent’s move**
- They've let the forced mate against you slip.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The king found a way out!
- The forced mate is no longer there.
- The earlier mating route has escaped.
- The king gets access to {square} in the checked line.
- The attacker let the forced finish slip.
- That was a chance to close the game.
- The attack may continue, but the previous forced mate is gone.
- A very different outcome from the earlier mating evaluation.


### `discovered-mate` · Discovered mate

**Criteria:** A piece steps off the checking ray and the revealed check is mate.

**Grade:** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've uncovered the final check. Mate!


**Opponent’s move**
- They uncover a check that mates your king.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Surprise! The check comes from somewhere else.
- A discovered check with no escape.
- {move} reveals the mating attack.
- The piece that moves isn't the one delivering the check.
- A lovely discovered mate.
- The line from {square} is uncovered and the game ends.
- A final move with a hidden attacker.
- The revealed check is checkmate.


### `scholars-mate` · Scholar’s mate

**Criteria:** Verify early queen/bishop coordination against f7 or f2 and actual mate.

**Grade:** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You deliver the Scholar's mate pattern.


**Opponent’s move**
- Your king falls to the Scholar's mate pattern.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The queen and bishop team up on {square}.
- That's Scholar's mate.
- A familiar opening trap completed.
- The vulnerable square was the key.
- The queen-bishop battery delivers the finish.
- A pattern every new chess player should recognise.
- The opening ends before development gets much of a chance.


### `fools-mate` · Fool’s mate

**Criteria:** Verify the first two White pawn moves open the queen’s mating diagonal and Black delivers actual mate.

**Grade:** Any. **Evidence:** mate, history. **Voice:** Observational, playful or educational. **Status:** Needs game-history evidence.

**Your move**
- You deliver Fool's mate.


**Opponent’s move**
- You've been caught by Fool's mate.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Well, that was quick.
- The shortest possible chess game has its classic finish.
- The queen's diagonal was wide open.
- That's Fool's mate.
- Two White turns, and Black delivers mate.
- A reminder of the danger of opening the king's diagonal.
- {move} ends the game astonishingly early.
- The pawn moves allowed the queen a direct route to mate.


### `anastasias-mate` · Anastasia’s mate

**Criteria:** A knight limits an edge king while the rook or queen delivers mate and own material blocks escape.

**Grade:** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You finish with Anastasia's mate.


**Opponent’s move**
- They finish with Anastasia's mate.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Knight and heavy piece, perfect teamwork.
- That's Anastasia's mate.
- The knight takes away the escape while the checking piece finishes.
- A classic edge-of-the-board pattern.
- The king's own material helps close the trap.
- {move} completes Anastasia's mating geometry.
- The knight's restriction is the clever part.
- A named mating pattern worth recognising.


### `arabian-mate` · Arabian mate

**Criteria:** Verify the corner king, mating rook and knight protection of the relevant squares.

**Grade:** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You finish with Arabian mate.


**Opponent’s move**
- They finish with Arabian mate.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The rook and knight make a wonderful team.
- Arabian mate!
- The corner king has nowhere left to go.
- The knight supports the rook and covers the escape.
- {move} completes the Arabian mate pattern.
- Two pieces working in beautiful harmony.
- A classic corner mating arrangement.
- The rook delivers the check with the knight doing the supporting work.


### `bodens-mate` · Boden’s mate

**Criteria:** Two bishops use crossing diagonals and the mated king is restricted by its own material.

**Grade:** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your bishops deliver Boden's mate.
- The bishops have crossed their beams.


**Opponent’s move**
- Their bishops deliver Boden's mate.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Boden's mate!
- Two diagonals, one trapped king.
- The bishops work together across intersecting lines.
- The king's own pieces help restrict its escape.
- {move} completes a classic two-bishop mating pattern.
- A beautiful demonstration of diagonal geometry.
- The bishop pair is doing spectacular work here.


### `dovetail-mate` · Dovetail mate

**Criteria:** Verify the adjacent diagonal queen and two own blockers outside the queen’s line.

**Grade:** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your queen delivers dovetail mate.


**Opponent’s move**
- Their queen delivers dovetail mate.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The queen has the king boxed in.
- That's dovetail mate.
- The king's own pieces occupy the remaining exits.
- A distinctive close-range queen mating pattern.
- {move} completes the dovetail arrangement.
- The queen and the blockers combine to leave no escape.
- Notice the two own-piece obstructions.
- A neat example of a king trapped by its own army.


### `hook-mate` · Hook mate

**Criteria:** Verify rook and knight support, plus the pawns or pieces shutting the king in.

**Grade:** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You deliver hook mate.


**Opponent’s move**
- They deliver hook mate.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A rook, a knight, and nowhere to go.
- Hook mate!
- The supporting knight is essential to the finish.
- The rook and knight complete the mating arrangement.
- The king's escape is blocked by the surrounding material.
- {move} finishes the hook pattern.
- A satisfying piece-coordination finish.
- The hook is in place and the king is mated.


### `king-hunt` · King hunt

**Criteria:** Verify a sequence of checks driving the king away from shelter.

**Grade:** Any. **Evidence:** checks, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're chasing their king out of shelter.


**Opponent’s move**
- They're chasing your king out of shelter.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The king is going on an unwanted field trip.
- The checks keep driving the king away from shelter.
- Follow the king through {checks}.
- The attack is forcing the king out towards {square}.
- That's a king hunt.
- The king's journey is being dictated by the checks.
- The sequence matters more than any single check.
- Watch the loss of shelter as the line progresses.


### `threefold` · Threefold repetition

**Criteria:** Three identical positions with the same legal rights permit a claim.

**Grade:** Any. **Evidence:** history, draw. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- Your move makes a repetition claim available.
- We've been here before. Twice, in fact.


**Opponent’s move**
- Their move makes a repetition claim available.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Third visit to the same position.
- A draw can now be claimed by repetition.
- The board state has occurred three times.
- The same position, same turn and same relevant rights.
- Threefold repetition is available.
- This is a draw claim, not necessarily an automatic finish.
- The repeated legal position is what counts.


### `fivefold` · Fivefold repetition

**Criteria:** Five identical legal positions trigger an automatic draw.

**Grade:** Any. **Evidence:** history, draw. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- Your move triggers automatic fivefold repetition.


**Opponent’s move**
- Their move triggers automatic fivefold repetition.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Five visits. That's enough.
- Automatic draw by fivefold repetition.
- The same legal position has appeared five times.
- The repetition rule ends the game here.
- That's the fifth occurrence of the position.
- No draw claim is needed under the fivefold rule.
- The game finishes through repetition.
- Same board state, five times over.


### `material-draw` · Insufficient material

**Criteria:** Identify materials for which mate is impossible according to the supported rules.

**Grade:** Any. **Evidence:** draw, legality. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- Your move leaves a position where mate is impossible.


**Opponent’s move**
- Their move leaves a position where mate is impossible.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Nothing left that can deliver mate.
- The board is out of mating material.
- Draw by insufficient material.
- No legal continuation can produce mate in this detected position.
- The remaining pieces cannot finish the game by checkmate.
- That's a drawn ending by material.
- The game ends because mate is impossible.
- No more mating threats to calculate here.


### `fifty-move` · 50-move rule

**Criteria:** At least 100 plies without a pawn move or capture; title it a claim when the game has not ended.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- Your move makes the fifty-move claim available.


**Opponent’s move**
- Their move makes the fifty-move claim available.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Fifty moves without a capture or pawn move.
- The draw claim is available.
- The 50-move counter has reached the required threshold.
- No pawn progress or captures for 100 plies.
- A player can claim a draw under the 50-move rule.
- The clock that matters here is the move counter.
- The rule permits a draw claim now.
- The position has reached the claim threshold.


### `seventy-five-move` · 75-move rule

**Criteria:** 150 plies without pawn move or capture and precedence of checkmate checked.

**Grade:** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Your move**
- Your move triggers the seventy-five-move draw.


**Opponent’s move**
- Their move triggers the seventy-five-move draw.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Seventy-five moves. The rule calls time.
- Automatic draw under the 75-move rule.
- The required capture-free and pawn-move-free count is complete.
- The game ends by the automatic move-count rule.
- The board has reached 150 qualifying plies.
- No claim is necessary here.
- A drawn finish under the 75-move rule.
- The move counter ends the game.


### `drawing-sacrifice` · Drawing sacrifice

**Criteria:** Verify accepted material offer and a reliable resulting draw.

**Grade:** Any. **Evidence:** sacrifice, draw. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've offered material to secure the draw.
- Material isn't the objective when you're saving the draw.


**Opponent’s move**
- They've offered material to secure the draw.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A sacrifice for a half-point.
- {move} offers the {piece} to reach a drawing resource.
- The material cost is justified by the draw.
- That's a useful way to save the position.
- The follow-up {followup} is the key to the result.
- The offer changes the outcome in the defender's favour.
- A defensive idea worth keeping in mind.


### `lost-draw` · Losing a forced draw

**Criteria:** Verify a drawable baseline and a missing save with reliable evidence.

**Grade:** Miss. **Evidence:** draw, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You had a way to hold, but let it go.


**Opponent’s move**
- They had a way to hold, but let it go.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The lifeline was there.
- A drawable position becomes lost.
- {best} was the way to hold.
- The saving resource goes unused.
- A chance at a half-point slips away.
- The difference is the continuation after {reply}.
- The position had a draw before this move.
- This is an outcome-changing miss.


### `save-lost-looking` · Drawing resource

**Criteria:** Distinguish a position with a verified drawing resource from a theoretically lost one.

**Grade:** Great. **Evidence:** draw, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've found a drawing resource in a nasty position.


**Opponent’s move**
- They've found a drawing resource in a nasty position.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Plot twist: there's a draw here.
- Not all is lost!
- An excellent defensive resource.
- {move} finds a way to hold.
- The position is more resilient than it looks.
- {followup} is the saving idea.
- A difficult-looking position with a drawable answer.
- That is a resource worth remembering.


## 10. Strategy and endgames

### `space` · Space advantage

**Criteria:** Show which controlled squares give more legal, safe manoeuvring room.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've gained some useful room.


**Opponent’s move**
- They've gained some useful room.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A bit more room to breathe.
- The pieces gain useful working space.
- {squares} are the squares that matter.
- The position becomes less cramped.
- A useful expansion of manoeuvring room.
- {move} claims some territory.
- More safe squares mean more options.
- The space advantage has a concrete role here.


### `delayed-castle` · Delayed castling

**Criteria:** Compare whether the king is genuinely threatened and castling is legal.

**Grade:** Any. **Evidence:** position, threat. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You've delayed castling while a threat is developing.


**Opponent’s move**
- They've delayed castling while a threat is developing.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The king is still waiting for its relocation appointment.
- Castling can be delayed, but the threat makes it costly here.
- {threat} is the reason this timing matters.
- The king remains exposed to the verified idea.
- This isn't just a general opening principle.
- The position calls for attention to king safety.
- The delay gives the attack something to work with.
- Check the threat before spending another opening tempo.


### `semi-open-file` · Semi-open file

**Criteria:** Confirm the mover has no pawns on that file and show a useful target.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your rook gets a useful semi-open file.


**Opponent’s move**
- Their rook gets a useful semi-open file.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A rook with a lane and a target.
- The semi-open {file}-file is useful here.
- {target} is the pressure point.
- The rook gains a line without a friendly pawn in its way.
- A productive file for the rook.
- The file is not fully open, but it serves the plan.
- {move} aligns the rook with the target.
- The remaining enemy pawn gives the rook something to pressure.


### `rook-lift` · Rook lift

**Criteria:** Verify a lateral rook manoeuvre and a credible target on the third or fourth rank.

**Grade:** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're bringing the rook around via a lift.


**Opponent’s move**
- They're bringing the rook around via a lift.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Taking the rook upstairs.
- A rook lift with a purpose.
- The rook can swing towards {square}.
- The rank provides a new route for the rook.
- {move} prepares lateral activity.
- The rook doesn't have to stay on its original file.
- A useful change of direction.
- The target explains why the lift matters.


### `doubled-rooks` · Doubled rooks

**Criteria:** Verify both rooks share a useful file or rank with a concrete target.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your rooks are teaming up.


**Opponent’s move**
- Their rooks are teaming up.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Double the rooks, double the attention.
- The rooks team up on the {file}-file.
- Two rooks concentrating on {target}.
- A coordinated battery on a useful line.
- The pressure comes from both rooks working together.
- The file has become a shared avenue of activity.
- The rooks reinforce one another.
- A classic way to concentrate heavy-piece pressure.


### `bishop-pair` · Bishop pair

**Criteria:** Verify a bishop pair and open lines that support a practical advantage.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've kept the bishop pair in a useful position.
- The bishops keep their partnership.


**Opponent’s move**
- They've kept the bishop pair in a useful position.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Both colours are covered by the pair.
- Open lines make the two bishops useful.
- {move} preserves the bishop pair.
- The diagonal towards {square} is part of the benefit.
- A position where the bishop pair has something to do.
- The advantage depends on the available lines.
- The bishops have room to cooperate.


### `bad-bishop` · Bad bishop

**Criteria:** Check pawn colour restrictions and real mobility, including outside-the-chain bishops.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your bishop could use some breathing room.


**Opponent’s move**
- Their bishop is restricted by its own pawns.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- That bishop could use a change of scenery.
- The bishop on {square} is restricted by its own pawns.
- Not much room for that bishop to work.
- {best} gives it more useful mobility.
- The pawn colours are part of the problem.
- The bishop is struggling for activity.
- The alternative addresses the restricted piece.
- Look at the squares blocked by friendly pawns.


### `mobility` · Piece mobility

**Criteria:** Compare safe squares or reachable roles before and after the move.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've given your piece more useful squares.


**Opponent’s move**
- They've given their piece more useful squares.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- More options for the {piece}.
- The piece gets room to move.
- {squares} become useful working squares.
- That improves the piece's mobility.
- A piece with more meaningful destinations is easier to use.
- {move} gives the piece more scope.
- The improvement is in the available squares.
- The position gives the piece a more flexible role.


### `coordination` · Piece coordination

**Criteria:** Verify the pieces support one another or converge on a meaningful target.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your pieces are working together.
- {square} is the focus of their combined activity.


**Opponent’s move**
- Their pieces are working together.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Teamwork makes the board work.
- The pieces are starting to cooperate.
- A useful improvement in piece coordination.
- The pieces support the same plan.
- {move} brings the forces into a more coherent arrangement.
- The position benefits from the pieces working together.
- The shared target makes the coordination meaningful.


### `overextended` · Overextension

**Criteria:** Identify an advanced piece or pawn that is difficult to support and give a credible reply.

**Grade:** Any. **Evidence:** position, threat. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You've advanced a bit too far without support.
- That extension gives the opponent a concrete target.


**Opponent’s move**
- They've advanced a bit too far without support.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A little too far ahead of the support crew.
- The advance has outrun its support.
- {reply} targets {target}.
- The advanced unit is difficult to sustain.
- More space isn't always better space.
- The supporting pieces can't keep up with the advance.
- The follow-up demonstrates the cost of overextension.


### `doubled-pawns` · Doubled pawns

**Criteria:** Check same-colour pawns on a file and the actual consequence.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've ended up with doubled pawns in this structure.
- The structure gives the opponent something to pressure.
- The opponent can work against the pawn on {square}.


**Opponent’s move**
- They've ended up with doubled pawns in this structure.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Two pawns, one file.
- The pawns are doubled on the {file}-file.
- {square} becomes a target in this position.
- Doubled pawns aren't always bad, but this weakness matters.
- The change in structure has a concrete consequence.
- Look at the support available to the doubled pawns.


### `backward-pawn` · Backward pawn

**Criteria:** Check neighbouring pawns, safe advance squares and pressure on the resulting weakness.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your backward pawn is a potential target.


**Opponent’s move**
- Their backward pawn is a potential target for you.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- That pawn is struggling to keep up.
- The pawn on {square} is backward.
- Advancing it safely isn't easy.
- The neighbouring pawns cannot readily support its advance.
- A structural weakness to keep an eye on.
- The pawn has a difficult route forward.
- Its lack of pawn support is the issue.
- The pawn structure makes {square} a vulnerable point.


### `connected-passers` · Connected passed pawns

**Criteria:** Check both passers and neighbouring files, then show mutual support.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your passers have company.
- The passers can support each other as they advance.
- Their cooperation is the main endgame asset.


**Opponent’s move**
- Their passers have company.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The passed pawns have a travelling companion.
- Two connected passed pawns.
- {move} creates a useful pair of passers.
- The pawn on {square} has company.
- Connected passers can be particularly difficult to stop.
- The adjacent files let the pawns work together.


### `outside-passer` · Outside passed pawn

**Criteria:** Verify outside passer geometry and a concrete way to draw the opposing king away.

**Grade:** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your outside passer demands their attention.
- The pawn makes the opponent split their attention.


**Opponent’s move**
- Their outside passer demands your attention.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A pawn on the far side demands attention.
- The outside passer draws the king away.
- There is a second front in the ending.
- {followup} is the idea on the other side of the board.
- A useful diversion in the ending.
- The distance from the other pawns matters.
- The outside passer changes where the defending king must go.


### `protected-passer` · Protected passed pawn

**Criteria:** Verify the passer is currently protected by another pawn.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your passed pawn has a bodyguard.


**Opponent’s move**
- Their passed pawn has a bodyguard.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- A passer with a bodyguard.
- The protected passer moves to {square}.
- A neighbouring pawn helps support the advanced pawn.
- The pawn advances with structural support.
- That passer is not travelling alone.
- {move} pushes a protected passed pawn.
- The supporting pawn makes the advance more significant.
- The position now has a more advanced protected passer.


### `pawn-majority` · Pawn majority

**Criteria:** Count pawns on the flank and verify a way to use the extra pawn.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're mobilising the pawn majority.


**Opponent’s move**
- They're mobilising the pawn majority.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Time to put the extra pawn to work.
- The pawn majority begins advancing.
- The numerical edge on that side becomes a plan.
- {move} makes use of the majority.
- More pawns on one side can create a future passer.
- The local pawn count matters here.
- The majority is being mobilised.
- A useful way to turn the pawn imbalance into activity.


### `pawn-minority` · Minority attack

**Criteria:** Identify fewer advancing pawns against a greater number and the weakness the exchange creates.

**Grade:** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You're using fewer pawns to create a target.


**Opponent’s move**
- They're using fewer pawns to create a target.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Fewer pawns, still a plan.
- A minority attack creates a target.
- The smaller pawn group challenges the larger one.
- {square} is the weakness this plan aims at.
- The aim is structural damage rather than simply advancing more pawns.
- The minority is put to work.
- A classic way to create a target against a pawn majority.
- The resulting weakness explains the pawn advance.


### `weak-square` · Weak square

**Criteria:** Check inability to contest the square with pawns and practical access.

**Grade:** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've left a square they may be able to use.
- The opponent may be able to use the square for a piece.


**Opponent’s move**
- They've left a square you may be able to use.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- That square is asking for a visitor.
- {square} is difficult to challenge with a pawn.
- A new weakness in the position.
- Pawn control is the key issue.
- The square becomes a useful strategic target.
- The weakness isn't just a momentary attack.
- Notice the lack of a practical pawn challenge.


### `structural-exchange` · Structural exchange

**Criteria:** Compare pawn recaptures and resulting structure rather than material alone.

**Grade:** Any. **Evidence:** material, position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your trade changes the pawn structure in a meaningful way.


**Opponent’s move**
- Their trade changes the pawn structure in a meaningful way.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The trade changes more than the material count.
- The pawn structure after {reply} is the important part.
- {square} becomes the lasting target.
- An exchange with structural consequences.
- Look at the position left behind, not just the pieces removed.
- The new weakness is what gives the trade meaning.
- The exchange reshapes the pawn structure.
- That is why the recapture matters.


### `bad-simplification` · Unfavourable simplification

**Criteria:** Compare the proposed ending with the starting advantage.

**Grade:** Mistake. **Evidence:** line, position. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Your move**
- You've traded into a worse ending.
- This is not the ending you wanted.


**Opponent’s move**
- They've traded into a worse ending.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Fewer pieces, bigger problem.
- The trade removes useful practical chances.
- The resulting ending is worse for the mover.
- Simplifying isn't automatically improving.
- {advantage} is less useful after the exchange.
- The wrong ending is the cost of this decision.
- Compare the resulting position before agreeing to the trade.


### `distant-opposition` · Distant opposition

**Criteria:** Verify aligned kings, relevant odd-square opposition and equivalent resources.

**Grade:** Any. **Evidence:** position, all-roots. **Voice:** Observational, playful or educational. **Status:** Needs stronger verification.

**Your move**
- You've taken the distant opposition.


**Opponent’s move**
- They've taken the distant opposition.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The kings are having a long-distance staring contest.
- Distant opposition matters here.
- The king placement forces a concession in the route.
- The distance between the kings is part of the calculation.
- A useful pawn-ending manoeuvre.
- The side to move makes the geometry important.
- The distant opposition supports the king's route.


### `triangulation` · Triangulation

**Criteria:** Verify the move sequence restores the position with the opposite side to move.

**Grade:** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- You've used the king manoeuvre to hand them the move.
- A little detour to make the opponent move first.


**Opponent’s move**
- They've used the king manoeuvre to hand you the move.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The king manoeuvre changes whose turn it is.
- That's triangulation.
- The position can return with the move obligation reversed.
- The extra tempo is the whole point.
- A clever way to lose a move on purpose.
- The route matters more than the destination alone.
- Watch how the same arrangement is reached with the other side to move.


### `rook-ending` · Rook-and-pawn ending

**Criteria:** Verify an exact ending or state the limits of the engine line.

**Grade:** Any. **Evidence:** position, tablebase. **Voice:** Observational, playful or educational. **Status:** Needs tablebase.

**Your move**
- Your rook is doing a useful job in the ending.


**Opponent’s move**
- Their rook is doing a useful job in the ending.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The rook has a useful job here.
- A practical rook placement.
- The rook works on {square} without losing contact with the pawn.
- Activity and pawn control come together.
- Good rook-ending geometry.
- The rook stays involved in the pawn's fate.
- A useful way to keep the rook active.
- The square matters because it preserves the pawn connection.


### `queen-ending` · Queen ending

**Criteria:** Compare checks, shelter and pawn racing without assuming an exact result.

**Grade:** Any. **Evidence:** checks, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your queen keeps useful checking routes.


**Opponent’s move**
- Their queen keeps useful checking routes.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Checks are still part of the equation.
- The queen keeps useful checking routes.
- {squares} remain available to the queen.
- A practical queen-ending resource.
- The checking access is the important detail.
- The queen maintains flexibility against the king.
- The line keeps the relevant checks available.
- In this ending, the checking geometry matters.


### `minor-ending` · Minor-piece ending

**Criteria:** Verify the bishop or knight’s access to both sides and the relevant pawn threats.

**Grade:** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Your move**
- Your minor piece keeps access to its target.


**Opponent’s move**
- Their minor piece keeps access to its target.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The {piece} finds a useful square.
- A practical minor-piece manoeuvre.
- {square} keeps access to {target}.
- The piece stays connected to its endgame task.
- Good placement for the ending's specific problem.
- The route to the target is still available.
- The minor piece is not stranded.
- The square gives the piece a meaningful role.


### `opposite-bishops` · Opposite-coloured bishops

**Criteria:** Verify square colours and a supported defensive block or winning plan.

**Grade:** Any. **Evidence:** position, tablebase. **Voice:** Observational, playful or educational. **Status:** Needs tablebase.

**Your move**
- Your bishop uses its colour complex to defend.


**Opponent’s move**
- Their bishop uses its colour complex to defend.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Different-coloured bishops, different worlds.
- The bishop can defend {square} on its own colour.
- The colour complex is the key to the defence.
- The bishops cannot directly challenge each other.
- A useful defensive arrangement in this opposite-coloured bishop ending.
- The move uses the bishop's colour coverage.
- The ending relies on the squares the bishop can guard.
- The colour difference helps explain the defensive resource.


### `basic-mate` · Basic theoretical mate

**Criteria:** Verify exact material, actual board rules and the mating plan.

**Grade:** Any. **Evidence:** mate, tablebase. **Voice:** Observational, playful or educational. **Status:** Needs tablebase.

**Your move**
- You're shrinking the king's space.


**Opponent’s move**
- They're shrinking your king's space.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Slowly closing the walls.
- The king has less room now.
- One step in the basic mating technique.
- The {piece} restricts the king's escape.
- Keep shrinking the king's available space.
- The king is being guided towards the edge.
- A useful part of the mating procedure.
- The net gets a little smaller.


### `technical-conversion` · Conversion efficiency

**Criteria:** Separate slower mate distance from a changed theoretical outcome.

**Grade:** Any. **Evidence:** mate, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Your move**
- You're still winning. Keep it tidy.
- You've kept the win intact.
- You're doing what needs to be done.
- You don't need fireworks here.


**Opponent’s move**
- They're still winning with accurate play.
- They keep their winning advantage.
- They continue the conversion.
- They're keeping things simple.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Nothing fancy. Still winning.
- The win is on track.
- A little slower, but the result is preserved.
- Keep it simple.
- The position remains winning after {move}.
- There is a quicker route with {best}.
- The job now is to convert the advantage.
- Still heading in the right direction.
- Not every endgame move needs a standing ovation.
- The engine prefers a more direct route, but this keeps the win.
- A functional conversion move.
- No need to complicate the finish.
- Still winning. Carry on.
- A perfectly ordinary step towards the finish.
- The win is still in the bag with best play.
- Nothing spectacular required here.
- Steady does it.
- Keep the advantage ticking over.
- The endgame doesn't need a drum roll every turn.
- A little more progress, a little less drama.
- Winning chess can be wonderfully boring.
- The scoreboard hasn't changed its mind.
- The win survives the move.
- No need to reinvent the wheel.
- A practical move in a winning ending.
- Keep the conversion going.
- The engine still sees the winning result.
- Slow and steady is acceptable here.
- The important thing is that the win remains.
- A functional bit of endgame chess.
- Still in control of the result with accurate play.
- The finish can wait another turn.


## 11. High-frequency personality and contextual overlays

### `pawn-lost-actual` · Actual uncompensated pawn capture

**Criteria:** Selected move actually captures an enemy pawn; verified line shows net gain of one pawn and no adequate compensation. Do not fire on an earlier move that merely allows capture. Merge with pawn-win-actual into one event.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Your move: gain; opponent move: loss. **Status:** New proposed routing.

**Your move**
- Yoink! A pawn for you.
- A tidy little pawn pickup.
- One pawn richer.
- That pawn is yours now.
- A small material win.
- The pawn on {square} is off the board.
- A useful little gain.
- Finders keepers, this time.
- The material account gains a pawn.
- Nice. We'll take the pawn.
- The pawn is collected without adequate compensation for the opponent.
- A little extra material to work with.
- Not a huge haul, but a useful one.
- A pawn well won.
- The opponent is a pawn poorer after the sequence.
- One for the collection.
- The material count just improved by a pawn.
- A pleasant little bonus.
- That capture earns a pawn.
- A small win within the game.


**Opponent’s move**
- Zoinks! Your pawn just got stolen!
- There goes a pawn.
- One less pawn. That's unfortunate.
- A little pawn-sized setback.
- The opponent just helped themselves to a pawn.
- Oops, that's a pawn gone.
- The pawn on {square} has been collected.
- Well, the opponent's pawn collection just got bigger.
- A pawn for the other side, and not much in return.
- That's one for the material accountant.
- The pawn is off the board without adequate compensation.
- Pawn gone. Lesson available.
- The opponent found the capture.
- A rather unfortunate trip to the pawn shop.
- That pawn was worth keeping.
- The material cost is a pawn.
- A little less material than you started with.
- The board is one pawn lighter on your side.
- That was not a free gift you wanted to make.


### `pawn-loss-threat` · Pawn loss available, not yet played

**Criteria:** Selected move permits a profitable capture or forced net loss of a pawn in checked continuation; pawn has not yet been captured on the selected move.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover suffers. **Status:** New proposed routing.

**Your move**
- Careful! They can take your pawn.
- Uh-oh, {reply} can win your pawn.
- Your pawn needs some attention.
- The opponent can pick up a pawn now.
- You may want to rewind before that pawn disappears.
- A pawn is about to be the price of this move, if the opponent finds the line.
- Uh-oh. The opponent has a pawn-winning resource.


**Opponent’s move**
- Their pawn is up for grabs if you find the line.
- You have a pawn-winning reply: {reply}.
- They just offered you a pawn, tactically speaking.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Careful! That pawn is there for the taking.
- The pawn on {square} is vulnerable.
- {reply} is the pawn-winning reply.
- The position offers the other side a pawn.
- A little tactical hole involving a pawn.
- The pawn is not adequately protected in the checked variation.
- The reply is worth looking at before the pawn is taken.
- This move permits a pawn-winning sequence.
- The pawn has been left at risk.
- The pawn loss is available, not yet played.
- That pawn needed a little more attention.
- The checked line costs a pawn.


### `queen-lost-actual` · Actual uncompensated queen loss

**Criteria:** Selected move actually captures enemy queen, without a comparable return or compensation in verified continuation. Exclude equal queen trades and sound sacrifices.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Capturer benefits. **Status:** New proposed routing.

**Your move**
- Yoink! You just won their queen.
- That is quite the royal acquisition.
- Nine points of nominal piece value, straight into your collection.
- Their queen is yours, and the line confirms the gain.


**Opponent’s move**
- Zoinks! Your queen just got stolen!
- Your queen has left the building.
- Oof. They just took your queen.
- The queen is gone without adequate compensation for you.
- Well, there goes the queen.
- That is a very expensive capture.
- The queen was the big material loss.
- Oof. A queen gone.
- The material accountant has stopped talking.
- That's nine nominal points of piece value disappearing from the board.
- The queen on {square} has been taken without adequate compensation.
- A costly turn for the royal household.
- The opponent has collected the queen.
- That is not the kind of exchange you wanted.
- A rather large material setback.
- The board is suddenly missing its most valuable non-king piece on your side.
- The queen loss is the key event.
- That one is definitely worth rewinding.
- The queen doesn't come back in the checked continuation.


### `minor-lost-actual` · Actual uncompensated minor-piece loss

**Criteria:** Selected move actually captures enemy bishop or knight and checked line confirms uncompensated net loss for its owner.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Capturer benefits. **Status:** New proposed routing.

**Your move**
- Nice! You picked up their {piece}.
- A free minor piece for you in the checked line.
- That is a handy material gain for you.


**Opponent’s move**
- Oops! They picked up your {piece}.
- Your minor piece is gone without adequate compensation.
- They found the capture and won a piece.
- The {piece} just got collected.
- Oops. A piece gone.
- The opponent has picked up a minor piece.
- The {piece} on {square} is off the board.
- That was a costly little transaction.
- A minor piece lost without adequate compensation.
- One less minor piece to work with.
- The material account takes a hit.
- That {piece} needed a bit more protection.
- The capture costs a piece.
- A bishop or knight is a lot to give away for nothing.
- The material loss has actually happened.
- That piece has come off the board.
- A costly capture to review.
- The opponent found the material gain.
- The {piece} is the casualty of the sequence.


### `many-good-options` · Many good choices, but not this one

**Criteria:** At least three distinct legal alternatives other than played move pass same-depth quality threshold; played move meaningfully inferior. Not a unique-move position.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover errs. **Status:** New proposed routing.

**Your move**
- You had many good moves in this position, but this wasn’t one of them.
- A whole buffet of good moves, and you ordered the wrong thing.
- There were several sensible moves available to you.
- You had a selection of better moves and found the detour.
- You had many good moves in this position, but this wasn't one of them.
- A whole menu of good choices, and we went off-menu.
- Several perfectly good options were available. This one, unfortunately, was not among them.
- You didn't have to find a miracle here; there were several strong alternatives.
- A choice of good moves, and somehow we found the detour.
- You had options. Quite a few, actually.
- Several good options were available; {best} is one of them.
- A buffet of good moves, and we ordered the wrong thing.


**Opponent’s move**
- Your opponent had plenty of good choices. This was not one of them.
- They had options. They chose the unfortunate one.
- The other side did not need a miracle here, just a better move.
- Of all their good options, they missed the lot.
- They had a whole menu of good moves and went off-menu.
- Plenty of choices for them; unfortunately, this was the wrong one.
- They did not need to find a single miracle move.
- Their alternatives were considerably better.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- There were plenty of ways to play this position well.
- The board wasn't short of decent moves.
- The position offered a few sensible routes, but {move} wasn't one of the better ones.
- A good selection of alternatives went unused.
- No shortage of better candidates here.
- This was not a one-move puzzle.
- The alternatives are worth a look.
- Lots of choices, not a great choice.
- The position was more forgiving than this move made it look.
- There was room for choice here. Unfortunately, the played move costs more.


### `winning-routine` · Routine move while winning

**Criteria:** Before and after, mover is winning by configured reliable outcome band; grade Best/Excellent/Good or routine accurate mate progression; no salient tactic or material event.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover benefits. **Status:** New proposed routing.

**Your move**
- Still winning. Carry on.
- You’re on track.
- Keep it simple. You have the edge.
- Another step towards your win.
- On we go.
- The engine still likes your chances with accurate play.


**Opponent’s move**
- They’re still winning with accurate play.
- They keep their advantage intact.
- Your opponent continues the conversion.
- They’re not giving you much back here.
- They keep the win in hand.
- Another routine turn in their winning position.
- No unnecessary drama from your opponent.
- They preserve the advantage.
- They still have the better position.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Still winning.
- Nothing fancy needed.
- The winning position remains winning.
- Steady progress isn't always dramatic.
- The advantage is intact.
- No change of destination.
- Keep converting.
- The engine still evaluates the position as winning.
- The important part is that the win survives.
- A routine move in a winning position.
- Still in the driver's seat with accurate play.
- No need for fireworks.
- Keep it tidy.
- Another turn with the winning outcome preserved.
- The position is still doing well.
- There's no major story to tell on this move.
- The win remains available.
- Still on course.
- The advantage is holding.
- A quiet moment in the conversion.
- Good enough for the job.
- The result band stays winning.


### `equal-routine` · Routine move while equal

**Criteria:** Before and after roughly equal; acceptable grade; stable search; no salient event.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Neutral. **Status:** New proposed routing.

**Your move**
- You keep things level.
- Still about even after your move.


**Opponent’s move**
- They keep things level.
- Still about even after theirs.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Still about level.
- Nothing dramatic here.
- The balance holds.
- Even-steven.
- Neither side gains a decisive edge from this move.
- The position remains roughly equal.
- No big swing.
- The evaluation stays in the same neighbourhood.
- On to the next decision.
- Still a game of two sides.
- The engine sees a balanced position.
- The move keeps things level.
- A fairly uneventful turn.
- No major change in the balance.
- The board is still in equilibrium.
- Nothing to write home about.
- The position hasn't tipped either way.
- Carry on. There's plenty to play for.
- The game stays balanced.
- Still all to play for.


### `losing-best` · Best move in a lost position

**Criteria:** Mover already losing with best play and remains losing; grade Best or Excellent, no stronger story; avoid claiming forced loss on centipawn estimate alone.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover resists. **Status:** New proposed routing.

**Your move**
- Good move from you, difficult position.
- Keep making them earn it.
- The position is rough, but your move is good.
- Not much comfort in the evaluation, but you found a good choice.
- Keep making the opponent earn it.
- You made a good move here. The earlier position is the problem.


**Opponent’s move**
- They found a strong move despite their difficult position.
- They’re making you earn it.
- Their move is accurate even though the position is difficult.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The position is difficult, but this is a strong attempt.
- Best move, tough position.
- That's a sensible way to keep resisting.
- The engine still evaluates the position as losing, but this move is among the strongest.
- Good decision in a bad position.
- The engine likes this move more than the alternatives, even if the position remains difficult.
- No miracle here, just accurate play.
- The best available move doesn't always fix the earlier damage.
- A useful bit of resistance.
- A tough situation handled as well as the search suggests.
- Don't confuse the move grade with the position's outcome.
- Still a difficult ending, but the decision was accurate.
- An accurate response in an unfavourable position.
- The evaluation is rough; the move is not.
- Credit for finding the strongest available resistance.
- There is still a game to play.
- Best doesn't have to mean winning.


### `winning-but-error` · Inferior move but still winning

**Criteria:** Mover remains winning despite meaningful evaluation loss; grade Inaccuracy/Mistake/Blunder as supported; no lost win.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover errs. **Status:** New proposed routing.

**Your move**
- You still have a win, but you’ve made it harder.
- No need to add that much drama to your conversion.
- You haven't thrown the win away, but you've made it less comfortable.


**Opponent’s move**
- They still have a win, but they’ve made it harder.
- Your opponent gives you some room to breathe, but remains winning.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- Still winning, but that move makes the job harder.
- The advantage survives the wobble.
- A costly mistake, not necessarily a lost game.
- The winning outcome is still available with accurate play.
- The position can afford the error, but don't make a habit of it.
- A detour while holding the lead.
- The engine sees a better way to convert.
- The winning edge remains, with a noticeable cost.
- A reminder not to relax too early.
- The advantage took a hit without disappearing.
- The engine still sees a winning position.
- The win remains; the precision doesn't.
- A little unnecessary drama in the conversion.
- There is still a winning path from here.
- Rewind this one, even though the win survives.


### `losing-but-error` · Inferior move while already losing

**Criteria:** Mover was losing, remains losing, and reliable comparison shows a meaningful further loss.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover errs. **Status:** New proposed routing.

**Your move**
- You were already in trouble; this doesn’t help.
- There was a better way for you to resist.
- Not the best way to make the opponent work for it.


**Opponent’s move**
- They were already in trouble; this doesn’t help.
- They miss a more resilient option.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- The position was already difficult, and this makes it worse.
- A further concession in an unfavourable position.
- There was a better way to resist.
- The engine finds a more resilient alternative.
- That doesn't help the defence.
- The losing position becomes more difficult.
- A tough position doesn't make every move equally good.
- The earlier problem remains, with an additional cost.
- The position deserved a more stubborn response.
- A move worth reviewing even in a lost position.
- There was still a more accurate option.


### `quiet-endgame-best` · Quiet accurate endgame move

**Criteria:** Verified endgame phase; Best/Excellent; no capture, check, promotion, material swing, forced-mate transition or salient motif.

**Grade:** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover plays well. **Status:** New proposed routing.

**Your move**
- Yep. Your endgame move does its job.
- No lecture today. You got it.
- Keep going.


**Opponent’s move**
- Their quiet endgame move does its job.
- No fireworks from them, just accuracy.
- They play another accurate endgame move.
- They quietly keep the ending moving.
- A simple, accurate endgame turn from them.
- Nothing fancy from your opponent.
- They get another quiet move right.
- Their move needs no grand explanation.


**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- That's all that was needed.
- A quiet endgame move. Nice.
- No fireworks. No lecture.
- The endgame is ticking along.
- A little bit of endgame housekeeping.
- The engine approves of the quiet move.
- Nothing flashy to report.
- A perfectly useful endgame turn.
- The position doesn't need a tactical extravaganza.
- Just good endgame chess.
- That'll do for now.
- A small move with no need for a big speech.
- No fanfare required.
- Another accurate turn.
- Simple and effective.
- Onwards, quietly.
- The endgame continues.
- No notes on this one.
- The move is doing its job.


## 12. Additional everyday situations and outcome transitions

### `check-only` · Ordinary check

**Criteria:** Selected move gives legal check, not mate; no verified stronger tactic or claim of material gain.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- Check!
- You give the king something to do.
- Ding! Check.
- Your move comes with check.


**Opponent’s move**
- Your king is in check.
- They give check.
- Your opponent rings the check bell.
- You need to answer their check.


### `check-evasion` · Ordinary legal check evasion

**Criteria:** Mover was in check and now legally escapes; more than one legal response; no stronger motif.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- Out of check. Onwards.
- Your king is no longer in check.
- That deals with the immediate check.


**Opponent’s move**
- They get out of check.
- Their king is no longer in check.
- They handle the immediate check.


### `rook-won-actual` · Actual uncompensated rook capture

**Criteria:** Selected move captures enemy rook; verified net rook-value gain without adequate compensation; no equal trade.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- A rook for your collection!
- You picked up a rook. Lovely.
- A hefty material gain for you.


**Opponent’s move**
- Oof. They just won your rook.
- Your rook has left the building.
- They collect your rook without adequate compensation.


### `queen-hang` · Queen left available

**Criteria:** Selected move allows profitable queen capture or forced queen loss; not yet captured; no adequate compensation.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- Your queen is in serious trouble.
- Careful! That queen can be taken.
- Your queen might need a word with you.


**Opponent’s move**
- Their queen is available for you to win.
- They have left their queen exposed.
- Look at your queen-winning reply, {reply}.


### `rook-hang` · Rook left available

**Criteria:** Selected move allows profitable rook capture; no compensation; not yet captured.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- Your rook is on offer, and not in a good way.
- That rook could cost you.
- Uh-oh. Watch your rook.


**Opponent’s move**
- They’ve left a rook for you to win.
- Your reply {reply} can win their rook.
- Their rook is vulnerable to a profitable capture.


### `missed-free-piece` · Missed material win

**Criteria:** Preferred move wins uncompensated material; selected move fails to retain that opportunity.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- There was a {piece} to win!
- You walked past a useful piece of material.
- {best} was your material-winning chance.


**Opponent’s move**
- They missed a chance to win your {piece}.
- They left that opportunity on the board.
- {best} was their chance to win material.


### `mate-still-winning` · Forced mate disappears but mover still winning

**Criteria:** Before selected move mover had reliable forced mate; after no reliable mate score but position remains winning; no assumption mate impossible.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- The engine no longer sees the forced mate, but you’re still winning.
- You missed the direct finish. The win is still on.
- You can still win; it just isn’t the same mating puzzle.


**Opponent’s move**
- They lose the displayed forced mate, but still have the advantage.
- They miss the direct finish without throwing away the win.
- They remain winning, even without a verified forced mate.


### `mate-distance-shorter` · Mating route gets shorter

**Criteria:** Comparable reliable mate scores show a shorter mate for mover after accounting for consumed move; distinguish defender error.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- You found a more direct finish.
- The finish line just got closer for you.
- That speeds up your mating sequence.


**Opponent’s move**
- Their route to mating you gets shorter.
- Their mating route is now shorter.
- They have a quicker finish now.


### `defender-mate-resist` · Best resistance against forced mate

**Criteria:** Mover faces forced mate before and after; selected move among longest verified legal resistance routes.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- You’re making them work for the mate.
- Best resistance, even here.
- You keep fighting in a forced loss.


**Opponent’s move**
- They’re making you work for the mate.
- They choose the strongest resistance.
- They don’t make the finish any easier for you.


### `defender-mate-shortens` · Defender hastens own forced loss

**Criteria:** Mover faces forced mate and selected move gives attacker shorter mate than best resistance, with comparable distances.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- That makes their mating job easier.
- Your king has even less time now.
- You had a way to resist for longer.


**Opponent’s move**
- They’ve given you a shorter route to mate.
- Their king has even less time now.
- They could have held out for longer.


### `winning-to-losing` · Winning position becomes losing

**Criteria:** Reliable outcome flips from mover winning to mover losing; use Catastrophe only under its separate confirmed grade rule.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- That’s a complete reversal of fortune for you.
- You had the advantage. Now the other side has it.
- The board has turned upside down.


**Opponent’s move**
- Your opponent has gone from winning to losing.
- They’ve handed the advantage over to you.
- That changes your prospects dramatically.


### `equal-to-losing` · Equal position becomes losing

**Criteria:** Reliable evaluation changes from equal to mover losing; no required mate proof.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- You’ve gone from level to a difficult position.
- That’s a big swing against you.
- The even position slips away from you.


**Opponent’s move**
- They’ve gone from level to a losing position.
- The balance has tipped your way.
- They give up the balance here.


### `losing-to-equal` · Losing position recovers to equal

**Criteria:** The mover was losing before the preceding opponent error; that error creates an equalising resource and selected move successfully exploits it, retaining equality. Do not attribute the entire swing to the selected move.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- Back in business! You’re level again.
- You’ve found a way to get back to level.
- Quite the recovery from you.


**Opponent’s move**
- They’re back in the game.
- They’ve recovered the balance.
- Your opponent finds their way back to equality.


### `losing-to-winning` · Losing position becomes winning

**Criteria:** The mover was losing before the preceding opponent error; that error creates a winning chance and selected move successfully exploits it. Confirm winning evaluation after selected move. Attribute the initial swing to the previous error, not the selected reply.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- What a turnaround for you!
- You now have the winning advantage.
- From trouble to opportunity. Quite a swing.


**Opponent’s move**
- They’ve turned the tables on you.
- They now have the winning advantage.
- Your opponent comes out ahead after the reversal.


### `opening-exit` · First move outside opening book

**Criteria:** Book matched previous position/moves; selected legal move not in configured book; not inherently inaccurate.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- And we’re out of the book. Time to think!
- Your own route begins here.
- No more opening-book guidance for this move.


**Opponent’s move**
- Your opponent leaves the opening book.
- They choose a move outside the known line.
- They step into uncharted territory for this book.


### `promotion-quiet` · Routine safe promotion

**Criteria:** Actual promotion, no immediate mate, decisive newly created threat or material loss; chosen piece supported by evaluation.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- Congratulations to your pawn on its new job!
- Your little pawn made the whole trip.
- New piece unlocked.


**Opponent’s move**
- Their pawn just got a promotion.
- Their pawn reaches the other end.
- They’ve got a new {piece}.


### `safe-trade-while-ahead` · Even exchange with advantage preserved

**Criteria:** Even material exchange confirmed; mover winning before and after; simplifies without conceding relevant advantage.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- You keep the advantage and take some pieces off. Nice.
- Less clutter, same winning position for you.
- You don’t need extra complications here.


**Opponent’s move**
- They trade down without giving up their advantage.
- They make the conversion a little simpler.
- Your opponent keeps things manageable.


### `ordinary-recapture` · Ordinary recapture

**Criteria:** Selected move recaptures on same square as previous capture; no special tactic or net-material assertion unless verified.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- You take back. Fair enough.
- Back comes the material on {square}.
- Your recapture is on the board.


**Opponent’s move**
- They take back.
- They recapture on {square}.
- A straightforward recapture from them.


### `only-good-not-forced` · Only strong move found, not only legal

**Criteria:** At least two legal moves; exactly one passes quality threshold among exhaustive or adequately proven candidates; do not claim forced win/draw unless verified.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- You found the one strong option here.
- A narrow target, and you hit it.
- You had legal alternatives, but this is the one that holds up.


**Opponent’s move**
- They found the one strong option here.
- They hit the narrow target.
- They had other legal moves, but this one is the strong choice.


### `quiet-defence` · Quiet defensive move

**Criteria:** Verified defensive purpose without forcing check/capture; no unsupported claim of unique move.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- Nice bit of quiet defence from you.
- You don’t need fireworks to defend.
- That keeps your position under control.


**Opponent’s move**
- They quietly deal with the threat.
- They cover the danger without making a fuss.
- Your opponent handles the threat quietly.


### `resignation` · Game ends by resignation

**Criteria:** PGN termination explicitly confirms resigning side; selected move is final recorded move; identify actual resigning player, not inferred from eval.

**Grade:** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Your move**
- You played the final move before they resigned.
- That was your last move. The opponent resigned.


**Opponent’s move**
- They played the final move before you resigned.
- That was their last move. You resigned.


## 13. Grade-only fallback when specific reasons are unavailable

### `grade-only-brilliant` · Brilliant without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Brilliant. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- Brilliant!
- What a find.
- One for the highlights.


**Opponent’s move**
- That’s a brilliant move from your opponent.
- They found a brilliant move.
- Credit to them for that one.


### `grade-only-great` · Great without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Great. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- Great move!
- Nicely found.
- That deserves a replay.


**Opponent’s move**
- Great move from your opponent.
- They found it.
- A strong moment for them.


### `grade-only-best` · Best without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Best. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- Yep.
- Spot on.
- Nice.
- No notes.


**Opponent’s move**
- They got it.
- Right on the money from them.
- Their move checks out.
- No complaints about their move.


### `grade-only-excellent` · Excellent without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Excellent. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- Excellent!
- Very close to the top choice.
- That’s a strong move.


**Opponent’s move**
- Excellent from them.
- They’re very close to the top choice.
- Good work from the other side.


### `grade-only-good` · Good without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Good. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- That works.
- Decent move.
- Not bad.


**Opponent’s move**
- That works for them.
- Decent move from them.
- A playable choice from the other side.


### `grade-only-book` · Book without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Book. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- Still in the book.
- Known territory.


**Opponent’s move**
- They’re still in the book.
- They stick to known theory.


### `grade-only-forced` · Forced without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Forced. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- Only one legal option.
- No choice here.


**Opponent’s move**
- They had only one legal option.
- They had no choice.


### `grade-only-inaccuracy` · Inaccuracy without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Inaccuracy. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- A small wobble.
- A little less precise.
- Not quite.


**Opponent’s move**
- A small wobble from them.
- They could be more precise.
- Not quite the best from them.


### `grade-only-mistake` · Mistake without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Mistake. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- That wasn’t quite the plan.
- Worth another look.
- Well, that costs you.


**Opponent’s move**
- They’ve made a mistake.
- Their move is worth another look.
- That costs them.


### `grade-only-miss` · Miss without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Miss. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- A chance went begging.
- One to revisit.
- Almost, but not quite.


**Opponent’s move**
- They let a chance slip.
- They missed an opportunity.
- They could have done better.


### `grade-only-blunder` · Blunder without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Blunder. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- Oof.
- Zoinks!
- That’s a big one.


**Opponent’s move**
- A costly move from your opponent.
- They’ve made a serious error.
- That’s a major setback for them.


### `grade-only-catastrophe` · Catastrophe without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Catastrophe. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- A decisive error.
- That’s a catastrophic swing.


**Opponent’s move**
- A decisive error from them.
- Their move changes the game dramatically.


### `grade-only-pending` · Pending without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Pending. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- Still being reviewed.


**Opponent’s move**
- Still reviewing their move.


### `grade-only-unrated` · Unrated without a verified explanation

**Criteria:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.

**Grade:** Unrated. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Your move**
- No reliable verdict yet.


**Opponent’s move**
- No reliable verdict on their move yet.


## 14. Optional second-sentence and modular detail library

These are separate components, not mandatory additions. All use mover-relative branch bindings. Prefer no second sentence if the first is sufficient. Any user-addressed advice is directed to the viewer studying the game, not an instruction attributed to the opponent. Do not use a detail when its own stronger claim has not been verified.

### `assessment-grade` · Assessment

**Requires:** board. Also verify all claims and bind the correct branch and actor.

- The verdict on {move}: {grade}.
- The review classifies this as {grade}.
- {grade}. That's the grade for this one.
- {move} receives the {grade} classification.
- The engine review marks this move {grade}.
- This one goes down as {grade}.
- The classification here is {grade}.
- On the review scale, {move} is {grade}.


### `assessment-forced` · Assessment

**Requires:** legality. Also verify all claims and bind the correct branch and actor.

- No choice here.
- Only one legal move.
- The board has made the decision.
- {move} was compulsory.
- Everything else is illegal.
- One option on the menu.
- There was no legal alternative to {move}.
- Nothing to debate on this turn.


### `assessment-book` · Assessment

**Requires:** book. Also verify all claims and bind the correct branch and actor.

- Still in the book.
- Theory has seen this before.
- We're in the {opening}.
- A recognised opening move.
- {move} follows established theory.
- The opening book is still relevant.
- A familiar opening route.
- This position and move are known in the book.


### `assessment-uncertain` · Assessment

**Requires:** evaluation. Also verify all claims and bind the correct branch and actor.

- The current search leans towards {best}.
- The engine tentatively prefers {best}.
- The analysis is not a final verdict.
- {best} leads the current search.
- The engine puts {best} at around {bestEval}.
- Treat the preference as provisional.
- The search favours {best} for now.


### `consequence-capture` · Board consequence

**Requires:** board. Also verify all claims and bind the correct branch and actor.

- There goes the {piece} on {square}.
- {move} collects the {piece}.
- One less {piece} on the board.
- The capture takes place on {square}.
- The {piece} is removed by {move}.
- That's a capture of the {piece}.
- The first piece to come off is the {piece}.
- {move} takes material on {square}; the recaptures still matter.


### `consequence-attacked` · Board consequence

**Requires:** motif. Also verify all claims and bind the correct branch and actor.

- {target} is now under pressure.
- A new threat against {target}.
- {move} brings {target} into the picture.
- The attack now points at {target}.
- Watch {target} after this move.
- The move puts pressure on a specific target: {target}.
- {target} has something new to worry about.
- The board changes for {target}.


### `consequence-line` · Board consequence

**Requires:** position. Also verify all claims and bind the correct branch and actor.

- The line from {from} to {square} opens.
- That opens up a new route.
- There is a clear line towards {square}.
- The obstruction between {from} and {square} is gone.
- The long-range geometry changes.
- The line is open for business.
- {move} clears the relevant line.
- The new route runs from {from} to {square}.


### `consequence-king` · Board consequence

**Requires:** checks. Also verify all claims and bind the correct branch and actor.

- Check!
- The king needs an answer.
- The move comes with check.
- {move} demands a response to check.
- The king is under immediate attack.
- The other side must get out of check.
- That is a forcing check.
- The next move has to deal with the king's safety.


### `consequence-restrict` · Board consequence

**Requires:** position. Also verify all claims and bind the correct branch and actor.

- {square} is taken away.
- Less room to work with.
- The other side loses access to {square}.
- {move} restricts the available space.
- The restriction matters on {square}.
- That shuts off a useful square.
- One less square available.
- The move limits access to {square}.


### `motif-create` · Creates a motif

**Requires:** motif. Also verify all claims and bind the correct branch and actor.

- There's the {motif} idea.
- {move} creates {motif}.
- The pattern to notice is {motif}.
- {target} is involved in the {motif}.
- This is a case of {motif}.
- The tactical or strategic mechanism is {motif}.
- Watch how {move} sets up the pattern against {target}.
- The move brings {motif} into play.


### `motif-threaten` · Threatens a motif

**Requires:** motif, line. Also verify all claims and bind the correct branch and actor.

- The next idea is {motif}.
- {target} is the subject of the threatened {motif}.
- Watch for {motif} in the continuation.
- The threat is there even before it lands.
- {move} sets up a threat involving {target}.
- The other side has to account for {motif}.
- This creates a potential {motif} against {target}.
- The threat deserves a closer look.


### `motif-exploit` · Allows a motif

**Requires:** motif, line. Also verify all claims and bind the correct branch and actor.

- {reply} is where the {motif} comes in.
- The reply uses {motif} against {target}.
- Watch the pattern in {reply}.
- The tactical idea appears in the response.
- {target} is the focus of the reply's {motif}.
- That's the mechanism behind {reply}.
- The response exploits {motif}.
- Follow {reply} to see the pattern.


### `motif-alternate` · Alternative uses a motif

**Requires:** motif, line. Also verify all claims and bind the correct branch and actor.

- The other idea is {motif}.
- {best} uses a different mechanism.
- Look at {motif} in the preferred line.
- The better candidate relies on {motif}.
- There is another way to approach the position: {best}.
- The alternative brings {motif} into play.
- Compare the pattern in the other line.
- {best} changes the tactical approach.


### `motif-prevent` · Prevents a motif

**Requires:** motif, line. Also verify all claims and bind the correct branch and actor.

- {square} is the key defensive square.
- That stops the {motif} idea.
- The pattern no longer works after {move}.
- {move} covers the relevant square.
- The defensive point is control of {square}.
- The move takes {motif} out of play.
- The threat of {motif} is neutralised.
- Watch how the move prevents the pattern.


### `motif-overlook` · Overlooks a motif

**Requires:** motif, line. Also verify all claims and bind the correct branch and actor.

- The {motif} was worth spotting.
- The alternative has a {motif} available.
- {best} brings the missing idea into play.
- The played move overlooks this pattern.
- A missed chance to use {motif}.
- The idea to investigate is in {best}.
- The position offered {motif}.
- Rewind and find that pattern.


### `motif-later` · Occurs later in the line

**Requires:** motif, line. Also verify all claims and bind the correct branch and actor.

- The pattern appears a little later.
- Wait for {followup}.
- The {motif} emerges after {followup}.
- Don't stop at the first move.
- The continuation is where the mechanism becomes visible.
- The idea takes another step to show itself.
- {followup} brings the pattern into focus.
- Look further down the line for {motif}.


### `motif-possible` · Possible continuation

**Requires:** line. Also verify all claims and bind the correct branch and actor.

- {followup} is worth a look.
- Try following the sample line a little further.
- The illustrative continuation includes {followup}.
- Watch what happens at {followup}.
- One useful line to explore is the one containing {followup}.
- This is a sample, not the only possible continuation.
- There is something to notice further down the line.
- {followup} gives you a concrete position to examine.


### `reply-capture` · Opponent reply

**Requires:** line, material. Also verify all claims and bind the correct branch and actor.

- {reply} collects the {piece}.
- There goes the {piece} on {square}.
- The reply takes material on {square}.
- The response is a capture of the {piece}.
- {reply} removes the {piece} from the board.
- The other side can take the {piece}.
- Look at the capture available in reply.
- The first consequence in the line is {reply}.


### `reply-check` · Opponent reply

**Requires:** line, checks. Also verify all claims and bind the correct branch and actor.

- Check comes in reply.
- {reply} is a check.
- The reply makes the king respond.
- The king faces a check after {reply}.
- Watch for the checking move.
- The response is forcing in the sense that it gives check.
- The other side can answer with check.
- {reply} brings the king into the calculation.


### `reply-fork` · Opponent reply

**Requires:** line, motif. Also verify all claims and bind the correct branch and actor.

- Uh-oh, a fork.
- {reply} hits {target1} and {target2}.
- The reply creates a double attack.
- Two targets are caught in the fork.
- Both {target1} and {target2} come under attack.
- The response is a tactical fork.
- The fork is the reason to study {reply}.
- One attacker, two targets in the reply.


### `reply-pin` · Opponent reply

**Requires:** line, motif. Also verify all claims and bind the correct branch and actor.

- The reply creates a pin.
- The {piece} on {square} is pinned by {reply}.
- Look at the pieces lined up after {reply}.
- The response restricts the {piece} through a pin.
- There is a pinning tactic in the line.
- The relevant geometry is on {square}.
- {reply} puts the {piece} in an awkward alignment.
- The pin deserves attention before choosing the move.


### `reply-sacrifice` · Opponent reply

**Requires:** line, sacrifice. Also verify all claims and bind the correct branch and actor.

- The reply offers material.
- The {piece} is put on offer by {reply}.
- An interesting material offer in response.
- Don't assume the offer has to be accepted.
- The reply introduces a sacrifice.
- Watch the continuation before judging the offered {piece}.
- The response is willing to give up the {piece}.
- The material offer changes the calculation.


### `reply-defence` · Opponent reply

**Requires:** line, threat. Also verify all claims and bind the correct branch and actor.

- The response deals with {threat}.
- {reply} is the defensive resource.
- That threat meets an answer.
- The reply neutralises the concrete idea.
- {threat} no longer works after the response.
- The defensive detail lies in {reply}.
- The other side has a way to stop the threat.
- Watch how the reply handles {threat}.


### `reply-position` · Opponent reply

**Requires:** line, position. Also verify all claims and bind the correct branch and actor.

- The reply improves {advantage}.
- {reply} is a useful positional response.
- The other side can improve its position.
- The benefit in the reply is {advantage}.
- The position changes in favour of the replying side's plan.
- Look at the positional result of {reply}.
- The reply has a concrete strategic purpose.
- That is a positional idea worth seeing.


### `reply-mate` · Opponent reply

**Requires:** line, mate. Also verify all claims and bind the correct branch and actor.

- {reply} starts the forced finish.
- A mating reply is available.
- Mate in {distance} starts with {reply}.
- The response puts a forced mate on the board.
- The king has no way to avoid the verified mating route.
- Watch the mating sequence beginning with {reply}.
- The answer is a forced mate, not just a threat.
- The reply begins the road to checkmate.


### `reply-draw` · Opponent reply

**Requires:** line, draw. Also verify all claims and bind the correct branch and actor.

- The reply keeps a drawing route open.
- {reply} preserves the defensive resource.
- There is a path to a draw in the response.
- The applicable resource is {drawRule}.
- The draw remains available in this line.
- The other side has a drawing option after {reply}.
- The response has a useful saving idea.
- Follow the line to understand how the draw is preserved.


### `reply-quiet` · Opponent reply

**Requires:** line. Also verify all claims and bind the correct branch and actor.

- {reply} is the move to look at next.
- A quiet reply in the sample line.
- Try the continuation with {reply}.
- The illustrative response is {reply}.
- Keep following the sample variation.
- This line continues with {reply}.
- The next move to examine is {reply}.


### `reply-uncertain` · Opponent reply

**Requires:** evaluation, line. Also verify all claims and bind the correct branch and actor.

- The search currently favours {reply}.
- The response is an engine preference, not a unique proof.
- {reply} leads the current reply list.
- Other replies may be close in strength.
- The engine leans towards {reply} for now.
- Treat this as a candidate continuation.
- The search suggests {reply}.
- The reply is worth comparing with alternatives.


### `line-follow` · Continuation

**Requires:** line. Also verify all claims and bind the correct branch and actor.

- The next thing to notice is {followup}.
- Keep going past {reply}.
- After {reply}, watch {followup}.
- The continuation is the interesting bit.
- Follow the line from {reply} to {followup}.
- Don't stop the calculation too soon.
- The sample line takes another step at {followup}.
- The point becomes clearer further into the variation.


### `line-checks` · Continuation

**Requires:** checks, line. Also verify all claims and bind the correct branch and actor.

- The checks keep coming.
- Follow {checks}.
- Watch the king through the checking sequence.
- The line contains the checks {checks}.
- These are the verified checking moves in the variation.
- The checks are the feature to study.
- Trace the sequence rather than just the first check.
- Look at how each check changes the king's options.


### `line-mate` · Continuation

**Requires:** mate, line. Also verify all claims and bind the correct branch and actor.

- The line ends in mate.
- The finish is forced in {distance}.
- Mate is on the horizon.
- The checked route has a mating result.
- The attack has a forced finish.
- Follow the mating route to the end.
- The king cannot avoid the verified sequence's result.
- The mating distance is {distance}.


### `line-draw` · Continuation

**Requires:** draw, line. Also verify all claims and bind the correct branch and actor.

- The checked line contains a drawing resource.
- The position can return to a draw under {drawRule}.
- The route to a draw is available here.
- Follow the line to see the draw mechanism.
- The draw is the point of the continuation.
- This sequence has a verified drawing outcome.
- The relevant rule is {drawRule}.
- The continuation explains the defensive resource.


### `material-pawn` · Material consequence

**Requires:** material, line. Also verify all claims and bind the correct branch and actor.

- A pawn goes missing in this line.
- The pawn on {square} is the material gain.
- One pawn is won in the continuation.
- A small but tangible material payoff.
- The line picks up the pawn on {square}.
- The material count goes in the winning side's favour by a pawn.
- The pawn is there for the taking in the checked variation.
- The pawn gain is the point here.


### `material-minor` · Material consequence

**Requires:** material, line. Also verify all claims and bind the correct branch and actor.

- The {piece} is won in the line.
- There is a minor-piece gain.
- The piece on {square} falls in the continuation.
- The line comes out ahead by a minor piece.
- The material payoff is the {piece}.
- The gain becomes clear on {square}.
- The checked variation wins that piece.
- A concrete minor-piece gain rather than just pressure.


### `material-exchange` · Material consequence

**Requires:** material, line. Also verify all claims and bind the correct branch and actor.

- The continuation wins the exchange.
- The material imbalance favours the side winning the rook for a minor piece.
- The exchange gain appears after {followup}.
- That is a net exchange gain in the line.
- Follow the trade all the way through.
- A rook-for-minor gain is the material result.
- The exchange is the payoff of the variation.
- The line leaves a favourable exchange imbalance.


### `material-rook` · Material consequence

**Requires:** material, line. Also verify all claims and bind the correct branch and actor.

- The rook on {square} falls.
- A rook is lost in the continuation.
- The rook is the big material event.
- Watch the capture after {followup}.
- The checked line wins the rook.
- That rook is in trouble in the variation.
- The material payoff involves the rook on {square}.
- The rook does not survive the checked sequence.


### `material-queen` · Material consequence

**Requires:** material, line. Also verify all claims and bind the correct branch and actor.

- The queen is the expensive part of the line.
- There goes the queen on {square} in the continuation.
- The checked variation wins the queen.
- The queen falls after {followup}.
- A huge material consequence.
- The material swing involves the queen.
- Follow the line to the queen capture.
- The queen is the major target in this sequence.


### `material-even` · Material consequence

**Requires:** material, line. Also verify all claims and bind the correct branch and actor.

- The trade balances out.
- No net material gain in this exchange.
- The captures even out after {reply}.
- Both sides trade equivalent material.
- The material account is level across the exchange.
- Don't count the first capture as a free piece.
- The recapture brings the trade back into balance.
- An even trade in the checked line.


### `material-temporary` · Material consequence

**Requires:** material, sacrifice, line. Also verify all claims and bind the correct branch and actor.

- The material comes back.
- A temporary offer rather than a permanent loss.
- {followup} recovers the material.
- Keep counting beyond the first capture.
- The {piece} is offered for a later recovery.
- The initial material dip is temporary.
- The recovery is part of the same line.
- The sacrifice is temporary in this continuation.


### `material-compensation` · Material consequence

**Requires:** sacrifice, position, line. Also verify all claims and bind the correct branch and actor.

- The offer buys {advantage}.
- The material cost is justified by the positional benefit.
- The {piece} goes in return for compensation.
- The point of the offer is {advantage}.
- There is more to the position than the material count.
- The sacrifice has a concrete payoff.
- The benefit makes the material offer meaningful.
- Look at what the sacrifice achieves.


### `material-insufficient` · Material consequence

**Requires:** sacrifice, evaluation, line. Also verify all claims and bind the correct branch and actor.

- The compensation isn't enough.
- The offer doesn't hold up in the checked line.
- {reply} accepts the {piece}, and the evaluation suffers.
- The position does not justify the material cost.
- The engine puts the resulting position at {eval}.
- The sacrifice needs more in return than it gets.
- The material deficit is not adequately compensated.
- The line does not support the offer.


### `material-recapture-loss` · Material consequence

**Requires:** material, line. Also verify all claims and bind the correct branch and actor.

- Taking back doesn't fix the whole problem.
- The recapture only tells part of the story.
- The line still costs {material} material points.
- The capture back on {square} doesn't recover enough.
- The material balance remains worse after the sequence.
- Keep counting after the recapture.
- The apparent recovery is incomplete.
- The checked line still ends with a material loss.


### `material-none` · Material consequence

**Requires:** material, line. Also verify all claims and bind the correct branch and actor.

- No net material change in the checked moves.
- The material account stays the same.
- This line is not about a material swing.
- The variation leaves the material balance unchanged.
- There is no material gain or loss over this measured segment.
- Look at the position rather than the piece count.
- The checked sequence keeps the same net material balance.
- The effect of the move lies elsewhere than material.


### `alternative-plan` · Better alternative

**Requires:** position, line. Also verify all claims and bind the correct branch and actor.

- {best} has a different plan.
- The better idea is {bestIdea}.
- Try the approach with {best}.
- The alternative is about {bestIdea}.
- There is another plan worth considering.
- Compare the purpose of the two moves.
- {best} takes the position in a different direction.
- The alternative focuses on {bestIdea}.


### `alternative-tactic` · Better alternative

**Requires:** motif, line. Also verify all claims and bind the correct branch and actor.

- The tactic belongs to the {best} line.
- {best} makes {motif} possible after {reply}.
- Look at the other branch for {motif}.
- The alternative has a tactical idea.
- The pattern appears in the variation beginning with {best}.
- {best} is the candidate to examine for this tactic.
- The reply in the better line helps reveal the pattern.
- There is a stronger tactical approach in {best}.


### `alternative-score` · Better alternative

**Requires:** evaluation. Also verify all claims and bind the correct branch and actor.

- The engine prefers {bestEval} after {best} to {eval} after {move}.
- From the mover's perspective, the scores are {bestEval} and {eval}.
- Compare {best}: {bestEval}, with {move}: {eval}.
- The score difference is the evidence here.
- The two lines have different search evaluations.
- The engine comparison favours the alternative.
- The current mover-relative scores are {bestEval} for {best} and {eval} for {move}.
- The numbers distinguish the two candidates without proving a specific tactic.


### `alternative-draw` · Better alternative

**Requires:** draw, line. Also verify all claims and bind the correct branch and actor.

- {best} keeps the saving resource.
- The drawing route survives in the alternative.
- The better defensive line starts with {best}.
- There is a route to a draw with {best}.
- After {reply}, the drawing idea is still available in that branch.
- The alternative preserves the chance to hold.
- The line beginning with {best} keeps the draw within reach.
- Compare the drawing continuation instead.


### `alternative-only` · Better alternative

**Requires:** all-roots, line. Also verify all claims and bind the correct branch and actor.

- One move preserves {result}.
- {best} is the sole way to keep {result}.
- The result depends on finding {best}.
- Other legal options do not preserve this outcome.
- There is exactly one move that maintains {result}.
- The position leaves a very narrow margin for error.
- The only move for this outcome is {best}.
- One route to the required result remains.


### `takeaway-check` · Takeaway

**Requires:** checks, line. Also verify all claims and bind the correct branch and actor.

- Check the checks before deciding.
- Look at forcing moves first.
- Compare the checking candidate {best}.
- Before committing to {move}, examine the checks.
- A quick scan of checks may reveal the idea.
- Look at what the king can do in response to {best}.
- The checks are worth calculating before you choose.
- Use this position to practise evaluating checks.


### `takeaway-count` · Takeaway

**Requires:** material, line. Also verify all claims and bind the correct branch and actor.

- Keep counting!
- The final material balance matters, not the first capture.
- Follow the trade through {followup}.
- Don't put the pencil down after one capture.
- Count both sides' captures.
- Recalculate the material at the end of the line.
- Use the full sequence to judge the trade.
- The last capture can change the story.


### `takeaway-target` · Takeaway

**Requires:** motif, line. Also verify all claims and bind the correct branch and actor.

- Look for the double attack.
- Can one move hit {target1} and {target2}?
- The two targets are the clue.
- Scan for a way to attack both targets.
- Compare the geometry of {target1} and {target2}.
- One attacker may be able to do two jobs.
- The target pair is worth remembering.
- Use this position to practise spotting double attacks.


### `takeaway-thread` · Takeaway

**Requires:** line. Also verify all claims and bind the correct branch and actor.

- Follow the whole variation.
- Start with {move}, then {reply}.
- Watch where {followup} fits into the sequence.
- The moves make more sense together.
- Keep the line in order.
- Calculate beyond the immediate reply.
- The next few moves tell the story.
- Revisit the continuation from the beginning.


### `takeaway-fallback` · Takeaway

**Requires:** board. Also verify all claims and bind the correct branch and actor.

- Take a closer look at {square}.
- What changes after {move}?
- Compare the board before and after the move.
- The useful starting point is {square}.
- Look at the concrete changes in the position.
- Take a moment to examine the resulting board.
- Start with the square that matters.


## 15. Placeholder dictionary

All placeholders are optional at library level and mandatory when used by a chosen variant. Use full SAN, properly formatted natural-language targets, and avoid duplicate articles (e.g. `{target}` may already contain “the”). `{side}` and `{opponent}` refer to the mover-relative chess side, never implicitly the viewer; prefer explicit colour when uncertain. `distance` is typed per scenario: mating turns for mate, verified timing for a pawn race. `piece` must describe the right role (captured, sacrificed, attacking, or exposed), not always the moving piece. `eval` is mover-relative.

| Token | Meaning | Format | Availability |
| --- | --- | --- | --- |
| `{move}` | Played move | SAN | Existing data or derived field |
| `{grade}` | Displayed classification | grade label | Existing data or derived field |
| `{best}` | First move of the preferred legal line | SAN | Existing data or derived field |
| `{reply}` | Reply in the specific branch being described | SAN | Existing data or derived field |
| `{followup}` | Later move in the same verified branch | SAN | Existing data or derived field |
| `{piece}` | Named piece with the role fixed by the component | single piece name | Existing data or derived field |
| `{pieces}` | Named pieces participating in the plan | plural piece name | Proposed structured field |
| `{target}` | A named target tied to a role and square | noun phrase | Existing data or derived field |
| `{target1}` | First verified target | noun phrase | Existing data or derived field |
| `{target2}` | Second verified target | noun phrase | Existing data or derived field |
| `{square}` | Relevant board square | algebraic square | Existing data or derived field |
| `{squares}` | List of relevant squares | conjoined squares | Existing data or derived field |
| `{from}` | Origin of move or attack ray | algebraic square | Existing data or derived field |
| `{file}` | File of the verified plan | lowercase a–h | Existing data or derived field |
| `{rank}` | Rank of the verified plan | 1–8 | Existing data or derived field |
| `{side}` | Colour responsible for the named action | colour name | Existing data or derived field |
| `{opponent}` | Other colour relative to side | colour name | Existing data or derived field |
| `{material}` | Absolute material delta for the named outcome | nonnegative piece points | Existing data or derived field |
| `{eval}` | Played-line evaluation from the mover’s perspective | signed pawn count or mate | Existing data or derived field |
| `{bestEval}` | Best-line evaluation from the same mover’s perspective | signed pawn count or mate | Existing data or derived field |
| `{previousEval}` | Evaluation before the stated change | signed pawn count or mate | Existing data or derived field |
| `{evaluationChange}` | Signed difference from comparable scores | signed pawn count | Existing data or derived field |
| `{distance}` | Mate distance when a mate is claimed | attacker moves as integer | Existing data or derived field |
| `{checks}` | List of legal checking moves in the same line | comma-separated SAN | Existing data or derived field |
| `{opening}` | Matched verified opening name | opening name | Existing data or derived field |
| `{motif}` | Chess mechanism supported by facts | noun phrase | Existing data or derived field |
| `{threat}` | Concrete move or plan prevented or allowed | short phrase | Proposed structured field |
| `{advantage}` | Named positional or tactical benefit | short phrase | Existing data or derived field |
| `{idea}` | Specific point the prose will describe | short phrase | Existing data or derived field |
| `{playedIdea}` | A phrase describing the played branch | short phrase | Proposed structured field |
| `{bestIdea}` | A phrase describing the alternative branch | short phrase | Proposed structured field |
| `{drawRule}` | Exact applicable rule or qualified resource | rule name | Existing data or derived field |
| `{result}` | The relevant result or outcome band | result or short outcome | Existing data or derived field |
| `{move1}` | First reference move for a recurring theme | numbered SAN | Proposed structured field |
| `{move2}` | Second reference move for a recurring theme | numbered SAN | Proposed structured field |

## 16. Acceptance checks

- Every original scenario ID is retained, and every new scenario has both actor pools.
- No unresolved placeholder reaches the UI; every template is gated by its own required facts.
- Test the same PGN from White and Black perspective: a captured pawn is a gain for the capturer and a loss for the victim.
- Test ordinary captures, exchanges, sacrifices, and prospective material losses separately.
- Test equal/winning/losing positions with every applicable grade, including a Best move in a lost position.
- Test mate in one, continued mate, longer mate, lost mate score but winning, actual loss of a win, defensive resistance and final checkmate.
- Test actual draw vs claim availability, stalemate vs mate, and repetition legality.
- Test unverified motifs, short PVs, missing score, unavailable placeholders, and review loading.
- Play through 30 quiet moves and confirm the coach does not repeat the same handful of lines or manufacture tactics.
- Proposed detector coverage must be integrated and tested in BestMove before enabling these pools. This content deliverable does not modify or test the live application.

## 17. Evidence-first observations and educational explanations (v2)

These are higher-specificity cases, not replacements for all prior scenarios. The most important expansion is the causal relationship between the board before and after the selected move. Each pool includes an observation, explanation and teachable idea for each perspective. The shorter alternatives are genuinely useful; the detailed options name the piece, square, continuation and reason where supported. Tags are metadata, never visible dialogue. `OBS` describes a verified fact; `EXPLAIN` connects cause and effect; `TEACH` connects the fact to a transferable skill. Humour is intentionally absent from these new technical pools.

### Evidence model for the developer

Construct a typed fact record from replayed legal positions and comparable engine searches: `preBoard`, `postBoard`, `playedMove`, `moverColor`, `viewerColor`, `grade`, `phase`, `beforeOutcome`, `afterOutcome`, actual capture event, legal attacks, legal recaptures, mobility, threats before and after, changed defence edges, verified branch continuations, material delta at a common horizon, score confidence, draw/mate proof, and game history. Each relationship has source square, target square, piece identity/colour and branch/ply. Separate geometric attack maps from legal capture/recapture availability. Derive reasons by comparing these facts; never infer a causal explanation from the evaluation drop alone.

For example, if the moved knight on f3 defended a bishop on h4, and after the knight moves the enemy bishop can legally take h4 without sufficient compensation, the coach can state the changed defence and the actual legal reply. If the bishop is still adequately protected, do not say it is free. If the capture already existed before the move, do not blame the defender's departure without a separately verified deterioration. If the bishop is a sound sacrifice, route to the sacrifice case rather than an error explanation.

Routing for an error: identify the newly enabled opponent reply, test its concrete mechanism, compare the stronger alternative, and select a relevant lesson. A grade+motif combination need not have its own prewritten pool for every possible combination: use the grade/outcome as a filter, the most explanatory motif as the core, and attach at most one independently verified complementary detail or one teaching sentence when useful. For positive moves, describe what changed in the player's favour; for opponent errors, describe the opportunity now available to the viewer. A grade is not proof of a tactic. A single move can affect several pieces; prefer the fact that accounts for the evaluation change, and mention additional factors only when independently supported.

**Coverage promise:** every legal standard-chess move can have a safe factual or grade-only fallback. This does not mean every strategic cause is detectable. Never claim exhaustive recognition of all chess positions or tactical combinations; use board facts and comparable lines when the specialized detector is missing. The current library is an authoring specification, not a tested implementation of these detectors.

### `abandoned-defender-free-capture` · Moving the last defender away

**Criteria:** A stationary friendly target was legally defended by the mover before the move; the moving defender no longer legally protects it; enemy already attacked target; profitable legal immediate capture with no sufficient compensation is verified. Require no adequate remaining defender for free-capture wording.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your {defender} is no longer protecting the {victim} on {victimSquare}.
- [EXPLAIN] Your {defender} on {defenderFrom} was guarding the {victim} on {victimSquare}. Moving it allows {captureReply}, which wins that piece.
- [TEACH] Before moving your {defender}, check what it is protecting. Here moving it gives up the {victim} on {victimSquare}.
- [OBS] Your {victim} on {victimSquare} needed that defender.
- [OBS] You've left the {victim} available to take with {captureReply}.
- [OBS] The {defender} no longer guards {victimSquare} from {dest}.
- [EXPLAIN] That {defender} was defending your {victim}. Now that you've moved it, the opposing {attacker} can take the {victim} on {victimSquare}.
- [EXPLAIN] The problem with {move} is what it leaves behind: the {victim} on {victimSquare} is no longer adequately protected.
- [EXPLAIN] Your opponent was already attacking the {victim}. The departure of your {defender} turns that attack into a material win with {captureReply}.
- [EXPLAIN] Compare {move} with {best}. The stronger line avoids giving up the {victim} through {captureReply}. [Require verified alternative avoids that loss.]
- [TEACH] Your {defender} has a defensive job as well as an attacking one. Check both before changing its square.
- [TEACH] Imagine the position without your moving piece on its original square. Which friendly pieces become vulnerable? Here it's the {victim}.
- [TEACH] After choosing a candidate move, scan the opponent's immediate captures. {captureReply} is the one to notice here.

**Opponent’s move**
- [OBS] Their {defender} has stopped protecting the {victim} on {victimSquare}.
- [EXPLAIN] Their {defender} on {defenderFrom} was guarding the {victim} on {victimSquare}. Now you can win it with {captureReply}.
- [TEACH] Look at what their {defender} used to protect. Its departure is what makes {captureReply} possible for you.
- [OBS] Their {victim} on {victimSquare} is now available to take.
- [OBS] You can take the {victim} with {captureReply}.
- [OBS] They have moved the guard away from {victimSquare}.
- [EXPLAIN] Their {defender} was protecting the {victim}. Once it moves, your {attacker} can take that piece.
- [EXPLAIN] You were already attacking their {victim}. Their move removes the protection that prevented a profitable capture.
- [EXPLAIN] The opportunity comes from the square they left, not the square they moved to. Their {victim} on {victimSquare} can now be won.
- [TEACH] Whenever your opponent moves, check the squares their piece used to guard. Here that leads to {captureReply}.
- [TEACH] Before taking the {victim}, verify the recaptures. The checked line is {playedLine}.
- [TEACH] Study the relationship between their {defender} and {victim}. The same pattern is worth recognizing when you're the one defending.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Before committing to a move, scan the moving piece's defensive responsibilities as well as its new attacking squares.

### `weakened-defence-not-free` · Moving one of several defenders

**Criteria:** Target remains defended but the departure of the moving defender makes the verified capture sequence profitable; compare recaptures and material/compensation, not raw counts.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your {victim} on {victimSquare} has lost an important defender.
- [EXPLAIN] Your {defender} has moved away. The remaining protection is not enough in {playedLine}.
- [TEACH] Don't assume that a defended piece is safe. Calculate the capture and the recapture after moving one of its guards.

**Opponent’s move**
- [OBS] Their {victim} on {victimSquare} is less well defended now.
- [EXPLAIN] Their {defender} has moved away, and {playedLine} shows how you can exploit the weakened protection.
- [TEACH] Compare the defenders before and after their move. Calculate {playedLine} rather than assuming the first capture is free.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] The relevant question is whether the remaining legal recaptures work, not simply how many defenders are present.

### `pinned-defender-cannot-recapture` · A defender cannot legally recapture

**Criteria:** A geometric defender cannot make the relevant legal recapture because it exposes own king; verified profitable enemy capture.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your {defender} looks like it protects the {victim}, but it is pinned.
- [EXPLAIN] {captureReply} wins your {victim} because the {defender} on {defenderSquare} cannot recapture without exposing your king.
- [TEACH] When counting defenders, check whether each can actually move. A piece pinned to its king may not be able to recapture.

**Opponent’s move**
- [OBS] Their {defender} looks like a guard for the {victim}, but the pin prevents the recapture.
- [EXPLAIN] You can play {captureReply}. Their {defender} on {defenderSquare} cannot recapture legally.
- [TEACH] Use the pin to your advantage: verify {captureReply}, then check why their apparent recapture is illegal.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Geometric protection and legal protection are different. A pin matters only when the proposed recapture would expose the king.

### `opened-line-own-target` · Moving a blocker exposes own piece

**Criteria:** Moving piece was blocking an enemy slider's ray to another friendly piece; after move enemy has a legal profitable capture; correct ray and actors verified.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Moving your {blocker} exposes the {victim} on {victimSquare}.
- [EXPLAIN] Your {blocker} was between the enemy {attacker} and your {victim}. After {move}, {captureReply} gets through.
- [TEACH] Before moving a piece off a line, look behind it. Here your {blocker} was shielding the {victim}.

**Opponent’s move**
- [OBS] Their {blocker} has moved out of the line to their {victim}.
- [EXPLAIN] Their {blocker} was shielding the {victim} from your {attacker}. Now {captureReply} is available.
- [TEACH] Trace the line from your {attacker} through the square their {blocker} vacated. That is why {captureReply} works.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] When a piece moves off a file, rank or diagonal, inspect the newly opened line in both directions.

### `missed-capture-after-defender-left` · Missing newly available material

**Criteria:** Previous enemy move removed adequate protection; best alternative captures profitably and played move misses the opportunity, with no equivalent compensation. Verify history, alternative and played branches.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You missed the chance to take their {victim} after its defender moved.
- [EXPLAIN] {best} wins the {victim} on {victimSquare}. Their previous move moved its {defender} away.
- [TEACH] After your opponent moves, ask what the piece has stopped doing. Here the answer was protecting the {victim}.

**Opponent’s move**
- [OBS] They missed the chance to take your {victim} after its defender moved.
- [EXPLAIN] They could have played {best}, taking your {victim} on {victimSquare} after the protection was removed.
- [TEACH] Your opponent missed it, but look back at how your {victim} became vulnerable. It is worth spotting the same change in your own positions.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Scan newly loose pieces after every opponent move, not just newly attacked pieces.

### `attacker-captured-saves-target` · Removing an attacker to protect a piece

**Criteria:** Actual move legally captures a specific threatening attacker and neutralises the verified profitable capture against a stationary friendly target; no comparable replacement threat.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You've removed the piece that was threatening your {victim}.
- [EXPLAIN] {move} takes the {attacker} and removes the immediate threat to your {victim} on {victimSquare}.
- [TEACH] When a piece is under attack, moving it is not always necessary. Here capturing the attacker solves the problem.

**Opponent’s move**
- [OBS] They've removed your {attacker}, which was threatening their {victim}.
- [EXPLAIN] With {move}, they capture your {attacker} and take away the threat against their {victim}.
- [TEACH] Their move illustrates another way to defend: remove the attacking piece rather than retreating the target.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Compare taking the attacker, adding protection and moving the target before choosing a defensive move.

### `reinforced-target` · Adding adequate protection

**Criteria:** Move adds a legal defender to a threatened friendly target; compare the formerly profitable attack with checked after-line showing it no longer works.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your {victim} on {victimSquare} has the protection it needed.
- [EXPLAIN] {move} adds the {defender} to the defence of your {victim}. The old capture {oldThreat} no longer wins material.
- [TEACH] Look for active moves that defend a target without moving it. Your {defender} does that here.

**Opponent’s move**
- [OBS] Their {victim} on {victimSquare} is better protected now.
- [EXPLAIN] Their {defender} now guards the {victim}, so your earlier idea {oldThreat} no longer works.
- [TEACH] Recalculate the old capture before playing it. Their new defender changes the exchange.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Defensive moves should be judged by the resulting capture sequence, not merely by whether a piece is attacked.

### `interpose-attack` · Blocking an attack on a piece

**Criteria:** Move interposes between enemy slider and friendly threatened target, neutralising prior profitable attack; verify interposed piece is not just lost without compensation.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You've cut off the attack on your {victim}.
- [EXPLAIN] Your {blocker} on {blockSquare} interrupts the line from the enemy {attacker} to your {victim}.
- [TEACH] Against a long-range attack, look for a safe interposition as well as a retreat or capture.

**Opponent’s move**
- [OBS] They've blocked your {attacker}'s line to their {victim}.
- [EXPLAIN] Their {blocker} on {blockSquare} gets between your {attacker} and the target.
- [TEACH] Their interposition changes the geometry. Check whether you can remove the blocker profitably before continuing the old plan.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A line-piece attack can be neutralised by a safe block; verify that the blocker itself is not an uncompensated target.

### `forced-recapture-fails` · Automatic recapture loses material

**Criteria:** Actual recapture has adverse grade and verified line showing material loss; stronger legal alternative avoids the loss. Do not equate any recapture with a mistake.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Taking back immediately is costly here.
- [EXPLAIN] After your {move}, {reply} leads to {playedLine}; the recapture does not restore the material balance.
- [TEACH] Don't recapture automatically. Compare {best} with {move} and calculate the next forcing reply.

**Opponent’s move**
- [OBS] Their recapture is the move that gives you the advantage.
- [EXPLAIN] Their {move} allows {reply}, and the continuation {playedLine} leaves you ahead in material.
- [TEACH] Their recapture looks natural, but calculate {reply} before assuming the exchange is finished.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A recapture is a candidate move, not an obligation unless it is the only legal move.

### `missed-intermediate-check` · Missing a checking in-between move

**Criteria:** Preferred branch inserts a legal check before expected capture/recapture, improving result; actual branch misses it; verified continuation.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You could have inserted {best} before taking back.
- [EXPLAIN] {best} gives check before the expected capture. The extra tempo is what makes {bestLine} better than the played continuation.
- [TEACH] When a capture seems obvious, scan checks first. Here {best} should come before the recapture.

**Opponent’s move**
- [OBS] They missed the chance to play {best} first.
- [EXPLAIN] Their stronger option was {best}; the check would have changed the order of the exchange.
- [TEACH] Study their missed {best}. A forcing intermediate move can make an otherwise ordinary exchange much stronger.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Compare move orders in forcing sequences; the same captures can yield different outcomes.

### `checking-without-benefit` · Check that misses a stronger option

**Criteria:** Played legal check has adverse grade; preferred legal alternative clearly better; no claim check always bad; specific threat only if verified.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your check is legal, but {best} is stronger.
- [EXPLAIN] The check with {move} permits {reply}; the alternative {best} gives the stronger continuation {bestLine}.
- [TEACH] Checks are candidates, not automatic choices. Compare the result after {reply} with the alternative {best}.

**Opponent’s move**
- [OBS] They've given check, but there was a better option.
- [EXPLAIN] Their check allows you to respond with {reply}. {best} was the stronger choice for them.
- [TEACH] Don't let the check distract you from the position. Find your legal response and then reassess their threats.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A forcing move is useful only if the resulting position supports the idea.

### `missed-quiet-defence` · Quiet defence missed

**Criteria:** Verified threat persists after played move; preferred nonchecking noncapture move neutralises it and improves result.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You haven't dealt with {threat}.
- [EXPLAIN] {move} leaves the threat in place. {best} would have addressed it, as shown by {bestLine}.
- [TEACH] Before starting your own plan, identify the opponent's immediate threat. Here {best} was the move to compare.

**Opponent’s move**
- [OBS] They've left your idea {threat} available.
- [EXPLAIN] Their move doesn't stop {threat}. You can investigate {reply}; {best} was their defensive alternative.
- [TEACH] Their move is a reminder to check both sides' threats. The critical opportunity for you is {reply}.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] When the opponent has a concrete threat, compare quiet defences with forcing counterplay before committing.

### `castling-into-attack` · Castling into a concrete attack

**Criteria:** Actual legal castle materially worsens evaluation because specific verified attack becomes available against castled king. Do not infer unsafe from pawn shape alone.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your king has castled into an active threat.
- [EXPLAIN] After {move}, {reply} exploits the king's new position. {best} avoids this specific problem in the checked line.
- [TEACH] Castling is usually useful, but first compare threats on the king's destination. Here {reply} is the critical move.

**Opponent’s move**
- [OBS] Their king is castled, but you have a concrete attacking resource.
- [EXPLAIN] Their castling allows {reply}; the king's new square is the reason the continuation works.
- [TEACH] Check the attacking lines around their newly castled king. The concrete opportunity is {reply}, not castling itself.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] King safety depends on the resulting position, not whether the king has castled.

### `quiet-move-stops-fork` · Preventing a specific fork

**Criteria:** Before move opponent had verified fork threat against named friendly targets; after move fork fails or is unavailable with checked reason.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You've taken away the fork on your {targetA} and {targetB}.
- [EXPLAIN] {move} removes the conditions for {oldThreat}; the two targets are no longer vulnerable to that fork.
- [TEACH] Spot fork patterns before they happen. Here protecting or repositioning one target is enough to break the tactic.

**Opponent’s move**
- [OBS] They've stopped your fork idea against their {targetA} and {targetB}.
- [EXPLAIN] Their move deals with {oldThreat}. Your previous double attack no longer works.
- [TEACH] Reassess the fork after their move instead of playing the previously calculated sequence automatically.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A fork depends on the geometry of both targets; changing one of them can be enough.

### `missed-fork-by-moving-target` · Allowing a new fork

**Criteria:** Actual move relocates a named friendly piece into a geometry where a legal enemy fork of two valuable targets is available and meaningful; compare before/after.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your move puts the {targetA} and {targetB} into forkable positions.
- [EXPLAIN] After {move}, {reply} attacks your {targetA} and {targetB} at once. The fork was not available in the same way before.
- [TEACH] Before placing a piece near another valuable target, check the opponent's possible double attacks. Here {reply} is the problem.

**Opponent’s move**
- [OBS] They've moved their pieces into a forkable arrangement.
- [EXPLAIN] You can use {reply} to attack their {targetA} and {targetB} simultaneously.
- [TEACH] Look at the two targets together. Their arrangement is the clue that leads to {reply}.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Scan the opponent's legal knight jumps and other double attacks whenever valuable pieces change squares.

### `trade-opens-file` · Exchange opens a useful file

**Criteria:** Actual capture/recapture sequence removes file pawns and creates verified usable rook access to named target; if only prospective use conditional wording.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] The exchange opens the {file}-file for your rook.
- [EXPLAIN] After {playedLine}, the {file}-file is open and your rook has a verified route towards {targetSquare}.
- [TEACH] When considering a pawn exchange, look at the files it opens for your pieces. Here the {file}-file is the important one.

**Opponent’s move**
- [OBS] Their exchange creates access along the {file}-file.
- [EXPLAIN] After {playedLine}, their rook can use the open {file}-file towards {targetSquare}.
- [TEACH] Watch the newly opened file after their exchange. Their rook now has access that it did not have before.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A pawn exchange can change rook activity even if the immediate material balance is unchanged.

### `improves-piece-with-tempo` · Improvement with attack

**Criteria:** Mover improves verified mobility or occupation of useful square and creates a meaningful attack on named enemy target, with credible response; no forced retreat claim without proof.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your {movingPiece} improves its position and attacks the {victim}.
- [EXPLAIN] From {dest}, your {movingPiece} has the useful access {newAccess} and attacks the {victim} on {victimSquare}.
- [TEACH] Look for moves that improve a piece while making a concrete threat. Here {move} does both.

**Opponent’s move**
- [OBS] Their {movingPiece} improves its position while attacking your {victim}.
- [EXPLAIN] Their {movingPiece} now has {newAccess} from {dest}, and your {victim} is under attack.
- [TEACH] Notice how they have improved a piece without making a purely quiet move. Check your response to the attack on the {victim}.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A useful tempo is a move that advances the position and creates a threat worth addressing.

### `blocks-own-bishop` · Restricting own bishop

**Criteria:** Move puts friendly pawn/piece on verified ray reducing bishop's usable mobility; adverse evaluation mechanism supported against alternative; no unsupported claim bishop permanently bad.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your {blocker} has restricted the bishop on {bishopSquare}.
- [EXPLAIN] {move} blocks the bishop's access along {ray}. {best} would have preserved that line.
- [TEACH] Before advancing a pawn, check which diagonals it closes for your own bishops.

**Opponent’s move**
- [OBS] Their {blocker} has reduced the mobility of their bishop.
- [EXPLAIN] Their move cuts off the bishop's access along {ray}; the alternative {best} would have kept it open.
- [TEACH] Look at the bishop behind their pawn structure. Its reduced access may be useful when choosing your own plan.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Judge pawn moves partly by how they change the activity of the pieces behind them.

### `creates-back-rank-weakness` · Creating back-rank vulnerability

**Criteria:** Actual move removes a necessary escape/guard and allows verified back-rank attack; if mate not proved say threat/capture only.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your move leaves a back-rank vulnerability.
- [EXPLAIN] {move} removes the protection of {escapeSquare}. The concrete consequence is {reply} in the verified line.
- [TEACH] Before moving a back-rank defender, check whether your king still has a legal escape from a rook or queen check.

**Opponent’s move**
- [OBS] Their back rank is vulnerable after this move.
- [EXPLAIN] Their move removes the protection or escape at {escapeSquare}. Look at {reply}.
- [TEACH] Check the king's escape squares before calculating your back-rank idea. {reply} is the relevant continuation.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Back-rank tactics depend on actual escape squares and available interpositions, not the presence of pawns alone.

### `creates-luft` · Creating a usable escape square

**Criteria:** Pawn move creates safe legal king escape against a verified back-rank threat; check no other danger defeats move's purpose.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You've given your king an escape square on {escapeSquare}.
- [EXPLAIN] {move} creates a legal escape on {escapeSquare} against the earlier back-rank idea {oldThreat}.
- [TEACH] A small pawn move can be a useful precaution when it actually gives the king a safe escape. Here {escapeSquare} is the point.

**Opponent’s move**
- [OBS] They've made room for their king on {escapeSquare}.
- [EXPLAIN] Their king now has {escapeSquare} available, so the old back-rank threat {oldThreat} no longer works.
- [TEACH] Recalculate any back-rank idea after their pawn move. The new escape square can change the entire sequence.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Luft is useful when the new square is genuinely safe and relevant to the threat.

### `passed-pawn-supported` · Supporting a passed pawn

**Criteria:** Move adds real legal protection or improves verified advance of own passed pawn; no claim unstoppable without proof.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your passed pawn on {pawnSquare} has gained support.
- [EXPLAIN] {move} brings your {defender} into position to support the passer's advance towards {targetSquare}.
- [TEACH] In pawn endings, coordinate the supporting piece with the next safe advance rather than pushing the pawn automatically.

**Opponent’s move**
- [OBS] They've reinforced their passed pawn on {pawnSquare}.
- [EXPLAIN] Their {defender} now supports the passer's advance towards {targetSquare}.
- [TEACH] Check whether you can stop the advance or attack the support. Their move has changed how the passer is defended.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Passed pawns are most dangerous when the rest of the position supports their advance.

### `passed-pawn-lost-support` · Leaving a passer undefended

**Criteria:** Moved defender withdraws adequate protection from own passed pawn, allowing verified profitable capture with no compensation.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your passed pawn on {pawnSquare} is now vulnerable.
- [EXPLAIN] Your {defender} has left the pawn without adequate support, and {captureReply} wins it.
- [TEACH] Before moving a piece away from a passed pawn, verify that the pawn can survive without it.

**Opponent’s move**
- [OBS] Their passed pawn on {pawnSquare} can now be taken.
- [EXPLAIN] Their {defender} has stopped protecting the passer. You can take it with {captureReply}.
- [TEACH] Check the capture immediately after their move; the passed pawn is only dangerous while it can remain on the board.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A passed pawn is not automatically safe. Check its protection before changing the supporting pieces.

### `king-blocks-pawn` · King stops a passed pawn

**Criteria:** King occupies or controls verified critical advance/promotion square and holds against calculated line; no claim exact draw without proof.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Your king is in position to stop the passed pawn.
- [EXPLAIN] {move} puts your king in control of {targetSquare}, preventing the immediate advance shown by {oldThreat}.
- [TEACH] In a pawn race, calculate the king's route to the critical square as well as the pawn's route to promotion.

**Opponent’s move**
- [OBS] Their king is now covering the passer's critical square.
- [EXPLAIN] Their king now controls {targetSquare}, so the previous advance {oldThreat} no longer works.
- [TEACH] Before pushing the pawn, check their king's interception route. The critical square is {targetSquare}.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Use actual legal king moves and pawn tempi to evaluate interception; the rule of the square is only a shortcut.

### `perpetual-continues` · Continuing an established perpetual

**Criteria:** Mover is the checking side; previous same-side turn established supported repeatable draw; selected check retains the same verified cycle, no actual draw yet.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You're keeping the checking cycle going.
- [EXPLAIN] {move} continues the verified drawing sequence; {cycleLine} is the recurring route.
- [TEACH] Keep track of the exact position, not just the checks. The draw claim depends on the repeated legal position.

**Opponent’s move**
- [OBS] They're keeping the checking cycle going against your king.
- [EXPLAIN] Their {move} keeps the drawing sequence available. The relevant continuation is {cycleLine}.
- [TEACH] Look for an alternative defence before repeating your king move; in this verified cycle no better result is available.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A perpetual checking resource is not automatically a completed draw until an applicable draw condition is met.

### `only-perpetual-no-sacrifice` · Only drawing move gives perpetual

**Criteria:** All legal alternatives verified lose; played move holds a draw through perpetual; no sound material offer required. Grade from classifier, not this detector.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You've found the only move that keeps the draw.
- [EXPLAIN] {move} begins the perpetual route {cycleLine}. The other legal choices lose according to the verified comparison.
- [TEACH] When the position is difficult, search for drawing checks before committing to a defensive retreat.

**Opponent’s move**
- [OBS] They've found the only move that holds the draw against you.
- [EXPLAIN] Their {move} is the one drawing resource. {cycleLine} shows why the checks matter.
- [TEACH] Study the opponent's escape route: finding the only drawing move can be as instructive as a winning combination.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A unique saving move must be established by comparing alternatives; a single preferred PV is not enough.

### `perpetual-available-missed` · Missing a drawing perpetual

**Criteria:** Preferred line proves a drawable recurring checking route, played move drops to losing; no actual checks claimed in unplayed branch.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You had a perpetual check available with {best}.
- [EXPLAIN] {best} could hold the draw through {cycleLine}. Your actual move {move} allows the stronger reply {reply}.
- [TEACH] In a difficult position, check whether the king can be forced into a repeatable sequence. Here that starts with {best}.

**Opponent’s move**
- [OBS] They had a drawing resource with {best}, but missed it.
- [EXPLAIN] Their {best} would have held the draw through {cycleLine}; instead {move} gives you {reply}.
- [TEACH] Before choosing your reply, understand what their missed {best} would have achieved. It is a defensive pattern worth learning.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Compare the real line with the drawing alternative without confusing their moves or outcomes.

### `perpetual-instead-of-win` · Choosing perpetual when a win exists

**Criteria:** Played line objectively draws through perpetual and preferred reliable winning line exists; not a successful rescue. No claim actual draw unless game ended.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You can repeat the checks, but there was a winning option.
- [EXPLAIN] {move} allows a draw through {cycleLine}. The stronger {best} preserves the winning advantage in {bestLine}.
- [TEACH] Before accepting a repetition, compare it with any verified winning continuation. Here {best} was the chance to keep playing for a win.

**Opponent’s move**
- [OBS] They've opted for a drawing resource despite having a winning continuation available.
- [EXPLAIN] Their checking sequence holds a draw, but {best} would have retained the winning advantage.
- [TEACH] Their choice illustrates why a perpetual can be a missed opportunity. Compare {bestLine} with the drawing cycle.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A guaranteed draw is valuable in a difficult position but may be inferior when a win is available.

### `perpetual-checking-side-breaks` · Checking side breaks own drawing resource

**Criteria:** Established drawable perpetual; checking side deviates; verified position loses and no equivalent draw remains. Distinct from defender escaping by force.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You've moved away from the drawing cycle.
- [EXPLAIN] {move} abandons the repeatable checking line. {best} would have kept {cycleLine} available.
- [TEACH] Once you've found a drawing sequence, calculate any deviation carefully. Here {best} preserves the resource.

**Opponent’s move**
- [OBS] They've left the perpetual checking route.
- [EXPLAIN] Their {move} breaks the cycle; {best} was the continuation that would have held the draw.
- [TEACH] Their deviation is your opportunity, but verify {reply} rather than assuming every break in repetition wins.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A different check is not necessarily equivalent to the established checking cycle.

### `endgame-mate-quiet-progress` · Quiet move preserves forced mate

**Criteria:** Reliable mate score for mover persists with same shortest schedule or improves; no check or capture on actual move; no named technique unless separately verified.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You're still on the road to checkmate.
- [EXPLAIN] {move} keeps the forced mate available without needing to give check.
- [TEACH] Not every move in a mating sequence needs to be a check. Compare the quiet move with the available checks before forcing the king unnecessarily.

**Opponent’s move**
- [OBS] They're still on the road to checkmate.
- [EXPLAIN] Their quiet {move} maintains the forced mating continuation.
- [TEACH] Notice that their quiet move still preserves mate. A lack of check is not a sign that the threat has disappeared.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Quiet moves can be essential in mating sequences; verify the resulting legal defences rather than judging by the check symbol.

### `winning-endgame-no-mate-proof` · Routine accurate winning ending without mate proof

**Criteria:** Mover is winning by reliable score/tablebase and played move preserves win band; no reliable mate score or proof; actual grade not adverse.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You're still winning.
- [EXPLAIN] {move} preserves your winning position. There is no verified forced-mate distance to report.
- [TEACH] In a winning ending, prioritize reliable conversion and check the opponent's remaining counterplay.

**Opponent’s move**
- [OBS] They've maintained their advantage.
- [EXPLAIN] Their move keeps the winning advantage without a verified immediate mating sequence.
- [TEACH] When defending an inferior ending, keep examining their choices for concrete opportunities rather than assuming the result is settled.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A winning evaluation is different from a known forced mate; do not announce a mate countdown without proof.

### `winning-endgame-mate-delayed` · Longer mate but win retained

**Criteria:** Mover has reliable forced mate after actual move; comparable preferred mate shorter after ply accounting; no loss of win.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] Still winning, but the mate could have come sooner.
- [EXPLAIN] Your {move} keeps the mate, but {best} is the shorter verified route.
- [TEACH] Look for the most efficient finish, but don't confuse a longer forced mate with losing the win.

**Opponent’s move**
- [OBS] They're still winning, although a quicker finish was available.
- [EXPLAIN] Their {move} preserves mate. {best} would have finished sooner.
- [TEACH] Compare their actual move with {best}. The difference is the route to mate, not whether mate is still available.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] Mate efficiency and preservation of the winning outcome are separate measurements.

### `endgame-stalemate-near-miss` · Preserving a win by avoiding stalemate

**Criteria:** Preferred or played move avoids an independently verified immediate stalemate alternative; winning outcome preserved; actual move is not stalemate.

**Grade:** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Your move**
- [OBS] You've kept a legal move available for their king.
- [EXPLAIN] {move} preserves the win. The tempting {badAlternative} would have left the other side without a legal move and outside check.
- [TEACH] When finishing a won ending, check whether the opponent has a legal move before cutting off another square.

**Opponent’s move**
- [OBS] They've avoided giving you stalemate.
- [EXPLAIN] Their {move} keeps the win; {badAlternative} would have given you stalemate instead.
- [TEACH] Their choice is a useful reminder to check stalemate even in very one-sided endings.

**Shared standalone pool (eligible for either mover, subject to the same criteria)**
- [TEACH] A player with no legal moves is only checkmated if their king is in check.

### 17.1 Additional typed placeholders

These fields are bound by the selected scenario, not interchangeable with the legacy generic `piece` field. Piece names are lowercase singular without articles, squares are algebraic, SAN sequences are legal and carry branch/ply metadata. For grammatical naturalness, use `the {piece}` or `your {piece}`; never fill a bare piece token with an article.

| Field | Meaning |
| --- | --- |
| `{defender}`, `{defenderFrom}`, `{defenderSquare}` | Exact protecting piece and its pre-move or relevant board square, as indicated by the template |
| `{victim}`, `{victimSquare}` | Stationary target and square (role/colour determined by scenario; not necessarily mover's piece) |
| `{attacker}` | Piece that makes the verified attack or capture |
| `{captureReply}` | Legal profitable capture in the relevant branch; not necessarily the actual following PGN move |
| `{blocker}`, `{blockSquare}` | Piece previously or currently interposed and its relevant square |
| `{movingPiece}`, `{dest}` | Actual moving piece and destination |
| `{targetA}`, `{targetB}` | Named fork targets without articles |
| `{oldThreat}` | Verified previously available threat, preferably SAN; not a claim about intention |
| `{playedLine}`, `{bestLine}` | Verified continuation after actual played move, or preferred alternative respectively; include SAN and move numbers as needed |
| `{sacPiece}`, `{accept}` | Offered material and legal accepting move in the relevant sacrifice branch |
| `{checkingPiece}`, `{checkSequence}`, `{cycleSquare}`, `{cycleLine}` | Checking piece, legal checks, repeated checking square and supported repeatable line; prove the draw separately |
| `{bishopSquare}`, `{ray}`, `{newAccess}` | Bishop square, named line, or grammatical description of increased useful mobility |
| `{escapeSquare}`, `{targetSquare}`, `{pawnSquare}` | Exact escape, target or passer square |
| `{badAlternative}` | A legal but inferior alternative independently verified to have the stated consequence |

`{playedLine}` must include the relevant counterplay when a sentence says it demonstrates material loss; `{bestLine}` must actually support the comparison. Template-specific bracketed requirements are metadata and must never be rendered. Omit the template rather than substituting a vague guessed phrase.

### 17.2 Selection and regression tests

- A knight on f3 guarding a bishop on h4 moves away: if Bxh4 is legal and profitable, use the abandoned-defender pool. If the bishop remains safely protected, suppress the free-capture claim. If Bxh4 was already profitable beforehand, suppress new-cause wording. If there is sound compensation, use sacrifice evidence instead.
- Test the mirrored position with viewer on the other colour. A mistake by the opponent gives the viewer the capture; a mistake by the viewer gives the opponent the capture. Test all new scenarios under both perspectives.
- Compare actual capture, prospective capture, missed capture, and an exchange with compensation; each must route differently.
- A geometric defender pinned to its king cannot legally make some recaptures, but can sometimes move along the pin; test actual legal recapture, not a blanket pinned flag.
- Test positive and negative versions of the same motif, multiple motifs in a single move, and a grade-only fallback when the mechanism cannot be established.
- Test a sound Brilliant sacrifice to perpetual, ordinary perpetual, only drawing perpetual, missed perpetual, abandoning a drawing cycle, and a perpetual chosen instead of a verified win. A checking sequence alone must not qualify.
- Test 100 eligible messages with at most ten humour outputs, including optional components. Ensure the remainder are predominantly board-specific and teaching where supported. A lack of eligible humorous variants must not trigger forced jokes.
- Measure the fraction of critical errors with named causal facts and a relevant lesson or alternative. Track unsupported-detector fallbacks instead of fabricating analysis. For routine endgames, keep simple accurate observations available, including quiet forced-mate continuation.
- No claim that all chess concepts are detected until the live implementation passes board-replay, search-confidence, and perspective tests. This document provides content and routing, not the engine or validated integration.

