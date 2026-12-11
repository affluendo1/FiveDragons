# BestMove Chess · Coach Dialogue Bible v4.1

**A chess coach, not an engine log with a personality setting.**

Complete replacement for v4, v3 and v2. Australian English. This is a content library and implementation contract. Existing detectors, routing, settings, and UI are not modified by importing this document alone. The accompanying JSON is the canonical machine-readable bank; this Markdown is the matching human-readable specification. Do not append previous dialogue banks.

## 0. What changed in v4

V2 had character but too often said nothing. V3 had evidence but too often sounded like an internal analysis report. V4 deliberately occupies the middle ground: the critical moments receive actual coaching; normal moves can be acknowledged, noticed or joked about without a report. The four personalities share chess evidence and differ substantially in delivery. Great-move uniqueness, Brilliant compensation, actual-versus-possible events, starting and finishing moves and all previous scenario IDs remain intact.

### 0.1 Persistent coach personality setting

| Setting | Key | Behaviour |
| --- | --- | --- |
| Uninterested | `uninterested` | The intentionally underinvested spectator. Usually 1–7 words: “Yep.” “Pawn forward.” “Still winning.” May omit SAN, alternatives and reasons. Critical events still get a correct short acknowledgment. No forced lesson, no appended analysis. Dry observations and understated reactions are the point. |
| Enthusiastic (default) | `enthusiastic` | The human coach. Specific and encouraging on significant decisions, sometimes silent in spirit on ordinary ones. Uses tactical and positional language naturally; occasional playful deadpan, no grade-report narration. |
| Uninterested but Interested | `uninterested-but-interested` | The talkative spectator: genuinely invested in the drama, not the analysis. Excited, blunt, sarcastic, occasionally scathing about moves. |
| Analytical | `analytical` | The technical chess coach. Close to v3’s default, but with fewer score comparisons and no engine-report filler. Explains position, cause, consequence and useful alternatives. No jokes, banter, theatrical reactions or praise for the grade itself. |

Persist `coachPersonality` using the app’s settings mechanism; default to `enthusiastic` only when missing/invalid. Respect existing user choices. Changing mode must immediately rerender cached verified facts without re-running the engine, changing grades or altering hints. Cache selection by `(gameId, ply, perspective, personality, libraryVersion, factRevision, viewBranch)`. Invalidate v3 selected-dialogue caches on version bump. Preserve accessible settings, keyboard operation and theme contrast. Loading gate remains unchanged.

### 0.1a Fourth personality: Uninterested but Interested (v4.1 override)

The three existing personalities and their default remain unchanged. This fourth voice is a spectator who enjoys the game, has opinions, celebrates successes, and is not afraid to roast a terrible move. He is verbose relative to Uninterested, not a tutor. His mock ignorance is comedic voice, not a claim that the analysis pipeline failed. Example: “Brilliant! I don't know what it does, but it was really good!” Aim for one or two expressive sentences, occasionally three; median 13–24 words. No mandatory SAN, tactics, lesson or suggested line. Allow sharp commentary about decisions, not personal insults, identity, intelligence or worth. Do not pile on or ridicule someone for losing. Give good moves as much personality as bad moves.

Routing override **only** for `uninterested-but-interested`: terminal/boundary, then confirmed missed gift after previous blunder, then unique/major events, then grade-only reactions, then routine board observations. Do not require mechanism prose or append modular analysis. The Enthusiastic humour cap and critical-mechanism selection rule do not apply here. Keep all fact, grade, perspective and repetition gates. If an original pool has no authored fourth-personality entries, use the matching `grade-only-*` pool (or a compatible literal quiet observation for routine moves); never fall through to a different personality. The authored groups share strings intentionally; repetition checks must be global across pools. Treat the user-facing label exactly as “Uninterested but Interested”. Existing three settings and default stay unchanged. Add the fourth enum value, UI option, persisted setting validation, and cache key support. No engine rerun on switch.

Cross-ply guard `ubiPreviousBlunderOpportunityMissed`: previous actual opponent-of-mover ply has a reliable final blunder grade; a concrete preferred response exploits that exact error, while the selected response substantially misses it. Do not infer the causal connection from consecutive grades alone. A successful but second-best exploitation is not a rejected gift. The prior blunder is the previous ply, not the previous move by the same side. Keep the unknown-viewer shared fallback. This is a proposed runtime guard; if unavailable use the current grade's normal pool. No future leakage in live review.

### 0.2 How much should the coach say?

Enthusiastic: for **routine eligible moves**, aim initially at 45–65% useful short observations, 18–30% quiet deadpan, 10–20% plain acknowledgments, and the remainder useful comparisons/lessons; the ranges are soft targets, not independent mandatory quotas. Whole-game humour soft cap 25%; critical and decisive losses are generally serious. A joke can be the entire utterance on a harmless routine move. Do not require every joke to carry a strategic lesson. If the joke has a chess claim, it must still be true. Do not force jokes onto positions without suitable evidence.

For **critical moves**, use the verified causal mechanism whenever available. One to three natural sentences, often 15–50 words, rather than a mandatory multi-sentence explanation. Praise only when appropriate for the actual mover. Explain a fork, pin, loose piece, removal of a defender, only-move defence, pawn race, or mating threat in concrete chess terms. If the best alternative matters, explain what it would do; if it does not, leave it out. The same fact need not be stated twice.

Uninterested: aim for median 2–6 words, 90th percentile at most 12 words. Most routine output may have no variable and no explanation. Being deliberately vague here is a feature. Use exact terminal event language and never convert a possible tactic into an event that already happened. No modular sentence, even if another detector fires. Analytical: no humour, no arbitrary word quota; a quiet move may still deserve one sentence. No raw centipawn or probability comparisons in any coach voice; numbers remain visible in the analysis UI. Mate distances, move counts, squares and material counts are chess facts, not raw evaluation spam.

### 0.3 Keep the fourth wall intact

Do not narrate validation, classifier grades, engine agreement, detection coverage, or why the software selected a dialogue. Do not write “The continuation confirms a net piece gain”, “another playable choice”, “the review gives it Best”, “the mover-relative evaluation is…”, or “the quality threshold is met”. Speak about the actual chess: “You pick up the bishop on c4.” “The knight forks the king and queen.” “Only Qf3 holds the draw: it covers g2.” These are illustrative conditional examples, not assertions about a particular game.

This applies to **interpolated fragments as well as literal templates**. The engine adapter must provide concrete SAN, square, piece, or tactical/positional mechanism for `playedReason`, `bestReason`, `replyOutcome`, `playedAction` and related fields. “Is another playable choice” is not a mechanism; “the continuation confirms a net piece gain” is not a valid `replyOutcome`. Reject these fragments at rendering time, log the missing reason privately and select a simpler accurate line. Do not put diagnostic text into a player-visible sentence. For truly missing reasons, a brief qualified “I’d consider {best} instead” or factual board observation is preferable to invention. Analytical may explain uncertainty in a single sentence, but cannot make a reason up. No raw evaluation substitutions in dialogue.

### 0.4 Choosing the actual chess scenario

Use the v3 evidence and perspective contract below. Priority: actual terminal event → decisive tactical/outcome transition → unique Great or Brilliant mechanism → concrete significant error → significant actual capture → tactical motif → useful strategic/quiet action → ordinary observation/reaction. Grade-only and score-only scenarios are last resorts. The viewer’s own move and the opponent’s move must not share incorrectly targeted praise, ownership, or pronouns. Terminal events outrank generic grades. The first White and Black moves and custom starts have their own dialogue; a custom start with a tactic must not lose the tactic to an opening greeting. The final recorded move receives termination-aware commentary; do not invent a reason from the PGN result.

For Great: if uniqueness is proved, say exactly what is unique (only good, only drawing, only winning, only mating, only adequate resistance), followed by what the move does. No requirement to repeat the rejected alternative on every Great move. If an alternative is included, its actual refutation and consequences must match its own branch. If uniqueness is not proved, explain the concrete find without asserting uniqueness. Only legal is a separate concept. For Brilliant, show why accepting the offer does not work or what compensation exists; no speculative sacrifice praise.

### 0.5 Two-stage routing for quiet moves (mandatory)

V3 ranked the most technical scenario first and left almost no room for deadpan. V4 must classify **significance before choosing delivery**. A genuinely routine move may have many verified facts but not require all of them. Build a quiet pool using compatible literal board and routine overlays as well as the primary grade/phase pool. The JSON `quietOverlayScenarioIds`, `quietDeadpan`, `delivery` and `phraseFamilies` are selection hints. A verified quiet overlay is allowed to win over a verbose routine grade comparison. It is never allowed to displace a unique move, critical defensive resource, meaningful error, significant material change, mating transition or actual termination.

1. Precompute verified facts and a critical/routine/boundary classification for every ply. Determine routine eligibility from grade, outcome, tactics and board event, not just absence of a check or capture.
2. For routine Enthusiastic plies, use a deterministic game-wide selection pass to assign eligible deadpan and acknowledgment slots; spread them out, avoid adjacent jokes where alternatives exist. If no deadpan is eligible in the top scenario, allow compatible literal-board overlays. If no suitable line exists, use an observation; never fabricate a joke premise. Do not let the primary grade route automatically defeat this lane.
3. For critical E/A moves, prioritize concrete causal proof and perspective. If not available, reduce the claim, not the honesty. For U, route the same event but deliberately choose a short reaction or observation.
4. Compare the **whole rendered utterance**, including any second sentence, against recent utterances before committing. On routine moves prefer one sentence. On critical moves allow a second distinct fact if it teaches something. Never automatically attach material confirmation, evaluation comparison, or generic summary to a complete main line.

### 0.6 Repetition policy: actual variety, not cosmetic synonyms

Maintain a per-game, per-perspective, per-personality, per-branch ledger over canonical PGN order, not the order in which the user clicks moves. Keep it deterministic and stable when navigating. Track selected ID, canonical rendered text, normalized template shape, all stylistic phrase families, opening phrase, used fact IDs and optional clauses. Compare across scenario boundaries, not merely within each pool. For example “Still winning”, “The advantage remains”, and “Still ahead” share a family. “No fireworks” and “No dramatic soundtrack” share a family. Vary observation, question, reaction and sentence structure; do not just rotate adjectives.

Default limits: no same rendered message within 24 plies, no same template within 16, no same opening within 5, no same stylistic family within 6 where alternatives exist, at most twice in 12, and no same generic stock phrase twice per game where alternatives exist. One near-tie/near-equivalent comparison per game by default; later quiet near ties should use board observations instead of another comparison. Do not repeatedly tell the player the game is still winning/equal when nothing important has changed. Avoid repeating a joke family more than twice per game; the same joke should never be repeated unless there is truly no alternative (in which case prefer a non-joke). Treat these as constraints on stylistic redundancy, not bans on necessary chess terms such as “check”, “capture” or “only move”. Important tactical truth outranks variety.

Use normalization to catch both template-level and dynamic repetitions. Replace SAN, coordinates, numbers, and field spans with typed tokens; lowercase, normalize apostrophes and punctuation, compare prefix/suffix chunks and token/character similarity. Retain a second representation of the unmasked sentence so recurring generated fragments are caught. Check both main and modular clauses. Example: “Nf3 is another playable choice” and “Bd3 is another playable choice” must match even though the first word differs. A deterministic seed is a tie-breaker only; it does not replace repetition accounting. Do not relax the limits immediately when one scenario runs out: try a shorter different shape in that scenario, another compatible observation on routine moves, then the literal move. Only relax the least important constraint if accuracy or finite library coverage requires it. Uninterested can eventually reuse a plain word in a long game; never loop on the same acknowledgment if other short truthful ones are available. Log all relaxations in diagnostics.

Example selector (implementation outline, not executable chess detector):

```ts
const facts = verifiedFacts[ply];
const event = classifySignificance(facts); // terminal, critical, routine, boundary
const primary = routeCausalScenarios(facts);
const pool = personality === 'enthusiastic' && event === 'routine'
  ? [...primary, ...eligibleQuietOverlays(facts)] : primary;
const eligible = pool.flatMap(s => s.variants).filter(v =>
  perspectiveMatches(v, context) && v.personality === personality &&
  guardsPass(v, facts) && requiredFieldsBound(v, facts));
const rendered = eligible.map(v => renderWithVerifiedFragments(v, facts))
  .filter(x => !hasUnresolvedFields(x) && !hasMetaFiller(x));
const desired = plannedDeliveryForPly(event, personality, ply);
const selected = pickByEvidenceDeliveryAndNovelty(rendered, desired, ledger);
// When critical, no lower-evidence candidate may outrank a verified causal explanation.
// Optional details are OFF for U; otherwise add at most one only if a new fact matters.
// Run novelty checks again on the entire composed utterance, then commit to ledger.
```

`guardsPass` and `hasMetaFiller` must inspect actual verified board facts and rendered fragments, not merely variable names. New JSON metadata is declarative; build real predicate/selection code. Avoid expensive new searches per text candidate.

### 0.7 Chess evidence contract (retained from v3)

Use a legal PGN replay (including FEN start, castling, promotion and en passant) to derive `before`, `after`, `actualHistory`. Engine candidates form separate branches: `played` rooted at the selected move, `preferred` rooted at the alternative, `opponentReply` rooted immediately after the played move, and `actualHistory` from recorded moves. Bind every fact to its board, actor, target colour, branch ID and ply offset. `viewerColor` is independent of `moverColor`; `otherColor` is the other side. Shared variants refer to the actor by SAN/colour, never ambiguous “you”. Perspective-specific lines require the corresponding viewer and mover. Opponent praise is directed at the opponent's move, not the viewer. Advice can be addressed to the viewer studying either side.

Use mover-relative scores consistently across candidates, convert signs when the engine changes side to move. Keep mate scores separate from centipawns; do not compare raw numerical values across score kinds. A high centipawn score is a winning evaluation, not proof of a forced win. Compare equal search limits, bounds, candidate coverage and stable scores. Do not call a capture free from the first capture alone; account for material over a common horizon and credible compensation, including mate or perpetual. A check by itself is not tempo gain. An attack is geometric unless explicitly legal or profitable; check pinned pieces, en passant, check legality and target ownership. A PV is one sample continuation, not a universal proof. Never claim an unplayed line occurred, even if it matches a later actual move. `reply` is the candidate reply; `actualReply` is actual PGN. Use conditional language for unplayed moves and explicit past tense for recorded events. A confirmed historical conversion can be mentioned retrospectively in review, but should not be rendered in a live hidden-future analysis mode.

Mate: distinguish newly conceded mate, already forced loss, attacker preserving shortest mate, longer mate, missed mate with winning evaluation retained, and actual checkmate. Root distance is attacking turns from the pre-move root; post-move distance is attacking turns from the after-position, with attacker colour bound. Account for consumed plies and side to move. Named mate patterns require actual mate and exact geometry. Perpetual requires a repeatable drawable cycle against best defence, not just checks and score zero. Repetition uses identical legal position (side, rights, effective en passant). Differentiate claim available, claim made and automatic draw; check mate precedence for move-count rules. Explicit PGN termination or trusted metadata required for resignation, agreement, timeout or adjudication; result alone is not evidence of cause.

#### Great and uniqueness (retained)

Build `candidateQuality` from the same review classifier or configured outcome thresholds. `legalCount` is the legal move generator count. `acceptableCount` is the number of moves meeting the calibrated quality threshold, not just top-N returned by MultiPV. `uniqueProof` must be exhaustive comparable scores or a verified tactical/tablebase proof excluding every other legal alternative. A large gap between top two searched moves is not exhaustive proof. Treat score instability or insufficient candidate coverage as unknown. `badAlternative` is a distinct legal inferior move, preferably a natural candidate (capture, check, recapture, obvious retreat); `refutation` is its verified reply, never the played move's reply. `badOutcome` and `badReason` are tied to that candidate, not a random error.

Priority when grade Great: actual terminal event with Great explanation if relevant; unique drawing/winning/mating/adequate defence; unique acceptable move; verified tactical/defensive mechanism; verified candidate comparison; factual fallback. Forced = exactly one legal move; only-good = at least two legal moves, only one acceptable. Never call a unique fastest mate the only mating move if slower mates exist. Use `great-unique-unconfirmed` when only the examined candidates establish a gap; otherwise fallback. `only-holds` and `only-wins` may describe a missed alternative as well; never credit the played move unless it equals `best`. Great grade remains from classifier, not the dialogue router.

### 0.8 Template and placeholder grammar


Each bullet is an independent variant. `E` = Enthusiastic, `A` = Analytical, `U` = Uninterested. `UBI` = Uninterested but Interested. `shared` = either mover; `your` = viewer is mover; `opponent` = viewer is non-mover. `H` denotes deliberate humour in Enthusiastic. Uninterested can sound dry without being treated as an Enthusiastic joke slot. IDs are stable within a library version (v4 IDs replace v3 IDs) and may be exported to the companion JSON. Bracketed requirements are metadata, never displayed. All placeholders in the bullet are required. An optional field is optional at library level only, never optional inside a selected sentence. Scenario criteria are necessary but not sufficient; verify every stronger claim in the individual sentence. The inherited evidence/status hints are not proof of implementation. Mark all new fields as proposed until integration verifies them.

- SAN tokens include correct check/mate/promotion suffixes; numbered SAN uses PGN move numbering. Never double-prefix a line. `playedLine` is a legal continuation after the selected played move (unless explicitly rendered as a root-inclusive sequence by a separate formatter); `bestLine` includes the preferred root move. `actualFinishLine` is recorded history. Include enough of a line to demonstrate the claim, not a blind PV truncation.
- `movingPiece`, `capturedPiece`, `victim`, `defender`, `attacker`, `sacPiece`, `promotionPiece`, `replySacPiece` are lowercase singular piece names without articles. `target`, `targetA`, `targetB`, `capturedTarget`, `replyTargetA`, `replyTargetB`, `rearTarget`, `checker`, `sliderPiece`, `matingPieceA/B` are article-bearing noun phrases with colour/square as needed (e.g. “the black bishop on h4”). When a possessive is needed, use the piece-only field instead. `squares` = grammatical list of squares. `moverColor` etc. = White/Black, capitalized.
- `*Action` = third-person present verb phrase after SAN (e.g. “moves the knight from f3 to g5”). `boardAction` is literal replay-derived, not a strategic assertion. `playedActionSecondPerson` = second-person verb phrase. `*Benefit` = bare infinitive verb phrase after would/can/to (e.g. “protect the bishop on h4”). `*Goal` = noun/gerund phrase (e.g. “protection of the bishop on h4”). `*Method` = gerund phrase following “by”. `*Reason`, `*Outcome`, `*Effect`, `*Detail` = complete factual clause without trailing punctuation unless a specific typed noun phrase is designated below. No leading “because” in a reason. No period in SAN. `sacBenefit` is a noun phrase; `sacOutcome` is a clause describing the consequence if accepted.
- Inflect number and articles by grammar, not by blindly concatenating tokens. Render curly braces only in developer previews; never leave unresolved placeholders in production. Sanitise PGN/user-provided text and escape markup. A phrase should be grounded in facts, not a generic paraphrase of the grade. Use concrete pieces, squares and SAN whenever a clause describes a mechanism.


Capitalise a rendered sentence-initial article-bearing placeholder, but never modify SAN. Do not blindly concatenate reason clauses into a grammatical slot of another type. Internal fact references may include validation, score, and branch information, but public prose may not expose those internal labels. Apply grammar and meta-fragment lint after interpolation.

**Coverage:** 343 pools; 2,467 variants (680 Enthusiastic, 363 Analytical, 1,019 Uninterested, 405 Uninterested but Interested), 81 Enthusiastic humour variants, including 54 marked quiet-deadpan variants. 195 registered fields (some remain internal). Counts include nonselectable modular variants retained for compatibility.

## 1. Review grades

### `brilliant` · Brilliant

**Eligibility:** Displayed grade Brilliant and verified sound sacrifice with sufficient compensation. If classifier awards Brilliant without this evidence, use grade-only fallback, not sacrifice language.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `brilliant.e.01` [shared] What a move! If {accept} takes the {sacPiece}, {sacOutcome}.
- `brilliant.e.02` [your] That's a lovely idea. You can give up the {sacPiece} with {move} because {accept} leads to this: {sacOutcome}.
- `brilliant.e.03` [opponent] Credit to your opponent here. Taking the {sacPiece} with {accept} would mean {sacOutcome}.
- `brilliant.e.04` [shared; H] The {sacPiece} is apparently expendable. If {accept}, {sacOutcome}. Brilliant.

**Analytical**
- `brilliant.a.01` [shared] The offer of the {sacPiece} with {move} is sound: after {accept}, {sacOutcome}.
- `brilliant.a.02` [shared] The material offer on {sacSquare} with {move} is sound against {accept}: {sacOutcome}.

**Uninterested**
- `brilliant.u.01` [shared] Nice.
- `brilliant.u.02` [shared] Fancy.
- `brilliant.u.03` [shared] Quite a move.
- `brilliant.u.04` [shared] Not bad at all.
- `brilliant.u.05` [shared] Well found.
- `brilliant.u.06` [shared] {move}. Interesting.


**Uninterested but Interested**
- `brilliant.ubi.01` [your] Brilliant! I don't know what it does, but it was really good!
- `brilliant.ubi.02` [opponent] Brilliant from them. That's inconvenient. I was hoping they'd be less talented today.
- `brilliant.ubi.03` [shared] {move}! Apparently something absolutely wonderful has happened. Excellent.
- `brilliant.ubi.04` [your] Look at you! A brilliant move! I shall be taking absolutely none of the credit. Well, perhaps a little.
- `brilliant.ubi.05` [opponent] Well, that was spectacular. Could they kindly do something less impressive next time?
- `brilliant.ubi.06` [your] That gets an exclamation mark from me. Several, actually. I don't have a technical explanation, but I'm delighted.
- `brilliant.ubi.07` [shared] A brilliant move. I intend to enjoy it without turning this into a seminar.

### `great` · Great

**Eligibility:** Displayed Great. Verify the concrete played mechanism and, for comparison variants, the inferior legal alternative. Route verified uniqueness pools first. Do not infer uniqueness from grade.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `great.e.01` [shared] Lovely find! {playedReason}.
- `great.e.02` [shared] {move} gets right to the heart of the position: {playedReason}. Try {badAlternative} instead and {badOutcome} becomes a problem.
- `great.e.03` [your] That's a good one to remember. You found {move}; {playedReason}.
- `great.e.04` [opponent] That's an excellent find from them. {playedReason}.

**Analytical**
- `great.a.01` [shared] {move} achieves {playedGoal}; {badAlternative} fails because {badReason}.

**Uninterested**
- `great.u.01` [shared] Good find.
- `great.u.02` [shared] Nice one.
- `great.u.03` [shared] That was important.
- `great.u.04` [shared] Well spotted.
- `great.u.05` [shared] {move}. Good.


**Uninterested but Interested**
- `great.ubi.01` [your] Great move! See, this is why I haven't given up on this game.
- `great.ubi.02` [opponent] That's great from them. Unfortunately, their success is not particularly convenient for us.
- `great.ubi.03` [shared] {move}! Something rather important has gone right. I'm happy to leave it there.
- `great.ubi.04` [your] Now that's more like it. Can we have a few more of those, please?
- `great.ubi.05` [opponent] Well played by them. I was rather enjoying the possibility of them getting it wrong.

### `best` · Best

**Eligibility:** The played move matches the top choice or is effectively tied with it.
**Inherited detector hint (not implementation proof):** Best. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `best.e.01` [shared] Good choice. {playedReason}.
- `best.e.02` [shared] {move} {playedAction}. Nicely done.
- `best.e.03` [shared] {boardAction}. No need to complicate things.
- `best.e.04` [shared] {move}. That's the way to go.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `best.e.05` [shared] {move} {boardAction}.
- `best.e.06` [your] Yep, that works nicely.
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `best.e.07` [opponent] They've chosen well.
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `best.a.01` [shared] {move} {playedAction}. {playedReason}.
- `best.a.02` [shared] {move} {boardAction}; among the highest-ranked candidates in the current search.

**Uninterested**
- `best.u.01` [shared] Yep.
- `best.u.02` [shared] Fine.
- `best.u.03` [shared] That works.
- `best.u.04` [shared] Good. Next.
- `best.u.05` [shared] {move}.
- `best.u.06` [shared] Nothing to add.
- `best.u.07` [shared] Pretty straightforward.
- `best.u.08` [shared] Carry on.


**Uninterested but Interested**
- `best.ubi.01` [your] Yes! That's the move. I have no desire to complicate this lovely moment with an explanation.
- `best.ubi.02` [opponent] Good move from them. Well, fine. We can't have everything.
- `best.ubi.03` [shared] {move}. Very nice indeed. Shall we see what happens next?
- `best.ubi.04` [your] I like that. Not enough to write an essay about it, but I like it.
- `best.ubi.05` [shared] Excellent business. A perfectly agreeable turn of events.
- `best.ubi.06` [your] Correct! No need to summon a committee about it.

### `excellent` · Excellent

**Eligibility:** A strong move with only a small gap to the preferred option.
**Inherited detector hint (not implementation proof):** Excellent. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `excellent.e.01` [shared] {move} works well. With {best}, there is a little extra: {bestReason}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `excellent.e.02` [shared] {playedReason}. {best} would {bestBenefit}, but this is a good choice too.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `excellent.e.03` [shared] {move} {boardAction}. Not much between this and {best}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `excellent.e.04` [shared] {move}. Very close to best.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `excellent.a.01` [shared] {move} {playedAction}; {best} is marginally stronger because {bestReason}.

**Uninterested**
- `excellent.u.01` [shared] Not bad.
- `excellent.u.02` [shared] Pretty good.
- `excellent.u.03` [shared] Close enough.
- `excellent.u.04` [shared] That’ll do nicely.
- `excellent.u.05` [shared] {move}. Fine.


**Uninterested but Interested**
- `excellent.ubi.01` [your] Excellent! We can have a small celebration and get on with our lives.
- `excellent.ubi.02` [opponent] They've played that rather well. I suppose we have to acknowledge these things.
- `excellent.ubi.03` [shared] {move}. Lovely. I'm not going to ruin it by being pedantic.
- `excellent.ubi.04` [your] That's very good. I'm not handing out extra homework over this one.

### `good` · Good

**Eligibility:** A playable move with a modest cost.
**Inherited detector hint (not implementation proof):** Good. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `good.e.01` [shared] {move} {boardAction}. I'd give {best} a look for one reason: {bestReason}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `good.e.02` [shared] {playedReason}. The advantage of {best} is that it would {bestBenefit}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `good.e.03` [shared] {move} {boardAction}. That'll do.
- `good.e.04` [shared] {move} works. {best} would {bestBenefit}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `good.e.05` [shared] {move}. Decent enough.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `good.a.01` [shared] {move} achieves {playedGoal}, although {best} would {bestBenefit}.

**Uninterested**
- `good.u.01` [shared] It’ll do.
- `good.u.02` [shared] Decent.
- `good.u.03` [shared] Could be worse.
- `good.u.04` [shared] Fine, I suppose.
- `good.u.05` [shared] Reasonable.


**Uninterested but Interested**
- `good.ubi.01` [shared] Well, that's perfectly respectable. Nobody needs to write to management.
- `good.ubi.02` [your] Not bad at all. I'm enjoying the fact that I have very little to complain about.
- `good.ubi.03` [opponent] A decent move from them. I was hoping for something a little more entertaining.
- `good.ubi.04` [shared] {move}. Fine by me. I have no plans to hold a press conference about it.

### `book` · Book

**Eligibility:** The move matches a recognised opening-book position and entry.
**Inherited detector hint (not implementation proof):** Book. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `book.e.01` [shared] {move} is a familiar move in the {opening}. {openingPoint}.
  - Guard: Requires verified opening purpose.
- `book.e.02` [shared] Still in the {opening}. {move} {boardAction}.
- `book.e.03` [shared] {move}. Straight out of the opening book.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `book.e.04` [shared] {move} {boardAction}.
- `book.e.05` [shared; H; quiet-deadpan] The opening book lives to see another move. {move} {boardAction}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `book.e.06` [shared; H; quiet-deadpan] No surprises for the opening theorists yet. {move}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `book.e.07` [shared; H; quiet-deadpan] Still following the instructions on the box. {move}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `book.a.01` [shared] {move} is a recognised move in the {opening}; it {playedAction}.
- `book.a.02` [shared] {move} matches the book entry for {opening}.

**Uninterested**
- `book.u.01` [shared] Still book.
- `book.u.02` [shared] Standard stuff.
- `book.u.03` [shared] Theory.
- `book.u.04` [shared] Familiar territory.
- `book.u.05` [shared] Nothing new yet.


**Uninterested but Interested**
- `book.ubi.01` [shared] We're still following opening theory. Wonderful. Somebody else has done the thinking for us.
- `book.ubi.02` [shared] {move}. Apparently this is a very established way to spend a turn.
- `book.ubi.03` [shared] The book has spoken. I'm quite happy to let it do the talking.
- `book.ubi.04` [shared] Standard opening stuff. I'll be considerably more interested when something unexpected happens.

### `forced` · Forced

**Eligibility:** The mover had exactly one legal choice.
**Inherited detector hint (not implementation proof):** Forced. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `forced.e.01` [shared] {move}. There wasn't another legal move.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `forced.e.02` [shared; H] One legal move. A very short multiple-choice question.
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism.
- `forced.e.03` [shared; H] {move}. The committee of alternatives has zero members.
- `forced.e.04` [shared] {move} is compulsory. On to the next decision.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `forced.a.01` [shared] {move} is the sole legal move in the position.
- `forced.a.02` [shared] The legal move generator returns only {move}.

**Uninterested**
- `forced.u.01` [shared] Had to.
- `forced.u.02` [shared] Only legal move.
- `forced.u.03` [shared] One option.
- `forced.u.04` [shared] {move}. Compulsory.
- `forced.u.05` [shared] Not much choice.


**Uninterested but Interested**
- `forced.ubi.01` [shared] One legal move. A thrilling contest between an option and absolutely nothing.
- `forced.ubi.02` [shared] {move}. I'm delighted by the sheer breadth of available choices.
- `forced.ubi.03` [shared] Well, that was a short meeting. There was one legal answer.
- `forced.ubi.04` [shared] A compulsory move. I think even I could have narrowed the choices down.

### `inaccuracy` · Inaccuracy

**Eligibility:** The move gives up a modest edge and there is a meaningful better option.
**Inherited detector hint (not implementation proof):** Inaccuracy. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `inaccuracy.e.01` [shared] {move} {boardAction}, but {reply} would {replyBenefit}. {best} avoids that problem.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `inaccuracy.e.02` [shared] I'd prefer {best} here. {bestReason}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `inaccuracy.e.03` [shared] A little slip with {move}: {replyReason}.
- `inaccuracy.e.04` [your] Not disastrous. Next time, look at how {best} would {bestBenefit}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.

**Analytical**
- `inaccuracy.a.01` [shared] After {move}, {reply} {replyAction}; {best} would {bestBenefit}.

**Uninterested**
- `inaccuracy.u.01` [shared] Slightly off.
- `inaccuracy.u.02` [shared] Could be better.
- `inaccuracy.u.03` [shared] Not quite.
- `inaccuracy.u.04` [shared] A little inaccurate.
- `inaccuracy.u.05` [shared] Maybe {best} instead.


**Uninterested but Interested**
- `inaccuracy.ubi.01` [your] Not quite right. I'm not furious, just mildly inconvenienced by your decision.
- `inaccuracy.ubi.02` [opponent] A little slip from them. Nothing particularly theatrical, unfortunately.
- `inaccuracy.ubi.03` [shared] {move} could have been better. I won't be commissioning a documentary about it.
- `inaccuracy.ubi.04` [your] A small blemish. We can survive a small blemish without calling an emergency meeting.

### `mistake` · Mistake

**Eligibility:** The grade shows a meaningful loss with a verified reason or reply.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `mistake.e.01` [shared] {move} runs into {reply}. {replyReason}. I'd play {best} to {bestBenefit} instead.
- `mistake.e.02` [your] Look at {reply} before committing to {move}. {replyOutcome}.
- `mistake.e.03` [opponent] There's a chance here for you: {reply} would {replyBenefit}.
- `mistake.e.04` [shared] The trouble isn't the move itself so much as the answer: {reply}. {replyReason}.

**Analytical**
- `mistake.a.01` [shared] {move} permits {reply}, after which {replyOutcome}. {best} avoids this by {bestMethod}.

**Uninterested**
- `mistake.u.01` [shared] Not great.
- `mistake.u.02` [shared] That costs something.
- `mistake.u.03` [shared] Hmm.
- `mistake.u.04` [shared] A mistake.
- `mistake.u.05` [shared] {best} was better.


**Uninterested but Interested**
- `mistake.ubi.01` [your] Right. I was enjoying this game until that decision arrived.
- `mistake.ubi.02` [opponent] Well, they didn't need to do that. I'm certainly not going to complain.
- `mistake.ubi.03` [your] That's a mistake. I would like to register my disappointment and then move on.
- `mistake.ubi.04` [shared] {move}. Interesting choice, in the sense that I wish it had been a different one.
- `mistake.ubi.05` [your] We had a perfectly good opportunity to make a better decision there. Never mind.
- `mistake.ubi.06` [opponent] They've made a mess of that turn. Let's see what comes of it.

### `miss` · Miss

**Eligibility:** Displayed grade Miss and a verified significant opportunity for the mover was overlooked; may be win, draw or material resource. Do not assume every Miss loses a win.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `miss.e.01` [shared] There was a chance to {bestBenefit} with {best}. {move} misses it.
- `miss.e.02` [your] You could have had more here! {bestReason}. That's the point of {best}.
- `miss.e.03` [opponent] They've let {best} go by. It would {bestBenefit}.
- `miss.e.04` [shared] Go back one move and try {best}: {bestLine}. {bestReason}.

**Analytical**
- `miss.a.01` [shared] {best} would {bestBenefit}, as shown by {bestLine}; {move} misses that resource.

**Uninterested**
- `miss.u.01` [shared] Missed it.
- `miss.u.02` [shared] There was a chance.
- `miss.u.03` [shared] Should’ve played {best}.
- `miss.u.04` [shared] Opportunity gone.
- `miss.u.05` [shared] Ah well.


**Uninterested but Interested**
- `miss.ubi.01` [your] You had a chance there! I was all ready to celebrate, and now I have to put the confetti away.
- `miss.ubi.02` [your] Well, there goes that opportunity. It was nice knowing it.
- `miss.ubi.03` [your] I was rather hoping we'd take advantage of that. Apparently not.
- `miss.ubi.04` [opponent] They missed it! Excellent. I will not be sending them a reminder.
- `miss.ubi.05` [opponent] Your opponent had something there and left it sitting on the shelf. Fine by me.

### `blunder` · Blunder

**Eligibility:** The move causes a major drop in the position.
**Inherited detector hint (not implementation proof):** Blunder. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `blunder.e.01` [shared] Ouch. After {move}, {reply} would {replyBenefit}. {best} was the way to {bestBenefit}.
- `blunder.e.02` [your] Careful! Your {move} allows {reply}. {replyReason}.
- `blunder.e.03` [opponent] Here's your chance. Their {move} allows {reply}, and {replyOutcome}.
- `blunder.e.04` [shared] {move} has a nasty answer: {reply}. {replyReason}.
- `blunder.e.05` [your] Before playing {move}, ask what they can do next. Here it's {reply}: {replyOutcome}.

**Analytical**
- `blunder.a.01` [shared] {move} permits {reply}, which {replyAction}; {replyOutcome}. The stronger alternative is {best}.
- `blunder.a.02` [shared] The major evaluation loss after {move} is explained by {reply}: {replyOutcome}.

**Uninterested**
- `blunder.u.01` [shared] Ouch.
- `blunder.u.02` [shared] Oh dear.
- `blunder.u.03` [shared] That’s costly.
- `blunder.u.04` [shared] Not good.
- `blunder.u.05` [shared] That was a big one.


**Uninterested but Interested**
- `blunder.ubi.01` [your] Jeez. Genuinely, what are we even doing now?
- `blunder.ubi.02` [your] That move was absolutely dreadful. I was having a rather pleasant evening before it happened.
- `blunder.ubi.03` [your] {move}? Of all the things you could have done, we have elected to do that.
- `blunder.ubi.04` [your] Well. I would like a word with whoever approved that move.
- `blunder.ubi.05` [your] That was a blunder. I was not emotionally prepared to have this conversation.
- `blunder.ubi.06` [your] I'm going to need a moment to come to terms with that decision.
- `blunder.ubi.07` [opponent] They've blundered! Wonderful news for us, dreadful news for the quality of this game.
- `blunder.ubi.08` [opponent] Well, that's certainly one way for your opponent to make things more interesting.
- `blunder.ubi.09` [opponent] They really did play {move}. I was expecting a little more resistance.

### `catastrophe` · Catastrophe

**Eligibility:** A roughly equal position conceded mate in one to three and the opponent converted in time.
**Inherited detector hint (not implementation proof):** Catastrophe. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `catastrophe.e.01` [shared] Everything changed with {move}. From an even game, {reply} gave {otherColor} mate in {afterMateDistance}. They finished with {finalMove}.
- `catastrophe.e.02` [shared] {move} opened the door to mate in {afterMateDistance}, and {otherColor} took it. {replyReason}.
- `catastrophe.e.03` [your] This was the decisive slip. {reply} starts the mate in {afterMateDistance} that ended the game.
  - Guard: If referring to the actual finishing route, {reply} must equal actual next recorded move; otherwise select another line.
- `catastrophe.e.04` [opponent] Their {move} gave you a mate in {afterMateDistance}. You found {reply} and finished it with {finalMove}.
  - Guard: If referring to the actual finishing route, {reply} must equal actual next recorded move; otherwise select another line.

**Analytical**
- `catastrophe.a.01` [shared] {move} changes the position from approximately equal to forced mate for {otherColor} in {afterMateDistance}. The recorded finish was {actualFinishLine}.

**Uninterested**
- `catastrophe.u.01` [shared] Well. There goes the game.
- `catastrophe.u.02` [shared] Mate was allowed.
- `catastrophe.u.03` [shared] That was the turning point.
- `catastrophe.u.04` [shared] Rather costly.


**Uninterested but Interested**
- `catastrophe.ubi.01` [your] Good grief. That was an extraordinary amount of trouble to create in a single turn.
- `catastrophe.ubi.02` [your] I was watching a game of chess. Apparently the script has taken a turn for the worse.
- `catastrophe.ubi.03` [opponent] That is an astonishing way for them to make the drama considerably more dramatic.
- `catastrophe.ubi.04` [shared] {move}. An entire plot twist in one turn. Absolutely remarkable, for all the wrong reasons.

### `pending` · Pending

**Eligibility:** The move has yet to be reviewed.
**Inherited detector hint (not implementation proof):** Pending. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `pending.e.01` [shared] {move} is on the board; its review is not ready.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `pending.a.01` [shared] Analysis for {move} is incomplete.

**Uninterested**
- `pending.u.01` [shared] Not reviewed yet.


**Uninterested but Interested**
- `pending.ubi.01` [shared] No verdict yet. I am reserving my theatrical reaction for later.

### `unrated` · Unrated

**Eligibility:** The search did not produce a reliable comparison.
**Inherited detector hint (not implementation proof):** Unrated. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `unrated.e.01` [shared] {move} {boardAction}. The search hasn't given us a reliable verdict.

**Analytical**
- `unrated.a.01` [shared] {move} {boardAction}; no reliable classification is available.

**Uninterested**
- `unrated.u.01` [shared] No verdict.
- `unrated.u.02` [shared] Unrated.


**Uninterested but Interested**
- `unrated.ubi.01` [shared] No dependable verdict on {move}. I won't pretend to know more than I do.

## 2. Choosing a line

### `near-tie` · Two moves effectively tied

**Eligibility:** Two distinct legal moves {move} and {best}, comparable and stable scores effectively tied. Do not use if the best SAN equals the played SAN.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `near-tie.e.01` [shared] {move} would {playedBenefit}; {best} would {bestBenefit}. Similar strength.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `near-tie.e.02` [shared] The difference is what you want to achieve. {playedReason}. With {best}, the aim would be to {bestBenefit}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `near-tie.e.03` [shared] {move} and {best} are very close. {move} {boardAction}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `near-tie.e.04` [shared] {move} is fine here. No need to switch to {best} just for the sake of it.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.

**Analytical**
- `near-tie.a.01` [shared] {move} achieves {playedGoal}, whereas {best} achieves {bestGoal}; their evaluations are effectively tied.

**Uninterested**
- `near-tie.u.01` [shared] Not much between them.
- `near-tie.u.02` [shared] Similar strength.
- `near-tie.u.03` [shared] {move} or {best}.


**Uninterested but Interested**
- `near-tie.ubi.01` [shared] The difference between {move} and {best} is tiny. I'm not going to stage a debate over it.
- `near-tie.ubi.02` [shared] Two very similar choices in strength. I think we can move on without a public inquiry.

### `better-plan` · The alternative improves the plan

**Eligibility:** The preferred move has an independently verified purpose.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `better-plan.e.01` [shared] I'd look at {best} instead. It would {bestBenefit}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `better-plan.e.02` [shared] {move} {boardAction}, whereas {best} would {bestBenefit}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `better-plan.e.03` [shared] {playedReason}. With {best}, though, {bestReason}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.

**Analytical**
- `better-plan.a.01` [shared] {move} achieves {playedGoal}; {best} improves on it by {bestMethod}.

**Uninterested**
- `better-plan.u.01` [shared] I’d prefer {best}.
- `better-plan.u.02` [shared] Try {best}.
- `better-plan.u.03` [shared] There’s a better option.

### `evaluation-only` · The engine prefers another move

**Eligibility:** Both scores are available but a concrete mechanism has yet to be identified.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `evaluation-only.e.01` [shared] I'd favour {best} over {move}, but I don't have a clear explanation of the difference here.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established. Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `evaluation-only.e.02` [shared] {move} {boardAction}. I'd examine {best} as well.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established. Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `evaluation-only.e.03` [shared] I’d consider {best} instead of {move}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established. Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.

**Analytical**
- `evaluation-only.a.99` [shared] {move} {boardAction}. The precise reason for the evaluation difference is unclear.

**Uninterested**
- `evaluation-only.u.01` [shared] I’d prefer {best}.
- `evaluation-only.u.02` [shared] Try {best}.
- `evaluation-only.u.03` [shared] There’s a better option.

### `opponent-reply` · A tactical reply swings the line

**Eligibility:** The best reply has a detected tactic and the played move incurred a meaningful loss.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `opponent-reply.e.01` [shared] The interesting move is actually {reply}: {replyReason}.
- `opponent-reply.e.02` [shared] Look what {reply} would do after {move}: {replyAction}.
- `opponent-reply.e.03` [your] Before you play {move}, look at {reply}. {replyOutcome}.
- `opponent-reply.e.04` [opponent] You have {reply} here, which would {replyBenefit}.

**Analytical**
- `opponent-reply.a.01` [shared] After {move}, {reply} {replyAction}; {replyOutcome}.

**Uninterested**
- `opponent-reply.u.01` [shared] Watch {reply}.
- `opponent-reply.u.02` [shared] There’s a reply.
- `opponent-reply.u.03` [shared] {reply} is the problem.

### `best-preview` · Preview of the engine move

**Eligibility:** The user is viewing the candidate line instead of the recorded move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `best-preview.e.01` [shared] Try {best}. The idea is to {bestBenefit}.
- `best-preview.e.02` [shared] Here's the alternative: {bestLine}. {bestReason}.
- `best-preview.e.03` [shared] Instead of {move}, look at what {best} would do: {bestReason}.

**Analytical**
- `best-preview.a.01` [shared] Alternative to {move}: {best}, followed in the analysed branch by {bestLine}.

**Uninterested**
- `best-preview.u.01` [shared] Try {best}.
- `best-preview.u.02` [shared] Here’s the alternative.
- `best-preview.u.03` [shared] Other line.


**Uninterested but Interested**
- `best-preview.ubi.01` [shared] Here is the alternative, {best}. A little alternate-universe chess for us to watch.

### `quiet-no-proof` · Quiet position with no clear tactic

**Eligibility:** The score is available but there is no specific idea to assert.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `quiet-no-proof.e.01` [shared] {move} {boardAction}.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `quiet-no-proof.e.02` [shared] The {movingPiece} goes to {dest}.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `quiet-no-proof.e.03` [shared] {move}. On we go.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation. Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `quiet-no-proof.a.99` [shared] {move} {boardAction}.

**Uninterested**
- `quiet-no-proof.u.01` [shared] A move has been made.
- `quiet-no-proof.u.02` [shared] Right.
- `quiet-no-proof.u.03` [shared] {movingPiece} to {dest}.
- `quiet-no-proof.u.04` [shared] There it goes.
- `quiet-no-proof.u.05` [shared] Next.
- `quiet-no-proof.u.06` [shared] Nothing much to report.

### `forcing-order` · The order of moves changes the result

**Eligibility:** Verify that the same moves in reverse order lose the chance.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `forcing-order.e.01` [shared] Same idea, wrong order. {best} needs to come first; playing {move} first allows {reply}, which {replyAction}.

**Analytical**
- `forcing-order.a.01` [shared] The preferred order begins with {best}; the played order permits {reply} to {replyBenefit}.

**Uninterested**
- `forcing-order.u.01` [shared] Move order matters.
- `forcing-order.u.02` [shared] That first, then.
- `forcing-order.u.03` [shared] Timing.

### `only-holds` · Only one move keeps the game level

**Eligibility:** Exactly one legal move preserves equal/drawing outcome and all other legal moves worsen it; selected move or alternative must be bound explicitly. Do not imply played move is that move unless it is. Require at least two legal moves; if the played move is not best, do not praise it.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `only-holds.e.01` [shared] Only {best} keeps the game level. {bestReason}.
- `only-holds.e.02` [shared] There is exactly one way out of this: {best}. {bestReason}.
- `only-holds.e.03` [shared] {badAlternative} would allow {badOutcome}; {best} is the only move that holds.
  - Guard: Inferior candidate must be distinct and verified in its own branch.

**Analytical**
- `only-holds.a.01` [shared] Only {best} preserves equality across the checked legal alternatives; {bestReason}.
- `only-holds.a.02` [shared] Only {best} retains equality in the verified legal set; sample line {bestLine}.

**Uninterested**
- `only-holds.u.01` [shared] Only {best} holds.
- `only-holds.u.02` [shared] One drawing move.

### `only-wins` · Only one move keeps a winning position

**Eligibility:** Exactly one legal move preserves winning outcome; verify all alternatives, bind selected/alternative branch explicitly. Require at least two legal moves.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `only-wins.e.01` [shared] Only {best} keeps the winning advantage. {bestReason}.
- `only-wins.e.02` [shared] The win depends on finding {best}: {bestReason}.
- `only-wins.e.03` [shared] {badAlternative} gives up the advantage. Only {best} stays winning.
  - Guard: Inferior candidate must be distinct and verified in its own branch.

**Analytical**
- `only-wins.a.01` [shared] Only {best} retains the winning evaluation; {bestReason}.
- `only-wins.a.02` [shared] Only {best} preserves the winning band in the verified candidate set; {bestLine}.

**Uninterested**
- `only-wins.u.01` [shared] Only {best} stays winning.
- `only-wins.u.02` [shared] One move keeps the advantage.

### `bait` · An attractive move has a refutation

**Eligibility:** Check the specific tempting move and the reply that refutes it.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `bait.e.01` [shared] {badAlternative} looks inviting until {refutation}: {badOutcome}.

**Analytical**
- `bait.a.01` [shared] The legal candidate {badAlternative} fails to {refutation}, after which {badOutcome}.

**Uninterested**
- `bait.u.01` [shared] Not free.
- `bait.u.02` [shared] There’s a catch.
- `bait.u.03` [shared] Wouldn’t take that.

## 3. Mate and draw

### `mate-delivered` · Checkmate delivered

**Eligibility:** The board is checkmate after the played move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `mate-delivered.e.01` [shared] And there it is! {move}. Checkmate.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-delivered.e.02` [shared] Checkmate with {move}! {mateGeometry}.
- `mate-delivered.e.03` [your] That's game. Well finished with {move}! {mateGeometry}.
- `mate-delivered.e.04` [opponent] They finish it with {move}. {mateGeometry}.
- `mate-delivered.e.05` [shared; H] {move}. The king's itinerary is officially empty.

**Analytical**
- `mate-delivered.a.01` [shared] {move} delivers checkmate: {mateGeometry}.
- `mate-delivered.a.02` [your] Your {move} checkmates {otherColor}: {mateGeometry}.
- `mate-delivered.a.03` [opponent] Your opponent checkmates with {move}: {mateGeometry}.
- `mate-delivered.a.04` [shared] {move} is checkmate; no legal response exists.

**Uninterested**
- `mate-delivered.u.01` [shared] Checkmate.
- `mate-delivered.u.02` [shared] Game over.
- `mate-delivered.u.03` [shared] That’s that.
- `mate-delivered.u.04` [shared] {move}. Mate.
- `mate-delivered.u.05` [shared] And we’re done.


**Uninterested but Interested**
- `mate-delivered.ubi.01` [your] And THAT is checkmate! I knew there was a reason I kept watching this game.
- `mate-delivered.ubi.02` [your] {move}! Checkmate. Wonderful. We can all go home now.
- `mate-delivered.ubi.03` [opponent] Well, they've checkmated you. That was not the ending I had requested.
- `mate-delivered.ubi.04` [opponent] And there it is. Their checkmate. I would have preferred a slightly different plot.
- `mate-delivered.ubi.05` [shared] Checkmate. The chessboard is officially closed for business.

### `mate-continues` · Mate kept on schedule

**Eligibility:** Selected attacker move keeps forced mate and remains on shortest verified schedule after accounting for consumed ply; includes Catastrophe conversion sequence and ordinary mating endgames. Not final mate.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `mate-continues.e.01` [shared] {move} keeps the mate coming. {nextMateIdea}.
- `mate-continues.e.02` [shared] {move} {playedAction}. The mate is still on.
- `mate-continues.e.03` [your] You're getting there. {nextMateIdea}.
- `mate-continues.e.04` [opponent] They're keeping the mate alive with {move}. {nextMateIdea}.
- `mate-continues.e.05` [shared] Still mate in {afterMateDistance}.
  - Guard: Distance is positive and expressed in attacker turns from the resulting board.
- `mate-continues.e.06` [shared] {move}. One step closer to mate.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `mate-continues.a.01` [shared] {move} maintains the shortest verified mate; {nextMateIdea}.

**Uninterested**
- `mate-continues.u.01` [shared] Still mate.
- `mate-continues.u.02` [shared] Getting there.
- `mate-continues.u.03` [shared] On we go.
- `mate-continues.u.04` [shared] One step closer.
- `mate-continues.u.05` [shared] Not long now.


**Uninterested but Interested**
- `mate-continues.ubi.01` [shared] We're still heading towards checkmate. I'm starting to consider what to have after the game.
- `mate-continues.ubi.02` [shared] Another step towards the finish. The credits are warming up.
- `mate-continues.ubi.03` [shared] The mating sequence continues. I am respectfully reserving my applause for the actual ending.

### `mate-finish` · Checkmate in a confirmed sequence

**Eligibility:** Actual checkmate completes the previously verified mating sequence on schedule. Great grade only if the independent classifier awards it; the final board event remains eligible under any grade.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `mate-finish.e.01` [shared] And that's the game! {move} completes the mate.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-finish.e.02` [shared] {move}! {mateGeometry}. Nicely finished.
- `mate-finish.e.03` [shared] The finish arrives right on cue: {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `mate-finish.a.01` [shared] {move} completes the verified mating sequence: {mateGeometry}.

**Uninterested**
- `mate-finish.u.01` [shared] Checkmate.
- `mate-finish.u.02` [shared] Game over.
- `mate-finish.u.03` [shared] That’s that.
- `mate-finish.u.04` [shared] {move}. Mate.
- `mate-finish.u.05` [shared] And we’re done.


**Uninterested but Interested**
- `mate-finish.ubi.01` [your] And THAT is checkmate! I knew there was a reason I kept watching this game.
- `mate-finish.ubi.02` [your] {move}! Checkmate. Wonderful. We can all go home now.
- `mate-finish.ubi.03` [opponent] Well, they've checkmated you. That was not the ending I had requested.
- `mate-finish.ubi.04` [opponent] And there it is. Their checkmate. I would have preferred a slightly different plot.
- `mate-finish.ubi.05` [shared] Checkmate. The chessboard is officially closed for business.

### `mate-forced` · A forced mate was found

**Eligibility:** Played move preserves or creates a verified positive mate score for mover; distance measured from resulting position for correct side to move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `mate-forced.e.01` [shared] There's a forced mate now! {move} starts it; try {playedLine}.
- `mate-forced.e.02` [shared] {move} gives {moverColor} a forced finish. {nextMateIdea}.

**Analytical**
- `mate-forced.a.01` [shared] After {move}, the search establishes forced mate for {moverColor}; {playedLine} is one continuation.

**Uninterested**
- `mate-forced.u.01` [shared] Forced mate.
- `mate-forced.u.02` [shared] There’s a mate.
- `mate-forced.u.03` [shared] Mate in {rootMateDistance}.


**Uninterested but Interested**
- `mate-forced.ubi.01` [your] There's a forced mate! Excellent. I am suddenly much more interested in proceedings.
- `mate-forced.ubi.02` [opponent] They have a forced mate. I am suddenly rather less enthusiastic about the direction of this story.
- `mate-forced.ubi.03` [shared] A forced finish is available. I won't be celebrating until it actually happens.

### `mate-allowed` · A forced mate is available to the opponent

**Eligibility:** The opponent has a verified mate after the played move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `mate-allowed.e.01` [shared] After {move}, the other side has mate in {afterMateDistance}. It begins with {reply}.
- `mate-allowed.e.02` [your] Watch out: {reply} is the start of a forced mate. {replyReason}.
- `mate-allowed.e.03` [opponent] You've got a mate here! Start with {reply}. {replyReason}.
- `mate-allowed.e.04` [shared] {reply} is the problem with {move}: {replyReason}.

**Analytical**
- `mate-allowed.a.01` [shared] After {move}, {otherColor} can force mate in {afterMateDistance}, beginning with {reply}.

**Uninterested**
- `mate-allowed.u.01` [shared] Mate allowed.
- `mate-allowed.u.02` [shared] Oh dear. Forced mate.
- `mate-allowed.u.03` [shared] {reply} starts mate.


**Uninterested but Interested**
- `mate-allowed.ubi.01` [your] They have a forced mate. That is a rather inconvenient state of affairs.
- `mate-allowed.ubi.02` [opponent] You have a forced mate here. Please don't turn this into a six-season television series.

### `missed-mate` · A forced mate was available but missed

**Eligibility:** The preferred line forces mate and the played move drops the chance.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `missed-mate.e.01` [shared] The mate was there with {best}. {bestLine}.
- `missed-mate.e.02` [shared] {move} lets the forced finish slip. {best} was the move to find.
- `missed-mate.e.03` [your] You had a mate! Try {bestLine} instead.
- `missed-mate.e.04` [opponent] They missed {best}, which would have forced mate. You're no longer facing that forced finish.

**Analytical**
- `missed-mate.a.01` [shared] {best} forces mate in {rootMateDistance}; {move} loses the verified mating route.

**Uninterested**
- `missed-mate.u.01` [shared] Missed the mate.
- `missed-mate.u.02` [shared] Mate slipped away.
- `missed-mate.u.03` [shared] Could’ve finished it.
- `missed-mate.u.04` [shared] {best} was mate.


**Uninterested but Interested**
- `missed-mate.ubi.01` [your] You had checkmate available! I had practically started packing up.
- `missed-mate.ubi.02` [your] We were supposed to be finishing the game, not renewing the subscription.
- `missed-mate.ubi.03` [opponent] They had a forced finish and let it go. I'm delighted by this change of programming.

### `back-rank` · Back-rank mate detail

**Eligibility:** Selected move actually delivers back-rank mate; victim king confined on home rank by own pawns/pieces and controlled escapes. If only a threat, use mate-net or mate-allowed.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `back-rank.e.01` [shared] {move} is back-rank mate. The king on {kingSquare} cannot escape past {ownBlockers}; {checker} closes the rank.

**Analytical**
- `back-rank.a.01` [shared] {move} delivers back-rank mate: {checker} checks along rank {rank}, with {ownBlockers} blocking escape.

**Uninterested**
- `back-rank.u.01` [shared] Checkmate.
- `back-rank.u.02` [shared] Game over.
- `back-rank.u.03` [shared] That’s that.
- `back-rank.u.04` [shared] {move}. Mate.
- `back-rank.u.05` [shared] And we’re done.

### `stalemate` · Stalemate

**Eligibility:** The other side is out of legal moves and is outside check.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `stalemate.e.01` [shared] {move} ends the game, but not by checkmate. {otherColor} has no legal move and the king on {kingSquare} isn't in check.

**Analytical**
- `stalemate.a.01` [shared] After {move}, {otherColor} has zero legal moves and is not in check. Stalemate.

**Uninterested**
- `stalemate.u.01` [shared] Stalemate.
- `stalemate.u.02` [shared] Draw. No legal moves.
- `stalemate.u.03` [shared] Well, that’s a draw.


**Uninterested but Interested**
- `stalemate.ubi.01` [shared] Stalemate! No legal moves, no check, and no winner. Well, that was an unexpected administrative decision.
- `stalemate.ubi.02` [your] You've played a move that ends the game in stalemate. I hope a draw was what you had in mind.
- `stalemate.ubi.03` [opponent] Their move leaves stalemate on the board. Well, there goes any chance of a different ending.

### `board-draw` · Other drawn board outcome

**Eligibility:** Use the verified board rule or known draw reason.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `board-draw.e.01` [shared] That ends the game: {drawRule}. {drawEvidence}.

**Analytical**
- `board-draw.a.01` [shared] The game ends drawn after {move} under {drawRule}; {drawEvidence}.

**Uninterested**
- `board-draw.u.01` [shared] Draw.
- `board-draw.u.02` [shared] That’s a draw.
- `board-draw.u.03` [shared] Game over. Drawn.


**Uninterested but Interested**
- `board-draw.ubi.01` [shared] And it's a draw. All that chess, and we're sharing the honours.
- `board-draw.ubi.02` [shared] Well, nobody wins this one. I suppose that's a perfectly legal way to end the afternoon.
- `board-draw.ubi.03` [shared] A draw it is. The final act has chosen diplomacy.

### `missed-conversion` · A forced mate was allowed but the attacker let it slip

**Eligibility:** Selected attacker move drops previously verified forced mate. If mate remains forced and only distance grows, use mate-delayed. Do not assert the win vanished without proof.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `missed-conversion.e.01` [shared] The forced finish was available with {best}. Try {bestLine}.
- `missed-conversion.e.02` [shared] {move} lets the mate slip; {best} would have kept it.

**Analytical**
- `missed-conversion.a.01` [shared] {best} retains a verified mate; after {move} that mate is no longer established.

**Uninterested**
- `missed-conversion.u.01` [shared] Mate slipped away.
- `missed-conversion.u.02` [shared] Missed the forced finish.
- `missed-conversion.u.03` [shared] Still a game.


**Uninterested but Interested**
- `missed-conversion.ubi.01` [your] You had checkmate available! I had practically started packing up.
- `missed-conversion.ubi.02` [your] We were supposed to be finishing the game, not renewing the subscription.
- `missed-conversion.ubi.03` [opponent] They had a forced finish and let it go. I'm delighted by this change of programming.

### `perpetual` · Perpetual check

**Eligibility:** Verify a repeatable checking cycle and no way to escape without worsening the result.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `perpetual.e.01` [shared] The king keeps coming back to {cycleSquare}. Those checks in {cycleLine} hold a draw.
- `perpetual.e.02` [shared] {move} leads to perpetual check: {cycleLine}.

**Analytical**
- `perpetual.a.01` [shared] {move} enables perpetual check through {cycleLine}; the drawing outcome is supported against best defence.

**Uninterested**
- `perpetual.u.01` [shared] Perpetual check.
- `perpetual.u.02` [shared] A drawing resource.
- `perpetual.u.03` [shared] The checks keep coming.

### `draw-to-win` · A drawn position suddenly becomes winning

**Eligibility:** Selected mover makes an error in a level position that gives the non-mover a verified winning chance; use the mover-relative post-move score and correct branch. Do not describe the chance as already converted.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `draw-to-win.e.01` [shared] {move} changes everything: {reply} would {replyBenefit}, giving {otherColor} a winning edge.

**Analytical**
- `draw-to-win.a.01` [shared] {move} turns an approximately equal position into a winning evaluation for {otherColor}; {reply} would {replyBenefit}.

**Uninterested**
- `draw-to-win.u.01` [shared] Big swing.
- `draw-to-win.u.02` [shared] That changes things.
- `draw-to-win.u.03` [shared] Well, that’s costly.


**Uninterested but Interested**
- `draw-to-win.ubi.01` [shared] Well, the story has certainly changed. I was not expecting that development.
- `draw-to-win.ubi.02` [shared] Quite a change of fortune there. Suddenly I'm paying a lot more attention.

### `win-to-draw` · A winning position slips to a draw

**Eligibility:** Verify the position was winning and the reply establishes a draw.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `win-to-draw.e.01` [shared] {move} lets the win slip. {reply} would {replyBenefit}; {best} would have kept the advantage.

**Analytical**
- `win-to-draw.a.01` [shared] The winning evaluation drops to equality after {move}; {reply} would {replyBenefit}.

**Uninterested**
- `win-to-draw.u.01` [shared] Win gone.
- `win-to-draw.u.02` [shared] Back to level.
- `win-to-draw.u.03` [shared] That lets the win slip.


**Uninterested but Interested**
- `win-to-draw.ubi.01` [your] We had a winning position. Now we have a drawing position. I am struggling to see the appeal of this exchange.
- `win-to-draw.ubi.02` [opponent] They've let their winning advantage turn into a draw. I approve of this particular plot development.

### `mate-net` · A move constricts a king before mate is forced

**Eligibility:** Verify escape squares newly covered by mover and do not claim forced mate unless separately proven.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `mate-net.e.01` [shared] The king on {kingSquare} is running out of room. {move} covers {escapeSquares}.

**Analytical**
- `mate-net.a.01` [shared] {move} newly controls {escapeSquares}, restricting the king on {kingSquare}.

**Uninterested**
- `mate-net.u.01` [shared] King’s in trouble.
- `mate-net.u.02` [shared] Not much room.
- `mate-net.u.03` [shared] Tightening the net.

### `smothered-mate` · Smothered mate

**Eligibility:** Confirm a knight delivers mate and the victim's own pieces block its escapes.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `smothered-mate.e.01` [shared] {move}! The knight checks {kingSquare}, and the king's own {ownBlockers} occupy its escapes. Smothered mate.

**Analytical**
- `smothered-mate.a.01` [shared] {move} delivers smothered mate: knight check on {kingSquare}, with escapes occupied by {ownBlockers}.

**Uninterested**
- `smothered-mate.u.01` [shared] Checkmate.
- `smothered-mate.u.02` [shared] Game over.
- `smothered-mate.u.03` [shared] That’s that.
- `smothered-mate.u.04` [shared] {move}. Mate.
- `smothered-mate.u.05` [shared] And we’re done.

### `ladder-mate` · Ladder mate

**Eligibility:** Confirm two long-range pieces take turns cutting off ranks or files.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `ladder-mate.e.01` [shared] {move} finishes the ladder. {matingPieceA} and {matingPieceB} have cut off the king's ranks or files in turn.

**Analytical**
- `ladder-mate.a.01` [shared] The mating sequence {actualFinishLine} uses {matingPieceA} and {matingPieceB} to restrict the king on successive lines.

**Uninterested**
- `ladder-mate.u.01` [shared] Checkmate.
- `ladder-mate.u.02` [shared] Game over.
- `ladder-mate.u.03` [shared] That’s that.
- `ladder-mate.u.04` [shared] {move}. Mate.
- `ladder-mate.u.05` [shared] And we’re done.

## 4. Tactics and material

### `fork` · Fork

**Eligibility:** The moving piece attacks two named targets in the resulting position.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `fork.e.01` [shared] {move} forks {targetA} and {targetB}.
- `fork.e.02` [your] Good spot! Your {movingPiece} attacks both {targetA} and {targetB} from {dest}.
- `fork.e.03` [opponent] They’ve forked {targetA} and {targetB}. Can you deal with both threats?
- `fork.e.04` [shared; H] One piece, two appointments. {move} attacks {targetA} and {targetB}.

**Analytical**
- `fork.a.01` [shared] After {move}, the {movingPiece} on {dest} simultaneously attacks {targetA} and {targetB}.

**Uninterested**
- `fork.u.01` [shared] A fork.
- `fork.u.02` [shared] Two targets.
- `fork.u.03` [shared] Nice fork.
- `fork.u.04` [shared] That’s a fork.


**Uninterested but Interested**
- `fork.ubi.01` [shared] A fork! One piece, multiple problems. Finally, some entertainment.
- `fork.ubi.02` [shared] {move}. Somebody has acquired more than one problem to deal with.
- `fork.ubi.03` [shared] A fork on the board. I do appreciate a bit of multitasking.

### `check-fork` · Fork with check

**Eligibility:** The mover checks the king while attacking a valuable piece.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `check-fork.e.01` [shared] {move} checks the king and attacks {target}. The check needs an answer before that second threat can be addressed.

**Analytical**
- `check-fork.a.01` [shared] {move} gives check and simultaneously attacks {target}.

**Uninterested**
- `check-fork.u.01` [shared] Check and another threat.
- `check-fork.u.02` [shared] Nice fork.
- `check-fork.u.03` [shared] A checking fork.


**Uninterested but Interested**
- `check-fork.ubi.01` [shared] A fork! One piece, multiple problems. Finally, some entertainment.
- `check-fork.ubi.02` [shared] {move}. Somebody has acquired more than one problem to deal with.
- `check-fork.ubi.03` [shared] A fork on the board. I do appreciate a bit of multitasking.

### `pin` · Absolute pin

**Eligibility:** The piece is lined up in front of its king.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `pin.e.01` [shared] {move} pins {target} to the king on {kingSquare} along {ray}. Moving off that line would expose the king.
- `pin.e.02` [shared] {move} pins {target} to the king. It can’t leave {ray} if that exposes the king.
- `pin.e.03` [shared] Moving {target} off {ray} would expose the king. That’s the point of {move}.

**Analytical**
- `pin.a.01` [shared] After {move}, {target} is absolutely pinned to the king on {kingSquare} along {ray}.

**Uninterested**
- `pin.u.01` [shared] A pin.
- `pin.u.02` [shared] Pinned.
- `pin.u.03` [shared] That piece is pinned.


**Uninterested but Interested**
- `pin.ubi.01` [shared] A pin. Well, that's an awkward arrangement for the piece involved.
- `pin.ubi.02` [shared] Somebody's mobility has become rather conditional. How inconvenient.

### `skewer` · Skewer

**Eligibility:** The move checks a king with another valuable target behind it.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `skewer.e.01` [shared] {move} checks along {ray}; {target} is behind the king. If {reply}, {followup} wins the target.
- `skewer.e.02` [shared] The king has to answer the check from {move}, and {target} is behind it. Look at {followup} after {reply}.

**Analytical**
- `skewer.a.01` [shared] {move} creates a skewer along {ray}: after {reply}, {followup} wins {target}.

**Uninterested**
- `skewer.u.01` [shared] Skewer.
- `skewer.u.02` [shared] The king has to deal with that.


**Uninterested but Interested**
- `skewer.ubi.01` [shared] A skewer. The chessboard has arranged a rather awkward queue.
- `skewer.ubi.02` [shared] Now there's a nasty arrangement of pieces. I will spare everyone the diagram.

### `discovered-attack` · Discovered attack

**Eligibility:** Moving one piece uncovers a previously blocked line to a target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `discovered-attack.e.01` [shared] The clever part of {move} is what doesn't move. The {movingPiece} leaves {from}, uncovering {sliderPiece}'s attack on {target}.
- `discovered-attack.e.02` [shared] Watch {sliderPiece}, not just the {movingPiece}. Moving off {from} opens the attack on {target}.

**Analytical**
- `discovered-attack.a.01` [shared] {move} clears {ray}, revealing an attack by {sliderPiece} on {target}.

**Uninterested**
- `discovered-attack.u.01` [shared] Discovered attack.
- `discovered-attack.u.02` [shared] Opens the line.
- `discovered-attack.u.03` [shared] That uncovers something.


**Uninterested but Interested**
- `discovered-attack.ubi.01` [shared] A discovered attack. Apparently moving one piece wasn't quite enough drama.
- `discovered-attack.ubi.02` [shared] {move} reveals another threat. That was a rather entertaining surprise.

### `discovered-check` · Discovered check

**Eligibility:** Moving one piece uncovers a previously blocked line to the king.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `discovered-check.e.01` [shared] {move} clears {ray}; {sliderPiece} now checks the king.

**Analytical**
- `discovered-check.a.01` [shared] {move} reveals a check by {sliderPiece} along {ray}.

**Uninterested**
- `discovered-check.u.01` [shared] Discovered check.
- `discovered-check.u.02` [shared] Check from behind.


**Uninterested but Interested**
- `discovered-check.ubi.01` [shared] A discovered attack. Apparently moving one piece wasn't quite enough drama.
- `discovered-check.ubi.02` [shared] {move} reveals another threat. That was a rather entertaining surprise.

### `loose-piece` · Loose piece captured

**Eligibility:** The moved piece captures a minor piece or greater, with no immediate recapture on its square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `loose-piece.e.01` [shared] That loose piece on {dest} can’t be recaptured immediately. {move} takes {capturedTarget}.

**Analytical**
- `loose-piece.a.01` [shared] {move} captures {capturedTarget} on {dest}; no immediate legal recapture is available.

**Uninterested**
- `loose-piece.u.01` [shared] Takes the loose piece.
- `loose-piece.u.02` [shared] No immediate recapture.


**Uninterested but Interested**
- `loose-piece.ubi.01` [shared] And off comes a piece. No immediate recapture on that square, either. That's rather nice for the capturing side.
- `loose-piece.ubi.02` [shared] {move} takes a piece. Well, somebody has had a productive turn.

### `tempo` · Attacking a more valuable piece

**Eligibility:** The moved piece creates a new direct threat against the named target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `tempo.e.01` [shared] {move} attacks {target} from {dest}. If the target moves, {followup} is the useful continuation.

**Analytical**
- `tempo.a.01` [shared] {move} creates a new attack on {target} from {dest}; {reply} is one response.

**Uninterested**
- `tempo.u.01` [shared] Gains time.
- `tempo.u.02` [shared] With tempo.
- `tempo.u.03` [shared] An attack as well.

### `simple-capture` · Straight capture

**Eligibility:** The move captured a named piece but no stronger tactical claim is available.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `simple-capture.e.01` [shared] {move} takes {capturedTarget}.
- `simple-capture.e.02` [shared] {capturedTarget} comes off the board with {move}.
- `simple-capture.e.03` [shared] {move}. A capture on {captureSquare}.
- `simple-capture.e.04` [shared; H; quiet-deadpan] One less occupant of {captureSquare}. {move} takes {capturedTarget}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `simple-capture.a.01` [shared] {move} captures {capturedTarget} on {captureSquare}.
- `simple-capture.a.02` [shared] Captured piece: {capturedTarget} on {captureSquare}, by {move}.

**Uninterested**
- `simple-capture.u.01` [shared] Takes.
- `simple-capture.u.02` [shared] Capture on {captureSquare}.
- `simple-capture.u.03` [shared] A capture.
- `simple-capture.u.04` [shared] One piece off.


**Uninterested but Interested**
- `simple-capture.ubi.01` [shared] And off comes the {capturedPiece}. The cast of this production has become a little smaller.
- `simple-capture.ubi.02` [shared] {move}. There has been a change in board occupancy, as they say.
- `simple-capture.ubi.03` [your] You take the {capturedPiece}. Marvellous. Something actually happened.
- `simple-capture.ubi.04` [opponent] They've taken a {capturedPiece}. I see the board is undergoing renovations.

### `sacrifice-accepted` · Sacrifice has a concrete follow-up

**Eligibility:** The selected move offers material; a credible legal accepting branch is verified and compensation has been established. Do not claim acceptance was played unless independently recorded.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `sacrifice-accepted.e.01` [shared] The point of {move} becomes clear if the offer is accepted with {accept}: {sacOutcome}.

**Analytical**
- `sacrifice-accepted.a.01` [shared] After {move}, acceptance with {accept} leads to {sacOutcome}.

**Uninterested**
- `sacrifice-accepted.u.01` [shared] A sacrifice.
- `sacrifice-accepted.u.02` [shared] Material on offer.
- `sacrifice-accepted.u.03` [shared] Interesting offer.


**Uninterested but Interested**
- `sacrifice-accepted.ubi.01` [shared] A sacrifice! I do love a bit of drama when it actually has a point.
- `sacrifice-accepted.ubi.02` [shared] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `sacrifice-accepted.ubi.03` [shared] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.

### `sacrifice-exposed` · Sacrifice exposes a different piece

**Eligibility:** The sacrificed piece is exposed by the move and taken on a different square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `sacrifice-exposed.e.01` [shared] {move} leaves {victim} on {victimSquare} available, but if the opponent plays {accept}, {sacOutcome}.

**Analytical**
- `sacrifice-exposed.a.01` [shared] {move} exposes {victim} on {victimSquare}; after {accept}, {sacOutcome}.

**Uninterested**
- `sacrifice-exposed.u.01` [shared] Piece on offer.
- `sacrifice-exposed.u.02` [shared] An exposed piece.
- `sacrifice-exposed.u.03` [shared] Interesting.

### `sacrifice-checks` · Sacrifice creates a sequence of checks

**Eligibility:** The accepted line contains multiple verified checks.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `sacrifice-checks.e.01` [shared] {move} offers the {sacPiece}. If {accept}, the checks {checks} are the point: {sacOutcome}.

**Analytical**
- `sacrifice-checks.a.01` [shared] The offer with {move} is justified in the accepted line by {checkSequence}; {sacOutcome}.

**Uninterested**
- `sacrifice-checks.u.01` [shared] A sacrifice.
- `sacrifice-checks.u.02` [shared] Material on offer.
- `sacrifice-checks.u.03` [shared] Interesting offer.


**Uninterested but Interested**
- `sacrifice-checks.ubi.01` [shared] A sacrifice! I do love a bit of drama when it actually has a point.
- `sacrifice-checks.ubi.02` [shared] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `sacrifice-checks.ubi.03` [shared] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.

### `material-loss` · The reply wins material

**Eligibility:** A verified line shows a meaningful net material loss over a shared comparison horizon.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `material-loss.e.01` [shared] {move} allows {reply}, and the exchanges in {playedLine} cost {netMaterialLabel}.
- `material-loss.e.02` [shared] The first capture isn't the end of it. After {playedLine}, {moverColor} is down {netMaterialLabel}.
- `material-loss.e.03` [your] Look past the first capture. {playedLine} costs you {netMaterialLabel}.

**Analytical**
- `material-loss.a.01` [shared] After {move}, {playedLine} leaves {moverColor} down {netMaterialLabel} relative to the baseline.

**Uninterested**
- `material-loss.u.01` [shared] Loses material.
- `material-loss.u.02` [shared] That costs material.
- `material-loss.u.03` [shared] Not a good exchange.


**Uninterested but Interested**
- `material-loss.ubi.01` [your] That's going to cost you material. A rather questionable financial decision.
- `material-loss.ubi.02` [opponent] They can lose material here. I am suddenly optimistic about our prospects.

### `recapture-still-loses` · The recapture fails to recover material

**Eligibility:** A recapture occurs on the same square but the line still loses material.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `recapture-still-loses.e.01` [shared] Taking back isn't enough here. After {move}, {playedLine} still costs {netMaterialLabel}.

**Analytical**
- `recapture-still-loses.a.01` [shared] The recapture {move} does not restore material balance; {playedLine} leaves a net loss of {netMaterialLabel}.

**Uninterested**
- `recapture-still-loses.u.01` [shared] Loses material.
- `recapture-still-loses.u.02` [shared] That costs material.
- `recapture-still-loses.u.03` [shared] Not a good exchange.


**Uninterested but Interested**
- `recapture-still-loses.ubi.01` [your] That's going to cost you material. A rather questionable financial decision.
- `recapture-still-loses.ubi.02` [opponent] They can lose material here. I am suddenly optimistic about our prospects.

### `trade-then-loses` · An equal trade precedes a real loss

**Eligibility:** Queens exchange evenly and a later capture causes the loss.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `trade-then-loses.e.01` [shared] The queen exchange itself is even. The real cost of {move} appears later: {lossMove} takes {lossTarget}.

**Analytical**
- `trade-then-loses.a.01` [shared] After the equal queen trade, {playedLine} leads to {lossMove}, losing {lossTarget}.

**Uninterested**
- `trade-then-loses.u.01` [shared] Loses material.
- `trade-then-loses.u.02` [shared] That costs material.
- `trade-then-loses.u.03` [shared] Not a good exchange.


**Uninterested but Interested**
- `trade-then-loses.ubi.01` [your] That's going to cost you material. A rather questionable financial decision.
- `trade-then-loses.ubi.02` [opponent] They can lose material here. I am suddenly optimistic about our prospects.

### `material-gain` · The line wins material

**Eligibility:** The engine's continuation ends ahead by at least two material points over the measured horizon.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `material-gain.e.01` [shared] {move} can win {netMaterialLabel}. Follow the idea through {playedLine}.
- `material-gain.e.02` [shared] The reward comes after the exchanges: {playedLine} wins {netMaterialLabel}.
- `material-gain.e.03` [shared] {move} starts the tactic. After {playedLine}, {moverColor} comes away with {netMaterialLabel}.

**Analytical**
- `material-gain.a.01` [shared] The continuation {playedLine} after {move} yields a net gain of {netMaterialLabel}.

**Uninterested**
- `material-gain.u.01` [shared] Wins material.
- `material-gain.u.02` [shared] A gain.
- `material-gain.u.03` [shared] {netMaterialLabel} to be won.


**Uninterested but Interested**
- `material-gain.ubi.01` [shared] There's material to be gained here. At last, a transaction with some appeal.
- `material-gain.ubi.02` [shared] Now that's an opportunity I can appreciate. More chess pieces for one side, rather fewer for the other.

### `equivalent-trade` · The pieces trade evenly

**Eligibility:** The capture and recapture balance out, with no meaningful material swing in the checked line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `equivalent-trade.e.01` [shared] {move}, then {reply}. An even exchange.
- `equivalent-trade.e.02` [shared] {move} takes {capturedTarget}; {reply} would take back.
- `equivalent-trade.e.03` [shared; H; quiet-deadpan] {move} and {reply}. A bit of board decluttering.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `equivalent-trade.e.04` [shared] Neither side wins material if the pieces are exchanged with {move} and {reply}.

**Analytical**
- `equivalent-trade.a.01` [shared] The exchange {move}, {reply} produces no net material change in the verified line.

**Uninterested**
- `equivalent-trade.u.01` [shared] Even trade.
- `equivalent-trade.u.02` [shared] Nothing gained.
- `equivalent-trade.u.03` [shared] Fair exchange.


**Uninterested but Interested**
- `equivalent-trade.ubi.01` [shared] A trade. The pieces have agreed to leave together. How civilised.
- `equivalent-trade.ubi.02` [shared] Well, a piece comes off and another goes with it. Back to the game, then.

### `hanging-piece` · A move leaves a piece hanging

**Eligibility:** Verify a legal profitable capture after the move and rule out compensation.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `hanging-piece.e.01` [shared] The {victim} on {victimSquare} is hanging! {captureReply} wins it.
- `hanging-piece.e.02` [your] Watch your {victim} on {victimSquare}. After {move}, they can take it with {captureReply}.
- `hanging-piece.e.03` [opponent] They've left the {victim} on {victimSquare} for you. Look at {captureReply}.
- `hanging-piece.e.04` [shared] {move} leaves the {victim} on {victimSquare} vulnerable to {captureReply}.

**Analytical**
- `hanging-piece.a.01` [shared] After {move}, {captureReply} wins {victim} on {victimSquare} without sufficient compensation.

**Uninterested**
- `hanging-piece.u.01` [shared] Piece in trouble.
- `hanging-piece.u.02` [shared] Watch that piece.
- `hanging-piece.u.03` [shared] {captureReply}.
- `hanging-piece.u.04` [shared] That’s vulnerable.


**Uninterested but Interested**
- `hanging-piece.ubi.01` [your] You've left material available to take. I was under the impression we were trying to keep our pieces.
- `hanging-piece.ubi.02` [opponent] They've left something hanging. Please accept this opportunity before they change their mind.
- `hanging-piece.ubi.03` [shared] {move}. Apparently the protection arrangements were somewhat inadequate.

### `defender-removed` · Remove the defender

**Eligibility:** Identify the defender, target and winning follow-up.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `defender-removed.e.01` [shared] {move} removes {defender} from the picture. That frees {followup} against {target}.

**Analytical**
- `defender-removed.a.01` [shared] {move} eliminates {defender}, the defender of {target}; {followup} wins the target in the checked line.

**Uninterested**
- `defender-removed.u.01` [shared] Defender moved.
- `defender-removed.u.02` [shared] That changes the defence.
- `defender-removed.u.03` [shared] A tactical idea.

### `deflection` · Deflect a defender

**Eligibility:** Verify a forced or strong reply moves a defender away from its job.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `deflection.e.01` [shared] {move} draws {defender} away from {target}. In the line {playedLine}, that defensive job is left undone.

**Analytical**
- `deflection.a.01` [shared] The sequence {playedLine} following {move} deflects {defender} from the defence of {target}.

**Uninterested**
- `deflection.u.01` [shared] Defender moved.
- `deflection.u.02` [shared] That changes the defence.
- `deflection.u.03` [shared] A tactical idea.

### `decoy` · Lure a piece onto a square

**Eligibility:** Verify that the response places the piece on the tactical target square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `decoy.e.01` [shared] {move} invites {reply}, putting {target} on {targetSquare}. That's where {followup} becomes possible.

**Analytical**
- `decoy.a.01` [shared] In the continuation {playedLine}, {move} decoys {target} to {targetSquare}, enabling {followup}.

**Uninterested**
- `decoy.u.01` [shared] A decoy.
- `decoy.u.02` [shared] Draws a piece in.

### `overloaded-defender` · A defender has two incompatible jobs

**Eligibility:** Verify each defensive job and the line where one must be abandoned.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `overloaded-defender.e.01` [shared] {defender} has two jobs, guarding {targetA} and {targetB}. {move} exploits that conflict: {playedLine}.
- `overloaded-defender.e.02` [shared] {defender} is trying to protect both {targetA} and {targetB}. {move} gives it a problem: {playedLine}.

**Analytical**
- `overloaded-defender.a.01` [shared] {move} exploits an overload of {defender}; the line {playedLine} demonstrates incompatible defensive obligations.

**Uninterested**
- `overloaded-defender.u.01` [shared] Overloaded.
- `overloaded-defender.u.02` [shared] Too many jobs.

### `interference` · Interfere with a line of defence

**Eligibility:** Verify that the move blocks a defender from reaching the target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `interference.e.01` [shared] {move} puts the {movingPiece} on {dest}, cutting {defender} off from {target}.

**Analytical**
- `interference.a.01` [shared] {move} interferes with the defensive ray from {defender} to {target} via {dest}.

**Uninterested**
- `interference.u.01` [shared] Cuts off the defence.
- `interference.u.02` [shared] Interference.

### `zwischenzug` · An in-between move

**Eligibility:** Verify an inserted forcing move improves the line before an expected recapture.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `zwischenzug.e.01` [shared] There's time for {move} before taking back. Look at what happens after {playedLine}.
- `zwischenzug.e.02` [shared] Don't rush the recapture. {move} comes first: {playedReason}.

**Analytical**
- `zwischenzug.a.01` [shared] {move} is an intermediate move before the expected recapture {expectedRecapture}; {playedLine} improves the result.

**Uninterested**
- `zwischenzug.u.01` [shared] Move order matters.
- `zwischenzug.u.02` [shared] That first, then.
- `zwischenzug.u.03` [shared] Timing.

### `trapped-piece` · A trapped piece

**Eligibility:** Check all relevant retreats and whether material is lost in the verified line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `trapped-piece.e.01` [shared] {move} leaves {target} short of safe retreats. {playedLine} shows how the piece is won.

**Analytical**
- `trapped-piece.a.01` [shared] After {move}, checked retreats of {target} fail; {playedLine} demonstrates the material gain.

**Uninterested**
- `trapped-piece.u.01` [shared] That piece is in trouble.
- `trapped-piece.u.02` [shared] Not much room for it.

### `double-check` · Double check

**Eligibility:** Verify two distinct checkers after a legal move; all legal evasions must be king moves (or there are none if checkmate).
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `double-check.e.01` [shared] {move} gives check with both {checkerA} and {checkerB}. The king itself has to move.

**Analytical**
- `double-check.a.01` [shared] After {move}, {checkerA} and {checkerB} give simultaneous check; only a king move can evade it.

**Uninterested**
- `double-check.u.01` [shared] Double check.
- `double-check.u.02` [shared] Two checks at once.


**Uninterested but Interested**
- `double-check.ubi.01` [shared] Double check! One check evidently wasn't dramatic enough.
- `double-check.ubi.02` [shared] Two pieces checking at once. A very enthusiastic way to interrupt the other side.

### `clearance` · Clear a square for a piece

**Eligibility:** Verify the destination is freed and occupied by a later tactical move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `clearance.e.01` [shared] {move} frees {from} for {followup}. The point is the square left behind, not just the destination.

**Analytical**
- `clearance.a.01` [shared] {move} vacates {from}; the continuation {playedLine} uses that square for {followup}.

**Uninterested**
- `clearance.u.01` [shared] Clears the square.
- `clearance.u.02` [shared] Makes room.

### `x-ray` · Pressure through a piece

**Eligibility:** Verify an actual shared line and its resulting tactical consequence.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `x-ray.e.01` [shared] {move} lines up {sliderPiece} with {target} through {blocker}. See how {playedLine} makes that pressure useful.

**Analytical**
- `x-ray.a.01` [shared] {move} establishes x-ray pressure along {ray}; {playedLine} demonstrates its consequence.

**Uninterested**
- `x-ray.u.01` [shared] X-ray pressure.
- `x-ray.u.02` [shared] Pressure through the piece.

### `pawn-breakthrough` · Pawn breakthrough

**Eligibility:** Prove that the pawn move or sacrifice produces an unstoppable passer.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-breakthrough.e.01` [shared] {move} opens the way for the pawn on {pawnSquare}. After {playedLine}, no opposing piece can stop its verified promotion.

**Analytical**
- `pawn-breakthrough.a.01` [shared] The breakthrough {move} creates an unstoppable passed pawn on {pawnSquare}, as established by the checked promotion lines.

**Uninterested**
- `pawn-breakthrough.u.01` [shared] Pawn breakthrough.
- `pawn-breakthrough.u.02` [shared] The passer gets through.

## 5. Strategy and special moves

### `castling` · Castling connects king safety and rook activity

**Eligibility:** The move is legal castling. A claim of greater safety needs board evidence.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `castling.e.01` [shared] {move}. King to {kingDest}, rook to {rookDest}.
- `castling.e.02` [shared; H; quiet-deadpan] A two-for-one relocation. King to {kingDest}, rook to {rookDest}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `castling.e.03` [shared; H; quiet-deadpan] {move}. The rook and king have agreed to rearrange the furniture.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `castling.e.04` [shared; H; quiet-deadpan] {move}. Moving house, but just for the king and rook.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism.
- `castling.e.05` [shared] {move} gets the king to {kingDest} and the rook to {rookDest}.
- `castling.e.06` [shared; H; quiet-deadpan] {move}. The king and rook complete their joint house move.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `castling.a.01` [shared] {move} relocates the king to {kingDest} and the rook to {rookDest}.

**Uninterested**
- `castling.u.01` [shared] Castles.
- `castling.u.02` [shared] King and rook move.
- `castling.u.03` [shared] Castling.
- `castling.u.04` [shared] Housekeeping.


**Uninterested but Interested**
- `castling.ubi.01` [shared] Castling. The king and rook have decided to rearrange the furniture.
- `castling.ubi.02` [shared] Two pieces moved in one turn. Luxury.
- `castling.ubi.03` [shared] The king has changed addresses and the rook has come along for the occasion.

### `development` · Develop a minor piece and control the centre

**Eligibility:** A knight or bishop leaves its home rank and gains verified central control.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `development.e.01` [shared] {move} brings the {movingPiece} into the game. It now controls {squares}.
- `development.e.02` [shared] Good development. The {movingPiece} gets to {dest} and gains {squares}.
- `development.e.03` [shared; H; quiet-deadpan] The {movingPiece} has finally left its original address. {move} adds control of {squares}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. The piece leaves its original starting square/home rank as specifically claimed.
- `development.e.04` [shared] {move}. The {movingPiece} joins in.
- `development.e.05` [shared; H; quiet-deadpan] The {movingPiece} has joined the proceedings with {move}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. The piece leaves its original starting square/home rank as specifically claimed.
- `development.e.06` [shared; H; quiet-deadpan] {move}. The {movingPiece} has decided to participate.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `development.e.07` [shared] From {dest}, the {movingPiece} has a say over {squares}.

**Analytical**
- `development.a.01` [shared] {move} develops the {movingPiece} to {dest}, gaining control of {squares}.

**Uninterested**
- `development.u.01` [shared] Development.
- `development.u.02` [shared] Piece comes out.
- `development.u.03` [shared] A more useful square.


**Uninterested but Interested**
- `development.ubi.01` [shared] The {movingPiece} has finally decided to participate. Lovely to have it with us.
- `development.ubi.02` [shared] A piece enters proceedings. I do hope it enjoys its time out there.
- `development.ubi.03` [shared] {move}. The opening continues to open. Fantastic.

### `pawn-centre` · Claim the centre with a pawn

**Eligibility:** A central pawn advances from home and occupies or attacks central squares.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `pawn-centre.e.01` [shared] {move} claims {dest} and controls {squares}.
- `pawn-centre.e.02` [shared] A good bit of central control with {move}: {squares}.
- `pawn-centre.e.03` [shared; H; quiet-deadpan] The pawn has claimed a little real estate. {dest}, specifically.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `pawn-centre.a.01` [shared] The pawn advance {move} establishes central influence over {squares}.

**Uninterested**
- `pawn-centre.u.01` [shared] Pawn forward.
- `pawn-centre.u.02` [shared] {move}.
- `pawn-centre.u.03` [shared] There goes a pawn.
- `pawn-centre.u.04` [shared] Pawn to {dest}.


**Uninterested but Interested**
- `pawn-centre.ubi.01` [shared] The pawn has made a small but irreversible life decision. Good for it.
- `pawn-centre.ubi.02` [shared] Pawn forward. It has now committed to this particular direction of travel.
- `pawn-centre.ubi.03` [shared] {move}. An exciting development for one individual pawn, if not for the wider audience.

### `open-file` · Rook enters an open file

**Eligibility:** The rook changes files and the new file has no pawns.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `open-file.e.01` [shared] Rook to the open {file}-file. {rookTargetIdea}.
- `open-file.e.02` [shared; H; quiet-deadpan] The rook has found an open road: the {file}-file. {rookTargetIdea}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `open-file.a.01` [shared] The rook occupies the pawn-free {file}-file after {move}; {rookTargetIdea}.

**Uninterested**
- `open-file.u.01` [shared] Rook move.
- `open-file.u.02` [shared] Rook gets active.
- `open-file.u.03` [shared] Rook to {dest}.


**Uninterested but Interested**
- `open-file.ubi.01` [shared] The rook arrangements are becoming more interesting. I will leave the advanced property discussion to someone else.
- `open-file.ubi.02` [shared] {move}. The rooks seem to be taking their work rather seriously today.

### `passed-pawn` · Advance a passed pawn

**Eligibility:** Confirm no enemy pawn in front on the same or adjacent files.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `passed-pawn.e.01` [shared] {move} advances the passer to {dest}. No enemy pawn ahead on its own or neighbouring files can stop it directly.

**Analytical**
- `passed-pawn.a.01` [shared] The passed pawn advances to {dest} with {move}; there are no opposing pawn stoppers ahead on the same or adjacent files.

**Uninterested**
- `passed-pawn.u.01` [shared] Passed pawn.
- `passed-pawn.u.02` [shared] The passer matters.
- `passed-pawn.u.03` [shared] That pawn’s going somewhere.

### `retreat` · Move a piece out of attack

**Eligibility:** The moving piece was attacked on its original square and is outside direct attack on the new one.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `retreat.e.01` [shared] {move} gets the {movingPiece} out of trouble on {from}.
- `retreat.e.02` [shared; H; quiet-deadpan] A tactical change of address for the {movingPiece}: {from} to {dest}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `retreat.e.03` [shared] Sometimes backwards is the right direction. {move} gets the {movingPiece} away from the attack.

**Analytical**
- `retreat.a.01` [shared] {move} withdraws the attacked {movingPiece} from {from} to an unattacked square, {dest}.

**Uninterested**
- `retreat.u.01` [shared] Back it goes.
- `retreat.u.02` [shared] Retreat.
- `retreat.u.03` [shared] Moves away.

### `promotion` · Promotion

**Eligibility:** The pawn reaches the back rank and the actual promotion piece is known.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `promotion.e.01` [shared] {move}! The pawn on {from} becomes a {promotionPiece} on {dest}. {playedReason}.

**Analytical**
- `promotion.a.01` [shared] {move} promotes to a {promotionPiece} on {dest}; {playedReason}.

**Uninterested**
- `promotion.u.01` [shared] Promotes.
- `promotion.u.02` [shared] New {promotionPiece}.
- `promotion.u.03` [shared] Pawn’s made it.


**Uninterested but Interested**
- `promotion.ubi.01` [shared] Promotion! A pawn has received a rather significant career upgrade.
- `promotion.ubi.02` [shared] From pawn to {promotionPiece}. An impressive career trajectory, frankly.
- `promotion.ubi.03` [shared] A promotion on the board. Finally, some good news for the pawn industry.

### `underpromotion` · Underpromotion is important

**Eligibility:** Verify why a queen fails or why another piece improves the line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `underpromotion.e.01` [shared] A {promotionPiece}, not a queen. With {move}, {playedReason}; queening fails because {queenPromotionFailure}.

**Analytical**
- `underpromotion.a.01` [shared] {move} is a justified underpromotion to {promotionPiece}; queen promotion fails because {queenPromotionFailure}.

**Uninterested**
- `underpromotion.u.01` [shared] Not a queen.
- `underpromotion.u.02` [shared] Underpromotion.
- `underpromotion.u.03` [shared] A {promotionPiece} instead.


**Uninterested but Interested**
- `underpromotion.ubi.01` [shared] A promotion to a {promotionPiece}! Not the standard career path, but I'm interested.
- `underpromotion.ubi.02` [shared] Well, a queen wasn't the piece chosen. I admire the commitment to a different option.

### `en-passant` · En passant capture

**Eligibility:** Confirm the move flag and use the captured pawn's original square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `en-passant.e.01` [shared] {move} is en passant: the pawn lands on {dest}, but captures the pawn on {captureSquare}.

**Analytical**
- `en-passant.a.01` [shared] {move} legally captures en passant, removing the pawn on {captureSquare} and occupying {dest}.

**Uninterested**
- `en-passant.u.01` [shared] En passant.
- `en-passant.u.02` [shared] Special pawn capture.


**Uninterested but Interested**
- `en-passant.ubi.01` [shared] En passant! My favourite occasion for somebody to ask whether that was actually allowed.
- `en-passant.ubi.02` [shared] A pawn disappears from a square the other pawn didn't land on. Legal, delightfully peculiar.

### `king-safety` · An actual threat is neutralised

**Eligibility:** Compare the threatened checks or entry squares before and after the move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `king-safety.e.01` [shared] {move} takes care of {oldThreat}. The point is {playedReason}, rather than just moving the king around.

**Analytical**
- `king-safety.a.01` [shared] {move} neutralises {oldThreat} by {playedMethod}.

**Uninterested**
- `king-safety.u.01` [shared] King safety.
- `king-safety.u.02` [shared] Defensive move.

### `rook-seventh` · Rook invades the seventh rank

**Eligibility:** Verify relative rank and a concrete threat or restriction.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `rook-seventh.e.01` [shared; H] {move} gets the rook onto its seventh rank, where it attacks {target}. That's a much more useful postcode.

**Analytical**
- `rook-seventh.a.01` [shared] {move} invades the seventh rank and creates {rookThreat}.

**Uninterested**
- `rook-seventh.u.01` [shared] Rook move.
- `rook-seventh.u.02` [shared] Rook gets active.
- `rook-seventh.u.03` [shared] Rook to {dest}.


**Uninterested but Interested**
- `rook-seventh.ubi.01` [shared] The rook arrangements are becoming more interesting. I will leave the advanced property discussion to someone else.
- `rook-seventh.ubi.02` [shared] {move}. The rooks seem to be taking their work rather seriously today.

### `rook-behind-pawn` · Rook supports or restrains a passed pawn from behind

**Eligibility:** Verify colour, file, relative rank and clear line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `rook-behind-pawn.e.01` [shared] {move} places the rook behind the passer on {pawnSquare}. {rookPawnRole}.

**Analytical**
- `rook-behind-pawn.a.01` [shared] After {move}, the rook on {dest} acts against or supports the passed pawn on {pawnSquare}: {rookPawnRole}.

**Uninterested**
- `rook-behind-pawn.u.01` [shared] Rook move.
- `rook-behind-pawn.u.02` [shared] Rook gets active.
- `rook-behind-pawn.u.03` [shared] Rook to {dest}.

### `outpost` · Stable outpost

**Eligibility:** Verify a protected square without a realistic enemy pawn challenge.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `outpost.e.01` [shared] {move} plants the {movingPiece} on {dest}, protected by {defender}; enemy pawns have no viable way to chase it off.

**Analytical**
- `outpost.a.01` [shared] {move} occupies the supported outpost {dest}, with no realistic enemy pawn challenge.

**Uninterested**
- `outpost.u.01` [shared] Outpost.
- `outpost.u.02` [shared] A useful square.

### `pawn-structure` · Change the pawn structure

**Eligibility:** Verify the exact change and a concrete benefit or cost.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-structure.e.01` [shared] {move} changes the pawn structure around {square}: {structureChange}. The point is {structureEffect}.

**Analytical**
- `pawn-structure.a.01` [shared] The structural change after {move} is {structureChange}; {structureEffect}.

**Uninterested**
- `pawn-structure.u.01` [shared] Pawn structure.
- `pawn-structure.u.02` [shared] Something to watch.

### `pawn-break` · Open or threaten a new line with a pawn

**Eligibility:** Verify which line actually opens after the credible response.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-break.e.01` [shared] {move} challenges the pawn chain at {dest}. After {reply}, {openedFeature} opens for {lineBeneficiary}.

**Analytical**
- `pawn-break.a.01` [shared] The break {move} changes the structure; the checked reply {reply} opens {openedFeature} for {lineBeneficiary}.

**Uninterested**
- `pawn-break.u.01` [shared] Pawn break.
- `pawn-break.u.02` [shared] Challenges the pawn chain.

### `prophylaxis` · Prevent an opponent's specific idea

**Eligibility:** Verify the threatened line before the move and its refutation afterwards.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `prophylaxis.e.01` [shared] A quiet move with a purpose. {move} stops {oldThreat}: {playedReason}.
- `prophylaxis.e.02` [shared] {move} takes care of {oldThreat} before it happens.

**Analytical**
- `prophylaxis.a.01` [shared] {move} prevents the previously available threat {oldThreat} by {playedMethod}.

**Uninterested**
- `prophylaxis.u.01` [shared] Prevents a threat.
- `prophylaxis.u.02` [shared] Quiet defence.

### `improve-worst-piece` · Improve a passive piece

**Eligibility:** Confirm measurable improvement in mobility or a named useful square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `improve-worst-piece.e.01` [shared] {move} gives the {movingPiece} something better to do. From {dest}, it can {playedBenefit}.

**Analytical**
- `improve-worst-piece.a.01` [shared] The relocation {move} improves the {movingPiece}'s activity: {mobilityChange}.

**Uninterested**
- `improve-worst-piece.u.01` [shared] Development.
- `improve-worst-piece.u.02` [shared] Piece comes out.
- `improve-worst-piece.u.03` [shared] A more useful square.

### `simplify` · Trade into a favourable ending

**Eligibility:** Compare the material and resulting position, rather than treating all trades as good.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `simplify.e.01` [shared] {move} heads toward {endingType}. The exchange {tradeLine} makes sense because {playedReason}.

**Analytical**
- `simplify.a.01` [shared] The exchange initiated by {move} leads to {endingType}; {endingAssessment}.

**Uninterested**
- `simplify.u.01` [shared] Simplifies.
- `simplify.u.02` [shared] Trading down.
- `simplify.u.03` [shared] Less to deal with.

## 6. Endgame and game summary

### `opposition` · King opposition

**Eligibility:** Verify the pawn-ending geometry and which side has the move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `opposition.e.01` [shared] {move} brings the kings into opposition: {kingPositions}. {oppositionEffect}.

**Analytical**
- `opposition.a.01` [shared] After {move}, {kingPositions}; the side to move is {otherColor}, and {oppositionEffect}.

**Uninterested**
- `opposition.u.01` [shared] Opposition.
- `opposition.u.02` [shared] King opposition.

### `king-activity` · Join the endgame with the king

**Eligibility:** Verify the king can enter without walking into an actual tactic.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `king-activity.e.01` [shared] King to {dest}, where it can {playedBenefit}.
- `king-activity.e.02` [shared] The king gets involved with {move}. It can now {playedBenefit}.
- `king-activity.e.03` [shared; H; quiet-deadpan] The king is no longer just a spectator. From {dest}, it can {playedBenefit}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `king-activity.a.01` [shared] {move} safely activates the king on {dest}; {playedReason}.

**Uninterested**
- `king-activity.u.01` [shared] King moves.
- `king-activity.u.02` [shared] King to {dest}.
- `king-activity.u.03` [shared] A little walk.
- `king-activity.u.04` [shared] Over there, then.

### `pawn-race` · Promotion race

**Eligibility:** Calculate legal ply order and checks. Verify who queens first and what it changes.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-race.e.01` [shared] Count the moves before pushing. {move} leads to {raceResult} in the line {playedLine}.

**Analytical**
- `pawn-race.a.01` [shared] The pawn race after {move} is determined by {raceResult}; the checked sequence is {playedLine}.

**Uninterested**
- `pawn-race.u.01` [shared] Pawn race.
- `pawn-race.u.02` [shared] Who gets there first?

### `blockade` · Blockade a passed pawn

**Eligibility:** Verify that a specific piece establishes a sustainable block on the advance square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `blockade.e.01` [shared] {move} parks the {movingPiece} on {dest}, blocking the passed pawn on {pawnSquare}.

**Analytical**
- `blockade.a.01` [shared] {move} establishes a sustainable blockade of the passer on {pawnSquare} using the {movingPiece} on {dest}.

**Uninterested**
- `blockade.u.01` [shared] Blocks the pawn.
- `blockade.u.02` [shared] That stops the passer.

### `fortress` · Hold a fortress

**Eligibility:** Use a proved defensive setup or a reliable tablebase result.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `fortress.e.01` [shared] {move} maintains the defensive setup around {square}. {fortressReason}.

**Analytical**
- `fortress.a.01` [shared] {move} preserves the verified fortress: {fortressReason}.

**Uninterested**
- `fortress.u.01` [shared] Fortress.
- `fortress.u.02` [shared] Holds the setup.

### `zugzwang` · Zugzwang

**Eligibility:** Verify that the obligation to move worsens the side's outcome.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `zugzwang.e.01` [shared; H] {move} leaves {otherColor} with the unpleasant privilege of having to move. {zugzwangReason}.

**Analytical**
- `zugzwang.a.01` [shared] After {move}, every legal move for {otherColor} worsens the verified outcome; {zugzwangReason}.

**Uninterested**
- `zugzwang.u.01` [shared] Zugzwang.
- `zugzwang.u.02` [shared] Has to move.

### `tablebase` · Exact endgame result

**Eligibility:** Use a legal tablebase result for the position, with applicable draw rules.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `tablebase.e.01` [shared] {move} gives a tablebase result of {tbResult}. {tbDetail}. No guesswork needed here.

**Analytical**
- `tablebase.a.01` [shared] The tablebase verifies {tbResult} after {move} under {tbRule}; {tbDetail}.

**Uninterested**
- `tablebase.u.01` [shared] {tbResult}.
- `tablebase.u.02` [shared] That’s the result.

### `summary-turning-point` · Review highlight with the largest competitive swing

**Eligibility:** Verified largest competitive swing from an undecided position; selected move is the swing event. Attribute mover correctly.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `summary-turning-point.e.01` [shared] The biggest competitive swing came at {numberedMove}: {playedReason}. This is the position worth revisiting.

**Analytical**
- `summary-turning-point.a.99` [shared] {move} {boardAction}.

**Uninterested**
- `summary-turning-point.u.01` [shared] That was the turning point.
- `summary-turning-point.u.02` [shared] Worth revisiting {numberedMove}.

### `summary-conversion` · Winning advantage converted

**Eligibility:** Verify the lead stayed winning through the final stretch. Only state final result and winner if the game is complete and the winner is known.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `summary-conversion.e.01` [shared] From {turningMove} onward, {winnerColor} kept a winning edge. {move} closed out that stretch with {playedGoal}.

**Analytical**
- `summary-conversion.a.01` [shared] {winnerColor} retained the winning outcome band from {turningMove} through {numberedMove}; final result {result}.

**Uninterested**
- `summary-conversion.u.01` [shared] The advantage was converted.
- `summary-conversion.u.02` [shared] Won from there.

### `summary-comeback` · A losing position recovered

**Eligibility:** Verify which side was losing and the specific move that reversed the result. Require actual completed win for named winner.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `summary-comeback.e.01` [shared] {winnerColor} was losing before {turningMove}. The change came with {turningMove}: {turningReason}.

**Analytical**
- `summary-comeback.a.01` [shared] The comeback began at {turningMove}, when {turningReason}; the final result was {result}.

**Uninterested**
- `summary-comeback.u.01` [shared] Quite a comeback.
- `summary-comeback.u.02` [shared] Things turned around.

### `summary-repeated-theme` · Several important moments share a detected motif

**Eligibility:** Link exact move numbers and the same verified motif.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `summary-repeated-theme.e.01` [shared] Compare {move1} and {move2}: both involve {motif}, specifically {recurringReason}. That's a useful pattern to work on.

**Analytical**
- `summary-repeated-theme.a.01` [shared] The verified recurring feature at {move1} and {move2} is {motif}: {recurringReason}.

**Uninterested**
- `summary-repeated-theme.u.01` [shared] Same theme again.
- `summary-repeated-theme.u.02` [shared] A recurring issue.

## 7. Combined explanations

### `brilliant-perpetual` · Brilliant sacrifice secures perpetual check

**Eligibility:** Displayed Brilliant grade, sound material offer with a verified repeatable checking route after acceptance and a supported draw against best defence. Require all credible alternatives to acceptance to be no worse than the appropriate baseline for the sacrificer. Do not say that accepting is forced unless proved; do not claim a rescue from a losing position unless a distinct prior history position was losing. Do not use if the move throws away a verified win. The checking side must be the mover. An engine score near zero and a few checks alone do not prove perpetual.

**Enthusiastic**
- `brilliant-perpetual.e.01` [shared] {move} offers the {sacPiece}, but accepting with {accept} runs into {cycleLine}. The material offer buys a draw, not just a few checks.
- `brilliant-perpetual.e.02` [your] You can offer the {sacPiece} because {accept} allows the drawing checks {cycleLine}. That's the resource, not the sacrifice on its own.

**Analytical**
- `brilliant-perpetual.a.01` [shared] The sacrifice {move} is sound: {accept} permits a repeatable drawing check sequence {cycleLine}, with other credible replies also checked.

**Uninterested**
- `brilliant-perpetual.u.01` [shared] Nice.
- `brilliant-perpetual.u.02` [shared] Fancy.
- `brilliant-perpetual.u.03` [shared] Quite a move.
- `brilliant-perpetual.u.04` [shared] Not bad at all.
- `brilliant-perpetual.u.05` [shared] Well found.
- `brilliant-perpetual.u.06` [shared] {move}. Interesting.

### `brilliant-counterplay` · Counterattack

**Eligibility:** Confirm the exposed piece was previously defensible and the counterattack compensates.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** sacrifice, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `brilliant-counterplay.e.01` [shared] The {sacPiece} can go after {move}, but if the opponent plays {accept}, {sacOutcome}. That's real counterplay.

**Analytical**
- `brilliant-counterplay.a.01` [shared] {move} offers the {sacPiece} in exchange for verified counterplay; after {accept}, {sacOutcome}.

**Uninterested**
- `brilliant-counterplay.u.01` [shared] Nice.
- `brilliant-counterplay.u.02` [shared] Fancy.
- `brilliant-counterplay.u.03` [shared] Quite a move.
- `brilliant-counterplay.u.04` [shared] Not bad at all.
- `brilliant-counterplay.u.05` [shared] Well found.
- `brilliant-counterplay.u.06` [shared] {move}. Interesting.

### `brilliant-exchange-position` · Exchange sacrifice

**Eligibility:** Verify durable positional compensation and the most natural acceptance.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** sacrifice, position. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `brilliant-exchange-position.e.01` [shared] {move} gives up the exchange for {sacBenefit}. After {accept}, {sacOutcome}; the material count isn't the whole position.

**Analytical**
- `brilliant-exchange-position.a.01` [shared] The exchange sacrifice {move} has durable compensation: after {accept}, {sacOutcome}.

**Uninterested**
- `brilliant-exchange-position.u.01` [shared] Nice.
- `brilliant-exchange-position.u.02` [shared] Fancy.
- `brilliant-exchange-position.u.03` [shared] Quite a move.
- `brilliant-exchange-position.u.04` [shared] Not bad at all.
- `brilliant-exchange-position.u.05` [shared] Well found.
- `brilliant-exchange-position.u.06` [shared] {move}. Interesting.

### `great-only-draw` · Only drawing move

**Eligibility:** Displayed Great; played move is sole drawing choice among at least two legal moves. Exhaustive uniqueProof or exact tactical/tablebase proof excludes all other legal moves. Each other legal move loses.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** all-roots, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Needs stronger verification.

**Enthusiastic**
- `great-only-draw.e.01` [shared] That's the one! Only {move} holds the draw. {playedReason}.
- `great-only-draw.e.02` [shared] {move} is the only move that holds the draw. {badAlternative} would allow {badOutcome}.
- `great-only-draw.e.03` [your] You found it! Only {move} holds the draw. {playedReason}.
- `great-only-draw.e.04` [opponent] Credit to them: only {move} holds the draw. {playedReason}.

**Analytical**
- `great-only-draw.a.01` [shared] Only {move} preserves a draw; {playedReason}. The alternative {badAlternative} fails to {refutation}.
- `great-only-draw.a.02` [shared] Only {move} draws; {playedReason}.

**Uninterested**
- `great-only-draw.u.01` [shared] Only move that draws.
- `great-only-draw.u.02` [shared] {move}. Good save.
- `great-only-draw.u.03` [shared] Only way to hold.


**Uninterested but Interested**
- `great-only-draw.ubi.01` [shared] Only one good answer, and {move} was it. That's a rather impressive way to avoid a very annoying conversation.
- `great-only-draw.ubi.02` [your] You found the one move that does the job! I would have spent considerably longer looking at the ceiling.
- `great-only-draw.ubi.03` [opponent] They found the one move they needed. How unnecessarily competent of them.

### `great-defence` · Difficult defence

**Eligibility:** Verify the threat and the line defeating it.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** line, threat. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `great-defence.e.01` [shared] Lovely defence! {move} stops {oldThreat} by {playedMethod}.
- `great-defence.e.02` [your] You spotted the danger. {move} takes care of {oldThreat}: {playedReason}.
- `great-defence.e.03` [opponent] They found a way to stop {oldThreat} with {move}. {playedReason}.

**Analytical**
- `great-defence.a.01` [shared] {move} neutralises {oldThreat} by {playedMethod}; {playedLine} demonstrates the defence.

**Uninterested**
- `great-defence.u.01` [shared] Good find.
- `great-defence.u.02` [shared] Nice one.
- `great-defence.u.03` [shared] That was important.
- `great-defence.u.04` [shared] Well spotted.
- `great-defence.u.05` [shared] {move}. Good.

### `great-exploit` · Punishing an error

**Eligibility:** Displayed Great; preceding opponent move created an opportunity and selected move exploits it. Verified history and line.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** history, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Needs game-history evidence.

**Enthusiastic**
- `great-exploit.e.01` [shared] After {previousMove}, {target} was vulnerable. {move} makes the most of it: {playedReason}.
- `great-exploit.e.02` [your] You spotted the chance! {playedReason}.
- `great-exploit.e.03` [opponent] They took advantage of {previousMove} with {move}. {playedReason}.

**Analytical**
- `great-exploit.a.01` [shared] {previousMove} created the opportunity {opportunity}; {move} exploits it by {playedMethod}.

**Uninterested**
- `great-exploit.u.01` [shared] Good find.
- `great-exploit.u.02` [shared] Nice one.
- `great-exploit.u.03` [shared] That was important.
- `great-exploit.u.04` [shared] Well spotted.
- `great-exploit.u.05` [shared] {move}. Good.

### `great-mate-sequence` · Mating sequence

**Eligibility:** Verify the shortest attack and that the move preserves it.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** mate, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `great-mate-sequence.e.01` [shared] {move} is the accurate continuation. {nextMateIdea}; the forced mate stays on schedule.

**Analytical**
- `great-mate-sequence.a.01` [shared] {move} preserves the shortest verified mating sequence; {nextMateIdea}.

**Uninterested**
- `great-mate-sequence.u.01` [shared] Still mate.
- `great-mate-sequence.u.02` [shared] Getting there.
- `great-mate-sequence.u.03` [shared] On we go.
- `great-mate-sequence.u.04` [shared] One step closer.
- `great-mate-sequence.u.05` [shared] Not long now.

### `miss-perpetual` · Perpetual checks

**Eligibility:** Verify the checking route and an independently supported draw outcome.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** checks, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `miss-perpetual.e.01` [shared] The draw was available with {best}. The checking cycle {cycleLine} is what {move} misses.

**Analytical**
- `miss-perpetual.a.01` [shared] {best} establishes a drawing perpetual through {cycleLine}; {move} fails to retain that resource.

**Uninterested**
- `miss-perpetual.u.01` [shared] Missed it.
- `miss-perpetual.u.02` [shared] There was a chance.
- `miss-perpetual.u.03` [shared] Should’ve played {best}.
- `miss-perpetual.u.04` [shared] Opportunity gone.
- `miss-perpetual.u.05` [shared] Ah well.

### `miss-tactical` · Winning tactic

**Eligibility:** The alternative must show a material gain on a comparable line.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** line, material. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `miss-tactical.e.01` [shared] There was material to win with {best}: {bestLine}. {move} doesn't get the same result.

**Analytical**
- `miss-tactical.a.01` [shared] The alternative {best} yields {bestNetGain} in {bestLine}; {move} misses this tactical gain.

**Uninterested**
- `miss-tactical.u.01` [shared] Missed it.
- `miss-tactical.u.02` [shared] There was a chance.
- `miss-tactical.u.03` [shared] Should’ve played {best}.
- `miss-tactical.u.04` [shared] Opportunity gone.
- `miss-tactical.u.05` [shared] Ah well.


**Uninterested but Interested**
- `miss-tactical.ubi.01` [your] You had a chance there! I was all ready to celebrate, and now I have to put the confetti away.
- `miss-tactical.ubi.02` [your] Well, there goes that opportunity. It was nice knowing it.
- `miss-tactical.ubi.03` [your] I was rather hoping we'd take advantage of that. Apparently not.
- `miss-tactical.ubi.04` [opponent] They missed it! Excellent. I will not be sending them a reminder.
- `miss-tactical.ubi.05` [opponent] Your opponent had something there and left it sitting on the shelf. Fine by me.

### `miss-drawing` · Draw resource

**Eligibility:** Verify a meaningful outcome drop and the defensive alternative.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** line, draw. **Voice:** Dry humour or concern; no personal insults. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `miss-drawing.e.01` [shared] {best} was the way to hold: {bestReason}. After {move}, {reply} can give the other side a winning edge.

**Analytical**
- `miss-drawing.a.01` [shared] {best} preserves a draw by {bestMethod}; {move} allows {reply} and a losing evaluation.

**Uninterested**
- `miss-drawing.u.01` [shared] Missed it.
- `miss-drawing.u.02` [shared] There was a chance.
- `miss-drawing.u.03` [shared] Should’ve played {best}.
- `miss-drawing.u.04` [shared] Opportunity gone.
- `miss-drawing.u.05` [shared] Ah well.

### `miss-endgame` · Endgame transition

**Eligibility:** Compare the actual ending with the ending after the alternative.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** line, position. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `miss-endgame.e.01` [shared] {best} would lead to {bestEndingType}, where {bestReason}. {move} instead leads to {endingType}.

**Analytical**
- `miss-endgame.a.01` [shared] The comparison is {endingType} after {move} versus {bestEndingType} after {best}; {endingContrast}.

**Uninterested**
- `miss-endgame.u.01` [shared] Missed it.
- `miss-endgame.u.02` [shared] There was a chance.
- `miss-endgame.u.03` [shared] Should’ve played {best}.
- `miss-endgame.u.04` [shared] Opportunity gone.
- `miss-endgame.u.05` [shared] Ah well.


**Uninterested but Interested**
- `miss-endgame.ubi.01` [your] You had a chance there! I was all ready to celebrate, and now I have to put the confetti away.
- `miss-endgame.ubi.02` [your] Well, there goes that opportunity. It was nice knowing it.
- `miss-endgame.ubi.03` [your] I was rather hoping we'd take advantage of that. Apparently not.
- `miss-endgame.ubi.04` [opponent] They missed it! Excellent. I will not be sending them a reminder.
- `miss-endgame.ubi.05` [opponent] Your opponent had something there and left it sitting on the shelf. Fine by me.

### `blunder-royal-fork` · Royal fork

**Eligibility:** The opponent must be able to fork king and queen legally.
**Inherited detector hint (not implementation proof):** Blunder. **Evidence:** motif, material. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `blunder-royal-fork.e.01` [shared] {move} puts a friendly piece into fork territory. {reply} checks the king and attacks the queen on {queenSquare}.

**Analytical**
- `blunder-royal-fork.a.01` [shared] After {move}, {reply} creates a legal royal fork against the king and queen on {queenSquare}.

**Uninterested**
- `blunder-royal-fork.u.01` [shared] Ouch.
- `blunder-royal-fork.u.02` [shared] Oh dear.
- `blunder-royal-fork.u.03` [shared] That’s costly.
- `blunder-royal-fork.u.04` [shared] Not good.
- `blunder-royal-fork.u.05` [shared] That was a big one.

### `blunder-overload` · Overloaded defender

**Eligibility:** Verify both defensive jobs and the failing reply.
**Inherited detector hint (not implementation proof):** Blunder. **Evidence:** motif, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `blunder-overload.e.01` [shared] {move} leaves {defender} guarding both {targetA} and {targetB}. {reply} exploits the fact it can't do both jobs.

**Analytical**
- `blunder-overload.a.01` [shared] After {move}, {reply} overloads {defender}; {playedLine} demonstrates which target is lost.

**Uninterested**
- `blunder-overload.u.01` [shared] Ouch.
- `blunder-overload.u.02` [shared] Oh dear.
- `blunder-overload.u.03` [shared] That’s costly.
- `blunder-overload.u.04` [shared] Not good.
- `blunder-overload.u.05` [shared] That was a big one.

### `blunder-king-shield` · King safety

**Eligibility:** Link the weakened pawn shield to a concrete attack.
**Inherited detector hint (not implementation proof):** Blunder. **Evidence:** threat, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `blunder-king-shield.e.01` [shared] {move} opens {ray} toward the king on {kingSquare}. {reply} is the answer.

**Analytical**
- `blunder-king-shield.a.01` [shared] The shield change after {move} exposes {ray}; {reply} exploits it, with this consequence: {replyOutcome}.

**Uninterested**
- `blunder-king-shield.u.01` [shared] Ouch.
- `blunder-king-shield.u.02` [shared] Oh dear.
- `blunder-king-shield.u.03` [shared] That’s costly.
- `blunder-king-shield.u.04` [shared] Not good.
- `blunder-king-shield.u.05` [shared] That was a big one.

### `mistake-pawn-structure` · Pawn structure

**Eligibility:** Verify the new structural weakness has a relevant consequence.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** position, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `mistake-pawn-structure.e.01` [shared] {move} creates {structureChange}. That matters because {structureEffect}; {best} avoids the problem.

**Analytical**
- `mistake-pawn-structure.a.01` [shared] {move} introduces {structureChange}, with this consequence: {structureEffect}; {best} retains a stronger structure.

**Uninterested**
- `mistake-pawn-structure.u.01` [shared] Not great.
- `mistake-pawn-structure.u.02` [shared] That costs something.
- `mistake-pawn-structure.u.03` [shared] Hmm.
- `mistake-pawn-structure.u.04` [shared] A mistake.
- `mistake-pawn-structure.u.05` [shared] {best} was better.

### `mistake-positional-edge` · Positional advantage

**Eligibility:** Show the relevant positional advantage and how the move relinquishes it.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** position, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `mistake-positional-edge.e.01` [shared] {move} gives up {priorAdvantage}. {best} would have kept it by {bestMethod}.

**Analytical**
- `mistake-positional-edge.a.01` [shared] The positional benefit {priorAdvantage} is lost after {move}; {best} preserves it by {bestMethod}.

**Uninterested**
- `mistake-positional-edge.u.01` [shared] Not great.
- `mistake-positional-edge.u.02` [shared] That costs something.
- `mistake-positional-edge.u.03` [shared] Hmm.
- `mistake-positional-edge.u.04` [shared] A mistake.
- `mistake-positional-edge.u.05` [shared] {best} was better.

### `inaccuracy-slow-development` · Development

**Eligibility:** Compare time to development and the practical consequence.
**Inherited detector hint (not implementation proof):** Inaccuracy. **Evidence:** position, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `inaccuracy-slow-development.e.01` [shared] {move} spends a turn on {playedGoal}, but {best} develops the {bestMovingPiece} to {bestDest} and {bestReason}.

**Analytical**
- `inaccuracy-slow-development.a.01` [shared] Compared with {best}, {move} delays development of the {bestMovingPiece}; {developmentCost}.

**Uninterested**
- `inaccuracy-slow-development.u.01` [shared] Slightly off.
- `inaccuracy-slow-development.u.02` [shared] Could be better.
- `inaccuracy-slow-development.u.03` [shared] Not quite.
- `inaccuracy-slow-development.u.04` [shared] A little inaccurate.
- `inaccuracy-slow-development.u.05` [shared] Maybe {best} instead.

### `catastrophe-conversion` · Mating conversion

**Eligibility:** Confirm roughly equal prior evaluation and a mate in one to three actually converted on schedule.
**Inherited detector hint (not implementation proof):** Catastrophe. **Evidence:** mate, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `catastrophe-conversion.e.01` [shared] {move} allowed a mate in {afterMateDistance}. {otherColor} found the sequence played in the game {actualFinishLine}, ending the game.

**Analytical**
- `catastrophe-conversion.a.01` [shared] From approximately equal, {move} concedes a forced mate in {afterMateDistance}, converted in {actualFinishLine}.

**Uninterested**
- `catastrophe-conversion.u.01` [shared] Well. There goes the game.
- `catastrophe-conversion.u.02` [shared] Mate was allowed.
- `catastrophe-conversion.u.03` [shared] That was the turning point.
- `catastrophe-conversion.u.04` [shared] Rather costly.


**Uninterested but Interested**
- `catastrophe-conversion.ubi.01` [your] Good grief. That was an extraordinary amount of trouble to create in a single turn.
- `catastrophe-conversion.ubi.02` [your] I was watching a game of chess. Apparently the script has taken a turn for the worse.
- `catastrophe-conversion.ubi.03` [opponent] That is an astonishing way for them to make the drama considerably more dramatic.
- `catastrophe-conversion.ubi.04` [shared] {move}. An entire plot twist in one turn. Absolutely remarkable, for all the wrong reasons.

### `best-quiet` · Quiet positional move

**Eligibility:** Verify why the quiet move improves the position.
**Inherited detector hint (not implementation proof):** Best. **Evidence:** position, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `best-quiet.e.01` [shared] {move}. {playedReason}.
- `best-quiet.e.02` [shared] No check, no capture. Just {move}, and {playedReason}.
- `best-quiet.e.03` [shared; H; quiet-deadpan] No dramatic soundtrack for this one. {playedReason}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `best-quiet.e.04` [shared; H; quiet-deadpan] A surprisingly uneventful way to {playedBenefit}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `best-quiet.e.05` [shared] {move} {playedAction}. A useful little move.
- `best-quiet.e.06` [shared; H; quiet-deadpan] {move}. Not every good move needs to make a noise. {playedReason}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `best-quiet.a.01` [shared] The quiet move {move} achieves {playedGoal} by {playedMethod}.

**Uninterested**
- `best-quiet.u.01` [shared] Yep.
- `best-quiet.u.02` [shared] Fine.
- `best-quiet.u.03` [shared] That works.
- `best-quiet.u.04` [shared] Good. Next.
- `best-quiet.u.05` [shared] {move}.
- `best-quiet.u.06` [shared] Nothing to add.
- `best-quiet.u.07` [shared] Pretty straightforward.
- `best-quiet.u.08` [shared] Carry on.


**Uninterested but Interested**
- `best-quiet.ubi.01` [shared] {move}. A very pleasant move for those of us who enjoy watching pieces change addresses.
- `best-quiet.ubi.02` [shared] Not exactly the stuff of a movie trailer, but I am still here.
- `best-quiet.ubi.03` [shared] The {movingPiece} has gone from {from} to {dest}. I trust the journey was pleasant.
- `best-quiet.ubi.04` [shared] I'm not going to pretend that every turn is a major cultural event. On we go.
- `best-quiet.ubi.05` [shared] Well, something moved. I was beginning to wonder whether we'd paused the recording.
- `best-quiet.ubi.06` [shared] A modest little chapter in the continuing saga of these thirty-two starting pieces.

### `excellent-near-tie` · Near-equivalent moves

**Eligibility:** Require comparable scores and stable alternatives. Require distinct played and preferred moves.
**Inherited detector hint (not implementation proof):** Excellent. **Evidence:** evaluation, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `excellent-near-tie.e.01` [shared] {move} gets {playedGoal}; {best} would get {bestGoal}. Either plan makes sense.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `excellent-near-tie.e.02` [shared] {playedReason}. {best} would {bestBenefit}, which is the small difference.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.
- `excellent-near-tie.e.03` [shared] {move} {boardAction}. No big correction needed.

**Analytical**
- `excellent-near-tie.a.99` [shared] {move} {boardAction}.

**Uninterested**
- `excellent-near-tie.u.01` [shared] Not bad.
- `excellent-near-tie.u.02` [shared] Pretty good.
- `excellent-near-tie.u.03` [shared] Close enough.
- `excellent-near-tie.u.04` [shared] That’ll do nicely.
- `excellent-near-tie.u.05` [shared] {move}. Fine.

### `forced-evasion` · Check evasion

**Eligibility:** The mover is in check and exactly one legal response exists.
**Inherited detector hint (not implementation proof):** Forced. **Evidence:** legality, checks. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `forced-evasion.e.01` [shared] {move} is the only legal answer to the check by {checker}.
- `forced-evasion.e.02` [shared; H] One option. {move}. That was a brief decision.
- `forced-evasion.e.03` [shared] {move}. Nothing else gets out of check legally.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `forced-evasion.a.01` [shared] {move} is the sole legal response to the check from {checker}.

**Uninterested**
- `forced-evasion.u.01` [shared] Had to.
- `forced-evasion.u.02` [shared] Only legal move.
- `forced-evasion.u.03` [shared] One option.
- `forced-evasion.u.04` [shared] {move}. Compulsory.
- `forced-evasion.u.05` [shared] Not much choice.


**Uninterested but Interested**
- `forced-evasion.ubi.01` [shared] One legal move. A thrilling contest between an option and absolutely nothing.
- `forced-evasion.ubi.02` [shared] {move}. I'm delighted by the sheer breadth of available choices.
- `forced-evasion.ubi.03` [shared] Well, that was a short meeting. There was one legal answer.
- `forced-evasion.ubi.04` [shared] A compulsory move. I think even I could have narrowed the choices down.

### `book-transposition` · Opening transposition

**Eligibility:** Match the position and move in the opening book despite different move order.
**Inherited detector hint (not implementation proof):** Book. **Evidence:** book, history. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `book-transposition.e.01` [shared] Different move order, same position. {move} reaches the recognised {opening} position.

**Analytical**
- `book-transposition.a.01` [shared] {move} transposes into the known {opening} position despite the earlier move order.

**Uninterested**
- `book-transposition.u.01` [shared] Still book.
- `book-transposition.u.02` [shared] Standard stuff.
- `book-transposition.u.03` [shared] Theory.
- `book-transposition.u.04` [shared] Familiar territory.
- `book-transposition.u.05` [shared] Nothing new yet.

### `checkmate-pattern` · Mating pattern

**Eligibility:** Actual board checkmate and exact named mating geometry; pattern description is independently verified.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `checkmate-pattern.e.01` [shared] {move} is {matePattern}. {mateGeometry}. Worth recognising that arrangement next time.

**Analytical**
- `checkmate-pattern.a.01` [shared] {move} delivers {matePattern}: {mateGeometry}.

**Uninterested**
- `checkmate-pattern.u.01` [shared] Checkmate.
- `checkmate-pattern.u.02` [shared] Game over.
- `checkmate-pattern.u.03` [shared] That’s that.
- `checkmate-pattern.u.04` [shared] {move}. Mate.
- `checkmate-pattern.u.05` [shared] And we’re done.

### `alternate-motifs` · Competing ideas

**Eligibility:** Identify each motif on its own branch without mixing positions.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** motif, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `alternate-motifs.e.01` [shared] Two different ideas: {move} would {playedBenefit}, while {best} would {bestBenefit}. Compare their consequences, not just the motifs.

**Analytical**
- `alternate-motifs.a.01` [shared] The played branch uses {playedMotif} ({playedLine}); the preferred branch uses {bestMotif} ({bestLine}).

**Uninterested**
- `alternate-motifs.u.01` [shared] Two ideas.
- `alternate-motifs.u.02` [shared] Different plans.
- `alternate-motifs.u.03` [shared] {move} or {best}.
- `alternate-motifs.u.04` [shared] Different tactics.

## 8. Tactical motifs

### `royal-fork` · Royal fork

**Eligibility:** A single attacking piece legally threatens the king and queen.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `royal-fork.e.01` [shared] {move} checks the king and attacks the queen on {queenSquare}. Royal fork!
- `royal-fork.e.02` [shared; H] The king gets priority, which is rather inconvenient for the queen on {queenSquare}. {move} forks both.
- `royal-fork.e.03` [your] Nice find! {move} forks the king and queen.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `royal-fork.e.04` [opponent] Their {move} forks your king and queen. Look for a way to answer both threats.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence. Both targets belong to viewer; verify target ownership.

**Analytical**
- `royal-fork.a.01` [shared] {move} creates a legal royal fork against the king and queen on {queenSquare}.

**Uninterested**
- `royal-fork.u.01` [shared] Royal fork.
- `royal-fork.u.02` [shared] King and queen.
- `royal-fork.u.03` [shared] That’s awkward for the queen.


**Uninterested but Interested**
- `royal-fork.ubi.01` [shared] A fork! One piece, multiple problems. Finally, some entertainment.
- `royal-fork.ubi.02` [shared] {move}. Somebody has acquired more than one problem to deal with.
- `royal-fork.ubi.03` [shared] A fork on the board. I do appreciate a bit of multitasking.

### `pawn-fork` · Pawn fork

**Eligibility:** The same pawn attacks two relevant targets after the move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `pawn-fork.e.01` [shared; H] {move} puts one pawn in charge of attacking both {targetA} and {targetB}. Quite an efficient little pawn.

**Analytical**
- `pawn-fork.a.01` [shared] The pawn on {dest} after {move} attacks both {targetA} and {targetB}.

**Uninterested**
- `pawn-fork.u.01` [shared] A fork.
- `pawn-fork.u.02` [shared] Two targets.
- `pawn-fork.u.03` [shared] Nice fork.
- `pawn-fork.u.04` [shared] That’s a fork.


**Uninterested but Interested**
- `pawn-fork.ubi.01` [shared] A fork! One piece, multiple problems. Finally, some entertainment.
- `pawn-fork.ubi.02` [shared] {move}. Somebody has acquired more than one problem to deal with.
- `pawn-fork.ubi.03` [shared] A fork on the board. I do appreciate a bit of multitasking.

### `knight-fork` · Knight fork

**Eligibility:** The same knight attacks both named targets.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `knight-fork.e.01` [shared] The knight on {dest} attacks {targetA} and {targetB}. Nice fork.
- `knight-fork.e.02` [shared; H] The knight has booked two appointments. {move} attacks {targetA} and {targetB}.
- `knight-fork.e.03` [your] That’s a good fork! {move} puts both {targetA} and {targetB} under attack.
- `knight-fork.e.04` [opponent] Their knight forks {targetA} and {targetB} from {dest}.

**Analytical**
- `knight-fork.a.01` [shared] After {move}, the knight on {dest} attacks {targetA} and {targetB} simultaneously.

**Uninterested**
- `knight-fork.u.01` [shared] A fork.
- `knight-fork.u.02` [shared] Two targets.
- `knight-fork.u.03` [shared] Nice fork.
- `knight-fork.u.04` [shared] That’s a fork.


**Uninterested but Interested**
- `knight-fork.ubi.01` [shared] A fork! One piece, multiple problems. Finally, some entertainment.
- `knight-fork.ubi.02` [shared] {move}. Somebody has acquired more than one problem to deal with.
- `knight-fork.ubi.03` [shared] A fork on the board. I do appreciate a bit of multitasking.

### `relative-pin` · Relative pin

**Eligibility:** Moving the pinned piece is legal but exposes a more valuable target on the same ray.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `relative-pin.e.01` [shared] {move} pins {target} to {rearTarget}. Moving the front piece is legal, but exposes the more valuable one.

**Analytical**
- `relative-pin.a.01` [shared] The relative pin after {move} aligns {target} with {rearTarget} along {ray}.

**Uninterested**
- `relative-pin.u.01` [shared] A pin.
- `relative-pin.u.02` [shared] Pinned.
- `relative-pin.u.03` [shared] That piece is pinned.


**Uninterested but Interested**
- `relative-pin.ubi.01` [shared] A pin. Well, that's an awkward arrangement for the piece involved.
- `relative-pin.ubi.02` [shared] Somebody's mobility has become rather conditional. How inconvenient.

### `attraction` · Attraction

**Eligibility:** Verify a reply that moves the target onto the critical square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `attraction.e.01` [shared] {move} invites {reply}, bringing {target} to {targetSquare}; then {followup} becomes available.

**Analytical**
- `attraction.a.01` [shared] The sequence {playedLine} attracts {target} onto {targetSquare}, enabling {followup}.

**Uninterested**
- `attraction.u.01` [shared] A piece drawn in.
- `attraction.u.02` [shared] A decoy.

### `poisoned-material` · Poisoned material

**Eligibility:** A plausible legal capture is refuted with a verified continuation.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line, material. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `poisoned-material.e.01` [shared; H] That material is not a free lunch. After {move}, taking with {badAlternative} allows {refutation}: {badOutcome}.

**Analytical**
- `poisoned-material.a.01` [shared] After {move}, the capture {badAlternative} is refuted by {refutation}; {badOutcome}.

**Uninterested**
- `poisoned-material.u.01` [shared] Not free.
- `poisoned-material.u.02` [shared] There’s a catch.
- `poisoned-material.u.03` [shared] Wouldn’t take that.

### `exchange-sacrifice` · Exchange sacrifice

**Eligibility:** Verify a rook-for-minor imbalance and meaningful compensation.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** sacrifice, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `exchange-sacrifice.e.01` [shared] {move} offers a rook for a minor piece. After {accept}, {sacOutcome}. That's the justification for the exchange sacrifice.

**Analytical**
- `exchange-sacrifice.a.01` [shared] The rook-for-minor offer {move} has verified compensation: {sacOutcome} after {accept}.

**Uninterested**
- `exchange-sacrifice.u.01` [shared] A sacrifice.
- `exchange-sacrifice.u.02` [shared] Material on offer.
- `exchange-sacrifice.u.03` [shared] Interesting offer.


**Uninterested but Interested**
- `exchange-sacrifice.ubi.01` [shared] A sacrifice! I do love a bit of drama when it actually has a point.
- `exchange-sacrifice.ubi.02` [shared] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `exchange-sacrifice.ubi.03` [shared] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.

### `temporary-sacrifice` · Temporary sacrifice

**Eligibility:** Verify later recovery along a credible response line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** sacrifice, material. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `temporary-sacrifice.e.01` [shared] {move} gives up the {sacPiece} for now. The line {playedLine} recovers {recoveredMaterial}.

**Analytical**
- `temporary-sacrifice.a.01` [shared] The temporary material offer {move} is recovered in the checked continuation {playedLine}.

**Uninterested**
- `temporary-sacrifice.u.01` [shared] A sacrifice.
- `temporary-sacrifice.u.02` [shared] Material on offer.
- `temporary-sacrifice.u.03` [shared] Interesting offer.


**Uninterested but Interested**
- `temporary-sacrifice.ubi.01` [shared] A sacrifice! I do love a bit of drama when it actually has a point.
- `temporary-sacrifice.ubi.02` [shared] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `temporary-sacrifice.ubi.03` [shared] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.

### `queen-sacrifice` · Queen sacrifice

**Eligibility:** Verify legal queen capture and adequate compensation, without assuming acceptance is forced.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** sacrifice, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `queen-sacrifice.e.01` [shared] {move} leaves the queen available to {accept}. The catch is {sacOutcome}.

**Analytical**
- `queen-sacrifice.a.01` [shared] The queen sacrifice {move} is justified against acceptance {accept} by the following consequence: {sacOutcome}.

**Uninterested**
- `queen-sacrifice.u.01` [shared] A sacrifice.
- `queen-sacrifice.u.02` [shared] Material on offer.
- `queen-sacrifice.u.03` [shared] Interesting offer.


**Uninterested but Interested**
- `queen-sacrifice.ubi.01` [shared] A sacrifice! I do love a bit of drama when it actually has a point.
- `queen-sacrifice.ubi.02` [shared] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `queen-sacrifice.ubi.03` [shared] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.

### `counterattack` · Counterattack

**Eligibility:** An opponent already threatens something and the played move answers with a concrete new threat.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `counterattack.e.01` [shared] Instead of answering {oldThreat} directly, {move} attacks {target}. {playedReason}.

**Analytical**
- `counterattack.a.01` [shared] {move} responds to {oldThreat} with a counterattack on {target}; {playedReason}.

**Uninterested**
- `counterattack.u.01` [shared] Counterattack.
- `counterattack.u.02` [shared] Threat in return.

### `tactical-retreat` · Tactical retreat

**Eligibility:** Verify the retreat creates or preserves a concrete follow-up.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `tactical-retreat.e.01` [shared] {move} retreats to {dest}, but the idea isn't passive: {playedReason}.

**Analytical**
- `tactical-retreat.a.01` [shared] The retreat {move} to {dest} retains the tactical resource {followup}, as shown by {playedLine}.

**Uninterested**
- `tactical-retreat.u.01` [shared] Back it goes.
- `tactical-retreat.u.02` [shared] Retreat.
- `tactical-retreat.u.03` [shared] Moves away.

### `pawn-shield` · Pawn shield

**Eligibility:** Verify a file or diagonal opened toward the king with a specific follow-up.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, threat. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-shield.e.01` [shared] {move} opens {ray} toward the king. Look at {playedLine}.

**Analytical**
- `pawn-shield.a.01` [shared] The pawn-shield change after {move} opens {ray}; {playedLine} demonstrates its consequence.

**Uninterested**
- `pawn-shield.u.01` [shared] King exposed.
- `pawn-shield.u.02` [shared] Opens a line.

### `open-diagonal` · Open diagonal

**Eligibility:** A specific cleared diagonal links a long-range piece to the target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `open-diagonal.e.01` [shared] {move} opens {ray} for {sliderPiece}, which now attacks {target}.

**Analytical**
- `open-diagonal.a.01` [shared] {move} clears the diagonal {ray}, connecting {sliderPiece} to {target}.

**Uninterested**
- `open-diagonal.u.01` [shared] Diagonals open.
- `open-diagonal.u.02` [shared] Opens the diagonal.

### `repetition-resource` · Repetition

**Eligibility:** Reconstruct matching board states including turn, castling rights and effective en passant rights.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** history, draw. **Voice:** Observational, playful or educational. **Status:** Needs game-history evidence.

**Enthusiastic**
- `repetition-resource.e.01` [shared] Back to the same position as after {repeatMove}.
- `repetition-resource.e.02` [shared] {move} repeats the position from {repeatMove}.

**Analytical**
- `repetition-resource.a.01` [shared] The line after {move} reproduces the legal state at {repeatMove}, enabling the verified repetition resource.

**Uninterested**
- `repetition-resource.u.01` [shared] Repeating the position.
- `repetition-resource.u.02` [shared] Back there again.
- `repetition-resource.u.03` [shared] Same position.

### `promotion-tactic` · Promotion tactic

**Eligibility:** Verify the promotion and its tactical effect on the following reply.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line, material. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `promotion-tactic.e.01` [shared] {move} promotes to a {promotionPiece}, and that's not the end of it: {playedReason}.

**Analytical**
- `promotion-tactic.a.01` [shared] The promotion {move} creates {playedGoal}, as demonstrated by {playedLine}.

**Uninterested**
- `promotion-tactic.u.01` [shared] Promotes.
- `promotion-tactic.u.02` [shared] New {promotionPiece}.
- `promotion-tactic.u.03` [shared] Pawn’s made it.

### `defensive-sacrifice` · Defensive sacrifice

**Eligibility:** Verify material is offered and the threat is neutralised against the best reply.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** sacrifice, threat. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `defensive-sacrifice.e.01` [shared] {move} offers the {sacPiece} to stop {oldThreat}. After {accept}, {sacOutcome}.

**Analytical**
- `defensive-sacrifice.a.01` [shared] The material offer {move} neutralises {oldThreat}; after {accept}, {sacOutcome}.

**Uninterested**
- `defensive-sacrifice.u.01` [shared] A sacrifice.
- `defensive-sacrifice.u.02` [shared] Material on offer.
- `defensive-sacrifice.u.03` [shared] Interesting offer.


**Uninterested but Interested**
- `defensive-sacrifice.ubi.01` [shared] A sacrifice! I do love a bit of drama when it actually has a point.
- `defensive-sacrifice.ubi.02` [shared] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `defensive-sacrifice.ubi.03` [shared] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.

### `counter-sacrifice` · Counter-sacrifice

**Eligibility:** Verify both offers and the reply reversing the pressure.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** sacrifice, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `counter-sacrifice.e.01` [shared] An offer answered with another offer: {move} gives up the {sacPiece} in response to {previousMove}. {playedReason}.

**Analytical**
- `counter-sacrifice.a.01` [shared] {move} counter-sacrifices the {sacPiece} after {previousMove}; {playedLine} verifies the reversal of pressure.

**Uninterested**
- `counter-sacrifice.u.01` [shared] A sacrifice.
- `counter-sacrifice.u.02` [shared] Material on offer.
- `counter-sacrifice.u.03` [shared] Interesting offer.

## 9. Mate and draw

### `mate-one` · Mate in one

**Eligibility:** Prove a legal move immediately produces mate. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `mate-one.e.01` [shared] {move} is mate in one, and there it is. {mateGeometry}.

**Analytical**
- `mate-one.a.01` [shared] {move} immediately checkmates: {mateGeometry}.

**Uninterested**
- `mate-one.u.01` [shared] Checkmate.
- `mate-one.u.02` [shared] Game over.
- `mate-one.u.03` [shared] That’s that.
- `mate-one.u.04` [shared] {move}. Mate.
- `mate-one.u.05` [shared] And we’re done.

### `mate-two` · Mate in two

**Eligibility:** Verify an attack and mate on the next attacking turn against every legal defence. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, all-roots. **Voice:** Observational, playful or educational. **Status:** Needs stronger verification.

**Enthusiastic**
- `mate-two.e.01` [shared] {move} is the first step of a forced mate in two. {playedLine} shows one of the finishes.

**Analytical**
- `mate-two.a.01` [shared] From the pre-move position, {move} forces mate within two attacking turns; {playedLine} is a sample branch.

**Uninterested**
- `mate-two.u.01` [shared] Forced mate.
- `mate-two.u.02` [shared] There’s a mate.
- `mate-two.u.03` [shared] Mate in {rootMateDistance}.

### `mate-three` · Mate in three

**Eligibility:** Verify a forced route with a three-turn maximum against the best defence. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, all-roots. **Voice:** Observational, playful or educational. **Status:** Needs stronger verification.

**Enthusiastic**
- `mate-three.e.01` [shared] {move} starts a forced mate in three. Look at the role of {matingPieceA} in {playedLine}.

**Analytical**
- `mate-three.a.01` [shared] From the root, {move} forces mate within three attacking turns against all legal defences.

**Uninterested**
- `mate-three.u.01` [shared] Forced mate.
- `mate-three.u.02` [shared] There’s a mate.
- `mate-three.u.03` [shared] Mate in {rootMateDistance}.

### `mate-long` · Forced mate

**Eligibility:** Reliable multi-ply mate proof or coherent mate score with appropriate uncertainty. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `mate-long.e.01` [shared] {move} begins the mating route. {playedLine} illustrates the idea; there is mate in {rootMateDistance}.

**Analytical**
- `mate-long.a.01` [shared] The search establishes mate in {rootMateDistance} from the root with {move}; sample continuation {playedLine}.

**Uninterested**
- `mate-long.u.01` [shared] Forced mate.
- `mate-long.u.02` [shared] There’s a mate.
- `mate-long.u.03` [shared] Mate in {rootMateDistance}.

### `mate-prevented` · Mate prevented

**Eligibility:** Verify the previous mate threat and show how the played move defeats it.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `mate-prevented.e.01` [shared] {move} takes the mating threat {oldThreat} off the board. {playedReason}.

**Analytical**
- `mate-prevented.a.01` [shared] {move} neutralises the previously verified mating threat {oldThreat} by {playedMethod}.

**Uninterested**
- `mate-prevented.u.01` [shared] Stops the threat.
- `mate-prevented.u.02` [shared] That’ll defend it.
- `mate-prevented.u.03` [shared] Danger dealt with.

### `mate-delayed` · Mate delay

**Eligibility:** Selected attacker move keeps a reliable forced mate but lengthens the shortest route versus the best alternative, after accounting for consumed ply. Not a defender move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, line. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `mate-delayed.e.01` [shared] Mate is still there, but {best} was quicker.
- `mate-delayed.e.02` [shared; H] {move}. The scenic route to checkmate. {best} would be faster.
- `mate-delayed.e.03` [shared] {move} keeps the mate alive. {best} would have finished it sooner.

**Analytical**
- `mate-delayed.a.01` [shared] The played route mates in {playedRootMateDistance} from the root; {best} mates in {rootMateDistance}.

**Uninterested**
- `mate-delayed.u.01` [shared] Still mate. Slower, though.
- `mate-delayed.u.02` [shared] Taking the scenic route.
- `mate-delayed.u.03` [shared] Mate’s still there.


**Uninterested but Interested**
- `mate-delayed.ubi.01` [shared] The mate is still there, just taking the scenic route. I suppose we have time.
- `mate-delayed.ubi.02` [shared] We can still finish this, but apparently the credits have been postponed.

### `mate-escaped` · Mate escaped

**Eligibility:** Selected attacker move loses the previously verified forced mate; king has an escape in the checked branch. No claim of equality unless separately verified.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Needs game-history evidence.

**Enthusiastic**
- `mate-escaped.e.01` [shared] {move} lets the king find an escape at {escapeSquare}. {best} would have kept the forced mate with {bestLine}.

**Analytical**
- `mate-escaped.a.01` [shared] The established mate is lost after {move}; the checked escape is {escapeSquare}. {best} retains mate.

**Uninterested**
- `mate-escaped.u.01` [shared] Missed the mate.
- `mate-escaped.u.02` [shared] Mate slipped away.
- `mate-escaped.u.03` [shared] Could’ve finished it.
- `mate-escaped.u.04` [shared] {best} was mate.

### `discovered-mate` · Discovered mate

**Eligibility:** A piece steps off the checking ray and the revealed check is mate.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `discovered-mate.e.01` [shared] {move} moves the blocker away from {ray}, revealing mate by {sliderPiece}. The piece that moved isn't the only star here.

**Analytical**
- `discovered-mate.a.01` [shared] {move} uncovers the mating check by {sliderPiece} along {ray}; {mateGeometry}.

**Uninterested**
- `discovered-mate.u.01` [shared] Checkmate.
- `discovered-mate.u.02` [shared] Game over.
- `discovered-mate.u.03` [shared] That’s that.
- `discovered-mate.u.04` [shared] {move}. Mate.
- `discovered-mate.u.05` [shared] And we’re done.

### `scholars-mate` · Scholar’s mate

**Eligibility:** Verify early queen/bishop coordination against f7 or f2 and actual mate.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `scholars-mate.e.01` [shared] {move} finishes Scholar's Mate on {dest}. The queen and bishop combine against the weak square; {mateGeometry}.

**Analytical**
- `scholars-mate.a.01` [shared] {move} delivers Scholar's Mate with coordinated queen and bishop pressure on {dest}.

**Uninterested**
- `scholars-mate.u.01` [shared] Checkmate.
- `scholars-mate.u.02` [shared] Game over.
- `scholars-mate.u.03` [shared] That’s that.
- `scholars-mate.u.04` [shared] {move}. Mate.
- `scholars-mate.u.05` [shared] And we’re done.

### `fools-mate` · Fool’s mate

**Eligibility:** Verify the first two White pawn moves open the queen’s mating diagonal and Black delivers actual mate.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, history. **Voice:** Observational, playful or educational. **Status:** Needs game-history evidence.

**Enthusiastic**
- `fools-mate.e.01` [shared] {move} ends the game through the newly exposed queen diagonal {ray}. That's Fool's Mate, not a name for either player.

**Analytical**
- `fools-mate.a.01` [shared] {move} delivers Fool's Mate on the queen's diagonal {ray}; {mateGeometry}.

**Uninterested**
- `fools-mate.u.01` [shared] Checkmate.
- `fools-mate.u.02` [shared] Game over.
- `fools-mate.u.03` [shared] That’s that.
- `fools-mate.u.04` [shared] {move}. Mate.
- `fools-mate.u.05` [shared] And we’re done.

### `anastasias-mate` · Anastasia’s mate

**Eligibility:** A knight limits an edge king while the rook or queen delivers mate and own material blocks escape.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `anastasias-mate.e.01` [shared] {move} completes Anastasia's Mate. The knight covers {escapeSquares}; {checker} delivers the check.

**Analytical**
- `anastasias-mate.a.01` [shared] Anastasia's Mate with {move}: {checker} checks while the knight controls {escapeSquares}, and {ownBlockers} restrict escape.

**Uninterested**
- `anastasias-mate.u.01` [shared] Checkmate.
- `anastasias-mate.u.02` [shared] Game over.
- `anastasias-mate.u.03` [shared] That’s that.
- `anastasias-mate.u.04` [shared] {move}. Mate.
- `anastasias-mate.u.05` [shared] And we’re done.

### `arabian-mate` · Arabian mate

**Eligibility:** Verify the corner king, mating rook and knight protection of the relevant squares.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `arabian-mate.e.01` [shared] {move} is Arabian Mate. The knight guards the rook and covers the corner king's escape; {mateGeometry}.

**Analytical**
- `arabian-mate.a.01` [shared] {move} delivers Arabian Mate with rook and knight against the king on {kingSquare}.

**Uninterested**
- `arabian-mate.u.01` [shared] Checkmate.
- `arabian-mate.u.02` [shared] Game over.
- `arabian-mate.u.03` [shared] That’s that.
- `arabian-mate.u.04` [shared] {move}. Mate.
- `arabian-mate.u.05` [shared] And we’re done.

### `bodens-mate` · Boden’s mate

**Eligibility:** Two bishops use crossing diagonals and the mated king is restricted by its own material.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `bodens-mate.e.01` [shared] {move} finishes Boden's Mate. The bishops cross their diagonals and {ownBlockers} leave the king nowhere to go.

**Analytical**
- `bodens-mate.a.01` [shared] {move} delivers Boden's Mate through crossing bishop diagonals; {mateGeometry}.

**Uninterested**
- `bodens-mate.u.01` [shared] Checkmate.
- `bodens-mate.u.02` [shared] Game over.
- `bodens-mate.u.03` [shared] That’s that.
- `bodens-mate.u.04` [shared] {move}. Mate.
- `bodens-mate.u.05` [shared] And we’re done.

### `dovetail-mate` · Dovetail mate

**Eligibility:** Verify the adjacent diagonal queen and two own blockers outside the queen’s line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `dovetail-mate.e.01` [shared] {move} delivers dovetail mate: the queen checks diagonally, while {ownBlockers} close the other escapes.

**Analytical**
- `dovetail-mate.a.01` [shared] Dovetail mate after {move}: the adjacent diagonal queen check and {ownBlockers} restrict the king.

**Uninterested**
- `dovetail-mate.u.01` [shared] Checkmate.
- `dovetail-mate.u.02` [shared] Game over.
- `dovetail-mate.u.03` [shared] That’s that.
- `dovetail-mate.u.04` [shared] {move}. Mate.
- `dovetail-mate.u.05` [shared] And we’re done.

### `hook-mate` · Hook mate

**Eligibility:** Verify rook and knight support, plus the pawns or pieces shutting the king in.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `hook-mate.e.01` [shared] {move} completes the hook. The rook checks, the knight supports it, and {ownBlockers} finish the enclosure.

**Analytical**
- `hook-mate.a.01` [shared] {move} delivers hook mate through the verified rook, knight and blocking-piece geometry: {mateGeometry}.

**Uninterested**
- `hook-mate.u.01` [shared] Checkmate.
- `hook-mate.u.02` [shared] Game over.
- `hook-mate.u.03` [shared] That’s that.
- `hook-mate.u.04` [shared] {move}. Mate.
- `hook-mate.u.05` [shared] And we’re done.

### `king-hunt` · King hunt

**Eligibility:** Verify a sequence of checks driving the king away from shelter.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** checks, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `king-hunt.e.01` [shared] {move} is part of a king hunt. The checks {checkSequence} drive the king toward {kingRouteEnd}.

**Analytical**
- `king-hunt.a.01` [shared] The verified checking sequence {checkSequence} drives the king from {kingRouteStart} to {kingRouteEnd}.

**Uninterested**
- `king-hunt.u.01` [shared] King under attack.
- `king-hunt.u.02` [shared] The checks continue.
- `king-hunt.u.03` [shared] A king hunt.

### `threefold` · Threefold repetition

**Eligibility:** Three identical positions with the same legal rights permit a claim. Claim status must be verified; do not call a claimable draw an actual termination.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** history, draw. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `threefold.e.01` [shared] {move} reaches the same legal position for the third time. {claimStatus}.

**Analytical**
- `threefold.a.01` [shared] After {move}, the position has occurred three times with identical relevant rights; {claimStatus}.

**Uninterested**
- `threefold.u.01` [shared] {claimStatus}.
- `threefold.u.02` [shared] {move}. {claimStatus}.


**Uninterested but Interested**
- `threefold.ubi.01` [shared] A draw can be claimed here under the applicable rule. I wasn't expecting the paperwork to become the interesting part.
- `threefold.ubi.02` [shared] A draw claim is on the menu. Whether anyone actually orders it is another matter.

### `fivefold` · Fivefold repetition

**Eligibility:** Five identical legal positions trigger an automatic draw.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** history, draw. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `fivefold.e.01` [shared] {move} repeats the position for the fifth time. That's an automatic draw under the applicable rules.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `fivefold.a.01` [shared] After {move}, the fifth occurrence triggers an automatic repetition draw.

**Uninterested**
- `fivefold.u.01` [shared] Draw.
- `fivefold.u.02` [shared] That’s a draw.
- `fivefold.u.03` [shared] Game over. Drawn.


**Uninterested but Interested**
- `fivefold.ubi.01` [shared] And it's a draw. All that chess, and we're sharing the honours.
- `fivefold.ubi.02` [shared] Well, nobody wins this one. I suppose that's a perfectly legal way to end the afternoon.
- `fivefold.ubi.03` [shared] A draw it is. The final act has chosen diplomacy.

### `material-draw` · Insufficient material

**Eligibility:** Actual dead position under configured rules: no possible legal sequence can lead to mate for either side. Do not confuse insufficient material to force mate with dead position.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, legality. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `material-draw.e.01` [shared] After {move}, only {remainingMaterial} remains. Neither side can deliver mate by any legal sequence under the applicable rule.

**Analytical**
- `material-draw.a.01` [shared] {move} reaches a dead position with {remainingMaterial}; mate is impossible under the supported rules.

**Uninterested**
- `material-draw.u.01` [shared] Draw.
- `material-draw.u.02` [shared] That’s a draw.
- `material-draw.u.03` [shared] Game over. Drawn.


**Uninterested but Interested**
- `material-draw.ubi.01` [shared] And it's a draw. All that chess, and we're sharing the honours.
- `material-draw.ubi.02` [shared] Well, nobody wins this one. I suppose that's a perfectly legal way to end the afternoon.
- `material-draw.ubi.03` [shared] A draw it is. The final act has chosen diplomacy.

### `fifty-move` · 50-move rule

**Eligibility:** At least 100 plies without a pawn move or capture; title it a claim when the game has not ended. Use verified clock and claim status; a move-count claim does not automatically end the game.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `fifty-move.e.01` [shared] {move} takes the count to {halfmoveCount} halfmoves without a pawn move or capture. {claimStatus}.

**Analytical**
- `fifty-move.a.01` [shared] The halfmove clock after {move} is {halfmoveCount}; {claimStatus}.

**Uninterested**
- `fifty-move.u.01` [shared] {claimStatus}.
- `fifty-move.u.02` [shared] {move}. {claimStatus}.


**Uninterested but Interested**
- `fifty-move.ubi.01` [shared] A draw can be claimed here under the applicable rule. I wasn't expecting the paperwork to become the interesting part.
- `fifty-move.ubi.02` [shared] A draw claim is on the menu. Whether anyone actually orders it is another matter.

### `seventy-five-move` · 75-move rule

**Eligibility:** 150 plies without pawn move or capture and precedence of checkmate checked.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `seventy-five-move.e.01` [shared] {move} completes the seventy-five-move condition without a pawn move or capture, and isn't checkmate. Automatic draw.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `seventy-five-move.a.01` [shared] The halfmove clock reaches 150 with {move}; no checkmate overrides the automatic draw.

**Uninterested**
- `seventy-five-move.u.01` [shared] Draw.
- `seventy-five-move.u.02` [shared] That’s a draw.
- `seventy-five-move.u.03` [shared] Game over. Drawn.


**Uninterested but Interested**
- `seventy-five-move.ubi.01` [shared] And it's a draw. All that chess, and we're sharing the honours.
- `seventy-five-move.ubi.02` [shared] Well, nobody wins this one. I suppose that's a perfectly legal way to end the afternoon.
- `seventy-five-move.ubi.03` [shared] A draw it is. The final act has chosen diplomacy.

### `drawing-sacrifice` · Drawing sacrifice

**Eligibility:** Verify accepted material offer and a reliable resulting draw.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** sacrifice, draw. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `drawing-sacrifice.e.01` [shared] {move} offers the {sacPiece}. If {accept}, {sacOutcome}; the material is less important than securing the draw.

**Analytical**
- `drawing-sacrifice.a.01` [shared] The sacrifice {move} retains a draw; acceptance {accept} leads to {sacOutcome}.

**Uninterested**
- `drawing-sacrifice.u.01` [shared] A sacrifice.
- `drawing-sacrifice.u.02` [shared] Material on offer.
- `drawing-sacrifice.u.03` [shared] Interesting offer.

### `lost-draw` · Losing a forced draw

**Eligibility:** Verify a drawable baseline and a missing save with reliable evidence.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** draw, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `lost-draw.e.01` [shared] The draw was still available with {best}: {bestReason}. {move} loses that resource.

**Analytical**
- `lost-draw.a.01` [shared] {best} retains the drawable position, while {move} produces a losing evaluation; {bestReason}.

**Uninterested**
- `lost-draw.u.01` [shared] Draw gone.
- `lost-draw.u.02` [shared] Could’ve held.
- `lost-draw.u.03` [shared] Missed the draw.

### `save-lost-looking` · Drawing resource

**Eligibility:** Distinguish a position with a verified drawing resource from a theoretically lost one.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** draw, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `save-lost-looking.e.01` [shared] {move} finds a drawing resource: {playedReason}. The position looks difficult, but this line holds.

**Analytical**
- `save-lost-looking.a.01` [shared] {move} establishes a verified drawing resource through {playedLine}.

**Uninterested**
- `save-lost-looking.u.01` [shared] Back in it.
- `save-lost-looking.u.02` [shared] Nice save.
- `save-lost-looking.u.03` [shared] Level again.

## 10. Strategy and endgames

### `space` · Space advantage

**Eligibility:** Show which controlled squares give more legal, safe manoeuvring room.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `space.e.01` [shared] {move} takes control of {squares}. That gives {moverColor} more room to manoeuvre the {movingPiece}.

**Analytical**
- `space.a.01` [shared] {move} increases usable space by gaining control of {squares}; {spaceEffect}.

**Uninterested**
- `space.u.01` [shared] More squares.
- `space.u.02` [shared] {move}. More room.
- `space.u.03` [shared] A bit of space.

### `delayed-castle` · Delayed castling

**Eligibility:** Compare whether the king is genuinely threatened and castling is legal.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, threat. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `delayed-castle.e.01` [shared] {move} postpones castling while {oldThreat} remains relevant. {best} would {bestBenefit}.

**Analytical**
- `delayed-castle.a.01` [shared] Compared with legal castling, {move} leaves {kingRisk}; {best} would {bestBenefit}.

**Uninterested**
- `delayed-castle.u.01` [shared] Still not castled.
- `delayed-castle.u.02` [shared] King’s waiting.

### `semi-open-file` · Semi-open file

**Eligibility:** Confirm the mover has no pawns on that file and show a useful target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `semi-open-file.e.01` [shared] {move} puts the rook on the semi-open {file}-file, where {target} is a useful target.

**Analytical**
- `semi-open-file.a.01` [shared] {move} occupies the {file}-file, which contains no friendly pawns and provides pressure against {target}.

**Uninterested**
- `semi-open-file.u.01` [shared] Rook move.
- `semi-open-file.u.02` [shared] Rook gets active.
- `semi-open-file.u.03` [shared] Rook to {dest}.


**Uninterested but Interested**
- `semi-open-file.ubi.01` [shared] The rook arrangements are becoming more interesting. I will leave the advanced property discussion to someone else.
- `semi-open-file.ubi.02` [shared] {move}. The rooks seem to be taking their work rather seriously today.

### `rook-lift` · Rook lift

**Eligibility:** Verify a lateral rook manoeuvre and a credible target on the third or fourth rank.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `rook-lift.e.01` [shared] {move} lifts the rook to {dest}, ready to use {ray} against {target}. Rooks needn't spend their lives on the back rank.

**Analytical**
- `rook-lift.a.01` [shared] The rook lift {move} enables lateral access along {ray} toward {target}.

**Uninterested**
- `rook-lift.u.01` [shared] Rook move.
- `rook-lift.u.02` [shared] Rook gets active.
- `rook-lift.u.03` [shared] Rook to {dest}.


**Uninterested but Interested**
- `rook-lift.ubi.01` [shared] The rook arrangements are becoming more interesting. I will leave the advanced property discussion to someone else.
- `rook-lift.ubi.02` [shared] {move}. The rooks seem to be taking their work rather seriously today.

### `doubled-rooks` · Doubled rooks

**Eligibility:** Verify both rooks share a useful file or rank with a concrete target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `doubled-rooks.e.01` [shared] {move} lines up the rooks on {rookLine}. Their shared target is {target}.

**Analytical**
- `doubled-rooks.a.01` [shared] After {move}, both rooks occupy {rookLine}, increasing pressure on {target}.

**Uninterested**
- `doubled-rooks.u.01` [shared] Rook move.
- `doubled-rooks.u.02` [shared] Rook gets active.
- `doubled-rooks.u.03` [shared] Rook to {dest}.


**Uninterested but Interested**
- `doubled-rooks.ubi.01` [shared] The rook arrangements are becoming more interesting. I will leave the advanced property discussion to someone else.
- `doubled-rooks.ubi.02` [shared] {move}. The rooks seem to be taking their work rather seriously today.

### `bishop-pair` · Bishop pair

**Eligibility:** Verify a bishop pair and open lines that support a practical advantage.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `bishop-pair.e.01` [shared] {move} keeps both bishops useful. {bishopPairEffect}. That's where the pair earns its keep.

**Analytical**
- `bishop-pair.a.01` [shared] The bishop pair after {move} benefits from {bishopPairAdvantage}.

**Uninterested**
- `bishop-pair.u.01` [shared] Keeps the bishops.
- `bishop-pair.u.02` [shared] Bishop pair.

### `bad-bishop` · Bad bishop

**Eligibility:** Check pawn colour restrictions and real mobility, including outside-the-chain bishops.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `bad-bishop.e.01` [shared] {move} leaves the bishop on {bishopSquare} restricted by {blockingPawns}. {best} would {bestBenefit}.

**Analytical**
- `bad-bishop.a.01` [shared] After {move}, {blockingPawns} restrict the bishop on {bishopSquare}; {mobilityChange}.

**Uninterested**
- `bad-bishop.u.01` [shared] Bishop’s restricted.
- `bad-bishop.u.02` [shared] Not much room for the bishop.

### `mobility` · Piece mobility

**Eligibility:** Compare safe squares or reachable roles before and after the move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `mobility.e.01` [shared] {move} gives the {movingPiece} access to {newAccess}. More useful squares, not just a different square.

**Analytical**
- `mobility.a.01` [shared] The relocation {move} changes useful mobility of the {movingPiece}: {mobilityChange}.

**Uninterested**
- `mobility.u.01` [shared] More squares.
- `mobility.u.02` [shared] {move}. More room.
- `mobility.u.03` [shared] A bit of space.

### `coordination` · Piece coordination

**Eligibility:** Verify the pieces support one another or converge on a meaningful target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `coordination.e.01` [shared] {move} links {coordinatingPieces} around {target}. {coordinationEffect}.

**Analytical**
- `coordination.a.01` [shared] {move} improves coordination of {coordinatingPieces} against or around {target}; {coordinationEffect}.

**Uninterested**
- `coordination.u.01` [shared] Pieces work together.
- `coordination.u.02` [shared] More coordination.

### `overextended` · Overextension

**Eligibility:** Identify an advanced piece or pawn that is difficult to support and give a credible reply.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, threat. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `overextended.e.01` [shared] {move} pushes to {dest}, but {reply} exploits {newWeakness}. Expansion needs support.

**Analytical**
- `overextended.a.01` [shared] After {move}, {newWeakness} is vulnerable to {reply}; {replyOutcome}.

**Uninterested**
- `overextended.u.01` [shared] Overextended.
- `overextended.u.02` [shared] A weakness.

### `doubled-pawns` · Doubled pawns

**Eligibility:** Check same-colour pawns on a file and the actual consequence.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `doubled-pawns.e.01` [shared] {move} leaves doubled pawns on the {file}-file. {structureEffect}; the shape alone doesn't decide whether it was bad.

**Analytical**
- `doubled-pawns.a.01` [shared] The resulting doubled pawns on the {file}-file have the verified consequence: {structureEffect}.

**Uninterested**
- `doubled-pawns.u.01` [shared] Pawn structure.
- `doubled-pawns.u.02` [shared] Something to watch.

### `backward-pawn` · Backward pawn

**Eligibility:** Check neighbouring pawns, safe advance squares and pressure on the resulting weakness.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `backward-pawn.e.01` [shared] {move} leaves a backward pawn on {pawnSquare}. Its advance is restricted by {pawnAdvanceBlocker}; {structureEffect}.

**Analytical**
- `backward-pawn.a.01` [shared] After {move}, the pawn on {pawnSquare} lacks supporting advances and is restricted by {pawnAdvanceBlocker}.

**Uninterested**
- `backward-pawn.u.01` [shared] Pawn structure.
- `backward-pawn.u.02` [shared] Something to watch.

### `connected-passers` · Connected passed pawns

**Eligibility:** Check both passers and neighbouring files, then show mutual support.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `connected-passers.e.01` [shared] {move} advances connected passers on {passerSquares}. {passerEffect}.

**Analytical**
- `connected-passers.a.01` [shared] The connected passed pawns on {passerSquares} after {move} create {passerAdvantage}.

**Uninterested**
- `connected-passers.u.01` [shared] Passed pawn.
- `connected-passers.u.02` [shared] The passer matters.
- `connected-passers.u.03` [shared] That pawn’s going somewhere.

### `outside-passer` · Outside passed pawn

**Eligibility:** Verify outside passer geometry and a concrete way to draw the opposing king away.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `outside-passer.e.01` [shared] {move} advances the outside passer on {dest}. {passerEffect}.

**Analytical**
- `outside-passer.a.01` [shared] The outside passed pawn on {dest} after {move} creates {passerAdvantage}.

**Uninterested**
- `outside-passer.u.01` [shared] Passed pawn.
- `outside-passer.u.02` [shared] The passer matters.
- `outside-passer.u.03` [shared] That pawn’s going somewhere.

### `protected-passer` · Protected passed pawn

**Eligibility:** Verify the passer is currently protected by another pawn.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `protected-passer.e.01` [shared] {move} establishes a passer on {pawnSquare}, protected by the pawn on {supportSquare}.

**Analytical**
- `protected-passer.a.01` [shared] After {move}, the passed pawn on {pawnSquare} is protected by the friendly pawn on {supportSquare}.

**Uninterested**
- `protected-passer.u.01` [shared] Passed pawn.
- `protected-passer.u.02` [shared] The passer matters.
- `protected-passer.u.03` [shared] That pawn’s going somewhere.

### `pawn-majority` · Pawn majority

**Eligibility:** Count pawns on the flank and verify a way to use the extra pawn.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-majority.e.01` [shared] {move} uses the majority on {wing}. {majorityEffect}.

**Analytical**
- `pawn-majority.a.01` [shared] The pawn majority on {wing} is advanced by {move}; {majorityEffect}.

**Uninterested**
- `pawn-majority.u.01` [shared] Pawn structure.
- `pawn-majority.u.02` [shared] Something to watch.

### `pawn-minority` · Minority attack

**Eligibility:** Identify fewer advancing pawns against a greater number and the weakness the exchange creates.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-minority.e.01` [shared] {move} advances the minority on {wing} to challenge {target}. {structureEffect}.

**Analytical**
- `pawn-minority.a.01` [shared] The minority advance {move} targets {target}, with this verified structural effect: {structureEffect}.

**Uninterested**
- `pawn-minority.u.01` [shared] Pawn structure.
- `pawn-minority.u.02` [shared] Something to watch.

### `weak-square` · Weak square

**Eligibility:** Check inability to contest the square with pawns and practical access.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `weak-square.e.01` [shared] {move} leaves {square} without a viable enemy pawn challenge. {reply} can exploit it.

**Analytical**
- `weak-square.a.01` [shared] After {move}, {square} is a weak square; the checked exploitation is {reply}.

**Uninterested**
- `weak-square.u.01` [shared] Weak square.
- `weak-square.u.02` [shared] Watch {square}.

### `structural-exchange` · Structural exchange

**Eligibility:** Compare pawn recaptures and resulting structure rather than material alone.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** material, position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `structural-exchange.e.01` [shared] {move} exchanges material to change the pawn structure: {structureChange}. {structureEffect}.

**Analytical**
- `structural-exchange.a.01` [shared] The exchange {tradeLine} after {move} produces {structureChange}; {structureEffect}.

**Uninterested**
- `structural-exchange.u.01` [shared] A trade.
- `structural-exchange.u.02` [shared] Pieces exchanged.
- `structural-exchange.u.03` [shared] An exchange.

### `bad-simplification` · Unfavourable simplification

**Eligibility:** Compare the proposed ending with the starting advantage.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** line, position. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `bad-simplification.e.01` [shared] The trade with {move} looks tidy, but the resulting {endingType} is worse for this reason: {endingAssessment}. {best} keeps a better position.

**Analytical**
- `bad-simplification.a.01` [shared] The simplification {move} produces {endingType}; {endingContrast}.

**Uninterested**
- `bad-simplification.u.01` [shared] Not a good trade.
- `bad-simplification.u.02` [shared] Worse ending.

### `distant-opposition` · Distant opposition

**Eligibility:** Verify aligned kings, relevant odd-square opposition and equivalent resources.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, all-roots. **Voice:** Observational, playful or educational. **Status:** Needs stronger verification.

**Enthusiastic**
- `distant-opposition.e.01` [shared] {move} takes distant opposition. The kings are on {kingPositions}; {oppositionEffect}.

**Analytical**
- `distant-opposition.a.01` [shared] The king move {move} establishes distant opposition in the verified geometry {kingPositions}.

**Uninterested**
- `distant-opposition.u.01` [shared] Opposition.
- `distant-opposition.u.02` [shared] King opposition.

### `triangulation` · Triangulation

**Eligibility:** Verify the move sequence restores the position with the opposite side to move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `triangulation.e.01` [shared] {move} is part of the route {kingRouteLine}. It hands the move to the other side in the critical position.

**Analytical**
- `triangulation.a.01` [shared] The triangulation {kingRouteLine} changes the side to move in the relevant position, with {zugzwangReason}.

**Uninterested**
- `triangulation.u.01` [shared] Triangulation.
- `triangulation.u.02` [shared] Move order.

### `rook-ending` · Rook-and-pawn ending

**Eligibility:** Verify an exact ending or state the limits of the engine line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, tablebase. **Voice:** Observational, playful or educational. **Status:** Needs tablebase.

**Enthusiastic**
- `rook-ending.e.01` [shared] In this rook ending, {playedReason}.
- `rook-ending.e.02` [shared] {move} {boardAction}. {playedReason}.

**Analytical**
- `rook-ending.a.01` [shared] In the rook ending, {move} achieves {playedGoal}; {playedReason}.

**Uninterested**
- `rook-ending.u.01` [shared] Rook ending.
- `rook-ending.u.02` [shared] A rook move.

### `queen-ending` · Queen ending

**Eligibility:** Compare checks, shelter and pawn racing without assuming an exact result.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** checks, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `queen-ending.e.01` [shared] With {move}, {playedReason}.
- `queen-ending.e.02` [shared] {move} {boardAction}. {playedReason}.

**Analytical**
- `queen-ending.a.01` [shared] In the queen ending, {move} achieves {playedGoal}; {playedReason}.

**Uninterested**
- `queen-ending.u.01` [shared] Queen ending.
- `queen-ending.u.02` [shared] On we go.

### `minor-ending` · Minor-piece ending

**Eligibility:** Verify the bishop or knight’s access to both sides and the relevant pawn threats.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `minor-ending.e.01` [shared] The important detail in this ending: {playedReason}.
- `minor-ending.e.02` [shared] {move} {boardAction}. {playedReason}.

**Analytical**
- `minor-ending.a.01` [shared] In the minor-piece ending, {move} achieves {playedGoal}; {playedReason}.

**Uninterested**
- `minor-ending.u.01` [shared] Minor-piece ending.
- `minor-ending.u.02` [shared] Next.

### `opposite-bishops` · Opposite-coloured bishops

**Eligibility:** Verify square colours and a supported defensive block or winning plan.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, tablebase. **Voice:** Observational, playful or educational. **Status:** Needs tablebase.

**Enthusiastic**
- `opposite-bishops.e.01` [shared] {move} {playedAction}. The opposite-coloured bishops matter because {bishopColorEffect}.

**Analytical**
- `opposite-bishops.a.01` [shared] With opposite-coloured bishops, {move} achieves {playedGoal}; {bishopColorEffect}.

**Uninterested**
- `opposite-bishops.u.01` [shared] Opposite-coloured bishops.
- `opposite-bishops.u.02` [shared] Bishop ending.

### `basic-mate` · Basic theoretical mate

**Eligibility:** Verify exact material, actual board rules and the mating plan.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, tablebase. **Voice:** Observational, playful or educational. **Status:** Needs tablebase.

**Enthusiastic**
- `basic-mate.e.01` [shared] {move} {playedAction}, using {mateTechnique} to reduce the king's room. {nextMateIdea}.

**Analytical**
- `basic-mate.a.01` [shared] {move} advances the verified {mateTechnique} mating technique; {nextMateIdea}.

**Uninterested**
- `basic-mate.u.01` [shared] Closing in.
- `basic-mate.u.02` [shared] Mate technique.

### `technical-conversion` · Conversion efficiency

**Eligibility:** Separate slower mate distance from a changed theoretical outcome.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `technical-conversion.e.01` [shared] Good technique. {playedReason}.
- `technical-conversion.e.02` [shared] {move} {boardAction}. {playedReason}.

**Analytical**
- `technical-conversion.a.01` [shared] {move} retains the winning position by {playedMethod}; {playedReason}.

**Uninterested**
- `technical-conversion.u.01` [shared] Good technique.
- `technical-conversion.u.02` [shared] Keep going.

## 11. High-frequency personality and contextual overlays

### `pawn-lost-actual` · Actual uncompensated pawn capture

**Eligibility:** Selected move actually captures an enemy pawn; verified line shows net gain of one pawn and no adequate compensation. Do not fire on an earlier move that merely allows capture. Merge with pawn-win-actual into one event.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Your move: gain; opponent move: loss. **Status:** New proposed routing.

**Enthusiastic**
- `pawn-lost-actual.e.01` [shared] {move} wins the pawn on {captureSquare}.
- `pawn-lost-actual.e.02` [your; H] Yoink! A pawn for you on {captureSquare}.
- `pawn-lost-actual.e.03` [opponent; H] Zoinks. There goes your pawn on {captureSquare}.
- `pawn-lost-actual.e.04` [your] Nice, you pick up a pawn with {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `pawn-lost-actual.e.05` [opponent] They win your pawn with {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `pawn-lost-actual.e.06` [shared; H] One pawn has left the premises. {move}.

**Analytical**
- `pawn-lost-actual.a.01` [shared] {move} captures the pawn on {captureSquare}, yielding an uncompensated net pawn gain for {moverColor}.

**Uninterested**
- `pawn-lost-actual.u.01` [shared] Pawn gone.
- `pawn-lost-actual.u.02` [shared] One pawn.
- `pawn-lost-actual.u.03` [shared] Takes the pawn.
- `pawn-lost-actual.u.04` [shared] Yoink.


**Uninterested but Interested**
- `pawn-lost-actual.ubi.01` [your] Yoink! One pawn for you. A small but deeply satisfying transaction.
- `pawn-lost-actual.ubi.02` [opponent] There goes your pawn. I hadn't even had a chance to get attached to it.
- `pawn-lost-actual.ubi.03` [shared] One pawn has left the premises. A brief moment of silence, perhaps.

### `pawn-loss-threat` · Pawn loss available, not yet played

**Eligibility:** Selected move permits a profitable capture or forced net loss of a pawn in checked continuation; pawn has not yet been captured on the selected move.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover suffers. **Status:** New proposed routing.

**Enthusiastic**
- `pawn-loss-threat.e.01` [shared] The pawn on {victimSquare} is up for grabs with {captureReply}.
- `pawn-loss-threat.e.02` [your] Your pawn on {victimSquare} needs attention. They can win it with {captureReply}.
- `pawn-loss-threat.e.03` [opponent] You can take their pawn on {victimSquare} with {captureReply}.

**Analytical**
- `pawn-loss-threat.a.01` [shared] {move} permits the profitable capture {captureReply} of the pawn on {victimSquare}.

**Uninterested**
- `pawn-loss-threat.u.01` [shared] Pawn’s vulnerable.
- `pawn-loss-threat.u.02` [shared] Could lose a pawn.

### `queen-lost-actual` · Actual uncompensated queen loss

**Eligibility:** Selected move actually captures enemy queen, without a comparable return or compensation in verified continuation. Exclude equal queen trades and sound sacrifices.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Capturer benefits. **Status:** New proposed routing.

**Enthusiastic**
- `queen-lost-actual.e.01` [shared] {move} wins the queen on {captureSquare}.
- `queen-lost-actual.e.02` [your] You got the queen! Nice work.
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `queen-lost-actual.e.03` [opponent] They’ve taken your queen on {captureSquare}.
- `queen-lost-actual.e.04` [your; H] Quite the souvenir. You win their queen with {move}.
- `queen-lost-actual.e.05` [opponent] {move} takes your queen, and there is no adequate return.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `queen-lost-actual.e.06` [shared] {moverColor} wins the queen with {move}.

**Analytical**
- `queen-lost-actual.a.01` [shared] {move} captures the queen on {captureSquare}, with no adequate return or compensation in the checked line.

**Uninterested**
- `queen-lost-actual.u.01` [shared] Queen gone.
- `queen-lost-actual.u.02` [shared] That’s the queen.
- `queen-lost-actual.u.03` [shared] One queen fewer.


**Uninterested but Interested**
- `queen-lost-actual.ubi.01` [your] You've picked up the {capturedPiece}! Now this is the sort of thing I like to see.
- `queen-lost-actual.ubi.02` [opponent] And there goes your {capturedPiece}. That was a rather expensive turn of events.
- `queen-lost-actual.ubi.03` [shared] A {capturedPiece} has left the board. I think that deserves slightly more than a shrug.

### `minor-lost-actual` · Actual uncompensated minor-piece loss

**Eligibility:** Selected move actually captures enemy bishop or knight and checked line confirms uncompensated net loss for its owner.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Capturer benefits. **Status:** New proposed routing.

**Enthusiastic**
- `minor-lost-actual.e.01` [shared] {move} wins the {capturedPiece} on {captureSquare}.
- `minor-lost-actual.e.02` [your] Nice! You pick up the {capturedPiece} with {move}.
- `minor-lost-actual.e.03` [opponent] There goes your {capturedPiece} on {captureSquare}.
- `minor-lost-actual.e.04` [your; H] A {capturedPiece} for the collection. {move}.
- `minor-lost-actual.e.05` [opponent] They take your {capturedPiece} with {move}.
- `minor-lost-actual.e.06` [shared] The {capturedPiece} on {captureSquare} is gone, with nothing adequate coming back.

**Analytical**
- `minor-lost-actual.a.01` [shared] {move} captures the {capturedPiece} on {captureSquare}, producing an uncompensated net gain.

**Uninterested**
- `minor-lost-actual.u.01` [shared] Piece gone.
- `minor-lost-actual.u.02` [shared] There goes a piece.
- `minor-lost-actual.u.03` [shared] A {capturedPiece}.


**Uninterested but Interested**
- `minor-lost-actual.ubi.01` [your] You've picked up the {capturedPiece}! Now this is the sort of thing I like to see.
- `minor-lost-actual.ubi.02` [opponent] And there goes your {capturedPiece}. That was a rather expensive turn of events.
- `minor-lost-actual.ubi.03` [shared] A {capturedPiece} has left the board. I think that deserves slightly more than a shrug.

### `many-good-options` · Many good choices, but not this one

**Eligibility:** At least three distinct legal alternatives other than played move pass same-depth quality threshold; played move meaningfully inferior. Not a unique-move position.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover errs. **Status:** New proposed routing.

**Enthusiastic**
- `many-good-options.e.01` [shared] {move} is the weaker choice here. {goodMoves} all meet the standard needed here, and {best} would {bestBenefit}.

**Analytical**
- `many-good-options.a.01` [shared] At least three alternatives ({goodMoves}) are acceptable; {move} is meaningfully inferior, with {best} achieving {bestBenefit}.

**Uninterested**
- `many-good-options.u.01` [shared] Plenty of better moves.
- `many-good-options.u.02` [shared] Not the one.
- `many-good-options.u.03` [shared] {best} was better.


**Uninterested but Interested**
- `many-good-options.ubi.01` [shared] Several good choices. How unusually accommodating of the position.

### `winning-routine` · Routine move while winning

**Eligibility:** Before and after, mover is winning by configured reliable outcome band; grade Best/Excellent/Good or routine accurate mate progression; no salient tactic or material event.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover benefits. **Status:** New proposed routing.

**Enthusiastic**
- `winning-routine.e.01` [shared] {move} {boardAction}. Still winning.
- `winning-routine.e.02` [your] You're still winning. {move} is fine.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `winning-routine.e.03` [opponent] They're keeping the advantage with {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `winning-routine.e.04` [shared; H; quiet-deadpan] {move}. No need for a grand production when you're ahead.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `winning-routine.e.05` [shared] {playedReason}. Keep it simple.
- `winning-routine.e.06` [shared] {move} {boardAction}.
- `winning-routine.e.07` [shared] The advantage is still there. Carry on.
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `winning-routine.e.08` [shared; H; quiet-deadpan] {move}. Winning positions occasionally require actual moves.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `winning-routine.e.09` [shared; H; quiet-deadpan] {move}. The advantage remains; no heroics required.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `winning-routine.a.01` [shared] {move} {playedAction}; the evaluation remains in the winning band for {moverColor}.

**Uninterested**
- `winning-routine.u.01` [shared] Still winning.
- `winning-routine.u.02` [shared] Carry on.
- `winning-routine.u.03` [shared] No need to fuss.
- `winning-routine.u.04` [shared] Fine.
- `winning-routine.u.05` [shared] On we go.
- `winning-routine.u.06` [shared] {move}. Still ahead.


**Uninterested but Interested**
- `winning-routine.ubi.01` [shared] Still winning. I'm quite happy to watch this without an accompanying lecture.
- `winning-routine.ubi.02` [shared] The advantage remains. Nothing particularly dramatic, which is probably for the best.

### `equal-routine` · Routine move while equal

**Eligibility:** Before and after roughly equal; acceptable grade; stable search; no salient event.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Neutral. **Status:** New proposed routing.

**Enthusiastic**
- `equal-routine.e.01` [shared] {move} {boardAction}. Still level.
- `equal-routine.e.02` [shared] {move}. Nothing much changes in the balance.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `equal-routine.e.03` [shared] {boardAction}. Plenty of game left.
- `equal-routine.e.04` [shared; H; quiet-deadpan] The position remains stubbornly undecided. {move}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `equal-routine.e.05` [shared] {move} {boardAction}.
- `equal-routine.e.06` [shared; H; quiet-deadpan] {move}. Neither side has been particularly cooperative about losing.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `equal-routine.a.01` [shared] {move} {playedAction}; the position remains approximately equal.

**Uninterested**
- `equal-routine.u.01` [shared] Still level.
- `equal-routine.u.02` [shared] Nothing much changes.
- `equal-routine.u.03` [shared] Even.
- `equal-routine.u.04` [shared] Onward.
- `equal-routine.u.05` [shared] A move, then.


**Uninterested but Interested**
- `equal-routine.ubi.01` [shared] Still level. The plot remains stubbornly undecided.
- `equal-routine.ubi.02` [shared] Neither side has pulled away here. I suppose we'll keep watching.

### `losing-best` · Best move in a lost position

**Eligibility:** Mover already losing with best play and remains losing; grade Best or Excellent, no stronger story; avoid claiming forced loss on centipawn estimate alone.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover resists. **Status:** New proposed routing.

**Enthusiastic**
- `losing-best.e.01` [shared] {move} {boardAction}. It's still a tough position, but this gives the best resistance.
- `losing-best.e.02` [your] Good resistance with {move}. Keep making them work for it.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `losing-best.e.03` [opponent] {move} is their best resistance here. Don't rush the conversion.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `losing-best.a.01` [shared] {move} {playedAction}; the losing evaluation persists despite accurate play.

**Uninterested**
- `losing-best.u.01` [shared] Still difficult.
- `losing-best.u.02` [shared] Best resistance.
- `losing-best.u.03` [shared] Keep going.

### `winning-but-error` · Inferior move but still winning

**Eligibility:** Mover remains winning despite meaningful evaluation loss; grade Inaccuracy/Mistake/Blunder as supported; no lost win.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover errs. **Status:** New proposed routing.

**Enthusiastic**
- `winning-but-error.e.01` [shared] {move} gives up some advantage through {reply}. Still winning, but {best} would {bestBenefit}.

**Analytical**
- `winning-but-error.a.01` [shared] {move} incurs an evaluation loss while retaining a winning band; {reply} would {replyBenefit}.

**Uninterested**
- `winning-but-error.u.01` [shared] Still winning, but worse.
- `winning-but-error.u.02` [shared] A slip while ahead.


**Uninterested but Interested**
- `winning-but-error.ubi.01` [your] You're still winning, but I would prefer not to test how much of the advantage we can donate.
- `winning-but-error.ubi.02` [opponent] They're still ahead despite that error. A little more generosity would be appreciated.

### `losing-but-error` · Inferior move while already losing

**Eligibility:** Mover was losing, remains losing, and reliable comparison shows a meaningful further loss.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover errs. **Status:** New proposed routing.

**Enthusiastic**
- `losing-but-error.e.01` [shared] {move} makes the defence harder: {reply} {replyAction}. {best} would {bestBenefit}.

**Analytical**
- `losing-but-error.a.01` [shared] Already losing, {moverColor} concedes further advantage with {move}; {reply} would {replyBenefit}.

**Uninterested**
- `losing-but-error.u.01` [shared] Makes it harder.
- `losing-but-error.u.02` [shared] Not helping.

### `quiet-endgame-best` · Quiet accurate endgame move

**Eligibility:** Verified endgame phase; Best/Excellent; no capture, check, promotion, material swing, forced-mate transition or salient motif.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover plays well. **Status:** New proposed routing.

**Enthusiastic**
- `quiet-endgame-best.e.01` [shared] {move} {boardAction}. Carry on.
- `quiet-endgame-best.e.02` [shared] {playedReason}. Nicely handled.
- `quiet-endgame-best.e.03` [shared; H; quiet-deadpan] No fireworks. Just {move}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `quiet-endgame-best.e.04` [shared; H; quiet-deadpan] The {movingPiece} has relocated to {dest}. The endgame continues its thrilling administrative work.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `quiet-endgame-best.e.05` [shared] {move}. The {movingPiece} moves to {dest}.
- `quiet-endgame-best.e.06` [shared; H; quiet-deadpan] {move}. A perfectly uneventful endgame turn.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `quiet-endgame-best.e.07` [shared; H; quiet-deadpan] {move}. Some endgame moves are rather less cinematic than others.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `quiet-endgame-best.e.08` [shared; H; quiet-deadpan] {move}. A small item of endgame business.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `quiet-endgame-best.a.01` [shared] The quiet endgame move {move} achieves {playedGoal}; {playedReason}.

**Uninterested**
- `quiet-endgame-best.u.01` [shared] Yep.
- `quiet-endgame-best.u.02` [shared] Fine.
- `quiet-endgame-best.u.03` [shared] That works.
- `quiet-endgame-best.u.04` [shared] Good. Next.
- `quiet-endgame-best.u.05` [shared] {move}.
- `quiet-endgame-best.u.06` [shared] Nothing to add.
- `quiet-endgame-best.u.07` [shared] Pretty straightforward.
- `quiet-endgame-best.u.08` [shared] Carry on.


**Uninterested but Interested**
- `quiet-endgame-best.ubi.01` [shared] {move}. A very pleasant move for those of us who enjoy watching pieces change addresses.
- `quiet-endgame-best.ubi.02` [shared] Not exactly the stuff of a movie trailer, but I am still here.
- `quiet-endgame-best.ubi.03` [shared] The {movingPiece} has gone from {from} to {dest}. I trust the journey was pleasant.
- `quiet-endgame-best.ubi.04` [shared] I'm not going to pretend that every turn is a major cultural event. On we go.
- `quiet-endgame-best.ubi.05` [shared] Well, something moved. I was beginning to wonder whether we'd paused the recording.
- `quiet-endgame-best.ubi.06` [shared] A modest little chapter in the continuing saga of these thirty-two starting pieces.

## 12. Additional everyday situations and outcome transitions

### `check-only` · Ordinary check

**Eligibility:** Selected move gives legal check, not mate; no verified stronger tactic or claim of material gain.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `check-only.e.01` [shared] {move} checks the king.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `check-only.e.02` [shared] Check from {checkerSquare}. Now what's the answer?
- `check-only.e.03` [shared; H] The king has received a notification. {move}.
- `check-only.e.04` [shared; H] A small interruption to the king's afternoon: {move}.

**Analytical**
- `check-only.a.01` [shared] {move} gives check by {checker} on {checkerSquare}; no additional tactical gain is established.

**Uninterested**
- `check-only.u.01` [shared] Check.
- `check-only.u.02` [shared] King’s in check.
- `check-only.u.03` [shared] A check, then.


**Uninterested but Interested**
- `check-only.ubi.01` [shared] Check! The king has been informed of a scheduling problem.
- `check-only.ubi.02` [shared] {move}. A polite but legally binding request for the king to respond.

### `check-evasion` · Ordinary legal check evasion

**Eligibility:** Mover was in check and now legally escapes; more than one legal response; no stronger motif.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `check-evasion.e.01` [shared] {move} answers the check by {evasionMethod}.
- `check-evasion.e.02` [shared] Out of check with {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `check-evasion.e.03` [shared; H] Check dealt with. Back to our regularly scheduled chess.
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism.
- `check-evasion.e.04` [shared] {move}. The king is out of check.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `check-evasion.a.01` [shared] {move} legally resolves the check from {checker} by {evasionMethod}.

**Uninterested**
- `check-evasion.u.01` [shared] Out of check.
- `check-evasion.u.02` [shared] Check dealt with.
- `check-evasion.u.03` [shared] On we go.


**Uninterested but Interested**
- `check-evasion.ubi.01` [shared] And the check has been answered. The king can resume its other appointments.
- `check-evasion.ubi.02` [shared] {move}. That particular check has been dealt with.

### `rook-won-actual` · Actual uncompensated rook capture

**Eligibility:** Selected move captures enemy rook; verified net rook-value gain without adequate compensation; no equal trade.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `rook-won-actual.e.01` [shared] {move} wins the rook on {captureSquare}.
- `rook-won-actual.e.02` [your] A rook for you! {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `rook-won-actual.e.03` [opponent] There goes your rook on {captureSquare}.
- `rook-won-actual.e.04` [shared; H] One rook fewer on the board. {move} wins it.
- `rook-won-actual.e.05` [shared] {moverColor} picks up the rook with {move}.

**Analytical**
- `rook-won-actual.a.01` [shared] {move} captures a rook on {captureSquare} without adequate compensation for {otherColor}.

**Uninterested**
- `rook-won-actual.u.01` [shared] Rook gone.
- `rook-won-actual.u.02` [shared] Takes the rook.
- `rook-won-actual.u.03` [shared] A whole rook.

### `queen-hang` · Queen left available

**Eligibility:** Selected move allows profitable queen capture or forced queen loss; not yet captured; no adequate compensation.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `queen-hang.e.01` [shared] {move} leaves the queen on {victimSquare} hanging to {captureReply}.
- `queen-hang.e.02` [your] Your queen! After {move}, they can win it with {captureReply}.
- `queen-hang.e.03` [opponent] Look at {captureReply}. Their queen on {victimSquare} is available.
- `queen-hang.e.04` [your] Before moving, check whether your queen still has protection. {captureReply} wins it here.

**Analytical**
- `queen-hang.a.01` [shared] {move} permits uncompensated queen loss through {captureReply}.

**Uninterested**
- `queen-hang.u.01` [shared] Queen’s hanging.
- `queen-hang.u.02` [shared] Watch the queen.
- `queen-hang.u.03` [shared] {captureReply} wins the queen.


**Uninterested but Interested**
- `queen-hang.ubi.01` [your] You've left material available to take. I was under the impression we were trying to keep our pieces.
- `queen-hang.ubi.02` [opponent] They've left something hanging. Please accept this opportunity before they change their mind.
- `queen-hang.ubi.03` [shared] {move}. Apparently the protection arrangements were somewhat inadequate.

### `rook-hang` · Rook left available

**Eligibility:** Selected move allows profitable rook capture; no compensation; not yet captured.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `rook-hang.e.01` [shared] {move} hangs the rook on {victimSquare} to {captureReply}.
- `rook-hang.e.02` [your] Watch the rook on {victimSquare}. They can win it with {captureReply}.
- `rook-hang.e.03` [opponent] Their rook is hanging on {victimSquare}. {captureReply} wins it.

**Analytical**
- `rook-hang.a.01` [shared] After {move}, {captureReply} wins the rook on {victimSquare} without adequate compensation.

**Uninterested**
- `rook-hang.u.01` [shared] Rook’s hanging.
- `rook-hang.u.02` [shared] Rook in trouble.


**Uninterested but Interested**
- `rook-hang.ubi.01` [your] You've left material available to take. I was under the impression we were trying to keep our pieces.
- `rook-hang.ubi.02` [opponent] They've left something hanging. Please accept this opportunity before they change their mind.
- `rook-hang.ubi.03` [shared] {move}. Apparently the protection arrangements were somewhat inadequate.

### `missed-free-piece` · Missed material win

**Eligibility:** Preferred move wins uncompensated material; selected move fails to retain that opportunity.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `missed-free-piece.e.01` [shared] {best} could have won {target} through {bestLine}. {move} leaves that material opportunity unused.

**Analytical**
- `missed-free-piece.a.01` [shared] The legal alternative {best} wins uncompensated {target}; {move} misses the gain.

**Uninterested**
- `missed-free-piece.u.01` [shared] Missed it.
- `missed-free-piece.u.02` [shared] There was a chance.
- `missed-free-piece.u.03` [shared] Should’ve played {best}.
- `missed-free-piece.u.04` [shared] Opportunity gone.
- `missed-free-piece.u.05` [shared] Ah well.


**Uninterested but Interested**
- `missed-free-piece.ubi.01` [your] There was material available for you to take. Instead we have decided to leave it in the shop.
- `missed-free-piece.ubi.02` [your] {best} would have picked something up. We apparently aren't accepting deliveries today.
- `missed-free-piece.ubi.03` [opponent] They could have taken material and didn't. How unexpectedly considerate.

### `mate-still-winning` · Forced mate disappears but mover still winning

**Eligibility:** Before selected move mover had reliable forced mate; after no reliable mate score but position remains winning; no assumption mate impossible.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `mate-still-winning.e.01` [shared] T
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.02` [shared] h
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.03` [shared] e
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.04` [shared]  
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.05` [shared] f
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.06` [shared] o
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.07` [shared] r
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.08` [shared] c
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.10` [shared] d
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.12` [shared] m
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.13` [shared] a
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.14` [shared] t
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.17` [shared] i
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.18` [shared] s
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.20` [shared] g
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.22` [shared] n
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.31` [shared] {
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.34` [shared] v
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.36` [shared] }
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.37` [shared] ,
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.39` [shared] b
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.40` [shared] u
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.47` [shared] w
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `mate-still-winning.e.72` [shared] .
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `mate-still-winning.a.01` [shared] After {move}, the prior forced mate is no longer established, but the evaluation remains winning.

**Uninterested**
- `mate-still-winning.u.01` [shared] Missed the mate.
- `mate-still-winning.u.02` [shared] Mate slipped away.
- `mate-still-winning.u.03` [shared] Could’ve finished it.
- `mate-still-winning.u.04` [shared] {best} was mate.

### `mate-distance-shorter` · Mating route gets shorter

**Eligibility:** Comparable reliable mate scores show a shorter mate for mover after accounting for consumed move; distinguish defender error.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `mate-distance-shorter.e.01` [shared] {move} finds a faster finish than the earlier route. The new line is {playedLine}.

**Analytical**
- `mate-distance-shorter.a.01` [shared] The verified mate distance for {moverColor} shortens from {expectedRootMateDistance} to {playedRootMateDistance}, measured from the same root.

**Uninterested**
- `mate-distance-shorter.u.01` [shared] Quicker finish.
- `mate-distance-shorter.u.02` [shared] Closer to mate.

### `defender-mate-resist` · Best resistance against forced mate

**Eligibility:** Mover faces forced mate before and after; selected move among longest verified legal resistance routes.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `defender-mate-resist.e.01` [shared] {move} {playedAction}. Mate remains forced, but this is among the longest available defences.

**Analytical**
- `defender-mate-resist.a.01` [shared] {move} provides maximal verified resistance against the forced mate; {otherColor} retains mate in {afterMateDistance}.

**Uninterested**
- `defender-mate-resist.u.01` [shared] Still getting mated.
- `defender-mate-resist.u.02` [shared] Best resistance.

### `defender-mate-shortens` · Defender hastens own forced loss

**Eligibility:** Mover faces forced mate and selected move gives attacker shorter mate than best resistance, with comparable distances.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `defender-mate-shortens.e.01` [shared] {move} allows a quicker finish starting with {reply}. {best} would have offered longer resistance, though not a save.

**Analytical**
- `defender-mate-shortens.a.01` [shared] {move} reduces the attacker’s mate distance compared with the best resistance {best}; {reply} starts the shorter line.

**Uninterested**
- `defender-mate-shortens.u.01` [shared] Mate arrives sooner.
- `defender-mate-shortens.u.02` [shared] Shorter finish now.

### `winning-to-losing` · Winning position becomes losing

**Eligibility:** Reliable outcome flips from mover winning to mover losing; use Catastrophe only under its separate confirmed grade rule.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `winning-to-losing.e.01` [shared] {move} turns a winning position into a losing one. The problem is {reply}: {replyOutcome}.

**Analytical**
- `winning-to-losing.a.01` [shared] The mover-relative outcome changes from winning to losing after {move}; {reply} would {replyBenefit}.

**Uninterested**
- `winning-to-losing.u.01` [shared] Big swing.
- `winning-to-losing.u.02` [shared] That changes things.
- `winning-to-losing.u.03` [shared] Well, that’s costly.


**Uninterested but Interested**
- `winning-to-losing.ubi.01` [your] That is a spectacularly unfortunate change of direction. Can we please stop making the position worse?
- `winning-to-losing.ubi.02` [opponent] Their position has gone rather dramatically downhill. I am finding this game considerably more enjoyable.

### `equal-to-losing` · Equal position becomes losing

**Eligibility:** Reliable evaluation changes from equal to mover losing; no required mate proof.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `equal-to-losing.e.01` [shared] {move} breaks the balance. {reply} would {replyBenefit}; {best} would {bestBenefit}.

**Analytical**
- `equal-to-losing.a.01` [shared] The position changes from approximately equal to losing for {moverColor}; {reply} would {replyBenefit}.

**Uninterested**
- `equal-to-losing.u.01` [shared] Big swing.
- `equal-to-losing.u.02` [shared] That changes things.
- `equal-to-losing.u.03` [shared] Well, that’s costly.


**Uninterested but Interested**
- `equal-to-losing.ubi.01` [your] That is a spectacularly unfortunate change of direction. Can we please stop making the position worse?
- `equal-to-losing.ubi.02` [opponent] Their position has gone rather dramatically downhill. I am finding this game considerably more enjoyable.

### `losing-to-equal` · Losing position recovers to equal

**Eligibility:** The mover was losing before the preceding opponent error; that error creates an equalising resource and selected move successfully exploits it, retaining equality. Do not attribute the entire swing to the selected move.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `losing-to-equal.e.01` [shared] {previousMove} offered a way back into the game, and {move} takes it by {playedMethod}. The position is level again.

**Analytical**
- `losing-to-equal.a.01` [shared] After {previousMove} created an equalising resource, {move} retains equality by {playedMethod}.

**Uninterested**
- `losing-to-equal.u.01` [shared] Back in it.
- `losing-to-equal.u.02` [shared] Nice save.
- `losing-to-equal.u.03` [shared] Level again.


**Uninterested but Interested**
- `losing-to-equal.ubi.01` [shared] Well, the story has certainly changed. I was not expecting that development.
- `losing-to-equal.ubi.02` [shared] Quite a change of fortune there. Suddenly I'm paying a lot more attention.

### `losing-to-winning` · Losing position becomes winning

**Eligibility:** The mover was losing before the preceding opponent error; that error creates a winning chance and selected move successfully exploits it. Confirm winning evaluation after selected move. Attribute the initial swing to the previous error, not the selected reply.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `losing-to-winning.e.01` [shared] {previousMove} changed the game, and {move} capitalises on it: {playedReason}. The former losing side now has the winning edge.

**Analytical**
- `losing-to-winning.a.01` [shared] {previousMove} created the winning resource; {move} exploits it, retaining a winning evaluation for {moverColor}.

**Uninterested**
- `losing-to-winning.u.01` [shared] Quite a turnaround.
- `losing-to-winning.u.02` [shared] Now winning.
- `losing-to-winning.u.03` [shared] Things have changed.


**Uninterested but Interested**
- `losing-to-winning.ubi.01` [shared] Well, the story has certainly changed. I was not expecting that development.
- `losing-to-winning.ubi.02` [shared] Quite a change of fortune there. Suddenly I'm paying a lot more attention.

### `opening-exit` · First move outside opening book

**Eligibility:** Book matched previous position/moves; selected legal move not in configured book; not inherently inaccurate.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `opening-exit.e.01` [shared] {move} takes us out of the opening book. {boardAction}.
- `opening-exit.e.02` [shared; H; quiet-deadpan] The book closes here. {move}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `opening-exit.e.03` [shared] {move}. We're out of theory now; let's see what the position offers.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `opening-exit.a.01` [shared] {move} is outside the matched opening-book continuation; it {boardAction}.

**Uninterested**
- `opening-exit.u.01` [shared] Out of book.
- `opening-exit.u.02` [shared] Theory ends here.
- `opening-exit.u.03` [shared] On our own now.

### `promotion-quiet` · Routine safe promotion

**Eligibility:** Actual promotion, no immediate mate, decisive newly created threat or material loss; chosen piece supported by evaluation.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `promotion-quiet.e.01` [shared] A new {promotionPiece} on {dest}.
- `promotion-quiet.e.02` [shared] The pawn on {from} has made it: {move}.
- `promotion-quiet.e.03` [shared; H] The pawn has earned a promotion. A {promotionPiece} on {dest}.

**Analytical**
- `promotion-quiet.a.01` [shared] {move} promotes the pawn to a {promotionPiece} on {dest}.

**Uninterested**
- `promotion-quiet.u.01` [shared] Promotes.
- `promotion-quiet.u.02` [shared] New {promotionPiece}.
- `promotion-quiet.u.03` [shared] Pawn’s made it.


**Uninterested but Interested**
- `promotion-quiet.ubi.01` [shared] Promotion! A pawn has received a rather significant career upgrade.
- `promotion-quiet.ubi.02` [shared] From pawn to {promotionPiece}. An impressive career trajectory, frankly.
- `promotion-quiet.ubi.03` [shared] A promotion on the board. Finally, some good news for the pawn industry.

### `safe-trade-while-ahead` · Even exchange with advantage preserved

**Eligibility:** Even material exchange confirmed; mover winning before and after; simplifies without conceding relevant advantage.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `safe-trade-while-ahead.e.01` [shared] An even exchange with {move}, keeping the winning advantage.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `safe-trade-while-ahead.e.02` [shared] {move} starts the trade {tradeLine}. Less material, same winning advantage.

**Analytical**
- `safe-trade-while-ahead.a.01` [shared] The exchange {tradeLine} initiated by {move} is materially even and retains the winning evaluation.

**Uninterested**
- `safe-trade-while-ahead.u.01` [shared] Simplifies.
- `safe-trade-while-ahead.u.02` [shared] Trading down.
- `safe-trade-while-ahead.u.03` [shared] Less to deal with.

### `ordinary-recapture` · Ordinary recapture

**Eligibility:** Selected move recaptures on same square as previous capture; no special tactic or net-material assertion unless verified.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `ordinary-recapture.e.01` [shared] {move} takes back on {captureSquare}.
- `ordinary-recapture.e.02` [shared] Recapture on {captureSquare}. On we go.
- `ordinary-recapture.e.03` [shared; H; quiet-deadpan] And back comes the material. {move} recaptures on {captureSquare}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `ordinary-recapture.e.04` [shared] {move}. A straightforward recapture.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `ordinary-recapture.e.05` [shared; H; quiet-deadpan] {move}. Apparently we’re exchanging things today.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Routine recapture; no significant material loss or tactical surprise.
- `ordinary-recapture.e.06` [shared] Takes back on {captureSquare}; the same square as before.

**Analytical**
- `ordinary-recapture.a.01` [shared] {move} recaptures {capturedTarget} on the previous capture square, {captureSquare}.

**Uninterested**
- `ordinary-recapture.u.01` [shared] Takes back.
- `ordinary-recapture.u.02` [shared] Recapture.
- `ordinary-recapture.u.03` [shared] Back it comes.


**Uninterested but Interested**
- `ordinary-recapture.ubi.01` [shared] A trade. The pieces have agreed to leave together. How civilised.
- `ordinary-recapture.ubi.02` [shared] Well, a piece comes off and another goes with it. Back to the game, then.

### `only-good-not-forced` · Only strong move found, not only legal

**Eligibility:** At least two legal moves; exactly one passes quality threshold among exhaustive or adequately proven candidates; do not claim forced win/draw unless verified.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `only-good-not-forced.e.01` [shared] {move} is the only good move here. {badAlternative} would allow {badOutcome}.
- `only-good-not-forced.e.02` [shared] Other moves are legal, but only {move} works. {playedReason}.

**Analytical**
- `only-good-not-forced.a.01` [shared] Among the verified legal alternatives, only {move} is acceptable; {badAlternative} fails because {badReason}.

**Uninterested**
- `only-good-not-forced.u.01` [shared] Only good move.
- `only-good-not-forced.u.02` [shared] {move}. Only one that works.
- `only-good-not-forced.u.03` [shared] Had to find that.
- `only-good-not-forced.u.04` [shared] Good find.

### `quiet-defence` · Quiet defensive move

**Eligibility:** Verified defensive purpose without forcing check/capture; no unsupported claim of unique move.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `quiet-defence.e.01` [shared] {move} isn't a check or capture, but it stops {oldThreat} by {playedMethod}.

**Analytical**
- `quiet-defence.a.01` [shared] The quiet defensive move {move} prevents {oldThreat}; {playedReason}.

**Uninterested**
- `quiet-defence.u.01` [shared] Stops the threat.
- `quiet-defence.u.02` [shared] That’ll defend it.
- `quiet-defence.u.03` [shared] Danger dealt with.

### `resignation` · Game ends by resignation

**Eligibility:** PGN termination explicitly confirms resigning side; selected move is final recorded move; identify actual resigning player, not inferred from eval. The resigning side need not be the last mover.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `resignation.e.01` [shared] {move} is where the game ends. {resigningColor} resigns.
- `resignation.e.02` [shared] And that is the last move: {move}. {resigningColor} resigned.
- `resignation.e.03` [shared] {resigningColor} resigned after {move}. {finalContext}.

**Analytical**
- `resignation.a.01` [shared] The game terminates by resignation of {resigningColor} after {move}; result {result}.

**Uninterested**
- `resignation.u.01` [shared] {resigningColor} resigned.
- `resignation.u.02` [shared] That’s that. {resigningColor} resigned.
- `resignation.u.03` [shared] Game over. Resignation.


**Uninterested but Interested**
- `resignation.ubi.01` [shared] {resigningColor} resigns. Well, somebody has decided they've had quite enough chess for one day.
- `resignation.ubi.02` [shared] And that's the end: {resigningColor} has resigned. No further board drama required.

## 13. Grade-only fallback when specific reasons are unavailable

### `grade-only-brilliant` · Brilliant without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-brilliant.e.01` [shared] What a find, {move}!
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `grade-only-brilliant.e.02` [shared] {move} {boardAction}. That deserves a second look.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.

**Analytical**
- `grade-only-brilliant.a.01` [shared] {move} {boardAction}; Brilliant classification, mechanism unconfirmed.

**Uninterested**
- `grade-only-brilliant.u.01` [shared] Nice.
- `grade-only-brilliant.u.02` [shared] Fancy.
- `grade-only-brilliant.u.03` [shared] Quite a move.
- `grade-only-brilliant.u.04` [shared] Not bad at all.
- `grade-only-brilliant.u.05` [shared] Well found.
- `grade-only-brilliant.u.06` [shared] {move}. Interesting.


**Uninterested but Interested**
- `grade-only-brilliant.ubi.01` [your] Brilliant! I don't know what it does, but it was really good!
- `grade-only-brilliant.ubi.02` [opponent] Brilliant from them. That's inconvenient. I was hoping they'd be less talented today.
- `grade-only-brilliant.ubi.03` [shared] {move}! Apparently something absolutely wonderful has happened. Excellent.
- `grade-only-brilliant.ubi.04` [your] Look at you! A brilliant move! I shall be taking absolutely none of the credit. Well, perhaps a little.
- `grade-only-brilliant.ubi.05` [opponent] Well, that was spectacular. Could they kindly do something less impressive next time?
- `grade-only-brilliant.ubi.06` [your] That gets an exclamation mark from me. Several, actually. I don't have a technical explanation, but I'm delighted.
- `grade-only-brilliant.ubi.07` [shared] A brilliant move. I intend to enjoy it without turning this into a seminar.

### `grade-only-great` · Great without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-great.e.01` [shared] Nice find! {move}.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `grade-only-great.e.02` [shared] {move} {boardAction}. A particularly important choice.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.

**Analytical**
- `grade-only-great.a.02` [shared] {move} {boardAction}; Great classification. Neither a causal explanation nor uniqueness is established.

**Uninterested**
- `grade-only-great.u.01` [shared] Good find.
- `grade-only-great.u.02` [shared] Nice one.
- `grade-only-great.u.03` [shared] That was important.
- `grade-only-great.u.04` [shared] Well spotted.
- `grade-only-great.u.05` [shared] {move}. Good.


**Uninterested but Interested**
- `grade-only-great.ubi.01` [your] Great move! See, this is why I haven't given up on this game.
- `grade-only-great.ubi.02` [opponent] That's great from them. Unfortunately, their success is not particularly convenient for us.
- `grade-only-great.ubi.03` [shared] {move}! Something rather important has gone right. I'm happy to leave it there.
- `grade-only-great.ubi.04` [your] Now that's more like it. Can we have a few more of those, please?
- `grade-only-great.ubi.05` [opponent] Well played by them. I was rather enjoying the possibility of them getting it wrong.

### `grade-only-best` · Best without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Best. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-best.e.01` [shared] {move}. Good choice.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `grade-only-best.e.02` [shared] {move} {boardAction}.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `grade-only-best.e.03` [shared] Yep, {move} works.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation. Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `grade-only-best.a.01` [shared] {move} {boardAction}; classified Best.

**Uninterested**
- `grade-only-best.u.01` [shared] Yep.
- `grade-only-best.u.02` [shared] Fine.
- `grade-only-best.u.03` [shared] That works.
- `grade-only-best.u.04` [shared] Good. Next.
- `grade-only-best.u.05` [shared] {move}.
- `grade-only-best.u.06` [shared] Nothing to add.
- `grade-only-best.u.07` [shared] Pretty straightforward.
- `grade-only-best.u.08` [shared] Carry on.


**Uninterested but Interested**
- `grade-only-best.ubi.01` [your] Yes! That's the move. I have no desire to complicate this lovely moment with an explanation.
- `grade-only-best.ubi.02` [opponent] Good move from them. Well, fine. We can't have everything.
- `grade-only-best.ubi.03` [shared] {move}. Very nice indeed. Shall we see what happens next?
- `grade-only-best.ubi.04` [your] I like that. Not enough to write an essay about it, but I like it.
- `grade-only-best.ubi.05` [shared] Excellent business. A perfectly agreeable turn of events.
- `grade-only-best.ubi.06` [your] Correct! No need to summon a committee about it.

### `grade-only-excellent` · Excellent without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Excellent. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-excellent.e.01` [shared] {move}. Nicely played.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `grade-only-excellent.e.02` [shared] {move} {boardAction}. Very close to best.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `grade-only-excellent.e.03` [shared] {move} is fine. {best} is a little stronger.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established. Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.

**Analytical**
- `grade-only-excellent.a.02` [shared] {move} {boardAction}; classified Excellent.

**Uninterested**
- `grade-only-excellent.u.01` [shared] Not bad.
- `grade-only-excellent.u.02` [shared] Pretty good.
- `grade-only-excellent.u.03` [shared] Close enough.
- `grade-only-excellent.u.04` [shared] That’ll do nicely.
- `grade-only-excellent.u.05` [shared] {move}. Fine.


**Uninterested but Interested**
- `grade-only-excellent.ubi.01` [your] Excellent! We can have a small celebration and get on with our lives.
- `grade-only-excellent.ubi.02` [opponent] They've played that rather well. I suppose we have to acknowledge these things.
- `grade-only-excellent.ubi.03` [shared] {move}. Lovely. I'm not going to ruin it by being pedantic.
- `grade-only-excellent.ubi.04` [your] That's very good. I'm not handing out extra homework over this one.

### `grade-only-good` · Good without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Good. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-good.e.01` [shared] {move}. That’ll do.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `grade-only-good.e.02` [shared] {move} {boardAction}.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `grade-only-good.e.03` [shared] {move} works, though I’d look at {best}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established. Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.

**Analytical**
- `grade-only-good.a.02` [shared] {move} {boardAction}; classified Good.

**Uninterested**
- `grade-only-good.u.01` [shared] It’ll do.
- `grade-only-good.u.02` [shared] Decent.
- `grade-only-good.u.03` [shared] Could be worse.
- `grade-only-good.u.04` [shared] Fine, I suppose.
- `grade-only-good.u.05` [shared] Reasonable.


**Uninterested but Interested**
- `grade-only-good.ubi.01` [shared] Well, that's perfectly respectable. Nobody needs to write to management.
- `grade-only-good.ubi.02` [your] Not bad at all. I'm enjoying the fact that I have very little to complain about.
- `grade-only-good.ubi.03` [opponent] A decent move from them. I was hoping for something a little more entertaining.
- `grade-only-good.ubi.04` [shared] {move}. Fine by me. I have no plans to hold a press conference about it.

### `grade-only-book` · Book without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Book. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-book.e.01` [shared] {move}. Still in the book.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `grade-only-book.e.02` [shared] {move} {boardAction}. A familiar opening move.

**Analytical**
- `grade-only-book.a.01` [shared] {move} {boardAction}; verified book entry.

**Uninterested**
- `grade-only-book.u.01` [shared] Still book.
- `grade-only-book.u.02` [shared] Standard stuff.
- `grade-only-book.u.03` [shared] Theory.
- `grade-only-book.u.04` [shared] Familiar territory.
- `grade-only-book.u.05` [shared] Nothing new yet.


**Uninterested but Interested**
- `grade-only-book.ubi.01` [shared] We're still following opening theory. Wonderful. Somebody else has done the thinking for us.
- `grade-only-book.ubi.02` [shared] {move}. Apparently this is a very established way to spend a turn.
- `grade-only-book.ubi.03` [shared] The book has spoken. I'm quite happy to let it do the talking.
- `grade-only-book.ubi.04` [shared] Standard opening stuff. I'll be considerably more interested when something unexpected happens.

### `grade-only-forced` · Forced without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Forced. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-forced.e.01` [shared] {move}. Only legal move.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `grade-only-forced.e.02` [shared] Nothing else is legal here. {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `grade-only-forced.a.01` [shared] The legal move generator identifies only {move}.

**Uninterested**
- `grade-only-forced.u.01` [shared] Had to.
- `grade-only-forced.u.02` [shared] Only legal move.
- `grade-only-forced.u.03` [shared] One option.
- `grade-only-forced.u.04` [shared] {move}. Compulsory.
- `grade-only-forced.u.05` [shared] Not much choice.


**Uninterested but Interested**
- `grade-only-forced.ubi.01` [shared] One legal move. A thrilling contest between an option and absolutely nothing.
- `grade-only-forced.ubi.02` [shared] {move}. I'm delighted by the sheer breadth of available choices.
- `grade-only-forced.ubi.03` [shared] Well, that was a short meeting. There was one legal answer.
- `grade-only-forced.ubi.04` [shared] A compulsory move. I think even I could have narrowed the choices down.

### `grade-only-inaccuracy` · Inaccuracy without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Inaccuracy. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-inaccuracy.e.01` [shared] A slight slip with {move}. I’d consider {best}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established. Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `grade-only-inaccuracy.e.02` [shared] {move} {boardAction}. A little inaccurate.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `grade-only-inaccuracy.e.03` [shared] {best} is the move I’d examine instead.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established. Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.

**Analytical**
- `grade-only-inaccuracy.a.02` [shared] {move} {boardAction}; Inaccuracy, concrete mechanism unverified.

**Uninterested**
- `grade-only-inaccuracy.u.01` [shared] Slightly off.
- `grade-only-inaccuracy.u.02` [shared] Could be better.
- `grade-only-inaccuracy.u.03` [shared] Not quite.
- `grade-only-inaccuracy.u.04` [shared] A little inaccurate.
- `grade-only-inaccuracy.u.05` [shared] Maybe {best} instead.


**Uninterested but Interested**
- `grade-only-inaccuracy.ubi.01` [your] Not quite right. I'm not furious, just mildly inconvenienced by your decision.
- `grade-only-inaccuracy.ubi.02` [opponent] A little slip from them. Nothing particularly theatrical, unfortunately.
- `grade-only-inaccuracy.ubi.03` [shared] {move} could have been better. I won't be commissioning a documentary about it.
- `grade-only-inaccuracy.ubi.04` [your] A small blemish. We can survive a small blemish without calling an emergency meeting.

### `grade-only-mistake` · Mistake without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-mistake.e.01` [shared] {move} is costly. Look at {best} instead.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established. Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `grade-only-mistake.e.02` [shared] {move} {boardAction}. A significant mistake.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.

**Analytical**
- `grade-only-mistake.a.02` [shared] {move} {boardAction}; Mistake, causal mechanism unconfirmed.

**Uninterested**
- `grade-only-mistake.u.01` [shared] Not great.
- `grade-only-mistake.u.02` [shared] That costs something.
- `grade-only-mistake.u.03` [shared] Hmm.
- `grade-only-mistake.u.04` [shared] A mistake.
- `grade-only-mistake.u.05` [shared] {best} was better.


**Uninterested but Interested**
- `grade-only-mistake.ubi.01` [your] Right. I was enjoying this game until that decision arrived.
- `grade-only-mistake.ubi.02` [opponent] Well, they didn't need to do that. I'm certainly not going to complain.
- `grade-only-mistake.ubi.03` [your] That's a mistake. I would like to register my disappointment and then move on.
- `grade-only-mistake.ubi.04` [shared] {move}. Interesting choice, in the sense that I wish it had been a different one.
- `grade-only-mistake.ubi.05` [your] We had a perfectly good opportunity to make a better decision there. Never mind.
- `grade-only-mistake.ubi.06` [opponent] They've made a mess of that turn. Let's see what comes of it.

### `grade-only-miss` · Miss without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-miss.e.01` [shared] There was a better chance with {best}.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established. Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `grade-only-miss.e.02` [shared] {move} misses an opportunity. I’d go back to this position.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation. Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `grade-only-miss.a.02` [shared] {move} {boardAction}; Miss classification, resource unconfirmed.

**Uninterested**
- `grade-only-miss.u.01` [shared] Missed it.
- `grade-only-miss.u.02` [shared] There was a chance.
- `grade-only-miss.u.03` [shared] Should’ve played {best}.
- `grade-only-miss.u.04` [shared] Opportunity gone.
- `grade-only-miss.u.05` [shared] Ah well.


**Uninterested but Interested**
- `grade-only-miss.ubi.01` [your] You had a chance there! I was all ready to celebrate, and now I have to put the confetti away.
- `grade-only-miss.ubi.02` [your] Well, there goes that opportunity. It was nice knowing it.
- `grade-only-miss.ubi.03` [your] I was rather hoping we'd take advantage of that. Apparently not.
- `grade-only-miss.ubi.04` [opponent] They missed it! Excellent. I will not be sending them a reminder.
- `grade-only-miss.ubi.05` [opponent] Your opponent had something there and left it sitting on the shelf. Fine by me.

### `grade-only-blunder` · Blunder without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Blunder. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-blunder.e.01` [shared] Ouch. {move} is a costly error. Try {best} instead.
  - Guard: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established. Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `grade-only-blunder.e.02` [shared] {move} {boardAction}. This is a serious mistake.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.

**Analytical**
- `grade-only-blunder.a.02` [shared] {move} {boardAction}; Blunder, causal mechanism unconfirmed.

**Uninterested**
- `grade-only-blunder.u.01` [shared] Ouch.
- `grade-only-blunder.u.02` [shared] Oh dear.
- `grade-only-blunder.u.03` [shared] That’s costly.
- `grade-only-blunder.u.04` [shared] Not good.
- `grade-only-blunder.u.05` [shared] That was a big one.


**Uninterested but Interested**
- `grade-only-blunder.ubi.01` [your] Jeez. Genuinely, what are we even doing now?
- `grade-only-blunder.ubi.02` [your] That move was absolutely dreadful. I was having a rather pleasant evening before it happened.
- `grade-only-blunder.ubi.03` [your] {move}? Of all the things you could have done, we have elected to do that.
- `grade-only-blunder.ubi.04` [your] Well. I would like a word with whoever approved that move.
- `grade-only-blunder.ubi.05` [your] That was a blunder. I was not emotionally prepared to have this conversation.
- `grade-only-blunder.ubi.06` [your] I'm going to need a moment to come to terms with that decision.
- `grade-only-blunder.ubi.07` [opponent] They've blundered! Wonderful news for us, dreadful news for the quality of this game.
- `grade-only-blunder.ubi.08` [opponent] Well, that's certainly one way for your opponent to make things more interesting.
- `grade-only-blunder.ubi.09` [opponent] They really did play {move}. I was expecting a little more resistance.

### `grade-only-catastrophe` · Catastrophe without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Catastrophe. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-catastrophe.e.01` [shared] {move} was the decisive slip into a short mating sequence.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `grade-only-catastrophe.e.02` [shared] {move} allowed the mating sequence that ended the game.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `grade-only-catastrophe.a.01` [shared] {move} {boardAction}; confirmed Catastrophe under the classifier’s historical conversion rule.

**Uninterested**
- `grade-only-catastrophe.u.01` [shared] Well. There goes the game.
- `grade-only-catastrophe.u.02` [shared] Mate was allowed.
- `grade-only-catastrophe.u.03` [shared] That was the turning point.
- `grade-only-catastrophe.u.04` [shared] Rather costly.


**Uninterested but Interested**
- `grade-only-catastrophe.ubi.01` [your] Good grief. That was an extraordinary amount of trouble to create in a single turn.
- `grade-only-catastrophe.ubi.02` [your] I was watching a game of chess. Apparently the script has taken a turn for the worse.
- `grade-only-catastrophe.ubi.03` [opponent] That is an astonishing way for them to make the drama considerably more dramatic.
- `grade-only-catastrophe.ubi.04` [shared] {move}. An entire plot twist in one turn. Absolutely remarkable, for all the wrong reasons.

### `grade-only-pending` · Pending without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Pending. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-pending.e.01` [shared] Review of {move} is not ready.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `grade-only-pending.a.01` [shared] Analysis of {move} is pending.

**Uninterested**
- `grade-only-pending.u.01` [shared] Not reviewed yet.


**Uninterested but Interested**
- `grade-only-pending.ubi.01` [shared] No verdict yet. I am reserving my theatrical reaction for later.

### `grade-only-unrated` · Unrated without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Unrated. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-unrated.e.01` [shared] {move} {boardAction}. No dependable verdict here.

**Analytical**
- `grade-only-unrated.a.01` [shared] {move} {boardAction}; classification unavailable.

**Uninterested**
- `grade-only-unrated.u.01` [shared] No verdict.
- `grade-only-unrated.u.02` [shared] Unrated.


**Uninterested but Interested**
- `grade-only-unrated.ubi.01` [shared] No dependable verdict on {move}. I won't pretend to know more than I do.

## 14. Optional second-sentence and modular detail library
These are optional details only, not independently selected full move messages. Apply branch and role guards and deduplicate against the chosen main line.

### `assessment-grade` · Assessment

**Eligibility:** board. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `assessment-grade.e.01` [shared; disabled] {move}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment. Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `assessment-grade.a.01` [shared; disabled] Classification: {grade}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `assessment-grade.u.01` [shared; disabled] {grade}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `assessment-forced` · Assessment

**Eligibility:** legality. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `assessment-forced.e.01` [shared] There was no other legal move besides {move}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment. Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `assessment-forced.a.01` [shared] Legal move count: one.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `assessment-forced.u.01` [shared; disabled] Only legal move.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `assessment-book` · Assessment

**Eligibility:** book. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `assessment-book.e.01` [shared] This is still part of {opening} theory.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `assessment-book.a.01` [shared] The position and move match {opening}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `assessment-book.u.01` [shared; disabled] Book move.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `assessment-uncertain` · Assessment

**Eligibility:** evaluation. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `assessment-uncertain.e.01` [shared; disabled] I don’t have a clear reason for the difference.
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment. Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `assessment-uncertain.a.01` [shared; disabled] No verified causal explanation is available.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `assessment-uncertain.u.01` [shared; disabled] Cause unconfirmed.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `consequence-capture` · Board consequence

**Eligibility:** board. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `consequence-capture.e.01` [shared] The capture is on {captureSquare}, where {capturedTarget} was sitting.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `consequence-capture.a.01` [shared] {capturedTarget} is removed from {captureSquare}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `consequence-capture.u.01` [shared; disabled] Takes {capturedTarget}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `consequence-attacked` · Board consequence

**Eligibility:** motif. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `consequence-attacked.e.01` [shared] From {dest}, the {movingPiece} also attacks {target}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `consequence-attacked.a.01` [shared] The {movingPiece} on {dest} newly attacks {target}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `consequence-attacked.u.01` [shared; disabled] Attacks {target}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `consequence-line` · Board consequence

**Eligibility:** position. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `consequence-line.e.01` [shared] The move opens {ray} for {sliderPiece}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `consequence-line.a.01` [shared] {ray} becomes accessible to {sliderPiece}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `consequence-line.u.01` [shared; disabled] Opens {ray}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `consequence-king` · Board consequence

**Eligibility:** checks. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `consequence-king.e.01` [shared] The king now has access to {escapeSquare}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `consequence-king.a.01` [shared] A legal king escape becomes available at {escapeSquare}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `consequence-king.u.01` [shared; disabled] Escape: {escapeSquare}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `consequence-restrict` · Board consequence

**Eligibility:** position. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `consequence-restrict.e.01` [shared] Notice that {target} no longer has access to {squares}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `consequence-restrict.a.01` [shared] The move removes access to {squares} for {target}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `consequence-restrict.u.01` [shared; disabled] Restricts {target}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `motif-create` · Creates a motif

**Eligibility:** motif. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `motif-create.e.01` [shared] That's {motif}: {motifMechanism}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `motif-create.a.01` [shared] The created motif is {motif}, specifically {motifMechanism}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `motif-create.u.01` [shared; disabled] Creates {motif}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `motif-threaten` · Threatens a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `motif-threaten.e.01` [shared] The new threat is {threat}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `motif-threaten.a.01` [shared] The move threatens {threat}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `motif-threaten.u.01` [shared; disabled] Threat: {threat}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `motif-exploit` · Allows a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `motif-exploit.e.01` [shared] The reply {reply} would exploit {motifMechanism}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `motif-exploit.a.01` [shared] {reply} exploits the verified motif {motif} through {replyMethod}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `motif-exploit.u.01` [shared; disabled] Allows {motif} with {reply}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `motif-alternate` · Alternative uses a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `motif-alternate.e.01` [shared] The trick in {best} is {motifMechanism}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `motif-alternate.a.01` [shared] The preferred branch uses {motif}: {bestReason}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `motif-alternate.u.01` [shared; disabled] {best} uses {motif}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `motif-prevent` · Prevents a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `motif-prevent.e.01` [shared] It also stops {oldThreat} by {playedMethod}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `motif-prevent.a.01` [shared] The prior threat {oldThreat} is neutralised by {playedMethod}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `motif-prevent.u.01` [shared; disabled] Stops {oldThreat}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `motif-overlook` · Overlooks a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `motif-overlook.e.01` [shared] There was the tactic {motif} available with {best}: {bestReason}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `motif-overlook.a.01` [shared] The missed motif {motif} is demonstrated by {bestLine}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `motif-overlook.u.01` [shared; disabled] Misses {motif} with {best}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `motif-later` · Occurs later in the line

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `motif-later.e.01` [shared] The point becomes clear further along the line, at {followup}: {followupReason}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `motif-later.a.01` [shared] At {followup} in the checked branch, {motifMechanism}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `motif-later.u.01` [shared; disabled] Later: {followup}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `motif-possible` · Possible continuation

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `motif-possible.e.01` [shared] If {reply}, {followup} would {followupBenefit}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `motif-possible.a.01` [shared] The sample branch {reply}, {followup} produces {branchOutcome}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `motif-possible.u.01` [shared; disabled] If {reply}, then {followup}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-capture` · Opponent reply

**Eligibility:** line, material. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-capture.e.01` [shared] The answer {reply} would take {replyCaptureTarget}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-capture.a.01` [shared] The reply {reply} captures {replyCaptureTarget} in the analysed branch.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-capture.u.01` [shared; disabled] {reply} takes {replyCaptureTarget}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-check` · Opponent reply

**Eligibility:** line, checks. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-check.e.01` [shared] Watch the check {reply}; {replyReason}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-check.a.01` [shared] The checked continuation includes the reply {reply}, giving check from {replyCheckerSquare}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-check.u.01` [shared; disabled] Reply: {reply}, check.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-fork` · Opponent reply

**Eligibility:** line, motif. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-fork.e.01` [shared] With {reply}, the other side would attack {replyTargetA} and {replyTargetB} at once.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-fork.a.01` [shared] The reply {reply} forks {replyTargetA} and {replyTargetB}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-fork.u.01` [shared; disabled] {reply} forks {replyTargetA} and {replyTargetB}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-pin` · Opponent reply

**Eligibility:** line, motif. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-pin.e.01` [shared] The reply {reply} would pin {replyTargetA} to {replyTargetB}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-pin.a.01` [shared] {reply} creates a pin of {replyTargetA} to {replyTargetB}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-pin.u.01` [shared; disabled] {reply} pins {replyTargetA}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-sacrifice` · Opponent reply

**Eligibility:** line, sacrifice. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-sacrifice.e.01` [shared] The reply {reply} offers {replySacPiece}, but {replySacOutcome}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-sacrifice.a.01` [shared] The counter-sacrifice {reply} is supported by {replySacOutcome}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-sacrifice.u.01` [shared; disabled] {reply} sacrifices {replySacPiece}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-defence` · Opponent reply

**Eligibility:** line, threat. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-defence.e.01` [shared] The other side could stop the threat with {reply}, by {replyMethod}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-defence.a.01` [shared] {reply} neutralises the verified threat by {replyMethod}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-defence.u.01` [shared; disabled] {reply} defends.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-position` · Opponent reply

**Eligibility:** line, position. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-position.e.01` [shared] The reply {reply} would {replyBenefit}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-position.a.01` [shared] {reply} achieves {replyGoal} in the checked branch.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-position.u.01` [shared; disabled] Reply: {reply}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-mate` · Opponent reply

**Eligibility:** line, mate. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-mate.e.01` [shared] The mating route starts with {reply}, and the other side has mate in {afterMateDistance}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-mate.a.01` [shared] {reply} begins a forced mate in {afterMateDistance} for {otherColor}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-mate.u.01` [shared; disabled] Mate starts with {reply}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-draw` · Opponent reply

**Eligibility:** line, draw. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-draw.e.01` [shared] {reply} would hold a draw by {replyMethod}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-draw.a.01` [shared] The reply {reply} preserves a draw through {replyMethod}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-draw.u.01` [shared; disabled] {reply} holds a draw.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-quiet` · Opponent reply

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-quiet.e.01` [shared] The preferred reply isn't a check or capture: {reply}. It would {replyBenefit}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-quiet.a.01` [shared] The quiet reply {reply} achieves {replyGoal}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-quiet.u.01` [shared; disabled] Quiet reply: {reply}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `reply-uncertain` · Opponent reply

**Eligibility:** evaluation, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `reply-uncertain.e.01` [shared; disabled] One possible reply is {reply}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `reply-uncertain.a.01` [shared; disabled] {reply} is the current candidate reply; its concrete effect remains unverified.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `reply-uncertain.u.01` [shared; disabled] Candidate reply: {reply}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `line-follow` · Continuation

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `line-follow.e.01` [shared] Play through {playedLine} and watch what happens to {target}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `line-follow.a.01` [shared] Sample continuation: {playedLine}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `line-follow.u.01` [shared; disabled] Line: {playedLine}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `line-checks` · Continuation

**Eligibility:** checks, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `line-checks.e.01` [shared] The checks in this line are {checks}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `line-checks.a.01` [shared] The analysed checking sequence is {checkSequence}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `line-checks.u.01` [shared; disabled] Checks: {checks}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `line-mate` · Continuation

**Eligibility:** mate, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `line-mate.e.01` [shared] Try this route to mate: {playedLine}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `line-mate.a.01` [shared] Sample mating continuation: {playedLine}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `line-mate.u.01` [shared; disabled] Mate line: {playedLine}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `line-draw` · Continuation

**Eligibility:** draw, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `line-draw.e.01` [shared] The drawing route is {drawLine}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `line-draw.a.01` [shared] Verified drawing resource: {drawLine}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `line-draw.u.01` [shared; disabled] Draw line: {drawLine}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-pawn` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-pawn.e.01` [shared] {materialBeneficiary} would come away a pawn ahead.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.
- `material-pawn.e.02` [shared] That wins a pawn for {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `material-pawn.a.01` [shared] The checked material delta is one pawn in favour of {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-pawn.u.01` [shared; disabled] Net: one pawn for {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-minor` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-minor.e.01` [shared] {materialBeneficiary} would win {netMaterialLabel}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `material-minor.a.01` [shared] The checked net material gain is {netMaterialLabel} for {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-minor.u.01` [shared; disabled] Net: {netMaterialLabel} for {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-exchange` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-exchange.e.01` [shared] {materialBeneficiary} would win the exchange.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `material-exchange.a.01` [shared] The verified rook-versus-minor imbalance favours {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-exchange.u.01` [shared; disabled] Exchange for {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-rook` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-rook.e.01` [shared] That would win a rook for {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `material-rook.a.01` [shared] The verified net change is one rook in favour of {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-rook.u.01` [shared; disabled] Net rook for {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-queen` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-queen.e.01` [shared] That would win the queen for {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `material-queen.a.01` [shared] The verified net change is one queen in favour of {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-queen.u.01` [shared; disabled] Net queen for {materialBeneficiary}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-even` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-even.e.01` [shared] Neither side gains material from that exchange.
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment. Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `material-even.a.01` [shared] The verified material delta is zero.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-even.u.01` [shared; disabled] Material exchange is even.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-temporary` · Material consequence

**Eligibility:** material, sacrifice, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-temporary.e.01` [shared] The material comes back at {recoveryMove}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `material-temporary.a.01` [shared] The temporary material deficit is recovered with {recoveryMove}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-temporary.u.01` [shared; disabled] Recovered at {recoveryMove}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-compensation` · Material consequence

**Eligibility:** sacrifice, position, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-compensation.e.01` [shared] The material offer buys {sacBenefit}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `material-compensation.a.01` [shared] The verified compensation for the material deficit is {sacBenefit}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-compensation.u.01` [shared; disabled] Compensation: {sacBenefit}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-insufficient` · Material consequence

**Eligibility:** sacrifice, evaluation, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-insufficient.e.01` [shared] There isn't enough compensation: {replyOutcome}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `material-insufficient.a.01` [shared] The checked continuation establishes insufficient compensation for {netMaterialLabel}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-insufficient.u.01` [shared; disabled] Insufficient compensation.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-recapture-loss` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-recapture-loss.e.01` [shared] Even after {recaptureMove}, {moverColor} is down {netMaterialLabel}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `material-recapture-loss.a.01` [shared] The recapture {recaptureMove} does not recover the net loss of {netMaterialLabel}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-recapture-loss.u.01` [shared; disabled] Recapture still loses {netMaterialLabel}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `material-none` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `material-none.e.01` [shared] The idea here is {playedGoal}, not a material gain.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `material-none.a.01` [shared] The verified continuation has no material gain; its benefit is {playedGoal}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `material-none.u.01` [shared; disabled] No net material gain.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `alternative-plan` · Better alternative

**Eligibility:** position, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `alternative-plan.e.01` [shared] {best} would {bestBenefit}, rather than {playedGoal}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `alternative-plan.a.01` [shared] The preferred move {best} achieves {bestGoal} by {bestMethod}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `alternative-plan.u.01` [shared; disabled] Better plan: {best}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `alternative-tactic` · Better alternative

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `alternative-tactic.e.01` [shared] With {best}, the tactic is {bestReason}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `alternative-tactic.a.01` [shared] {bestLine} demonstrates the tactical improvement with {best}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `alternative-tactic.u.01` [shared; disabled] Tactical alternative: {best}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `alternative-score` · Better alternative

**Eligibility:** evaluation. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `alternative-score.e.01` [shared; disabled] I’d prefer {best} here.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `alternative-score.a.99` [shared; disabled] {move} {boardAction}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `alternative-score.u.99` [shared; disabled] {move}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `alternative-draw` · Better alternative

**Eligibility:** draw, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `alternative-draw.e.01` [shared] {best} would hold by {bestMethod}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `alternative-draw.a.01` [shared] The alternative {best} retains a draw through {bestMethod}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `alternative-draw.u.01` [shared; disabled] Drawing move: {best}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `alternative-only` · Better alternative

**Eligibility:** all-roots, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `alternative-only.e.01` [shared] Only {best} works here; {badAlternative} allows {badOutcome}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `alternative-only.a.01` [shared] The exhaustive comparison identifies {best} as the sole acceptable move.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `alternative-only.u.01` [shared; disabled] Only good move: {best}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `takeaway-check` · Takeaway

**Eligibility:** checks, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `takeaway-check.e.01` [shared] Before moving the {movingPiece} from {from}, check whether {oldThreat} becomes available.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `takeaway-check.a.01` [shared] A relevant calculation step is to verify {oldThreat} after moving the {movingPiece}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `takeaway-check.u.01` [shared; disabled] Check {oldThreat} first.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `takeaway-count` · Takeaway

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `takeaway-count.e.01` [shared] Count through {lastMaterialMove}, not just the capture at {firstMaterialMove}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `takeaway-count.a.01` [shared] Evaluate net material after {lastMaterialMove}, including the preceding recaptures.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `takeaway-count.u.01` [shared; disabled] Count through {lastMaterialMove}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `takeaway-target` · Takeaway

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `takeaway-target.e.01` [shared] Before leaving {from}, check whether {target} still has adequate protection.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `takeaway-target.a.01` [shared] The defensive relationship between {movingPiece} and {target} should be checked before relocating the former.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `takeaway-target.u.01` [shared; disabled] Check the defence of {target}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `takeaway-thread` · Takeaway

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `takeaway-thread.e.01` [shared] Compare {move1} with {move2}: the shared issue is {recurringReason}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `takeaway-thread.a.01` [shared] The same mechanism {motif} appears at {move1} and {move2}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `takeaway-thread.u.01` [shared; disabled] Review {move1} and {move2}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

### `takeaway-fallback` · Takeaway

**Eligibility:** board. Also verify all claims and bind the correct branch and actor.

**Modular policy:** never standalone; Uninterested disabled; append only one distinct verified consequence when useful.

**Enthusiastic**
- `takeaway-fallback.e.01` [shared] Try {bestLine}, then compare it with {playedLine}. Watch where the positions diverge.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Analytical**
- `takeaway-fallback.a.01` [shared] Compare the analysed played and preferred branches: {playedLine} versus {bestLine}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

**Uninterested**
- `takeaway-fallback.u.01` [shared; disabled] Compare {move} with {best}.
  - Guard: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.

## 17. Evidence-first observations and educational explanations (rewritten)

### `abandoned-defender-free-capture` · Moving the last defender away

**Eligibility:** A stationary friendly target was legally defended by the mover before the move; the moving defender no longer legally protects it; enemy already attacked target; profitable legal immediate capture with no sufficient compensation is verified. Require no adequate remaining defender for free-capture wording.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `abandoned-defender-free-capture.e.01` [shared] The {movingPiece} on {from} was guarding the {victim} on {victimSquare}. Once it moves, {captureReply} wins the {victim}.
- `abandoned-defender-free-capture.e.02` [your] You moved the defender! Your {victim} on {victimSquare} is now available to {captureReply}.
- `abandoned-defender-free-capture.e.03` [opponent] They’ve moved the {movingPiece} away from {from}. That leaves the {victim} on {victimSquare} for your {captureReply}.
- `abandoned-defender-free-capture.e.04` [shared] {move} gives up the protection of the {victim} on {victimSquare}. The move to look for is {captureReply}.

**Analytical**
- `abandoned-defender-free-capture.a.01` [shared] After {move}, the {victim} on {victimSquare} loses its last adequate defender; {captureReply} is a profitable capture.
- `abandoned-defender-free-capture.a.02` [your] Your {move} removes adequate protection of the {victim} on {victimSquare}, permitting {captureReply}.
- `abandoned-defender-free-capture.a.03` [opponent] Their move {move} removes adequate protection of the {victim} on {victimSquare}; you can capture profitably with {captureReply}.

**Uninterested**
- `abandoned-defender-free-capture.u.01` [shared] Piece in trouble.
- `abandoned-defender-free-capture.u.02` [shared] Watch that piece.
- `abandoned-defender-free-capture.u.03` [shared] {captureReply}.
- `abandoned-defender-free-capture.u.04` [shared] That’s vulnerable.


**Uninterested but Interested**
- `abandoned-defender-free-capture.ubi.01` [your] You've left material available to take. I was under the impression we were trying to keep our pieces.
- `abandoned-defender-free-capture.ubi.02` [opponent] They've left something hanging. Please accept this opportunity before they change their mind.
- `abandoned-defender-free-capture.ubi.03` [shared] {move}. Apparently the protection arrangements were somewhat inadequate.

### `weakened-defence-not-free` · Moving one of several defenders

**Eligibility:** Target remains defended but the departure of the moving defender makes the verified capture sequence profitable; compare recaptures and material/compensation, not raw counts.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `weakened-defence-not-free.e.01` [shared] The {victim} on {victimSquare} still has a defender, but it isn’t enough. Look at {playedLine}.

**Analytical**
- `weakened-defence-not-free.a.01` [shared] The departure of the {movingPiece} reduces adequate protection of the {victim} on {victimSquare}; {playedLine} establishes the resulting loss.

**Uninterested**
- `weakened-defence-not-free.u.01` [shared] Piece in trouble.
- `weakened-defence-not-free.u.02` [shared] Watch that piece.
- `weakened-defence-not-free.u.03` [shared] {captureReply}.
- `weakened-defence-not-free.u.04` [shared] That’s vulnerable.

### `pinned-defender-cannot-recapture` · A defender cannot legally recapture

**Eligibility:** A geometric defender cannot make the relevant legal recapture because it exposes own king; verified profitable enemy capture.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `pinned-defender-cannot-recapture.e.01` [shared] The {defender} looks as though it guards the {victim} on {victimSquare}. It can't make the required recapture without exposing its own king. That's why {captureReply} works.

**Analytical**
- `pinned-defender-cannot-recapture.a.01` [shared] The apparent defender on {defenderSquare} is absolutely pinned and cannot legally make the relevant recapture after {captureReply}.

**Uninterested**
- `pinned-defender-cannot-recapture.u.01` [shared] Piece in trouble.
- `pinned-defender-cannot-recapture.u.02` [shared] Watch that piece.
- `pinned-defender-cannot-recapture.u.03` [shared] {captureReply}.
- `pinned-defender-cannot-recapture.u.04` [shared] That’s vulnerable.

### `opened-line-own-target` · Moving a blocker exposes own piece

**Eligibility:** Moving piece was blocking an enemy slider's ray to another friendly piece; after move enemy has a legal profitable capture; correct ray and actors verified.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `opened-line-own-target.e.01` [shared] {move} takes the {movingPiece} off {from}, opening {ray} against the {victim} on {victimSquare}. Now {captureReply} is available.

**Analytical**
- `opened-line-own-target.a.01` [shared] {move} clears the enemy slider's ray to the friendly {victim} on {victimSquare}, permitting {captureReply}.

**Uninterested**
- `opened-line-own-target.u.01` [shared] Piece in trouble.
- `opened-line-own-target.u.02` [shared] Watch that piece.
- `opened-line-own-target.u.03` [shared] {captureReply}.
- `opened-line-own-target.u.04` [shared] That’s vulnerable.

### `missed-capture-after-defender-left` · Missing newly available material

**Eligibility:** Previous enemy move removed adequate protection; best alternative captures profitably and played move misses the opportunity, with no equivalent compensation. Verify history, alternative and played branches.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `missed-capture-after-defender-left.e.01` [shared] After {previousMove}, the {victim} on {victimSquare} lost its protection. {best} would have won it; {move} misses that chance.

**Analytical**
- `missed-capture-after-defender-left.a.01` [shared] The preceding move removed adequate protection of the {victim} on {victimSquare}; {best} wins it, unlike {move}.

**Uninterested**
- `missed-capture-after-defender-left.u.01` [shared] Missed it.
- `missed-capture-after-defender-left.u.02` [shared] There was a chance.
- `missed-capture-after-defender-left.u.03` [shared] Should’ve played {best}.
- `missed-capture-after-defender-left.u.04` [shared] Opportunity gone.
- `missed-capture-after-defender-left.u.05` [shared] Ah well.


**Uninterested but Interested**
- `missed-capture-after-defender-left.ubi.01` [your] There was material available for you to take. Instead we have decided to leave it in the shop.
- `missed-capture-after-defender-left.ubi.02` [your] {best} would have picked something up. We apparently aren't accepting deliveries today.
- `missed-capture-after-defender-left.ubi.03` [opponent] They could have taken material and didn't. How unexpectedly considerate.

### `attacker-captured-saves-target` · Removing an attacker to protect a piece

**Eligibility:** Actual move legally captures a specific threatening attacker and neutralises the verified profitable capture against a stationary friendly target; no comparable replacement threat.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `attacker-captured-saves-target.e.01` [shared] {move} takes the attacker and saves the {victim} on {victimSquare}. Sometimes the simplest defence is removing the problem entirely.

**Analytical**
- `attacker-captured-saves-target.a.01` [shared] {move} removes {capturedTarget}, neutralising the previously profitable capture against the {victim} on {victimSquare}.

**Uninterested**
- `attacker-captured-saves-target.u.01` [shared] Takes the attacker.
- `attacker-captured-saves-target.u.02` [shared] Problem dealt with.

### `reinforced-target` · Adding adequate protection

**Eligibility:** Move adds a legal defender to a threatened friendly target; compare the formerly profitable attack with checked after-line showing it no longer works.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `reinforced-target.e.01` [shared] {move} adds the {movingPiece} as a defender of the {victim} on {victimSquare}. The old capture {oldThreat} no longer works: {defenceReason}.

**Analytical**
- `reinforced-target.a.01` [shared] After {move}, the added legal defender on {dest} neutralises {oldThreat}; {defenceReason}.

**Uninterested**
- `reinforced-target.u.01` [shared] More protection.
- `reinforced-target.u.02` [shared] Another defender.
- `reinforced-target.u.03` [shared] That’s defended.

### `interpose-attack` · Blocking an attack on a piece

**Eligibility:** Move interposes between enemy slider and friendly threatened target, neutralising prior profitable attack; verify interposed piece is not just lost without compensation.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `interpose-attack.e.01` [shared] {move} puts the {movingPiece} on {dest}, between the attacker and the {victim} on {victimSquare}. {defenceReason}.

**Analytical**
- `interpose-attack.a.01` [shared] The interposition {move} blocks {ray} and neutralises the prior threat against the {victim} on {victimSquare}.

**Uninterested**
- `interpose-attack.u.01` [shared] Blocks the attack.
- `interpose-attack.u.02` [shared] Interposes.

### `forced-recapture-fails` · Automatic recapture loses material

**Eligibility:** Actual recapture has adverse grade and verified line showing material loss; stronger legal alternative avoids the loss. Do not equate any recapture with a mistake.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `forced-recapture-fails.e.01` [shared] Taking back with {move} runs into {reply}, which would {replyBenefit}. Try {best} instead.

**Analytical**
- `forced-recapture-fails.a.01` [shared] The recapture {move} permits {reply}, with this consequence: {replyOutcome}; {best} avoids the loss.

**Uninterested**
- `forced-recapture-fails.u.01` [shared] Move order matters.
- `forced-recapture-fails.u.02` [shared] That first, then.
- `forced-recapture-fails.u.03` [shared] Timing.

### `missed-intermediate-check` · Missing a checking in-between move

**Eligibility:** Preferred branch inserts a legal check before expected capture/recapture, improving result; actual branch misses it; verified continuation.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `missed-intermediate-check.e.01` [shared] Before taking back, there was time for {best}! Try {bestLine}.

**Analytical**
- `missed-intermediate-check.a.01` [shared] The alternative {best} inserts a checking move before the expected recapture, improving the result as shown by {bestLine}.

**Uninterested**
- `missed-intermediate-check.u.01` [shared] Missed it.
- `missed-intermediate-check.u.02` [shared] There was a chance.
- `missed-intermediate-check.u.03` [shared] Should’ve played {best}.
- `missed-intermediate-check.u.04` [shared] Opportunity gone.
- `missed-intermediate-check.u.05` [shared] Ah well.

### `checking-without-benefit` · Check that misses a stronger option

**Eligibility:** Played legal check has adverse grade; preferred legal alternative clearly better; no claim check always bad; specific threat only if verified.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `checking-without-benefit.e.01` [shared] {move} is check, but {best} would {bestBenefit}. A check is a candidate, not an obligation.

**Analytical**
- `checking-without-benefit.a.01` [shared] The checking move {move} is inferior to {best}, which would {bestBenefit}.

**Uninterested**
- `checking-without-benefit.u.01` [shared] Check, but not best.
- `checking-without-benefit.u.02` [shared] A check.

### `missed-quiet-defence` · Quiet defence missed

**Eligibility:** Verified threat persists after played move; preferred nonchecking noncapture move neutralises it and improves result.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `missed-quiet-defence.e.01` [shared] {move} leaves {oldThreat} available. The quiet move {best} would stop it by {bestMethod}.

**Analytical**
- `missed-quiet-defence.a.01` [shared] The threat {oldThreat} survives {move}; {best} neutralises it by {bestMethod}.

**Uninterested**
- `missed-quiet-defence.u.01` [shared] Missed the defence.
- `missed-quiet-defence.u.02` [shared] {best} would defend.

### `castling-into-attack` · Castling into a concrete attack

**Eligibility:** Actual legal castle materially worsens evaluation because specific verified attack becomes available against castled king. Do not infer unsafe from pawn shape alone.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `castling-into-attack.e.01` [shared] {move} gets the king to {kingDest}, but that square is vulnerable to {reply}. {replyReason}.

**Analytical**
- `castling-into-attack.a.01` [shared] Castling with {move} permits the concrete attack {reply} against the king on {kingDest}; {replyOutcome}.

**Uninterested**
- `castling-into-attack.u.01` [shared] King’s in danger.
- `castling-into-attack.u.02` [shared] Not the safest castle.

### `quiet-move-stops-fork` · Preventing a specific fork

**Eligibility:** Before move opponent had verified fork threat against named friendly targets; after move fork fails or is unavailable with checked reason.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `quiet-move-stops-fork.e.01` [shared] {move} quietly takes the fork {oldThreat} out of the position. {defenceReason}.

**Analytical**
- `quiet-move-stops-fork.a.01` [shared] The relocation {move} prevents the prior fork threat {oldThreat} by {playedMethod}.

**Uninterested**
- `quiet-move-stops-fork.u.01` [shared] Stops the threat.
- `quiet-move-stops-fork.u.02` [shared] That’ll defend it.
- `quiet-move-stops-fork.u.03` [shared] Danger dealt with.

### `missed-fork-by-moving-target` · Allowing a new fork

**Eligibility:** Actual move relocates a named friendly piece into a geometry where a legal enemy fork of two valuable targets is available and meaningful; compare before/after.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `missed-fork-by-moving-target.e.01` [shared] {move} puts the {movingPiece} on {dest}, and now {reply} can fork {replyTargetA} and {replyTargetB}.

**Analytical**
- `missed-fork-by-moving-target.a.01` [shared] The relocation {move} creates the fork geometry exploited by {reply} against {replyTargetA} and {replyTargetB}.

**Uninterested**
- `missed-fork-by-moving-target.u.01` [shared] Allows a fork.
- `missed-fork-by-moving-target.u.02` [shared] Watch {reply}.

### `trade-opens-file` · Exchange opens a useful file

**Eligibility:** Actual capture/recapture sequence removes file pawns and creates verified usable rook access to named target; if only prospective use conditional wording.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `trade-opens-file.e.01` [shared] The exchange with {move} opens the {file}-file. {rookTargetIdea}.

**Analytical**
- `trade-opens-file.a.01` [shared] The exchange {tradeLine} opens the {file}-file, creating rook access: {rookTargetIdea}.

**Uninterested**
- `trade-opens-file.u.01` [shared] Opens the file.
- `trade-opens-file.u.02` [shared] File opens up.

### `improves-piece-with-tempo` · Improvement with attack

**Eligibility:** Mover improves verified mobility or occupation of useful square and creates a meaningful attack on named enemy target, with credible response; no forced retreat claim without proof.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `improves-piece-with-tempo.e.01` [shared] {move} gets the {movingPiece} to {dest} and attacks {target} at the same time. Two useful jobs, one move.

**Analytical**
- `improves-piece-with-tempo.a.01` [shared] {move} improves the activity of the {movingPiece} and creates a new meaningful attack on {target}.

**Uninterested**
- `improves-piece-with-tempo.u.01` [shared] Gains time.
- `improves-piece-with-tempo.u.02` [shared] With tempo.
- `improves-piece-with-tempo.u.03` [shared] An attack as well.

### `blocks-own-bishop` · Restricting own bishop

**Eligibility:** Move puts friendly pawn/piece on verified ray reducing bishop's usable mobility; adverse evaluation mechanism supported against alternative; no unsupported claim bishop permanently bad.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `blocks-own-bishop.e.01` [shared] {move} puts a friendly piece on {dest}, blocking the bishop on {bishopSquare} along {ray}. {best} would {bestBenefit}.

**Analytical**
- `blocks-own-bishop.a.01` [shared] {move} reduces mobility of the bishop on {bishopSquare} by occupying {dest} on {ray}; {mobilityChange}.

**Uninterested**
- `blocks-own-bishop.u.01` [shared] Bishop blocked.
- `blocks-own-bishop.u.02` [shared] Blocks its own piece.

### `creates-back-rank-weakness` · Creating back-rank vulnerability

**Eligibility:** Actual move removes a necessary escape/guard and allows verified back-rank attack; if mate not proved say threat/capture only.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `creates-back-rank-weakness.e.01` [shared] {move} leaves the back rank vulnerable. {reply} would exploit the missing protection: {replyReason}.

**Analytical**
- `creates-back-rank-weakness.a.01` [shared] After {move}, the loss of {lostGuard} permits the verified back-rank threat {reply}.

**Uninterested**
- `creates-back-rank-weakness.u.01` [shared] Back rank’s vulnerable.
- `creates-back-rank-weakness.u.02` [shared] Watch the back rank.

### `creates-luft` · Creating a usable escape square

**Eligibility:** Pawn move creates safe legal king escape against a verified back-rank threat; check no other danger defeats move's purpose.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `creates-luft.e.01` [shared] {move} gives the king an escape square on {escapeSquare}. The previous back-rank threat {oldThreat} no longer works.
- `creates-luft.e.02` [shared] A little breathing room for the king on {escapeSquare}. The old threat {oldThreat} no longer works.

**Analytical**
- `creates-luft.a.01` [shared] {move} creates a legal king escape at {escapeSquare}, neutralising {oldThreat}.

**Uninterested**
- `creates-luft.u.01` [shared] Room for the king.
- `creates-luft.u.02` [shared] Escape square.

### `passed-pawn-supported` · Supporting a passed pawn

**Eligibility:** Move adds real legal protection or improves verified advance of own passed pawn; no claim unstoppable without proof.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `passed-pawn-supported.e.01` [shared] {move} adds protection to the passed pawn on {pawnSquare}. That matters because {passerEffect}.

**Analytical**
- `passed-pawn-supported.a.01` [shared] {move} supports the passer on {pawnSquare}; {passerEffect}.

**Uninterested**
- `passed-pawn-supported.u.01` [shared] Passed pawn.
- `passed-pawn-supported.u.02` [shared] The passer matters.
- `passed-pawn-supported.u.03` [shared] That pawn’s going somewhere.

### `passed-pawn-lost-support` · Leaving a passer undefended

**Eligibility:** Moved defender withdraws adequate protection from own passed pawn, allowing verified profitable capture with no compensation.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `passed-pawn-lost-support.e.01` [shared] {move} removes protection from the passer on {pawnSquare}. Now {captureReply} can win it.

**Analytical**
- `passed-pawn-lost-support.a.01` [shared] The passed pawn on {pawnSquare} loses adequate protection after {move}; {captureReply} is profitable.

**Uninterested**
- `passed-pawn-lost-support.u.01` [shared] Passer loses protection.
- `passed-pawn-lost-support.u.02` [shared] Pawn in trouble.

### `king-blocks-pawn` · King stops a passed pawn

**Eligibility:** King occupies or controls verified critical advance/promotion square and holds against calculated line; no claim exact draw without proof.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `king-blocks-pawn.e.01` [shared] King to {dest}, controlling {promotionSquare}. That stops the passer on {pawnSquare}.

**Analytical**
- `king-blocks-pawn.a.01` [shared] The king on {dest} controls the critical square {promotionSquare}, restraining the pawn on {pawnSquare}.

**Uninterested**
- `king-blocks-pawn.u.01` [shared] Blocks the passer.
- `king-blocks-pawn.u.02` [shared] King stops the pawn.

### `perpetual-continues` · Continuing an established perpetual

**Eligibility:** Mover is the checking side; previous same-side turn established supported repeatable draw; selected check retains the same verified cycle, no actual draw yet.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `perpetual-continues.e.01` [shared] The checks keep coming: {cycleLine}. The drawing resource is intact.
- `perpetual-continues.e.02` [shared] {move} keeps the perpetual alive.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `perpetual-continues.a.01` [shared] {move} preserves the established perpetual-check cycle {cycleLine}.

**Uninterested**
- `perpetual-continues.u.01` [shared] Still checking.
- `perpetual-continues.u.02` [shared] Perpetual is there.
- `perpetual-continues.u.03` [shared] Same checking idea.

### `only-perpetual-no-sacrifice` · Only drawing move gives perpetual

**Eligibility:** All legal alternatives verified lose; played move holds a draw through perpetual; no sound material offer required. Grade from classifier, not this detector.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `only-perpetual-no-sacrifice.e.01` [shared] Only {move} holds the draw. The trick is the perpetual check in {cycleLine}.
- `only-perpetual-no-sacrifice.e.02` [shared] {move} is the only save: {cycleLine}.

**Analytical**
- `only-perpetual-no-sacrifice.a.01` [shared] Only {move} preserves a draw via the perpetual-check cycle {cycleLine}.

**Uninterested**
- `only-perpetual-no-sacrifice.u.01` [shared] Perpetual check.
- `only-perpetual-no-sacrifice.u.02` [shared] Draw by perpetual.
- `only-perpetual-no-sacrifice.u.03` [shared] Still checking.

### `perpetual-available-missed` · Missing a drawing perpetual

**Eligibility:** Preferred line proves a drawable recurring checking route, played move drops to losing; no actual checks claimed in unplayed branch.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `perpetual-available-missed.e.01` [shared] {best} would have held a draw with {cycleLine}. {move} misses that checking resource and leaves a losing position.

**Analytical**
- `perpetual-available-missed.a.01` [shared] The perpetual-check resource {cycleLine} is available with {best}; {move} loses the draw.

**Uninterested**
- `perpetual-available-missed.u.01` [shared] Draw gone.
- `perpetual-available-missed.u.02` [shared] Could’ve held.
- `perpetual-available-missed.u.03` [shared] Missed the draw.

### `perpetual-instead-of-win` · Choosing perpetual when a win exists

**Eligibility:** Played line objectively draws through perpetual and preferred reliable winning line exists; not a successful rescue. No claim actual draw unless game ended.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `perpetual-instead-of-win.e.01` [shared] The checks after {move} would hold a draw, but {best} was winning. The perpetual is safe, just not the best result here.

**Analytical**
- `perpetual-instead-of-win.a.01` [shared] {move} leads to a drawing perpetual through {cycleLine}; {best} retains a winning evaluation.

**Uninterested**
- `perpetual-instead-of-win.u.01` [shared] Win gone.
- `perpetual-instead-of-win.u.02` [shared] Back to level.
- `perpetual-instead-of-win.u.03` [shared] That lets the win slip.

### `perpetual-checking-side-breaks` · Checking side breaks own drawing resource

**Eligibility:** Established drawable perpetual; checking side deviates; verified position loses and no equivalent draw remains. Distinct from defender escaping by force.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `perpetual-checking-side-breaks.e.01` [shared] {move} breaks the checking cycle. {best} would have kept it going with {cycleLine}; now the drawing resource is gone.

**Analytical**
- `perpetual-checking-side-breaks.a.01` [shared] The checking side abandons the established perpetual with {move}; {best} preserves the draw, while the played move loses.

**Uninterested**
- `perpetual-checking-side-breaks.u.01` [shared] Draw gone.
- `perpetual-checking-side-breaks.u.02` [shared] Could’ve held.
- `perpetual-checking-side-breaks.u.03` [shared] Missed the draw.

### `endgame-mate-quiet-progress` · Quiet move preserves forced mate

**Eligibility:** Reliable mate score for mover persists with same shortest schedule or improves; no check or capture on actual move; no named technique unless separately verified.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `endgame-mate-quiet-progress.e.01` [shared] {move}. No check needed; the forced mate is still on.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `endgame-mate-quiet-progress.e.02` [shared] {nextMateIdea}. That's the point of {move}.
- `endgame-mate-quiet-progress.e.03` [shared; H] {move}. Even the quiet moves are on the mating schedule.
- `endgame-mate-quiet-progress.e.04` [shared] Still heading for mate with {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `endgame-mate-quiet-progress.a.01` [shared] The quiet move {move} preserves the shortest verified mate; {nextMateIdea}.

**Uninterested**
- `endgame-mate-quiet-progress.u.01` [shared] Still mate.
- `endgame-mate-quiet-progress.u.02` [shared] Getting there.
- `endgame-mate-quiet-progress.u.03` [shared] On we go.
- `endgame-mate-quiet-progress.u.04` [shared] One step closer.
- `endgame-mate-quiet-progress.u.05` [shared] Not long now.


**Uninterested but Interested**
- `endgame-mate-quiet-progress.ubi.01` [shared] We're still heading towards checkmate. I'm starting to consider what to have after the game.
- `endgame-mate-quiet-progress.ubi.02` [shared] Another step towards the finish. The credits are warming up.
- `endgame-mate-quiet-progress.ubi.03` [shared] The mating sequence continues. I am respectfully reserving my applause for the actual ending.

### `winning-endgame-no-mate-proof` · Routine accurate winning ending without mate proof

**Eligibility:** Mover is winning by reliable score/tablebase and played move preserves win band; no reliable mate score or proof; actual grade not adverse.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `winning-endgame-no-mate-proof.e.01` [shared] {move} {boardAction}. Still winning.
- `winning-endgame-no-mate-proof.e.02` [your] You're winning. Keep it uncomplicated.
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `winning-endgame-no-mate-proof.e.03` [opponent] They're still winning after {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `winning-endgame-no-mate-proof.e.04` [shared; H; quiet-deadpan] {move}. No need to audition for a tactics puzzle.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.
- `winning-endgame-no-mate-proof.e.05` [shared] {move}. The advantage remains.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `winning-endgame-no-mate-proof.e.06` [shared; H; quiet-deadpan] A little endgame housekeeping. {move} {boardAction}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `winning-endgame-no-mate-proof.a.01` [shared] {move} {playedAction}; the evaluation remains winning for {moverColor}, without a verified mate claim.

**Uninterested**
- `winning-endgame-no-mate-proof.u.01` [shared] Still winning.
- `winning-endgame-no-mate-proof.u.02` [shared] Carry on.
- `winning-endgame-no-mate-proof.u.03` [shared] No need to fuss.
- `winning-endgame-no-mate-proof.u.04` [shared] Fine.
- `winning-endgame-no-mate-proof.u.05` [shared] On we go.
- `winning-endgame-no-mate-proof.u.06` [shared] {move}. Still ahead.


**Uninterested but Interested**
- `winning-endgame-no-mate-proof.ubi.01` [shared] Still winning. I'm quite happy to watch this without an accompanying lecture.
- `winning-endgame-no-mate-proof.ubi.02` [shared] The advantage remains. Nothing particularly dramatic, which is probably for the best.

### `winning-endgame-mate-delayed` · Longer mate but win retained

**Eligibility:** Mover has reliable forced mate after actual move; comparable preferred mate shorter after ply accounting; no loss of win.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `winning-endgame-mate-delayed.e.01` [shared] Mate is still there after {move}, but {best} would finish sooner.
- `winning-endgame-mate-delayed.e.02` [shared; H] {move} takes the scenic route to mate. {best} was quicker.
- `winning-endgame-mate-delayed.e.03` [shared] {move} keeps the forced mate. No need to hurry, though {best} was quicker.

**Analytical**
- `winning-endgame-mate-delayed.a.01` [shared] The forced win survives {move}, but the mate distance increases from {rootMateDistance} to {playedRootMateDistance} compared at the same root.

**Uninterested**
- `winning-endgame-mate-delayed.u.01` [shared] Still mate. Slower, though.
- `winning-endgame-mate-delayed.u.02` [shared] Taking the scenic route.
- `winning-endgame-mate-delayed.u.03` [shared] Mate’s still there.


**Uninterested but Interested**
- `winning-endgame-mate-delayed.ubi.01` [shared] The mate is still there, just taking the scenic route. I suppose we have time.
- `winning-endgame-mate-delayed.ubi.02` [shared] We can still finish this, but apparently the credits have been postponed.

### `endgame-stalemate-near-miss` · Preserving a win by avoiding stalemate

**Eligibility:** Preferred or played move avoids an independently verified immediate stalemate alternative; winning outcome preserved; actual move is not stalemate.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `endgame-stalemate-near-miss.e.01` [shared] {move} keeps the win without stalemating the king. {badAlternative} would leave {otherColor} with no legal moves and no check.

**Analytical**
- `endgame-stalemate-near-miss.a.01` [shared] {move} preserves the winning position; the rejected alternative {badAlternative} results in stalemate.

**Uninterested**
- `endgame-stalemate-near-miss.u.01` [shared] Avoids stalemate.
- `endgame-stalemate-near-miss.u.02` [shared] Still winning.
- `endgame-stalemate-near-miss.u.03` [shared] No stalemate.

## 18. New boundary, uniqueness and literal-board scenarios

### `first-move-white` · White’s first move from the standard initial position

**Eligibility:** First actual White ply, standard initial position; use verified literal board action. Opening purpose requires independent evidence.

**Enthusiastic**
- `first-move-white.e.01` [shared] And we're off! {move}. {openingPoint}.
  - Guard: Requires verified opening purpose.
- `first-move-white.e.02` [your] You start with {move}. {openingPoint}.
  - Guard: Requires verified opening purpose.
- `first-move-white.e.03` [opponent] They open with {move}. {openingPoint}.
  - Guard: Requires verified opening purpose.
- `first-move-white.e.04` [shared] {move}. A game of chess has officially begun.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `first-move-white.e.05` [shared; H] The board has been disturbed. {move}.
- `first-move-white.e.06` [shared] {move} opens the game. {boardAction}.

**Analytical**
- `first-move-white.a.01` [shared] White begins with {move}, which {boardAction}. {openingPoint}.
- `first-move-white.a.02` [shared] White opens with {move}, which {boardAction}.

**Uninterested**
- `first-move-white.u.01` [shared] And we’re off.
- `first-move-white.u.02` [shared] Game begins.
- `first-move-white.u.03` [shared] {move}.
- `first-move-white.u.04` [shared] A game of chess, then.
- `first-move-white.u.05` [shared] Right. Let’s begin.


**Uninterested but Interested**
- `first-move-white.ubi.01` [shared] And we're off with {move}! I have high hopes for this game, and absolutely no guarantees.
- `first-move-white.ubi.02` [shared] Welcome to the chess. We've moved one piece and the drama is still largely theoretical.
- `first-move-white.ubi.03` [shared] {move} to begin. Lovely. Let's see how long it takes for something ridiculous to happen.

### `first-move-black` · Black’s first response

**Eligibility:** First actual Black ply from the standard start; use actual move and literal board action. Opening purpose requires independent evidence.

**Enthusiastic**
- `first-move-black.e.01` [shared] Black answers with {move}. {openingPoint}.
  - Guard: Requires verified opening purpose.
- `first-move-black.e.02` [your] Your reply is {move}. {openingPoint}.
  - Guard: Requires verified opening purpose.
- `first-move-black.e.03` [opponent] They respond with {move}. {openingPoint}.
  - Guard: Requires verified opening purpose.
- `first-move-black.e.04` [shared] {move}. Now both sides are underway.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `first-move-black.e.05` [shared; H] Black has joined the proceedings: {move}.

**Analytical**
- `first-move-black.a.01` [shared] Black's first move, {move}, {boardAction}. {openingPoint}.
- `first-move-black.a.02` [shared] Black answers with {move}, which {boardAction}.

**Uninterested**
- `first-move-black.u.01` [shared] Black replies.
- `first-move-black.u.02` [shared] And now Black.
- `first-move-black.u.03` [shared] {move}.
- `first-move-black.u.04` [shared] Both sides underway.


**Uninterested but Interested**
- `first-move-black.ubi.01` [shared] Black has responded with {move}. Both parties have officially attended the meeting.
- `first-move-black.ubi.02` [shared] And now the other side joins in. It would have been a rather short game otherwise.

### `first-move-custom` · First move from a custom starting position

**Eligibility:** First recorded legal move from FEN or nonstandard start; do not assume an opening or suppress an adverse grade.

**Enthusiastic**
- `first-move-custom.e.01` [shared] We start from this position with {move}. {boardAction}.
- `first-move-custom.e.02` [shared] {moverColor} plays {move} first. {playedReason}.

**Analytical**
- `first-move-custom.a.01` [shared] The first recorded move from the supplied starting position is {move}; it {boardAction}.

**Uninterested**
- `first-move-custom.u.01` [shared] Here we go.
- `first-move-custom.u.02` [shared] {move}.
- `first-move-custom.u.03` [shared] Starting from here.


**Uninterested but Interested**
- `first-move-custom.ubi.01` [shared] We begin from this position with {move}. I've arrived partway through the story, apparently.
- `first-move-custom.ubi.02` [shared] {move} starts our little journey from here. I am curious how this one ends.

### `last-move-timeout` · Final recorded move: timeout

**Eligibility:** Final recorded ply; trustworthy explicit termination metadata identifies the timed-out player and actual result. Do not infer the result from flag alone.

**Enthusiastic**
- `last-move-timeout.e.01` [shared] {move} was the last move. {timedOutColor} ran out of time.
- `last-move-timeout.e.02` [shared] The clock decides this one. {timedOutColor} flagged after {move}; {result}.

**Analytical**
- `last-move-timeout.a.01` [shared] The game terminates on time after {move}; {timedOutColor} flagged and the recorded result is {result}.

**Uninterested**
- `last-move-timeout.u.01` [shared] Time. {timedOutColor} flagged.
- `last-move-timeout.u.02` [shared] Clock decides it.


**Uninterested but Interested**
- `last-move-timeout.ubi.01` [shared] {timedOutColor} ran out of time. The clock, rather rudely, has had the final word.
- `last-move-timeout.ubi.02` [shared] Time is up. Apparently the clock was less patient than I was.

### `last-move-agreement` · Final recorded move: agreed draw

**Eligibility:** Final recorded ply and explicit draw agreement metadata; not merely result 1/2–1/2.

**Enthusiastic**
- `last-move-agreement.e.01` [shared] After {move}, the players agreed to a draw.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `last-move-agreement.e.02` [shared] That’s where they called it a draw: {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `last-move-agreement.e.03` [shared] {move} was the last move before the draw agreement. {finalContext}.

**Analytical**
- `last-move-agreement.a.01` [shared] After {move}, the players agree to a draw; {finalContext}.

**Uninterested**
- `last-move-agreement.u.01` [shared] Agreed draw.
- `last-move-agreement.u.02` [shared] They agreed to draw.


**Uninterested but Interested**
- `last-move-agreement.ubi.01` [shared] They've agreed a draw. A surprisingly diplomatic conclusion to all that moving about.
- `last-move-agreement.ubi.02` [shared] An agreed draw. Everyone has decided that a little less chess would be agreeable.

### `last-move-unknown` · Final recorded move: unknown termination

**Eligibility:** Final recorded ply and known final result, but no reliable termination reason. Do not infer cause.

**Enthusiastic**
- `last-move-unknown.e.01` [shared] The game record ends at {move}, with result {result}.
- `last-move-unknown.e.02` [shared] And that is the last recorded move. {move}; {result}. The reason isn’t given.

**Analytical**
- `last-move-unknown.a.01` [shared] The last recorded move is {move}; result {result}. Termination reason unconfirmed.

**Uninterested**
- `last-move-unknown.u.01` [shared] That’s the last move.
- `last-move-unknown.u.02` [shared] {result}. Reason unspecified.


**Uninterested but Interested**
- `last-move-unknown.ubi.01` [shared] And that's the last recorded move, {move}. I won't invent a dramatic reason for the ending.

### `last-move-incomplete` · End of incomplete game record

**Eligibility:** Final supplied ply; result * or unknown; no actual terminal board event.

**Enthusiastic**
- `last-move-incomplete.e.01` [shared] That is as far as this game goes. No result recorded.
  - Guard: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism. Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `last-move-incomplete.e.02` [shared] {move}. That is the last move we have, but the result is missing.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.

**Analytical**
- `last-move-incomplete.a.01` [shared] The supplied record ends at {move}; the game result is unfinished or unknown.

**Uninterested**
- `last-move-incomplete.u.01` [shared] Record ends here.
- `last-move-incomplete.u.02` [shared] No result recorded.


**Uninterested but Interested**
- `last-move-incomplete.ubi.01` [shared] That's where the record stops. I was expecting another episode, but apparently this is all we've got.

### `last-move-adjudication` · Final move: other confirmed termination

**Eligibility:** Final recorded ply and trustworthy explicit termination reason (e.g. adjudication or abandonment) and result; not resignation or timeout.

**Enthusiastic**
- `last-move-adjudication.e.01` [shared] The game ends after {move}, by {terminationReason}.
- `last-move-adjudication.e.02` [shared] {move} was the last move; {terminationReason} decided the result, {result}.

**Analytical**
- `last-move-adjudication.a.01` [shared] Recorded termination after {move}: {terminationReason}; result {result}.

**Uninterested**
- `last-move-adjudication.u.01` [shared] Game ends by {terminationReason}.
- `last-move-adjudication.u.02` [shared] That’s the end. {result}.


**Uninterested but Interested**
- `last-move-adjudication.ubi.01` [shared] That's the end of the recorded game. A rather administrative final chapter.

### `great-only-winning` · Great: only move retaining a winning edge

**Eligibility:** Great grade; at least two legal moves; only the played move retains winning band, with exhaustive uniqueProof. Require a verified mechanism for explanatory variants.

**Enthusiastic**
- `great-only-winning.e.01` [shared] That's the one! Only {move} keeps the winning advantage. {playedReason}.
- `great-only-winning.e.02` [shared] {move} is the only move that keeps the winning advantage. {badAlternative} would allow {badOutcome}.
- `great-only-winning.e.03` [your] You found it! Only {move} keeps the winning advantage. {playedReason}.
- `great-only-winning.e.04` [opponent] Credit to them: only {move} keeps the winning advantage. {playedReason}.

**Analytical**
- `great-only-winning.a.01` [shared] Only {move} retains the winning outcome among the verified legal alternatives; {playedReason}. {badAlternative} fails because {badReason}.
- `great-only-winning.a.02` [shared] {move} is the sole legal candidate retaining a winning evaluation; {playedReason}.

**Uninterested**
- `great-only-winning.u.01` [shared] Only move staying winning.
- `great-only-winning.u.02` [shared] Only one keeps the advantage.
- `great-only-winning.u.03` [shared] {move}. Good find.


**Uninterested but Interested**
- `great-only-winning.ubi.01` [shared] Only one good answer, and {move} was it. That's a rather impressive way to avoid a very annoying conversation.
- `great-only-winning.ubi.02` [your] You found the one move that does the job! I would have spent considerably longer looking at the ceiling.
- `great-only-winning.ubi.03` [opponent] They found the one move they needed. How unnecessarily competent of them.

### `great-only-good` · Great: only acceptable move

**Eligibility:** Great grade; at least two legal moves; played move alone meets quality threshold, exhaustive uniqueProof; do not imply draw or win unless verified.

**Enthusiastic**
- `great-only-good.e.01` [shared] That's the one! Only {move} is good enough here. {playedReason}.
- `great-only-good.e.02` [shared] {move} is the only good move here. {badAlternative} would allow {badOutcome}.
- `great-only-good.e.03` [your] You found it! Only {move} works here. {playedReason}.
- `great-only-good.e.04` [opponent] Credit to them: only {move} works here. {playedReason}.
- `great-only-good.e.05` [shared] Only {move} keeps the position in good shape. {playedReason}.
- `great-only-good.e.06` [your] There were other legal moves, but you needed {move}. {playedReason}.

**Analytical**
- `great-only-good.a.01` [shared] {move} is the sole move meeting the quality threshold in the verified legal set; {playedReason}. {badAlternative} fails because {badReason}.
- `great-only-good.a.02` [your] Your move, {move}, is the sole acceptable move out of {legalCount} legal moves. It {playedAction}; {badAlternative} fails because {badReason}.
- `great-only-good.a.03` [opponent] Your opponent's move {move} is the sole acceptable move out of {legalCount} legal moves. {playedReason}; {badAlternative} would allow {badOutcome}.
- `great-only-good.a.04` [shared] Only {move} meets the quality threshold; {playedReason}.

**Uninterested**
- `great-only-good.u.01` [shared] Only good move.
- `great-only-good.u.02` [shared] {move}. Only one that works.
- `great-only-good.u.03` [shared] Had to find that.
- `great-only-good.u.04` [shared] Good find.


**Uninterested but Interested**
- `great-only-good.ubi.01` [shared] Only one good answer, and {move} was it. That's a rather impressive way to avoid a very annoying conversation.
- `great-only-good.ubi.02` [your] You found the one move that does the job! I would have spent considerably longer looking at the ceiling.
- `great-only-good.ubi.03` [opponent] They found the one move they needed. How unnecessarily competent of them.

### `great-only-mate` · Great: only move preserving forced mate

**Eligibility:** Great grade, at least two legal moves, only the played move preserves forced mate (not merely shortest mate); exhaustive or tactical proof.

**Enthusiastic**
- `great-only-mate.e.01` [shared] That's the one! Only {move} keeps the forced mate. {nextMateIdea}.
- `great-only-mate.e.02` [shared] {move} is the only move that keeps the forced mate. {badAlternative} would allow {badOutcome}.
- `great-only-mate.e.03` [your] You found it! Only {move} keeps the forced mate. {nextMateIdea}.
- `great-only-mate.e.04` [opponent] Credit to them: only {move} keeps the forced mate. {nextMateIdea}.

**Analytical**
- `great-only-mate.a.01` [shared] Only {move} preserves the verified forced mate in the legal candidate set. {nextMateIdea}.
- `great-only-mate.a.02` [shared] {move} is the sole legal candidate that preserves a forced mate. {playedLine}.

**Uninterested**
- `great-only-mate.u.01` [shared] Only move keeping mate.
- `great-only-mate.u.02` [shared] {move}. Had to find that.


**Uninterested but Interested**
- `great-only-mate.ubi.01` [shared] Only one good answer, and {move} was it. That's a rather impressive way to avoid a very annoying conversation.
- `great-only-mate.ubi.02` [your] You found the one move that does the job! I would have spent considerably longer looking at the ceiling.
- `great-only-mate.ubi.03` [opponent] They found the one move they needed. How unnecessarily competent of them.

### `great-only-resistance` · Great: unique adequate defence

**Eligibility:** Great grade, at least two legal moves; unique move avoiding the specific verified bad outcome or meeting calibrated resistance threshold; all legal alternatives checked.

**Enthusiastic**
- `great-only-resistance.e.01` [shared] {move}! The only way to avoid {badOutcome}. {playedReason}.
  - Guard: Use only the unique avoidance subcase, not merely unique calibrated resistance threshold.
- `great-only-resistance.e.02` [your] You found the one move that avoids {badOutcome}. {playedReason}.
  - Guard: Use only the unique avoidance subcase, not merely unique calibrated resistance threshold.

**Analytical**
- `great-only-resistance.a.01` [shared] Only {move} satisfies the verified resistance threshold; {badAlternative} would allow {badOutcome}.

**Uninterested**
- `great-only-resistance.u.01` [shared] Only way to avoid that.
  - Guard: Use only the unique avoidance subcase, not merely unique calibrated resistance threshold.
- `great-only-resistance.u.02` [shared] {move}. Good resistance.


**Uninterested but Interested**
- `great-only-resistance.ubi.01` [shared] Only one good answer, and {move} was it. That's a rather impressive way to avoid a very annoying conversation.
- `great-only-resistance.ubi.02` [your] You found the one move that does the job! I would have spent considerably longer looking at the ceiling.
- `great-only-resistance.ubi.03` [opponent] They found the one move they needed. How unnecessarily competent of them.

### `great-unique-unconfirmed` · Great: standout among searched moves

**Eligibility:** Great grade, played move leads compared candidates by meaningful stable gap, but exhaustive uniqueness not established; runnerUp must be distinct and comparable.

**Enthusiastic**
- `great-unique-unconfirmed.e.01` [shared] {move} stands out among the moves we can compare. {playedReason}.
- `great-unique-unconfirmed.e.02` [shared] Lovely find. {move} {playedAction}.
- `great-unique-unconfirmed.e.03` [shared] {move} is stronger than {runnerUp}. {playedReason}.

**Analytical**
- `great-unique-unconfirmed.a.99` [shared] {move} {boardAction}.

**Uninterested**
- `great-unique-unconfirmed.u.01` [shared] Good find.
- `great-unique-unconfirmed.u.02` [shared] Nice one.
- `great-unique-unconfirmed.u.03` [shared] That was important.
- `great-unique-unconfirmed.u.04` [shared] Well spotted.
- `great-unique-unconfirmed.u.05` [shared] {move}. Good.

### `board-quiet` · Literal quiet relocation

**Eligibility:** Actual noncapture, nonchecking, nonpromotion, noncastling move; no stronger verified fact. Neutral on grade.

**Enthusiastic**
- `board-quiet.e.01` [shared] {movingPiece} to {dest}.
- `board-quiet.e.02` [shared] {move} {boardAction}.
- `board-quiet.e.03` [shared; H; quiet-deadpan] The {movingPiece} has changed postcodes. {from} to {dest}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet.e.04` [shared; H; quiet-deadpan] {move}. The board's furniture has been rearranged slightly.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet.e.05` [shared; H; quiet-deadpan] A trip from {from} to {dest}. No postcards necessary.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet.e.06` [shared] {move}. On we go.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `board-quiet.e.07` [shared; H; quiet-deadpan] And the {movingPiece} goes over there. {dest}, to be precise.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet.e.08` [shared; H; quiet-deadpan] The {movingPiece} has moved. Tremendous developments.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet.e.09` [shared; H; quiet-deadpan] {move}. History will probably cope.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet.e.10` [shared; H; quiet-deadpan] The {movingPiece} is now on {dest}, in case anyone was wondering.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet.e.11` [shared; H; quiet-deadpan] A {movingPiece} has gone somewhere else. Specifically, {dest}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet.e.12` [shared; H; quiet-deadpan] {move}. The board looks marginally different.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.

**Analytical**
- `board-quiet.a.01` [shared] {move} relocates the {movingPiece} from {from} to {dest}.

**Uninterested**
- `board-quiet.u.01` [shared] A move has been made.
- `board-quiet.u.02` [shared] Right.
- `board-quiet.u.03` [shared] {movingPiece} to {dest}.
- `board-quiet.u.04` [shared] There it goes.
- `board-quiet.u.05` [shared] Next.
- `board-quiet.u.06` [shared] Nothing much to report.


**Uninterested but Interested**
- `board-quiet.ubi.01` [shared] {move}. A very pleasant move for those of us who enjoy watching pieces change addresses.
- `board-quiet.ubi.02` [shared] Not exactly the stuff of a movie trailer, but I am still here.
- `board-quiet.ubi.03` [shared] The {movingPiece} has gone from {from} to {dest}. I trust the journey was pleasant.
- `board-quiet.ubi.04` [shared] I'm not going to pretend that every turn is a major cultural event. On we go.
- `board-quiet.ubi.05` [shared] Well, something moved. I was beginning to wonder whether we'd paused the recording.
- `board-quiet.ubi.06` [shared] A modest little chapter in the continuing saga of these thirty-two starting pieces.

### `board-new-control` · Literal new square control

**Eligibility:** Actual move creates geometric control over named squares; compare before/after. No claim of safe occupation or strategic benefit.

**Enthusiastic**
- `board-new-control.e.01` [shared] From {dest}, the {movingPiece} now controls {squares}.
- `board-new-control.e.02` [shared] {move} picks up control of {squares}.
- `board-new-control.e.03` [shared; H; quiet-deadpan] A slightly bigger jurisdiction for the {movingPiece}: {squares}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `board-new-control.a.01` [shared] The relocation {move} adds geometric control of {squares}.

**Uninterested**
- `board-new-control.u.01` [shared] More squares.
- `board-new-control.u.02` [shared] Controls {squares}.
- `board-new-control.u.03` [shared] New squares.

### `board-new-attack` · Literal new attack

**Eligibility:** Actual moving piece newly attacks named opposing target; verify geometry, no assumption of net material gain.

**Enthusiastic**
- `board-new-attack.e.01` [shared] {move} puts pressure on {target}.
- `board-new-attack.e.02` [shared] From {dest}, the {movingPiece} now attacks {target}.
- `board-new-attack.e.03` [shared] {target} is under attack after {move}.

**Analytical**
- `board-new-attack.a.01` [shared] After {move}, the {movingPiece} on {dest} newly attacks {target}.

**Uninterested**
- `board-new-attack.u.01` [shared] An attack.
- `board-new-attack.u.02` [shared] Attacks {target}.
- `board-new-attack.u.03` [shared] New pressure.

### `board-new-defence` · Literal new defender

**Eligibility:** Actual moving piece adds a legal defender of named friendly target; no claim that all threats are neutralised.

**Enthusiastic**
- `board-new-defence.e.01` [shared] {move} adds protection to {target}.
- `board-new-defence.e.02` [shared] Another defender for {target}.
- `board-new-defence.e.03` [shared; H; quiet-deadpan] {target} has acquired some company. {move} adds a defender.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.

**Analytical**
- `board-new-defence.a.01` [shared] The {movingPiece} on {dest} legally defends {target} after {move}.

**Uninterested**
- `board-new-defence.u.01` [shared] More protection.
- `board-new-defence.u.02` [shared] Another defender.

### `board-quiet-king` · Literal quiet king move

**Eligibility:** Actual king relocation, not castling, capture or check; no unsupported safety claim.

**Enthusiastic**
- `board-quiet-king.e.01` [shared] King to {dest}.
- `board-quiet-king.e.02` [shared] {move}. The king moves over.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `board-quiet-king.e.03` [shared; H; quiet-deadpan] The king takes a little walk to {dest}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet-king.e.04` [shared; H; quiet-deadpan] A royal change of address: {dest}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet-king.e.05` [shared] {move}.
  - Guard: Reaction budget applies; critical positions with available causal evidence must use that evidence.
- `board-quiet-king.e.06` [shared; H; quiet-deadpan] The king has opted for {dest}. A brief royal outing.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet-king.e.07` [shared; H; quiet-deadpan] King to {dest}. A modest expedition.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.

**Analytical**
- `board-quiet-king.a.01` [shared] The king relocates from {from} to {dest} with {move}.

**Uninterested**
- `board-quiet-king.u.01` [shared] King moves.
- `board-quiet-king.u.02` [shared] King to {dest}.
- `board-quiet-king.u.03` [shared] A little walk.
- `board-quiet-king.u.04` [shared] Over there, then.


**Uninterested but Interested**
- `board-quiet-king.ubi.01` [shared] The king has decided to go for a little outing. Lovely weather on {dest}, apparently.
- `board-quiet-king.ubi.02` [shared] {move}. A royal visit to another square. I hope the accommodation is satisfactory.

### `board-quiet-pawn` · Literal quiet pawn advance

**Eligibility:** Actual noncapturing nonpromotion pawn move; squares are legal on-board geometric attack squares after move.

**Enthusiastic**
- `board-quiet-pawn.e.01` [shared] {move} advances the pawn to {dest}.
- `board-quiet-pawn.e.02` [shared] The pawn goes forward, gaining control of {squares}.
- `board-quiet-pawn.e.03` [shared; H; quiet-deadpan] The pawn has made a small but irreversible life decision. {move}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet-pawn.e.04` [shared; H; quiet-deadpan] {move}. No reverse gear on that one.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet-pawn.e.05` [shared] Pawn to {dest}. On we go.
- `board-quiet-pawn.e.06` [shared; H; quiet-deadpan] A small step for the pawn: {dest}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet-pawn.e.07` [shared; H; quiet-deadpan] The pawn’s journey continues. {move}.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.
- `board-quiet-pawn.e.08` [shared; H; quiet-deadpan] {move}. The pawn remains committed to going forwards.
  - Guard: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose. Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.

**Analytical**
- `board-quiet-pawn.a.01` [shared] The pawn advances to {dest} and attacks {squares} after {move}.

**Uninterested**
- `board-quiet-pawn.u.01` [shared] Pawn forward.
- `board-quiet-pawn.u.02` [shared] {move}.
- `board-quiet-pawn.u.03` [shared] There goes a pawn.
- `board-quiet-pawn.u.04` [shared] Pawn to {dest}.


**Uninterested but Interested**
- `board-quiet-pawn.ubi.01` [shared] The pawn has made a small but irreversible life decision. Good for it.
- `board-quiet-pawn.ubi.02` [shared] Pawn forward. It has now committed to this particular direction of travel.
- `board-quiet-pawn.ubi.03` [shared] {move}. An exciting development for one individual pawn, if not for the wider audience.

### `board-grade-factual` · Board-grounded grade fallback

**Eligibility:** Actual board action plus reliable displayed grade; no causal detector required. Use after more specific fallback fails.

**Enthusiastic**
- `board-grade-factual.e.01` [shared] {move} {boardAction}.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `board-grade-factual.e.02` [shared] {move}: {grade}.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.
- `board-grade-factual.e.03` [shared] {movingPiece} from {from} to {dest}.
  - Guard: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.

**Analytical**
- `board-grade-factual.a.01` [shared] {move} {boardAction}; classification {grade}.

**Uninterested**
- `board-grade-factual.u.01` [shared] {move}.
- `board-grade-factual.u.02` [shared] Right, next.
- `board-grade-factual.u.03` [shared] That happened.

## 19. Complete placeholder registry

All new fields are proposed until integrated. The following table covers every token referenced by the selectable library. Existing unused v2 aliases may remain supported for compatibility, but must not be used as a substitute for correctly bound roles. See §0.6 for grammar.

| Field | Meaning / format |
|---|---|
| `{accept}` | Legal acceptance of the offer in its checked branch. |
| `{actualFinishLine}` | Recorded historical finishing sequence, not PV. |
| `{afterMateDistance}` | Attacking turns from the after-position, with attacker explicitly bound. |
| `{badAlternative}` | Distinct rejected legal candidate, root or after-move as scenario requires. |
| `{badOutcome}` | Noun phrase describing adverse consequence of badAlternative, e.g. a royal fork on e4 or mate in two. |
| `{badReason}` | Complete factual clause of why badAlternative fails. |
| `{best}` | Preferred distinct candidate root SAN; may equal played only in non-comparison contexts. |
| `{bestBenefit}` | Bare infinitive verb phrase describing independently verified benefit in the named branch. |
| `{bestDest}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{bestEndingType}` | Grammatical noun phrase for alternative ending. |
| `{bestEval}` | Preferred candidate score normalised to same mover. |
| `{bestGoal}` | Noun/gerund phrase of independently verified preferred benefit. |
| `{bestLine}` | Verified preferred line including preferred root SAN. |
| `{bestMethod}` | Gerund phrase identifying the verified mechanism in the named branch. |
| `{bestMotif}` | Motif in preferred branch. |
| `{bestMovingPiece}` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `{bestNetGain}` | Grammatical noun phrase of preferred branch net gain. |
| `{bestReason}` | Complete factual clause of preferred mechanism; no leading because. |
| `{bishopColorEffect}` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |
| `{bishopPairAdvantage}` | Noun phrase describing concrete benefit of bishop pair. |
| `{bishopPairEffect}` | Complete clause explaining verified bishop pair effect. |
| `{bishopSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{blocker}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{blockingPawns}` | Grammatical plural noun phrase naming restricting pawns. |
| `{boardAction}` | Third-person present verb phrase describing literal board change, e.g. moves the knight from f3 to g5; no inferred purpose. |
| `{branchOutcome}` | Complete factual clause describing outcome of the referenced hypothetical branch. |
| `{captureReply}` | Verified profitable capture against the target, in the appropriate hypothetical branch. |
| `{captureSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{capturedPiece}` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `{capturedTarget}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{checkSequence}` | Legal checking sequence, branch and actor bound. |
| `{checker}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{checkerA}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{checkerB}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{checkerSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{checks}` | List of legal checks from the stated branch. |
| `{claimStatus}` | Complete clause distinguishing claim available from claim made. |
| `{coordinatingPieces}` | Grammatical noun phrase listing coordinated pieces. |
| `{coordinationEffect}` | Complete clause explaining actual piece coordination. |
| `{cycleLine}` | Verified repeatable checking cycle, legal position state and drawing outcome proved. |
| `{cycleSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{defenceReason}` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |
| `{defender}` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `{defenderSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{dest}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{developmentCost}` | Complete clause giving concrete cost of delayed development. |
| `{drawEvidence}` | Complete factual clause proving the applicable draw rule. |
| `{drawLine}` | Verified drawing continuation, not necessarily actual history. |
| `{drawRule}` | Exact supported rule/termination label. |
| `{endingAssessment}` | Complete clause describing outcome or mechanism in resulting ending. |
| `{endingContrast}` | Complete clause comparing verified played/preferred endings. |
| `{endingType}` | Grammatical noun phrase for actual/checked ending. |
| `{escapeSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{escapeSquares}` | Grammatical list of exact algebraic squares for the named role. |
| `{eval}` | Played candidate score normalised to mover. |
| `{evasionMethod}` | Gerund phrase describing legal evasion, e.g. interposing the bishop on e2. |
| `{expectedRecapture}` | Expected legal recapture displaced by the intermediate move. |
| `{expectedRootMateDistance}` | Earlier expected mate schedule normalised to current pre-move root. |
| `{file}` | Single lowercase file letter. |
| `{finalContext}` | Complete clause about final board state; no implied cause of resignation/agreement. |
| `{finalMove}` | Actual final recorded move. |
| `{firstMaterialMove}` | First material event in the compared line. |
| `{followup}` | Legal continuation move, with branch and ply offset. |
| `{followupBenefit}` | Bare infinitive verb phrase describing independently verified benefit in the named branch. |
| `{followupReason}` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |
| `{fortressReason}` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |
| `{from}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{goodMoves}` | At least three distinct acceptable alternative SAN moves, formatted as a list. |
| `{grade}` | Actual displayed classifier grade. |
| `{halfmoveCount}` | Actual halfmove clock after move. |
| `{kingDest}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{kingPositions}` | Complete clause locating both kings. |
| `{kingRisk}` | Noun phrase describing verified danger to king. |
| `{kingRouteEnd}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{kingRouteLine}` | Verified king route, with relevant move order. |
| `{kingRouteStart}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{kingSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{lastMaterialMove}` | Last relevant capture in the common comparison horizon. |
| `{legalCount}` | Number of legal moves before the selected move. |
| `{lineBeneficiary}` | Colour gaining access to the verified opened line. |
| `{lossMove}` | Move that actually loses/captures the specified material in the checked line. |
| `{lossTarget}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{lostGuard}` | Noun phrase naming removed protection or escape. |
| `{majorityEffect}` | Complete clause describing verified majority effect. |
| `{mateGeometry}` | Complete clause describing checker, victim king and escape restriction with squares. |
| `{matePattern}` | Verified named mating pattern. |
| `{mateTechnique}` | Verified named mating technique, not a guess from material alone. |
| `{materialBeneficiary}` | Colour receiving net material gain. |
| `{matingPieceA}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{matingPieceB}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{mobilityChange}` | Complete clause giving exact gain/loss in useful squares. |
| `{motif}` | Verified motif name (noun phrase). |
| `{motifMechanism}` | Complete factual clause explaining the verified motif. |
| `{move}` | Actual selected move, SAN. |
| `{move1}` | First actual motif occurrence, numbered SAN. |
| `{move2}` | Second actual motif occurrence, numbered SAN. |
| `{moverColor}` | Actual mover (White/Black). |
| `{movingPiece}` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `{netMaterialLabel}` | Grammatical noun phrase for exact verified net material delta, e.g. a rook or two pawns; only if common horizon supports it. |
| `{newAccess}` | Noun phrase/list of newly accessible useful squares or lines. |
| `{newWeakness}` | Noun phrase naming newly vulnerable feature. |
| `{nextMateIdea}` | Complete clause explaining next verified mating idea; not a forced reply unless proved. |
| `{numberedMove}` | Selected move, numbered SAN. |
| `{oldThreat}` | Previously verified threat, SAN or specific noun phrase. |
| `{openedFeature}` | Article-bearing noun phrase of opened line/feature. |
| `{opening}` | Verified opening name. |
| `{openingPoint}` | Complete factual clause explaining central control, development or concrete opening feature; do not guess intention. |
| `{opportunity}` | Noun phrase naming concrete resource. |
| `{oppositionEffect}` | Complete clause stating verified consequence of opposition. |
| `{otherColor}` | Non-mover (White/Black). |
| `{ownBlockers}` | Grammatical noun phrase of king-side pieces blocking escape. |
| `{passerAdvantage}` | Noun phrase describing concrete benefit of passed pawn(s). |
| `{passerEffect}` | Complete clause explaining verified passer effect. |
| `{passerSquares}` | Grammatical list of exact algebraic squares for the named role. |
| `{pawnAdvanceBlocker}` | Noun phrase identifying actual restriction on advance. |
| `{pawnSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{playedAction}` | Third-person verb phrase of verified played board/line action. |
| `{playedActionSecondPerson}` | Second-person present verb phrase grounded in board/line evidence. |
| `{playedBenefit}` | Bare infinitive verb phrase describing independently verified benefit in the named branch. |
| `{playedGoal}` | Noun/gerund phrase of independently verified played benefit. |
| `{playedLine}` | Verified continuation after the actual move; include enough plies to support the claim. |
| `{playedMethod}` | Gerund phrase identifying the verified mechanism in the named branch. |
| `{playedMotif}` | Motif in played branch. |
| `{playedReason}` | Complete factual clause of causal mechanism; no leading because. |
| `{playedRootMateDistance}` | Played route mate distance measured from same pre-move root. |
| `{previousEval}` | Before-state score from same mover perspective. |
| `{previousMove}` | Immediately preceding recorded move, SAN. |
| `{priorAdvantage}` | Noun phrase of verified prior advantage. |
| `{promotionPiece}` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `{promotionSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{queenPromotionFailure}` | Complete clause explaining why queen promotion fails; phrase after allows must be reformulated if needed. |
| `{queenSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{raceResult}` | Complete clause specifying who promotes first and consequence. |
| `{rank}` | Board rank number 1–8. |
| `{ray}` | Grammatical attack/defence line label, e.g. the a2–g8 diagonal. |
| `{rearTarget}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{recaptureMove}` | Legal recapture in the stated line. |
| `{recoveredMaterial}` | Grammatical noun phrase of recovered material. |
| `{recoveryMove}` | Legal recovery move in the checked line. |
| `{recurringReason}` | Complete factual clause identifying common concrete mechanism. |
| `{refutation}` | Verified reply to badAlternative, not to played move. |
| `{remainingMaterial}` | Exact material on board, grammatical phrase. |
| `{repeatMove}` | Earlier matching legal position, numbered SAN. |
| `{reply}` | Specific verified candidate reply after the played move unless explicitly bound to another branch. |
| `{replyAction}` | Third-person verb phrase of verified reply action. |
| `{replyBenefit}` | Bare infinitive verb phrase describing independently verified benefit in the named branch. |
| `{replyCaptureTarget}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{replyCheckerSquare}` | Square of the checking piece in the hypothetical reply. |
| `{replyGoal}` | Noun/gerund phrase of verified reply benefit. |
| `{replyMethod}` | Gerund phrase identifying the verified mechanism in the named branch. |
| `{replyOutcome}` | Complete factual clause describing consequence of reply. |
| `{replyReason}` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |
| `{replySacOutcome}` | Complete clause of verified compensation after reply sacrifice. |
| `{replySacPiece}` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `{replyTargetA}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{replyTargetB}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{resigningColor}` | Explicitly confirmed resigning colour. |
| `{result}` | Actual PGN result, never inferred from evaluation. |
| `{rookDest}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{rookLine}` | Grammatical line label, e.g. the d-file or the seventh rank. |
| `{rookPawnRole}` | Complete clause specifying friendly support or enemy restriction. |
| `{rookTargetIdea}` | Complete clause naming actual rook access/target; no inferred threat. |
| `{rookThreat}` | Grammatical noun phrase of verified threat. |
| `{rootMateDistance}` | Shortest verified mate distance from pre-move root. |
| `{runnerUp}` | Distinct examined runner-up candidate. |
| `{runnerUpEval}` | Comparable mover-relative score of runnerUp. |
| `{sacBenefit}` | Noun phrase of verified compensation. |
| `{sacOutcome}` | Complete factual clause describing consequence of acceptance. |
| `{sacPiece}` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `{sacSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{sliderPiece}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{spaceEffect}` | Complete clause explaining useful manoeuvring room. |
| `{square}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{squares}` | Grammatical list of exact algebraic squares for the named role. |
| `{structureChange}` | Grammatical noun phrase naming exact structural change. |
| `{structureEffect}` | Complete clause describing concrete structural consequence. |
| `{supportSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{target}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{targetA}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{targetB}` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `{targetSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{tbDetail}` | Complete clause with applicable verified tablebase detail. |
| `{tbResult}` | Tablebase WDL result from stated side perspective. |
| `{tbRule}` | Exact relevant tablebase/draw rule. |
| `{terminationReason}` | Verified explicit reason, short noun phrase. |
| `{threat}` | Concrete threat, noun phrase or SAN with actor. |
| `{timedOutColor}` | Explicitly confirmed flagging colour. |
| `{tradeLine}` | Legal capture/recapture sequence, actual or explicitly hypothetical. |
| `{turningMove}` | Verified history turning point, numbered SAN. |
| `{turningReason}` | Complete factual clause about history swing. |
| `{victim}` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `{victimSquare}` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `{wing}` | Grammatical wing name, e.g. queenside. |
| `{winnerColor}` | Verified actual winner. |
| `{zugzwangReason}` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |

## 20. Representative v4 rendered dialogue

Illustrative, conditional chess examples, not live engine analysis. Each chess claim must be verified against the selected position before rendering. Each row shows an eligible style, not mandatory text.

| Situation | Uninterested | Enthusiastic | Analytical |
| --- | --- | --- | --- |
| 1.e4 | And we’re off. | And we're off! e4 claims the centre and opens the bishop's diagonal. | e4 occupies the centre and controls d5 and f5, opening lines for the queen and king's bishop. |
| Routine Nf3 | Yep. | The knight has decided to participate. | Nf3 develops the knight, increasing central control of d4 and e5. |
| Quiet a3 | Pawn forward. | The pawn has made a small but irreversible life decision. a3. | a3 advances the a-pawn from a2 and gains control of b4. |
| Quiet rook endgame | Fine. | Rd2. Some endgame moves are rather less cinematic than others. | Rd2 relocates the rook to d2; the winning advantage remains. |
| Great: unique draw | Good save. | That's the one! Only [SAN] holds the draw. [Actual defensive mechanism]. | [SAN] is the only move preserving equality. [Concrete threat neutralisation]; [inferior SAN] fails to [verified defence]. |
| Abandoned defender | Piece in trouble. | You moved the defender! Your bishop on h4 is now available to Bxh4. | Ng5 removes the last adequate defender of the bishop on h4, permitting Bxh4. |
| Actual minor-piece win | Piece gone. | Nice! You pick up the bishop with Bxh4. | Bxh4 captures the bishop on h4 without adequate material or positional compensation. |
| Checkmate | Game over. | And there it is! Qh7#. Checkmate. | Qh7# delivers checkmate: [verified checker protection and escape geometry]. |
| Resignation | Black resigned. | And that is the last move: [SAN]. Black resigned. | Black resigned after [SAN]; result 1–0. |

## 21. Acceptance tests and diagnostics

- Every v4 scenario ID and all four personality settings remain present; the fourth uses explicit grade fallbacks where no dedicated entry exists. JSON required fields must equal the placeholders in each string; all fields registered; no unresolved braces. Verify grammar and article handling after interpolation. No raw numeric evaluation variables in any selected coach variant. Verify all new guard conditions against real board facts before enabling them.
- Switch personalities E → A → U → E without engine rerun, grade changes or dialogue drift. Verify persistence and perspective inversion. U genuinely differs from v3: permit no-SAN reactions; no optional details; median 2–6 words and p90 ≤12 on real-game sample. A has zero jokes. E quiet routine has an 18–30% deadpan target when sufficient eligible lines exist; report actual coverage, not library counts. Whole-game humour soft cap 25%; no jokes about the player or decisive loss. These are proposed targets, not observed live results.
- Use a long quiet endgame with ten or more similar moves. Ensure one winning-status reminder is enough for a stretch, no endless “another playable choice”, no forced extra sentence, and actual quiet deadpan can be selected over a routine grade pool. Repeat on ordinary opening development and routine recaptures. Use move-specific observations for the gaps. Test a 150-ply game for finite-pool exhaustion.
- Inject adversarial generated fragments such as “the continuation confirms a net piece gain”, “another playable choice”, and “the engine approves” into otherwise valid templates. Public renderer must reject them in Enthusiastic; diagnostics may record them privately. The replacement must be a verified concrete chess phrase or a less demanding factual template, not a paraphrase of the rejected filler.
- Replay all chess correctness tests from v3: only legal vs only good; unique win/draw/mate vs partial MultiPV evidence; branch-correct rejected alternatives; abandoned defender and adequate replacement; actual capture vs prospective capture vs missed opportunity vs compensated exchange; fork/pin/check geometry and side ownership; no praise for adverse incidental motif; Brilliant offer to perpetual, acceptance and credible alternatives; exact mate distance, longest resistance, missed mate, stalemate and near miss; repetition rights, claim vs automatic draw, terminal precedence. Test standard and custom first moves and final PGN move (mate, resignation, timeout, agreement, incomplete or unknown termination). Never invent result or mechanism.
- For each critical move with available evidence, verify E/A mention the actual cause and consequence. If a near tie has a real tactical/strategic difference, one explanation may be useful; otherwise omit the comparison. No repeated numeric score comparisons. Compare selected full utterances after placeholder masking and actual rendering, including modular sentences; test across different scenario IDs and repeated visits to the same move.
- Track variant ID, scenario, perspective, personality, event class, desired delivery, actual delivery, eligible candidate count, used evidence IDs, rendered length, fallback tier, missing detector, fragment-lint rejection, matched repetition family, rejected candidates and any cap relaxation. Record deadpan opportunities and suppressions so missing humour is diagnosable. Snapshot tests alone do not prove chess facts; legally replay fixtures and assert the cause.

### Detailed chess regression cases retained from v3


- Only legal versus only acceptable: one legal evasion, five legal moves with one acceptable, two equally acceptable moves, top two scores far apart but incomplete candidate set, only draw, only win, only mate versus merely shortest mate. Test all from both perspectives and all three modes. Great must not imply uniqueness where not proved. Verify candidate-refutation pairing and legalCount.
- The knight on f3 guards bishop h4, moves away, Bxh4 becomes profitable; repeat with another adequate defender, a pre-existing profitable capture, and sound compensation. Test absolute pin where a defender can still move along the ray. Prospective loss, actual capture, missed capture and compensated exchange must route differently. Test no compensation claim with insufficient horizon.
- Test each tactic with actor inverted and in played/preferred/reply/history branches. A fork by the opponent on the next move is not a fork by the selected mover. Do not award praise for a losing incidental fork. For checking moves, test check with no gain, check that gives up material, and verified forcing check.
- Test Brilliant sacrifice to perpetual, ordinary perpetual, only drawing perpetual without sacrifice, missed perpetual, abandoning drawing cycle, and choosing a draw instead of win. Check repetition state rights, mating side, claim status, and credible non-accepting replies. A few checks and a zero eval do not prove perpetual.
- Test attack continuing shortest mate, longer mate, no mate proof but winning edge, missed mate, mate allowed, defender prolonging mate, defender shortening mate, actual mate, named patterns with a near-miss geometry, stalemate and avoidance, and FIDE move-count precedence. Validate mate distance from common root.
- Test quiet moves without causal facts: choose literal origin/destination, control, capture or evaluation comparison; do not hallucinate plans. When a critical reason is missing, fall back to truthful comparison and record missing detector. Review summary only on suitable surface or actual turning point.


## 22. Integration checklist

1. Replace both v3 text files with v4; invalidate old dialogue caches and any old hardcoded fallback strings in application code (search globally for the two reported phrases and other report-like filler). Do not append old pools. Verify current app import actually loads version 4.0.
2. Wire the persistent personality setting to v4. Keep v3 evidence, grade classifier and board facts; do not compute new grades based on tone. Map each field from existing runtime facts and implement any missing guards. Do not mark a proposed detector implemented merely because text exists.
3. Implement the significance-first quiet lane, game-wide deterministic scheduling, cross-pool family and rendered similarity ledger, post-render fragment lint, and modular suppression. This is necessary even if the dialogue bank is correct: a selector that always takes the highest-scoring technical scenario will still sound like v3.
4. Run the acceptance tests for all voices and both colours. Audit real rendered output in actual move order, not just a sample of stored strings. Confirm that source and rendered copy no longer contain the reported phrases. Report the actual fraction of quiet moves that received deadpan and whether missing fields or selection policy suppressed them.
5. If the app still sounds repetitive, audit dynamic fragment generators and hardcoded default fallbacks before adding more dialogue strings. Fix the cause of repetition, not just the vocabulary.

**Scope:** This is the v4 dialogue bank and declarative implementation specification, not an update to the live app. Static validation verifies coverage, IDs, field registration and literal phrase removal; live selector, detectors, UI and real-game output still require implementation and testing.

## V4.1 additional history-aware scenario

### `ubi-missed-gift-after-blunder` · Missed gift immediately after a blunder

**Eligibility:** The immediately previous recorded ply was made by the opposing side and has a final reliable Blunder (or Catastrophe if its own retrospective definition is satisfied) grade. A legal preferred response demonstrably exploits the consequence of that exact blunder, and the current played response fails to retain a significant part of the opportunity; current grade Miss, Mistake or Blunder. Compare actual-history, preferred and played branches with matching horizons; do not trigger for merely suboptimal but still successful exploitation. Use only in completed review. This scenario is exclusive to UBI; other personalities retain their original routing.

**Uninterested but Interested**
- `ubi-missed-gift-after-blunder.ubi.01` [your; guard: ubiPreviousBlunderOpportunityMissed] Wow. They handed you a gift on a silver platter, and you threw the platter in the bin.
- `ubi-missed-gift-after-blunder.ubi.02` [your; guard: ubiPreviousBlunderOpportunityMissed] They made an enormous mistake, and you have very generously decided not to take advantage of it. Fascinating.
- `ubi-missed-gift-after-blunder.ubi.03` [your; guard: ubiPreviousBlunderOpportunityMissed] The opportunity was right there. We have apparently decided that accepting it would be impolite.
- `ubi-missed-gift-after-blunder.ubi.04` [your; guard: ubiPreviousBlunderOpportunityMissed] They blundered, and you missed the chance. This is becoming a very expensive game of pass the parcel.
- `ubi-missed-gift-after-blunder.ubi.05` [your; guard: ubiPreviousBlunderOpportunityMissed] I was ready to celebrate their mistake. Then you played {move}. Now I have to find somewhere else to put the decorations.
- `ubi-missed-gift-after-blunder.ubi.06` [opponent; guard: ubiPreviousBlunderOpportunityMissed] You blundered, and they didn't take advantage of it. An extremely generous return policy, apparently.
- `ubi-missed-gift-after-blunder.ubi.07` [opponent; guard: ubiPreviousBlunderOpportunityMissed] Well! They have declined the opportunity you gave them. I am delighted, if somewhat confused.
- `ubi-missed-gift-after-blunder.ubi.08` [opponent; guard: ubiPreviousBlunderOpportunityMissed] Your mistake went unpunished by that move. I would not recommend relying on this particular arrangement.

## V4.1 validation and implementation status

The JSON preserves every original v4 variant and scenario unchanged, adds one scenario and 405 fourth-personality entries across 130 pools (201 distinct strings). Uncovered scenario IDs use the specified grade fallback, not invented commentary. The JSON is canonical. All new placeholders are registered; variant IDs are unique. Runtime integration, evidence guard and selection behaviour require implementation and testing in BestMove.
