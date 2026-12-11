# BestMove Chess · Coach Dialogue Bible v4.2

**The Rare Chess, Draw Drama & Whole-Game Summary Update**

Complete replacement for 4.1. JSON is canonical; this document contains the full matching bank, not a patch to concatenate. All 343 previous scenario IDs are retained; the earlier claim wording is repaired. Australian English. No live app implementation is asserted.

**Inventory:** 400 pools, 3,457 move/event variants (+990), 278 registered fields (+83), 162 contextual summary presets × four voices = 648 summary messages. UBI: 960 entries, 753 distinct strings.

## 0A. Version 4.2 integration rules (override conflicting older guidance)

### A. Move / event / summary separation

Chess moves consume one ply; offers, acceptance, claims, resignations, abandonment and time forfeits are separate timeline events at a real ply boundary. Use explicit metadata, never infer resignation from `1-0`, abandonment from inactivity, or agreement from `1/2-1/2`. A result alone establishes only the result. An imported PGN may lack event metadata entirely. Do not invent events. Display a terminal event adjacent to the final move without fabricating a SAN move. A draw offer is not a draw. A declined offer is not evidence of intent.

### B. Draw and rare-event rules

Threefold and fifty-move claim availability are not actual termination unless the configured platform rules explicitly terminate automatically. FIDE fivefold and seventy-five-move automatic draws are distinct; actual checkmate takes precedence over the 75-move rule. Count 100/150 qualifying halfmoves, reset on pawn move or capture, and respect exact repetition identity including side to move, castling rights and effective en passant rights. A dead position permits no legal mating sequence by either player; not just insufficient material to force mate. Losing a queen while the opponent retains one is normally a loss, not a draw. Trading both last queens can immediately draw. Distinguish winning-to-forced-draw, immediate drawn outcome and losing-to-draw rescue. A rare actual move should receive a specific reaction even if it is not strategically exceptional. A critical loss or combined terminal event outranks novelty.

En passant: validate actual move flag and removed pawn square. Underpromotion: recognise any rook/bishop/knight promotion, including a poor choice; do not assume the queen would fail. Combined variants cover en passant mate/discovery, underpromotion mate/fork/avoid-stalemate, promotion stalemate and castling mate. Castling: verify both relocated pieces. Named mates require actual verified geometry.

### C. Clean forced mate tracking

Start a segment at a reliable root mate distance N. Record attacker colour, root FEN, starting ply, N, each selected attacker move and resulting root-comparable shortest mate distance. On each attacker decision require a reliable best mate distance and that actual move retains the same shortest route accounting for the move consumed; an opponent choosing shorter resistance is not an attacker error. Break the clean segment on an attacker lengthening or missing mate or an unknown comparison. At actual final checkmate, emit clean conversion only if all attacker turns were accurate and actual attacking turns <= N. Prefer the earliest verified uninterrupted qualifying segment of the final attack. Exactly N=5 has dedicated summary; 6+ long, 2–4 short. If resignation occurs before mate, use a prefix summary, never say checkmate occurred.

### D. Uninterested absence (synthetic coach state only)

For each eligible actual ply in chronological order, if not already absent, returning or terminal, make a deterministic 1% roll. If departure occurs at ply p, replace its normal coach message with a departure line; p+1 through p+6 have no coach message, p+7 returns. Hide/collapse the dialogue bubble or show a discreet inactive avatar; do not block navigation or add a fake chess move. Terminal events interrupt absence and receive a correct final reaction. Other personalities and Summary are unaffected. Cache by game ID/version; switching colour or scrubbing does not reroll. Non-move terminal events also interrupt; call the reference event adapter. No real-time timers. The supplied `.mjs` implements the scheduling and was tested with a forced probability and 100,000 synthetic plies.

### E. Summary tab

Below the evaluation graph show a single game-level paragraph in the current coach personality. Use confirmed result, termination, verified move events, independent tactic episodes and calibrated engine outcome history. Derive flags from the definitions below; never derive them from displayed coach text. Eligibility requires all flags and the fields used by the selected voice. Score = base priority + 4 × minimum verified feature strength + min(3, number of required flags) + min(2, corroborating episode count); stable ID tie-break. This is a reference formula, not an accuracy metric. Preserve confirmed result in the separate UI result label. Use result/unknown fallback when information is missing; no random unsupported claim. Select once per game/personality/fact revision and rerender on personality change without rerunning Stockfish. The reference module implements eligibility, rendering, score and deterministic tie-break; the site must implement feature extraction from actual analysis.

### F. Tactical evidence and routing

Build structured tactical objects by replaying legal moves from the root FEN. Identify piece and square, affected targets and defenders, branch, actor/beneficiary, before/after geometry and legal reply/follow-up. A PV is a sample, not proof of every defence. For a fork, check both attacks and meaningful payoff; for a pin, check the legal restriction; for an overload, prove competing defensive duties; for a decoy or deflection, verify the resulting tactical square or lost defence. Never present a preferred variation as recorded history. Exact uniqueness requires exhaustive or exact tactical/tablebase proof, not two MultiPV scores. Do not fill reason fields with evaluation prose. Use actual named SAN, square and consequence. The new fields and guard definitions below form an integration contract, not a claim that existing detectors are implemented.

### G. Repetition and voice

Keep v4.1 cross-pool repetition ledger; treat stock phrase families as global, not pool-local. UBI is expressive and can criticise decisions sharply; never insult a player’s identity, intelligence or worth. Do not require tactics explanation in this mode. Analytical is serious: emotional moments are signalled with clear factual emphasis, not jokes. Enthusiastic may use humour on routine moves, but critical decisions require a concrete reason when available. Uninterested stays brief, including decisive draws, except its short absence/return sequence. No engine-report language in literal or interpolated text.

## 0B. Inherited v4.1 policy

The following is the retained voice/evidence specification. Version 4.2 rules above override any conflicting counts, event priorities, claim routing or implementation/version references.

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



## 1. Complete move and event dialogue bank

### `brilliant` · Brilliant

**Eligibility:** Displayed grade Brilliant and verified sound sacrifice with sufficient compensation. If classifier awards Brilliant without this evidence, use grade-only fallback, not sacrifice language.
**Modular:** No

**Uninterested**
- `brilliant.u.01` [shared; minimal] Nice.
- `brilliant.u.02` [shared; minimal] Fancy.
- `brilliant.u.03` [shared; minimal] Quite a move.
- `brilliant.u.04` [shared; minimal] Not bad at all.
- `brilliant.u.05` [shared; minimal] Well found.
- `brilliant.u.06` [shared; minimal; fields: move] {move}. Interesting.

**Enthusiastic**
- `brilliant.e.01` [shared; explanation; fields: accept, sacOutcome, sacPiece] What a move! If {accept} takes the {sacPiece}, {sacOutcome}.
- `brilliant.e.02` [your; explanation; fields: accept, move, sacOutcome, sacPiece] That's a lovely idea. You can give up the {sacPiece} with {move} because {accept} leads to this: {sacOutcome}.
- `brilliant.e.03` [opponent; explanation; fields: accept, sacOutcome, sacPiece] Credit to your opponent here. Taking the {sacPiece} with {accept} would mean {sacOutcome}.
- `brilliant.e.04` [shared; deadpan; fields: accept, sacOutcome, sacPiece] The {sacPiece} is apparently expendable. If {accept}, {sacOutcome}. Brilliant.

**Analytical**
- `brilliant.a.01` [shared; analysis; fields: accept, move, sacOutcome, sacPiece] The offer of the {sacPiece} with {move} is sound: after {accept}, {sacOutcome}.
- `brilliant.a.02` [shared; analysis; fields: accept, move, sacOutcome, sacSquare] The material offer on {sacSquare} with {move} is sound against {accept}: {sacOutcome}.

**Uninterested but Interested**
- `brilliant.ubi.01` [your; deadpan] Brilliant! I don't know what it does, but it was really good!
- `brilliant.ubi.02` [opponent; deadpan] Brilliant from them. That's inconvenient. I was hoping they'd be less talented today.
- `brilliant.ubi.03` [shared; deadpan; fields: move] {move}! Apparently something absolutely wonderful has happened. Excellent.
- `brilliant.ubi.04` [your; deadpan] Look at you! A brilliant move! I shall be taking absolutely none of the credit. Well, perhaps a little.
- `brilliant.ubi.05` [opponent; deadpan] Well, that was spectacular. Could they kindly do something less impressive next time?
- `brilliant.ubi.06` [your; deadpan] That gets an exclamation mark from me. Several, actually. I don't have a technical explanation, but I'm delighted.
- `brilliant.ubi.07` [shared; deadpan] A brilliant move. I intend to enjoy it without turning this into a seminar.

### `great` · Great

**Eligibility:** Displayed Great. Verify the concrete played mechanism and, for comparison variants, the inferior legal alternative. Route verified uniqueness pools first. Do not infer uniqueness from grade.
**Modular:** No

**Uninterested**
- `great.u.01` [shared; minimal] Good find.
- `great.u.02` [shared; minimal] Nice one.
- `great.u.03` [shared; minimal] That was important.
- `great.u.04` [shared; minimal] Well spotted.
- `great.u.05` [shared; minimal; fields: move] {move}. Good.

**Enthusiastic**
- `great.e.01` [shared; explanation; fields: playedReason] Lovely find! {playedReason}.
- `great.e.02` [shared; explanation; fields: badAlternative, badOutcome, move, playedReason] {move} gets right to the heart of the position: {playedReason}. Try {badAlternative} instead and {badOutcome} becomes a problem.
- `great.e.03` [your; explanation; fields: move, playedReason] That's a good one to remember. You found {move}; {playedReason}.
- `great.e.04` [opponent; explanation; fields: playedReason] That's an excellent find from them. {playedReason}.

**Analytical**
- `great.a.01` [shared; analysis; fields: badAlternative, badReason, move, playedGoal] {move} achieves {playedGoal}; {badAlternative} fails because {badReason}.

**Uninterested but Interested**
- `great.ubi.01` [your; deadpan] Great move! See, this is why I haven't given up on this game.
- `great.ubi.02` [opponent; deadpan] That's great from them. Unfortunately, their success is not particularly convenient for us.
- `great.ubi.03` [shared; deadpan; fields: move] {move}! Something rather important has gone right. I'm happy to leave it there.
- `great.ubi.04` [your; deadpan] Now that's more like it. Can we have a few more of those, please?
- `great.ubi.05` [opponent; deadpan] Well played by them. I was rather enjoying the possibility of them getting it wrong.

### `best` · Best

**Eligibility:** The played move matches the top choice or is effectively tied with it.
**Modular:** No

**Uninterested**
- `best.u.01` [shared; minimal] Yep.
- `best.u.02` [shared; minimal] Fine.
- `best.u.03` [shared; minimal] That works.
- `best.u.04` [shared; minimal] Good. Next.
- `best.u.05` [shared; minimal; fields: move] {move}.
- `best.u.06` [shared; minimal] Nothing to add.
- `best.u.07` [shared; minimal] Pretty straightforward.
- `best.u.08` [shared; minimal] Carry on.

**Enthusiastic**
- `best.e.01` [shared; observation; fields: playedReason] Good choice. {playedReason}.
- `best.e.02` [shared; observation; fields: move, playedAction] {move} {playedAction}. Nicely done.
- `best.e.03` [shared; observation; fields: boardAction] {boardAction}. No need to complicate things.
- `best.e.04` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. That's the way to go.
- `best.e.05` [shared; observation; fields: boardAction, move] {move} {boardAction}.
- `best.e.06` [your; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] Yep, that works nicely.
- `best.e.07` [opponent; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] They've chosen well.

**Analytical**
- `best.a.01` [shared; analysis; fields: move, playedAction, playedReason] {move} {playedAction}. {playedReason}.
- `best.a.02` [shared; analysis; fields: boardAction, move] {move} {boardAction}; among the highest-ranked candidates in the current search.

**Uninterested but Interested**
- `best.ubi.01` [your; deadpan] Yes! That's the move. I have no desire to complicate this lovely moment with an explanation.
- `best.ubi.02` [opponent; deadpan] Good move from them. Well, fine. We can't have everything.
- `best.ubi.03` [shared; deadpan; fields: move] {move}. Very nice indeed. Shall we see what happens next?
- `best.ubi.04` [your; deadpan] I like that. Not enough to write an essay about it, but I like it.
- `best.ubi.05` [shared; deadpan] Excellent business. A perfectly agreeable turn of events.
- `best.ubi.06` [your; deadpan] Correct! No need to summon a committee about it.

### `excellent` · Excellent

**Eligibility:** A strong move with only a small gap to the preferred option.
**Modular:** No

**Uninterested**
- `excellent.u.01` [shared; minimal] Not bad.
- `excellent.u.02` [shared; minimal] Pretty good.
- `excellent.u.03` [shared; minimal] Close enough.
- `excellent.u.04` [shared; minimal] That’ll do nicely.
- `excellent.u.05` [shared; minimal; fields: move] {move}. Fine.

**Enthusiastic**
- `excellent.e.01` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestReason, move] {move} works well. With {best}, there is a little extra: {bestReason}.
- `excellent.e.02` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestBenefit, playedReason] {playedReason}. {best} would {bestBenefit}, but this is a good choice too.
- `excellent.e.03` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, boardAction, move] {move} {boardAction}. Not much between this and {best}.
- `excellent.e.04` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. Very close to best.

**Analytical**
- `excellent.a.01` [shared; analysis; fields: best, bestReason, move, playedAction] {move} {playedAction}; {best} is marginally stronger because {bestReason}.

**Uninterested but Interested**
- `excellent.ubi.01` [your; deadpan] Excellent! We can have a small celebration and get on with our lives.
- `excellent.ubi.02` [opponent; deadpan] They've played that rather well. I suppose we have to acknowledge these things.
- `excellent.ubi.03` [shared; deadpan; fields: move] {move}. Lovely. I'm not going to ruin it by being pedantic.
- `excellent.ubi.04` [your; deadpan] That's very good. I'm not handing out extra homework over this one.

### `good` · Good

**Eligibility:** A playable move with a modest cost.
**Modular:** No

**Uninterested**
- `good.u.01` [shared; minimal] It’ll do.
- `good.u.02` [shared; minimal] Decent.
- `good.u.03` [shared; minimal] Could be worse.
- `good.u.04` [shared; minimal] Fine, I suppose.
- `good.u.05` [shared; minimal] Reasonable.

**Enthusiastic**
- `good.e.01` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestReason, boardAction, move] {move} {boardAction}. I'd give {best} a look for one reason: {bestReason}.
- `good.e.02` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestBenefit, playedReason] {playedReason}. The advantage of {best} is that it would {bestBenefit}.
- `good.e.03` [shared; observation; fields: boardAction, move] {move} {boardAction}. That'll do.
- `good.e.04` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestBenefit, move] {move} works. {best} would {bestBenefit}.
- `good.e.05` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. Decent enough.

**Analytical**
- `good.a.01` [shared; analysis; fields: best, bestBenefit, move, playedGoal] {move} achieves {playedGoal}, although {best} would {bestBenefit}.

**Uninterested but Interested**
- `good.ubi.01` [shared; deadpan] Well, that's perfectly respectable. Nobody needs to write to management.
- `good.ubi.02` [your; deadpan] Not bad at all. I'm enjoying the fact that I have very little to complain about.
- `good.ubi.03` [opponent; deadpan] A decent move from them. I was hoping for something a little more entertaining.
- `good.ubi.04` [shared; deadpan; fields: move] {move}. Fine by me. I have no plans to hold a press conference about it.

### `book` · Book

**Eligibility:** The move matches a recognised opening-book position and entry.
**Modular:** No

**Uninterested**
- `book.u.01` [shared; minimal] Still book.
- `book.u.02` [shared; minimal] Standard stuff.
- `book.u.03` [shared; minimal] Theory.
- `book.u.04` [shared; minimal] Familiar territory.
- `book.u.05` [shared; minimal] Nothing new yet.

**Enthusiastic**
- `book.e.01` [shared; observation; guards: Requires verified opening purpose.; fields: move, opening, openingPoint] {move} is a familiar move in the {opening}. {openingPoint}.
- `book.e.02` [shared; observation; fields: boardAction, move, opening] Still in the {opening}. {move} {boardAction}.
- `book.e.03` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. Straight out of the opening book.
- `book.e.04` [shared; observation; fields: boardAction, move] {move} {boardAction}.
- `book.e.05` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: boardAction, move] The opening book lives to see another move. {move} {boardAction}.
- `book.e.06` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] No surprises for the opening theorists yet. {move}.
- `book.e.07` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] Still following the instructions on the box. {move}.

**Analytical**
- `book.a.01` [shared; analysis; fields: move, opening, playedAction] {move} is a recognised move in the {opening}; it {playedAction}.
- `book.a.02` [shared; analysis; fields: move, opening] {move} matches the book entry for {opening}.

**Uninterested but Interested**
- `book.ubi.01` [shared; deadpan] We're still following opening theory. Wonderful. Somebody else has done the thinking for us.
- `book.ubi.02` [shared; deadpan; fields: move] {move}. Apparently this is a very established way to spend a turn.
- `book.ubi.03` [shared; deadpan] The book has spoken. I'm quite happy to let it do the talking.
- `book.ubi.04` [shared; deadpan] Standard opening stuff. I'll be considerably more interested when something unexpected happens.

### `forced` · Forced

**Eligibility:** The mover had exactly one legal choice.
**Modular:** No

**Uninterested**
- `forced.u.01` [shared; minimal] Had to.
- `forced.u.02` [shared; minimal] Only legal move.
- `forced.u.03` [shared; minimal] One option.
- `forced.u.04` [shared; minimal; fields: move] {move}. Compulsory.
- `forced.u.05` [shared; minimal] Not much choice.

**Enthusiastic**
- `forced.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. There wasn't another legal move.
- `forced.e.02` [shared; deadpan; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism.] One legal move. A very short multiple-choice question.
- `forced.e.03` [shared; deadpan; fields: move] {move}. The committee of alternatives has zero members.
- `forced.e.04` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move} is compulsory. On to the next decision.

**Analytical**
- `forced.a.01` [shared; analysis; fields: move] {move} is the sole legal move in the position.
- `forced.a.02` [shared; analysis; fields: move] The legal move generator returns only {move}.

**Uninterested but Interested**
- `forced.ubi.01` [shared; deadpan] One legal move. A thrilling contest between an option and absolutely nothing.
- `forced.ubi.02` [shared; deadpan; fields: move] {move}. I'm delighted by the sheer breadth of available choices.
- `forced.ubi.03` [shared; deadpan] Well, that was a short meeting. There was one legal answer.
- `forced.ubi.04` [shared; deadpan] A compulsory move. I think even I could have narrowed the choices down.

### `inaccuracy` · Inaccuracy

**Eligibility:** The move gives up a modest edge and there is a meaningful better option.
**Modular:** No

**Uninterested**
- `inaccuracy.u.01` [shared; minimal] Slightly off.
- `inaccuracy.u.02` [shared; minimal] Could be better.
- `inaccuracy.u.03` [shared; minimal] Not quite.
- `inaccuracy.u.04` [shared; minimal] A little inaccurate.
- `inaccuracy.u.05` [shared; minimal; fields: best] Maybe {best} instead.

**Enthusiastic**
- `inaccuracy.e.01` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, boardAction, move, reply, replyBenefit] {move} {boardAction}, but {reply} would {replyBenefit}. {best} avoids that problem.
- `inaccuracy.e.02` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestReason] I'd prefer {best} here. {bestReason}.
- `inaccuracy.e.03` [shared; explanation; fields: move, replyReason] A little slip with {move}: {replyReason}.
- `inaccuracy.e.04` [your; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestBenefit] Not disastrous. Next time, look at how {best} would {bestBenefit}.

**Analytical**
- `inaccuracy.a.01` [shared; analysis; fields: best, bestBenefit, move, reply, replyAction] After {move}, {reply} {replyAction}; {best} would {bestBenefit}.

**Uninterested but Interested**
- `inaccuracy.ubi.01` [your; deadpan] Not quite right. I'm not furious, just mildly inconvenienced by your decision.
- `inaccuracy.ubi.02` [opponent; deadpan] A little slip from them. Nothing particularly theatrical, unfortunately.
- `inaccuracy.ubi.03` [shared; deadpan; fields: move] {move} could have been better. I won't be commissioning a documentary about it.
- `inaccuracy.ubi.04` [your; deadpan] A small blemish. We can survive a small blemish without calling an emergency meeting.

### `mistake` · Mistake

**Eligibility:** The grade shows a meaningful loss with a verified reason or reply.
**Modular:** No

**Uninterested**
- `mistake.u.01` [shared; minimal] Not great.
- `mistake.u.02` [shared; minimal] That costs something.
- `mistake.u.03` [shared; minimal] Hmm.
- `mistake.u.04` [shared; minimal] A mistake.
- `mistake.u.05` [shared; minimal; fields: best] {best} was better.

**Enthusiastic**
- `mistake.e.01` [shared; explanation; fields: best, bestBenefit, move, reply, replyReason] {move} runs into {reply}. {replyReason}. I'd play {best} to {bestBenefit} instead.
- `mistake.e.02` [your; explanation; fields: move, reply, replyOutcome] Look at {reply} before committing to {move}. {replyOutcome}.
- `mistake.e.03` [opponent; explanation; fields: reply, replyBenefit] There's a chance here for you: {reply} would {replyBenefit}.
- `mistake.e.04` [shared; explanation; fields: reply, replyReason] The trouble isn't the move itself so much as the answer: {reply}. {replyReason}.

**Analytical**
- `mistake.a.01` [shared; analysis; fields: best, bestMethod, move, reply, replyOutcome] {move} permits {reply}, after which {replyOutcome}. {best} avoids this by {bestMethod}.

**Uninterested but Interested**
- `mistake.ubi.01` [your; deadpan] Right. I was enjoying this game until that decision arrived.
- `mistake.ubi.02` [opponent; deadpan] Well, they didn't need to do that. I'm certainly not going to complain.
- `mistake.ubi.03` [your; deadpan] That's a mistake. I would like to register my disappointment and then move on.
- `mistake.ubi.04` [shared; deadpan; fields: move] {move}. Interesting choice, in the sense that I wish it had been a different one.
- `mistake.ubi.05` [your; deadpan] We had a perfectly good opportunity to make a better decision there. Never mind.
- `mistake.ubi.06` [opponent; deadpan] They've made a mess of that turn. Let's see what comes of it.

### `miss` · Miss

**Eligibility:** Displayed grade Miss and a verified significant opportunity for the mover was overlooked; may be win, draw or material resource. Do not assume every Miss loses a win.
**Modular:** No

**Uninterested**
- `miss.u.01` [shared; minimal] Missed it.
- `miss.u.02` [shared; minimal] There was a chance.
- `miss.u.03` [shared; minimal; fields: best] Should’ve played {best}.
- `miss.u.04` [shared; minimal] Opportunity gone.
- `miss.u.05` [shared; minimal] Ah well.

**Enthusiastic**
- `miss.e.01` [shared; explanation; fields: best, bestBenefit, move] There was a chance to {bestBenefit} with {best}. {move} misses it.
- `miss.e.02` [your; explanation; fields: best, bestReason] You could have had more here! {bestReason}. That's the point of {best}.
- `miss.e.03` [opponent; explanation; fields: best, bestBenefit] They've let {best} go by. It would {bestBenefit}.
- `miss.e.04` [shared; explanation; fields: best, bestLine, bestReason] Go back one move and try {best}: {bestLine}. {bestReason}.

**Analytical**
- `miss.a.01` [shared; analysis; fields: best, bestBenefit, bestLine, move] {best} would {bestBenefit}, as shown by {bestLine}; {move} misses that resource.

**Uninterested but Interested**
- `miss.ubi.01` [your; deadpan] You had a chance there! I was all ready to celebrate, and now I have to put the confetti away.
- `miss.ubi.02` [your; deadpan] Well, there goes that opportunity. It was nice knowing it.
- `miss.ubi.03` [your; deadpan] I was rather hoping we'd take advantage of that. Apparently not.
- `miss.ubi.04` [opponent; deadpan] They missed it! Excellent. I will not be sending them a reminder.
- `miss.ubi.05` [opponent; deadpan] Your opponent had something there and left it sitting on the shelf. Fine by me.

### `blunder` · Blunder

**Eligibility:** The move causes a major drop in the position.
**Modular:** No

**Uninterested**
- `blunder.u.01` [shared; minimal] Ouch.
- `blunder.u.02` [shared; minimal] Oh dear.
- `blunder.u.03` [shared; minimal] That’s costly.
- `blunder.u.04` [shared; minimal] Not good.
- `blunder.u.05` [shared; minimal] That was a big one.

**Enthusiastic**
- `blunder.e.01` [shared; explanation; fields: best, bestBenefit, move, reply, replyBenefit] Ouch. After {move}, {reply} would {replyBenefit}. {best} was the way to {bestBenefit}.
- `blunder.e.02` [your; explanation; fields: move, reply, replyReason] Careful! Your {move} allows {reply}. {replyReason}.
- `blunder.e.03` [opponent; explanation; fields: move, reply, replyOutcome] Here's your chance. Their {move} allows {reply}, and {replyOutcome}.
- `blunder.e.04` [shared; explanation; fields: move, reply, replyReason] {move} has a nasty answer: {reply}. {replyReason}.
- `blunder.e.05` [your; explanation; fields: move, reply, replyOutcome] Before playing {move}, ask what they can do next. Here it's {reply}: {replyOutcome}.

**Analytical**
- `blunder.a.01` [shared; analysis; fields: best, move, reply, replyAction, replyOutcome] {move} permits {reply}, which {replyAction}; {replyOutcome}. The stronger alternative is {best}.
- `blunder.a.02` [shared; analysis; fields: move, reply, replyOutcome] The major evaluation loss after {move} is explained by {reply}: {replyOutcome}.

**Uninterested but Interested**
- `blunder.ubi.01` [your; deadpan] Jeez. Genuinely, what are we even doing now?
- `blunder.ubi.02` [your; deadpan] That move was absolutely dreadful. I was having a rather pleasant evening before it happened.
- `blunder.ubi.03` [your; deadpan; fields: move] {move}? Of all the things you could have done, we have elected to do that.
- `blunder.ubi.04` [your; deadpan] Well. I would like a word with whoever approved that move.
- `blunder.ubi.05` [your; deadpan] That was a blunder. I was not emotionally prepared to have this conversation.
- `blunder.ubi.06` [your; deadpan] I'm going to need a moment to come to terms with that decision.
- `blunder.ubi.07` [opponent; deadpan] They've blundered! Wonderful news for us, dreadful news for the quality of this game.
- `blunder.ubi.08` [opponent; deadpan] Well, that's certainly one way for your opponent to make things more interesting.
- `blunder.ubi.09` [opponent; deadpan; fields: move] They really did play {move}. I was expecting a little more resistance.

### `catastrophe` · Catastrophe

**Eligibility:** A roughly equal position conceded mate in one to three and the opponent converted in time.
**Modular:** No

**Uninterested**
- `catastrophe.u.01` [shared; minimal] Well. There goes the game.
- `catastrophe.u.02` [shared; minimal] Mate was allowed.
- `catastrophe.u.03` [shared; minimal] That was the turning point.
- `catastrophe.u.04` [shared; minimal] Rather costly.

**Enthusiastic**
- `catastrophe.e.01` [shared; explanation; fields: afterMateDistance, finalMove, move, otherColor, reply] Everything changed with {move}. From an even game, {reply} gave {otherColor} mate in {afterMateDistance}. They finished with {finalMove}.
- `catastrophe.e.02` [shared; explanation; fields: afterMateDistance, move, otherColor, replyReason] {move} opened the door to mate in {afterMateDistance}, and {otherColor} took it. {replyReason}.
- `catastrophe.e.03` [your; explanation; guards: If referring to the actual finishing route, {reply} must equal actual next recorded move; otherwise select another line.; fields: afterMateDistance, reply] This was the decisive slip. {reply} starts the mate in {afterMateDistance} that ended the game.
- `catastrophe.e.04` [opponent; explanation; guards: If referring to the actual finishing route, {reply} must equal actual next recorded move; otherwise select another line.; fields: afterMateDistance, finalMove, move, reply] Their {move} gave you a mate in {afterMateDistance}. You found {reply} and finished it with {finalMove}.

**Analytical**
- `catastrophe.a.01` [shared; analysis; fields: actualFinishLine, afterMateDistance, move, otherColor] {move} changes the position from approximately equal to forced mate for {otherColor} in {afterMateDistance}. The recorded finish was {actualFinishLine}.

**Uninterested but Interested**
- `catastrophe.ubi.01` [your; deadpan] Good grief. That was an extraordinary amount of trouble to create in a single turn.
- `catastrophe.ubi.02` [your; deadpan] I was watching a game of chess. Apparently the script has taken a turn for the worse.
- `catastrophe.ubi.03` [opponent; deadpan] That is an astonishing way for them to make the drama considerably more dramatic.
- `catastrophe.ubi.04` [shared; deadpan; fields: move] {move}. An entire plot twist in one turn. Absolutely remarkable, for all the wrong reasons.

### `pending` · Pending

**Eligibility:** The move has yet to be reviewed.
**Modular:** No

**Uninterested**
- `pending.u.01` [shared; minimal] Not reviewed yet.

**Enthusiastic**
- `pending.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move} is on the board; its review is not ready.

**Analytical**
- `pending.a.01` [shared; analysis; fields: move] Analysis for {move} is incomplete.

**Uninterested but Interested**
- `pending.ubi.01` [shared; reaction] No verdict yet. I am reserving my theatrical reaction for later.

### `unrated` · Unrated

**Eligibility:** The search did not produce a reliable comparison.
**Modular:** No

**Uninterested**
- `unrated.u.01` [shared; minimal] No verdict.
- `unrated.u.02` [shared; minimal] Unrated.

**Enthusiastic**
- `unrated.e.01` [shared; explanation; fields: boardAction, move] {move} {boardAction}. The search hasn't given us a reliable verdict.

**Analytical**
- `unrated.a.01` [shared; analysis; fields: boardAction, move] {move} {boardAction}; no reliable classification is available.

**Uninterested but Interested**
- `unrated.ubi.01` [shared; reaction; fields: move] No dependable verdict on {move}. I won't pretend to know more than I do.

### `near-tie` · Two moves effectively tied

**Eligibility:** Two distinct legal moves {move} and {best}, comparable and stable scores effectively tied. Do not use if the best SAN equals the played SAN.
**Modular:** No

**Uninterested**
- `near-tie.u.01` [shared; minimal] Not much between them.
- `near-tie.u.02` [shared; minimal] Similar strength.
- `near-tie.u.03` [shared; minimal; fields: best, move] {move} or {best}.

**Enthusiastic**
- `near-tie.e.01` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestBenefit, move, playedBenefit] {move} would {playedBenefit}; {best} would {bestBenefit}. Similar strength.
- `near-tie.e.02` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestBenefit, playedReason] The difference is what you want to achieve. {playedReason}. With {best}, the aim would be to {bestBenefit}.
- `near-tie.e.03` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, boardAction, move] {move} and {best} are very close. {move} {boardAction}.
- `near-tie.e.04` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, move] {move} is fine here. No need to switch to {best} just for the sake of it.

**Analytical**
- `near-tie.a.01` [shared; analysis; fields: best, bestGoal, move, playedGoal] {move} achieves {playedGoal}, whereas {best} achieves {bestGoal}; their evaluations are effectively tied.

**Uninterested but Interested**
- `near-tie.ubi.01` [shared; deadpan; fields: best, move] The difference between {move} and {best} is tiny. I'm not going to stage a debate over it.
- `near-tie.ubi.02` [shared; deadpan] Two very similar choices in strength. I think we can move on without a public inquiry.
- `near-tie.42.ubi.011` [shared; banter] Two very similar choices. I will not be organising a debate about which one deserves the larger celebration.
- `near-tie.42.ubi.012` [shared; banter] There is remarkably little separating those two moves. The board has offered a degree of flexibility for once.
- `near-tie.42.ubi.013` [shared; banter] Both ideas work nearly equally well. I am perfectly willing to let that be the end of the discussion.

### `better-plan` · The alternative improves the plan

**Eligibility:** The preferred move has an independently verified purpose.
**Modular:** No

**Uninterested**
- `better-plan.u.01` [shared; minimal; fields: best] I’d prefer {best}.
- `better-plan.u.02` [shared; minimal; fields: best] Try {best}.
- `better-plan.u.03` [shared; minimal] There’s a better option.

**Enthusiastic**
- `better-plan.e.01` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestBenefit] I'd look at {best} instead. It would {bestBenefit}.
- `better-plan.e.02` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestBenefit, boardAction, move] {move} {boardAction}, whereas {best} would {bestBenefit}.
- `better-plan.e.03` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestReason, playedReason] {playedReason}. With {best}, though, {bestReason}.

**Analytical**
- `better-plan.a.01` [shared; analysis; fields: best, bestMethod, move, playedGoal] {move} achieves {playedGoal}; {best} improves on it by {bestMethod}.

### `evaluation-only` · The engine prefers another move

**Eligibility:** Both scores are available but a concrete mechanism has yet to be identified.
**Modular:** No

**Uninterested**
- `evaluation-only.u.01` [shared; minimal; fields: best] I’d prefer {best}.
- `evaluation-only.u.02` [shared; minimal; fields: best] Try {best}.
- `evaluation-only.u.03` [shared; minimal] There’s a better option.

**Enthusiastic**
- `evaluation-only.e.01` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established., Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: best, move] I'd favour {best} over {move}, but I don't have a clear explanation of the difference here.
- `evaluation-only.e.02` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established., Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: best, boardAction, move] {move} {boardAction}. I'd examine {best} as well.
- `evaluation-only.e.03` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established., Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: best, move] I’d consider {best} instead of {move}.

**Analytical**
- `evaluation-only.a.99` [shared; analysis; fields: boardAction, move] {move} {boardAction}. The precise reason for the evaluation difference is unclear.

### `opponent-reply` · A tactical reply swings the line

**Eligibility:** The best reply has a detected tactic and the played move incurred a meaningful loss.
**Modular:** No

**Uninterested**
- `opponent-reply.u.01` [shared; minimal; fields: reply] Watch {reply}.
- `opponent-reply.u.02` [shared; minimal] There’s a reply.
- `opponent-reply.u.03` [shared; minimal; fields: reply] {reply} is the problem.

**Enthusiastic**
- `opponent-reply.e.01` [shared; explanation; fields: reply, replyReason] The interesting move is actually {reply}: {replyReason}.
- `opponent-reply.e.02` [shared; explanation; fields: move, reply, replyAction] Look what {reply} would do after {move}: {replyAction}.
- `opponent-reply.e.03` [your; explanation; fields: move, reply, replyOutcome] Before you play {move}, look at {reply}. {replyOutcome}.
- `opponent-reply.e.04` [opponent; explanation; fields: reply, replyBenefit] You have {reply} here, which would {replyBenefit}.

**Analytical**
- `opponent-reply.a.01` [shared; analysis; fields: move, reply, replyAction, replyOutcome] After {move}, {reply} {replyAction}; {replyOutcome}.

### `best-preview` · Preview of the engine move

**Eligibility:** The user is viewing the candidate line instead of the recorded move.
**Modular:** No

**Uninterested**
- `best-preview.u.01` [shared; minimal; fields: best] Try {best}.
- `best-preview.u.02` [shared; minimal] Here’s the alternative.
- `best-preview.u.03` [shared; minimal] Other line.

**Enthusiastic**
- `best-preview.e.01` [shared; explanation; fields: best, bestBenefit] Try {best}. The idea is to {bestBenefit}.
- `best-preview.e.02` [shared; explanation; fields: bestLine, bestReason] Here's the alternative: {bestLine}. {bestReason}.
- `best-preview.e.03` [shared; explanation; fields: best, bestReason, move] Instead of {move}, look at what {best} would do: {bestReason}.

**Analytical**
- `best-preview.a.01` [shared; analysis; fields: best, bestLine, move] Alternative to {move}: {best}, followed in the analysed branch by {bestLine}.

**Uninterested but Interested**
- `best-preview.ubi.01` [shared; deadpan; fields: best] Here is the alternative, {best}. A little alternate-universe chess for us to watch.

### `quiet-no-proof` · Quiet position with no clear tactic

**Eligibility:** The score is available but there is no specific idea to assert.
**Modular:** No

**Uninterested**
- `quiet-no-proof.u.01` [shared; minimal] A move has been made.
- `quiet-no-proof.u.02` [shared; minimal] Right.
- `quiet-no-proof.u.03` [shared; minimal; fields: dest, movingPiece] {movingPiece} to {dest}.
- `quiet-no-proof.u.04` [shared; minimal] There it goes.
- `quiet-no-proof.u.05` [shared; minimal] Next.
- `quiet-no-proof.u.06` [shared; minimal] Nothing much to report.

**Enthusiastic**
- `quiet-no-proof.e.01` [shared; observation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: boardAction, move] {move} {boardAction}.
- `quiet-no-proof.e.02` [shared; observation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: dest, movingPiece] The {movingPiece} goes to {dest}.
- `quiet-no-proof.e.03` [shared; reaction; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation., Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. On we go.

**Analytical**
- `quiet-no-proof.a.99` [shared; analysis; fields: boardAction, move] {move} {boardAction}.

### `forcing-order` · The order of moves changes the result

**Eligibility:** Verify that the same moves in reverse order lose the chance.
**Modular:** No

**Uninterested**
- `forcing-order.u.01` [shared; minimal] Move order matters.
- `forcing-order.u.02` [shared; minimal] That first, then.
- `forcing-order.u.03` [shared; minimal] Timing.

**Enthusiastic**
- `forcing-order.e.01` [shared; explanation; fields: best, move, reply, replyAction] Same idea, wrong order. {best} needs to come first; playing {move} first allows {reply}, which {replyAction}.

**Analytical**
- `forcing-order.a.01` [shared; analysis; fields: best, reply, replyBenefit] The preferred order begins with {best}; the played order permits {reply} to {replyBenefit}.

**Uninterested but Interested**
- `forcing-order.42.ubi.006` [shared; banter] Same ingredients, wrong order. Apparently the board is particular about these things.
- `forcing-order.42.ubi.007` [shared; banter] The sequence needs to happen in a different order. A small procedural issue with a significant consequence.
- `forcing-order.42.ubi.008` [shared; banter] There was a timing problem in that idea. I would prefer the good part to happen before the bad part.

### `only-holds` · Only one move keeps the game level

**Eligibility:** Exactly one legal move preserves equal/drawing outcome and all other legal moves worsen it; selected move or alternative must be bound explicitly. Do not imply played move is that move unless it is. Require at least two legal moves; if the played move is not best, do not praise it.
**Modular:** No

**Uninterested**
- `only-holds.u.01` [shared; minimal; fields: best] Only {best} holds.
- `only-holds.u.02` [shared; minimal] One drawing move.

**Enthusiastic**
- `only-holds.e.01` [shared; explanation; fields: best, bestReason] Only {best} keeps the game level. {bestReason}.
- `only-holds.e.02` [shared; explanation; fields: best, bestReason] There is exactly one way out of this: {best}. {bestReason}.
- `only-holds.e.03` [shared; explanation; guards: Inferior candidate must be distinct and verified in its own branch.; fields: badAlternative, badOutcome, best] {badAlternative} would allow {badOutcome}; {best} is the only move that holds.

**Analytical**
- `only-holds.a.01` [shared; analysis; fields: best, bestReason] Only {best} preserves equality across the checked legal alternatives; {bestReason}.
- `only-holds.a.02` [shared; analysis; fields: best, bestLine] Only {best} retains equality in the verified legal set; sample line {bestLine}.

**Uninterested but Interested**
- `only-holds.42.ubi.008` [shared; banter] One move keeps the position together. A rather narrow escape route, if you ask me.
- `only-holds.42.ubi.009` [shared; banter] The draw depends on a single useful choice. I would prefer that we not experiment with the others.

### `only-wins` · Only one move keeps a winning position

**Eligibility:** Exactly one legal move preserves winning outcome; verify all alternatives, bind selected/alternative branch explicitly. Require at least two legal moves.
**Modular:** No

**Uninterested**
- `only-wins.u.01` [shared; minimal; fields: best] Only {best} stays winning.
- `only-wins.u.02` [shared; minimal] One move keeps the advantage.

**Enthusiastic**
- `only-wins.e.01` [shared; explanation; fields: best, bestReason] Only {best} keeps the winning advantage. {bestReason}.
- `only-wins.e.02` [shared; explanation; fields: best, bestReason] The win depends on finding {best}: {bestReason}.
- `only-wins.e.03` [shared; explanation; guards: Inferior candidate must be distinct and verified in its own branch.; fields: badAlternative, best] {badAlternative} gives up the advantage. Only {best} stays winning.

**Analytical**
- `only-wins.a.01` [shared; analysis; fields: best, bestReason] Only {best} retains the winning evaluation; {bestReason}.
- `only-wins.a.02` [shared; analysis; fields: best, bestLine] Only {best} preserves the winning band in the verified candidate set; {bestLine}.

**Uninterested but Interested**
- `only-wins.42.ubi.008` [shared; banter] The winning advantage depends on one move. That is considerably more responsibility than I would want on a single turn.
- `only-wins.42.ubi.009` [shared; banter] There is one way to keep the win. A very exclusive arrangement.

### `bait` · An attractive move has a refutation

**Eligibility:** Check the specific tempting move and the reply that refutes it.
**Modular:** No

**Uninterested**
- `bait.u.01` [shared; minimal] Not free.
- `bait.u.02` [shared; minimal] There’s a catch.
- `bait.u.03` [shared; minimal] Wouldn’t take that.

**Enthusiastic**
- `bait.e.01` [shared; explanation; fields: badAlternative, badOutcome, refutation] {badAlternative} looks inviting until {refutation}: {badOutcome}.

**Analytical**
- `bait.a.01` [shared; analysis; fields: badAlternative, badOutcome, refutation] The legal candidate {badAlternative} fails to {refutation}, after which {badOutcome}.

### `mate-delivered` · Checkmate delivered

**Eligibility:** The board is checkmate after the played move.
**Modular:** No

**Uninterested**
- `mate-delivered.u.01` [shared; minimal] Checkmate.
- `mate-delivered.u.02` [shared; minimal] Game over.
- `mate-delivered.u.03` [shared; minimal] That’s that.
- `mate-delivered.u.04` [shared; minimal; fields: move] {move}. Mate.
- `mate-delivered.u.05` [shared; minimal] And we’re done.
- `mate-delivered.42.u.020` [shared; minimal] Mate.
- `mate-delivered.42.u.021` [shared; minimal] Done.

**Enthusiastic**
- `mate-delivered.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] And there it is! {move}. Checkmate.
- `mate-delivered.e.02` [shared; explanation; fields: mateGeometry, move] Checkmate with {move}! {mateGeometry}.
- `mate-delivered.e.03` [your; explanation; fields: mateGeometry, move] That's game. Well finished with {move}! {mateGeometry}.
- `mate-delivered.e.04` [opponent; explanation; fields: mateGeometry, move] They finish it with {move}. {mateGeometry}.
- `mate-delivered.e.05` [shared; deadpan; fields: move] {move}. The king's itinerary is officially empty.
- `mate-delivered.42.e.022` [shared; explanation; fields: move] Checkmate! {move} finishes it.
- `mate-delivered.42.e.023` [shared; explanation] And that’s game. Well finished.

**Analytical**
- `mate-delivered.a.01` [shared; analysis; fields: mateGeometry, move] {move} delivers checkmate: {mateGeometry}.
- `mate-delivered.a.02` [your; analysis; fields: mateGeometry, move, otherColor] Your {move} checkmates {otherColor}: {mateGeometry}.
- `mate-delivered.a.03` [opponent; analysis; fields: mateGeometry, move] Your opponent checkmates with {move}: {mateGeometry}.
- `mate-delivered.a.04` [shared; analysis; fields: move] {move} is checkmate; no legal response exists.
- `mate-delivered.42.a.024` [shared; analysis; fields: move] {move} gives checkmate: no legal response remains.

**Uninterested but Interested**
- `mate-delivered.ubi.01` [your; deadpan] And THAT is checkmate! I knew there was a reason I kept watching this game.
- `mate-delivered.ubi.02` [your; deadpan; fields: move] {move}! Checkmate. Wonderful. We can all go home now.
- `mate-delivered.ubi.03` [opponent; deadpan] Well, they've checkmated you. That was not the ending I had requested.
- `mate-delivered.ubi.04` [opponent; deadpan] And there it is. Their checkmate. I would have preferred a slightly different plot.
- `mate-delivered.ubi.05` [shared; deadpan] Checkmate. The chessboard is officially closed for business.
- `mate-delivered.42.ubi.025` [shared; banter] And there it is! Checkmate. I have enjoyed the occasion more than I have understood it.
- `mate-delivered.42.ubi.026` [shared; banter] The king is out of options and we are officially done. What a journey.
- `mate-delivered.42.ubi.027` [shared; banter] Checkmate! No more moves, no more negotiations, no more administrative surprises.
- `mate-delivered.42.ubi.028` [shared; banter] That is the end of the game. I shall now deliver my extremely brief closing address: excellent.
- `mate-delivered.42.ubi.029` [shared; banter] The final move has arrived. There is no further chess on the agenda.

### `mate-continues` · Mate kept on schedule

**Eligibility:** Selected attacker move keeps forced mate and remains on shortest verified schedule after accounting for consumed ply; includes Catastrophe conversion sequence and ordinary mating endgames. Not final mate.
**Modular:** No

**Uninterested**
- `mate-continues.u.01` [shared; minimal] Still mate.
- `mate-continues.u.02` [shared; minimal] Getting there.
- `mate-continues.u.03` [shared; minimal] On we go.
- `mate-continues.u.04` [shared; minimal] One step closer.
- `mate-continues.u.05` [shared; minimal] Not long now.
- `mate-continues.42.u.016` [shared; minimal] On track.

**Enthusiastic**
- `mate-continues.e.01` [shared; explanation; fields: move, nextMateIdea] {move} keeps the mate coming. {nextMateIdea}.
- `mate-continues.e.02` [shared; explanation; fields: move, playedAction] {move} {playedAction}. The mate is still on.
- `mate-continues.e.03` [your; explanation; fields: nextMateIdea] You're getting there. {nextMateIdea}.
- `mate-continues.e.04` [opponent; explanation; fields: move, nextMateIdea] They're keeping the mate alive with {move}. {nextMateIdea}.
- `mate-continues.e.05` [shared; explanation; guards: Distance is positive and expressed in attacker turns from the resulting board.; fields: afterMateDistance] Still mate in {afterMateDistance}.
- `mate-continues.e.06` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. One step closer to mate.
- `mate-continues.42.e.017` [shared; explanation; fields: move] {move} keeps the mate on course.
- `mate-continues.42.e.018` [shared; explanation] Nice. The forced finish remains.

**Analytical**
- `mate-continues.a.01` [shared; analysis; fields: move, nextMateIdea] {move} maintains the shortest verified mate; {nextMateIdea}.
- `mate-continues.42.a.019` [shared; analysis; fields: move] {move} preserves the shortest mating route.

**Uninterested but Interested**
- `mate-continues.ubi.01` [shared; deadpan] We're still heading towards checkmate. I'm starting to consider what to have after the game.
- `mate-continues.ubi.02` [shared; deadpan] Another step towards the finish. The credits are warming up.
- `mate-continues.ubi.03` [shared; deadpan] The mating sequence continues. I am respectfully reserving my applause for the actual ending.
- `mate-continues.42.ubi.020` [shared; banter] The mating sequence is proceeding without unnecessary administrative complications. Excellent.
- `mate-continues.42.ubi.021` [shared; banter] Still on course to finish. I am starting to organise my closing remarks.
- `mate-continues.42.ubi.022` [shared; banter] Another accurate step towards checkmate. I shall not interfere by attempting to explain it.
- `mate-continues.42.ubi.023` [shared; banter] The king's remaining appointments are looking rather limited.
- `mate-continues.42.ubi.024` [shared; banter] We are approaching the conclusion in an orderly manner. I approve.

### `mate-finish` · Checkmate in a confirmed sequence

**Eligibility:** Actual checkmate completes the previously verified mating sequence on schedule. Great grade only if the independent classifier awards it; the final board event remains eligible under any grade.
**Modular:** No

**Uninterested**
- `mate-finish.u.01` [shared; minimal] Checkmate.
- `mate-finish.u.02` [shared; minimal] Game over.
- `mate-finish.u.03` [shared; minimal] That’s that.
- `mate-finish.u.04` [shared; minimal; fields: move] {move}. Mate.
- `mate-finish.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `mate-finish.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] And that's the game! {move} completes the mate.
- `mate-finish.e.02` [shared; explanation; fields: mateGeometry, move] {move}! {mateGeometry}. Nicely finished.
- `mate-finish.e.03` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] The finish arrives right on cue: {move}.

**Analytical**
- `mate-finish.a.01` [shared; analysis; fields: mateGeometry, move] {move} completes the verified mating sequence: {mateGeometry}.

**Uninterested but Interested**
- `mate-finish.ubi.01` [your; deadpan] And THAT is checkmate! I knew there was a reason I kept watching this game.
- `mate-finish.ubi.02` [your; deadpan; fields: move] {move}! Checkmate. Wonderful. We can all go home now.
- `mate-finish.ubi.03` [opponent; deadpan] Well, they've checkmated you. That was not the ending I had requested.
- `mate-finish.ubi.04` [opponent; deadpan] And there it is. Their checkmate. I would have preferred a slightly different plot.
- `mate-finish.ubi.05` [shared; deadpan] Checkmate. The chessboard is officially closed for business.

### `mate-forced` · A forced mate was found

**Eligibility:** Played move preserves or creates a verified positive mate score for mover; distance measured from resulting position for correct side to move.
**Modular:** No

**Uninterested**
- `mate-forced.u.01` [shared; minimal] Forced mate.
- `mate-forced.u.02` [shared; minimal] There’s a mate.
- `mate-forced.u.03` [shared; minimal; fields: rootMateDistance] Mate in {rootMateDistance}.

**Enthusiastic**
- `mate-forced.e.01` [shared; explanation; fields: move, playedLine] There's a forced mate now! {move} starts it; try {playedLine}.
- `mate-forced.e.02` [shared; explanation; fields: move, moverColor, nextMateIdea] {move} gives {moverColor} a forced finish. {nextMateIdea}.

**Analytical**
- `mate-forced.a.01` [shared; analysis; fields: move, moverColor, playedLine] After {move}, the search establishes forced mate for {moverColor}; {playedLine} is one continuation.

**Uninterested but Interested**
- `mate-forced.ubi.01` [your; deadpan] There's a forced mate! Excellent. I am suddenly much more interested in proceedings.
- `mate-forced.ubi.02` [opponent; deadpan] They have a forced mate. I am suddenly rather less enthusiastic about the direction of this story.
- `mate-forced.ubi.03` [shared; deadpan] A forced finish is available. I won't be celebrating until it actually happens.

### `mate-allowed` · A forced mate is available to the opponent

**Eligibility:** The opponent has a verified mate after the played move.
**Modular:** No

**Uninterested**
- `mate-allowed.u.01` [shared; minimal] Mate allowed.
- `mate-allowed.u.02` [shared; minimal] Oh dear. Forced mate.
- `mate-allowed.u.03` [shared; minimal; fields: reply] {reply} starts mate.

**Enthusiastic**
- `mate-allowed.e.01` [shared; explanation; fields: afterMateDistance, move, reply] After {move}, the other side has mate in {afterMateDistance}. It begins with {reply}.
- `mate-allowed.e.02` [your; explanation; fields: reply, replyReason] Watch out: {reply} is the start of a forced mate. {replyReason}.
- `mate-allowed.e.03` [opponent; explanation; fields: reply, replyReason] You've got a mate here! Start with {reply}. {replyReason}.
- `mate-allowed.e.04` [shared; explanation; fields: move, reply, replyReason] {reply} is the problem with {move}: {replyReason}.

**Analytical**
- `mate-allowed.a.01` [shared; analysis; fields: afterMateDistance, move, otherColor, reply] After {move}, {otherColor} can force mate in {afterMateDistance}, beginning with {reply}.

**Uninterested but Interested**
- `mate-allowed.ubi.01` [your; deadpan] They have a forced mate. That is a rather inconvenient state of affairs.
- `mate-allowed.ubi.02` [opponent; deadpan] You have a forced mate here. Please don't turn this into a six-season television series.
- `mate-allowed.42.ubi.011` [shared; banter] There is a forced mate available to the other side now. That is a remarkably serious development.
- `mate-allowed.42.ubi.012` [shared; banter] A mating sequence has been allowed. I would describe this as rather poor news for the defending side.
- `mate-allowed.42.ubi.013` [shared; banter] Well, the other side now has a forced mate available. That is a significant escalation in proceedings.
- `mate-allowed.42.ubi.014` [shared; banter] The defending king has been presented with a rather severe problem. I am suddenly paying considerably more attention.
- `mate-allowed.42.ubi.015` [shared; banter] A forced finish has become available. There is no need to pretend that is a minor development.

### `missed-mate` · A forced mate was available but missed

**Eligibility:** The preferred line forces mate and the played move drops the chance.
**Modular:** No

**Uninterested**
- `missed-mate.u.01` [shared; minimal] Missed the mate.
- `missed-mate.u.02` [shared; minimal] Mate slipped away.
- `missed-mate.u.03` [shared; minimal] Could’ve finished it.
- `missed-mate.u.04` [shared; minimal; fields: best] {best} was mate.
- `missed-mate.42.u.013` [shared; minimal] Mate missed.
- `missed-mate.42.u.014` [shared; minimal] Oh dear.
- `missed-mate.42.u.015` [shared; minimal] Could finish.

**Enthusiastic**
- `missed-mate.e.01` [shared; explanation; fields: best, bestLine] The mate was there with {best}. {bestLine}.
- `missed-mate.e.02` [shared; explanation; fields: best, move] {move} lets the forced finish slip. {best} was the move to find.
- `missed-mate.e.03` [your; explanation; fields: bestLine] You had a mate! Try {bestLine} instead.
- `missed-mate.e.04` [opponent; explanation; fields: best] They missed {best}, which would have forced mate. You're no longer facing that forced finish.
- `missed-mate.42.e.016` [shared; explanation; fields: best] The mate was there with {best}.
- `missed-mate.42.e.017` [shared; explanation; fields: best] {best} would have kept the forced finish available.

**Analytical**
- `missed-mate.a.01` [shared; analysis; fields: best, move, rootMateDistance] {best} forces mate in {rootMateDistance}; {move} loses the verified mating route.
- `missed-mate.42.a.018` [shared; analysis; fields: best, move] {move} loses the forced mate available with {best}.

**Uninterested but Interested**
- `missed-mate.ubi.01` [your; deadpan] You had checkmate available! I had practically started packing up.
- `missed-mate.ubi.02` [your; deadpan] We were supposed to be finishing the game, not renewing the subscription.
- `missed-mate.ubi.03` [opponent; deadpan] They had a forced finish and let it go. I'm delighted by this change of programming.
- `missed-mate.42.ubi.019` [shared; banter] There was a checkmate available! I had almost finished preparing the closing remarks.
- `missed-mate.42.ubi.020` [shared; banter] We could have been finished, and instead I am still here. Astonishing.
- `missed-mate.42.ubi.021` [shared; banter] A forced mate was available and the game has declined to end. I have questions.
- `missed-mate.42.ubi.022` [shared; banter] I was ready to wrap this up. Apparently the king has been granted an extension.
- `missed-mate.42.ubi.023` [shared; banter] The finish was right there. We have decided to keep the appointment going.

### `back-rank` · Back-rank mate detail

**Eligibility:** Selected move actually delivers back-rank mate; victim king confined on home rank by own pawns/pieces and controlled escapes. If only a threat, use mate-net or mate-allowed.
**Modular:** No

**Uninterested**
- `back-rank.u.01` [shared; minimal] Checkmate.
- `back-rank.u.02` [shared; minimal] Game over.
- `back-rank.u.03` [shared; minimal] That’s that.
- `back-rank.u.04` [shared; minimal; fields: move] {move}. Mate.
- `back-rank.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `back-rank.e.01` [shared; explanation; fields: checker, kingSquare, move, ownBlockers] {move} is back-rank mate. The king on {kingSquare} cannot escape past {ownBlockers}; {checker} closes the rank.

**Analytical**
- `back-rank.a.01` [shared; analysis; fields: checker, move, ownBlockers, rank] {move} delivers back-rank mate: {checker} checks along rank {rank}, with {ownBlockers} blocking escape.

**Uninterested but Interested**
- `back-rank.42.ubi.008` [shared; banter] The back rank has become a serious concern. The king's accommodation arrangements are not ideal.
- `back-rank.42.ubi.009` [shared; banter] The king would appreciate an escape square right about now. The board is not offering much hospitality.

### `stalemate` · Stalemate

**Eligibility:** The other side is out of legal moves and is outside check.
**Modular:** No

**Uninterested**
- `stalemate.u.01` [shared; minimal; guards: actualStalemate] Stalemate.
- `stalemate.u.02` [shared; minimal; guards: actualStalemate] Draw. No legal moves.
- `stalemate.u.03` [shared; minimal; guards: actualStalemate] Well, that’s a draw.
- `stalemate.42.u.009` [shared; minimal; guards: actualStalemate] Half each.

**Enthusiastic**
- `stalemate.e.01` [shared; explanation; guards: actualStalemate; fields: kingSquare, move, otherColor] {move} ends the game, but not by checkmate. {otherColor} has no legal move and the king on {kingSquare} isn't in check.
- `stalemate.42.e.010` [shared; explanation; guards: actualStalemate] Stalemate! There is no legal move, and the king is not in check.
- `stalemate.42.e.011` [shared; explanation; guards: actualStalemate] That ends the game in a draw, not mate.

**Analytical**
- `stalemate.a.01` [shared; analysis; guards: actualStalemate; fields: move, otherColor] After {move}, {otherColor} has zero legal moves and is not in check. Stalemate.
- `stalemate.42.a.012` [shared; analysis; guards: actualStalemate] The side to move has no legal move and is not in check. The game ends by stalemate.

**Uninterested but Interested**
- `stalemate.ubi.01` [shared; deadpan; guards: actualStalemate] Stalemate! No legal moves, no check, and no winner. Well, that was an unexpected administrative decision.
- `stalemate.ubi.02` [your; deadpan; guards: actualStalemate] You've played a move that ends the game in stalemate. I hope a draw was what you had in mind.
- `stalemate.ubi.03` [opponent; deadpan; guards: actualStalemate] Their move leaves stalemate on the board. Well, there goes any chance of a different ending.
- `stalemate.42.ubi.013` [shared; banter; guards: actualStalemate] The side to move has no legal move and is not in check. That, apparently, is the end of our appointment.
- `stalemate.42.ubi.014` [shared; banter; guards: actualStalemate] Stalemate! The king has no legal itinerary and the game has concluded.
- `stalemate.42.ubi.015` [shared; banter; guards: actualStalemate] We have arrived at half a point each by means of absolutely no movement.

### `board-draw` · Other drawn board outcome

**Eligibility:** Use the verified board rule or known draw reason.
**Modular:** No

**Uninterested**
- `board-draw.u.01` [shared; minimal] Draw.
- `board-draw.u.02` [shared; minimal] That’s a draw.
- `board-draw.u.03` [shared; minimal] Game over. Drawn.

**Enthusiastic**
- `board-draw.e.01` [shared; explanation; fields: drawEvidence, drawRule] That ends the game: {drawRule}. {drawEvidence}.

**Analytical**
- `board-draw.a.01` [shared; analysis; fields: drawEvidence, drawRule, move] The game ends drawn after {move} under {drawRule}; {drawEvidence}.

**Uninterested but Interested**
- `board-draw.ubi.01` [shared; deadpan] And it's a draw. All that chess, and we're sharing the honours.
- `board-draw.ubi.02` [shared; deadpan] Well, nobody wins this one. I suppose that's a perfectly legal way to end the afternoon.
- `board-draw.ubi.03` [shared; deadpan] A draw it is. The final act has chosen diplomacy.

### `missed-conversion` · A forced mate was allowed but the attacker let it slip

**Eligibility:** Selected attacker move drops previously verified forced mate. If mate remains forced and only distance grows, use mate-delayed. Do not assert the win vanished without proof.
**Modular:** No

**Uninterested**
- `missed-conversion.u.01` [shared; minimal] Mate slipped away.
- `missed-conversion.u.02` [shared; minimal] Missed the forced finish.
- `missed-conversion.u.03` [shared; minimal] Still a game.

**Enthusiastic**
- `missed-conversion.e.01` [shared; explanation; fields: best, bestLine] The forced finish was available with {best}. Try {bestLine}.
- `missed-conversion.e.02` [shared; explanation; fields: best, move] {move} lets the mate slip; {best} would have kept it.

**Analytical**
- `missed-conversion.a.01` [shared; analysis; fields: best, move] {best} retains a verified mate; after {move} that mate is no longer established.

**Uninterested but Interested**
- `missed-conversion.ubi.01` [your; deadpan] You had checkmate available! I had practically started packing up.
- `missed-conversion.ubi.02` [your; deadpan] We were supposed to be finishing the game, not renewing the subscription.
- `missed-conversion.ubi.03` [opponent; deadpan] They had a forced finish and let it go. I'm delighted by this change of programming.

### `perpetual` · Perpetual check

**Eligibility:** Verify a repeatable checking cycle and no way to escape without worsening the result.
**Modular:** No

**Uninterested**
- `perpetual.u.01` [shared; minimal] Perpetual check.
- `perpetual.u.02` [shared; minimal] A drawing resource.
- `perpetual.u.03` [shared; minimal] The checks keep coming.

**Enthusiastic**
- `perpetual.e.01` [shared; explanation; fields: cycleLine, cycleSquare] The king keeps coming back to {cycleSquare}. Those checks in {cycleLine} hold a draw.
- `perpetual.e.02` [shared; explanation; fields: cycleLine, move] {move} leads to perpetual check: {cycleLine}.

**Analytical**
- `perpetual.a.01` [shared; analysis; fields: cycleLine, move] {move} enables perpetual check through {cycleLine}; the drawing outcome is supported against best defence.

**Uninterested but Interested**
- `perpetual.42.ubi.007` [shared; banter] A checking sequence that can keep going. Apparently the king has been booked for repeat appointments.
- `perpetual.42.ubi.008` [shared; banter] Perpetual check is a useful resource here. I am not particularly interested in watching it indefinitely, but I respect the idea.

### `draw-to-win` · A drawn position suddenly becomes winning

**Eligibility:** Selected mover makes an error in a level position that gives the non-mover a verified winning chance; use the mover-relative post-move score and correct branch. Do not describe the chance as already converted.
**Modular:** No

**Uninterested**
- `draw-to-win.u.01` [shared; minimal] Big swing.
- `draw-to-win.u.02` [shared; minimal] That changes things.
- `draw-to-win.u.03` [shared; minimal] Well, that’s costly.

**Enthusiastic**
- `draw-to-win.e.01` [shared; explanation; fields: move, otherColor, reply, replyBenefit] {move} changes everything: {reply} would {replyBenefit}, giving {otherColor} a winning edge.

**Analytical**
- `draw-to-win.a.01` [shared; analysis; fields: move, otherColor, reply, replyBenefit] {move} turns an approximately equal position into a winning evaluation for {otherColor}; {reply} would {replyBenefit}.

**Uninterested but Interested**
- `draw-to-win.ubi.01` [shared; deadpan] Well, the story has certainly changed. I was not expecting that development.
- `draw-to-win.ubi.02` [shared; deadpan] Quite a change of fortune there. Suddenly I'm paying a lot more attention.
- `draw-to-win.42.ubi.008` [shared; banter] The position was level and now a win is available. I approve of the new arrangement.

### `win-to-draw` · A winning position slips to a draw

**Eligibility:** Verify the position was winning and the reply establishes a draw.
**Modular:** No

**Uninterested**
- `win-to-draw.u.01` [shared; minimal] Win gone.
- `win-to-draw.u.02` [shared; minimal] Back to level.
- `win-to-draw.u.03` [shared; minimal] That lets the win slip.

**Enthusiastic**
- `win-to-draw.e.01` [shared; explanation; fields: best, move, reply, replyBenefit] {move} lets the win slip. {reply} would {replyBenefit}; {best} would have kept the advantage.

**Analytical**
- `win-to-draw.a.01` [shared; analysis; fields: move, reply, replyBenefit] The winning evaluation drops to equality after {move}; {reply} would {replyBenefit}.

**Uninterested but Interested**
- `win-to-draw.ubi.01` [your; deadpan] We had a winning position. Now we have a drawing position. I am struggling to see the appeal of this exchange.
- `win-to-draw.ubi.02` [opponent; deadpan] They've let their winning advantage turn into a draw. I approve of this particular plot development.
- `win-to-draw.42.ubi.008` [shared; banter] The winning advantage has gone. I had been rather fond of it, actually.
- `win-to-draw.42.ubi.009` [shared; banter] A full point was looking quite promising. Half is now the realistic ceiling with best play.

### `mate-net` · A move constricts a king before mate is forced

**Eligibility:** Verify escape squares newly covered by mover and do not claim forced mate unless separately proven.
**Modular:** No

**Uninterested**
- `mate-net.u.01` [shared; minimal] King’s in trouble.
- `mate-net.u.02` [shared; minimal] Not much room.
- `mate-net.u.03` [shared; minimal] Tightening the net.

**Enthusiastic**
- `mate-net.e.01` [shared; explanation; fields: escapeSquares, kingSquare, move] The king on {kingSquare} is running out of room. {move} covers {escapeSquares}.

**Analytical**
- `mate-net.a.01` [shared; analysis; fields: escapeSquares, kingSquare, move] {move} newly controls {escapeSquares}, restricting the king on {kingSquare}.

**Uninterested but Interested**
- `mate-net.42.ubi.006` [shared; banter] The king's available squares are being cut down. This is becoming a rather uncomfortable arrangement.
- `mate-net.42.ubi.007` [shared; banter] The king is acquiring fewer places to visit. I suspect the situation is worth paying attention to.

### `smothered-mate` · Smothered mate

**Eligibility:** Confirm a knight delivers mate and the victim's own pieces block its escapes.
**Modular:** No

**Uninterested**
- `smothered-mate.u.01` [shared; minimal] Checkmate.
- `smothered-mate.u.02` [shared; minimal] Game over.
- `smothered-mate.u.03` [shared; minimal] That’s that.
- `smothered-mate.u.04` [shared; minimal; fields: move] {move}. Mate.
- `smothered-mate.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `smothered-mate.e.01` [shared; explanation; fields: kingSquare, move, ownBlockers] {move}! The knight checks {kingSquare}, and the king's own {ownBlockers} occupy its escapes. Smothered mate.

**Analytical**
- `smothered-mate.a.01` [shared; analysis; fields: kingSquare, move, ownBlockers] {move} delivers smothered mate: knight check on {kingSquare}, with escapes occupied by {ownBlockers}.

**Uninterested but Interested**
- `smothered-mate.42.ubi.008` [shared; banter] The king's own pieces have played a major role in preventing its escape. A spectacularly unhelpful team effort.
- `smothered-mate.42.ubi.009` [shared; banter] Smothered mate! The knight has made particularly good use of the overcrowded surroundings.

### `ladder-mate` · Ladder mate

**Eligibility:** Confirm two long-range pieces take turns cutting off ranks or files.
**Modular:** No

**Uninterested**
- `ladder-mate.u.01` [shared; minimal] Checkmate.
- `ladder-mate.u.02` [shared; minimal] Game over.
- `ladder-mate.u.03` [shared; minimal] That’s that.
- `ladder-mate.u.04` [shared; minimal; fields: move] {move}. Mate.
- `ladder-mate.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `ladder-mate.e.01` [shared; explanation; fields: matingPieceA, matingPieceB, move] {move} finishes the ladder. {matingPieceA} and {matingPieceB} have cut off the king's ranks or files in turn.

**Analytical**
- `ladder-mate.a.01` [shared; analysis; fields: actualFinishLine, matingPieceA, matingPieceB] The mating sequence {actualFinishLine} uses {matingPieceA} and {matingPieceB} to restrict the king on successive lines.

**Uninterested but Interested**
- `ladder-mate.42.ubi.008` [shared; banter] The long-range pieces have completed a remarkably organised closing procedure. Ladder mate!
- `ladder-mate.42.ubi.009` [shared; banter] The board has gradually run out of space for the king. An orderly finish, for once.

### `fork` · Fork

**Eligibility:** The moving piece attacks two named targets in the resulting position.
**Modular:** No

**Uninterested**
- `fork.u.01` [shared; minimal] A fork.
- `fork.u.02` [shared; minimal] Two targets.
- `fork.u.03` [shared; minimal] Nice fork.
- `fork.u.04` [shared; minimal] That’s a fork.

**Enthusiastic**
- `fork.e.01` [shared; explanation; fields: move, targetA, targetB] {move} forks {targetA} and {targetB}.
- `fork.e.02` [your; explanation; fields: dest, movingPiece, targetA, targetB] Good spot! Your {movingPiece} attacks both {targetA} and {targetB} from {dest}.
- `fork.e.03` [opponent; explanation; fields: targetA, targetB] They’ve forked {targetA} and {targetB}. Can you deal with both threats?
- `fork.e.04` [shared; deadpan; fields: move, targetA, targetB] One piece, two appointments. {move} attacks {targetA} and {targetB}.

**Analytical**
- `fork.a.01` [shared; analysis; fields: dest, move, movingPiece, targetA, targetB] After {move}, the {movingPiece} on {dest} simultaneously attacks {targetA} and {targetB}.

**Uninterested but Interested**
- `fork.ubi.01` [shared; deadpan] A fork! One piece, multiple problems. Finally, some entertainment.
- `fork.ubi.02` [shared; deadpan; fields: move] {move}. Somebody has acquired more than one problem to deal with.
- `fork.ubi.03` [shared; deadpan] A fork on the board. I do appreciate a bit of multitasking.
- `fork.42.ubi.013` [shared; banter] A fork. One piece has acquired a very busy appointment schedule.
- `fork.42.ubi.014` [shared; banter] Two targets at once. That is the sort of efficiency I can appreciate.

### `check-fork` · Fork with check

**Eligibility:** The mover checks the king while attacking a valuable piece.
**Modular:** No

**Uninterested**
- `check-fork.u.01` [shared; minimal] Check and another threat.
- `check-fork.u.02` [shared; minimal] Nice fork.
- `check-fork.u.03` [shared; minimal] A checking fork.

**Enthusiastic**
- `check-fork.e.01` [shared; explanation; fields: move, target] {move} checks the king and attacks {target}. The check needs an answer before that second threat can be addressed.

**Analytical**
- `check-fork.a.01` [shared; analysis; fields: move, target] {move} gives check and simultaneously attacks {target}.

**Uninterested but Interested**
- `check-fork.ubi.01` [shared; deadpan] A fork! One piece, multiple problems. Finally, some entertainment.
- `check-fork.ubi.02` [shared; deadpan; fields: move] {move}. Somebody has acquired more than one problem to deal with.
- `check-fork.ubi.03` [shared; deadpan] A fork on the board. I do appreciate a bit of multitasking.

### `pin` · Absolute pin

**Eligibility:** The piece is lined up in front of its king.
**Modular:** No

**Uninterested**
- `pin.u.01` [shared; minimal] A pin.
- `pin.u.02` [shared; minimal] Pinned.
- `pin.u.03` [shared; minimal] That piece is pinned.

**Enthusiastic**
- `pin.e.01` [shared; explanation; fields: kingSquare, move, ray, target] {move} pins {target} to the king on {kingSquare} along {ray}. Moving off that line would expose the king.
- `pin.e.02` [shared; explanation; fields: move, ray, target] {move} pins {target} to the king. It can’t leave {ray} if that exposes the king.
- `pin.e.03` [shared; explanation; fields: move, ray, target] Moving {target} off {ray} would expose the king. That’s the point of {move}.

**Analytical**
- `pin.a.01` [shared; analysis; fields: kingSquare, move, ray, target] After {move}, {target} is absolutely pinned to the king on {kingSquare} along {ray}.

**Uninterested but Interested**
- `pin.ubi.01` [shared; deadpan] A pin. Well, that's an awkward arrangement for the piece involved.
- `pin.ubi.02` [shared; deadpan] Somebody's mobility has become rather conditional. How inconvenient.
- `pin.42.ubi.010` [shared; banter] A pin. That piece is having difficulty making independent travel arrangements.
- `pin.42.ubi.011` [shared; banter] The piece is very much involved in the position, primarily by not being able to move freely.

### `skewer` · Skewer

**Eligibility:** The move checks a king with another valuable target behind it.
**Modular:** No

**Uninterested**
- `skewer.u.01` [shared; minimal] Skewer.
- `skewer.u.02` [shared; minimal] The king has to deal with that.

**Enthusiastic**
- `skewer.e.01` [shared; explanation; fields: followup, move, ray, reply, target] {move} checks along {ray}; {target} is behind the king. If {reply}, {followup} wins the target.
- `skewer.e.02` [shared; explanation; fields: followup, move, reply, target] The king has to answer the check from {move}, and {target} is behind it. Look at {followup} after {reply}.

**Analytical**
- `skewer.a.01` [shared; analysis; fields: followup, move, ray, reply, target] {move} creates a skewer along {ray}: after {reply}, {followup} wins {target}.

**Uninterested but Interested**
- `skewer.ubi.01` [shared; deadpan] A skewer. The chessboard has arranged a rather awkward queue.
- `skewer.ubi.02` [shared; deadpan] Now there's a nasty arrangement of pieces. I will spare everyone the diagram.

### `discovered-attack` · Discovered attack

**Eligibility:** Moving one piece uncovers a previously blocked line to a target.
**Modular:** No

**Uninterested**
- `discovered-attack.u.01` [shared; minimal] Discovered attack.
- `discovered-attack.u.02` [shared; minimal] Opens the line.
- `discovered-attack.u.03` [shared; minimal] That uncovers something.

**Enthusiastic**
- `discovered-attack.e.01` [shared; explanation; fields: from, move, movingPiece, sliderPiece, target] The clever part of {move} is what doesn't move. The {movingPiece} leaves {from}, uncovering {sliderPiece}'s attack on {target}.
- `discovered-attack.e.02` [shared; explanation; fields: from, movingPiece, sliderPiece, target] Watch {sliderPiece}, not just the {movingPiece}. Moving off {from} opens the attack on {target}.

**Analytical**
- `discovered-attack.a.01` [shared; analysis; fields: move, ray, sliderPiece, target] {move} clears {ray}, revealing an attack by {sliderPiece} on {target}.

**Uninterested but Interested**
- `discovered-attack.ubi.01` [shared; deadpan] A discovered attack. Apparently moving one piece wasn't quite enough drama.
- `discovered-attack.ubi.02` [shared; deadpan; fields: move] {move} reveals another threat. That was a rather entertaining surprise.

### `discovered-check` · Discovered check

**Eligibility:** Moving one piece uncovers a previously blocked line to the king.
**Modular:** No

**Uninterested**
- `discovered-check.u.01` [shared; minimal] Discovered check.
- `discovered-check.u.02` [shared; minimal] Check from behind.

**Enthusiastic**
- `discovered-check.e.01` [shared; explanation; fields: move, ray, sliderPiece] {move} clears {ray}; {sliderPiece} now checks the king.

**Analytical**
- `discovered-check.a.01` [shared; analysis; fields: move, ray, sliderPiece] {move} reveals a check by {sliderPiece} along {ray}.

**Uninterested but Interested**
- `discovered-check.ubi.01` [shared; deadpan] A discovered attack. Apparently moving one piece wasn't quite enough drama.
- `discovered-check.ubi.02` [shared; deadpan; fields: move] {move} reveals another threat. That was a rather entertaining surprise.
- `discovered-check.42.ubi.007` [shared; banter] The move reveals a check from another piece. I do enjoy a surprise that was sitting in plain sight.
- `discovered-check.42.ubi.008` [shared; banter] A piece has moved aside and uncovered a rather urgent item of business for the king.

### `loose-piece` · Loose piece captured

**Eligibility:** The moved piece captures a minor piece or greater, with no immediate recapture on its square.
**Modular:** No

**Uninterested**
- `loose-piece.u.01` [shared; minimal] Takes the loose piece.
- `loose-piece.u.02` [shared; minimal] No immediate recapture.

**Enthusiastic**
- `loose-piece.e.01` [shared; explanation; fields: capturedTarget, dest, move] That loose piece on {dest} can’t be recaptured immediately. {move} takes {capturedTarget}.

**Analytical**
- `loose-piece.a.01` [shared; analysis; fields: capturedTarget, dest, move] {move} captures {capturedTarget} on {dest}; no immediate legal recapture is available.

**Uninterested but Interested**
- `loose-piece.ubi.01` [shared; deadpan] And off comes a piece. No immediate recapture on that square, either. That's rather nice for the capturing side.
- `loose-piece.ubi.02` [shared; deadpan; fields: move] {move} takes a piece. Well, somebody has had a productive turn.
- `loose-piece.42.ubi.007` [shared; banter] A piece is not adequately protected. The board's security arrangements appear to have a small vacancy.
- `loose-piece.42.ubi.008` [shared; banter] That piece has been left with rather little supervision. A potentially costly arrangement.

### `tempo` · Attacking a more valuable piece

**Eligibility:** The moved piece creates a new direct threat against the named target.
**Modular:** No

**Uninterested**
- `tempo.u.01` [shared; minimal] Gains time.
- `tempo.u.02` [shared; minimal] With tempo.
- `tempo.u.03` [shared; minimal] An attack as well.

**Enthusiastic**
- `tempo.e.01` [shared; explanation; fields: dest, followup, move, target] {move} attacks {target} from {dest}. If the target moves, {followup} is the useful continuation.

**Analytical**
- `tempo.a.01` [shared; analysis; fields: dest, move, reply, target] {move} creates a new attack on {target} from {dest}; {reply} is one response.

### `simple-capture` · Straight capture

**Eligibility:** The move captured a named piece but no stronger tactical claim is available.
**Modular:** No

**Uninterested**
- `simple-capture.u.01` [shared; minimal] Takes.
- `simple-capture.u.02` [shared; minimal; fields: captureSquare] Capture on {captureSquare}.
- `simple-capture.u.03` [shared; minimal] A capture.
- `simple-capture.u.04` [shared; minimal] One piece off.
- `simple-capture.42.u.015` [shared; minimal] Taken.
- `simple-capture.42.u.016` [shared; minimal] Gone.
- `simple-capture.42.u.017` [shared; minimal] Capture.

**Enthusiastic**
- `simple-capture.e.01` [shared; observation; fields: capturedTarget, move] {move} takes {capturedTarget}.
- `simple-capture.e.02` [shared; observation; fields: capturedTarget, move] {capturedTarget} comes off the board with {move}.
- `simple-capture.e.03` [shared; observation; fields: captureSquare, move] {move}. A capture on {captureSquare}.
- `simple-capture.e.04` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: captureSquare, capturedTarget, move] One less occupant of {captureSquare}. {move} takes {capturedTarget}.
- `simple-capture.42.e.018` [shared; explanation; fields: capturedPiece, dest, move] {move} takes the {capturedPiece} on {dest}.
- `simple-capture.42.e.019` [shared; explanation; fields: capturedPiece] There goes the {capturedPiece}.

**Analytical**
- `simple-capture.a.01` [shared; analysis; fields: captureSquare, capturedTarget, move] {move} captures {capturedTarget} on {captureSquare}.
- `simple-capture.a.02` [shared; analysis; fields: captureSquare, capturedTarget, move] Captured piece: {capturedTarget} on {captureSquare}, by {move}.
- `simple-capture.42.a.020` [shared; analysis; fields: capturedPiece, dest, move] {move} captures the {capturedPiece} on {dest}.

**Uninterested but Interested**
- `simple-capture.ubi.01` [shared; deadpan; fields: capturedPiece] And off comes the {capturedPiece}. The cast of this production has become a little smaller.
- `simple-capture.ubi.02` [shared; deadpan; fields: move] {move}. There has been a change in board occupancy, as they say.
- `simple-capture.ubi.03` [your; deadpan; fields: capturedPiece] You take the {capturedPiece}. Marvellous. Something actually happened.
- `simple-capture.ubi.04` [opponent; deadpan; fields: capturedPiece] They've taken a {capturedPiece}. I see the board is undergoing renovations.
- `simple-capture.42.ubi.021` [shared; banter] A piece has been removed from the occasion. The remaining participants carry on.
- `simple-capture.42.ubi.022` [shared; banter] And that piece is gone. I do like having visible developments to report.
- `simple-capture.42.ubi.023` [shared; banter] A capture! Something tangible has happened, and I am delighted to have noticed it.
- `simple-capture.42.ubi.024` [shared; banter] The board has become one piece less crowded. Thank you for that update.

### `sacrifice-accepted` · Sacrifice has a concrete follow-up

**Eligibility:** The selected move offers material; a credible legal accepting branch is verified and compensation has been established. Do not claim acceptance was played unless independently recorded.
**Modular:** No

**Uninterested**
- `sacrifice-accepted.u.01` [shared; minimal] A sacrifice.
- `sacrifice-accepted.u.02` [shared; minimal] Material on offer.
- `sacrifice-accepted.u.03` [shared; minimal] Interesting offer.

**Enthusiastic**
- `sacrifice-accepted.e.01` [shared; explanation; fields: accept, move, sacOutcome] The point of {move} becomes clear if the offer is accepted with {accept}: {sacOutcome}.

**Analytical**
- `sacrifice-accepted.a.01` [shared; analysis; fields: accept, move, sacOutcome] After {move}, acceptance with {accept} leads to {sacOutcome}.

**Uninterested but Interested**
- `sacrifice-accepted.ubi.01` [shared; deadpan] A sacrifice! I do love a bit of drama when it actually has a point.
- `sacrifice-accepted.ubi.02` [shared; deadpan] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `sacrifice-accepted.ubi.03` [shared; deadpan; fields: move] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.
- `sacrifice-accepted.42.ubi.009` [shared; banter] The offered material has been taken. Now we find out what the other side had in mind.
- `sacrifice-accepted.42.ubi.010` [shared; banter] The offer has been accepted. I am considerably more interested in the next part than in the paperwork.

### `sacrifice-exposed` · Sacrifice exposes a different piece

**Eligibility:** The sacrificed piece is exposed by the move and taken on a different square.
**Modular:** No

**Uninterested**
- `sacrifice-exposed.u.01` [shared; minimal] Piece on offer.
- `sacrifice-exposed.u.02` [shared; minimal] An exposed piece.
- `sacrifice-exposed.u.03` [shared; minimal] Interesting.

**Enthusiastic**
- `sacrifice-exposed.e.01` [shared; explanation; fields: accept, move, sacOutcome, victim, victimSquare] {move} leaves {victim} on {victimSquare} available, but if the opponent plays {accept}, {sacOutcome}.

**Analytical**
- `sacrifice-exposed.a.01` [shared; analysis; fields: accept, move, sacOutcome, victim, victimSquare] {move} exposes {victim} on {victimSquare}; after {accept}, {sacOutcome}.

### `sacrifice-checks` · Sacrifice creates a sequence of checks

**Eligibility:** The accepted line contains multiple verified checks.
**Modular:** No

**Uninterested**
- `sacrifice-checks.u.01` [shared; minimal] A sacrifice.
- `sacrifice-checks.u.02` [shared; minimal] Material on offer.
- `sacrifice-checks.u.03` [shared; minimal] Interesting offer.

**Enthusiastic**
- `sacrifice-checks.e.01` [shared; explanation; fields: accept, checks, move, sacOutcome, sacPiece] {move} offers the {sacPiece}. If {accept}, the checks {checks} are the point: {sacOutcome}.

**Analytical**
- `sacrifice-checks.a.01` [shared; analysis; fields: checkSequence, move, sacOutcome] The offer with {move} is justified in the accepted line by {checkSequence}; {sacOutcome}.

**Uninterested but Interested**
- `sacrifice-checks.ubi.01` [shared; deadpan] A sacrifice! I do love a bit of drama when it actually has a point.
- `sacrifice-checks.ubi.02` [shared; deadpan] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `sacrifice-checks.ubi.03` [shared; deadpan; fields: move] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.

### `material-loss` · The reply wins material

**Eligibility:** A verified line shows a meaningful net material loss over a shared comparison horizon.
**Modular:** No

**Uninterested**
- `material-loss.u.01` [shared; minimal] Loses material.
- `material-loss.u.02` [shared; minimal] That costs material.
- `material-loss.u.03` [shared; minimal] Not a good exchange.

**Enthusiastic**
- `material-loss.e.01` [shared; explanation; fields: move, netMaterialLabel, playedLine, reply] {move} allows {reply}, and the exchanges in {playedLine} cost {netMaterialLabel}.
- `material-loss.e.02` [shared; explanation; fields: moverColor, netMaterialLabel, playedLine] The first capture isn't the end of it. After {playedLine}, {moverColor} is down {netMaterialLabel}.
- `material-loss.e.03` [your; explanation; fields: netMaterialLabel, playedLine] Look past the first capture. {playedLine} costs you {netMaterialLabel}.

**Analytical**
- `material-loss.a.01` [shared; analysis; fields: move, moverColor, netMaterialLabel, playedLine] After {move}, {playedLine} leaves {moverColor} down {netMaterialLabel} relative to the baseline.

**Uninterested but Interested**
- `material-loss.ubi.01` [your; deadpan] That's going to cost you material. A rather questionable financial decision.
- `material-loss.ubi.02` [opponent; deadpan] They can lose material here. I am suddenly optimistic about our prospects.
- `material-loss.42.ubi.010` [shared; banter] Material is being lost in this line. That is not the sort of transaction I would recommend celebrating.
- `material-loss.42.ubi.011` [shared; banter] A costly material consequence awaits. The move has considerably less charm when viewed from that angle.

### `recapture-still-loses` · The recapture fails to recover material

**Eligibility:** A recapture occurs on the same square but the line still loses material.
**Modular:** No

**Uninterested**
- `recapture-still-loses.u.01` [shared; minimal] Loses material.
- `recapture-still-loses.u.02` [shared; minimal] That costs material.
- `recapture-still-loses.u.03` [shared; minimal] Not a good exchange.

**Enthusiastic**
- `recapture-still-loses.e.01` [shared; explanation; fields: move, netMaterialLabel, playedLine] Taking back isn't enough here. After {move}, {playedLine} still costs {netMaterialLabel}.

**Analytical**
- `recapture-still-loses.a.01` [shared; analysis; fields: move, netMaterialLabel, playedLine] The recapture {move} does not restore material balance; {playedLine} leaves a net loss of {netMaterialLabel}.

**Uninterested but Interested**
- `recapture-still-loses.ubi.01` [your; deadpan] That's going to cost you material. A rather questionable financial decision.
- `recapture-still-loses.ubi.02` [opponent; deadpan] They can lose material here. I am suddenly optimistic about our prospects.

### `trade-then-loses` · An equal trade precedes a real loss

**Eligibility:** Queens exchange evenly and a later capture causes the loss.
**Modular:** No

**Uninterested**
- `trade-then-loses.u.01` [shared; minimal] Loses material.
- `trade-then-loses.u.02` [shared; minimal] That costs material.
- `trade-then-loses.u.03` [shared; minimal] Not a good exchange.

**Enthusiastic**
- `trade-then-loses.e.01` [shared; explanation; fields: lossMove, lossTarget, move] The queen exchange itself is even. The real cost of {move} appears later: {lossMove} takes {lossTarget}.

**Analytical**
- `trade-then-loses.a.01` [shared; analysis; fields: lossMove, lossTarget, playedLine] After the equal queen trade, {playedLine} leads to {lossMove}, losing {lossTarget}.

**Uninterested but Interested**
- `trade-then-loses.ubi.01` [your; deadpan] That's going to cost you material. A rather questionable financial decision.
- `trade-then-loses.ubi.02` [opponent; deadpan] They can lose material here. I am suddenly optimistic about our prospects.

### `material-gain` · The line wins material

**Eligibility:** The engine's continuation ends ahead by at least two material points over the measured horizon.
**Modular:** No

**Uninterested**
- `material-gain.u.01` [shared; minimal] Wins material.
- `material-gain.u.02` [shared; minimal] A gain.
- `material-gain.u.03` [shared; minimal; fields: netMaterialLabel] {netMaterialLabel} to be won.

**Enthusiastic**
- `material-gain.e.01` [shared; explanation; fields: move, netMaterialLabel, playedLine] {move} can win {netMaterialLabel}. Follow the idea through {playedLine}.
- `material-gain.e.02` [shared; explanation; fields: netMaterialLabel, playedLine] The reward comes after the exchanges: {playedLine} wins {netMaterialLabel}.
- `material-gain.e.03` [shared; explanation; fields: move, moverColor, netMaterialLabel, playedLine] {move} starts the tactic. After {playedLine}, {moverColor} comes away with {netMaterialLabel}.

**Analytical**
- `material-gain.a.01` [shared; analysis; fields: move, netMaterialLabel, playedLine] The continuation {playedLine} after {move} yields a net gain of {netMaterialLabel}.

**Uninterested but Interested**
- `material-gain.ubi.01` [shared; deadpan] There's material to be gained here. At last, a transaction with some appeal.
- `material-gain.ubi.02` [shared; deadpan] Now that's an opportunity I can appreciate. More chess pieces for one side, rather fewer for the other.
- `material-gain.42.ubi.010` [shared; banter] Some material has been won. I do enjoy when a tactical idea comes with something tangible.
- `material-gain.42.ubi.011` [shared; banter] The material balance has improved for the side making use of that tactic. A pleasing development.

### `equivalent-trade` · The pieces trade evenly

**Eligibility:** The capture and recapture balance out, with no meaningful material swing in the checked line.
**Modular:** No

**Uninterested**
- `equivalent-trade.u.01` [shared; minimal] Even trade.
- `equivalent-trade.u.02` [shared; minimal] Nothing gained.
- `equivalent-trade.u.03` [shared; minimal] Fair exchange.

**Enthusiastic**
- `equivalent-trade.e.01` [shared; observation; fields: move, reply] {move}, then {reply}. An even exchange.
- `equivalent-trade.e.02` [shared; observation; fields: capturedTarget, move, reply] {move} takes {capturedTarget}; {reply} would take back.
- `equivalent-trade.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move, reply] {move} and {reply}. A bit of board decluttering.
- `equivalent-trade.e.04` [shared; observation; fields: move, reply] Neither side wins material if the pieces are exchanged with {move} and {reply}.

**Analytical**
- `equivalent-trade.a.01` [shared; analysis; fields: move, reply] The exchange {move}, {reply} produces no net material change in the verified line.

**Uninterested but Interested**
- `equivalent-trade.ubi.01` [shared; deadpan] A trade. The pieces have agreed to leave together. How civilised.
- `equivalent-trade.ubi.02` [shared; deadpan] Well, a piece comes off and another goes with it. Back to the game, then.

### `hanging-piece` · A move leaves a piece hanging

**Eligibility:** Verify a legal profitable capture after the move and rule out compensation.
**Modular:** No

**Uninterested**
- `hanging-piece.u.01` [shared; minimal] Piece in trouble.
- `hanging-piece.u.02` [shared; minimal] Watch that piece.
- `hanging-piece.u.03` [shared; minimal; fields: captureReply] {captureReply}.
- `hanging-piece.u.04` [shared; minimal] That’s vulnerable.

**Enthusiastic**
- `hanging-piece.e.01` [shared; explanation; fields: captureReply, victim, victimSquare] The {victim} on {victimSquare} is hanging! {captureReply} wins it.
- `hanging-piece.e.02` [your; explanation; fields: captureReply, move, victim, victimSquare] Watch your {victim} on {victimSquare}. After {move}, they can take it with {captureReply}.
- `hanging-piece.e.03` [opponent; explanation; fields: captureReply, victim, victimSquare] They've left the {victim} on {victimSquare} for you. Look at {captureReply}.
- `hanging-piece.e.04` [shared; explanation; fields: captureReply, move, victim, victimSquare] {move} leaves the {victim} on {victimSquare} vulnerable to {captureReply}.

**Analytical**
- `hanging-piece.a.01` [shared; analysis; fields: captureReply, move, victim, victimSquare] After {move}, {captureReply} wins {victim} on {victimSquare} without sufficient compensation.

**Uninterested but Interested**
- `hanging-piece.ubi.01` [your; deadpan] You've left material available to take. I was under the impression we were trying to keep our pieces.
- `hanging-piece.ubi.02` [opponent; deadpan] They've left something hanging. Please accept this opportunity before they change their mind.
- `hanging-piece.ubi.03` [shared; deadpan; fields: move] {move}. Apparently the protection arrangements were somewhat inadequate.
- `hanging-piece.42.ubi.013` [shared; banter] That piece is available to take. I would describe the situation as less than ideal.
- `hanging-piece.42.ubi.014` [shared; banter] Some material has been left available, without the sort of compensation one would normally hope for.

### `defender-removed` · Remove the defender

**Eligibility:** Identify the defender, target and winning follow-up.
**Modular:** No

**Uninterested**
- `defender-removed.u.01` [shared; minimal] Defender moved.
- `defender-removed.u.02` [shared; minimal] That changes the defence.
- `defender-removed.u.03` [shared; minimal] A tactical idea.

**Enthusiastic**
- `defender-removed.e.01` [shared; explanation; fields: defender, followup, move, target] {move} removes {defender} from the picture. That frees {followup} against {target}.

**Analytical**
- `defender-removed.a.01` [shared; analysis; fields: defender, followup, move, target] {move} eliminates {defender}, the defender of {target}; {followup} wins the target in the checked line.

### `deflection` · Deflect a defender

**Eligibility:** Verify a forced or strong reply moves a defender away from its job.
**Modular:** No

**Uninterested**
- `deflection.u.01` [shared; minimal] Defender moved.
- `deflection.u.02` [shared; minimal] That changes the defence.
- `deflection.u.03` [shared; minimal] A tactical idea.

**Enthusiastic**
- `deflection.e.01` [shared; explanation; fields: defender, move, playedLine, target] {move} draws {defender} away from {target}. In the line {playedLine}, that defensive job is left undone.

**Analytical**
- `deflection.a.01` [shared; analysis; fields: defender, move, playedLine, target] The sequence {playedLine} following {move} deflects {defender} from the defence of {target}.

**Uninterested but Interested**
- `deflection.42.ubi.006` [shared; banter] A defender has been drawn away from the job it needed to be doing. Very inconvenient staffing arrangements.
- `deflection.42.ubi.007` [shared; banter] The defensive assignment has been disrupted. The other side is quite entitled to make use of that.

### `decoy` · Lure a piece onto a square

**Eligibility:** Verify that the response places the piece on the tactical target square.
**Modular:** No

**Uninterested**
- `decoy.u.01` [shared; minimal] A decoy.
- `decoy.u.02` [shared; minimal] Draws a piece in.

**Enthusiastic**
- `decoy.e.01` [shared; explanation; fields: followup, move, reply, target, targetSquare] {move} invites {reply}, putting {target} on {targetSquare}. That's where {followup} becomes possible.

**Analytical**
- `decoy.a.01` [shared; analysis; fields: followup, move, playedLine, target, targetSquare] In the continuation {playedLine}, {move} decoys {target} to {targetSquare}, enabling {followup}.

**Uninterested but Interested**
- `decoy.42.ubi.005` [shared; banter] A piece is being lured towards an unfortunate square. The invitation comes with very unpleasant conditions.
- `decoy.42.ubi.006` [shared; banter] A decoy. The destination is considerably less welcoming than it first appears.

### `overloaded-defender` · A defender has two incompatible jobs

**Eligibility:** Verify each defensive job and the line where one must be abandoned.
**Modular:** No

**Uninterested**
- `overloaded-defender.u.01` [shared; minimal] Overloaded.
- `overloaded-defender.u.02` [shared; minimal] Too many jobs.

**Enthusiastic**
- `overloaded-defender.e.01` [shared; explanation; fields: defender, move, playedLine, targetA, targetB] {defender} has two jobs, guarding {targetA} and {targetB}. {move} exploits that conflict: {playedLine}.
- `overloaded-defender.e.02` [shared; explanation; fields: defender, move, playedLine, targetA, targetB] {defender} is trying to protect both {targetA} and {targetB}. {move} gives it a problem: {playedLine}.

**Analytical**
- `overloaded-defender.a.01` [shared; analysis; fields: defender, move, playedLine] {move} exploits an overload of {defender}; the line {playedLine} demonstrates incompatible defensive obligations.

**Uninterested but Interested**
- `overloaded-defender.42.ubi.006` [shared; banter] One defender has been given too many jobs. The staffing department has made a mistake.
- `overloaded-defender.42.ubi.007` [shared; banter] A piece is expected to look after two things it cannot adequately protect together. That is an unreasonable workload.

### `interference` · Interfere with a line of defence

**Eligibility:** Verify that the move blocks a defender from reaching the target.
**Modular:** No

**Uninterested**
- `interference.u.01` [shared; minimal] Cuts off the defence.
- `interference.u.02` [shared; minimal] Interference.

**Enthusiastic**
- `interference.e.01` [shared; explanation; fields: defender, dest, move, movingPiece, target] {move} puts the {movingPiece} on {dest}, cutting {defender} off from {target}.

**Analytical**
- `interference.a.01` [shared; analysis; fields: defender, dest, move, target] {move} interferes with the defensive ray from {defender} to {target} via {dest}.

**Uninterested but Interested**
- `interference.42.ubi.005` [shared; banter] A defensive line has been interrupted. The board has introduced a rather effective obstacle.
- `interference.42.ubi.006` [shared; banter] The defender's route is blocked. Someone has found an inconvenient place to put a piece.

### `zwischenzug` · An in-between move

**Eligibility:** Verify an inserted forcing move improves the line before an expected recapture.
**Modular:** No

**Uninterested**
- `zwischenzug.u.01` [shared; minimal] Move order matters.
- `zwischenzug.u.02` [shared; minimal] That first, then.
- `zwischenzug.u.03` [shared; minimal] Timing.

**Enthusiastic**
- `zwischenzug.e.01` [shared; explanation; fields: move, playedLine] There's time for {move} before taking back. Look at what happens after {playedLine}.
- `zwischenzug.e.02` [shared; explanation; fields: move, playedReason] Don't rush the recapture. {move} comes first: {playedReason}.

**Analytical**
- `zwischenzug.a.01` [shared; analysis; fields: expectedRecapture, move, playedLine] {move} is an intermediate move before the expected recapture {expectedRecapture}; {playedLine} improves the result.

**Uninterested but Interested**
- `zwischenzug.42.ubi.007` [shared; banter] An in-between move! The obvious transaction has been interrupted by more pressing business.
- `zwischenzug.42.ubi.008` [shared; banter] The expected recapture is temporarily postponed. Somebody has found a more interesting agenda item.

### `trapped-piece` · A trapped piece

**Eligibility:** Check all relevant retreats and whether material is lost in the verified line.
**Modular:** No

**Uninterested**
- `trapped-piece.u.01` [shared; minimal] That piece is in trouble.
- `trapped-piece.u.02` [shared; minimal] Not much room for it.

**Enthusiastic**
- `trapped-piece.e.01` [shared; explanation; fields: move, playedLine, target] {move} leaves {target} short of safe retreats. {playedLine} shows how the piece is won.

**Analytical**
- `trapped-piece.a.01` [shared; analysis; fields: move, playedLine, target] After {move}, checked retreats of {target} fail; {playedLine} demonstrates the material gain.

**Uninterested but Interested**
- `trapped-piece.42.ubi.005` [shared; banter] The piece has run out of adequate places to go. That was not a particularly successful travel itinerary.
- `trapped-piece.42.ubi.006` [shared; banter] A trapped piece. The list of useful destinations has become very short indeed.

### `double-check` · Double check

**Eligibility:** Verify two distinct checkers after a legal move; all legal evasions must be king moves (or there are none if checkmate).
**Modular:** No

**Uninterested**
- `double-check.u.01` [shared; minimal] Double check.
- `double-check.u.02` [shared; minimal] Two checks at once.

**Enthusiastic**
- `double-check.e.01` [shared; explanation; fields: checkerA, checkerB, move] {move} gives check with both {checkerA} and {checkerB}. The king itself has to move.
- `double-check.42.e.007` [shared; explanation; guards: actualDoubleCheck; fields: checkerA, checkerB] Double check! Both {checkerA} and {checkerB} attack the king; only a king move can answer.

**Analytical**
- `double-check.a.01` [shared; analysis; fields: checkerA, checkerB, move] After {move}, {checkerA} and {checkerB} give simultaneous check; only a king move can evade it.
- `double-check.42.a.008` [shared; analysis; guards: actualDoubleCheck; fields: checkerA, checkerB, move] {move} gives double check with {checkerA} and {checkerB}; the king must move to evade it.

**Uninterested but Interested**
- `double-check.ubi.01` [shared; deadpan] Double check! One check evidently wasn't dramatic enough.
- `double-check.ubi.02` [shared; deadpan] Two pieces checking at once. A very enthusiastic way to interrupt the other side.
- `double-check.42.ubi.009` [shared; banter; guards: actualDoubleCheck] Two checks at the same time. One would have been plenty, but apparently we are doing extras.
- `double-check.42.ubi.010` [shared; banter; guards: actualDoubleCheck] Double check! The king is having a particularly busy afternoon.

### `clearance` · Clear a square for a piece

**Eligibility:** Verify the destination is freed and occupied by a later tactical move.
**Modular:** No

**Uninterested**
- `clearance.u.01` [shared; minimal] Clears the square.
- `clearance.u.02` [shared; minimal] Makes room.

**Enthusiastic**
- `clearance.e.01` [shared; explanation; fields: followup, from, move] {move} frees {from} for {followup}. The point is the square left behind, not just the destination.

**Analytical**
- `clearance.a.01` [shared; analysis; fields: followup, from, move, playedLine] {move} vacates {from}; the continuation {playedLine} uses that square for {followup}.

**Uninterested but Interested**
- `clearance.42.ubi.005` [shared; banter] A square has been vacated for a reason. Refreshingly purposeful board reorganisation.
- `clearance.42.ubi.006` [shared; banter] The piece moved out of the way and that is exactly what was required. No complicated ceremony needed.

### `x-ray` · Pressure through a piece

**Eligibility:** Verify an actual shared line and its resulting tactical consequence.
**Modular:** No

**Uninterested**
- `x-ray.u.01` [shared; minimal] X-ray pressure.
- `x-ray.u.02` [shared; minimal] Pressure through the piece.

**Enthusiastic**
- `x-ray.e.01` [shared; explanation; fields: blocker, move, playedLine, sliderPiece, target] {move} lines up {sliderPiece} with {target} through {blocker}. See how {playedLine} makes that pressure useful.

**Analytical**
- `x-ray.a.01` [shared; analysis; fields: move, playedLine, ray] {move} establishes x-ray pressure along {ray}; {playedLine} demonstrates its consequence.

**Uninterested but Interested**
- `x-ray.42.ubi.005` [shared; banter] There is something important going on along that line beyond the first target. An interesting little surprise.
- `x-ray.42.ubi.006` [shared; banter] The line has more relevance than the first piece suggests. I appreciate the extra layer of drama.

### `pawn-breakthrough` · Pawn breakthrough

**Eligibility:** Prove that the pawn move or sacrifice produces an unstoppable passer.
**Modular:** No

**Uninterested**
- `pawn-breakthrough.u.01` [shared; minimal] Pawn breakthrough.
- `pawn-breakthrough.u.02` [shared; minimal] The passer gets through.

**Enthusiastic**
- `pawn-breakthrough.e.01` [shared; explanation; fields: move, pawnSquare, playedLine] {move} opens the way for the pawn on {pawnSquare}. After {playedLine}, no opposing piece can stop its verified promotion.

**Analytical**
- `pawn-breakthrough.a.01` [shared; analysis; fields: move, pawnSquare] The breakthrough {move} creates an unstoppable passed pawn on {pawnSquare}, as established by the checked promotion lines.

### `castling` · Castling connects king safety and rook activity

**Eligibility:** The move is legal castling. A claim of greater safety needs board evidence.
**Modular:** No

**Uninterested**
- `castling.u.01` [shared; minimal] Castles.
- `castling.u.02` [shared; minimal] King and rook move.
- `castling.u.03` [shared; minimal] Castling.
- `castling.u.04` [shared; minimal] Housekeeping.
- `castling.42.u.015` [shared; minimal; guards: actualCastle] Two pieces.

**Enthusiastic**
- `castling.e.01` [shared; observation; fields: kingDest, move, rookDest] {move}. King to {kingDest}, rook to {rookDest}.
- `castling.e.02` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: kingDest, rookDest] A two-for-one relocation. King to {kingDest}, rook to {rookDest}.
- `castling.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] {move}. The rook and king have agreed to rearrange the furniture.
- `castling.e.04` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism.; fields: move] {move}. Moving house, but just for the king and rook.
- `castling.e.05` [shared; observation; fields: kingDest, move, rookDest] {move} gets the king to {kingDest} and the rook to {rookDest}.
- `castling.e.06` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] {move}. The king and rook complete their joint house move.
- `castling.42.e.016` [shared; explanation; guards: actualCastle; fields: castleSide, dest, move, rookTo] {move} castles {castleSide}: king to {dest}, rook to {rookTo}.
- `castling.42.e.021` [shared; deadpan; guards: routineNoncritical] The king and rook have rearranged the furniture.
- `castling.42.e.022` [shared; deadpan; guards: routineNoncritical] Two pieces for one move. A rare bulk discount.

**Analytical**
- `castling.a.01` [shared; analysis; fields: kingDest, move, rookDest] {move} relocates the king to {kingDest} and the rook to {rookDest}.
- `castling.42.a.017` [shared; analysis; guards: actualCastle; fields: castleSide, dest, move, rookTo] {move} castles {castleSide}, relocating the king to {dest} and rook to {rookTo}.

**Uninterested but Interested**
- `castling.ubi.01` [shared; deadpan] Castling. The king and rook have decided to rearrange the furniture.
- `castling.ubi.02` [shared; deadpan] Two pieces moved in one turn. Luxury.
- `castling.ubi.03` [shared; deadpan] The king has changed addresses and the rook has come along for the occasion.
- `castling.42.ubi.018` [shared; banter; guards: actualCastle] Two pieces for the price of one turn. I do like the efficiency of castling.
- `castling.42.ubi.019` [shared; banter; guards: actualCastle] Castling! The royal furniture has been successfully rearranged.
- `castling.42.ubi.020` [shared; banter; guards: actualCastle] The king and rook have completed their joint relocation application.

### `development` · Develop a minor piece and control the centre

**Eligibility:** A knight or bishop leaves its home rank and gains verified central control.
**Modular:** No

**Uninterested**
- `development.u.01` [shared; minimal] Development.
- `development.u.02` [shared; minimal] Piece comes out.
- `development.u.03` [shared; minimal] A more useful square.

**Enthusiastic**
- `development.e.01` [shared; observation; fields: move, movingPiece, squares] {move} brings the {movingPiece} into the game. It now controls {squares}.
- `development.e.02` [shared; observation; fields: dest, movingPiece, squares] Good development. The {movingPiece} gets to {dest} and gains {squares}.
- `development.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., The piece leaves its original starting square/home rank as specifically claimed.; fields: move, movingPiece, squares] The {movingPiece} has finally left its original address. {move} adds control of {squares}.
- `development.e.04` [shared; observation; fields: move, movingPiece] {move}. The {movingPiece} joins in.
- `development.e.05` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., The piece leaves its original starting square/home rank as specifically claimed.; fields: move, movingPiece] The {movingPiece} has joined the proceedings with {move}.
- `development.e.06` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move, movingPiece] {move}. The {movingPiece} has decided to participate.
- `development.e.07` [shared; observation; fields: dest, movingPiece, squares] From {dest}, the {movingPiece} has a say over {squares}.
- `development.42.e.017` [shared; deadpan; guards: routineNoncritical; fields: movingPiece] The {movingPiece} has clocked in.
- `development.42.e.018` [shared; deadpan; guards: routineNoncritical] A new arrival to the meeting, if nothing else.

**Analytical**
- `development.a.01` [shared; analysis; fields: dest, move, movingPiece, squares] {move} develops the {movingPiece} to {dest}, gaining control of {squares}.

**Uninterested but Interested**
- `development.ubi.01` [shared; deadpan; fields: movingPiece] The {movingPiece} has finally decided to participate. Lovely to have it with us.
- `development.ubi.02` [shared; deadpan] A piece enters proceedings. I do hope it enjoys its time out there.
- `development.ubi.03` [shared; deadpan; fields: move] {move}. The opening continues to open. Fantastic.
- `development.42.ubi.015` [shared; banter] Another piece has come into play. I am very pleased that attendance is improving.
- `development.42.ubi.016` [shared; banter; fields: movingPiece] The {movingPiece} has joined the action. The opening is gradually filling up.

### `pawn-centre` · Claim the centre with a pawn

**Eligibility:** A central pawn advances from home and occupies or attacks central squares.
**Modular:** No

**Uninterested**
- `pawn-centre.u.01` [shared; minimal] Pawn forward.
- `pawn-centre.u.02` [shared; minimal; fields: move] {move}.
- `pawn-centre.u.03` [shared; minimal] There goes a pawn.
- `pawn-centre.u.04` [shared; minimal; fields: dest] Pawn to {dest}.

**Enthusiastic**
- `pawn-centre.e.01` [shared; observation; fields: dest, move, squares] {move} claims {dest} and controls {squares}.
- `pawn-centre.e.02` [shared; observation; fields: move, squares] A good bit of central control with {move}: {squares}.
- `pawn-centre.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: dest] The pawn has claimed a little real estate. {dest}, specifically.

**Analytical**
- `pawn-centre.a.01` [shared; analysis; fields: move, squares] The pawn advance {move} establishes central influence over {squares}.

**Uninterested but Interested**
- `pawn-centre.ubi.01` [shared; deadpan] The pawn has made a small but irreversible life decision. Good for it.
- `pawn-centre.ubi.02` [shared; deadpan] Pawn forward. It has now committed to this particular direction of travel.
- `pawn-centre.ubi.03` [shared; deadpan; fields: move] {move}. An exciting development for one individual pawn, if not for the wider audience.

### `open-file` · Rook enters an open file

**Eligibility:** The rook changes files and the new file has no pawns.
**Modular:** No

**Uninterested**
- `open-file.u.01` [shared; minimal] Rook move.
- `open-file.u.02` [shared; minimal] Rook gets active.
- `open-file.u.03` [shared; minimal; fields: dest] Rook to {dest}.

**Enthusiastic**
- `open-file.e.01` [shared; observation; fields: file, rookTargetIdea] Rook to the open {file}-file. {rookTargetIdea}.
- `open-file.e.02` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: file, rookTargetIdea] The rook has found an open road: the {file}-file. {rookTargetIdea}.

**Analytical**
- `open-file.a.01` [shared; analysis; fields: file, move, rookTargetIdea] The rook occupies the pawn-free {file}-file after {move}; {rookTargetIdea}.

**Uninterested but Interested**
- `open-file.ubi.01` [shared; deadpan] The rook arrangements are becoming more interesting. I will leave the advanced property discussion to someone else.
- `open-file.ubi.02` [shared; deadpan; fields: move] {move}. The rooks seem to be taking their work rather seriously today.
- `open-file.42.ubi.009` [shared; banter] A file opens. The rooks may wish to take an interest in this development.
- `open-file.42.ubi.010` [shared; banter] A little more room for the long-range pieces. The board is becoming less congested.

### `passed-pawn` · Advance a passed pawn

**Eligibility:** Confirm no enemy pawn in front on the same or adjacent files.
**Modular:** No

**Uninterested**
- `passed-pawn.u.01` [shared; minimal] Passed pawn.
- `passed-pawn.u.02` [shared; minimal] The passer matters.
- `passed-pawn.u.03` [shared; minimal] That pawn’s going somewhere.

**Enthusiastic**
- `passed-pawn.e.01` [shared; explanation; fields: dest, move] {move} advances the passer to {dest}. No enemy pawn ahead on its own or neighbouring files can stop it directly.

**Analytical**
- `passed-pawn.a.01` [shared; analysis; fields: dest, move] The passed pawn advances to {dest} with {move}; there are no opposing pawn stoppers ahead on the same or adjacent files.

**Uninterested but Interested**
- `passed-pawn.42.ubi.006` [shared; banter] A passed pawn! It has somewhere to go and apparently fewer immediate obstacles.
- `passed-pawn.42.ubi.007` [shared; banter] That pawn has an interesting future ahead of it. I shall watch its progress with great interest.

### `retreat` · Move a piece out of attack

**Eligibility:** The moving piece was attacked on its original square and is outside direct attack on the new one.
**Modular:** No

**Uninterested**
- `retreat.u.01` [shared; minimal] Back it goes.
- `retreat.u.02` [shared; minimal] Retreat.
- `retreat.u.03` [shared; minimal] Moves away.

**Enthusiastic**
- `retreat.e.01` [shared; observation; fields: from, move, movingPiece] {move} gets the {movingPiece} out of trouble on {from}.
- `retreat.e.02` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: dest, from, movingPiece] A tactical change of address for the {movingPiece}: {from} to {dest}.
- `retreat.e.03` [shared; observation; fields: move, movingPiece] Sometimes backwards is the right direction. {move} gets the {movingPiece} away from the attack.

**Analytical**
- `retreat.a.01` [shared; analysis; fields: dest, from, move, movingPiece] {move} withdraws the attacked {movingPiece} from {from} to an unattacked square, {dest}.

### `promotion` · Promotion

**Eligibility:** The pawn reaches the back rank and the actual promotion piece is known.
**Modular:** No

**Uninterested**
- `promotion.u.01` [shared; minimal] Promotes.
- `promotion.u.02` [shared; minimal; fields: promotionPiece] New {promotionPiece}.
- `promotion.u.03` [shared; minimal] Pawn’s made it.

**Enthusiastic**
- `promotion.e.01` [shared; explanation; fields: dest, from, move, playedReason, promotionPiece] {move}! The pawn on {from} becomes a {promotionPiece} on {dest}. {playedReason}.

**Analytical**
- `promotion.a.01` [shared; analysis; fields: dest, move, playedReason, promotionPiece] {move} promotes to a {promotionPiece} on {dest}; {playedReason}.

**Uninterested but Interested**
- `promotion.ubi.01` [shared; deadpan] Promotion! A pawn has received a rather significant career upgrade.
- `promotion.ubi.02` [shared; deadpan; fields: promotionPiece] From pawn to {promotionPiece}. An impressive career trajectory, frankly.
- `promotion.ubi.03` [shared; deadpan] A promotion on the board. Finally, some good news for the pawn industry.
- `promotion.42.ubi.009` [shared; banter] A pawn has reached the other end and changed professions. Congratulations on the promotion.
- `promotion.42.ubi.010` [shared; banter] Promotion! A long journey with a very substantial career upgrade at the end.
- `promotion.42.ubi.011` [shared; banter; fields: promotionPiece] Well, that pawn has had a remarkably productive day. It is now a {promotionPiece}.

### `underpromotion` · Underpromotion is important

**Eligibility:** Verify why a queen fails or why another piece improves the line.
**Modular:** No

**Uninterested**
- `underpromotion.u.01` [shared; minimal] Not a queen.
- `underpromotion.u.02` [shared; minimal] Underpromotion.
- `underpromotion.u.03` [shared; minimal; fields: promotionPiece] A {promotionPiece} instead.

**Enthusiastic**
- `underpromotion.e.01` [shared; explanation; fields: move, playedReason, promotionPiece, queenPromotionFailure] A {promotionPiece}, not a queen. With {move}, {playedReason}; queening fails because {queenPromotionFailure}.
- `underpromotion.42.e.008` [shared; explanation; guards: actualUnderpromotion; fields: move, promotionPiece] A {promotionPiece}, not a queen! {move} is an underpromotion.
- `underpromotion.42.e.009` [shared; explanation; guards: actualUnderpromotion; fields: promotionPiece, promotionSquare] Interesting choice: the pawn becomes a {promotionPiece} on {promotionSquare}.

**Analytical**
- `underpromotion.a.01` [shared; analysis; fields: move, promotionPiece, queenPromotionFailure] {move} is a justified underpromotion to {promotionPiece}; queen promotion fails because {queenPromotionFailure}.
- `underpromotion.42.a.010` [shared; analysis; guards: actualUnderpromotion; fields: move, promotionPiece, promotionSquare] {move} promotes the pawn to a {promotionPiece} on {promotionSquare}, rather than a queen.

**Uninterested but Interested**
- `underpromotion.ubi.01` [shared; deadpan; fields: promotionPiece] A promotion to a {promotionPiece}! Not the standard career path, but I'm interested.
- `underpromotion.ubi.02` [shared; deadpan] Well, a queen wasn't the piece chosen. I admire the commitment to a different option.
- `underpromotion.42.ubi.011` [shared; banter; guards: actualUnderpromotion] An underpromotion! Somebody has declined the queen package. I have questions, but I respect the occasion.
- `underpromotion.42.ubi.012` [shared; banter; guards: actualUnderpromotion; fields: promotionPiece] A {promotionPiece}! Well, that is a much more interesting career change than usual.
- `underpromotion.42.ubi.013` [shared; banter; guards: actualUnderpromotion] The pawn has reached the other end and chosen an unconventional occupation. Good to see.
- `underpromotion.42.ubi.014` [shared; banter; guards: actualUnderpromotion] Not a queen? Excellent. The promotion menu has finally justified its existence.

### `en-passant` · En passant capture

**Eligibility:** Confirm the move flag and use the captured pawn's original square.
**Modular:** No

**Uninterested**
- `en-passant.u.01` [shared; minimal] En passant.
- `en-passant.u.02` [shared; minimal] Special pawn capture.
- `en-passant.42.u.007` [shared; minimal; guards: actualEnPassant] En passant!
- `en-passant.42.u.008` [shared; minimal; guards: actualEnPassant] Fancy pawn business.

**Enthusiastic**
- `en-passant.e.01` [shared; explanation; fields: captureSquare, dest, move] {move} is en passant: the pawn lands on {dest}, but captures the pawn on {captureSquare}.
- `en-passant.42.e.009` [shared; explanation; guards: actualEnPassant; fields: dest, epRemovedSquare, move] En passant! {move} takes the pawn on {epRemovedSquare}, even though the capture lands on {dest}.
- `en-passant.42.e.010` [shared; explanation; guards: actualEnPassant; fields: epRemovedSquare] Nice use of en passant. The pawn on {epRemovedSquare} comes off the board.

**Analytical**
- `en-passant.a.01` [shared; analysis; fields: captureSquare, dest, move] {move} legally captures en passant, removing the pawn on {captureSquare} and occupying {dest}.
- `en-passant.42.a.011` [shared; analysis; guards: actualEnPassant; fields: dest, epRemovedSquare, move] {move} is en passant: the captured pawn is removed from {epRemovedSquare}, rather than {dest}.

**Uninterested but Interested**
- `en-passant.ubi.01` [shared; deadpan] En passant! My favourite occasion for somebody to ask whether that was actually allowed.
- `en-passant.ubi.02` [shared; deadpan] A pawn disappears from a square the other pawn didn't land on. Legal, delightfully peculiar.
- `en-passant.42.ubi.012` [shared; banter; guards: actualEnPassant] En passant! We have invoked the mysterious pawn exception. I am delighted.
- `en-passant.42.ubi.013` [shared; banter; guards: actualEnPassant] A pawn has been captured on a square the other pawn did not land on. Completely legal. Still satisfying.
- `en-passant.42.ubi.014` [shared; banter; guards: actualEnPassant] En passant! Finally, the rule everyone spends ages explaining has had its moment.
- `en-passant.42.ubi.015` [shared; banter; guards: actualEnPassant] I was not expecting the special pawn manoeuvre today. What a pleasant surprise.

### `king-safety` · An actual threat is neutralised

**Eligibility:** Compare the threatened checks or entry squares before and after the move.
**Modular:** No

**Uninterested**
- `king-safety.u.01` [shared; minimal] King safety.
- `king-safety.u.02` [shared; minimal] Defensive move.

**Enthusiastic**
- `king-safety.e.01` [shared; explanation; fields: move, oldThreat, playedReason] {move} takes care of {oldThreat}. The point is {playedReason}, rather than just moving the king around.

**Analytical**
- `king-safety.a.01` [shared; analysis; fields: move, oldThreat, playedMethod] {move} neutralises {oldThreat} by {playedMethod}.

**Uninterested but Interested**
- `king-safety.42.ubi.005` [shared; banter] The king's security arrangements are relevant here. I would prefer not to find out how inadequate they can become.
- `king-safety.42.ubi.006` [shared; banter] A significant decision about king safety. The royal department has my attention.

### `rook-seventh` · Rook invades the seventh rank

**Eligibility:** Verify relative rank and a concrete threat or restriction.
**Modular:** No

**Uninterested**
- `rook-seventh.u.01` [shared; minimal] Rook move.
- `rook-seventh.u.02` [shared; minimal] Rook gets active.
- `rook-seventh.u.03` [shared; minimal; fields: dest] Rook to {dest}.

**Enthusiastic**
- `rook-seventh.e.01` [shared; deadpan; fields: move, target] {move} gets the rook onto its seventh rank, where it attacks {target}. That's a much more useful postcode.

**Analytical**
- `rook-seventh.a.01` [shared; analysis; fields: move, rookThreat] {move} invades the seventh rank and creates {rookThreat}.

**Uninterested but Interested**
- `rook-seventh.ubi.01` [shared; deadpan] The rook arrangements are becoming more interesting. I will leave the advanced property discussion to someone else.
- `rook-seventh.ubi.02` [shared; deadpan; fields: move] {move}. The rooks seem to be taking their work rather seriously today.
- `rook-seventh.42.ubi.008` [shared; banter] The rook has reached the seventh rank. A rather intrusive visit to the other side's territory.
- `rook-seventh.42.ubi.009` [shared; banter] A rook on the seventh. Some of the opposing material is going to have a busy day.

### `rook-behind-pawn` · Rook supports or restrains a passed pawn from behind

**Eligibility:** Verify colour, file, relative rank and clear line.
**Modular:** No

**Uninterested**
- `rook-behind-pawn.u.01` [shared; minimal] Rook move.
- `rook-behind-pawn.u.02` [shared; minimal] Rook gets active.
- `rook-behind-pawn.u.03` [shared; minimal; fields: dest] Rook to {dest}.

**Enthusiastic**
- `rook-behind-pawn.e.01` [shared; explanation; fields: move, pawnSquare, rookPawnRole] {move} places the rook behind the passer on {pawnSquare}. {rookPawnRole}.

**Analytical**
- `rook-behind-pawn.a.01` [shared; analysis; fields: dest, move, pawnSquare, rookPawnRole] After {move}, the rook on {dest} acts against or supports the passed pawn on {pawnSquare}: {rookPawnRole}.

**Uninterested but Interested**
- `rook-behind-pawn.42.ubi.006` [shared; banter] The rook has taken up a position behind the passed pawn. A very practical escort arrangement.
- `rook-behind-pawn.42.ubi.007` [shared; banter] Rook and pawn are involved in a useful bit of coordination. I approve of the teamwork.

### `outpost` · Stable outpost

**Eligibility:** Verify a protected square without a realistic enemy pawn challenge.
**Modular:** No

**Uninterested**
- `outpost.u.01` [shared; minimal] Outpost.
- `outpost.u.02` [shared; minimal] A useful square.

**Enthusiastic**
- `outpost.e.01` [shared; explanation; fields: defender, dest, move, movingPiece] {move} plants the {movingPiece} on {dest}, protected by {defender}; enemy pawns have no viable way to chase it off.

**Analytical**
- `outpost.a.01` [shared; analysis; fields: dest, move] {move} occupies the supported outpost {dest}, with no realistic enemy pawn challenge.

**Uninterested but Interested**
- `outpost.42.ubi.005` [shared; banter] A piece has found a useful outpost. The accommodation appears to be fairly secure.
- `outpost.42.ubi.006` [shared; banter] A useful square has been occupied by a piece that can make something of it. Good planning.

### `pawn-structure` · Change the pawn structure

**Eligibility:** Verify the exact change and a concrete benefit or cost.
**Modular:** No

**Uninterested**
- `pawn-structure.u.01` [shared; minimal] Pawn structure.
- `pawn-structure.u.02` [shared; minimal] Something to watch.

**Enthusiastic**
- `pawn-structure.e.01` [shared; explanation; fields: move, square, structureChange, structureEffect] {move} changes the pawn structure around {square}: {structureChange}. The point is {structureEffect}.

**Analytical**
- `pawn-structure.a.01` [shared; analysis; fields: move, structureChange, structureEffect] The structural change after {move} is {structureChange}; {structureEffect}.

### `pawn-break` · Open or threaten a new line with a pawn

**Eligibility:** Verify which line actually opens after the credible response.
**Modular:** No

**Uninterested**
- `pawn-break.u.01` [shared; minimal] Pawn break.
- `pawn-break.u.02` [shared; minimal] Challenges the pawn chain.

**Enthusiastic**
- `pawn-break.e.01` [shared; explanation; fields: dest, lineBeneficiary, move, openedFeature, reply] {move} challenges the pawn chain at {dest}. After {reply}, {openedFeature} opens for {lineBeneficiary}.

**Analytical**
- `pawn-break.a.01` [shared; analysis; fields: lineBeneficiary, move, openedFeature, reply] The break {move} changes the structure; the checked reply {reply} opens {openedFeature} for {lineBeneficiary}.

### `prophylaxis` · Prevent an opponent's specific idea

**Eligibility:** Verify the threatened line before the move and its refutation afterwards.
**Modular:** No

**Uninterested**
- `prophylaxis.u.01` [shared; minimal] Prevents a threat.
- `prophylaxis.u.02` [shared; minimal] Quiet defence.

**Enthusiastic**
- `prophylaxis.e.01` [shared; explanation; fields: move, oldThreat, playedReason] A quiet move with a purpose. {move} stops {oldThreat}: {playedReason}.
- `prophylaxis.e.02` [shared; explanation; fields: move, oldThreat] {move} takes care of {oldThreat} before it happens.

**Analytical**
- `prophylaxis.a.01` [shared; analysis; fields: move, oldThreat, playedMethod] {move} prevents the previously available threat {oldThreat} by {playedMethod}.

**Uninterested but Interested**
- `prophylaxis.42.ubi.006` [shared; banter] A problem has been prevented before it had the chance to become a larger problem. Very responsible.
- `prophylaxis.42.ubi.007` [shared; banter] A useful precaution against the other side's idea. I like it when concerns are addressed ahead of schedule.

### `improve-worst-piece` · Improve a passive piece

**Eligibility:** Confirm measurable improvement in mobility or a named useful square.
**Modular:** No

**Uninterested**
- `improve-worst-piece.u.01` [shared; minimal] Development.
- `improve-worst-piece.u.02` [shared; minimal] Piece comes out.
- `improve-worst-piece.u.03` [shared; minimal] A more useful square.

**Enthusiastic**
- `improve-worst-piece.e.01` [shared; explanation; fields: dest, move, movingPiece, playedBenefit] {move} gives the {movingPiece} something better to do. From {dest}, it can {playedBenefit}.

**Analytical**
- `improve-worst-piece.a.01` [shared; analysis; fields: mobilityChange, move, movingPiece] The relocation {move} improves the {movingPiece}'s activity: {mobilityChange}.

### `simplify` · Trade into a favourable ending

**Eligibility:** Compare the material and resulting position, rather than treating all trades as good.
**Modular:** No

**Uninterested**
- `simplify.u.01` [shared; minimal] Simplifies.
- `simplify.u.02` [shared; minimal] Trading down.
- `simplify.u.03` [shared; minimal] Less to deal with.

**Enthusiastic**
- `simplify.e.01` [shared; explanation; fields: endingType, move, playedReason, tradeLine] {move} heads toward {endingType}. The exchange {tradeLine} makes sense because {playedReason}.

**Analytical**
- `simplify.a.01` [shared; analysis; fields: endingAssessment, endingType, move] The exchange initiated by {move} leads to {endingType}; {endingAssessment}.

### `opposition` · King opposition

**Eligibility:** Verify the pawn-ending geometry and which side has the move.
**Modular:** No

**Uninterested**
- `opposition.u.01` [shared; minimal] Opposition.
- `opposition.u.02` [shared; minimal] King opposition.

**Enthusiastic**
- `opposition.e.01` [shared; explanation; fields: kingPositions, move, oppositionEffect] {move} brings the kings into opposition: {kingPositions}. {oppositionEffect}.

**Analytical**
- `opposition.a.01` [shared; analysis; fields: kingPositions, move, oppositionEffect, otherColor] After {move}, {kingPositions}; the side to move is {otherColor}, and {oppositionEffect}.

**Uninterested but Interested**
- `opposition.42.ubi.005` [shared; banter] The kings are contesting the crucial squares. A surprisingly important meeting between two pieces that move quite slowly.
- `opposition.42.ubi.006` [shared; banter] Opposition. The kings have reached a rather consequential disagreement about who gets to move where.

### `king-activity` · Join the endgame with the king

**Eligibility:** Verify the king can enter without walking into an actual tactic.
**Modular:** No

**Uninterested**
- `king-activity.u.01` [shared; minimal] King moves.
- `king-activity.u.02` [shared; minimal; fields: dest] King to {dest}.
- `king-activity.u.03` [shared; minimal] A little walk.
- `king-activity.u.04` [shared; minimal] Over there, then.

**Enthusiastic**
- `king-activity.e.01` [shared; observation; fields: dest, playedBenefit] King to {dest}, where it can {playedBenefit}.
- `king-activity.e.02` [shared; observation; fields: move, playedBenefit] The king gets involved with {move}. It can now {playedBenefit}.
- `king-activity.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: dest, playedBenefit] The king is no longer just a spectator. From {dest}, it can {playedBenefit}.

**Analytical**
- `king-activity.a.01` [shared; analysis; fields: dest, move, playedReason] {move} safely activates the king on {dest}; {playedReason}.

**Uninterested but Interested**
- `king-activity.42.ubi.009` [shared; banter] The king is getting involved. I do like a member of management who actually shows up.
- `king-activity.42.ubi.010` [shared; banter] The king is contributing to the position. Good to see a bit of participation.

### `pawn-race` · Promotion race

**Eligibility:** Calculate legal ply order and checks. Verify who queens first and what it changes.
**Modular:** No

**Uninterested**
- `pawn-race.u.01` [shared; minimal] Pawn race.
- `pawn-race.u.02` [shared; minimal] Who gets there first?

**Enthusiastic**
- `pawn-race.e.01` [shared; explanation; fields: move, playedLine, raceResult] Count the moves before pushing. {move} leads to {raceResult} in the line {playedLine}.

**Analytical**
- `pawn-race.a.01` [shared; analysis; fields: move, playedLine, raceResult] The pawn race after {move} is determined by {raceResult}; the checked sequence is {playedLine}.

**Uninterested but Interested**
- `pawn-race.42.ubi.005` [shared; banter] A pawn race. I enjoy a good bit of competitive travel.
- `pawn-race.42.ubi.006` [shared; banter] The pawns are heading for promotion. The timing is rather important, even if I am not calculating it myself.

### `blockade` · Blockade a passed pawn

**Eligibility:** Verify that a specific piece establishes a sustainable block on the advance square.
**Modular:** No

**Uninterested**
- `blockade.u.01` [shared; minimal] Blocks the pawn.
- `blockade.u.02` [shared; minimal] That stops the passer.

**Enthusiastic**
- `blockade.e.01` [shared; explanation; fields: dest, move, movingPiece, pawnSquare] {move} parks the {movingPiece} on {dest}, blocking the passed pawn on {pawnSquare}.

**Analytical**
- `blockade.a.01` [shared; analysis; fields: dest, move, movingPiece, pawnSquare] {move} establishes a sustainable blockade of the passer on {pawnSquare} using the {movingPiece} on {dest}.

**Uninterested but Interested**
- `blockade.42.ubi.005` [shared; banter] The pawn's route has been blocked. The travel plans are currently on hold.
- `blockade.42.ubi.006` [shared; banter] A blockade is restricting that pawn. The promotion ceremony will have to wait.

### `fortress` · Hold a fortress

**Eligibility:** Use a proved defensive setup or a reliable tablebase result.
**Modular:** No

**Uninterested**
- `fortress.u.01` [shared; minimal] Fortress.
- `fortress.u.02` [shared; minimal] Holds the setup.

**Enthusiastic**
- `fortress.e.01` [shared; explanation; fields: fortressReason, move, square] {move} maintains the defensive setup around {square}. {fortressReason}.

**Analytical**
- `fortress.a.01` [shared; analysis; fields: fortressReason, move] {move} preserves the verified fortress: {fortressReason}.

**Uninterested but Interested**
- `fortress.42.ubi.005` [shared; banter] A defensive fortress is doing a useful job here. Quite an achievement in making progress difficult.
- `fortress.42.ubi.006` [shared; banter] The stronger-looking side cannot make the required progress against this setup. A rather stubborn arrangement.

### `zugzwang` · Zugzwang

**Eligibility:** Verify that the obligation to move worsens the side's outcome.
**Modular:** No

**Uninterested**
- `zugzwang.u.01` [shared; minimal] Zugzwang.
- `zugzwang.u.02` [shared; minimal] Has to move.

**Enthusiastic**
- `zugzwang.e.01` [shared; deadpan; fields: move, otherColor, zugzwangReason] {move} leaves {otherColor} with the unpleasant privilege of having to move. {zugzwangReason}.

**Analytical**
- `zugzwang.a.01` [shared; analysis; fields: move, otherColor, zugzwangReason] After {move}, every legal move for {otherColor} worsens the verified outcome; {zugzwangReason}.

**Uninterested but Interested**
- `zugzwang.42.ubi.005` [shared; banter] Having to move is the problem. A wonderfully inconvenient requirement of the game.
- `zugzwang.42.ubi.006` [shared; banter] The position would prefer to remain exactly as it is. Unfortunately that is not an available legal choice.

### `tablebase` · Exact endgame result

**Eligibility:** Use a legal tablebase result for the position, with applicable draw rules.
**Modular:** No

**Uninterested**
- `tablebase.u.01` [shared; minimal; fields: tbResult] {tbResult}.
- `tablebase.u.02` [shared; minimal] That’s the result.

**Enthusiastic**
- `tablebase.e.01` [shared; explanation; fields: move, tbDetail, tbResult] {move} gives a tablebase result of {tbResult}. {tbDetail}. No guesswork needed here.

**Analytical**
- `tablebase.a.01` [shared; analysis; fields: move, tbDetail, tbResult, tbRule] The tablebase verifies {tbResult} after {move} under {tbRule}; {tbDetail}.

### `summary-turning-point` · Review highlight with the largest competitive swing

**Eligibility:** Verified largest competitive swing from an undecided position; selected move is the swing event. Attribute mover correctly.
**Modular:** No

**Uninterested**
- `summary-turning-point.u.01` [shared; minimal] That was the turning point.
- `summary-turning-point.u.02` [shared; minimal; fields: numberedMove] Worth revisiting {numberedMove}.

**Enthusiastic**
- `summary-turning-point.e.01` [shared; explanation; fields: numberedMove, playedReason] The biggest competitive swing came at {numberedMove}: {playedReason}. This is the position worth revisiting.

**Analytical**
- `summary-turning-point.a.99` [shared; analysis; fields: boardAction, move] {move} {boardAction}.

### `summary-conversion` · Winning advantage converted

**Eligibility:** Verify the lead stayed winning through the final stretch. Only state final result and winner if the game is complete and the winner is known.
**Modular:** No

**Uninterested**
- `summary-conversion.u.01` [shared; minimal] The advantage was converted.
- `summary-conversion.u.02` [shared; minimal] Won from there.

**Enthusiastic**
- `summary-conversion.e.01` [shared; explanation; fields: move, playedGoal, turningMove, winnerColor] From {turningMove} onward, {winnerColor} kept a winning edge. {move} closed out that stretch with {playedGoal}.

**Analytical**
- `summary-conversion.a.01` [shared; analysis; fields: numberedMove, result, turningMove, winnerColor] {winnerColor} retained the winning outcome band from {turningMove} through {numberedMove}; final result {result}.

### `summary-comeback` · A losing position recovered

**Eligibility:** Verify which side was losing and the specific move that reversed the result. Require actual completed win for named winner.
**Modular:** No

**Uninterested**
- `summary-comeback.u.01` [shared; minimal] Quite a comeback.
- `summary-comeback.u.02` [shared; minimal] Things turned around.

**Enthusiastic**
- `summary-comeback.e.01` [shared; explanation; fields: turningMove, turningReason, winnerColor] {winnerColor} was losing before {turningMove}. The change came with {turningMove}: {turningReason}.

**Analytical**
- `summary-comeback.a.01` [shared; analysis; fields: result, turningMove, turningReason] The comeback began at {turningMove}, when {turningReason}; the final result was {result}.

### `summary-repeated-theme` · Several important moments share a detected motif

**Eligibility:** Link exact move numbers and the same verified motif.
**Modular:** No

**Uninterested**
- `summary-repeated-theme.u.01` [shared; minimal] Same theme again.
- `summary-repeated-theme.u.02` [shared; minimal] A recurring issue.

**Enthusiastic**
- `summary-repeated-theme.e.01` [shared; explanation; fields: motif, move1, move2, recurringReason] Compare {move1} and {move2}: both involve {motif}, specifically {recurringReason}. That's a useful pattern to work on.

**Analytical**
- `summary-repeated-theme.a.01` [shared; analysis; fields: motif, move1, move2, recurringReason] The verified recurring feature at {move1} and {move2} is {motif}: {recurringReason}.

### `brilliant-perpetual` · Brilliant sacrifice secures perpetual check

**Eligibility:** Displayed Brilliant grade, sound material offer with a verified repeatable checking route after acceptance and a supported draw against best defence. Require all credible alternatives to acceptance to be no worse than the appropriate baseline for the sacrificer. Do not say that accepting is forced unless proved; do not claim a rescue from a losing position unless a distinct prior history position was losing. Do not use if the move throws away a verified win. The checking side must be the mover. An engine score near zero and a few checks alone do not prove perpetual.
**Modular:** No

**Uninterested**
- `brilliant-perpetual.u.01` [shared; minimal] Nice.
- `brilliant-perpetual.u.02` [shared; minimal] Fancy.
- `brilliant-perpetual.u.03` [shared; minimal] Quite a move.
- `brilliant-perpetual.u.04` [shared; minimal] Not bad at all.
- `brilliant-perpetual.u.05` [shared; minimal] Well found.
- `brilliant-perpetual.u.06` [shared; minimal; fields: move] {move}. Interesting.

**Enthusiastic**
- `brilliant-perpetual.e.01` [shared; explanation; fields: accept, cycleLine, move, sacPiece] {move} offers the {sacPiece}, but accepting with {accept} runs into {cycleLine}. The material offer buys a draw, not just a few checks.
- `brilliant-perpetual.e.02` [your; explanation; fields: accept, cycleLine, sacPiece] You can offer the {sacPiece} because {accept} allows the drawing checks {cycleLine}. That's the resource, not the sacrifice on its own.

**Analytical**
- `brilliant-perpetual.a.01` [shared; analysis; fields: accept, cycleLine, move] The sacrifice {move} is sound: {accept} permits a repeatable drawing check sequence {cycleLine}, with other credible replies also checked.

### `brilliant-counterplay` · Counterattack

**Eligibility:** Confirm the exposed piece was previously defensible and the counterattack compensates.
**Modular:** No

**Uninterested**
- `brilliant-counterplay.u.01` [shared; minimal] Nice.
- `brilliant-counterplay.u.02` [shared; minimal] Fancy.
- `brilliant-counterplay.u.03` [shared; minimal] Quite a move.
- `brilliant-counterplay.u.04` [shared; minimal] Not bad at all.
- `brilliant-counterplay.u.05` [shared; minimal] Well found.
- `brilliant-counterplay.u.06` [shared; minimal; fields: move] {move}. Interesting.

**Enthusiastic**
- `brilliant-counterplay.e.01` [shared; explanation; fields: accept, move, sacOutcome, sacPiece] The {sacPiece} can go after {move}, but if the opponent plays {accept}, {sacOutcome}. That's real counterplay.

**Analytical**
- `brilliant-counterplay.a.01` [shared; analysis; fields: accept, move, sacOutcome, sacPiece] {move} offers the {sacPiece} in exchange for verified counterplay; after {accept}, {sacOutcome}.

### `brilliant-exchange-position` · Exchange sacrifice

**Eligibility:** Verify durable positional compensation and the most natural acceptance.
**Modular:** No

**Uninterested**
- `brilliant-exchange-position.u.01` [shared; minimal] Nice.
- `brilliant-exchange-position.u.02` [shared; minimal] Fancy.
- `brilliant-exchange-position.u.03` [shared; minimal] Quite a move.
- `brilliant-exchange-position.u.04` [shared; minimal] Not bad at all.
- `brilliant-exchange-position.u.05` [shared; minimal] Well found.
- `brilliant-exchange-position.u.06` [shared; minimal; fields: move] {move}. Interesting.

**Enthusiastic**
- `brilliant-exchange-position.e.01` [shared; explanation; fields: accept, move, sacBenefit, sacOutcome] {move} gives up the exchange for {sacBenefit}. After {accept}, {sacOutcome}; the material count isn't the whole position.

**Analytical**
- `brilliant-exchange-position.a.01` [shared; analysis; fields: accept, move, sacOutcome] The exchange sacrifice {move} has durable compensation: after {accept}, {sacOutcome}.

### `great-only-draw` · Only drawing move

**Eligibility:** Displayed Great; played move is sole drawing choice among at least two legal moves. Exhaustive uniqueProof or exact tactical/tablebase proof excludes all other legal moves. Each other legal move loses.
**Modular:** No

**Uninterested**
- `great-only-draw.u.01` [shared; minimal] Only move that draws.
- `great-only-draw.u.02` [shared; minimal; fields: move] {move}. Good save.
- `great-only-draw.u.03` [shared; minimal] Only way to hold.

**Enthusiastic**
- `great-only-draw.e.01` [shared; explanation; fields: move, playedReason] That's the one! Only {move} holds the draw. {playedReason}.
- `great-only-draw.e.02` [shared; explanation; fields: badAlternative, badOutcome, move] {move} is the only move that holds the draw. {badAlternative} would allow {badOutcome}.
- `great-only-draw.e.03` [your; explanation; fields: move, playedReason] You found it! Only {move} holds the draw. {playedReason}.
- `great-only-draw.e.04` [opponent; explanation; fields: move, playedReason] Credit to them: only {move} holds the draw. {playedReason}.

**Analytical**
- `great-only-draw.a.01` [shared; analysis; fields: badAlternative, move, playedReason, refutation] Only {move} preserves a draw; {playedReason}. The alternative {badAlternative} fails to {refutation}.
- `great-only-draw.a.02` [shared; analysis; fields: move, playedReason] Only {move} draws; {playedReason}.

**Uninterested but Interested**
- `great-only-draw.ubi.01` [shared; deadpan; fields: move] Only one good answer, and {move} was it. That's a rather impressive way to avoid a very annoying conversation.
- `great-only-draw.ubi.02` [your; deadpan] You found the one move that does the job! I would have spent considerably longer looking at the ceiling.
- `great-only-draw.ubi.03` [opponent; deadpan] They found the one move they needed. How unnecessarily competent of them.
- `great-only-draw.42.ubi.013` [shared; banter] Only one move holds the draw, and there it is. I was getting rather concerned.
- `great-only-draw.42.ubi.014` [shared; banter] One way out of trouble and it was found. That is a relief worth celebrating.

### `great-defence` · Difficult defence

**Eligibility:** Verify the threat and the line defeating it.
**Modular:** No

**Uninterested**
- `great-defence.u.01` [shared; minimal] Good find.
- `great-defence.u.02` [shared; minimal] Nice one.
- `great-defence.u.03` [shared; minimal] That was important.
- `great-defence.u.04` [shared; minimal] Well spotted.
- `great-defence.u.05` [shared; minimal; fields: move] {move}. Good.

**Enthusiastic**
- `great-defence.e.01` [shared; explanation; fields: move, oldThreat, playedMethod] Lovely defence! {move} stops {oldThreat} by {playedMethod}.
- `great-defence.e.02` [your; explanation; fields: move, oldThreat, playedReason] You spotted the danger. {move} takes care of {oldThreat}: {playedReason}.
- `great-defence.e.03` [opponent; explanation; fields: move, oldThreat, playedReason] They found a way to stop {oldThreat} with {move}. {playedReason}.

**Analytical**
- `great-defence.a.01` [shared; analysis; fields: move, oldThreat, playedLine, playedMethod] {move} neutralises {oldThreat} by {playedMethod}; {playedLine} demonstrates the defence.

**Uninterested but Interested**
- `great-defence.42.ubi.010` [shared; banter] A serious problem on the board and a good answer to it. That is extremely pleasing.
- `great-defence.42.ubi.011` [shared; banter] The defence has dealt with the issue instead of introducing a new one. Excellent.
- `great-defence.42.ubi.012` [shared; banter] A genuinely important defensive decision. I am relieved on behalf of the side that needed it.

### `great-exploit` · Punishing an error

**Eligibility:** Displayed Great; preceding opponent move created an opportunity and selected move exploits it. Verified history and line.
**Modular:** No

**Uninterested**
- `great-exploit.u.01` [shared; minimal] Good find.
- `great-exploit.u.02` [shared; minimal] Nice one.
- `great-exploit.u.03` [shared; minimal] That was important.
- `great-exploit.u.04` [shared; minimal] Well spotted.
- `great-exploit.u.05` [shared; minimal; fields: move] {move}. Good.

**Enthusiastic**
- `great-exploit.e.01` [shared; explanation; fields: move, playedReason, previousMove, target] After {previousMove}, {target} was vulnerable. {move} makes the most of it: {playedReason}.
- `great-exploit.e.02` [your; explanation; fields: playedReason] You spotted the chance! {playedReason}.
- `great-exploit.e.03` [opponent; explanation; fields: move, playedReason, previousMove] They took advantage of {previousMove} with {move}. {playedReason}.

**Analytical**
- `great-exploit.a.01` [shared; analysis; fields: move, opportunity, playedMethod, previousMove] {previousMove} created the opportunity {opportunity}; {move} exploits it by {playedMethod}.

**Uninterested but Interested**
- `great-exploit.42.ubi.010` [shared; banter] The opportunity was there and somebody has actually done something useful with it. I am delighted.
- `great-exploit.42.ubi.011` [shared; banter] That error has received a suitably effective response. This is the kind of drama I came for.
- `great-exploit.42.ubi.012` [shared; banter] A good opportunity, properly taken. We can stop worrying about that particular piece of business.

### `great-mate-sequence` · Mating sequence

**Eligibility:** Verify the shortest attack and that the move preserves it.
**Modular:** No

**Uninterested**
- `great-mate-sequence.u.01` [shared; minimal] Still mate.
- `great-mate-sequence.u.02` [shared; minimal] Getting there.
- `great-mate-sequence.u.03` [shared; minimal] On we go.
- `great-mate-sequence.u.04` [shared; minimal] One step closer.
- `great-mate-sequence.u.05` [shared; minimal] Not long now.

**Enthusiastic**
- `great-mate-sequence.e.01` [shared; explanation; fields: move, nextMateIdea] {move} is the accurate continuation. {nextMateIdea}; the forced mate stays on schedule.

**Analytical**
- `great-mate-sequence.a.01` [shared; analysis; fields: move, nextMateIdea] {move} preserves the shortest verified mating sequence; {nextMateIdea}.

### `miss-perpetual` · Perpetual checks

**Eligibility:** Verify the checking route and an independently supported draw outcome.
**Modular:** No

**Uninterested**
- `miss-perpetual.u.01` [shared; minimal] Missed it.
- `miss-perpetual.u.02` [shared; minimal] There was a chance.
- `miss-perpetual.u.03` [shared; minimal; fields: best] Should’ve played {best}.
- `miss-perpetual.u.04` [shared; minimal] Opportunity gone.
- `miss-perpetual.u.05` [shared; minimal] Ah well.

**Enthusiastic**
- `miss-perpetual.e.01` [shared; explanation; fields: best, cycleLine, move] The draw was available with {best}. The checking cycle {cycleLine} is what {move} misses.

**Analytical**
- `miss-perpetual.a.01` [shared; analysis; fields: best, cycleLine, move] {best} establishes a drawing perpetual through {cycleLine}; {move} fails to retain that resource.

### `miss-tactical` · Winning tactic

**Eligibility:** The alternative must show a material gain on a comparable line.
**Modular:** No

**Uninterested**
- `miss-tactical.u.01` [shared; minimal] Missed it.
- `miss-tactical.u.02` [shared; minimal] There was a chance.
- `miss-tactical.u.03` [shared; minimal; fields: best] Should’ve played {best}.
- `miss-tactical.u.04` [shared; minimal] Opportunity gone.
- `miss-tactical.u.05` [shared; minimal] Ah well.

**Enthusiastic**
- `miss-tactical.e.01` [shared; explanation; fields: best, bestLine, move] There was material to win with {best}: {bestLine}. {move} doesn't get the same result.

**Analytical**
- `miss-tactical.a.01` [shared; analysis; fields: best, bestLine, bestNetGain, move] The alternative {best} yields {bestNetGain} in {bestLine}; {move} misses this tactical gain.

**Uninterested but Interested**
- `miss-tactical.ubi.01` [your; deadpan] You had a chance there! I was all ready to celebrate, and now I have to put the confetti away.
- `miss-tactical.ubi.02` [your; deadpan] Well, there goes that opportunity. It was nice knowing it.
- `miss-tactical.ubi.03` [your; deadpan] I was rather hoping we'd take advantage of that. Apparently not.
- `miss-tactical.ubi.04` [opponent; deadpan] They missed it! Excellent. I will not be sending them a reminder.
- `miss-tactical.ubi.05` [opponent; deadpan] Your opponent had something there and left it sitting on the shelf. Fine by me.

### `miss-drawing` · Draw resource

**Eligibility:** Verify a meaningful outcome drop and the defensive alternative.
**Modular:** No

**Uninterested**
- `miss-drawing.u.01` [shared; minimal] Missed it.
- `miss-drawing.u.02` [shared; minimal] There was a chance.
- `miss-drawing.u.03` [shared; minimal; fields: best] Should’ve played {best}.
- `miss-drawing.u.04` [shared; minimal] Opportunity gone.
- `miss-drawing.u.05` [shared; minimal] Ah well.

**Enthusiastic**
- `miss-drawing.e.01` [shared; explanation; fields: best, bestReason, move, reply] {best} was the way to hold: {bestReason}. After {move}, {reply} can give the other side a winning edge.

**Analytical**
- `miss-drawing.a.01` [shared; analysis; fields: best, bestMethod, move, reply] {best} preserves a draw by {bestMethod}; {move} allows {reply} and a losing evaluation.

### `miss-endgame` · Endgame transition

**Eligibility:** Compare the actual ending with the ending after the alternative.
**Modular:** No

**Uninterested**
- `miss-endgame.u.01` [shared; minimal] Missed it.
- `miss-endgame.u.02` [shared; minimal] There was a chance.
- `miss-endgame.u.03` [shared; minimal; fields: best] Should’ve played {best}.
- `miss-endgame.u.04` [shared; minimal] Opportunity gone.
- `miss-endgame.u.05` [shared; minimal] Ah well.

**Enthusiastic**
- `miss-endgame.e.01` [shared; explanation; fields: best, bestEndingType, bestReason, endingType, move] {best} would lead to {bestEndingType}, where {bestReason}. {move} instead leads to {endingType}.

**Analytical**
- `miss-endgame.a.01` [shared; analysis; fields: best, bestEndingType, endingContrast, endingType, move] The comparison is {endingType} after {move} versus {bestEndingType} after {best}; {endingContrast}.

**Uninterested but Interested**
- `miss-endgame.ubi.01` [your; deadpan] You had a chance there! I was all ready to celebrate, and now I have to put the confetti away.
- `miss-endgame.ubi.02` [your; deadpan] Well, there goes that opportunity. It was nice knowing it.
- `miss-endgame.ubi.03` [your; deadpan] I was rather hoping we'd take advantage of that. Apparently not.
- `miss-endgame.ubi.04` [opponent; deadpan] They missed it! Excellent. I will not be sending them a reminder.
- `miss-endgame.ubi.05` [opponent; deadpan] Your opponent had something there and left it sitting on the shelf. Fine by me.

### `blunder-royal-fork` · Royal fork

**Eligibility:** The opponent must be able to fork king and queen legally.
**Modular:** No

**Uninterested**
- `blunder-royal-fork.u.01` [shared; minimal] Ouch.
- `blunder-royal-fork.u.02` [shared; minimal] Oh dear.
- `blunder-royal-fork.u.03` [shared; minimal] That’s costly.
- `blunder-royal-fork.u.04` [shared; minimal] Not good.
- `blunder-royal-fork.u.05` [shared; minimal] That was a big one.

**Enthusiastic**
- `blunder-royal-fork.e.01` [shared; explanation; fields: move, queenSquare, reply] {move} puts a friendly piece into fork territory. {reply} checks the king and attacks the queen on {queenSquare}.

**Analytical**
- `blunder-royal-fork.a.01` [shared; analysis; fields: move, queenSquare, reply] After {move}, {reply} creates a legal royal fork against the king and queen on {queenSquare}.

### `blunder-overload` · Overloaded defender

**Eligibility:** Verify both defensive jobs and the failing reply.
**Modular:** No

**Uninterested**
- `blunder-overload.u.01` [shared; minimal] Ouch.
- `blunder-overload.u.02` [shared; minimal] Oh dear.
- `blunder-overload.u.03` [shared; minimal] That’s costly.
- `blunder-overload.u.04` [shared; minimal] Not good.
- `blunder-overload.u.05` [shared; minimal] That was a big one.

**Enthusiastic**
- `blunder-overload.e.01` [shared; explanation; fields: defender, move, reply, targetA, targetB] {move} leaves {defender} guarding both {targetA} and {targetB}. {reply} exploits the fact it can't do both jobs.

**Analytical**
- `blunder-overload.a.01` [shared; analysis; fields: defender, move, playedLine, reply] After {move}, {reply} overloads {defender}; {playedLine} demonstrates which target is lost.

### `blunder-king-shield` · King safety

**Eligibility:** Link the weakened pawn shield to a concrete attack.
**Modular:** No

**Uninterested**
- `blunder-king-shield.u.01` [shared; minimal] Ouch.
- `blunder-king-shield.u.02` [shared; minimal] Oh dear.
- `blunder-king-shield.u.03` [shared; minimal] That’s costly.
- `blunder-king-shield.u.04` [shared; minimal] Not good.
- `blunder-king-shield.u.05` [shared; minimal] That was a big one.

**Enthusiastic**
- `blunder-king-shield.e.01` [shared; explanation; fields: kingSquare, move, ray, reply] {move} opens {ray} toward the king on {kingSquare}. {reply} is the answer.

**Analytical**
- `blunder-king-shield.a.01` [shared; analysis; fields: move, ray, reply, replyOutcome] The shield change after {move} exposes {ray}; {reply} exploits it, with this consequence: {replyOutcome}.

### `mistake-pawn-structure` · Pawn structure

**Eligibility:** Verify the new structural weakness has a relevant consequence.
**Modular:** No

**Uninterested**
- `mistake-pawn-structure.u.01` [shared; minimal] Not great.
- `mistake-pawn-structure.u.02` [shared; minimal] That costs something.
- `mistake-pawn-structure.u.03` [shared; minimal] Hmm.
- `mistake-pawn-structure.u.04` [shared; minimal] A mistake.
- `mistake-pawn-structure.u.05` [shared; minimal; fields: best] {best} was better.

**Enthusiastic**
- `mistake-pawn-structure.e.01` [shared; explanation; fields: best, move, structureChange, structureEffect] {move} creates {structureChange}. That matters because {structureEffect}; {best} avoids the problem.

**Analytical**
- `mistake-pawn-structure.a.01` [shared; analysis; fields: best, move, structureChange, structureEffect] {move} introduces {structureChange}, with this consequence: {structureEffect}; {best} retains a stronger structure.

### `mistake-positional-edge` · Positional advantage

**Eligibility:** Show the relevant positional advantage and how the move relinquishes it.
**Modular:** No

**Uninterested**
- `mistake-positional-edge.u.01` [shared; minimal] Not great.
- `mistake-positional-edge.u.02` [shared; minimal] That costs something.
- `mistake-positional-edge.u.03` [shared; minimal] Hmm.
- `mistake-positional-edge.u.04` [shared; minimal] A mistake.
- `mistake-positional-edge.u.05` [shared; minimal; fields: best] {best} was better.

**Enthusiastic**
- `mistake-positional-edge.e.01` [shared; explanation; fields: best, bestMethod, move, priorAdvantage] {move} gives up {priorAdvantage}. {best} would have kept it by {bestMethod}.

**Analytical**
- `mistake-positional-edge.a.01` [shared; analysis; fields: best, bestMethod, move, priorAdvantage] The positional benefit {priorAdvantage} is lost after {move}; {best} preserves it by {bestMethod}.

### `inaccuracy-slow-development` · Development

**Eligibility:** Compare time to development and the practical consequence.
**Modular:** No

**Uninterested**
- `inaccuracy-slow-development.u.01` [shared; minimal] Slightly off.
- `inaccuracy-slow-development.u.02` [shared; minimal] Could be better.
- `inaccuracy-slow-development.u.03` [shared; minimal] Not quite.
- `inaccuracy-slow-development.u.04` [shared; minimal] A little inaccurate.
- `inaccuracy-slow-development.u.05` [shared; minimal; fields: best] Maybe {best} instead.

**Enthusiastic**
- `inaccuracy-slow-development.e.01` [shared; explanation; fields: best, bestDest, bestMovingPiece, bestReason, move, playedGoal] {move} spends a turn on {playedGoal}, but {best} develops the {bestMovingPiece} to {bestDest} and {bestReason}.

**Analytical**
- `inaccuracy-slow-development.a.01` [shared; analysis; fields: best, bestMovingPiece, developmentCost, move] Compared with {best}, {move} delays development of the {bestMovingPiece}; {developmentCost}.

### `catastrophe-conversion` · Mating conversion

**Eligibility:** Confirm roughly equal prior evaluation and a mate in one to three actually converted on schedule.
**Modular:** No

**Uninterested**
- `catastrophe-conversion.u.01` [shared; minimal] Well. There goes the game.
- `catastrophe-conversion.u.02` [shared; minimal] Mate was allowed.
- `catastrophe-conversion.u.03` [shared; minimal] That was the turning point.
- `catastrophe-conversion.u.04` [shared; minimal] Rather costly.

**Enthusiastic**
- `catastrophe-conversion.e.01` [shared; explanation; fields: actualFinishLine, afterMateDistance, move, otherColor] {move} allowed a mate in {afterMateDistance}. {otherColor} found the sequence played in the game {actualFinishLine}, ending the game.

**Analytical**
- `catastrophe-conversion.a.01` [shared; analysis; fields: actualFinishLine, afterMateDistance, move] From approximately equal, {move} concedes a forced mate in {afterMateDistance}, converted in {actualFinishLine}.

**Uninterested but Interested**
- `catastrophe-conversion.ubi.01` [your; deadpan] Good grief. That was an extraordinary amount of trouble to create in a single turn.
- `catastrophe-conversion.ubi.02` [your; deadpan] I was watching a game of chess. Apparently the script has taken a turn for the worse.
- `catastrophe-conversion.ubi.03` [opponent; deadpan] That is an astonishing way for them to make the drama considerably more dramatic.
- `catastrophe-conversion.ubi.04` [shared; deadpan; fields: move] {move}. An entire plot twist in one turn. Absolutely remarkable, for all the wrong reasons.

### `best-quiet` · Quiet positional move

**Eligibility:** Verify why the quiet move improves the position.
**Modular:** No

**Uninterested**
- `best-quiet.u.01` [shared; minimal] Yep.
- `best-quiet.u.02` [shared; minimal] Fine.
- `best-quiet.u.03` [shared; minimal] That works.
- `best-quiet.u.04` [shared; minimal] Good. Next.
- `best-quiet.u.05` [shared; minimal; fields: move] {move}.
- `best-quiet.u.06` [shared; minimal] Nothing to add.
- `best-quiet.u.07` [shared; minimal] Pretty straightforward.
- `best-quiet.u.08` [shared; minimal] Carry on.

**Enthusiastic**
- `best-quiet.e.01` [shared; observation; fields: move, playedReason] {move}. {playedReason}.
- `best-quiet.e.02` [shared; observation; fields: move, playedReason] No check, no capture. Just {move}, and {playedReason}.
- `best-quiet.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: playedReason] No dramatic soundtrack for this one. {playedReason}.
- `best-quiet.e.04` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: playedBenefit] A surprisingly uneventful way to {playedBenefit}.
- `best-quiet.e.05` [shared; observation; fields: move, playedAction] {move} {playedAction}. A useful little move.
- `best-quiet.e.06` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move, playedReason] {move}. Not every good move needs to make a noise. {playedReason}.

**Analytical**
- `best-quiet.a.01` [shared; analysis; fields: move, playedGoal, playedMethod] The quiet move {move} achieves {playedGoal} by {playedMethod}.

**Uninterested but Interested**
- `best-quiet.ubi.01` [shared; deadpan; fields: move] {move}. A very pleasant move for those of us who enjoy watching pieces change addresses.
- `best-quiet.ubi.02` [shared; deadpan] Not exactly the stuff of a movie trailer, but I am still here.
- `best-quiet.ubi.03` [shared; deadpan; fields: dest, from, movingPiece] The {movingPiece} has gone from {from} to {dest}. I trust the journey was pleasant.
- `best-quiet.ubi.04` [shared; deadpan] I'm not going to pretend that every turn is a major cultural event. On we go.
- `best-quiet.ubi.05` [shared; deadpan] Well, something moved. I was beginning to wonder whether we'd paused the recording.
- `best-quiet.ubi.06` [shared; deadpan] A modest little chapter in the continuing saga of these thirty-two starting pieces.

### `excellent-near-tie` · Near-equivalent moves

**Eligibility:** Require comparable scores and stable alternatives. Require distinct played and preferred moves.
**Modular:** No

**Uninterested**
- `excellent-near-tie.u.01` [shared; minimal] Not bad.
- `excellent-near-tie.u.02` [shared; minimal] Pretty good.
- `excellent-near-tie.u.03` [shared; minimal] Close enough.
- `excellent-near-tie.u.04` [shared; minimal] That’ll do nicely.
- `excellent-near-tie.u.05` [shared; minimal; fields: move] {move}. Fine.

**Enthusiastic**
- `excellent-near-tie.e.01` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestGoal, move, playedGoal] {move} gets {playedGoal}; {best} would get {bestGoal}. Either plan makes sense.
- `excellent-near-tie.e.02` [shared; observation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.; fields: best, bestBenefit, playedReason] {playedReason}. {best} would {bestBenefit}, which is the small difference.
- `excellent-near-tie.e.03` [shared; observation; fields: boardAction, move] {move} {boardAction}. No big correction needed.

**Analytical**
- `excellent-near-tie.a.99` [shared; analysis; fields: boardAction, move] {move} {boardAction}.

### `forced-evasion` · Check evasion

**Eligibility:** The mover is in check and exactly one legal response exists.
**Modular:** No

**Uninterested**
- `forced-evasion.u.01` [shared; minimal] Had to.
- `forced-evasion.u.02` [shared; minimal] Only legal move.
- `forced-evasion.u.03` [shared; minimal] One option.
- `forced-evasion.u.04` [shared; minimal; fields: move] {move}. Compulsory.
- `forced-evasion.u.05` [shared; minimal] Not much choice.

**Enthusiastic**
- `forced-evasion.e.01` [shared; explanation; fields: checker, move] {move} is the only legal answer to the check by {checker}.
- `forced-evasion.e.02` [shared; deadpan; fields: move] One option. {move}. That was a brief decision.
- `forced-evasion.e.03` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. Nothing else gets out of check legally.

**Analytical**
- `forced-evasion.a.01` [shared; analysis; fields: checker, move] {move} is the sole legal response to the check from {checker}.

**Uninterested but Interested**
- `forced-evasion.ubi.01` [shared; deadpan] One legal move. A thrilling contest between an option and absolutely nothing.
- `forced-evasion.ubi.02` [shared; deadpan; fields: move] {move}. I'm delighted by the sheer breadth of available choices.
- `forced-evasion.ubi.03` [shared; deadpan] Well, that was a short meeting. There was one legal answer.
- `forced-evasion.ubi.04` [shared; deadpan] A compulsory move. I think even I could have narrowed the choices down.

### `book-transposition` · Opening transposition

**Eligibility:** Match the position and move in the opening book despite different move order.
**Modular:** No

**Uninterested**
- `book-transposition.u.01` [shared; minimal] Still book.
- `book-transposition.u.02` [shared; minimal] Standard stuff.
- `book-transposition.u.03` [shared; minimal] Theory.
- `book-transposition.u.04` [shared; minimal] Familiar territory.
- `book-transposition.u.05` [shared; minimal] Nothing new yet.

**Enthusiastic**
- `book-transposition.e.01` [shared; explanation; fields: move, opening] Different move order, same position. {move} reaches the recognised {opening} position.

**Analytical**
- `book-transposition.a.01` [shared; analysis; fields: move, opening] {move} transposes into the known {opening} position despite the earlier move order.

### `checkmate-pattern` · Mating pattern

**Eligibility:** Actual board checkmate and exact named mating geometry; pattern description is independently verified.
**Modular:** No

**Uninterested**
- `checkmate-pattern.u.01` [shared; minimal] Checkmate.
- `checkmate-pattern.u.02` [shared; minimal] Game over.
- `checkmate-pattern.u.03` [shared; minimal] That’s that.
- `checkmate-pattern.u.04` [shared; minimal; fields: move] {move}. Mate.
- `checkmate-pattern.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `checkmate-pattern.e.01` [shared; explanation; fields: mateGeometry, matePattern, move] {move} is {matePattern}. {mateGeometry}. Worth recognising that arrangement next time.

**Analytical**
- `checkmate-pattern.a.01` [shared; analysis; fields: mateGeometry, matePattern, move] {move} delivers {matePattern}: {mateGeometry}.

### `alternate-motifs` · Competing ideas

**Eligibility:** Identify each motif on its own branch without mixing positions.
**Modular:** No

**Uninterested**
- `alternate-motifs.u.01` [shared; minimal] Two ideas.
- `alternate-motifs.u.02` [shared; minimal] Different plans.
- `alternate-motifs.u.03` [shared; minimal; fields: best, move] {move} or {best}.
- `alternate-motifs.u.04` [shared; minimal] Different tactics.

**Enthusiastic**
- `alternate-motifs.e.01` [shared; explanation; fields: best, bestBenefit, move, playedBenefit] Two different ideas: {move} would {playedBenefit}, while {best} would {bestBenefit}. Compare their consequences, not just the motifs.

**Analytical**
- `alternate-motifs.a.01` [shared; analysis; fields: bestLine, bestMotif, playedLine, playedMotif] The played branch uses {playedMotif} ({playedLine}); the preferred branch uses {bestMotif} ({bestLine}).

### `royal-fork` · Royal fork

**Eligibility:** A single attacking piece legally threatens the king and queen.
**Modular:** No

**Uninterested**
- `royal-fork.u.01` [shared; minimal] Royal fork.
- `royal-fork.u.02` [shared; minimal] King and queen.
- `royal-fork.u.03` [shared; minimal] That’s awkward for the queen.

**Enthusiastic**
- `royal-fork.e.01` [shared; explanation; fields: move, queenSquare] {move} checks the king and attacks the queen on {queenSquare}. Royal fork!
- `royal-fork.e.02` [shared; deadpan; fields: move, queenSquare] The king gets priority, which is rather inconvenient for the queen on {queenSquare}. {move} forks both.
- `royal-fork.e.03` [your; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] Nice find! {move} forks the king and queen.
- `royal-fork.e.04` [opponent; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence., Both targets belong to viewer; verify target ownership.; fields: move] Their {move} forks your king and queen. Look for a way to answer both threats.

**Analytical**
- `royal-fork.a.01` [shared; analysis; fields: move, queenSquare] {move} creates a legal royal fork against the king and queen on {queenSquare}.

**Uninterested but Interested**
- `royal-fork.ubi.01` [shared; deadpan] A fork! One piece, multiple problems. Finally, some entertainment.
- `royal-fork.ubi.02` [shared; deadpan; fields: move] {move}. Somebody has acquired more than one problem to deal with.
- `royal-fork.ubi.03` [shared; deadpan] A fork on the board. I do appreciate a bit of multitasking.
- `royal-fork.42.ubi.012` [shared; banter] A fork of king and queen. Two very important appointments and only one can take precedence.
- `royal-fork.42.ubi.013` [shared; banter] The king and queen are being attacked together. The king has priority, which is unfortunate for the queen.

### `pawn-fork` · Pawn fork

**Eligibility:** The same pawn attacks two relevant targets after the move.
**Modular:** No

**Uninterested**
- `pawn-fork.u.01` [shared; minimal] A fork.
- `pawn-fork.u.02` [shared; minimal] Two targets.
- `pawn-fork.u.03` [shared; minimal] Nice fork.
- `pawn-fork.u.04` [shared; minimal] That’s a fork.

**Enthusiastic**
- `pawn-fork.e.01` [shared; deadpan; fields: move, targetA, targetB] {move} puts one pawn in charge of attacking both {targetA} and {targetB}. Quite an efficient little pawn.

**Analytical**
- `pawn-fork.a.01` [shared; analysis; fields: dest, move, targetA, targetB] The pawn on {dest} after {move} attacks both {targetA} and {targetB}.

**Uninterested but Interested**
- `pawn-fork.ubi.01` [shared; deadpan] A fork! One piece, multiple problems. Finally, some entertainment.
- `pawn-fork.ubi.02` [shared; deadpan; fields: move] {move}. Somebody has acquired more than one problem to deal with.
- `pawn-fork.ubi.03` [shared; deadpan] A fork on the board. I do appreciate a bit of multitasking.
- `pawn-fork.42.ubi.010` [shared; banter] A pawn has managed to attack two targets. A surprisingly ambitious contribution from a small member of the team.
- `pawn-fork.42.ubi.011` [shared; banter] Two problems supplied courtesy of a single pawn. Excellent work from the smallest department.

### `knight-fork` · Knight fork

**Eligibility:** The same knight attacks both named targets.
**Modular:** No

**Uninterested**
- `knight-fork.u.01` [shared; minimal] A fork.
- `knight-fork.u.02` [shared; minimal] Two targets.
- `knight-fork.u.03` [shared; minimal] Nice fork.
- `knight-fork.u.04` [shared; minimal] That’s a fork.

**Enthusiastic**
- `knight-fork.e.01` [shared; explanation; fields: dest, targetA, targetB] The knight on {dest} attacks {targetA} and {targetB}. Nice fork.
- `knight-fork.e.02` [shared; deadpan; fields: move, targetA, targetB] The knight has booked two appointments. {move} attacks {targetA} and {targetB}.
- `knight-fork.e.03` [your; explanation; fields: move, targetA, targetB] That’s a good fork! {move} puts both {targetA} and {targetB} under attack.
- `knight-fork.e.04` [opponent; explanation; fields: dest, targetA, targetB] Their knight forks {targetA} and {targetB} from {dest}.

**Analytical**
- `knight-fork.a.01` [shared; analysis; fields: dest, move, targetA, targetB] After {move}, the knight on {dest} attacks {targetA} and {targetB} simultaneously.

**Uninterested but Interested**
- `knight-fork.ubi.01` [shared; deadpan] A fork! One piece, multiple problems. Finally, some entertainment.
- `knight-fork.ubi.02` [shared; deadpan; fields: move] {move}. Somebody has acquired more than one problem to deal with.
- `knight-fork.ubi.03` [shared; deadpan] A fork on the board. I do appreciate a bit of multitasking.
- `knight-fork.42.ubi.013` [shared; banter] A knight has managed to bother two targets at once. Very efficient use of an unusual movement pattern.
- `knight-fork.42.ubi.014` [shared; banter] The knight has arrived with a particularly busy schedule. Several other pieces are not enjoying the visit.

### `relative-pin` · Relative pin

**Eligibility:** Moving the pinned piece is legal but exposes a more valuable target on the same ray.
**Modular:** No

**Uninterested**
- `relative-pin.u.01` [shared; minimal] A pin.
- `relative-pin.u.02` [shared; minimal] Pinned.
- `relative-pin.u.03` [shared; minimal] That piece is pinned.

**Enthusiastic**
- `relative-pin.e.01` [shared; explanation; fields: move, rearTarget, target] {move} pins {target} to {rearTarget}. Moving the front piece is legal, but exposes the more valuable one.

**Analytical**
- `relative-pin.a.01` [shared; analysis; fields: move, ray, rearTarget, target] The relative pin after {move} aligns {target} with {rearTarget} along {ray}.

**Uninterested but Interested**
- `relative-pin.ubi.01` [shared; deadpan] A pin. Well, that's an awkward arrangement for the piece involved.
- `relative-pin.ubi.02` [shared; deadpan] Somebody's mobility has become rather conditional. How inconvenient.
- `relative-pin.42.ubi.008` [shared; banter] The front piece can move, but the piece behind it would have an unpleasant afternoon.
- `relative-pin.42.ubi.009` [shared; banter] A piece has freedom of movement in theory. In practice, the consequences are rather inconvenient.

### `attraction` · Attraction

**Eligibility:** Verify a reply that moves the target onto the critical square.
**Modular:** No

**Uninterested**
- `attraction.u.01` [shared; minimal] A piece drawn in.
- `attraction.u.02` [shared; minimal] A decoy.

**Enthusiastic**
- `attraction.e.01` [shared; explanation; fields: followup, move, reply, target, targetSquare] {move} invites {reply}, bringing {target} to {targetSquare}; then {followup} becomes available.

**Analytical**
- `attraction.a.01` [shared; analysis; fields: followup, playedLine, target, targetSquare] The sequence {playedLine} attracts {target} onto {targetSquare}, enabling {followup}.

### `poisoned-material` · Poisoned material

**Eligibility:** A plausible legal capture is refuted with a verified continuation.
**Modular:** No

**Uninterested**
- `poisoned-material.u.01` [shared; minimal] Not free.
- `poisoned-material.u.02` [shared; minimal] There’s a catch.
- `poisoned-material.u.03` [shared; minimal] Wouldn’t take that.

**Enthusiastic**
- `poisoned-material.e.01` [shared; deadpan; fields: badAlternative, badOutcome, move, refutation] That material is not a free lunch. After {move}, taking with {badAlternative} allows {refutation}: {badOutcome}.

**Analytical**
- `poisoned-material.a.01` [shared; analysis; fields: badAlternative, badOutcome, move, refutation] After {move}, the capture {badAlternative} is refuted by {refutation}; {badOutcome}.

**Uninterested but Interested**
- `poisoned-material.42.ubi.006` [shared; banter] The apparent free material comes with an unpleasant tactical condition. Read the terms before taking it.
- `poisoned-material.42.ubi.007` [shared; banter] That capture is very tempting and considerably less profitable than it appears. A rather bad deal.

### `exchange-sacrifice` · Exchange sacrifice

**Eligibility:** Verify a rook-for-minor imbalance and meaningful compensation.
**Modular:** No

**Uninterested**
- `exchange-sacrifice.u.01` [shared; minimal] A sacrifice.
- `exchange-sacrifice.u.02` [shared; minimal] Material on offer.
- `exchange-sacrifice.u.03` [shared; minimal] Interesting offer.

**Enthusiastic**
- `exchange-sacrifice.e.01` [shared; explanation; fields: accept, move, sacOutcome] {move} offers a rook for a minor piece. After {accept}, {sacOutcome}. That's the justification for the exchange sacrifice.

**Analytical**
- `exchange-sacrifice.a.01` [shared; analysis; fields: accept, move, sacOutcome] The rook-for-minor offer {move} has verified compensation: {sacOutcome} after {accept}.

**Uninterested but Interested**
- `exchange-sacrifice.ubi.01` [shared; deadpan] A sacrifice! I do love a bit of drama when it actually has a point.
- `exchange-sacrifice.ubi.02` [shared; deadpan] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `exchange-sacrifice.ubi.03` [shared; deadpan; fields: move] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.
- `exchange-sacrifice.42.ubi.009` [shared; banter] An exchange sacrifice. I am impressed that there is a reason for what looks like a rather unfavourable transaction.
- `exchange-sacrifice.42.ubi.010` [shared; banter] A rook is being offered for lesser material with sufficient compensation. Not quite the ordinary shopping list.

### `temporary-sacrifice` · Temporary sacrifice

**Eligibility:** Verify later recovery along a credible response line.
**Modular:** No

**Uninterested**
- `temporary-sacrifice.u.01` [shared; minimal] A sacrifice.
- `temporary-sacrifice.u.02` [shared; minimal] Material on offer.
- `temporary-sacrifice.u.03` [shared; minimal] Interesting offer.

**Enthusiastic**
- `temporary-sacrifice.e.01` [shared; explanation; fields: move, playedLine, recoveredMaterial, sacPiece] {move} gives up the {sacPiece} for now. The line {playedLine} recovers {recoveredMaterial}.

**Analytical**
- `temporary-sacrifice.a.01` [shared; analysis; fields: move, playedLine] The temporary material offer {move} is recovered in the checked continuation {playedLine}.

**Uninterested but Interested**
- `temporary-sacrifice.ubi.01` [shared; deadpan] A sacrifice! I do love a bit of drama when it actually has a point.
- `temporary-sacrifice.ubi.02` [shared; deadpan] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `temporary-sacrifice.ubi.03` [shared; deadpan; fields: move] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.
- `temporary-sacrifice.42.ubi.009` [shared; banter] Material goes out temporarily and the idea accounts for it. I appreciate a transaction with a return policy.
- `temporary-sacrifice.42.ubi.010` [shared; banter] A temporary offer of material. Apparently we are not actually giving the whole thing away.

### `queen-sacrifice` · Queen sacrifice

**Eligibility:** Verify legal queen capture and adequate compensation, without assuming acceptance is forced.
**Modular:** No

**Uninterested**
- `queen-sacrifice.u.01` [shared; minimal] A sacrifice.
- `queen-sacrifice.u.02` [shared; minimal] Material on offer.
- `queen-sacrifice.u.03` [shared; minimal] Interesting offer.

**Enthusiastic**
- `queen-sacrifice.e.01` [shared; explanation; fields: accept, move, sacOutcome] {move} leaves the queen available to {accept}. The catch is {sacOutcome}.

**Analytical**
- `queen-sacrifice.a.01` [shared; analysis; fields: accept, move, sacOutcome] The queen sacrifice {move} is justified against acceptance {accept} by the following consequence: {sacOutcome}.

**Uninterested but Interested**
- `queen-sacrifice.ubi.01` [shared; deadpan] A sacrifice! I do love a bit of drama when it actually has a point.
- `queen-sacrifice.ubi.02` [shared; deadpan] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `queen-sacrifice.ubi.03` [shared; deadpan; fields: move] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.
- `queen-sacrifice.42.ubi.009` [shared; banter] A queen sacrifice! That is quite an object to offer, even with a good reason.
- `queen-sacrifice.42.ubi.010` [shared; banter] The queen is on offer and there is a real idea behind it. I am very interested in how this plays out.

### `counterattack` · Counterattack

**Eligibility:** An opponent already threatens something and the played move answers with a concrete new threat.
**Modular:** No

**Uninterested**
- `counterattack.u.01` [shared; minimal] Counterattack.
- `counterattack.u.02` [shared; minimal] Threat in return.

**Enthusiastic**
- `counterattack.e.01` [shared; explanation; fields: move, oldThreat, playedReason, target] Instead of answering {oldThreat} directly, {move} attacks {target}. {playedReason}.

**Analytical**
- `counterattack.a.01` [shared; analysis; fields: move, oldThreat, playedReason, target] {move} responds to {oldThreat} with a counterattack on {target}; {playedReason}.

### `tactical-retreat` · Tactical retreat

**Eligibility:** Verify the retreat creates or preserves a concrete follow-up.
**Modular:** No

**Uninterested**
- `tactical-retreat.u.01` [shared; minimal] Back it goes.
- `tactical-retreat.u.02` [shared; minimal] Retreat.
- `tactical-retreat.u.03` [shared; minimal] Moves away.

**Enthusiastic**
- `tactical-retreat.e.01` [shared; explanation; fields: dest, move, playedReason] {move} retreats to {dest}, but the idea isn't passive: {playedReason}.

**Analytical**
- `tactical-retreat.a.01` [shared; analysis; fields: dest, followup, move, playedLine] The retreat {move} to {dest} retains the tactical resource {followup}, as shown by {playedLine}.

### `pawn-shield` · Pawn shield

**Eligibility:** Verify a file or diagonal opened toward the king with a specific follow-up.
**Modular:** No

**Uninterested**
- `pawn-shield.u.01` [shared; minimal] King exposed.
- `pawn-shield.u.02` [shared; minimal] Opens a line.

**Enthusiastic**
- `pawn-shield.e.01` [shared; explanation; fields: move, playedLine, ray] {move} opens {ray} toward the king. Look at {playedLine}.

**Analytical**
- `pawn-shield.a.01` [shared; analysis; fields: move, playedLine, ray] The pawn-shield change after {move} opens {ray}; {playedLine} demonstrates its consequence.

### `open-diagonal` · Open diagonal

**Eligibility:** A specific cleared diagonal links a long-range piece to the target.
**Modular:** No

**Uninterested**
- `open-diagonal.u.01` [shared; minimal] Diagonals open.
- `open-diagonal.u.02` [shared; minimal] Opens the diagonal.

**Enthusiastic**
- `open-diagonal.e.01` [shared; explanation; fields: move, ray, sliderPiece, target] {move} opens {ray} for {sliderPiece}, which now attacks {target}.

**Analytical**
- `open-diagonal.a.01` [shared; analysis; fields: move, ray, sliderPiece, target] {move} clears the diagonal {ray}, connecting {sliderPiece} to {target}.

### `repetition-resource` · Repetition

**Eligibility:** Reconstruct matching board states including turn, castling rights and effective en passant rights.
**Modular:** No

**Uninterested**
- `repetition-resource.u.01` [shared; minimal] Repeating the position.
- `repetition-resource.u.02` [shared; minimal] Back there again.
- `repetition-resource.u.03` [shared; minimal] Same position.

**Enthusiastic**
- `repetition-resource.e.01` [shared; explanation; fields: repeatMove] Back to the same position as after {repeatMove}.
- `repetition-resource.e.02` [shared; explanation; fields: move, repeatMove] {move} repeats the position from {repeatMove}.

**Analytical**
- `repetition-resource.a.01` [shared; analysis; fields: move, repeatMove] The line after {move} reproduces the legal state at {repeatMove}, enabling the verified repetition resource.

### `promotion-tactic` · Promotion tactic

**Eligibility:** Verify the promotion and its tactical effect on the following reply.
**Modular:** No

**Uninterested**
- `promotion-tactic.u.01` [shared; minimal] Promotes.
- `promotion-tactic.u.02` [shared; minimal; fields: promotionPiece] New {promotionPiece}.
- `promotion-tactic.u.03` [shared; minimal] Pawn’s made it.

**Enthusiastic**
- `promotion-tactic.e.01` [shared; explanation; fields: move, playedReason, promotionPiece] {move} promotes to a {promotionPiece}, and that's not the end of it: {playedReason}.

**Analytical**
- `promotion-tactic.a.01` [shared; analysis; fields: move, playedGoal, playedLine] The promotion {move} creates {playedGoal}, as demonstrated by {playedLine}.

### `defensive-sacrifice` · Defensive sacrifice

**Eligibility:** Verify material is offered and the threat is neutralised against the best reply.
**Modular:** No

**Uninterested**
- `defensive-sacrifice.u.01` [shared; minimal] A sacrifice.
- `defensive-sacrifice.u.02` [shared; minimal] Material on offer.
- `defensive-sacrifice.u.03` [shared; minimal] Interesting offer.

**Enthusiastic**
- `defensive-sacrifice.e.01` [shared; explanation; fields: accept, move, oldThreat, sacOutcome, sacPiece] {move} offers the {sacPiece} to stop {oldThreat}. After {accept}, {sacOutcome}.

**Analytical**
- `defensive-sacrifice.a.01` [shared; analysis; fields: accept, move, oldThreat, sacOutcome] The material offer {move} neutralises {oldThreat}; after {accept}, {sacOutcome}.

**Uninterested but Interested**
- `defensive-sacrifice.ubi.01` [shared; deadpan] A sacrifice! I do love a bit of drama when it actually has a point.
- `defensive-sacrifice.ubi.02` [shared; deadpan] There's a material offer on the board. This is becoming considerably more interesting than the opening.
- `defensive-sacrifice.ubi.03` [shared; deadpan; fields: move] {move}. I shall enjoy the spectacle without pretending I'm writing the tactics textbook.
- `defensive-sacrifice.42.ubi.009` [shared; banter] Material is being offered to deal with a serious threat. Sometimes the less expensive problem is worth accepting.
- `defensive-sacrifice.42.ubi.010` [shared; banter] A defensive sacrifice with a purpose. That is an interesting way to keep the position together.

### `counter-sacrifice` · Counter-sacrifice

**Eligibility:** Verify both offers and the reply reversing the pressure.
**Modular:** No

**Uninterested**
- `counter-sacrifice.u.01` [shared; minimal] A sacrifice.
- `counter-sacrifice.u.02` [shared; minimal] Material on offer.
- `counter-sacrifice.u.03` [shared; minimal] Interesting offer.

**Enthusiastic**
- `counter-sacrifice.e.01` [shared; explanation; fields: move, playedReason, previousMove, sacPiece] An offer answered with another offer: {move} gives up the {sacPiece} in response to {previousMove}. {playedReason}.

**Analytical**
- `counter-sacrifice.a.01` [shared; analysis; fields: move, playedLine, previousMove, sacPiece] {move} counter-sacrifices the {sacPiece} after {previousMove}; {playedLine} verifies the reversal of pressure.

### `mate-one` · Mate in one

**Eligibility:** Prove a legal move immediately produces mate. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Modular:** No

**Uninterested**
- `mate-one.u.01` [shared; minimal] Checkmate.
- `mate-one.u.02` [shared; minimal] Game over.
- `mate-one.u.03` [shared; minimal] That’s that.
- `mate-one.u.04` [shared; minimal; fields: move] {move}. Mate.
- `mate-one.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `mate-one.e.01` [shared; explanation; fields: mateGeometry, move] {move} is mate in one, and there it is. {mateGeometry}.

**Analytical**
- `mate-one.a.01` [shared; analysis; fields: mateGeometry, move] {move} immediately checkmates: {mateGeometry}.

### `mate-two` · Mate in two

**Eligibility:** Verify an attack and mate on the next attacking turn against every legal defence. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Modular:** No

**Uninterested**
- `mate-two.u.01` [shared; minimal] Forced mate.
- `mate-two.u.02` [shared; minimal] There’s a mate.
- `mate-two.u.03` [shared; minimal; fields: rootMateDistance] Mate in {rootMateDistance}.

**Enthusiastic**
- `mate-two.e.01` [shared; explanation; fields: move, playedLine] {move} is the first step of a forced mate in two. {playedLine} shows one of the finishes.

**Analytical**
- `mate-two.a.01` [shared; analysis; fields: move, playedLine] From the pre-move position, {move} forces mate within two attacking turns; {playedLine} is a sample branch.

### `mate-three` · Mate in three

**Eligibility:** Verify a forced route with a three-turn maximum against the best defence. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Modular:** No

**Uninterested**
- `mate-three.u.01` [shared; minimal] Forced mate.
- `mate-three.u.02` [shared; minimal] There’s a mate.
- `mate-three.u.03` [shared; minimal; fields: rootMateDistance] Mate in {rootMateDistance}.

**Enthusiastic**
- `mate-three.e.01` [shared; explanation; fields: matingPieceA, move, playedLine] {move} starts a forced mate in three. Look at the role of {matingPieceA} in {playedLine}.

**Analytical**
- `mate-three.a.01` [shared; analysis; fields: move] From the root, {move} forces mate within three attacking turns against all legal defences.

### `mate-long` · Forced mate

**Eligibility:** Reliable multi-ply mate proof or coherent mate score with appropriate uncertainty. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Modular:** No

**Uninterested**
- `mate-long.u.01` [shared; minimal] Forced mate.
- `mate-long.u.02` [shared; minimal] There’s a mate.
- `mate-long.u.03` [shared; minimal; fields: rootMateDistance] Mate in {rootMateDistance}.

**Enthusiastic**
- `mate-long.e.01` [shared; explanation; fields: move, playedLine, rootMateDistance] {move} begins the mating route. {playedLine} illustrates the idea; there is mate in {rootMateDistance}.

**Analytical**
- `mate-long.a.01` [shared; analysis; fields: move, playedLine, rootMateDistance] The search establishes mate in {rootMateDistance} from the root with {move}; sample continuation {playedLine}.

### `mate-prevented` · Mate prevented

**Eligibility:** Verify the previous mate threat and show how the played move defeats it.
**Modular:** No

**Uninterested**
- `mate-prevented.u.01` [shared; minimal] Stops the threat.
- `mate-prevented.u.02` [shared; minimal] That’ll defend it.
- `mate-prevented.u.03` [shared; minimal] Danger dealt with.

**Enthusiastic**
- `mate-prevented.e.01` [shared; explanation; fields: move, oldThreat, playedReason] {move} takes the mating threat {oldThreat} off the board. {playedReason}.

**Analytical**
- `mate-prevented.a.01` [shared; analysis; fields: move, oldThreat, playedMethod] {move} neutralises the previously verified mating threat {oldThreat} by {playedMethod}.

### `mate-delayed` · Mate delay

**Eligibility:** Selected attacker move keeps a reliable forced mate but lengthens the shortest route versus the best alternative, after accounting for consumed ply. Not a defender move.
**Modular:** No

**Uninterested**
- `mate-delayed.u.01` [shared; minimal] Still mate. Slower, though.
- `mate-delayed.u.02` [shared; minimal] Taking the scenic route.
- `mate-delayed.u.03` [shared; minimal] Mate’s still there.

**Enthusiastic**
- `mate-delayed.e.01` [shared; explanation; fields: best] Mate is still there, but {best} was quicker.
- `mate-delayed.e.02` [shared; deadpan; fields: best, move] {move}. The scenic route to checkmate. {best} would be faster.
- `mate-delayed.e.03` [shared; explanation; fields: best, move] {move} keeps the mate alive. {best} would have finished it sooner.

**Analytical**
- `mate-delayed.a.01` [shared; analysis; fields: best, playedRootMateDistance, rootMateDistance] The played route mates in {playedRootMateDistance} from the root; {best} mates in {rootMateDistance}.

**Uninterested but Interested**
- `mate-delayed.ubi.01` [shared; deadpan] The mate is still there, just taking the scenic route. I suppose we have time.
- `mate-delayed.ubi.02` [shared; deadpan] We can still finish this, but apparently the credits have been postponed.
- `mate-delayed.42.ubi.010` [shared; banter] The mate is still there, but we have added extra stops to the journey. I was ready for a shorter appointment.
- `mate-delayed.42.ubi.011` [shared; banter] We are still heading towards checkmate. Apparently the scenic route was irresistible.
- `mate-delayed.42.ubi.012` [shared; banter] A forced mate remains, but the finish has been postponed. I hope nobody has evening plans.

### `mate-escaped` · Mate escaped

**Eligibility:** Selected attacker move loses the previously verified forced mate; king has an escape in the checked branch. No claim of equality unless separately verified.
**Modular:** No

**Uninterested**
- `mate-escaped.u.01` [shared; minimal] Missed the mate.
- `mate-escaped.u.02` [shared; minimal] Mate slipped away.
- `mate-escaped.u.03` [shared; minimal] Could’ve finished it.
- `mate-escaped.u.04` [shared; minimal; fields: best] {best} was mate.

**Enthusiastic**
- `mate-escaped.e.01` [shared; explanation; fields: best, bestLine, escapeSquare, move] {move} lets the king find an escape at {escapeSquare}. {best} would have kept the forced mate with {bestLine}.

**Analytical**
- `mate-escaped.a.01` [shared; analysis; fields: best, escapeSquare, move] The established mate is lost after {move}; the checked escape is {escapeSquare}. {best} retains mate.

**Uninterested but Interested**
- `mate-escaped.42.ubi.007` [shared; banter] The forced mate has disappeared. I had already begun composing the final remarks.
- `mate-escaped.42.ubi.008` [shared; banter] The king has been granted a reprieve. I am surprised to still be sitting here.
- `mate-escaped.42.ubi.009` [shared; banter] There was a forced finish, and there is no longer a forced finish. The game has extended its own running time.

### `discovered-mate` · Discovered mate

**Eligibility:** A piece steps off the checking ray and the revealed check is mate.
**Modular:** No

**Uninterested**
- `discovered-mate.u.01` [shared; minimal] Checkmate.
- `discovered-mate.u.02` [shared; minimal] Game over.
- `discovered-mate.u.03` [shared; minimal] That’s that.
- `discovered-mate.u.04` [shared; minimal; fields: move] {move}. Mate.
- `discovered-mate.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `discovered-mate.e.01` [shared; explanation; fields: move, ray, sliderPiece] {move} moves the blocker away from {ray}, revealing mate by {sliderPiece}. The piece that moved isn't the only star here.

**Analytical**
- `discovered-mate.a.01` [shared; analysis; fields: mateGeometry, move, ray, sliderPiece] {move} uncovers the mating check by {sliderPiece} along {ray}; {mateGeometry}.

### `scholars-mate` · Scholar’s mate

**Eligibility:** Verify early queen/bishop coordination against f7 or f2 and actual mate.
**Modular:** No

**Uninterested**
- `scholars-mate.u.01` [shared; minimal] Checkmate.
- `scholars-mate.u.02` [shared; minimal] Game over.
- `scholars-mate.u.03` [shared; minimal] That’s that.
- `scholars-mate.u.04` [shared; minimal; fields: move] {move}. Mate.
- `scholars-mate.u.05` [shared; minimal] And we’re done.
- `scholars-mate.42.u.008` [shared; minimal; guards: actualScholarsMate] Scholar’s mate.

**Enthusiastic**
- `scholars-mate.e.01` [shared; explanation; fields: dest, mateGeometry, move] {move} finishes Scholar's Mate on {dest}. The queen and bishop combine against the weak square; {mateGeometry}.
- `scholars-mate.42.e.009` [shared; explanation; guards: actualScholarsMate; fields: targetSquare] Scholar’s mate! The queen and bishop combine against {targetSquare}.

**Analytical**
- `scholars-mate.a.01` [shared; analysis; fields: dest, move] {move} delivers Scholar's Mate with coordinated queen and bishop pressure on {dest}.
- `scholars-mate.42.a.010` [shared; analysis; guards: actualScholarsMate; fields: targetSquare] The queen and bishop deliver Scholar’s mate against the vulnerable {targetSquare} square.

**Uninterested but Interested**
- `scholars-mate.42.ubi.011` [shared; banter; guards: actualScholarsMate] Scholar’s mate! The opening has filed for early termination.
- `scholars-mate.42.ubi.012` [shared; banter; guards: actualScholarsMate] The queen and bishop have managed to end proceedings remarkably early.

### `fools-mate` · Fool’s mate

**Eligibility:** Verify the first two White pawn moves open the queen’s mating diagonal and Black delivers actual mate.
**Modular:** No

**Uninterested**
- `fools-mate.u.01` [shared; minimal] Checkmate.
- `fools-mate.u.02` [shared; minimal] Game over.
- `fools-mate.u.03` [shared; minimal] That’s that.
- `fools-mate.u.04` [shared; minimal; fields: move] {move}. Mate.
- `fools-mate.u.05` [shared; minimal] And we’re done.
- `fools-mate.42.u.008` [shared; minimal; guards: actualFoolsMate] Fool’s mate. Already?

**Enthusiastic**
- `fools-mate.e.01` [shared; explanation; fields: move, ray] {move} ends the game through the newly exposed queen diagonal {ray}. That's Fool's Mate, not a name for either player.
- `fools-mate.42.e.009` [shared; explanation; guards: actualFoolsMate] Fool’s mate! The queen uses the exposed diagonal to finish on Black’s second move.

**Analytical**
- `fools-mate.a.01` [shared; analysis; fields: mateGeometry, move, ray] {move} delivers Fool's Mate on the queen's diagonal {ray}; {mateGeometry}.
- `fools-mate.42.a.010` [shared; analysis; guards: actualFoolsMate] Black delivers Fool’s mate on the second move after White opens the mating diagonal.

**Uninterested but Interested**
- `fools-mate.42.ubi.011` [shared; banter; guards: actualFoolsMate] We have achieved Fool’s mate. The opening ceremony took longer than the game.
- `fools-mate.42.ubi.012` [shared; banter; guards: actualFoolsMate] Two moves for Black. Well, that was an exceptionally compact appointment.

### `anastasias-mate` · Anastasia’s mate

**Eligibility:** A knight limits an edge king while the rook or queen delivers mate and own material blocks escape.
**Modular:** No

**Uninterested**
- `anastasias-mate.u.01` [shared; minimal] Checkmate.
- `anastasias-mate.u.02` [shared; minimal] Game over.
- `anastasias-mate.u.03` [shared; minimal] That’s that.
- `anastasias-mate.u.04` [shared; minimal; fields: move] {move}. Mate.
- `anastasias-mate.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `anastasias-mate.e.01` [shared; explanation; fields: checker, escapeSquares, move] {move} completes Anastasia's Mate. The knight covers {escapeSquares}; {checker} delivers the check.

**Analytical**
- `anastasias-mate.a.01` [shared; analysis; fields: checker, escapeSquares, move, ownBlockers] Anastasia's Mate with {move}: {checker} checks while the knight controls {escapeSquares}, and {ownBlockers} restrict escape.

### `arabian-mate` · Arabian mate

**Eligibility:** Verify the corner king, mating rook and knight protection of the relevant squares.
**Modular:** No

**Uninterested**
- `arabian-mate.u.01` [shared; minimal] Checkmate.
- `arabian-mate.u.02` [shared; minimal] Game over.
- `arabian-mate.u.03` [shared; minimal] That’s that.
- `arabian-mate.u.04` [shared; minimal; fields: move] {move}. Mate.
- `arabian-mate.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `arabian-mate.e.01` [shared; explanation; fields: mateGeometry, move] {move} is Arabian Mate. The knight guards the rook and covers the corner king's escape; {mateGeometry}.

**Analytical**
- `arabian-mate.a.01` [shared; analysis; fields: kingSquare, move] {move} delivers Arabian Mate with rook and knight against the king on {kingSquare}.

### `bodens-mate` · Boden’s mate

**Eligibility:** Two bishops use crossing diagonals and the mated king is restricted by its own material.
**Modular:** No

**Uninterested**
- `bodens-mate.u.01` [shared; minimal] Checkmate.
- `bodens-mate.u.02` [shared; minimal] Game over.
- `bodens-mate.u.03` [shared; minimal] That’s that.
- `bodens-mate.u.04` [shared; minimal; fields: move] {move}. Mate.
- `bodens-mate.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `bodens-mate.e.01` [shared; explanation; fields: move, ownBlockers] {move} finishes Boden's Mate. The bishops cross their diagonals and {ownBlockers} leave the king nowhere to go.

**Analytical**
- `bodens-mate.a.01` [shared; analysis; fields: mateGeometry, move] {move} delivers Boden's Mate through crossing bishop diagonals; {mateGeometry}.

### `dovetail-mate` · Dovetail mate

**Eligibility:** Verify the adjacent diagonal queen and two own blockers outside the queen’s line.
**Modular:** No

**Uninterested**
- `dovetail-mate.u.01` [shared; minimal] Checkmate.
- `dovetail-mate.u.02` [shared; minimal] Game over.
- `dovetail-mate.u.03` [shared; minimal] That’s that.
- `dovetail-mate.u.04` [shared; minimal; fields: move] {move}. Mate.
- `dovetail-mate.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `dovetail-mate.e.01` [shared; explanation; fields: move, ownBlockers] {move} delivers dovetail mate: the queen checks diagonally, while {ownBlockers} close the other escapes.

**Analytical**
- `dovetail-mate.a.01` [shared; analysis; fields: move, ownBlockers] Dovetail mate after {move}: the adjacent diagonal queen check and {ownBlockers} restrict the king.

### `hook-mate` · Hook mate

**Eligibility:** Verify rook and knight support, plus the pawns or pieces shutting the king in.
**Modular:** No

**Uninterested**
- `hook-mate.u.01` [shared; minimal] Checkmate.
- `hook-mate.u.02` [shared; minimal] Game over.
- `hook-mate.u.03` [shared; minimal] That’s that.
- `hook-mate.u.04` [shared; minimal; fields: move] {move}. Mate.
- `hook-mate.u.05` [shared; minimal] And we’re done.

**Enthusiastic**
- `hook-mate.e.01` [shared; explanation; fields: move, ownBlockers] {move} completes the hook. The rook checks, the knight supports it, and {ownBlockers} finish the enclosure.

**Analytical**
- `hook-mate.a.01` [shared; analysis; fields: mateGeometry, move] {move} delivers hook mate through the verified rook, knight and blocking-piece geometry: {mateGeometry}.

### `king-hunt` · King hunt

**Eligibility:** Verify a sequence of checks driving the king away from shelter.
**Modular:** No

**Uninterested**
- `king-hunt.u.01` [shared; minimal] King under attack.
- `king-hunt.u.02` [shared; minimal] The checks continue.
- `king-hunt.u.03` [shared; minimal] A king hunt.

**Enthusiastic**
- `king-hunt.e.01` [shared; explanation; fields: checkSequence, kingRouteEnd, move] {move} is part of a king hunt. The checks {checkSequence} drive the king toward {kingRouteEnd}.

**Analytical**
- `king-hunt.a.01` [shared; analysis; fields: checkSequence, kingRouteEnd, kingRouteStart] The verified checking sequence {checkSequence} drives the king from {kingRouteStart} to {kingRouteEnd}.

### `threefold` · Threefold repetition

**Eligibility:** Confirmed terminal draw by threefold repetition under configured platform or claim rules. Nonterminal claim availability routes to the distinct claim pool.
**Modular:** No

**Uninterested**
- `threefold.u.01` [shared; minimal; guards: actualThreefoldTermination] the game is drawn.
- `threefold.u.02` [shared; minimal; guards: actualThreefoldTermination; fields: move] {move}. the game is drawn.
- `threefold.42.u.007` [shared; minimal; guards: actualThreefoldTermination] Threefold draw.
- `threefold.42.u.008` [shared; minimal; guards: actualThreefoldTermination] Again.

**Enthusiastic**
- `threefold.e.01` [shared; explanation; guards: actualThreefoldTermination; fields: move] {move} reaches the same legal position for the third time. the game is drawn.
- `threefold.42.e.009` [shared; explanation; guards: actualThreefoldTermination] That is the recorded threefold repetition draw. Half a point each.

**Analytical**
- `threefold.a.01` [shared; analysis; guards: actualThreefoldTermination; fields: move] After {move}, the position has occurred three times with identical relevant rights; the game is drawn.
- `threefold.42.a.010` [shared; analysis; guards: actualThreefoldTermination] The game ends by threefold repetition under the configured claim or automatic platform rule.

**Uninterested but Interested**
- `threefold.ubi.01` [shared; deadpan; guards: ubiDrawClaimAvailableNotEnded, actualThreefoldTermination] The repetition draw is official. I was beginning to recognise the position.
- `threefold.ubi.02` [shared; deadpan; guards: ubiDrawClaimAvailableNotEnded, actualThreefoldTermination] The same position returns and the draw is recorded. That concludes the meeting.
- `threefold.42.ubi.011` [shared; banter; guards: actualThreefoldTermination] The position has made three appearances and the game has ended in a draw. I am impressed by its persistence.
- `threefold.42.ubi.012` [shared; banter; guards: actualThreefoldTermination] Threefold repetition. I was beginning to recognise the furniture.

### `fivefold` · Fivefold repetition

**Eligibility:** Five identical legal positions trigger an automatic draw.
**Modular:** No

**Uninterested**
- `fivefold.u.01` [shared; minimal; guards: actualFivefoldTermination] Draw.
- `fivefold.u.02` [shared; minimal; guards: actualFivefoldTermination] That’s a draw.
- `fivefold.u.03` [shared; minimal; guards: actualFivefoldTermination] Game over. Drawn.
- `fivefold.42.u.009` [shared; minimal; guards: actualFivefoldTermination] Fivefold. Draw.

**Enthusiastic**
- `fivefold.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence., actualFivefoldTermination; fields: move] {move} repeats the position for the fifth time. That's an automatic draw under the applicable rules.
- `fivefold.42.e.010` [shared; explanation; guards: actualFivefoldTermination] Fivefold repetition ends the game automatically under these rules.

**Analytical**
- `fivefold.a.01` [shared; analysis; guards: actualFivefoldTermination; fields: move] After {move}, the fifth occurrence triggers an automatic repetition draw.
- `fivefold.42.a.011` [shared; analysis; guards: actualFivefoldTermination] The same legal position occurs five times; the game ends automatically under the applicable rule.

**Uninterested but Interested**
- `fivefold.ubi.01` [shared; deadpan; guards: actualFivefoldTermination] And it's a draw. All that chess, and we're sharing the honours.
- `fivefold.ubi.02` [shared; deadpan; guards: actualFivefoldTermination] Well, nobody wins this one. I suppose that's a perfectly legal way to end the afternoon.
- `fivefold.ubi.03` [shared; deadpan; guards: actualFivefoldTermination] A draw it is. The final act has chosen diplomacy.
- `fivefold.42.ubi.012` [shared; banter; guards: actualFivefoldTermination] Five visits to the same position. At this point the rules have decided we have seen enough.
- `fivefold.42.ubi.013` [shared; banter; guards: actualFivefoldTermination] Fivefold repetition! The rulebook has finally brought the meeting to an end.

### `material-draw` · Insufficient material

**Eligibility:** Actual dead position under configured rules: no possible legal sequence can lead to mate for either side. Do not confuse insufficient material to force mate with dead position.
**Modular:** No

**Uninterested**
- `material-draw.u.01` [shared; minimal; guards: actualDeadPosition] Draw.
- `material-draw.u.02` [shared; minimal; guards: actualDeadPosition] That’s a draw.
- `material-draw.u.03` [shared; minimal; guards: actualDeadPosition] Game over. Drawn.
- `material-draw.42.u.009` [shared; minimal; guards: actualDeadPosition] No mating material.

**Enthusiastic**
- `material-draw.e.01` [shared; explanation; guards: actualDeadPosition; fields: move, remainingMaterial] After {move}, only {remainingMaterial} remains. Neither side can deliver mate by any legal sequence under the applicable rule.
- `material-draw.42.e.010` [shared; explanation; guards: actualDeadPosition] Neither side can possibly deliver mate from this position. That is a draw.
- `material-draw.42.e.011` [shared; explanation; guards: actualDeadPosition] The remaining material cannot produce a legal checkmate for either side.

**Analytical**
- `material-draw.a.01` [shared; analysis; guards: actualDeadPosition; fields: move, remainingMaterial] {move} reaches a dead position with {remainingMaterial}; mate is impossible under the supported rules.
- `material-draw.42.a.012` [shared; analysis; guards: actualDeadPosition] The position is dead under the applicable rule: no legal sequence can produce checkmate for either side.

**Uninterested but Interested**
- `material-draw.ubi.01` [shared; deadpan; guards: actualDeadPosition] And it's a draw. All that chess, and we're sharing the honours.
- `material-draw.ubi.02` [shared; deadpan; guards: actualDeadPosition] Well, nobody wins this one. I suppose that's a perfectly legal way to end the afternoon.
- `material-draw.ubi.03` [shared; deadpan; guards: actualDeadPosition] A draw it is. The final act has chosen diplomacy.
- `material-draw.42.ubi.013` [shared; banter; guards: actualDeadPosition] The remaining pieces cannot produce a mate. We are officially out of chess to play.
- `material-draw.42.ubi.014` [shared; banter; guards: actualDeadPosition] That is a dead position. The board has run out of meaningful business.

### `fifty-move` · 50-move rule

**Eligibility:** Confirmed terminal draw by the fifty-move rule under configured platform or claim rules. Nonterminal claim availability routes to the distinct claim pool.
**Modular:** No

**Uninterested**
- `fifty-move.u.01` [shared; minimal; guards: actualFiftyMoveTermination] the game is drawn.
- `fifty-move.u.02` [shared; minimal; guards: actualFiftyMoveTermination; fields: move] {move}. the game is drawn.
- `fifty-move.42.u.007` [shared; minimal; guards: actualFiftyMoveTermination] Fifty-move draw.

**Enthusiastic**
- `fifty-move.e.01` [shared; explanation; guards: actualFiftyMoveTermination; fields: halfmoveCount, move] {move} takes the count to {halfmoveCount} halfmoves without a pawn move or capture. the game is drawn.
- `fifty-move.42.e.008` [shared; explanation; guards: actualFiftyMoveTermination] Fifty moves each without a pawn move or capture, and the game ends in a draw.

**Analytical**
- `fifty-move.a.01` [shared; analysis; guards: actualFiftyMoveTermination; fields: halfmoveCount, move] The halfmove clock after {move} is {halfmoveCount}; the game is drawn.
- `fifty-move.42.a.009` [shared; analysis; guards: actualFiftyMoveTermination] The recorded game ends under the fifty-move rule after the qualifying halfmove count.

**Uninterested but Interested**
- `fifty-move.ubi.01` [shared; deadpan; guards: ubiDrawClaimAvailableNotEnded, actualFiftyMoveTermination] The fifty-move draw is official. That is quite a long time to avoid a capture or pawn move.
- `fifty-move.ubi.02` [shared; deadpan; guards: ubiDrawClaimAvailableNotEnded, actualFiftyMoveTermination] The move counter has had the final word. Half a point each.
- `fifty-move.42.ubi.010` [shared; banter; guards: actualFiftyMoveTermination] The fifty-move rule ends it. That was quite a long time to avoid moving a pawn or taking anything.
- `fifty-move.42.ubi.011` [shared; banter; guards: actualFiftyMoveTermination] Fifty moves each, no capture or pawn move, and half a point. Quite an achievement in restraint.

### `seventy-five-move` · 75-move rule

**Eligibility:** 150 plies without pawn move or capture and precedence of checkmate checked.
**Modular:** No

**Uninterested**
- `seventy-five-move.u.01` [shared; minimal; guards: actualSeventyFiveTermination] Draw.
- `seventy-five-move.u.02` [shared; minimal; guards: actualSeventyFiveTermination] That’s a draw.
- `seventy-five-move.u.03` [shared; minimal; guards: actualSeventyFiveTermination] Game over. Drawn.
- `seventy-five-move.42.u.009` [shared; minimal; guards: actualSeventyFiveTermination] Seventy-five. Draw.

**Enthusiastic**
- `seventy-five-move.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence., actualSeventyFiveTermination; fields: move] {move} completes the seventy-five-move condition without a pawn move or capture, and isn't checkmate. Automatic draw.
- `seventy-five-move.42.e.010` [shared; explanation; guards: actualSeventyFiveTermination] The seventy-five-move rule ends the game automatically; there is no checkmate on the last move.

**Analytical**
- `seventy-five-move.a.01` [shared; analysis; guards: actualSeventyFiveTermination; fields: move] The halfmove clock reaches 150 with {move}; no checkmate overrides the automatic draw.
- `seventy-five-move.42.a.011` [shared; analysis; guards: actualSeventyFiveTermination] Under the applicable rules, 150 qualifying halfmoves without a capture or pawn move trigger an automatic draw, with no overriding checkmate.

**Uninterested but Interested**
- `seventy-five-move.ubi.01` [shared; deadpan; guards: actualSeventyFiveTermination] And it's a draw. All that chess, and we're sharing the honours.
- `seventy-five-move.ubi.02` [shared; deadpan; guards: actualSeventyFiveTermination] Well, nobody wins this one. I suppose that's a perfectly legal way to end the afternoon.
- `seventy-five-move.ubi.03` [shared; deadpan; guards: actualSeventyFiveTermination] A draw it is. The final act has chosen diplomacy.
- `seventy-five-move.42.ubi.012` [shared; banter; guards: actualSeventyFiveTermination] Seventy-five moves each without the relevant progress. The rules have officially had enough.
- `seventy-five-move.42.ubi.013` [shared; banter; guards: actualSeventyFiveTermination] The seventy-five-move rule has entered the building. We are done.

### `drawing-sacrifice` · Drawing sacrifice

**Eligibility:** Verify accepted material offer and a reliable resulting draw.
**Modular:** No

**Uninterested**
- `drawing-sacrifice.u.01` [shared; minimal] A sacrifice.
- `drawing-sacrifice.u.02` [shared; minimal] Material on offer.
- `drawing-sacrifice.u.03` [shared; minimal] Interesting offer.

**Enthusiastic**
- `drawing-sacrifice.e.01` [shared; explanation; fields: accept, move, sacOutcome, sacPiece] {move} offers the {sacPiece}. If {accept}, {sacOutcome}; the material is less important than securing the draw.

**Analytical**
- `drawing-sacrifice.a.01` [shared; analysis; fields: accept, move, sacOutcome] The sacrifice {move} retains a draw; acceptance {accept} leads to {sacOutcome}.

### `lost-draw` · Losing a forced draw

**Eligibility:** Verify a drawable baseline and a missing save with reliable evidence.
**Modular:** No

**Uninterested**
- `lost-draw.u.01` [shared; minimal] Draw gone.
- `lost-draw.u.02` [shared; minimal] Could’ve held.
- `lost-draw.u.03` [shared; minimal] Missed the draw.

**Enthusiastic**
- `lost-draw.e.01` [shared; explanation; fields: best, bestReason, move] The draw was still available with {best}: {bestReason}. {move} loses that resource.

**Analytical**
- `lost-draw.a.01` [shared; analysis; fields: best, bestReason, move] {best} retains the drawable position, while {move} produces a losing evaluation; {bestReason}.

### `save-lost-looking` · Drawing resource

**Eligibility:** Distinguish a position with a verified drawing resource from a theoretically lost one.
**Modular:** No

**Uninterested**
- `save-lost-looking.u.01` [shared; minimal] Back in it.
- `save-lost-looking.u.02` [shared; minimal] Nice save.
- `save-lost-looking.u.03` [shared; minimal] Level again.

**Enthusiastic**
- `save-lost-looking.e.01` [shared; explanation; fields: move, playedReason] {move} finds a drawing resource: {playedReason}. The position looks difficult, but this line holds.

**Analytical**
- `save-lost-looking.a.01` [shared; analysis; fields: move, playedLine] {move} establishes a verified drawing resource through {playedLine}.

### `space` · Space advantage

**Eligibility:** Show which controlled squares give more legal, safe manoeuvring room.
**Modular:** No

**Uninterested**
- `space.u.01` [shared; minimal] More squares.
- `space.u.02` [shared; minimal; fields: move] {move}. More room.
- `space.u.03` [shared; minimal] A bit of space.

**Enthusiastic**
- `space.e.01` [shared; explanation; fields: move, moverColor, movingPiece, squares] {move} takes control of {squares}. That gives {moverColor} more room to manoeuvre the {movingPiece}.

**Analytical**
- `space.a.01` [shared; analysis; fields: move, spaceEffect, squares] {move} increases usable space by gaining control of {squares}; {spaceEffect}.

### `delayed-castle` · Delayed castling

**Eligibility:** Compare whether the king is genuinely threatened and castling is legal.
**Modular:** No

**Uninterested**
- `delayed-castle.u.01` [shared; minimal] Still not castled.
- `delayed-castle.u.02` [shared; minimal] King’s waiting.

**Enthusiastic**
- `delayed-castle.e.01` [shared; explanation; fields: best, bestBenefit, move, oldThreat] {move} postpones castling while {oldThreat} remains relevant. {best} would {bestBenefit}.

**Analytical**
- `delayed-castle.a.01` [shared; analysis; fields: best, bestBenefit, kingRisk, move] Compared with legal castling, {move} leaves {kingRisk}; {best} would {bestBenefit}.

### `semi-open-file` · Semi-open file

**Eligibility:** Confirm the mover has no pawns on that file and show a useful target.
**Modular:** No

**Uninterested**
- `semi-open-file.u.01` [shared; minimal] Rook move.
- `semi-open-file.u.02` [shared; minimal] Rook gets active.
- `semi-open-file.u.03` [shared; minimal; fields: dest] Rook to {dest}.

**Enthusiastic**
- `semi-open-file.e.01` [shared; explanation; fields: file, move, target] {move} puts the rook on the semi-open {file}-file, where {target} is a useful target.

**Analytical**
- `semi-open-file.a.01` [shared; analysis; fields: file, move, target] {move} occupies the {file}-file, which contains no friendly pawns and provides pressure against {target}.

**Uninterested but Interested**
- `semi-open-file.ubi.01` [shared; deadpan] The rook arrangements are becoming more interesting. I will leave the advanced property discussion to someone else.
- `semi-open-file.ubi.02` [shared; deadpan; fields: move] {move}. The rooks seem to be taking their work rather seriously today.

### `rook-lift` · Rook lift

**Eligibility:** Verify a lateral rook manoeuvre and a credible target on the third or fourth rank.
**Modular:** No

**Uninterested**
- `rook-lift.u.01` [shared; minimal] Rook move.
- `rook-lift.u.02` [shared; minimal] Rook gets active.
- `rook-lift.u.03` [shared; minimal; fields: dest] Rook to {dest}.

**Enthusiastic**
- `rook-lift.e.01` [shared; explanation; fields: dest, move, ray, target] {move} lifts the rook to {dest}, ready to use {ray} against {target}. Rooks needn't spend their lives on the back rank.

**Analytical**
- `rook-lift.a.01` [shared; analysis; fields: move, ray, target] The rook lift {move} enables lateral access along {ray} toward {target}.

**Uninterested but Interested**
- `rook-lift.ubi.01` [shared; deadpan] The rook arrangements are becoming more interesting. I will leave the advanced property discussion to someone else.
- `rook-lift.ubi.02` [shared; deadpan; fields: move] {move}. The rooks seem to be taking their work rather seriously today.
- `rook-lift.42.ubi.008` [shared; banter] The rook has acquired a different route into the action. An interesting piece of travel planning.
- `rook-lift.42.ubi.009` [shared; banter] A rook lift. The rook has decided that the usual routes are not sufficient for its current business.

### `doubled-rooks` · Doubled rooks

**Eligibility:** Verify both rooks share a useful file or rank with a concrete target.
**Modular:** No

**Uninterested**
- `doubled-rooks.u.01` [shared; minimal] Rook move.
- `doubled-rooks.u.02` [shared; minimal] Rook gets active.
- `doubled-rooks.u.03` [shared; minimal; fields: dest] Rook to {dest}.

**Enthusiastic**
- `doubled-rooks.e.01` [shared; explanation; fields: move, rookLine, target] {move} lines up the rooks on {rookLine}. Their shared target is {target}.

**Analytical**
- `doubled-rooks.a.01` [shared; analysis; fields: move, rookLine, target] After {move}, both rooks occupy {rookLine}, increasing pressure on {target}.

**Uninterested but Interested**
- `doubled-rooks.ubi.01` [shared; deadpan] The rook arrangements are becoming more interesting. I will leave the advanced property discussion to someone else.
- `doubled-rooks.ubi.02` [shared; deadpan; fields: move] {move}. The rooks seem to be taking their work rather seriously today.
- `doubled-rooks.42.ubi.008` [shared; banter] Two rooks have arranged to work along the same line. A sensible bit of cooperation.
- `doubled-rooks.42.ubi.009` [shared; banter] The rooks are coordinating. I am happy to see that the team has organised itself.

### `bishop-pair` · Bishop pair

**Eligibility:** Verify a bishop pair and open lines that support a practical advantage.
**Modular:** No

**Uninterested**
- `bishop-pair.u.01` [shared; minimal] Keeps the bishops.
- `bishop-pair.u.02` [shared; minimal] Bishop pair.

**Enthusiastic**
- `bishop-pair.e.01` [shared; explanation; fields: bishopPairEffect, move] {move} keeps both bishops useful. {bishopPairEffect}. That's where the pair earns its keep.

**Analytical**
- `bishop-pair.a.01` [shared; analysis; fields: bishopPairAdvantage, move] The bishop pair after {move} benefits from {bishopPairAdvantage}.

**Uninterested but Interested**
- `bishop-pair.42.ubi.005` [shared; banter] The two bishops are relevant to the position. I do like a department with complementary skill sets.
- `bishop-pair.42.ubi.006` [shared; banter] The bishop pair is worth noticing here. I shall notice it enthusiastically and leave the detailed lecture elsewhere.

### `bad-bishop` · Bad bishop

**Eligibility:** Check pawn colour restrictions and real mobility, including outside-the-chain bishops.
**Modular:** No

**Uninterested**
- `bad-bishop.u.01` [shared; minimal] Bishop’s restricted.
- `bad-bishop.u.02` [shared; minimal] Not much room for the bishop.

**Enthusiastic**
- `bad-bishop.e.01` [shared; explanation; fields: best, bestBenefit, bishopSquare, blockingPawns, move] {move} leaves the bishop on {bishopSquare} restricted by {blockingPawns}. {best} would {bestBenefit}.

**Analytical**
- `bad-bishop.a.01` [shared; analysis; fields: bishopSquare, blockingPawns, mobilityChange, move] After {move}, {blockingPawns} restrict the bishop on {bishopSquare}; {mobilityChange}.

**Uninterested but Interested**
- `bad-bishop.42.ubi.005` [shared; banter] The bishop has rather restricted working conditions. I hope the position eventually gives it more room.
- `bad-bishop.42.ubi.006` [shared; banter] One bishop is having a less productive time than the other pieces. A rather unfortunate set of surroundings.

### `mobility` · Piece mobility

**Eligibility:** Compare safe squares or reachable roles before and after the move.
**Modular:** No

**Uninterested**
- `mobility.u.01` [shared; minimal] More squares.
- `mobility.u.02` [shared; minimal; fields: move] {move}. More room.
- `mobility.u.03` [shared; minimal] A bit of space.

**Enthusiastic**
- `mobility.e.01` [shared; explanation; fields: move, movingPiece, newAccess] {move} gives the {movingPiece} access to {newAccess}. More useful squares, not just a different square.

**Analytical**
- `mobility.a.01` [shared; analysis; fields: mobilityChange, move, movingPiece] The relocation {move} changes useful mobility of the {movingPiece}: {mobilityChange}.

### `coordination` · Piece coordination

**Eligibility:** Verify the pieces support one another or converge on a meaningful target.
**Modular:** No

**Uninterested**
- `coordination.u.01` [shared; minimal] Pieces work together.
- `coordination.u.02` [shared; minimal] More coordination.

**Enthusiastic**
- `coordination.e.01` [shared; explanation; fields: coordinatingPieces, coordinationEffect, move, target] {move} links {coordinatingPieces} around {target}. {coordinationEffect}.

**Analytical**
- `coordination.a.01` [shared; analysis; fields: coordinatingPieces, coordinationEffect, move, target] {move} improves coordination of {coordinatingPieces} against or around {target}; {coordinationEffect}.

### `overextended` · Overextension

**Eligibility:** Identify an advanced piece or pawn that is difficult to support and give a credible reply.
**Modular:** No

**Uninterested**
- `overextended.u.01` [shared; minimal] Overextended.
- `overextended.u.02` [shared; minimal] A weakness.

**Enthusiastic**
- `overextended.e.01` [shared; explanation; fields: dest, move, newWeakness, reply] {move} pushes to {dest}, but {reply} exploits {newWeakness}. Expansion needs support.

**Analytical**
- `overextended.a.01` [shared; analysis; fields: move, newWeakness, reply, replyOutcome] After {move}, {newWeakness} is vulnerable to {reply}; {replyOutcome}.

### `doubled-pawns` · Doubled pawns

**Eligibility:** Check same-colour pawns on a file and the actual consequence.
**Modular:** No

**Uninterested**
- `doubled-pawns.u.01` [shared; minimal] Pawn structure.
- `doubled-pawns.u.02` [shared; minimal] Something to watch.

**Enthusiastic**
- `doubled-pawns.e.01` [shared; explanation; fields: file, move, structureEffect] {move} leaves doubled pawns on the {file}-file. {structureEffect}; the shape alone doesn't decide whether it was bad.

**Analytical**
- `doubled-pawns.a.01` [shared; analysis; fields: file, structureEffect] The resulting doubled pawns on the {file}-file have the verified consequence: {structureEffect}.

**Uninterested but Interested**
- `doubled-pawns.42.ubi.005` [shared; banter] Two pawns are occupying the same file. The arrangement has its own practical consequences.
- `doubled-pawns.42.ubi.006` [shared; banter] The pawn formation has changed. Two members of the team are now using the same route.

### `backward-pawn` · Backward pawn

**Eligibility:** Check neighbouring pawns, safe advance squares and pressure on the resulting weakness.
**Modular:** No

**Uninterested**
- `backward-pawn.u.01` [shared; minimal] Pawn structure.
- `backward-pawn.u.02` [shared; minimal] Something to watch.

**Enthusiastic**
- `backward-pawn.e.01` [shared; explanation; fields: move, pawnAdvanceBlocker, pawnSquare, structureEffect] {move} leaves a backward pawn on {pawnSquare}. Its advance is restricted by {pawnAdvanceBlocker}; {structureEffect}.

**Analytical**
- `backward-pawn.a.01` [shared; analysis; fields: move, pawnAdvanceBlocker, pawnSquare] After {move}, the pawn on {pawnSquare} lacks supporting advances and is restricted by {pawnAdvanceBlocker}.

**Uninterested but Interested**
- `backward-pawn.42.ubi.005` [shared; banter] A backward pawn has become a feature of the position. It has not been given particularly convenient working conditions.
- `backward-pawn.42.ubi.006` [shared; banter] That pawn is difficult to advance safely. Not a wonderful place to be left.

### `connected-passers` · Connected passed pawns

**Eligibility:** Check both passers and neighbouring files, then show mutual support.
**Modular:** No

**Uninterested**
- `connected-passers.u.01` [shared; minimal] Passed pawn.
- `connected-passers.u.02` [shared; minimal] The passer matters.
- `connected-passers.u.03` [shared; minimal] That pawn’s going somewhere.

**Enthusiastic**
- `connected-passers.e.01` [shared; explanation; fields: move, passerEffect, passerSquares] {move} advances connected passers on {passerSquares}. {passerEffect}.

**Analytical**
- `connected-passers.a.01` [shared; analysis; fields: move, passerAdvantage, passerSquares] The connected passed pawns on {passerSquares} after {move} create {passerAdvantage}.

**Uninterested but Interested**
- `connected-passers.42.ubi.006` [shared; banter] The passed pawns have company. A useful arrangement for the rest of their journey.
- `connected-passers.42.ubi.007` [shared; banter] Two passed pawns working together. That is a rather promising little expedition.

### `outside-passer` · Outside passed pawn

**Eligibility:** Verify outside passer geometry and a concrete way to draw the opposing king away.
**Modular:** No

**Uninterested**
- `outside-passer.u.01` [shared; minimal] Passed pawn.
- `outside-passer.u.02` [shared; minimal] The passer matters.
- `outside-passer.u.03` [shared; minimal] That pawn’s going somewhere.

**Enthusiastic**
- `outside-passer.e.01` [shared; explanation; fields: dest, move, passerEffect] {move} advances the outside passer on {dest}. {passerEffect}.

**Analytical**
- `outside-passer.a.01` [shared; analysis; fields: dest, move, passerAdvantage] The outside passed pawn on {dest} after {move} creates {passerAdvantage}.

**Uninterested but Interested**
- `outside-passer.42.ubi.006` [shared; banter] A passed pawn is making its presence felt away from the main action. An interesting diversion.
- `outside-passer.42.ubi.007` [shared; banter] The outside passed pawn has an important role in these proceedings. I shall be keeping an eye on it.

### `protected-passer` · Protected passed pawn

**Eligibility:** Verify the passer is currently protected by another pawn.
**Modular:** No

**Uninterested**
- `protected-passer.u.01` [shared; minimal] Passed pawn.
- `protected-passer.u.02` [shared; minimal] The passer matters.
- `protected-passer.u.03` [shared; minimal] That pawn’s going somewhere.

**Enthusiastic**
- `protected-passer.e.01` [shared; explanation; fields: move, pawnSquare, supportSquare] {move} establishes a passer on {pawnSquare}, protected by the pawn on {supportSquare}.

**Analytical**
- `protected-passer.a.01` [shared; analysis; fields: move, pawnSquare, supportSquare] After {move}, the passed pawn on {pawnSquare} is protected by the friendly pawn on {supportSquare}.

**Uninterested but Interested**
- `protected-passer.42.ubi.006` [shared; banter] A passed pawn with protection. The travelling arrangements are a little more reassuring.
- `protected-passer.42.ubi.007` [shared; banter] An important pawn has a useful escort. Excellent to see somebody thinking about its future.

### `pawn-majority` · Pawn majority

**Eligibility:** Count pawns on the flank and verify a way to use the extra pawn.
**Modular:** No

**Uninterested**
- `pawn-majority.u.01` [shared; minimal] Pawn structure.
- `pawn-majority.u.02` [shared; minimal] Something to watch.

**Enthusiastic**
- `pawn-majority.e.01` [shared; explanation; fields: majorityEffect, move, wing] {move} uses the majority on {wing}. {majorityEffect}.

**Analytical**
- `pawn-majority.a.01` [shared; analysis; fields: majorityEffect, move, wing] The pawn majority on {wing} is advanced by {move}; {majorityEffect}.

### `pawn-minority` · Minority attack

**Eligibility:** Identify fewer advancing pawns against a greater number and the weakness the exchange creates.
**Modular:** No

**Uninterested**
- `pawn-minority.u.01` [shared; minimal] Pawn structure.
- `pawn-minority.u.02` [shared; minimal] Something to watch.

**Enthusiastic**
- `pawn-minority.e.01` [shared; explanation; fields: move, structureEffect, target, wing] {move} advances the minority on {wing} to challenge {target}. {structureEffect}.

**Analytical**
- `pawn-minority.a.01` [shared; analysis; fields: move, structureEffect, target] The minority advance {move} targets {target}, with this verified structural effect: {structureEffect}.

### `weak-square` · Weak square

**Eligibility:** Check inability to contest the square with pawns and practical access.
**Modular:** No

**Uninterested**
- `weak-square.u.01` [shared; minimal] Weak square.
- `weak-square.u.02` [shared; minimal; fields: square] Watch {square}.

**Enthusiastic**
- `weak-square.e.01` [shared; explanation; fields: move, reply, square] {move} leaves {square} without a viable enemy pawn challenge. {reply} can exploit it.

**Analytical**
- `weak-square.a.01` [shared; analysis; fields: move, reply, square] After {move}, {square} is a weak square; the checked exploitation is {reply}.

**Uninterested but Interested**
- `weak-square.42.ubi.005` [shared; banter] A square has become a weakness that the other side can use. An unfortunate gap in the arrangements.
- `weak-square.42.ubi.006` [shared; banter] There is a useful square for the other side to occupy. I would rather not have provided the invitation.

### `structural-exchange` · Structural exchange

**Eligibility:** Compare pawn recaptures and resulting structure rather than material alone.
**Modular:** No

**Uninterested**
- `structural-exchange.u.01` [shared; minimal] A trade.
- `structural-exchange.u.02` [shared; minimal] Pieces exchanged.
- `structural-exchange.u.03` [shared; minimal] An exchange.

**Enthusiastic**
- `structural-exchange.e.01` [shared; explanation; fields: move, structureChange, structureEffect] {move} exchanges material to change the pawn structure: {structureChange}. {structureEffect}.

**Analytical**
- `structural-exchange.a.01` [shared; analysis; fields: move, structureChange, structureEffect, tradeLine] The exchange {tradeLine} after {move} produces {structureChange}; {structureEffect}.

### `bad-simplification` · Unfavourable simplification

**Eligibility:** Compare the proposed ending with the starting advantage.
**Modular:** No

**Uninterested**
- `bad-simplification.u.01` [shared; minimal] Not a good trade.
- `bad-simplification.u.02` [shared; minimal] Worse ending.

**Enthusiastic**
- `bad-simplification.e.01` [shared; explanation; fields: best, endingAssessment, endingType, move] The trade with {move} looks tidy, but the resulting {endingType} is worse for this reason: {endingAssessment}. {best} keeps a better position.

**Analytical**
- `bad-simplification.a.01` [shared; analysis; fields: endingContrast, endingType, move] The simplification {move} produces {endingType}; {endingContrast}.

**Uninterested but Interested**
- `bad-simplification.42.ubi.005` [shared; banter] The exchange leads to a worse ending. A transaction that looked tidy has not actually helped.
- `bad-simplification.42.ubi.006` [shared; banter] The board is simpler, but the position is worse. I am not sure that was the desired kind of efficiency.

### `distant-opposition` · Distant opposition

**Eligibility:** Verify aligned kings, relevant odd-square opposition and equivalent resources.
**Modular:** No

**Uninterested**
- `distant-opposition.u.01` [shared; minimal] Opposition.
- `distant-opposition.u.02` [shared; minimal] King opposition.

**Enthusiastic**
- `distant-opposition.e.01` [shared; explanation; fields: kingPositions, move, oppositionEffect] {move} takes distant opposition. The kings are on {kingPositions}; {oppositionEffect}.

**Analytical**
- `distant-opposition.a.01` [shared; analysis; fields: kingPositions, move] The king move {move} establishes distant opposition in the verified geometry {kingPositions}.

### `triangulation` · Triangulation

**Eligibility:** Verify the move sequence restores the position with the opposite side to move.
**Modular:** No

**Uninterested**
- `triangulation.u.01` [shared; minimal] Triangulation.
- `triangulation.u.02` [shared; minimal] Move order.

**Enthusiastic**
- `triangulation.e.01` [shared; explanation; fields: kingRouteLine, move] {move} is part of the route {kingRouteLine}. It hands the move to the other side in the critical position.

**Analytical**
- `triangulation.a.01` [shared; analysis; fields: kingRouteLine, zugzwangReason] The triangulation {kingRouteLine} changes the side to move in the relevant position, with {zugzwangReason}.

### `rook-ending` · Rook-and-pawn ending

**Eligibility:** Verify an exact ending or state the limits of the engine line.
**Modular:** No

**Uninterested**
- `rook-ending.u.01` [shared; minimal] Rook ending.
- `rook-ending.u.02` [shared; minimal] A rook move.

**Enthusiastic**
- `rook-ending.e.01` [shared; explanation; fields: playedReason] In this rook ending, {playedReason}.
- `rook-ending.e.02` [shared; explanation; fields: boardAction, move, playedReason] {move} {boardAction}. {playedReason}.

**Analytical**
- `rook-ending.a.01` [shared; analysis; fields: move, playedGoal, playedReason] In the rook ending, {move} achieves {playedGoal}; {playedReason}.

**Uninterested but Interested**
- `rook-ending.42.ubi.006` [shared; banter] A rook ending. The rooks have been left with a substantial share of the remaining work.
- `rook-ending.42.ubi.007` [shared; banter] We have reached the part where rook activity becomes particularly important. I shall continue to attend.

### `queen-ending` · Queen ending

**Eligibility:** Compare checks, shelter and pawn racing without assuming an exact result.
**Modular:** No

**Uninterested**
- `queen-ending.u.01` [shared; minimal] Queen ending.
- `queen-ending.u.02` [shared; minimal] On we go.

**Enthusiastic**
- `queen-ending.e.01` [shared; explanation; fields: move, playedReason] With {move}, {playedReason}.
- `queen-ending.e.02` [shared; explanation; fields: boardAction, move, playedReason] {move} {boardAction}. {playedReason}.

**Analytical**
- `queen-ending.a.01` [shared; analysis; fields: move, playedGoal, playedReason] In the queen ending, {move} achieves {playedGoal}; {playedReason}.

**Uninterested but Interested**
- `queen-ending.42.ubi.006` [shared; banter] A queen ending. There is still plenty of opportunity for drama on this increasingly empty board.
- `queen-ending.42.ubi.007` [shared; banter] The queens have considerable room to operate now. I am expecting the kings to have a busy time.

### `minor-ending` · Minor-piece ending

**Eligibility:** Verify the bishop or knight’s access to both sides and the relevant pawn threats.
**Modular:** No

**Uninterested**
- `minor-ending.u.01` [shared; minimal] Minor-piece ending.
- `minor-ending.u.02` [shared; minimal] Next.

**Enthusiastic**
- `minor-ending.e.01` [shared; explanation; fields: playedReason] The important detail in this ending: {playedReason}.
- `minor-ending.e.02` [shared; explanation; fields: boardAction, move, playedReason] {move} {boardAction}. {playedReason}.

**Analytical**
- `minor-ending.a.01` [shared; analysis; fields: move, playedGoal, playedReason] In the minor-piece ending, {move} achieves {playedGoal}; {playedReason}.

**Uninterested but Interested**
- `minor-ending.42.ubi.006` [shared; banter] The remaining minor pieces have taken on most of the work. A rather stripped-down arrangement.
- `minor-ending.42.ubi.007` [shared; banter] A minor-piece ending. Fewer participants, still an appreciable amount of chess.

### `opposite-bishops` · Opposite-coloured bishops

**Eligibility:** Verify square colours and a supported defensive block or winning plan.
**Modular:** No

**Uninterested**
- `opposite-bishops.u.01` [shared; minimal] Opposite-coloured bishops.
- `opposite-bishops.u.02` [shared; minimal] Bishop ending.

**Enthusiastic**
- `opposite-bishops.e.01` [shared; explanation; fields: bishopColorEffect, move, playedAction] {move} {playedAction}. The opposite-coloured bishops matter because {bishopColorEffect}.

**Analytical**
- `opposite-bishops.a.01` [shared; analysis; fields: bishopColorEffect, move, playedGoal] With opposite-coloured bishops, {move} achieves {playedGoal}; {bishopColorEffect}.

### `basic-mate` · Basic theoretical mate

**Eligibility:** Verify exact material, actual board rules and the mating plan.
**Modular:** No

**Uninterested**
- `basic-mate.u.01` [shared; minimal] Closing in.
- `basic-mate.u.02` [shared; minimal] Mate technique.

**Enthusiastic**
- `basic-mate.e.01` [shared; explanation; fields: mateTechnique, move, nextMateIdea, playedAction] {move} {playedAction}, using {mateTechnique} to reduce the king's room. {nextMateIdea}.

**Analytical**
- `basic-mate.a.01` [shared; analysis; fields: mateTechnique, move, nextMateIdea] {move} advances the verified {mateTechnique} mating technique; {nextMateIdea}.

### `technical-conversion` · Conversion efficiency

**Eligibility:** Separate slower mate distance from a changed theoretical outcome.
**Modular:** No

**Uninterested**
- `technical-conversion.u.01` [shared; minimal] Good technique.
- `technical-conversion.u.02` [shared; minimal] Keep going.

**Enthusiastic**
- `technical-conversion.e.01` [shared; explanation; fields: playedReason] Good technique. {playedReason}.
- `technical-conversion.e.02` [shared; explanation; fields: boardAction, move, playedReason] {move} {boardAction}. {playedReason}.

**Analytical**
- `technical-conversion.a.01` [shared; analysis; fields: move, playedMethod, playedReason] {move} retains the winning position by {playedMethod}; {playedReason}.

### `pawn-lost-actual` · Actual uncompensated pawn capture

**Eligibility:** Selected move actually captures an enemy pawn; verified line shows net gain of one pawn and no adequate compensation. Do not fire on an earlier move that merely allows capture. Merge with pawn-win-actual into one event.
**Modular:** No

**Uninterested**
- `pawn-lost-actual.u.01` [shared; minimal] Pawn gone.
- `pawn-lost-actual.u.02` [shared; minimal] One pawn.
- `pawn-lost-actual.u.03` [shared; minimal] Takes the pawn.
- `pawn-lost-actual.u.04` [shared; minimal] Yoink.

**Enthusiastic**
- `pawn-lost-actual.e.01` [shared; explanation; fields: captureSquare, move] {move} wins the pawn on {captureSquare}.
- `pawn-lost-actual.e.02` [your; deadpan; fields: captureSquare] Yoink! A pawn for you on {captureSquare}.
- `pawn-lost-actual.e.03` [opponent; deadpan; fields: captureSquare] Zoinks. There goes your pawn on {captureSquare}.
- `pawn-lost-actual.e.04` [your; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] Nice, you pick up a pawn with {move}.
- `pawn-lost-actual.e.05` [opponent; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] They win your pawn with {move}.
- `pawn-lost-actual.e.06` [shared; deadpan; fields: move] One pawn has left the premises. {move}.

**Analytical**
- `pawn-lost-actual.a.01` [shared; analysis; fields: captureSquare, move, moverColor] {move} captures the pawn on {captureSquare}, yielding an uncompensated net pawn gain for {moverColor}.

**Uninterested but Interested**
- `pawn-lost-actual.ubi.01` [your; deadpan] Yoink! One pawn for you. A small but deeply satisfying transaction.
- `pawn-lost-actual.ubi.02` [opponent; deadpan] There goes your pawn. I hadn't even had a chance to get attached to it.
- `pawn-lost-actual.ubi.03` [shared; deadpan] One pawn has left the premises. A brief moment of silence, perhaps.
- `pawn-lost-actual.42.ubi.015` [shared; banter] A pawn has been lost without enough in return. The small transactions do occasionally add up.
- `pawn-lost-actual.42.ubi.016` [shared; banter] A pawn gone on unfavourable terms. The remaining pieces will have to carry on regardless.

### `pawn-loss-threat` · Pawn loss available, not yet played

**Eligibility:** Selected move permits a profitable capture or forced net loss of a pawn in checked continuation; pawn has not yet been captured on the selected move.
**Modular:** No

**Uninterested**
- `pawn-loss-threat.u.01` [shared; minimal] Pawn’s vulnerable.
- `pawn-loss-threat.u.02` [shared; minimal] Could lose a pawn.

**Enthusiastic**
- `pawn-loss-threat.e.01` [shared; explanation; fields: captureReply, victimSquare] The pawn on {victimSquare} is up for grabs with {captureReply}.
- `pawn-loss-threat.e.02` [your; explanation; fields: captureReply, victimSquare] Your pawn on {victimSquare} needs attention. They can win it with {captureReply}.
- `pawn-loss-threat.e.03` [opponent; explanation; fields: captureReply, victimSquare] You can take their pawn on {victimSquare} with {captureReply}.

**Analytical**
- `pawn-loss-threat.a.01` [shared; analysis; fields: captureReply, move, victimSquare] {move} permits the profitable capture {captureReply} of the pawn on {victimSquare}.

**Uninterested but Interested**
- `pawn-loss-threat.42.ubi.007` [shared; banter] There is a pawn available to take. A minor concern, but a real one.
- `pawn-loss-threat.42.ubi.008` [shared; banter] The pawn has acquired a security issue. We will see whether the other side makes use of it.

### `queen-lost-actual` · Actual uncompensated queen loss

**Eligibility:** Selected move actually captures enemy queen, without a comparable return or compensation in verified continuation. Exclude equal queen trades and sound sacrifices.
**Modular:** No

**Uninterested**
- `queen-lost-actual.u.01` [shared; minimal] Queen gone.
- `queen-lost-actual.u.02` [shared; minimal] That’s the queen.
- `queen-lost-actual.u.03` [shared; minimal] One queen fewer.
- `queen-lost-actual.42.u.014` [shared; minimal] Ouch.
- `queen-lost-actual.42.u.015` [shared; minimal] There goes that.

**Enthusiastic**
- `queen-lost-actual.e.01` [shared; explanation; fields: captureSquare, move] {move} wins the queen on {captureSquare}.
- `queen-lost-actual.e.02` [your; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] You got the queen! Nice work.
- `queen-lost-actual.e.03` [opponent; explanation; fields: captureSquare] They’ve taken your queen on {captureSquare}.
- `queen-lost-actual.e.04` [your; deadpan; fields: move] Quite the souvenir. You win their queen with {move}.
- `queen-lost-actual.e.05` [opponent; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move} takes your queen, and there is no adequate return.
- `queen-lost-actual.e.06` [shared; explanation; fields: move, moverColor] {moverColor} wins the queen with {move}.
- `queen-lost-actual.42.e.016` [shared; explanation] The queen is gone. That is a serious loss.
- `queen-lost-actual.42.e.017` [shared; explanation; fields: captureSquare, move] {move} takes the queen on {captureSquare}.

**Analytical**
- `queen-lost-actual.a.01` [shared; analysis; fields: captureSquare, move] {move} captures the queen on {captureSquare}, with no adequate return or compensation in the checked line.
- `queen-lost-actual.42.a.018` [shared; analysis; fields: captureSquare, move] {move} captures the queen on {captureSquare} without adequate compensation.

**Uninterested but Interested**
- `queen-lost-actual.ubi.01` [your; deadpan; fields: capturedPiece] You've picked up the {capturedPiece}! Now this is the sort of thing I like to see.
- `queen-lost-actual.ubi.02` [opponent; deadpan; fields: capturedPiece] And there goes your {capturedPiece}. That was a rather expensive turn of events.
- `queen-lost-actual.ubi.03` [shared; deadpan; fields: capturedPiece] A {capturedPiece} has left the board. I think that deserves slightly more than a shrug.
- `queen-lost-actual.42.ubi.019` [shared; banter] The queen has left the board under rather unfortunate circumstances. That is a costly development.
- `queen-lost-actual.42.ubi.020` [shared; banter] Well, there goes a rather important member of the team.
- `queen-lost-actual.42.ubi.021` [shared; banter] A queen has been lost. I would have preferred a less expensive development.
- `queen-lost-actual.42.ubi.022` [shared; banter] The board has lost a queen and I have gained several concerns.

### `minor-lost-actual` · Actual uncompensated minor-piece loss

**Eligibility:** Selected move actually captures enemy bishop or knight and checked line confirms uncompensated net loss for its owner.
**Modular:** No

**Uninterested**
- `minor-lost-actual.u.01` [shared; minimal] Piece gone.
- `minor-lost-actual.u.02` [shared; minimal] There goes a piece.
- `minor-lost-actual.u.03` [shared; minimal; fields: capturedPiece] A {capturedPiece}.
- `minor-lost-actual.42.u.014` [shared; minimal] Ouch.
- `minor-lost-actual.42.u.015` [shared; minimal] Taken.

**Enthusiastic**
- `minor-lost-actual.e.01` [shared; explanation; fields: captureSquare, capturedPiece, move] {move} wins the {capturedPiece} on {captureSquare}.
- `minor-lost-actual.e.02` [your; explanation; fields: capturedPiece, move] Nice! You pick up the {capturedPiece} with {move}.
- `minor-lost-actual.e.03` [opponent; explanation; fields: captureSquare, capturedPiece] There goes your {capturedPiece} on {captureSquare}.
- `minor-lost-actual.e.04` [your; deadpan; fields: capturedPiece, move] A {capturedPiece} for the collection. {move}.
- `minor-lost-actual.e.05` [opponent; explanation; fields: capturedPiece, move] They take your {capturedPiece} with {move}.
- `minor-lost-actual.e.06` [shared; explanation; fields: captureSquare, capturedPiece] The {capturedPiece} on {captureSquare} is gone, with nothing adequate coming back.
- `minor-lost-actual.42.e.016` [shared; explanation] That’s a piece lost without enough compensation.
- `minor-lost-actual.42.e.017` [shared; explanation; fields: capturedPiece, move] {move} wins the {capturedPiece}.

**Analytical**
- `minor-lost-actual.a.01` [shared; analysis; fields: captureSquare, capturedPiece, move] {move} captures the {capturedPiece} on {captureSquare}, producing an uncompensated net gain.
- `minor-lost-actual.42.a.018` [shared; analysis; fields: capturedPiece, move] {move} captures the {capturedPiece} without sufficient compensation for the losing side.

**Uninterested but Interested**
- `minor-lost-actual.ubi.01` [your; deadpan; fields: capturedPiece] You've picked up the {capturedPiece}! Now this is the sort of thing I like to see.
- `minor-lost-actual.ubi.02` [opponent; deadpan; fields: capturedPiece] And there goes your {capturedPiece}. That was a rather expensive turn of events.
- `minor-lost-actual.ubi.03` [shared; deadpan; fields: capturedPiece] A {capturedPiece} has left the board. I think that deserves slightly more than a shrug.
- `minor-lost-actual.42.ubi.019` [shared; banter] A minor piece has gone missing in the most literal way possible.
- `minor-lost-actual.42.ubi.020` [shared; banter] That piece was not supposed to be a charitable contribution.
- `minor-lost-actual.42.ubi.021` [shared; banter] There goes a piece. I suspect that will be somewhat inconvenient later.
- `minor-lost-actual.42.ubi.022` [shared; banter] A material loss, and not a particularly good bargain.

### `many-good-options` · Many good choices, but not this one

**Eligibility:** At least three distinct legal alternatives other than played move pass same-depth quality threshold; played move meaningfully inferior. Not a unique-move position.
**Modular:** No

**Uninterested**
- `many-good-options.u.01` [shared; minimal] Plenty of better moves.
- `many-good-options.u.02` [shared; minimal] Not the one.
- `many-good-options.u.03` [shared; minimal; fields: best] {best} was better.

**Enthusiastic**
- `many-good-options.e.01` [shared; explanation; fields: best, bestBenefit, goodMoves, move] {move} is the weaker choice here. {goodMoves} all meet the standard needed here, and {best} would {bestBenefit}.

**Analytical**
- `many-good-options.a.01` [shared; analysis; fields: best, bestBenefit, goodMoves, move] At least three alternatives ({goodMoves}) are acceptable; {move} is meaningfully inferior, with {best} achieving {bestBenefit}.

**Uninterested but Interested**
- `many-good-options.ubi.01` [shared; deadpan] Several good choices. How unusually accommodating of the position.

### `winning-routine` · Routine move while winning

**Eligibility:** Before and after, mover is winning by configured reliable outcome band; grade Best/Excellent/Good or routine accurate mate progression; no salient tactic or material event.
**Modular:** No

**Uninterested**
- `winning-routine.u.01` [shared; minimal] Still winning.
- `winning-routine.u.02` [shared; minimal] Carry on.
- `winning-routine.u.03` [shared; minimal] No need to fuss.
- `winning-routine.u.04` [shared; minimal] Fine.
- `winning-routine.u.05` [shared; minimal] On we go.
- `winning-routine.u.06` [shared; minimal; fields: move] {move}. Still ahead.
- `winning-routine.42.u.019` [shared; minimal] Still ahead.
- `winning-routine.42.u.020` [shared; minimal] Keep going.

**Enthusiastic**
- `winning-routine.e.01` [shared; observation; fields: boardAction, move] {move} {boardAction}. Still winning.
- `winning-routine.e.02` [your; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] You're still winning. {move} is fine.
- `winning-routine.e.03` [opponent; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] They're keeping the advantage with {move}.
- `winning-routine.e.04` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] {move}. No need for a grand production when you're ahead.
- `winning-routine.e.05` [shared; observation; fields: playedReason] {playedReason}. Keep it simple.
- `winning-routine.e.06` [shared; observation; fields: boardAction, move] {move} {boardAction}.
- `winning-routine.e.07` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] The advantage is still there. Carry on.
- `winning-routine.e.08` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] {move}. Winning positions occasionally require actual moves.
- `winning-routine.e.09` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] {move}. The advantage remains; no heroics required.
- `winning-routine.42.e.021` [shared; explanation] No need for complications here.
- `winning-routine.42.e.022` [shared; explanation; fields: move] {move} keeps the winning position under control.

**Analytical**
- `winning-routine.a.01` [shared; analysis; fields: move, moverColor, playedAction] {move} {playedAction}; the evaluation remains in the winning band for {moverColor}.
- `winning-routine.42.a.023` [shared; analysis; fields: move] {move} preserves the winning outcome without a significant concession.

**Uninterested but Interested**
- `winning-routine.ubi.01` [shared; deadpan] Still winning. I'm quite happy to watch this without an accompanying lecture.
- `winning-routine.ubi.02` [shared; deadpan] The advantage remains. Nothing particularly dramatic, which is probably for the best.
- `winning-routine.42.ubi.024` [shared; banter] A winning position being played sensibly. I am almost suspicious of how agreeable this is.
- `winning-routine.42.ubi.025` [shared; banter] Still winning. I would quite like us to maintain that arrangement.
- `winning-routine.42.ubi.026` [shared; banter] Good. The advantage is still in existence and I have not had to complain.
- `winning-routine.42.ubi.027` [shared; banter] We are progressing through the winning position without a fresh incident. Long may that continue.
- `winning-routine.42.ubi.028` [shared; banter] That is perfectly fine. A lead does occasionally require moving a piece.
- `winning-routine.42.ubi.029` [shared; banter] The game is still going well. I am enjoying this unfamiliar absence of drama.

### `equal-routine` · Routine move while equal

**Eligibility:** Before and after roughly equal; acceptable grade; stable search; no salient event.
**Modular:** No

**Uninterested**
- `equal-routine.u.01` [shared; minimal] Still level.
- `equal-routine.u.02` [shared; minimal] Nothing much changes.
- `equal-routine.u.03` [shared; minimal] Even.
- `equal-routine.u.04` [shared; minimal] Onward.
- `equal-routine.u.05` [shared; minimal] A move, then.
- `equal-routine.42.u.015` [shared; minimal] Level.
- `equal-routine.42.u.016` [shared; minimal] Still even.
- `equal-routine.42.u.017` [shared; minimal] Fine.

**Enthusiastic**
- `equal-routine.e.01` [shared; observation; fields: boardAction, move] {move} {boardAction}. Still level.
- `equal-routine.e.02` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. Nothing much changes in the balance.
- `equal-routine.e.03` [shared; observation; fields: boardAction] {boardAction}. Plenty of game left.
- `equal-routine.e.04` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] The position remains stubbornly undecided. {move}.
- `equal-routine.e.05` [shared; observation; fields: boardAction, move] {move} {boardAction}.
- `equal-routine.e.06` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] {move}. Neither side has been particularly cooperative about losing.
- `equal-routine.42.e.018` [shared; explanation; fields: move] {move} maintains the balance.
- `equal-routine.42.e.019` [shared; explanation] A sensible move in a balanced position.

**Analytical**
- `equal-routine.a.01` [shared; analysis; fields: move, playedAction] {move} {playedAction}; the position remains approximately equal.
- `equal-routine.42.a.020` [shared; analysis; fields: move] {move} maintains approximate equality.

**Uninterested but Interested**
- `equal-routine.ubi.01` [shared; deadpan] Still level. The plot remains stubbornly undecided.
- `equal-routine.ubi.02` [shared; deadpan] Neither side has pulled away here. I suppose we'll keep watching.
- `equal-routine.42.ubi.021` [shared; banter] Still level. The board appears to have a strong commitment to fairness.
- `equal-routine.42.ubi.022` [shared; banter] Nobody has established a meaningful advantage here. A very democratic arrangement.
- `equal-routine.42.ubi.023` [shared; banter] The position remains balanced. I am waiting patiently for something to upset the arrangement.
- `equal-routine.42.ubi.024` [shared; banter] A perfectly reasonable move in a game which refuses to pick a favourite.
- `equal-routine.42.ubi.025` [shared; banter] Still an even game. I have not yet had to choose a dramatic soundtrack.

### `losing-best` · Best move in a lost position

**Eligibility:** Mover already losing with best play and remains losing; grade Best or Excellent, no stronger story; avoid claiming forced loss on centipawn estimate alone.
**Modular:** No

**Uninterested**
- `losing-best.u.01` [shared; minimal] Still difficult.
- `losing-best.u.02` [shared; minimal] Best resistance.
- `losing-best.u.03` [shared; minimal] Keep going.

**Enthusiastic**
- `losing-best.e.01` [shared; explanation; fields: boardAction, move] {move} {boardAction}. It's still a tough position, but this gives the best resistance.
- `losing-best.e.02` [your; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] Good resistance with {move}. Keep making them work for it.
- `losing-best.e.03` [opponent; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move} is their best resistance here. Don't rush the conversion.

**Analytical**
- `losing-best.a.01` [shared; analysis; fields: move, playedAction] {move} {playedAction}; the losing evaluation persists despite accurate play.

**Uninterested but Interested**
- `losing-best.42.ubi.008` [shared; banter] A good move in a lost position. It is worth giving credit for making the remaining task difficult.
- `losing-best.42.ubi.009` [shared; banter] The best available resistance has been played. The overall situation remains difficult, but that decision was sound.

### `winning-but-error` · Inferior move but still winning

**Eligibility:** Mover remains winning despite meaningful evaluation loss; grade Inaccuracy/Mistake/Blunder as supported; no lost win.
**Modular:** No

**Uninterested**
- `winning-but-error.u.01` [shared; minimal] Still winning, but worse.
- `winning-but-error.u.02` [shared; minimal] A slip while ahead.

**Enthusiastic**
- `winning-but-error.e.01` [shared; explanation; fields: best, bestBenefit, move, reply] {move} gives up some advantage through {reply}. Still winning, but {best} would {bestBenefit}.

**Analytical**
- `winning-but-error.a.01` [shared; analysis; fields: move, reply, replyBenefit] {move} incurs an evaluation loss while retaining a winning band; {reply} would {replyBenefit}.

**Uninterested but Interested**
- `winning-but-error.ubi.01` [your; deadpan] You're still winning, but I would prefer not to test how much of the advantage we can donate.
- `winning-but-error.ubi.02` [opponent; deadpan] They're still ahead despite that error. A little more generosity would be appreciated.
- `winning-but-error.42.ubi.007` [shared; banter] Still winning, despite an error. I would prefer not to conduct further experiments on how much advantage can be lost.
- `winning-but-error.42.ubi.008` [shared; banter] The winning advantage has survived this decision. I hope that does not become an invitation to repeat it.

### `losing-but-error` · Inferior move while already losing

**Eligibility:** Mover was losing, remains losing, and reliable comparison shows a meaningful further loss.
**Modular:** No

**Uninterested**
- `losing-but-error.u.01` [shared; minimal] Makes it harder.
- `losing-but-error.u.02` [shared; minimal] Not helping.

**Enthusiastic**
- `losing-but-error.e.01` [shared; explanation; fields: best, bestBenefit, move, reply, replyAction] {move} makes the defence harder: {reply} {replyAction}. {best} would {bestBenefit}.

**Analytical**
- `losing-but-error.a.01` [shared; analysis; fields: move, moverColor, reply, replyBenefit] Already losing, {moverColor} concedes further advantage with {move}; {reply} would {replyBenefit}.

**Uninterested but Interested**
- `losing-but-error.42.ubi.005` [shared; banter] The position was already difficult and this has not helped. I am struggling to find a positive description of the move.
- `losing-but-error.42.ubi.006` [shared; banter] A difficult position has become worse. That is an unwelcome development, even if it does not change the likely result.

### `quiet-endgame-best` · Quiet accurate endgame move

**Eligibility:** Verified endgame phase; Best/Excellent; no capture, check, promotion, material swing, forced-mate transition or salient motif.
**Modular:** No

**Uninterested**
- `quiet-endgame-best.u.01` [shared; minimal] Yep.
- `quiet-endgame-best.u.02` [shared; minimal] Fine.
- `quiet-endgame-best.u.03` [shared; minimal] That works.
- `quiet-endgame-best.u.04` [shared; minimal] Good. Next.
- `quiet-endgame-best.u.05` [shared; minimal; fields: move] {move}.
- `quiet-endgame-best.u.06` [shared; minimal] Nothing to add.
- `quiet-endgame-best.u.07` [shared; minimal] Pretty straightforward.
- `quiet-endgame-best.u.08` [shared; minimal] Carry on.
- `quiet-endgame-best.42.u.024` [shared; minimal] Endgame.

**Enthusiastic**
- `quiet-endgame-best.e.01` [shared; observation; fields: boardAction, move] {move} {boardAction}. Carry on.
- `quiet-endgame-best.e.02` [shared; observation; fields: playedReason] {playedReason}. Nicely handled.
- `quiet-endgame-best.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] No fireworks. Just {move}.
- `quiet-endgame-best.e.04` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: dest, movingPiece] The {movingPiece} has relocated to {dest}. The endgame continues its thrilling administrative work.
- `quiet-endgame-best.e.05` [shared; observation; fields: dest, move, movingPiece] {move}. The {movingPiece} moves to {dest}.
- `quiet-endgame-best.e.06` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] {move}. A perfectly uneventful endgame turn.
- `quiet-endgame-best.e.07` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] {move}. Some endgame moves are rather less cinematic than others.
- `quiet-endgame-best.e.08` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] {move}. A small item of endgame business.
- `quiet-endgame-best.42.e.025` [shared; explanation] Quiet but accurate.
- `quiet-endgame-best.42.e.026` [shared; explanation; fields: move] {move}. No need for theatrics.
- `quiet-endgame-best.42.e.033` [shared; deadpan; guards: routineNoncritical] Quiet endgame work. Not everything needs a trumpet fanfare.
- `quiet-endgame-best.42.e.034` [shared; deadpan; guards: routineNoncritical] A little endgame housekeeping.
- `quiet-endgame-best.42.e.035` [shared; deadpan; guards: routineNoncritical; fields: move] {move}. The endgame is not obliged to be cinematic.

**Analytical**
- `quiet-endgame-best.a.01` [shared; analysis; fields: move, playedGoal, playedReason] The quiet endgame move {move} achieves {playedGoal}; {playedReason}.
- `quiet-endgame-best.42.a.027` [shared; analysis; fields: move] {move} preserves the assessed endgame outcome.

**Uninterested but Interested**
- `quiet-endgame-best.ubi.01` [shared; deadpan; fields: move] {move}. A very pleasant move for those of us who enjoy watching pieces change addresses.
- `quiet-endgame-best.ubi.02` [shared; deadpan] Not exactly the stuff of a movie trailer, but I am still here.
- `quiet-endgame-best.ubi.03` [shared; deadpan; fields: dest, from, movingPiece] The {movingPiece} has gone from {from} to {dest}. I trust the journey was pleasant.
- `quiet-endgame-best.ubi.04` [shared; deadpan] I'm not going to pretend that every turn is a major cultural event. On we go.
- `quiet-endgame-best.ubi.05` [shared; deadpan] Well, something moved. I was beginning to wonder whether we'd paused the recording.
- `quiet-endgame-best.ubi.06` [shared; deadpan] A modest little chapter in the continuing saga of these thirty-two starting pieces.
- `quiet-endgame-best.42.ubi.028` [shared; banter] Endgame chess. A little less cinematic, but I remain unusually committed to the story.
- `quiet-endgame-best.42.ubi.029` [shared; banter] That was a very ordinary move in a rather important phase of the game.
- `quiet-endgame-best.42.ubi.030` [shared; banter] The pieces are getting fewer and my commentary is somehow not getting any shorter.
- `quiet-endgame-best.42.ubi.031` [shared; banter] A quiet endgame move. We are approaching the part where things hopefully conclude.
- `quiet-endgame-best.42.ubi.032` [shared; banter] No spectacle necessary. We are conducting the final stages of the appointment.

### `check-only` · Ordinary check

**Eligibility:** Selected move gives legal check, not mate; no verified stronger tactic or claim of material gain.
**Modular:** No

**Uninterested**
- `check-only.u.01` [shared; minimal] Check.
- `check-only.u.02` [shared; minimal] King’s in check.
- `check-only.u.03` [shared; minimal] A check, then.

**Enthusiastic**
- `check-only.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move} checks the king.
- `check-only.e.02` [shared; explanation; fields: checkerSquare] Check from {checkerSquare}. Now what's the answer?
- `check-only.e.03` [shared; deadpan; fields: move] The king has received a notification. {move}.
- `check-only.e.04` [shared; deadpan; fields: move] A small interruption to the king's afternoon: {move}.

**Analytical**
- `check-only.a.01` [shared; analysis; fields: checker, checkerSquare, move] {move} gives check by {checker} on {checkerSquare}; no additional tactical gain is established.

**Uninterested but Interested**
- `check-only.ubi.01` [shared; deadpan] Check! The king has been informed of a scheduling problem.
- `check-only.ubi.02` [shared; deadpan; fields: move] {move}. A polite but legally binding request for the king to respond.
- `check-only.42.ubi.011` [shared; banter] Check. The king has received an item marked urgent.
- `check-only.42.ubi.012` [shared; banter] A check! At least the next turn has a clear agenda.

### `check-evasion` · Ordinary legal check evasion

**Eligibility:** Mover was in check and now legally escapes; more than one legal response; no stronger motif.
**Modular:** No

**Uninterested**
- `check-evasion.u.01` [shared; minimal] Out of check.
- `check-evasion.u.02` [shared; minimal] Check dealt with.
- `check-evasion.u.03` [shared; minimal] On we go.

**Enthusiastic**
- `check-evasion.e.01` [shared; explanation; fields: evasionMethod, move] {move} answers the check by {evasionMethod}.
- `check-evasion.e.02` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] Out of check with {move}.
- `check-evasion.e.03` [shared; deadpan; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism.] Check dealt with. Back to our regularly scheduled chess.
- `check-evasion.e.04` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. The king is out of check.

**Analytical**
- `check-evasion.a.01` [shared; analysis; fields: checker, evasionMethod, move] {move} legally resolves the check from {checker} by {evasionMethod}.

**Uninterested but Interested**
- `check-evasion.ubi.01` [shared; deadpan] And the check has been answered. The king can resume its other appointments.
- `check-evasion.ubi.02` [shared; deadpan; fields: move] {move}. That particular check has been dealt with.
- `check-evasion.42.ubi.011` [shared; banter] The check has been dealt with. We may now return to our regularly scheduled chess.
- `check-evasion.42.ubi.012` [shared; banter] The king is no longer in check. An important administrative requirement has been satisfied.

### `rook-won-actual` · Actual uncompensated rook capture

**Eligibility:** Selected move captures enemy rook; verified net rook-value gain without adequate compensation; no equal trade.
**Modular:** No

**Uninterested**
- `rook-won-actual.u.01` [shared; minimal] Rook gone.
- `rook-won-actual.u.02` [shared; minimal] Takes the rook.
- `rook-won-actual.u.03` [shared; minimal] A whole rook.

**Enthusiastic**
- `rook-won-actual.e.01` [shared; explanation; fields: captureSquare, move] {move} wins the rook on {captureSquare}.
- `rook-won-actual.e.02` [your; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] A rook for you! {move}.
- `rook-won-actual.e.03` [opponent; explanation; fields: captureSquare] There goes your rook on {captureSquare}.
- `rook-won-actual.e.04` [shared; deadpan; fields: move] One rook fewer on the board. {move} wins it.
- `rook-won-actual.e.05` [shared; explanation; fields: move, moverColor] {moverColor} picks up the rook with {move}.

**Analytical**
- `rook-won-actual.a.01` [shared; analysis; fields: captureSquare, move, otherColor] {move} captures a rook on {captureSquare} without adequate compensation for {otherColor}.

**Uninterested but Interested**
- `rook-won-actual.42.ubi.010` [shared; banter] A rook has been picked up on rather favourable terms. An excellent bit of board business.
- `rook-won-actual.42.ubi.011` [shared; banter] There goes a rook. A fairly substantial transaction, and a very good one for the capturing side.

### `queen-hang` · Queen left available

**Eligibility:** Selected move allows profitable queen capture or forced queen loss; not yet captured; no adequate compensation.
**Modular:** No

**Uninterested**
- `queen-hang.u.01` [shared; minimal] Queen’s hanging.
- `queen-hang.u.02` [shared; minimal] Watch the queen.
- `queen-hang.u.03` [shared; minimal; fields: captureReply] {captureReply} wins the queen.

**Enthusiastic**
- `queen-hang.e.01` [shared; explanation; fields: captureReply, move, victimSquare] {move} leaves the queen on {victimSquare} hanging to {captureReply}.
- `queen-hang.e.02` [your; explanation; fields: captureReply, move] Your queen! After {move}, they can win it with {captureReply}.
- `queen-hang.e.03` [opponent; explanation; fields: captureReply, victimSquare] Look at {captureReply}. Their queen on {victimSquare} is available.
- `queen-hang.e.04` [your; explanation; fields: captureReply] Before moving, check whether your queen still has protection. {captureReply} wins it here.

**Analytical**
- `queen-hang.a.01` [shared; analysis; fields: captureReply, move] {move} permits uncompensated queen loss through {captureReply}.

**Uninterested but Interested**
- `queen-hang.ubi.01` [your; deadpan] You've left material available to take. I was under the impression we were trying to keep our pieces.
- `queen-hang.ubi.02` [opponent; deadpan] They've left something hanging. Please accept this opportunity before they change their mind.
- `queen-hang.ubi.03` [shared; deadpan; fields: move] {move}. Apparently the protection arrangements were somewhat inadequate.
- `queen-hang.42.ubi.012` [shared; banter] The queen is available to capture. That is a particularly expensive object to leave unattended.
- `queen-hang.42.ubi.013` [shared; banter] A queen has been placed in a vulnerable situation. I have developed a sudden interest in the next move.
- `queen-hang.42.ubi.014` [shared; banter] The queen can be taken. Good grief, that is quite a thing to make available.

### `rook-hang` · Rook left available

**Eligibility:** Selected move allows profitable rook capture; no compensation; not yet captured.
**Modular:** No

**Uninterested**
- `rook-hang.u.01` [shared; minimal] Rook’s hanging.
- `rook-hang.u.02` [shared; minimal] Rook in trouble.

**Enthusiastic**
- `rook-hang.e.01` [shared; explanation; fields: captureReply, move, victimSquare] {move} hangs the rook on {victimSquare} to {captureReply}.
- `rook-hang.e.02` [your; explanation; fields: captureReply, victimSquare] Watch the rook on {victimSquare}. They can win it with {captureReply}.
- `rook-hang.e.03` [opponent; explanation; fields: captureReply, victimSquare] Their rook is hanging on {victimSquare}. {captureReply} wins it.

**Analytical**
- `rook-hang.a.01` [shared; analysis; fields: captureReply, move, victimSquare] After {move}, {captureReply} wins the rook on {victimSquare} without adequate compensation.

**Uninterested but Interested**
- `rook-hang.ubi.01` [your; deadpan] You've left material available to take. I was under the impression we were trying to keep our pieces.
- `rook-hang.ubi.02` [opponent; deadpan] They've left something hanging. Please accept this opportunity before they change their mind.
- `rook-hang.ubi.03` [shared; deadpan; fields: move] {move}. Apparently the protection arrangements were somewhat inadequate.
- `rook-hang.42.ubi.010` [shared; banter] A rook is available to take. That was a very generous arrangement.
- `rook-hang.42.ubi.011` [shared; banter] One of the more expensive pieces has been left with an unfortunate amount of exposure.

### `missed-free-piece` · Missed material win

**Eligibility:** Preferred move wins uncompensated material; selected move fails to retain that opportunity.
**Modular:** No

**Uninterested**
- `missed-free-piece.u.01` [shared; minimal] Missed it.
- `missed-free-piece.u.02` [shared; minimal] There was a chance.
- `missed-free-piece.u.03` [shared; minimal; fields: best] Should’ve played {best}.
- `missed-free-piece.u.04` [shared; minimal] Opportunity gone.
- `missed-free-piece.u.05` [shared; minimal] Ah well.

**Enthusiastic**
- `missed-free-piece.e.01` [shared; explanation; fields: best, bestLine, move, target] {best} could have won {target} through {bestLine}. {move} leaves that material opportunity unused.

**Analytical**
- `missed-free-piece.a.01` [shared; analysis; fields: best, move, target] The legal alternative {best} wins uncompensated {target}; {move} misses the gain.

**Uninterested but Interested**
- `missed-free-piece.ubi.01` [your; deadpan] There was material available for you to take. Instead we have decided to leave it in the shop.
- `missed-free-piece.ubi.02` [your; deadpan; fields: best] {best} would have picked something up. We apparently aren't accepting deliveries today.
- `missed-free-piece.ubi.03` [opponent; deadpan] They could have taken material and didn't. How unexpectedly considerate.

### `mate-still-winning` · Forced mate disappears but mover still winning

**Eligibility:** Before selected move mover had reliable forced mate; after no reliable mate score but position remains winning; no assumption mate impossible.
**Modular:** No

**Uninterested**
- `mate-still-winning.u.01` [shared; minimal] Missed the mate.
- `mate-still-winning.u.02` [shared; minimal] Mate slipped away.
- `mate-still-winning.u.03` [shared; minimal] Could’ve finished it.
- `mate-still-winning.u.04` [shared; minimal; fields: best] {best} was mate.

**Enthusiastic**
- `mate-still-winning.e.01` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] T
- `mate-still-winning.e.02` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] h
- `mate-still-winning.e.03` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] e
- `mate-still-winning.e.04` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.]  
- `mate-still-winning.e.05` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] f
- `mate-still-winning.e.06` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] o
- `mate-still-winning.e.07` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] r
- `mate-still-winning.e.08` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] c
- `mate-still-winning.e.10` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] d
- `mate-still-winning.e.12` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] m
- `mate-still-winning.e.13` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] a
- `mate-still-winning.e.14` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] t
- `mate-still-winning.e.17` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] i
- `mate-still-winning.e.18` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] s
- `mate-still-winning.e.20` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] g
- `mate-still-winning.e.22` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] n
- `mate-still-winning.e.31` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] {
- `mate-still-winning.e.34` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] v
- `mate-still-winning.e.36` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] }
- `mate-still-winning.e.37` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] ,
- `mate-still-winning.e.39` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] b
- `mate-still-winning.e.40` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] u
- `mate-still-winning.e.47` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] w
- `mate-still-winning.e.72` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] .

**Analytical**
- `mate-still-winning.a.01` [shared; analysis; fields: move] After {move}, the prior forced mate is no longer established, but the evaluation remains winning.

**Uninterested but Interested**
- `mate-still-winning.42.ubi.030` [shared; banter] The mate has slipped away, but the winning position has survived. I will accept that compromise for now.
- `mate-still-winning.42.ubi.031` [shared; banter] Not a forced finish anymore, still a good position. I would prefer we do not lose the second part as well.

### `mate-distance-shorter` · Mating route gets shorter

**Eligibility:** Comparable reliable mate scores show a shorter mate for mover after accounting for consumed move; distinguish defender error.
**Modular:** No

**Uninterested**
- `mate-distance-shorter.u.01` [shared; minimal] Quicker finish.
- `mate-distance-shorter.u.02` [shared; minimal] Closer to mate.

**Enthusiastic**
- `mate-distance-shorter.e.01` [shared; explanation; fields: move, playedLine] {move} finds a faster finish than the earlier route. The new line is {playedLine}.

**Analytical**
- `mate-distance-shorter.a.01` [shared; analysis; fields: expectedRootMateDistance, moverColor, playedRootMateDistance] The verified mate distance for {moverColor} shortens from {expectedRootMateDistance} to {playedRootMateDistance}, measured from the same root.

**Uninterested but Interested**
- `mate-distance-shorter.42.ubi.005` [shared; banter] The finish is closer than it was. My closing remarks can move a little further up the agenda.
- `mate-distance-shorter.42.ubi.006` [shared; banter] The mate has become shorter. Finally, a change of schedule I actually approve of.

### `defender-mate-resist` · Best resistance against forced mate

**Eligibility:** Mover faces forced mate before and after; selected move among longest verified legal resistance routes.
**Modular:** No

**Uninterested**
- `defender-mate-resist.u.01` [shared; minimal] Still getting mated.
- `defender-mate-resist.u.02` [shared; minimal] Best resistance.

**Enthusiastic**
- `defender-mate-resist.e.01` [shared; explanation; fields: move, playedAction] {move} {playedAction}. Mate remains forced, but this is among the longest available defences.

**Analytical**
- `defender-mate-resist.a.01` [shared; analysis; fields: afterMateDistance, move, otherColor] {move} provides maximal verified resistance against the forced mate; {otherColor} retains mate in {afterMateDistance}.

**Uninterested but Interested**
- `defender-mate-resist.42.ubi.005` [shared; banter] The position is still lost with best play, but the defence has chosen a good way to make the finish harder.
- `defender-mate-resist.42.ubi.006` [shared; banter] There is still a forced mate against this side. At least the resistance has not made it easier.

### `defender-mate-shortens` · Defender hastens own forced loss

**Eligibility:** Mover faces forced mate and selected move gives attacker shorter mate than best resistance, with comparable distances.
**Modular:** No

**Uninterested**
- `defender-mate-shortens.u.01` [shared; minimal] Mate arrives sooner.
- `defender-mate-shortens.u.02` [shared; minimal] Shorter finish now.

**Enthusiastic**
- `defender-mate-shortens.e.01` [shared; explanation; fields: best, move, reply] {move} allows a quicker finish starting with {reply}. {best} would have offered longer resistance, though not a save.

**Analytical**
- `defender-mate-shortens.a.01` [shared; analysis; fields: best, move, reply] {move} reduces the attacker’s mate distance compared with the best resistance {best}; {reply} starts the shorter line.

### `winning-to-losing` · Winning position becomes losing

**Eligibility:** Reliable outcome flips from mover winning to mover losing; use Catastrophe only under its separate confirmed grade rule.
**Modular:** No

**Uninterested**
- `winning-to-losing.u.01` [shared; minimal] Big swing.
- `winning-to-losing.u.02` [shared; minimal] That changes things.
- `winning-to-losing.u.03` [shared; minimal] Well, that’s costly.

**Enthusiastic**
- `winning-to-losing.e.01` [shared; explanation; fields: move, reply, replyOutcome] {move} turns a winning position into a losing one. The problem is {reply}: {replyOutcome}.

**Analytical**
- `winning-to-losing.a.01` [shared; analysis; fields: move, reply, replyBenefit] The mover-relative outcome changes from winning to losing after {move}; {reply} would {replyBenefit}.

**Uninterested but Interested**
- `winning-to-losing.ubi.01` [your; deadpan] That is a spectacularly unfortunate change of direction. Can we please stop making the position worse?
- `winning-to-losing.ubi.02` [opponent; deadpan] Their position has gone rather dramatically downhill. I am finding this game considerably more enjoyable.
- `winning-to-losing.42.ubi.008` [shared; banter] From winning to losing in a single decision. That is an extraordinarily unwelcome plot twist.
- `winning-to-losing.42.ubi.009` [shared; banter] A winning position has turned into a losing one. I have no positive spin prepared for this.

### `equal-to-losing` · Equal position becomes losing

**Eligibility:** Reliable evaluation changes from equal to mover losing; no required mate proof.
**Modular:** No

**Uninterested**
- `equal-to-losing.u.01` [shared; minimal] Big swing.
- `equal-to-losing.u.02` [shared; minimal] That changes things.
- `equal-to-losing.u.03` [shared; minimal] Well, that’s costly.

**Enthusiastic**
- `equal-to-losing.e.01` [shared; explanation; fields: best, bestBenefit, move, reply, replyBenefit] {move} breaks the balance. {reply} would {replyBenefit}; {best} would {bestBenefit}.

**Analytical**
- `equal-to-losing.a.01` [shared; analysis; fields: moverColor, reply, replyBenefit] The position changes from approximately equal to losing for {moverColor}; {reply} would {replyBenefit}.

**Uninterested but Interested**
- `equal-to-losing.ubi.01` [your; deadpan] That is a spectacularly unfortunate change of direction. Can we please stop making the position worse?
- `equal-to-losing.ubi.02` [opponent; deadpan] Their position has gone rather dramatically downhill. I am finding this game considerably more enjoyable.

### `losing-to-equal` · Losing position recovers to equal

**Eligibility:** The mover was losing before the preceding opponent error; that error creates an equalising resource and selected move successfully exploits it, retaining equality. Do not attribute the entire swing to the selected move.
**Modular:** No

**Uninterested**
- `losing-to-equal.u.01` [shared; minimal] Back in it.
- `losing-to-equal.u.02` [shared; minimal] Nice save.
- `losing-to-equal.u.03` [shared; minimal] Level again.

**Enthusiastic**
- `losing-to-equal.e.01` [shared; explanation; fields: move, playedMethod, previousMove] {previousMove} offered a way back into the game, and {move} takes it by {playedMethod}. The position is level again.

**Analytical**
- `losing-to-equal.a.01` [shared; analysis; fields: move, playedMethod, previousMove] After {previousMove} created an equalising resource, {move} retains equality by {playedMethod}.

**Uninterested but Interested**
- `losing-to-equal.ubi.01` [shared; deadpan] Well, the story has certainly changed. I was not expecting that development.
- `losing-to-equal.ubi.02` [shared; deadpan] Quite a change of fortune there. Suddenly I'm paying a lot more attention.
- `losing-to-equal.42.ubi.008` [shared; banter] We have a level position again! That is a surprisingly pleasant change of circumstances.
- `losing-to-equal.42.ubi.009` [shared; banter] A losing position has found its way back to equality. Now this game is interesting again.

### `losing-to-winning` · Losing position becomes winning

**Eligibility:** The mover was losing before the preceding opponent error; that error creates a winning chance and selected move successfully exploits it. Confirm winning evaluation after selected move. Attribute the initial swing to the previous error, not the selected reply.
**Modular:** No

**Uninterested**
- `losing-to-winning.u.01` [shared; minimal] Quite a turnaround.
- `losing-to-winning.u.02` [shared; minimal] Now winning.
- `losing-to-winning.u.03` [shared; minimal] Things have changed.

**Enthusiastic**
- `losing-to-winning.e.01` [shared; explanation; fields: move, playedReason, previousMove] {previousMove} changed the game, and {move} capitalises on it: {playedReason}. The former losing side now has the winning edge.

**Analytical**
- `losing-to-winning.a.01` [shared; analysis; fields: move, moverColor, previousMove] {previousMove} created the winning resource; {move} exploits it, retaining a winning evaluation for {moverColor}.

**Uninterested but Interested**
- `losing-to-winning.ubi.01` [shared; deadpan] Well, the story has certainly changed. I was not expecting that development.
- `losing-to-winning.ubi.02` [shared; deadpan] Quite a change of fortune there. Suddenly I'm paying a lot more attention.
- `losing-to-winning.42.ubi.008` [shared; banter] From losing to winning. Well, the plot has become considerably more entertaining.
- `losing-to-winning.42.ubi.009` [shared; banter] That is quite a reversal of fortune. The board has changed its preferred ending.

### `opening-exit` · First move outside opening book

**Eligibility:** Book matched previous position/moves; selected legal move not in configured book; not inherently inaccurate.
**Modular:** No

**Uninterested**
- `opening-exit.u.01` [shared; minimal] Out of book.
- `opening-exit.u.02` [shared; minimal] Theory ends here.
- `opening-exit.u.03` [shared; minimal] On our own now.

**Enthusiastic**
- `opening-exit.e.01` [shared; observation; fields: boardAction, move] {move} takes us out of the opening book. {boardAction}.
- `opening-exit.e.02` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] The book closes here. {move}.
- `opening-exit.e.03` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. We're out of theory now; let's see what the position offers.

**Analytical**
- `opening-exit.a.01` [shared; analysis; fields: boardAction, move] {move} is outside the matched opening-book continuation; it {boardAction}.

### `promotion-quiet` · Routine safe promotion

**Eligibility:** Actual promotion, no immediate mate, decisive newly created threat or material loss; chosen piece supported by evaluation.
**Modular:** No

**Uninterested**
- `promotion-quiet.u.01` [shared; minimal] Promotes.
- `promotion-quiet.u.02` [shared; minimal; fields: promotionPiece] New {promotionPiece}.
- `promotion-quiet.u.03` [shared; minimal] Pawn’s made it.

**Enthusiastic**
- `promotion-quiet.e.01` [shared; explanation; fields: dest, promotionPiece] A new {promotionPiece} on {dest}.
- `promotion-quiet.e.02` [shared; explanation; fields: from, move] The pawn on {from} has made it: {move}.
- `promotion-quiet.e.03` [shared; deadpan; fields: dest, promotionPiece] The pawn has earned a promotion. A {promotionPiece} on {dest}.

**Analytical**
- `promotion-quiet.a.01` [shared; analysis; fields: dest, move, promotionPiece] {move} promotes the pawn to a {promotionPiece} on {dest}.

**Uninterested but Interested**
- `promotion-quiet.ubi.01` [shared; deadpan] Promotion! A pawn has received a rather significant career upgrade.
- `promotion-quiet.ubi.02` [shared; deadpan; fields: promotionPiece] From pawn to {promotionPiece}. An impressive career trajectory, frankly.
- `promotion-quiet.ubi.03` [shared; deadpan] A promotion on the board. Finally, some good news for the pawn industry.

### `safe-trade-while-ahead` · Even exchange with advantage preserved

**Eligibility:** Even material exchange confirmed; mover winning before and after; simplifies without conceding relevant advantage.
**Modular:** No

**Uninterested**
- `safe-trade-while-ahead.u.01` [shared; minimal] Simplifies.
- `safe-trade-while-ahead.u.02` [shared; minimal] Trading down.
- `safe-trade-while-ahead.u.03` [shared; minimal] Less to deal with.

**Enthusiastic**
- `safe-trade-while-ahead.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] An even exchange with {move}, keeping the winning advantage.
- `safe-trade-while-ahead.e.02` [shared; explanation; fields: move, tradeLine] {move} starts the trade {tradeLine}. Less material, same winning advantage.

**Analytical**
- `safe-trade-while-ahead.a.01` [shared; analysis; fields: move, tradeLine] The exchange {tradeLine} initiated by {move} is materially even and retains the winning evaluation.

**Uninterested but Interested**
- `safe-trade-while-ahead.42.ubi.007` [shared; banter] An exchange while ahead, with the advantage still intact. A nicely uneventful transaction.
- `safe-trade-while-ahead.42.ubi.008` [shared; banter] Material has come off and the winning position remains. A useful kind of simplification.

### `ordinary-recapture` · Ordinary recapture

**Eligibility:** Selected move recaptures on same square as previous capture; no special tactic or net-material assertion unless verified.
**Modular:** No

**Uninterested**
- `ordinary-recapture.u.01` [shared; minimal] Takes back.
- `ordinary-recapture.u.02` [shared; minimal] Recapture.
- `ordinary-recapture.u.03` [shared; minimal] Back it comes.
- `ordinary-recapture.42.u.013` [shared; minimal] Recaptured.
- `ordinary-recapture.42.u.014` [shared; minimal] Back again.

**Enthusiastic**
- `ordinary-recapture.e.01` [shared; observation; fields: captureSquare, move] {move} takes back on {captureSquare}.
- `ordinary-recapture.e.02` [shared; observation; fields: captureSquare] Recapture on {captureSquare}. On we go.
- `ordinary-recapture.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: captureSquare, move] And back comes the material. {move} recaptures on {captureSquare}.
- `ordinary-recapture.e.04` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. A straightforward recapture.
- `ordinary-recapture.e.05` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Routine recapture; no significant material loss or tactical surprise.; fields: move] {move}. Apparently we’re exchanging things today.
- `ordinary-recapture.e.06` [shared; observation; fields: captureSquare] Takes back on {captureSquare}; the same square as before.
- `ordinary-recapture.42.e.015` [shared; explanation; fields: move] Recapture with {move}.
- `ordinary-recapture.42.e.016` [shared; explanation] The exchange continues.

**Analytical**
- `ordinary-recapture.a.01` [shared; analysis; fields: captureSquare, capturedTarget, move] {move} recaptures {capturedTarget} on the previous capture square, {captureSquare}.
- `ordinary-recapture.42.a.017` [shared; analysis; fields: dest, move] {move} recaptures on {dest}.

**Uninterested but Interested**
- `ordinary-recapture.ubi.01` [shared; deadpan] A trade. The pieces have agreed to leave together. How civilised.
- `ordinary-recapture.ubi.02` [shared; deadpan] Well, a piece comes off and another goes with it. Back to the game, then.
- `ordinary-recapture.42.ubi.018` [shared; banter] One piece goes, another piece is taken in return. The exchange department is functioning.
- `ordinary-recapture.42.ubi.019` [shared; banter] A recapture. There is an agreeable symmetry to that transaction.
- `ordinary-recapture.42.ubi.020` [shared; banter] That capture has received a prompt response. Fair enough.
- `ordinary-recapture.42.ubi.021` [shared; banter] A fairly standard bit of board accounting. I am not opening a spreadsheet for it.

### `only-good-not-forced` · Only strong move found, not only legal

**Eligibility:** At least two legal moves; exactly one passes quality threshold among exhaustive or adequately proven candidates; do not claim forced win/draw unless verified.
**Modular:** No

**Uninterested**
- `only-good-not-forced.u.01` [shared; minimal] Only good move.
- `only-good-not-forced.u.02` [shared; minimal; fields: move] {move}. Only one that works.
- `only-good-not-forced.u.03` [shared; minimal] Had to find that.
- `only-good-not-forced.u.04` [shared; minimal] Good find.

**Enthusiastic**
- `only-good-not-forced.e.01` [shared; explanation; fields: badAlternative, badOutcome, move] {move} is the only good move here. {badAlternative} would allow {badOutcome}.
- `only-good-not-forced.e.02` [shared; explanation; fields: move, playedReason] Other moves are legal, but only {move} works. {playedReason}.

**Analytical**
- `only-good-not-forced.a.01` [shared; analysis; fields: badAlternative, badReason, move] Among the verified legal alternatives, only {move} is acceptable; {badAlternative} fails because {badReason}.

**Uninterested but Interested**
- `only-good-not-forced.42.ubi.008` [shared; banter] There was only one good option and it has been found. I am delighted to avoid the alternatives.
- `only-good-not-forced.42.ubi.009` [shared; banter] A very narrow set of useful choices. Fortunately, the right one is on the board.

### `quiet-defence` · Quiet defensive move

**Eligibility:** Verified defensive purpose without forcing check/capture; no unsupported claim of unique move.
**Modular:** No

**Uninterested**
- `quiet-defence.u.01` [shared; minimal] Stops the threat.
- `quiet-defence.u.02` [shared; minimal] That’ll defend it.
- `quiet-defence.u.03` [shared; minimal] Danger dealt with.

**Enthusiastic**
- `quiet-defence.e.01` [shared; explanation; fields: move, oldThreat, playedMethod] {move} isn't a check or capture, but it stops {oldThreat} by {playedMethod}.

**Analytical**
- `quiet-defence.a.01` [shared; analysis; fields: move, oldThreat, playedReason] The quiet defensive move {move} prevents {oldThreat}; {playedReason}.

**Uninterested but Interested**
- `quiet-defence.42.ubi.006` [shared; banter] A quiet move has addressed a defensive problem. Very tidy, without the unnecessary drama.
- `quiet-defence.42.ubi.007` [shared; banter] No big spectacle, just a sensible response to the actual threat. I approve.

### `resignation` · Game ends by resignation

**Eligibility:** PGN termination explicitly confirms resigning side; selected move is final recorded move; identify actual resigning player, not inferred from eval. The resigning side need not be the last mover.
**Modular:** No

**Uninterested**
- `resignation.u.01` [shared; minimal; fields: resigningColor] {resigningColor} resigned.
- `resignation.u.02` [shared; minimal; fields: resigningColor] That’s that. {resigningColor} resigned.
- `resignation.u.03` [shared; minimal] Game over. Resignation.

**Enthusiastic**
- `resignation.e.01` [shared; explanation; fields: move, resigningColor] {move} is where the game ends. {resigningColor} resigns.
- `resignation.e.02` [shared; explanation; fields: move, resigningColor] And that is the last move: {move}. {resigningColor} resigned.
- `resignation.e.03` [shared; explanation; fields: finalContext, move, resigningColor] {resigningColor} resigned after {move}. {finalContext}.

**Analytical**
- `resignation.a.01` [shared; analysis; fields: move, resigningColor, result] The game terminates by resignation of {resigningColor} after {move}; result {result}.

**Uninterested but Interested**
- `resignation.ubi.01` [shared; deadpan; fields: resigningColor] {resigningColor} resigns. Well, somebody has decided they've had quite enough chess for one day.
- `resignation.ubi.02` [shared; deadpan; fields: resigningColor] And that's the end: {resigningColor} has resigned. No further board drama required.

### `grade-only-brilliant` · Brilliant without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-brilliant.u.01` [shared; minimal] Nice.
- `grade-only-brilliant.u.02` [shared; minimal] Fancy.
- `grade-only-brilliant.u.03` [shared; minimal] Quite a move.
- `grade-only-brilliant.u.04` [shared; minimal] Not bad at all.
- `grade-only-brilliant.u.05` [shared; minimal] Well found.
- `grade-only-brilliant.u.06` [shared; minimal; fields: move] {move}. Interesting.
- `grade-only-brilliant.42.u.017` [shared; minimal] Lovely.
- `grade-only-brilliant.42.u.018` [shared; minimal] Some move.
- `grade-only-brilliant.42.u.019` [shared; minimal] Fancy that.
- `grade-only-brilliant.42.u.020` [shared; minimal] Very good.

**Enthusiastic**
- `grade-only-brilliant.e.01` [shared; reaction; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation., Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] What a find, {move}!
- `grade-only-brilliant.e.02` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: boardAction, move] {move} {boardAction}. That deserves a second look.
- `grade-only-brilliant.42.e.021` [shared; explanation; fields: move] What a find! {move} is worth a second look.
- `grade-only-brilliant.42.e.022` [shared; explanation] That’s a lovely move to have found.
- `grade-only-brilliant.42.e.023` [shared; explanation; fields: move] Excellent work on {move}.

**Analytical**
- `grade-only-brilliant.a.01` [shared; analysis; fields: boardAction, move] {move} {boardAction}; Brilliant classification, mechanism unconfirmed.
- `grade-only-brilliant.42.a.024` [shared; analysis; fields: move] {move} is an exceptional move; a concrete explanation is unavailable.

**Uninterested but Interested**
- `grade-only-brilliant.ubi.01` [your; deadpan] Brilliant! I don't know what it does, but it was really good!
- `grade-only-brilliant.ubi.02` [opponent; deadpan] Brilliant from them. That's inconvenient. I was hoping they'd be less talented today.
- `grade-only-brilliant.ubi.03` [shared; deadpan; fields: move] {move}! Apparently something absolutely wonderful has happened. Excellent.
- `grade-only-brilliant.ubi.04` [your; deadpan] Look at you! A brilliant move! I shall be taking absolutely none of the credit. Well, perhaps a little.
- `grade-only-brilliant.ubi.05` [opponent; deadpan] Well, that was spectacular. Could they kindly do something less impressive next time?
- `grade-only-brilliant.ubi.06` [your; deadpan] That gets an exclamation mark from me. Several, actually. I don't have a technical explanation, but I'm delighted.
- `grade-only-brilliant.ubi.07` [shared; deadpan] A brilliant move. I intend to enjoy it without turning this into a seminar.
- `grade-only-brilliant.42.ubi.025` [shared; banter] Brilliant! I have no intention of explaining it, but I am thoroughly impressed.
- `grade-only-brilliant.42.ubi.026` [shared; banter] Look at that! I would love to pretend I saw it coming.
- `grade-only-brilliant.42.ubi.027` [shared; banter] That was brilliant. My contribution to the analysis is going to be vigorous approval.
- `grade-only-brilliant.42.ubi.028` [shared; banter] A brilliant move! I am temporarily very optimistic about this game.
- `grade-only-brilliant.42.ubi.029` [shared; banter] Well, that deserves a little ceremony. I wasn't expecting something quite that good.
- `grade-only-brilliant.42.ubi.030` [shared; banter; fields: move] {move}! I have no idea what inspired it, but I am delighted by the result.
- `grade-only-brilliant.42.ubi.031` [shared; banter] Brilliant! Finally, something to interrupt my extremely comfortable sitting position.
- `grade-only-brilliant.42.ubi.032` [shared; banter] What a move. I may have to revise my expectations upwards.
- `grade-only-brilliant.42.ubi.033` [shared; banter] That was excellent viewing. The explanation can be somebody else's problem.
- `grade-only-brilliant.42.ubi.034` [shared; banter] A brilliant move, no less. Please remember this feeling for the next difficult decision.
- `grade-only-brilliant.42.ubi.035` [opponent; banter] Brilliant from them! I am annoyed on your behalf and impressed on mine.
- `grade-only-brilliant.42.ubi.036` [opponent; banter] That is a brilliant move from the other side. I was hoping they would not be quite so good at this.
- `grade-only-brilliant.42.ubi.037` [opponent; banter] Credit where it is due. They have made this game considerably more interesting.

### `grade-only-great` · Great without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-great.u.01` [shared; minimal] Good find.
- `grade-only-great.u.02` [shared; minimal] Nice one.
- `grade-only-great.u.03` [shared; minimal] That was important.
- `grade-only-great.u.04` [shared; minimal] Well spotted.
- `grade-only-great.u.05` [shared; minimal; fields: move] {move}. Good.
- `grade-only-great.42.u.014` [shared; minimal] Great.
- `grade-only-great.42.u.015` [shared; minimal] Important one.

**Enthusiastic**
- `grade-only-great.e.01` [shared; reaction; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation., Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] Nice find! {move}.
- `grade-only-great.e.02` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: boardAction, move] {move} {boardAction}. A particularly important choice.
- `grade-only-great.42.e.016` [shared; explanation; fields: move] Great find with {move}.
- `grade-only-great.42.e.017` [shared; explanation] A really important move to get right.
- `grade-only-great.42.e.018` [shared; explanation] Nicely spotted!

**Analytical**
- `grade-only-great.a.02` [shared; analysis; fields: boardAction, move] {move} {boardAction}; Great classification. Neither a causal explanation nor uniqueness is established.
- `grade-only-great.42.a.019` [shared; analysis; fields: move] {move} is a high-impact accurate decision; uniqueness is not established.
- `grade-only-great.42.a.020` [shared; analysis] The move is strong, though a more specific mechanism is not available.

**Uninterested but Interested**
- `grade-only-great.ubi.01` [your; deadpan] Great move! See, this is why I haven't given up on this game.
- `grade-only-great.ubi.02` [opponent; deadpan] That's great from them. Unfortunately, their success is not particularly convenient for us.
- `grade-only-great.ubi.03` [shared; deadpan; fields: move] {move}! Something rather important has gone right. I'm happy to leave it there.
- `grade-only-great.ubi.04` [your; deadpan] Now that's more like it. Can we have a few more of those, please?
- `grade-only-great.ubi.05` [opponent; deadpan] Well played by them. I was rather enjoying the possibility of them getting it wrong.
- `grade-only-great.42.ubi.021` [shared; banter] That is a great move! I am delighted, and I will not be asking for a detailed explanation.
- `grade-only-great.42.ubi.022` [shared; banter] Excellent. I was beginning to wonder if this game was going to give me anything to celebrate.
- `grade-only-great.42.ubi.023` [shared; banter] What a decision! That has improved my mood considerably.
- `grade-only-great.42.ubi.024` [shared; banter] Great move. We should probably put that somewhere safe before the game gets complicated again.
- `grade-only-great.42.ubi.025` [shared; banter] That was a very good bit of chess. I am happy to offer absolutely no further insight.
- `grade-only-great.42.ubi.026` [shared; banter] I approve of that one rather strongly. No follow-up questions, please.
- `grade-only-great.42.ubi.027` [shared; banter] Now there is a move worth making a little fuss about.
- `grade-only-great.42.ubi.028` [shared; banter] Lovely. Can we have a few more decisions of that general standard?
- `grade-only-great.42.ubi.029` [opponent; banter] They found a great move. I would have been delighted if that had been ours.
- `grade-only-great.42.ubi.030` [opponent; banter] A great decision from them. Unhelpful, but I do admire the quality.

### `grade-only-best` · Best without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-best.u.01` [shared; minimal] Yep.
- `grade-only-best.u.02` [shared; minimal] Fine.
- `grade-only-best.u.03` [shared; minimal] That works.
- `grade-only-best.u.04` [shared; minimal] Good. Next.
- `grade-only-best.u.05` [shared; minimal; fields: move] {move}.
- `grade-only-best.u.06` [shared; minimal] Nothing to add.
- `grade-only-best.u.07` [shared; minimal] Pretty straightforward.
- `grade-only-best.u.08` [shared; minimal] Carry on.
- `grade-only-best.42.u.019` [shared; minimal] Correct.
- `grade-only-best.42.u.020` [shared; minimal] Good.
- `grade-only-best.42.u.021` [shared; minimal] That'll do.
- `grade-only-best.42.u.022` [shared; minimal] Fine by me.

**Enthusiastic**
- `grade-only-best.e.01` [shared; reaction; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation., Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. Good choice.
- `grade-only-best.e.02` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: boardAction, move] {move} {boardAction}.
- `grade-only-best.e.03` [shared; reaction; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation., Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] Yep, {move} works.
- `grade-only-best.42.e.023` [shared; explanation; fields: move] Good choice with {move}.
- `grade-only-best.42.e.024` [shared; explanation] Nicely played.
- `grade-only-best.42.e.025` [shared; explanation] No need to overcomplicate that one.
- `grade-only-best.42.e.041` [shared; deadpan; guards: routineNoncritical] No fireworks required.
- `grade-only-best.42.e.042` [shared; deadpan; guards: routineNoncritical] A nice ordinary move. Lovely.

**Analytical**
- `grade-only-best.a.01` [shared; analysis; fields: boardAction, move] {move} {boardAction}; classified Best.
- `grade-only-best.42.a.026` [shared; analysis; fields: move] {move} is among the strongest choices; no further specific mechanism is established.

**Uninterested but Interested**
- `grade-only-best.ubi.01` [your; deadpan] Yes! That's the move. I have no desire to complicate this lovely moment with an explanation.
- `grade-only-best.ubi.02` [opponent; deadpan] Good move from them. Well, fine. We can't have everything.
- `grade-only-best.ubi.03` [shared; deadpan; fields: move] {move}. Very nice indeed. Shall we see what happens next?
- `grade-only-best.ubi.04` [your; deadpan] I like that. Not enough to write an essay about it, but I like it.
- `grade-only-best.ubi.05` [shared; deadpan] Excellent business. A perfectly agreeable turn of events.
- `grade-only-best.ubi.06` [your; deadpan] Correct! No need to summon a committee about it.
- `grade-only-best.42.ubi.027` [shared; banter] Excellent, a completely sensible decision. I have very little to complain about, which is a pleasant change.
- `grade-only-best.42.ubi.028` [shared; banter] Best move. It is nice to have one of those without a whole dramatic incident attached.
- `grade-only-best.42.ubi.029` [shared; banter] I like that decision. I will not be putting together a presentation on the subject.
- `grade-only-best.42.ubi.030` [shared; banter] Very nice. I shall enjoy this brief period of not having any concerns.
- `grade-only-best.42.ubi.031` [shared; banter] That was the right move. There, that is the entire lecture.
- `grade-only-best.42.ubi.032` [shared; banter] Good! We have achieved accuracy and I have achieved a moment of contentment.
- `grade-only-best.42.ubi.033` [shared; banter] I was prepared to offer an opinion. Fortunately it is a positive one.
- `grade-only-best.42.ubi.034` [shared; banter] That one can stay exactly where it is. No complaints from this department.
- `grade-only-best.42.ubi.035` [shared; banter] Well played. Apparently the board and I are getting along today.
- `grade-only-best.42.ubi.036` [shared; banter] A proper move. I do enjoy when the proceedings make sense.
- `grade-only-best.42.ubi.037` [shared; banter] That is a nice bit of chess. I refuse to ruin the moment with a lengthy explanation.
- `grade-only-best.42.ubi.038` [shared; banter] Right move, no fuss. My favourite sort of paperwork.
- `grade-only-best.42.ubi.039` [opponent; banter] They have found the best move. Inconsiderately competent of them.
- `grade-only-best.42.ubi.040` [opponent; banter] No complaints about their chess. Several complaints about how inconvenient it is for us.

### `grade-only-excellent` · Excellent without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-excellent.u.01` [shared; minimal] Not bad.
- `grade-only-excellent.u.02` [shared; minimal] Pretty good.
- `grade-only-excellent.u.03` [shared; minimal] Close enough.
- `grade-only-excellent.u.04` [shared; minimal] That’ll do nicely.
- `grade-only-excellent.u.05` [shared; minimal; fields: move] {move}. Fine.
- `grade-only-excellent.42.u.014` [shared; minimal] Almost.
- `grade-only-excellent.42.u.015` [shared; minimal] Very nice.

**Enthusiastic**
- `grade-only-excellent.e.01` [shared; reaction; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation., Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. Nicely played.
- `grade-only-excellent.e.02` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: boardAction, move] {move} {boardAction}. Very close to best.
- `grade-only-excellent.e.03` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established., Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: best, move] {move} is fine. {best} is a little stronger.
- `grade-only-excellent.42.e.016` [shared; explanation; fields: move] {move} is a strong choice.
- `grade-only-excellent.42.e.017` [shared; explanation] Excellent play. Keep going.

**Analytical**
- `grade-only-excellent.a.02` [shared; analysis; fields: boardAction, move] {move} {boardAction}; classified Excellent.
- `grade-only-excellent.42.a.018` [shared; analysis; fields: move] {move} is a strong move with a modest improvement available; no verified mechanism for that improvement.

**Uninterested but Interested**
- `grade-only-excellent.ubi.01` [your; deadpan] Excellent! We can have a small celebration and get on with our lives.
- `grade-only-excellent.ubi.02` [opponent; deadpan] They've played that rather well. I suppose we have to acknowledge these things.
- `grade-only-excellent.ubi.03` [shared; deadpan; fields: move] {move}. Lovely. I'm not going to ruin it by being pedantic.
- `grade-only-excellent.ubi.04` [your; deadpan] That's very good. I'm not handing out extra homework over this one.
- `grade-only-excellent.42.ubi.019` [shared; banter] Excellent! I am not going to spend the rest of the evening looking for a microscopic improvement.
- `grade-only-excellent.42.ubi.020` [shared; banter] Very good indeed. That is more than sufficient for my current level of ambition.
- `grade-only-excellent.42.ubi.021` [shared; banter] Almost the best move. I am prepared to be completely normal about this.
- `grade-only-excellent.42.ubi.022` [shared; banter] That is a very respectable decision. No need to arrange a press conference over the tiny difference.
- `grade-only-excellent.42.ubi.023` [shared; banter] Excellent chess. My standards have been met and I can return to sitting comfortably.
- `grade-only-excellent.42.ubi.024` [shared; banter] I am quite happy with that. We do not need to conduct a parliamentary inquiry into the alternative.

### `grade-only-good` · Good without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-good.u.01` [shared; minimal] It’ll do.
- `grade-only-good.u.02` [shared; minimal] Decent.
- `grade-only-good.u.03` [shared; minimal] Could be worse.
- `grade-only-good.u.04` [shared; minimal] Fine, I suppose.
- `grade-only-good.u.05` [shared; minimal] Reasonable.
- `grade-only-good.42.u.014` [shared; minimal] Okay.
- `grade-only-good.42.u.015` [shared; minimal] Fine.
- `grade-only-good.42.u.016` [shared; minimal] Fair.

**Enthusiastic**
- `grade-only-good.e.01` [shared; reaction; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation., Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. That’ll do.
- `grade-only-good.e.02` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: boardAction, move] {move} {boardAction}.
- `grade-only-good.e.03` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established., Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: best, move] {move} works, though I’d look at {best}.
- `grade-only-good.42.e.017` [shared; explanation; fields: move] {move} is reasonable, though there’s room to improve.
- `grade-only-good.42.e.018` [shared; explanation] That’s workable. On we go.

**Analytical**
- `grade-only-good.a.02` [shared; analysis; fields: boardAction, move] {move} {boardAction}; classified Good.
- `grade-only-good.42.a.019` [shared; analysis; fields: move] {move} remains viable, although a stronger choice exists; a specific reason is not established.

**Uninterested but Interested**
- `grade-only-good.ubi.01` [shared; deadpan] Well, that's perfectly respectable. Nobody needs to write to management.
- `grade-only-good.ubi.02` [your; deadpan] Not bad at all. I'm enjoying the fact that I have very little to complain about.
- `grade-only-good.ubi.03` [opponent; deadpan] A decent move from them. I was hoping for something a little more entertaining.
- `grade-only-good.ubi.04` [shared; deadpan; fields: move] {move}. Fine by me. I have no plans to hold a press conference about it.
- `grade-only-good.42.ubi.020` [shared; banter] A good move. Not a masterpiece, not a national emergency. Lovely.
- `grade-only-good.42.ubi.021` [shared; banter] That is an entirely acceptable use of a turn. I have no strong feelings either way.
- `grade-only-good.42.ubi.022` [shared; banter] Good enough for me. Admittedly my standards for the amount of effort I put into explaining this are fairly low.
- `grade-only-good.42.ubi.023` [shared; banter] A respectable bit of chess. I shall refrain from requesting a commemorative plaque.
- `grade-only-good.42.ubi.024` [shared; banter] Fine! It has not made the situation dramatically worse, and I appreciate that.
- `grade-only-good.42.ubi.025` [shared; banter] A perfectly ordinary good move. I was promised chess and that is precisely what I have received.
- `grade-only-good.42.ubi.026` [shared; banter] That will do. We can postpone the inevitable excitement until another turn.
- `grade-only-good.42.ubi.027` [shared; banter] Not the best thing that has ever happened on this board, but certainly not the worst.

### `grade-only-book` · Book without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-book.u.01` [shared; minimal] Still book.
- `grade-only-book.u.02` [shared; minimal] Standard stuff.
- `grade-only-book.u.03` [shared; minimal] Theory.
- `grade-only-book.u.04` [shared; minimal] Familiar territory.
- `grade-only-book.u.05` [shared; minimal] Nothing new yet.
- `grade-only-book.42.u.013` [shared; minimal] Book.
- `grade-only-book.42.u.014` [shared; minimal] Standard.
- `grade-only-book.42.u.015` [shared; minimal] As expected.

**Enthusiastic**
- `grade-only-book.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. Still in the book.
- `grade-only-book.e.02` [shared; explanation; fields: boardAction, move] {move} {boardAction}. A familiar opening move.
- `grade-only-book.42.e.016` [shared; explanation; fields: move] {move} is established opening theory.
- `grade-only-book.42.e.017` [shared; explanation] A familiar opening choice.

**Analytical**
- `grade-only-book.a.01` [shared; analysis; fields: boardAction, move] {move} {boardAction}; verified book entry.
- `grade-only-book.42.a.018` [shared; analysis; fields: move] {move} is a recognised opening-book move.

**Uninterested but Interested**
- `grade-only-book.ubi.01` [shared; deadpan] We're still following opening theory. Wonderful. Somebody else has done the thinking for us.
- `grade-only-book.ubi.02` [shared; deadpan; fields: move] {move}. Apparently this is a very established way to spend a turn.
- `grade-only-book.ubi.03` [shared; deadpan] The book has spoken. I'm quite happy to let it do the talking.
- `grade-only-book.ubi.04` [shared; deadpan] Standard opening stuff. I'll be considerably more interested when something unexpected happens.
- `grade-only-book.42.ubi.019` [shared; banter] We are still in the book. I do appreciate having somebody else prepare the agenda.
- `grade-only-book.42.ubi.020` [shared; banter] A book move! Nothing scandalous has happened to opening theory today.
- `grade-only-book.42.ubi.021` [shared; banter] Very good. The opening has been given a reassuring amount of prior notice.
- `grade-only-book.42.ubi.022` [shared; banter] Still following the script. I have no objections to a predictable first act.
- `grade-only-book.42.ubi.023` [shared; banter] A familiar opening move. The drama can start when it is ready.
- `grade-only-book.42.ubi.024` [shared; banter] This has been done before. Excellent news for anyone who dislikes surprises.

### `grade-only-forced` · Forced without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-forced.u.01` [shared; minimal] Had to.
- `grade-only-forced.u.02` [shared; minimal] Only legal move.
- `grade-only-forced.u.03` [shared; minimal] One option.
- `grade-only-forced.u.04` [shared; minimal; fields: move] {move}. Compulsory.
- `grade-only-forced.u.05` [shared; minimal] Not much choice.
- `grade-only-forced.42.u.013` [shared; minimal] Only move.
- `grade-only-forced.42.u.014` [shared; minimal] Compulsory.
- `grade-only-forced.42.u.015` [shared; minimal] No choice.

**Enthusiastic**
- `grade-only-forced.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. Only legal move.
- `grade-only-forced.e.02` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] Nothing else is legal here. {move}.
- `grade-only-forced.42.e.016` [shared; explanation; fields: move] {move} is the only legal move.
- `grade-only-forced.42.e.017` [shared; explanation] No decision to make on that one.

**Analytical**
- `grade-only-forced.a.01` [shared; analysis; fields: move] The legal move generator identifies only {move}.
- `grade-only-forced.42.a.018` [shared; analysis; fields: move] Exactly one legal move is available: {move}.

**Uninterested but Interested**
- `grade-only-forced.ubi.01` [shared; deadpan] One legal move. A thrilling contest between an option and absolutely nothing.
- `grade-only-forced.ubi.02` [shared; deadpan; fields: move] {move}. I'm delighted by the sheer breadth of available choices.
- `grade-only-forced.ubi.03` [shared; deadpan] Well, that was a short meeting. There was one legal answer.
- `grade-only-forced.ubi.04` [shared; deadpan] A compulsory move. I think even I could have narrowed the choices down.
- `grade-only-forced.42.ubi.019` [shared; banter] One legal move. Even I could conduct an extraordinarily short lesson on this decision.
- `grade-only-forced.42.ubi.020` [shared; banter] The board has supplied a one-item menu. We have selected the item.
- `grade-only-forced.42.ubi.021` [shared; banter] There was no choice. I appreciate being spared the decision-making process.
- `grade-only-forced.42.ubi.022` [shared; banter] An impressively straightforward decision, largely because it was not a decision.
- `grade-only-forced.42.ubi.023` [shared; banter] One possibility. The committee has reached a very swift consensus.
- `grade-only-forced.42.ubi.024` [shared; banter] We have not so much chosen a move as complied with a requirement.

### `grade-only-inaccuracy` · Inaccuracy without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-inaccuracy.u.01` [shared; minimal] Slightly off.
- `grade-only-inaccuracy.u.02` [shared; minimal] Could be better.
- `grade-only-inaccuracy.u.03` [shared; minimal] Not quite.
- `grade-only-inaccuracy.u.04` [shared; minimal] A little inaccurate.
- `grade-only-inaccuracy.u.05` [shared; minimal; fields: best] Maybe {best} instead.
- `grade-only-inaccuracy.42.u.014` [shared; minimal] Slight slip.
- `grade-only-inaccuracy.42.u.015` [shared; minimal] Could improve.
- `grade-only-inaccuracy.42.u.016` [shared; minimal] Hmm.

**Enthusiastic**
- `grade-only-inaccuracy.e.01` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established., Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: best, move] A slight slip with {move}. I’d consider {best}.
- `grade-only-inaccuracy.e.02` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: boardAction, move] {move} {boardAction}. A little inaccurate.
- `grade-only-inaccuracy.e.03` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established., Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: best] {best} is the move I’d examine instead.
- `grade-only-inaccuracy.42.e.017` [shared; explanation; fields: best, move] A small slip with {move}; {best} was preferable.
- `grade-only-inaccuracy.42.e.018` [shared; explanation; fields: best] Not a major error. {best} is worth considering.

**Analytical**
- `grade-only-inaccuracy.a.02` [shared; analysis; fields: boardAction, move] {move} {boardAction}; Inaccuracy, concrete mechanism unverified.
- `grade-only-inaccuracy.42.a.019` [shared; analysis; fields: best, move] {move} is less accurate than {best}; the specific mechanism is not established.

**Uninterested but Interested**
- `grade-only-inaccuracy.ubi.01` [your; deadpan] Not quite right. I'm not furious, just mildly inconvenienced by your decision.
- `grade-only-inaccuracy.ubi.02` [opponent; deadpan] A little slip from them. Nothing particularly theatrical, unfortunately.
- `grade-only-inaccuracy.ubi.03` [shared; deadpan; fields: move] {move} could have been better. I won't be commissioning a documentary about it.
- `grade-only-inaccuracy.ubi.04` [your; deadpan] A small blemish. We can survive a small blemish without calling an emergency meeting.
- `grade-only-inaccuracy.42.ubi.020` [shared; banter] Not quite. I am mildly disappointed, which is about as much effort as I am willing to expend on this error.
- `grade-only-inaccuracy.42.ubi.021` [shared; banter] A little imprecision. Nothing worth cancelling dinner over.
- `grade-only-inaccuracy.42.ubi.022` [shared; banter] That could have been better. We will survive this small administrative irregularity.
- `grade-only-inaccuracy.42.ubi.023` [shared; banter] The move is a bit off. I shall register my dissatisfaction in the smallest possible font.
- `grade-only-inaccuracy.42.ubi.024` [shared; banter] Not ideal, but I am not yet preparing a formal complaint.
- `grade-only-inaccuracy.42.ubi.025` [shared; banter] A slight wobble. I would prefer we avoid making it a regular feature.

### `grade-only-mistake` · Mistake without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-mistake.u.01` [shared; minimal] Not great.
- `grade-only-mistake.u.02` [shared; minimal] That costs something.
- `grade-only-mistake.u.03` [shared; minimal] Hmm.
- `grade-only-mistake.u.04` [shared; minimal] A mistake.
- `grade-only-mistake.u.05` [shared; minimal; fields: best] {best} was better.
- `grade-only-mistake.42.u.015` [shared; minimal] Not good.
- `grade-only-mistake.42.u.016` [shared; minimal] That hurts.
- `grade-only-mistake.42.u.017` [shared; minimal] Hmm. No.

**Enthusiastic**
- `grade-only-mistake.e.01` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established., Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: best, move] {move} is costly. Look at {best} instead.
- `grade-only-mistake.e.02` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: boardAction, move] {move} {boardAction}. A significant mistake.
- `grade-only-mistake.42.e.018` [shared; explanation; fields: best] That costs something. {best} was the better move.
- `grade-only-mistake.42.e.019` [shared; explanation; fields: best] An important improvement was available in {best}.

**Analytical**
- `grade-only-mistake.a.02` [shared; analysis; fields: boardAction, move] {move} {boardAction}; Mistake, causal mechanism unconfirmed.
- `grade-only-mistake.42.a.020` [shared; analysis; fields: best, move] {move} is substantially inferior to {best}; a concrete cause has not been established.

**Uninterested but Interested**
- `grade-only-mistake.ubi.01` [your; deadpan] Right. I was enjoying this game until that decision arrived.
- `grade-only-mistake.ubi.02` [opponent; deadpan] Well, they didn't need to do that. I'm certainly not going to complain.
- `grade-only-mistake.ubi.03` [your; deadpan] That's a mistake. I would like to register my disappointment and then move on.
- `grade-only-mistake.ubi.04` [shared; deadpan; fields: move] {move}. Interesting choice, in the sense that I wish it had been a different one.
- `grade-only-mistake.ubi.05` [your; deadpan] We had a perfectly good opportunity to make a better decision there. Never mind.
- `grade-only-mistake.ubi.06` [opponent; deadpan] They've made a mess of that turn. Let's see what comes of it.
- `grade-only-mistake.42.ubi.021` [shared; banter] Well, that was an unfortunate contribution to the proceedings.
- `grade-only-mistake.42.ubi.022` [shared; banter] I had very reasonable expectations for that turn. They have not been met.
- `grade-only-mistake.42.ubi.023` [shared; banter] Right. That is a proper mistake. I was hoping for something a little more productive.
- `grade-only-mistake.42.ubi.024` [shared; banter] I do not particularly care for that decision. I suspect the board shares the sentiment.
- `grade-only-mistake.42.ubi.025` [shared; banter] A significant error. We have introduced a problem where a perfectly good move was available.
- `grade-only-mistake.42.ubi.026` [shared; banter] That move has rather taken the shine off the occasion.
- `grade-only-mistake.42.ubi.027` [shared; banter] I was enjoying that position. This development is not especially welcome.
- `grade-only-mistake.42.ubi.028` [shared; banter] Not the decision I would have wanted to see. I shall try to remain optimistic.
- `grade-only-mistake.42.ubi.029` [opponent; banter] A proper mistake from them. Let us see what comes of it.
- `grade-only-mistake.42.ubi.030` [opponent; banter] They have made things harder for themselves. No objections from me.

### `grade-only-miss` · Miss without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-miss.u.01` [shared; minimal] Missed it.
- `grade-only-miss.u.02` [shared; minimal] There was a chance.
- `grade-only-miss.u.03` [shared; minimal; fields: best] Should’ve played {best}.
- `grade-only-miss.u.04` [shared; minimal] Opportunity gone.
- `grade-only-miss.u.05` [shared; minimal] Ah well.
- `grade-only-miss.42.u.014` [shared; minimal] Oh well.
- `grade-only-miss.42.u.015` [shared; minimal] Chance gone.

**Enthusiastic**
- `grade-only-miss.e.01` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established., Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: best] There was a better chance with {best}.
- `grade-only-miss.e.02` [shared; reaction; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation., Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move} misses an opportunity. I’d go back to this position.
- `grade-only-miss.42.e.016` [shared; explanation; fields: best] There was a real opportunity in {best}.
- `grade-only-miss.42.e.017` [shared; explanation; fields: best] {best} was the chance to take here.

**Analytical**
- `grade-only-miss.a.02` [shared; analysis; fields: boardAction, move] {move} {boardAction}; Miss classification, resource unconfirmed.
- `grade-only-miss.42.a.018` [shared; analysis; fields: best, move] {move} misses the significant opportunity available with {best}.

**Uninterested but Interested**
- `grade-only-miss.ubi.01` [your; deadpan] You had a chance there! I was all ready to celebrate, and now I have to put the confetti away.
- `grade-only-miss.ubi.02` [your; deadpan] Well, there goes that opportunity. It was nice knowing it.
- `grade-only-miss.ubi.03` [your; deadpan] I was rather hoping we'd take advantage of that. Apparently not.
- `grade-only-miss.ubi.04` [opponent; deadpan] They missed it! Excellent. I will not be sending them a reminder.
- `grade-only-miss.ubi.05` [opponent; deadpan] Your opponent had something there and left it sitting on the shelf. Fine by me.
- `grade-only-miss.42.ubi.019` [shared; banter] Well, there was a perfectly good opportunity and it has been left untouched. Remarkable restraint.
- `grade-only-miss.42.ubi.020` [shared; banter] I was preparing to be very excited about that chance. It has gone now.
- `grade-only-miss.42.ubi.021` [shared; banter] Opportunity arrived. Opportunity departed. We were apparently not receiving visitors.
- `grade-only-miss.42.ubi.022` [shared; banter] A chance on the board and nothing to show for it. That is disappointing viewing.
- `grade-only-miss.42.ubi.023` [shared; banter] We had something rather useful available there. I am struggling to appreciate the alternative arrangement.
- `grade-only-miss.42.ubi.024` [shared; banter] The chance has passed by. A small memorial service will be held after the game.
- `grade-only-miss.42.ubi.025` [shared; banter] That was the moment! It has now become a very frustrating moment to watch.
- `grade-only-miss.42.ubi.026` [shared; banter] A missed opportunity. I had already mentally arranged the celebrations.
- `grade-only-miss.42.ubi.027` [opponent; banter] They missed a real opportunity. I am entirely willing to accept that little reprieve.
- `grade-only-miss.42.ubi.028` [opponent; banter] They could have done something much more unpleasant to your position. Fortunately they did not.

### `grade-only-blunder` · Blunder without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-blunder.u.01` [shared; minimal] Ouch.
- `grade-only-blunder.u.02` [shared; minimal] Oh dear.
- `grade-only-blunder.u.03` [shared; minimal] That’s costly.
- `grade-only-blunder.u.04` [shared; minimal] Not good.
- `grade-only-blunder.u.05` [shared; minimal] That was a big one.
- `grade-only-blunder.42.u.018` [shared; minimal] Very bad.
- `grade-only-blunder.42.u.019` [shared; minimal] Right. Wow.

**Enthusiastic**
- `grade-only-blunder.e.01` [shared; explanation; guards: For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established., Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: best, move] Ouch. {move} is a costly error. Try {best} instead.
- `grade-only-blunder.e.02` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: boardAction, move] {move} {boardAction}. This is a serious mistake.
- `grade-only-blunder.42.e.020` [shared; explanation; fields: best, move] Ouch. {move} is a serious mistake; {best} was much better.
- `grade-only-blunder.42.e.021` [shared; explanation; fields: best] That’s a big setback. Take another look at {best}.

**Analytical**
- `grade-only-blunder.a.02` [shared; analysis; fields: boardAction, move] {move} {boardAction}; Blunder, causal mechanism unconfirmed.
- `grade-only-blunder.42.a.022` [shared; analysis; fields: best, move] {move} causes a major deterioration relative to {best}; the precise cause is not established.

**Uninterested but Interested**
- `grade-only-blunder.ubi.01` [your; deadpan] Jeez. Genuinely, what are we even doing now?
- `grade-only-blunder.ubi.02` [your; deadpan] That move was absolutely dreadful. I was having a rather pleasant evening before it happened.
- `grade-only-blunder.ubi.03` [your; deadpan; fields: move] {move}? Of all the things you could have done, we have elected to do that.
- `grade-only-blunder.ubi.04` [your; deadpan] Well. I would like a word with whoever approved that move.
- `grade-only-blunder.ubi.05` [your; deadpan] That was a blunder. I was not emotionally prepared to have this conversation.
- `grade-only-blunder.ubi.06` [your; deadpan] I'm going to need a moment to come to terms with that decision.
- `grade-only-blunder.ubi.07` [opponent; deadpan] They've blundered! Wonderful news for us, dreadful news for the quality of this game.
- `grade-only-blunder.ubi.08` [opponent; deadpan] Well, that's certainly one way for your opponent to make things more interesting.
- `grade-only-blunder.ubi.09` [opponent; deadpan; fields: move] They really did play {move}. I was expecting a little more resistance.
- `grade-only-blunder.42.ubi.023` [shared; banter] Jeez. Genuinely, what are we even doing now?
- `grade-only-blunder.42.ubi.024` [shared; banter] That is a dreadful move. I am going to need a moment to adjust to this new reality.
- `grade-only-blunder.42.ubi.025` [shared; banter] What was the occasion for that particular decision? It has made the game considerably worse.
- `grade-only-blunder.42.ubi.026` [shared; banter] Good grief. That is not a small hiccup; that is a whole new problem.
- `grade-only-blunder.42.ubi.027` [shared; banter] I have several questions about that move, none of which are complimentary.
- `grade-only-blunder.42.ubi.028` [shared; banter] We have had a perfectly good turn available and produced that. Extraordinary.
- `grade-only-blunder.42.ubi.029` [shared; banter] That is a blunder of considerable ambition. I would have preferred considerably less ambition.
- `grade-only-blunder.42.ubi.030` [shared; banter] Well, that is an excellent way to make the game unnecessarily difficult.
- `grade-only-blunder.42.ubi.031` [shared; banter] Right. I am not offering that decision a standing ovation.
- `grade-only-blunder.42.ubi.032` [shared; banter] That move has really let the entire position down.
- `grade-only-blunder.42.ubi.033` [shared; banter] I was enjoying the game right up until this latest administrative disaster.
- `grade-only-blunder.42.ubi.034` [shared; banter] A truly unfortunate contribution to the board. I would like to register a complaint.
- `grade-only-blunder.42.ubi.035` [shared; banter] What a costly decision. That turn did not need to be quite so eventful.
- `grade-only-blunder.42.ubi.036` [shared; banter] I have seen the move, and unfortunately I cannot unsee it.
- `grade-only-blunder.42.ubi.037` [opponent; banter] They blundered! That is excellent news, provided we do something with it.
- `grade-only-blunder.42.ubi.038` [opponent; banter] Well, they have introduced a rather large problem into their own position. I am very interested in what happens next.
- `grade-only-blunder.42.ubi.039` [opponent; banter] A dreadful move from the other side. Suddenly this game has my full attention.
- `grade-only-blunder.42.ubi.040` [opponent; banter] Their position did not need that decision. I will not be lodging a complaint on your behalf.

### `grade-only-catastrophe` · Catastrophe without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-catastrophe.u.01` [shared; minimal] Well. There goes the game.
- `grade-only-catastrophe.u.02` [shared; minimal] Mate was allowed.
- `grade-only-catastrophe.u.03` [shared; minimal] That was the turning point.
- `grade-only-catastrophe.u.04` [shared; minimal] Rather costly.
- `grade-only-catastrophe.42.u.012` [shared; minimal] Disaster.
- `grade-only-catastrophe.42.u.013` [shared; minimal] Oh. Wow.
- `grade-only-catastrophe.42.u.014` [shared; minimal] Very bad.

**Enthusiastic**
- `grade-only-catastrophe.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move} was the decisive slip into a short mating sequence.
- `grade-only-catastrophe.e.02` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move} allowed the mating sequence that ended the game.
- `grade-only-catastrophe.42.e.015` [shared; explanation; fields: move] That is a decisive setback. {move} was exceptionally costly.

**Analytical**
- `grade-only-catastrophe.a.01` [shared; analysis; fields: boardAction, move] {move} {boardAction}; confirmed Catastrophe under the classifier’s historical conversion rule.

**Uninterested but Interested**
- `grade-only-catastrophe.ubi.01` [your; deadpan] Good grief. That was an extraordinary amount of trouble to create in a single turn.
- `grade-only-catastrophe.ubi.02` [your; deadpan] I was watching a game of chess. Apparently the script has taken a turn for the worse.
- `grade-only-catastrophe.ubi.03` [opponent; deadpan] That is an astonishing way for them to make the drama considerably more dramatic.
- `grade-only-catastrophe.ubi.04` [shared; deadpan; fields: move] {move}. An entire plot twist in one turn. Absolutely remarkable, for all the wrong reasons.
- `grade-only-catastrophe.42.ubi.016` [shared; banter] Well. That is an enormous amount of damage for one move.
- `grade-only-catastrophe.42.ubi.017` [shared; banter] The position has taken a spectacularly unfortunate turn. I did not have that on the itinerary.
- `grade-only-catastrophe.42.ubi.018` [shared; banter] I was expecting a game of chess, not an extremely brief collapse in the proceedings.
- `grade-only-catastrophe.42.ubi.019` [shared; banter] A catastrophic decision. That is not how I imagined this chapter ending.
- `grade-only-catastrophe.42.ubi.020` [shared; banter] Good grief, the entire situation has changed. I have withdrawn my previous optimism.
- `grade-only-catastrophe.42.ubi.021` [shared; banter] That was a remarkably effective way to create a terrible position.

### `grade-only-pending` · Pending without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-pending.u.01` [shared; minimal] Not reviewed yet.

**Enthusiastic**
- `grade-only-pending.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] Review of {move} is not ready.

**Analytical**
- `grade-only-pending.a.01` [shared; analysis; fields: move] Analysis of {move} is pending.

**Uninterested but Interested**
- `grade-only-pending.ubi.01` [shared; reaction] No verdict yet. I am reserving my theatrical reaction for later.

### `grade-only-unrated` · Unrated without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Modular:** No

**Uninterested**
- `grade-only-unrated.u.01` [shared; minimal] No verdict.
- `grade-only-unrated.u.02` [shared; minimal] Unrated.

**Enthusiastic**
- `grade-only-unrated.e.01` [shared; explanation; fields: boardAction, move] {move} {boardAction}. No dependable verdict here.

**Analytical**
- `grade-only-unrated.a.01` [shared; analysis; fields: boardAction, move] {move} {boardAction}; classification unavailable.

**Uninterested but Interested**
- `grade-only-unrated.ubi.01` [shared; reaction; fields: move] No dependable verdict on {move}. I won't pretend to know more than I do.

### `assessment-grade` · Assessment

**Eligibility:** board. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `assessment-grade.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: grade] {grade}.

**Enthusiastic**
- `assessment-grade.e.01` [shared; reaction; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment., Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}.

**Analytical**
- `assessment-grade.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: grade] Classification: {grade}.

### `assessment-forced` · Assessment

**Eligibility:** legality. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `assessment-forced.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.] Only legal move.

**Enthusiastic**
- `assessment-forced.e.01` [shared; reaction; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment., Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] There was no other legal move besides {move}.

**Analytical**
- `assessment-forced.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.] Legal move count: one.

### `assessment-book` · Assessment

**Eligibility:** book. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `assessment-book.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.] Book move.

**Enthusiastic**
- `assessment-book.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: opening] This is still part of {opening} theory.

**Analytical**
- `assessment-book.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: opening] The position and move match {opening}.

### `assessment-uncertain` · Assessment

**Eligibility:** evaluation. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `assessment-uncertain.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.] Cause unconfirmed.

**Enthusiastic**
- `assessment-uncertain.e.01` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment., Reaction budget applies; critical positions with available causal evidence must use that evidence.] I don’t have a clear reason for the difference.

**Analytical**
- `assessment-uncertain.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.] No verified causal explanation is available.

### `consequence-capture` · Board consequence

**Eligibility:** board. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `consequence-capture.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: capturedTarget] Takes {capturedTarget}.

**Enthusiastic**
- `consequence-capture.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: captureSquare, capturedTarget] The capture is on {captureSquare}, where {capturedTarget} was sitting.

**Analytical**
- `consequence-capture.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: captureSquare, capturedTarget] {capturedTarget} is removed from {captureSquare}.

### `consequence-attacked` · Board consequence

**Eligibility:** motif. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `consequence-attacked.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: target] Attacks {target}.

**Enthusiastic**
- `consequence-attacked.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: dest, movingPiece, target] From {dest}, the {movingPiece} also attacks {target}.

**Analytical**
- `consequence-attacked.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: dest, movingPiece, target] The {movingPiece} on {dest} newly attacks {target}.

### `consequence-line` · Board consequence

**Eligibility:** position. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `consequence-line.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: ray] Opens {ray}.

**Enthusiastic**
- `consequence-line.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: ray, sliderPiece] The move opens {ray} for {sliderPiece}.

**Analytical**
- `consequence-line.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: ray, sliderPiece] {ray} becomes accessible to {sliderPiece}.

### `consequence-king` · Board consequence

**Eligibility:** checks. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `consequence-king.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: escapeSquare] Escape: {escapeSquare}.

**Enthusiastic**
- `consequence-king.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: escapeSquare] The king now has access to {escapeSquare}.

**Analytical**
- `consequence-king.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: escapeSquare] A legal king escape becomes available at {escapeSquare}.

### `consequence-restrict` · Board consequence

**Eligibility:** position. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `consequence-restrict.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: target] Restricts {target}.

**Enthusiastic**
- `consequence-restrict.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: squares, target] Notice that {target} no longer has access to {squares}.

**Analytical**
- `consequence-restrict.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: squares, target] The move removes access to {squares} for {target}.

### `motif-create` · Creates a motif

**Eligibility:** motif. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `motif-create.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: motif] Creates {motif}.

**Enthusiastic**
- `motif-create.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: motif, motifMechanism] That's {motif}: {motifMechanism}.

**Analytical**
- `motif-create.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: motif, motifMechanism] The created motif is {motif}, specifically {motifMechanism}.

### `motif-threaten` · Threatens a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `motif-threaten.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: threat] Threat: {threat}.

**Enthusiastic**
- `motif-threaten.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: threat] The new threat is {threat}.

**Analytical**
- `motif-threaten.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: threat] The move threatens {threat}.

### `motif-exploit` · Allows a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `motif-exploit.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: motif, reply] Allows {motif} with {reply}.

**Enthusiastic**
- `motif-exploit.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: motifMechanism, reply] The reply {reply} would exploit {motifMechanism}.

**Analytical**
- `motif-exploit.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: motif, reply, replyMethod] {reply} exploits the verified motif {motif} through {replyMethod}.

### `motif-alternate` · Alternative uses a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `motif-alternate.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, motif] {best} uses {motif}.

**Enthusiastic**
- `motif-alternate.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, motifMechanism] The trick in {best} is {motifMechanism}.

**Analytical**
- `motif-alternate.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: bestReason, motif] The preferred branch uses {motif}: {bestReason}.

### `motif-prevent` · Prevents a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `motif-prevent.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: oldThreat] Stops {oldThreat}.

**Enthusiastic**
- `motif-prevent.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: oldThreat, playedMethod] It also stops {oldThreat} by {playedMethod}.

**Analytical**
- `motif-prevent.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: oldThreat, playedMethod] The prior threat {oldThreat} is neutralised by {playedMethod}.

### `motif-overlook` · Overlooks a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `motif-overlook.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, motif] Misses {motif} with {best}.

**Enthusiastic**
- `motif-overlook.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, bestReason, motif] There was the tactic {motif} available with {best}: {bestReason}.

**Analytical**
- `motif-overlook.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: bestLine, motif] The missed motif {motif} is demonstrated by {bestLine}.

### `motif-later` · Occurs later in the line

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `motif-later.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: followup] Later: {followup}.

**Enthusiastic**
- `motif-later.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: followup, followupReason] The point becomes clear further along the line, at {followup}: {followupReason}.

**Analytical**
- `motif-later.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: followup, motifMechanism] At {followup} in the checked branch, {motifMechanism}.

### `motif-possible` · Possible continuation

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `motif-possible.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: followup, reply] If {reply}, then {followup}.

**Enthusiastic**
- `motif-possible.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: followup, followupBenefit, reply] If {reply}, {followup} would {followupBenefit}.

**Analytical**
- `motif-possible.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: branchOutcome, followup, reply] The sample branch {reply}, {followup} produces {branchOutcome}.

### `reply-capture` · Opponent reply

**Eligibility:** line, material. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-capture.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyCaptureTarget] {reply} takes {replyCaptureTarget}.

**Enthusiastic**
- `reply-capture.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyCaptureTarget] The answer {reply} would take {replyCaptureTarget}.

**Analytical**
- `reply-capture.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyCaptureTarget] The reply {reply} captures {replyCaptureTarget} in the analysed branch.

### `reply-check` · Opponent reply

**Eligibility:** line, checks. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-check.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply] Reply: {reply}, check.

**Enthusiastic**
- `reply-check.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyReason] Watch the check {reply}; {replyReason}.

**Analytical**
- `reply-check.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyCheckerSquare] The checked continuation includes the reply {reply}, giving check from {replyCheckerSquare}.

### `reply-fork` · Opponent reply

**Eligibility:** line, motif. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-fork.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyTargetA, replyTargetB] {reply} forks {replyTargetA} and {replyTargetB}.

**Enthusiastic**
- `reply-fork.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyTargetA, replyTargetB] With {reply}, the other side would attack {replyTargetA} and {replyTargetB} at once.

**Analytical**
- `reply-fork.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyTargetA, replyTargetB] The reply {reply} forks {replyTargetA} and {replyTargetB}.

### `reply-pin` · Opponent reply

**Eligibility:** line, motif. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-pin.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyTargetA] {reply} pins {replyTargetA}.

**Enthusiastic**
- `reply-pin.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyTargetA, replyTargetB] The reply {reply} would pin {replyTargetA} to {replyTargetB}.

**Analytical**
- `reply-pin.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyTargetA, replyTargetB] {reply} creates a pin of {replyTargetA} to {replyTargetB}.

### `reply-sacrifice` · Opponent reply

**Eligibility:** line, sacrifice. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-sacrifice.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replySacPiece] {reply} sacrifices {replySacPiece}.

**Enthusiastic**
- `reply-sacrifice.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replySacOutcome, replySacPiece] The reply {reply} offers {replySacPiece}, but {replySacOutcome}.

**Analytical**
- `reply-sacrifice.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replySacOutcome] The counter-sacrifice {reply} is supported by {replySacOutcome}.

### `reply-defence` · Opponent reply

**Eligibility:** line, threat. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-defence.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply] {reply} defends.

**Enthusiastic**
- `reply-defence.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyMethod] The other side could stop the threat with {reply}, by {replyMethod}.

**Analytical**
- `reply-defence.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyMethod] {reply} neutralises the verified threat by {replyMethod}.

### `reply-position` · Opponent reply

**Eligibility:** line, position. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-position.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply] Reply: {reply}.

**Enthusiastic**
- `reply-position.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyBenefit] The reply {reply} would {replyBenefit}.

**Analytical**
- `reply-position.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyGoal] {reply} achieves {replyGoal} in the checked branch.

### `reply-mate` · Opponent reply

**Eligibility:** line, mate. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-mate.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply] Mate starts with {reply}.

**Enthusiastic**
- `reply-mate.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: afterMateDistance, reply] The mating route starts with {reply}, and the other side has mate in {afterMateDistance}.

**Analytical**
- `reply-mate.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: afterMateDistance, otherColor, reply] {reply} begins a forced mate in {afterMateDistance} for {otherColor}.

### `reply-draw` · Opponent reply

**Eligibility:** line, draw. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-draw.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply] {reply} holds a draw.

**Enthusiastic**
- `reply-draw.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyMethod] {reply} would hold a draw by {replyMethod}.

**Analytical**
- `reply-draw.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyMethod] The reply {reply} preserves a draw through {replyMethod}.

### `reply-quiet` · Opponent reply

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-quiet.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply] Quiet reply: {reply}.

**Enthusiastic**
- `reply-quiet.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyBenefit] The preferred reply isn't a check or capture: {reply}. It would {replyBenefit}.

**Analytical**
- `reply-quiet.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply, replyGoal] The quiet reply {reply} achieves {replyGoal}.

### `reply-uncertain` · Opponent reply

**Eligibility:** evaluation, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `reply-uncertain.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply] Candidate reply: {reply}.

**Enthusiastic**
- `reply-uncertain.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply] One possible reply is {reply}.

**Analytical**
- `reply-uncertain.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: reply] {reply} is the current candidate reply; its concrete effect remains unverified.

### `line-follow` · Continuation

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `line-follow.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: playedLine] Line: {playedLine}.

**Enthusiastic**
- `line-follow.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: playedLine, target] Play through {playedLine} and watch what happens to {target}.

**Analytical**
- `line-follow.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: playedLine] Sample continuation: {playedLine}.

### `line-checks` · Continuation

**Eligibility:** checks, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `line-checks.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: checks] Checks: {checks}.

**Enthusiastic**
- `line-checks.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: checks] The checks in this line are {checks}.

**Analytical**
- `line-checks.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: checkSequence] The analysed checking sequence is {checkSequence}.

### `line-mate` · Continuation

**Eligibility:** mate, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `line-mate.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: playedLine] Mate line: {playedLine}.

**Enthusiastic**
- `line-mate.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: playedLine] Try this route to mate: {playedLine}.

**Analytical**
- `line-mate.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: playedLine] Sample mating continuation: {playedLine}.

### `line-draw` · Continuation

**Eligibility:** draw, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `line-draw.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: drawLine] Draw line: {drawLine}.

**Enthusiastic**
- `line-draw.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: drawLine] The drawing route is {drawLine}.

**Analytical**
- `line-draw.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: drawLine] Verified drawing resource: {drawLine}.

### `material-pawn` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-pawn.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] Net: one pawn for {materialBeneficiary}.

**Enthusiastic**
- `material-pawn.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] {materialBeneficiary} would come away a pawn ahead.
- `material-pawn.e.02` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] That wins a pawn for {materialBeneficiary}.

**Analytical**
- `material-pawn.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] The checked material delta is one pawn in favour of {materialBeneficiary}.

### `material-minor` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-minor.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary, netMaterialLabel] Net: {netMaterialLabel} for {materialBeneficiary}.

**Enthusiastic**
- `material-minor.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary, netMaterialLabel] {materialBeneficiary} would win {netMaterialLabel}.

**Analytical**
- `material-minor.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary, netMaterialLabel] The checked net material gain is {netMaterialLabel} for {materialBeneficiary}.

### `material-exchange` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-exchange.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] Exchange for {materialBeneficiary}.

**Enthusiastic**
- `material-exchange.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] {materialBeneficiary} would win the exchange.

**Analytical**
- `material-exchange.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] The verified rook-versus-minor imbalance favours {materialBeneficiary}.

### `material-rook` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-rook.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] Net rook for {materialBeneficiary}.

**Enthusiastic**
- `material-rook.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] That would win a rook for {materialBeneficiary}.

**Analytical**
- `material-rook.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] The verified net change is one rook in favour of {materialBeneficiary}.

### `material-queen` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-queen.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] Net queen for {materialBeneficiary}.

**Enthusiastic**
- `material-queen.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] That would win the queen for {materialBeneficiary}.

**Analytical**
- `material-queen.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: materialBeneficiary] The verified net change is one queen in favour of {materialBeneficiary}.

### `material-even` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-even.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.] Material exchange is even.

**Enthusiastic**
- `material-even.e.01` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment., Reaction budget applies; critical positions with available causal evidence must use that evidence.] Neither side gains material from that exchange.

**Analytical**
- `material-even.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.] The verified material delta is zero.

### `material-temporary` · Material consequence

**Eligibility:** material, sacrifice, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-temporary.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: recoveryMove] Recovered at {recoveryMove}.

**Enthusiastic**
- `material-temporary.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: recoveryMove] The material comes back at {recoveryMove}.

**Analytical**
- `material-temporary.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: recoveryMove] The temporary material deficit is recovered with {recoveryMove}.

### `material-compensation` · Material consequence

**Eligibility:** sacrifice, position, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-compensation.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: sacBenefit] Compensation: {sacBenefit}.

**Enthusiastic**
- `material-compensation.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: sacBenefit] The material offer buys {sacBenefit}.

**Analytical**
- `material-compensation.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: sacBenefit] The verified compensation for the material deficit is {sacBenefit}.

### `material-insufficient` · Material consequence

**Eligibility:** sacrifice, evaluation, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-insufficient.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.] Insufficient compensation.

**Enthusiastic**
- `material-insufficient.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: replyOutcome] There isn't enough compensation: {replyOutcome}.

**Analytical**
- `material-insufficient.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: netMaterialLabel] The checked continuation establishes insufficient compensation for {netMaterialLabel}.

### `material-recapture-loss` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-recapture-loss.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: netMaterialLabel] Recapture still loses {netMaterialLabel}.

**Enthusiastic**
- `material-recapture-loss.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: moverColor, netMaterialLabel, recaptureMove] Even after {recaptureMove}, {moverColor} is down {netMaterialLabel}.

**Analytical**
- `material-recapture-loss.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: netMaterialLabel, recaptureMove] The recapture {recaptureMove} does not recover the net loss of {netMaterialLabel}.

### `material-none` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `material-none.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.] No net material gain.

**Enthusiastic**
- `material-none.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: playedGoal] The idea here is {playedGoal}, not a material gain.

**Analytical**
- `material-none.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: playedGoal] The verified continuation has no material gain; its benefit is {playedGoal}.

### `alternative-plan` · Better alternative

**Eligibility:** position, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `alternative-plan.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best] Better plan: {best}.

**Enthusiastic**
- `alternative-plan.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, bestBenefit, playedGoal] {best} would {bestBenefit}, rather than {playedGoal}.

**Analytical**
- `alternative-plan.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, bestGoal, bestMethod] The preferred move {best} achieves {bestGoal} by {bestMethod}.

### `alternative-tactic` · Better alternative

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `alternative-tactic.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best] Tactical alternative: {best}.

**Enthusiastic**
- `alternative-tactic.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, bestReason] With {best}, the tactic is {bestReason}.

**Analytical**
- `alternative-tactic.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, bestLine] {bestLine} demonstrates the tactical improvement with {best}.

### `alternative-score` · Better alternative

**Eligibility:** evaluation. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `alternative-score.u.99` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: move] {move}.

**Enthusiastic**
- `alternative-score.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best] I’d prefer {best} here.

**Analytical**
- `alternative-score.a.99` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: boardAction, move] {move} {boardAction}.

### `alternative-draw` · Better alternative

**Eligibility:** draw, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `alternative-draw.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best] Drawing move: {best}.

**Enthusiastic**
- `alternative-draw.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, bestMethod] {best} would hold by {bestMethod}.

**Analytical**
- `alternative-draw.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, bestMethod] The alternative {best} retains a draw through {bestMethod}.

### `alternative-only` · Better alternative

**Eligibility:** all-roots, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `alternative-only.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best] Only good move: {best}.

**Enthusiastic**
- `alternative-only.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: badAlternative, badOutcome, best] Only {best} works here; {badAlternative} allows {badOutcome}.

**Analytical**
- `alternative-only.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best] The exhaustive comparison identifies {best} as the sole acceptable move.

### `takeaway-check` · Takeaway

**Eligibility:** checks, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `takeaway-check.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: oldThreat] Check {oldThreat} first.

**Enthusiastic**
- `takeaway-check.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: from, movingPiece, oldThreat] Before moving the {movingPiece} from {from}, check whether {oldThreat} becomes available.

**Analytical**
- `takeaway-check.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: movingPiece, oldThreat] A relevant calculation step is to verify {oldThreat} after moving the {movingPiece}.

### `takeaway-count` · Takeaway

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `takeaway-count.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: lastMaterialMove] Count through {lastMaterialMove}.

**Enthusiastic**
- `takeaway-count.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: firstMaterialMove, lastMaterialMove] Count through {lastMaterialMove}, not just the capture at {firstMaterialMove}.

**Analytical**
- `takeaway-count.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: lastMaterialMove] Evaluate net material after {lastMaterialMove}, including the preceding recaptures.

### `takeaway-target` · Takeaway

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `takeaway-target.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: target] Check the defence of {target}.

**Enthusiastic**
- `takeaway-target.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: from, target] Before leaving {from}, check whether {target} still has adequate protection.

**Analytical**
- `takeaway-target.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: movingPiece, target] The defensive relationship between {movingPiece} and {target} should be checked before relocating the former.

### `takeaway-thread` · Takeaway

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `takeaway-thread.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: move1, move2] Review {move1} and {move2}.

**Enthusiastic**
- `takeaway-thread.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: move1, move2, recurringReason] Compare {move1} with {move2}: the shared issue is {recurringReason}.

**Analytical**
- `takeaway-thread.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: motif, move1, move2] The same mechanism {motif} appears at {move1} and {move2}.

### `takeaway-fallback` · Takeaway

**Eligibility:** board. Also verify all claims and bind the correct branch and actor.
**Modular:** Yes

**Uninterested**
- `takeaway-fallback.u.01` [shared; minimal; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: best, move] Compare {move} with {best}.

**Enthusiastic**
- `takeaway-fallback.e.01` [shared; explanation; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: bestLine, playedLine] Try {bestLine}, then compare it with {playedLine}. Watch where the positions diverge.

**Analytical**
- `takeaway-fallback.a.01` [shared; analysis; guards: Append only if it introduces a new evidence ID and distinct consequence; never append to Uninterested. Suppress any duplicate fact, recap, grade echo or redundant material assessment.; fields: bestLine, playedLine] Compare the analysed played and preferred branches: {playedLine} versus {bestLine}.

### `abandoned-defender-free-capture` · Moving the last defender away

**Eligibility:** A stationary friendly target was legally defended by the mover before the move; the moving defender no longer legally protects it; enemy already attacked target; profitable legal immediate capture with no sufficient compensation is verified. Require no adequate remaining defender for free-capture wording.
**Modular:** No

**Uninterested**
- `abandoned-defender-free-capture.u.01` [shared; minimal] Piece in trouble.
- `abandoned-defender-free-capture.u.02` [shared; minimal] Watch that piece.
- `abandoned-defender-free-capture.u.03` [shared; minimal; fields: captureReply] {captureReply}.
- `abandoned-defender-free-capture.u.04` [shared; minimal] That’s vulnerable.

**Enthusiastic**
- `abandoned-defender-free-capture.e.01` [shared; explanation; fields: captureReply, from, movingPiece, victim, victimSquare] The {movingPiece} on {from} was guarding the {victim} on {victimSquare}. Once it moves, {captureReply} wins the {victim}.
- `abandoned-defender-free-capture.e.02` [your; explanation; fields: captureReply, victim, victimSquare] You moved the defender! Your {victim} on {victimSquare} is now available to {captureReply}.
- `abandoned-defender-free-capture.e.03` [opponent; explanation; fields: captureReply, from, movingPiece, victim, victimSquare] They’ve moved the {movingPiece} away from {from}. That leaves the {victim} on {victimSquare} for your {captureReply}.
- `abandoned-defender-free-capture.e.04` [shared; explanation; fields: captureReply, move, victim, victimSquare] {move} gives up the protection of the {victim} on {victimSquare}. The move to look for is {captureReply}.

**Analytical**
- `abandoned-defender-free-capture.a.01` [shared; analysis; fields: captureReply, move, victim, victimSquare] After {move}, the {victim} on {victimSquare} loses its last adequate defender; {captureReply} is a profitable capture.
- `abandoned-defender-free-capture.a.02` [your; analysis; fields: captureReply, move, victim, victimSquare] Your {move} removes adequate protection of the {victim} on {victimSquare}, permitting {captureReply}.
- `abandoned-defender-free-capture.a.03` [opponent; analysis; fields: captureReply, move, victim, victimSquare] Their move {move} removes adequate protection of the {victim} on {victimSquare}; you can capture profitably with {captureReply}.

**Uninterested but Interested**
- `abandoned-defender-free-capture.ubi.01` [your; deadpan] You've left material available to take. I was under the impression we were trying to keep our pieces.
- `abandoned-defender-free-capture.ubi.02` [opponent; deadpan] They've left something hanging. Please accept this opportunity before they change their mind.
- `abandoned-defender-free-capture.ubi.03` [shared; deadpan; fields: move] {move}. Apparently the protection arrangements were somewhat inadequate.

### `weakened-defence-not-free` · Moving one of several defenders

**Eligibility:** Target remains defended but the departure of the moving defender makes the verified capture sequence profitable; compare recaptures and material/compensation, not raw counts.
**Modular:** No

**Uninterested**
- `weakened-defence-not-free.u.01` [shared; minimal] Piece in trouble.
- `weakened-defence-not-free.u.02` [shared; minimal] Watch that piece.
- `weakened-defence-not-free.u.03` [shared; minimal; fields: captureReply] {captureReply}.
- `weakened-defence-not-free.u.04` [shared; minimal] That’s vulnerable.

**Enthusiastic**
- `weakened-defence-not-free.e.01` [shared; explanation; fields: playedLine, victim, victimSquare] The {victim} on {victimSquare} still has a defender, but it isn’t enough. Look at {playedLine}.

**Analytical**
- `weakened-defence-not-free.a.01` [shared; analysis; fields: movingPiece, playedLine, victim, victimSquare] The departure of the {movingPiece} reduces adequate protection of the {victim} on {victimSquare}; {playedLine} establishes the resulting loss.

### `pinned-defender-cannot-recapture` · A defender cannot legally recapture

**Eligibility:** A geometric defender cannot make the relevant legal recapture because it exposes own king; verified profitable enemy capture.
**Modular:** No

**Uninterested**
- `pinned-defender-cannot-recapture.u.01` [shared; minimal] Piece in trouble.
- `pinned-defender-cannot-recapture.u.02` [shared; minimal] Watch that piece.
- `pinned-defender-cannot-recapture.u.03` [shared; minimal; fields: captureReply] {captureReply}.
- `pinned-defender-cannot-recapture.u.04` [shared; minimal] That’s vulnerable.

**Enthusiastic**
- `pinned-defender-cannot-recapture.e.01` [shared; explanation; fields: captureReply, defender, victim, victimSquare] The {defender} looks as though it guards the {victim} on {victimSquare}. It can't make the required recapture without exposing its own king. That's why {captureReply} works.

**Analytical**
- `pinned-defender-cannot-recapture.a.01` [shared; analysis; fields: captureReply, defenderSquare] The apparent defender on {defenderSquare} is absolutely pinned and cannot legally make the relevant recapture after {captureReply}.

### `opened-line-own-target` · Moving a blocker exposes own piece

**Eligibility:** Moving piece was blocking an enemy slider's ray to another friendly piece; after move enemy has a legal profitable capture; correct ray and actors verified.
**Modular:** No

**Uninterested**
- `opened-line-own-target.u.01` [shared; minimal] Piece in trouble.
- `opened-line-own-target.u.02` [shared; minimal] Watch that piece.
- `opened-line-own-target.u.03` [shared; minimal; fields: captureReply] {captureReply}.
- `opened-line-own-target.u.04` [shared; minimal] That’s vulnerable.

**Enthusiastic**
- `opened-line-own-target.e.01` [shared; explanation; fields: captureReply, from, move, movingPiece, ray, victim, victimSquare] {move} takes the {movingPiece} off {from}, opening {ray} against the {victim} on {victimSquare}. Now {captureReply} is available.

**Analytical**
- `opened-line-own-target.a.01` [shared; analysis; fields: captureReply, move, victim, victimSquare] {move} clears the enemy slider's ray to the friendly {victim} on {victimSquare}, permitting {captureReply}.

### `missed-capture-after-defender-left` · Missing newly available material

**Eligibility:** Previous enemy move removed adequate protection; best alternative captures profitably and played move misses the opportunity, with no equivalent compensation. Verify history, alternative and played branches.
**Modular:** No

**Uninterested**
- `missed-capture-after-defender-left.u.01` [shared; minimal] Missed it.
- `missed-capture-after-defender-left.u.02` [shared; minimal] There was a chance.
- `missed-capture-after-defender-left.u.03` [shared; minimal; fields: best] Should’ve played {best}.
- `missed-capture-after-defender-left.u.04` [shared; minimal] Opportunity gone.
- `missed-capture-after-defender-left.u.05` [shared; minimal] Ah well.

**Enthusiastic**
- `missed-capture-after-defender-left.e.01` [shared; explanation; fields: best, move, previousMove, victim, victimSquare] After {previousMove}, the {victim} on {victimSquare} lost its protection. {best} would have won it; {move} misses that chance.

**Analytical**
- `missed-capture-after-defender-left.a.01` [shared; analysis; fields: best, move, victim, victimSquare] The preceding move removed adequate protection of the {victim} on {victimSquare}; {best} wins it, unlike {move}.

**Uninterested but Interested**
- `missed-capture-after-defender-left.ubi.01` [your; deadpan] There was material available for you to take. Instead we have decided to leave it in the shop.
- `missed-capture-after-defender-left.ubi.02` [your; deadpan; fields: best] {best} would have picked something up. We apparently aren't accepting deliveries today.
- `missed-capture-after-defender-left.ubi.03` [opponent; deadpan] They could have taken material and didn't. How unexpectedly considerate.

### `attacker-captured-saves-target` · Removing an attacker to protect a piece

**Eligibility:** Actual move legally captures a specific threatening attacker and neutralises the verified profitable capture against a stationary friendly target; no comparable replacement threat.
**Modular:** No

**Uninterested**
- `attacker-captured-saves-target.u.01` [shared; minimal] Takes the attacker.
- `attacker-captured-saves-target.u.02` [shared; minimal] Problem dealt with.

**Enthusiastic**
- `attacker-captured-saves-target.e.01` [shared; explanation; fields: move, victim, victimSquare] {move} takes the attacker and saves the {victim} on {victimSquare}. Sometimes the simplest defence is removing the problem entirely.

**Analytical**
- `attacker-captured-saves-target.a.01` [shared; analysis; fields: capturedTarget, move, victim, victimSquare] {move} removes {capturedTarget}, neutralising the previously profitable capture against the {victim} on {victimSquare}.

### `reinforced-target` · Adding adequate protection

**Eligibility:** Move adds a legal defender to a threatened friendly target; compare the formerly profitable attack with checked after-line showing it no longer works.
**Modular:** No

**Uninterested**
- `reinforced-target.u.01` [shared; minimal] More protection.
- `reinforced-target.u.02` [shared; minimal] Another defender.
- `reinforced-target.u.03` [shared; minimal] That’s defended.

**Enthusiastic**
- `reinforced-target.e.01` [shared; explanation; fields: defenceReason, move, movingPiece, oldThreat, victim, victimSquare] {move} adds the {movingPiece} as a defender of the {victim} on {victimSquare}. The old capture {oldThreat} no longer works: {defenceReason}.

**Analytical**
- `reinforced-target.a.01` [shared; analysis; fields: defenceReason, dest, move, oldThreat] After {move}, the added legal defender on {dest} neutralises {oldThreat}; {defenceReason}.

### `interpose-attack` · Blocking an attack on a piece

**Eligibility:** Move interposes between enemy slider and friendly threatened target, neutralising prior profitable attack; verify interposed piece is not just lost without compensation.
**Modular:** No

**Uninterested**
- `interpose-attack.u.01` [shared; minimal] Blocks the attack.
- `interpose-attack.u.02` [shared; minimal] Interposes.

**Enthusiastic**
- `interpose-attack.e.01` [shared; explanation; fields: defenceReason, dest, move, movingPiece, victim, victimSquare] {move} puts the {movingPiece} on {dest}, between the attacker and the {victim} on {victimSquare}. {defenceReason}.

**Analytical**
- `interpose-attack.a.01` [shared; analysis; fields: move, ray, victim, victimSquare] The interposition {move} blocks {ray} and neutralises the prior threat against the {victim} on {victimSquare}.

### `forced-recapture-fails` · Automatic recapture loses material

**Eligibility:** Actual recapture has adverse grade and verified line showing material loss; stronger legal alternative avoids the loss. Do not equate any recapture with a mistake.
**Modular:** No

**Uninterested**
- `forced-recapture-fails.u.01` [shared; minimal] Move order matters.
- `forced-recapture-fails.u.02` [shared; minimal] That first, then.
- `forced-recapture-fails.u.03` [shared; minimal] Timing.

**Enthusiastic**
- `forced-recapture-fails.e.01` [shared; explanation; fields: best, move, reply, replyBenefit] Taking back with {move} runs into {reply}, which would {replyBenefit}. Try {best} instead.

**Analytical**
- `forced-recapture-fails.a.01` [shared; analysis; fields: best, move, reply, replyOutcome] The recapture {move} permits {reply}, with this consequence: {replyOutcome}; {best} avoids the loss.

### `missed-intermediate-check` · Missing a checking in-between move

**Eligibility:** Preferred branch inserts a legal check before expected capture/recapture, improving result; actual branch misses it; verified continuation.
**Modular:** No

**Uninterested**
- `missed-intermediate-check.u.01` [shared; minimal] Missed it.
- `missed-intermediate-check.u.02` [shared; minimal] There was a chance.
- `missed-intermediate-check.u.03` [shared; minimal; fields: best] Should’ve played {best}.
- `missed-intermediate-check.u.04` [shared; minimal] Opportunity gone.
- `missed-intermediate-check.u.05` [shared; minimal] Ah well.

**Enthusiastic**
- `missed-intermediate-check.e.01` [shared; explanation; fields: best, bestLine] Before taking back, there was time for {best}! Try {bestLine}.

**Analytical**
- `missed-intermediate-check.a.01` [shared; analysis; fields: best, bestLine] The alternative {best} inserts a checking move before the expected recapture, improving the result as shown by {bestLine}.

**Uninterested but Interested**
- `missed-intermediate-check.42.ubi.008` [shared; banter] A useful intermediate check was available and has been overlooked. The sequence could have been considerably more productive.
- `missed-intermediate-check.42.ubi.009` [shared; banter] The forcing move was available before the obvious reply. I was hoping somebody would make use of it.

### `checking-without-benefit` · Check that misses a stronger option

**Eligibility:** Played legal check has adverse grade; preferred legal alternative clearly better; no claim check always bad; specific threat only if verified.
**Modular:** No

**Uninterested**
- `checking-without-benefit.u.01` [shared; minimal] Check, but not best.
- `checking-without-benefit.u.02` [shared; minimal] A check.

**Enthusiastic**
- `checking-without-benefit.e.01` [shared; explanation; fields: best, bestBenefit, move] {move} is check, but {best} would {bestBenefit}. A check is a candidate, not an obligation.

**Analytical**
- `checking-without-benefit.a.01` [shared; analysis; fields: best, bestBenefit, move] The checking move {move} is inferior to {best}, which would {bestBenefit}.

**Uninterested but Interested**
- `checking-without-benefit.42.ubi.005` [shared; banter] A check has been played, but there was a more useful option. The urgent-looking move was not the best answer.
- `checking-without-benefit.42.ubi.006` [shared; banter] The king has received a notification without the checking side getting the full benefit of the turn.

### `missed-quiet-defence` · Quiet defence missed

**Eligibility:** Verified threat persists after played move; preferred nonchecking noncapture move neutralises it and improves result.
**Modular:** No

**Uninterested**
- `missed-quiet-defence.u.01` [shared; minimal] Missed the defence.
- `missed-quiet-defence.u.02` [shared; minimal; fields: best] {best} would defend.

**Enthusiastic**
- `missed-quiet-defence.e.01` [shared; explanation; fields: best, bestMethod, move, oldThreat] {move} leaves {oldThreat} available. The quiet move {best} would stop it by {bestMethod}.

**Analytical**
- `missed-quiet-defence.a.01` [shared; analysis; fields: best, bestMethod, move, oldThreat] The threat {oldThreat} survives {move}; {best} neutralises it by {bestMethod}.

### `castling-into-attack` · Castling into a concrete attack

**Eligibility:** Actual legal castle materially worsens evaluation because specific verified attack becomes available against castled king. Do not infer unsafe from pawn shape alone.
**Modular:** No

**Uninterested**
- `castling-into-attack.u.01` [shared; minimal] King’s in danger.
- `castling-into-attack.u.02` [shared; minimal] Not the safest castle.

**Enthusiastic**
- `castling-into-attack.e.01` [shared; explanation; fields: kingDest, move, reply, replyReason] {move} gets the king to {kingDest}, but that square is vulnerable to {reply}. {replyReason}.

**Analytical**
- `castling-into-attack.a.01` [shared; analysis; fields: kingDest, move, reply, replyOutcome] Castling with {move} permits the concrete attack {reply} against the king on {kingDest}; {replyOutcome}.

**Uninterested but Interested**
- `castling-into-attack.42.ubi.005` [shared; banter] The king has relocated into a concrete attack. Not the security upgrade I was hoping for.
- `castling-into-attack.42.ubi.006` [shared; banter] Castling is normally associated with safety. This particular relocation has introduced a rather serious problem.

### `quiet-move-stops-fork` · Preventing a specific fork

**Eligibility:** Before move opponent had verified fork threat against named friendly targets; after move fork fails or is unavailable with checked reason.
**Modular:** No

**Uninterested**
- `quiet-move-stops-fork.u.01` [shared; minimal] Stops the threat.
- `quiet-move-stops-fork.u.02` [shared; minimal] That’ll defend it.
- `quiet-move-stops-fork.u.03` [shared; minimal] Danger dealt with.

**Enthusiastic**
- `quiet-move-stops-fork.e.01` [shared; explanation; fields: defenceReason, move, oldThreat] {move} quietly takes the fork {oldThreat} out of the position. {defenceReason}.

**Analytical**
- `quiet-move-stops-fork.a.01` [shared; analysis; fields: move, oldThreat, playedMethod] The relocation {move} prevents the prior fork threat {oldThreat} by {playedMethod}.

**Uninterested but Interested**
- `quiet-move-stops-fork.42.ubi.006` [shared; banter] A fork has been prevented before it could become a problem. I appreciate the advance notice.
- `quiet-move-stops-fork.42.ubi.007` [shared; banter] The two-target complication has been avoided. A rather sensible bit of prevention.

### `missed-fork-by-moving-target` · Allowing a new fork

**Eligibility:** Actual move relocates a named friendly piece into a geometry where a legal enemy fork of two valuable targets is available and meaningful; compare before/after.
**Modular:** No

**Uninterested**
- `missed-fork-by-moving-target.u.01` [shared; minimal] Allows a fork.
- `missed-fork-by-moving-target.u.02` [shared; minimal; fields: reply] Watch {reply}.

**Enthusiastic**
- `missed-fork-by-moving-target.e.01` [shared; explanation; fields: dest, move, movingPiece, reply, replyTargetA, replyTargetB] {move} puts the {movingPiece} on {dest}, and now {reply} can fork {replyTargetA} and {replyTargetB}.

**Analytical**
- `missed-fork-by-moving-target.a.01` [shared; analysis; fields: move, reply, replyTargetA, replyTargetB] The relocation {move} creates the fork geometry exploited by {reply} against {replyTargetA} and {replyTargetB}.

**Uninterested but Interested**
- `missed-fork-by-moving-target.42.ubi.005` [shared; banter] That relocation has created a fork opportunity. An unfortunate choice of destination.
- `missed-fork-by-moving-target.42.ubi.006` [shared; banter] One piece moved into a situation where two pieces can now be attacked together. A logistical error.

### `trade-opens-file` · Exchange opens a useful file

**Eligibility:** Actual capture/recapture sequence removes file pawns and creates verified usable rook access to named target; if only prospective use conditional wording.
**Modular:** No

**Uninterested**
- `trade-opens-file.u.01` [shared; minimal] Opens the file.
- `trade-opens-file.u.02` [shared; minimal] File opens up.

**Enthusiastic**
- `trade-opens-file.e.01` [shared; explanation; fields: file, move, rookTargetIdea] The exchange with {move} opens the {file}-file. {rookTargetIdea}.

**Analytical**
- `trade-opens-file.a.01` [shared; analysis; fields: file, rookTargetIdea, tradeLine] The exchange {tradeLine} opens the {file}-file, creating rook access: {rookTargetIdea}.

### `improves-piece-with-tempo` · Improvement with attack

**Eligibility:** Mover improves verified mobility or occupation of useful square and creates a meaningful attack on named enemy target, with credible response; no forced retreat claim without proof.
**Modular:** No

**Uninterested**
- `improves-piece-with-tempo.u.01` [shared; minimal] Gains time.
- `improves-piece-with-tempo.u.02` [shared; minimal] With tempo.
- `improves-piece-with-tempo.u.03` [shared; minimal] An attack as well.

**Enthusiastic**
- `improves-piece-with-tempo.e.01` [shared; explanation; fields: dest, move, movingPiece, target] {move} gets the {movingPiece} to {dest} and attacks {target} at the same time. Two useful jobs, one move.

**Analytical**
- `improves-piece-with-tempo.a.01` [shared; analysis; fields: move, movingPiece, target] {move} improves the activity of the {movingPiece} and creates a new meaningful attack on {target}.

### `blocks-own-bishop` · Restricting own bishop

**Eligibility:** Move puts friendly pawn/piece on verified ray reducing bishop's usable mobility; adverse evaluation mechanism supported against alternative; no unsupported claim bishop permanently bad.
**Modular:** No

**Uninterested**
- `blocks-own-bishop.u.01` [shared; minimal] Bishop blocked.
- `blocks-own-bishop.u.02` [shared; minimal] Blocks its own piece.

**Enthusiastic**
- `blocks-own-bishop.e.01` [shared; explanation; fields: best, bestBenefit, bishopSquare, dest, move, ray] {move} puts a friendly piece on {dest}, blocking the bishop on {bishopSquare} along {ray}. {best} would {bestBenefit}.

**Analytical**
- `blocks-own-bishop.a.01` [shared; analysis; fields: bishopSquare, dest, mobilityChange, move, ray] {move} reduces mobility of the bishop on {bishopSquare} by occupying {dest} on {ray}; {mobilityChange}.

**Uninterested but Interested**
- `blocks-own-bishop.42.ubi.005` [shared; banter] That move restricts a friendly bishop. I would have preferred not to create an internal obstacle.
- `blocks-own-bishop.42.ubi.006` [shared; banter] The bishop has lost some room because of its own side's move. An unnecessary logistical complication.

### `creates-back-rank-weakness` · Creating back-rank vulnerability

**Eligibility:** Actual move removes a necessary escape/guard and allows verified back-rank attack; if mate not proved say threat/capture only.
**Modular:** No

**Uninterested**
- `creates-back-rank-weakness.u.01` [shared; minimal] Back rank’s vulnerable.
- `creates-back-rank-weakness.u.02` [shared; minimal] Watch the back rank.

**Enthusiastic**
- `creates-back-rank-weakness.e.01` [shared; explanation; fields: move, reply, replyReason] {move} leaves the back rank vulnerable. {reply} would exploit the missing protection: {replyReason}.

**Analytical**
- `creates-back-rank-weakness.a.01` [shared; analysis; fields: lostGuard, move, reply] After {move}, the loss of {lostGuard} permits the verified back-rank threat {reply}.

### `creates-luft` · Creating a usable escape square

**Eligibility:** Pawn move creates safe legal king escape against a verified back-rank threat; check no other danger defeats move's purpose.
**Modular:** No

**Uninterested**
- `creates-luft.u.01` [shared; minimal] Room for the king.
- `creates-luft.u.02` [shared; minimal] Escape square.

**Enthusiastic**
- `creates-luft.e.01` [shared; explanation; fields: escapeSquare, move, oldThreat] {move} gives the king an escape square on {escapeSquare}. The previous back-rank threat {oldThreat} no longer works.
- `creates-luft.e.02` [shared; explanation; fields: escapeSquare, oldThreat] A little breathing room for the king on {escapeSquare}. The old threat {oldThreat} no longer works.

**Analytical**
- `creates-luft.a.01` [shared; analysis; fields: escapeSquare, move, oldThreat] {move} creates a legal king escape at {escapeSquare}, neutralising {oldThreat}.

**Uninterested but Interested**
- `creates-luft.42.ubi.006` [shared; banter] The king has been given an escape square. A sensible improvement to the emergency arrangements.
- `creates-luft.42.ubi.007` [shared; banter] A little room for the king to leave if necessary. I do approve of precautionary planning.

### `passed-pawn-supported` · Supporting a passed pawn

**Eligibility:** Move adds real legal protection or improves verified advance of own passed pawn; no claim unstoppable without proof.
**Modular:** No

**Uninterested**
- `passed-pawn-supported.u.01` [shared; minimal] Passed pawn.
- `passed-pawn-supported.u.02` [shared; minimal] The passer matters.
- `passed-pawn-supported.u.03` [shared; minimal] That pawn’s going somewhere.

**Enthusiastic**
- `passed-pawn-supported.e.01` [shared; explanation; fields: move, passerEffect, pawnSquare] {move} adds protection to the passed pawn on {pawnSquare}. That matters because {passerEffect}.

**Analytical**
- `passed-pawn-supported.a.01` [shared; analysis; fields: move, passerEffect, pawnSquare] {move} supports the passer on {pawnSquare}; {passerEffect}.

**Uninterested but Interested**
- `passed-pawn-supported.42.ubi.006` [shared; banter] The passed pawn has been given support for its journey. Very responsible.
- `passed-pawn-supported.42.ubi.007` [shared; banter] An important pawn is receiving a bit of help. I am interested to see how far it gets.

### `passed-pawn-lost-support` · Leaving a passer undefended

**Eligibility:** Moved defender withdraws adequate protection from own passed pawn, allowing verified profitable capture with no compensation.
**Modular:** No

**Uninterested**
- `passed-pawn-lost-support.u.01` [shared; minimal] Passer loses protection.
- `passed-pawn-lost-support.u.02` [shared; minimal] Pawn in trouble.

**Enthusiastic**
- `passed-pawn-lost-support.e.01` [shared; explanation; fields: captureReply, move, pawnSquare] {move} removes protection from the passer on {pawnSquare}. Now {captureReply} can win it.

**Analytical**
- `passed-pawn-lost-support.a.01` [shared; analysis; fields: captureReply, move, pawnSquare] The passed pawn on {pawnSquare} loses adequate protection after {move}; {captureReply} is profitable.

**Uninterested but Interested**
- `passed-pawn-lost-support.42.ubi.005` [shared; banter] The passed pawn has lost some important support. Not the ideal time to cancel its escort.
- `passed-pawn-lost-support.42.ubi.006` [shared; banter] The pawn's journey has become less secure. I would have preferred to retain the assistance.

### `king-blocks-pawn` · King stops a passed pawn

**Eligibility:** King occupies or controls verified critical advance/promotion square and holds against calculated line; no claim exact draw without proof.
**Modular:** No

**Uninterested**
- `king-blocks-pawn.u.01` [shared; minimal] Blocks the passer.
- `king-blocks-pawn.u.02` [shared; minimal] King stops the pawn.

**Enthusiastic**
- `king-blocks-pawn.e.01` [shared; explanation; fields: dest, pawnSquare, promotionSquare] King to {dest}, controlling {promotionSquare}. That stops the passer on {pawnSquare}.

**Analytical**
- `king-blocks-pawn.a.01` [shared; analysis; fields: dest, pawnSquare, promotionSquare] The king on {dest} controls the critical square {promotionSquare}, restraining the pawn on {pawnSquare}.

**Uninterested but Interested**
- `king-blocks-pawn.42.ubi.005` [shared; banter] The king has personally intervened in the pawn's travel plans. A direct management decision.
- `king-blocks-pawn.42.ubi.006` [shared; banter] The pawn's route is blocked by the king. That is a rather substantial obstacle.

### `perpetual-continues` · Continuing an established perpetual

**Eligibility:** Mover is the checking side; previous same-side turn established supported repeatable draw; selected check retains the same verified cycle, no actual draw yet.
**Modular:** No

**Uninterested**
- `perpetual-continues.u.01` [shared; minimal] Still checking.
- `perpetual-continues.u.02` [shared; minimal] Perpetual is there.
- `perpetual-continues.u.03` [shared; minimal] Same checking idea.

**Enthusiastic**
- `perpetual-continues.e.01` [shared; explanation; fields: cycleLine] The checks keep coming: {cycleLine}. The drawing resource is intact.
- `perpetual-continues.e.02` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move} keeps the perpetual alive.

**Analytical**
- `perpetual-continues.a.01` [shared; analysis; fields: cycleLine, move] {move} preserves the established perpetual-check cycle {cycleLine}.

**Uninterested but Interested**
- `perpetual-continues.42.ubi.007` [shared; banter] More of the same checking sequence. The king is becoming rather familiar with the route.
- `perpetual-continues.42.ubi.008` [shared; banter] The perpetual remains intact. I am following the repetition with an increasingly well-established routine.

### `only-perpetual-no-sacrifice` · Only drawing move gives perpetual

**Eligibility:** All legal alternatives verified lose; played move holds a draw through perpetual; no sound material offer required. Grade from classifier, not this detector.
**Modular:** No

**Uninterested**
- `only-perpetual-no-sacrifice.u.01` [shared; minimal] Perpetual check.
- `only-perpetual-no-sacrifice.u.02` [shared; minimal] Draw by perpetual.
- `only-perpetual-no-sacrifice.u.03` [shared; minimal] Still checking.

**Enthusiastic**
- `only-perpetual-no-sacrifice.e.01` [shared; explanation; fields: cycleLine, move] Only {move} holds the draw. The trick is the perpetual check in {cycleLine}.
- `only-perpetual-no-sacrifice.e.02` [shared; explanation; fields: cycleLine, move] {move} is the only save: {cycleLine}.

**Analytical**
- `only-perpetual-no-sacrifice.a.01` [shared; analysis; fields: cycleLine, move] Only {move} preserves a draw via the perpetual-check cycle {cycleLine}.

**Uninterested but Interested**
- `only-perpetual-no-sacrifice.42.ubi.007` [shared; banter] The drawing resource depends on perpetual check. An unusually specific way to keep the half point available.
- `only-perpetual-no-sacrifice.42.ubi.008` [shared; banter] There is one way to hold with checks. I would prefer we stick with the useful arrangement.

### `perpetual-available-missed` · Missing a drawing perpetual

**Eligibility:** Preferred line proves a drawable recurring checking route, played move drops to losing; no actual checks claimed in unplayed branch.
**Modular:** No

**Uninterested**
- `perpetual-available-missed.u.01` [shared; minimal] Draw gone.
- `perpetual-available-missed.u.02` [shared; minimal] Could’ve held.
- `perpetual-available-missed.u.03` [shared; minimal] Missed the draw.

**Enthusiastic**
- `perpetual-available-missed.e.01` [shared; explanation; fields: best, cycleLine, move] {best} would have held a draw with {cycleLine}. {move} misses that checking resource and leaves a losing position.

**Analytical**
- `perpetual-available-missed.a.01` [shared; analysis; fields: best, cycleLine, move] The perpetual-check resource {cycleLine} is available with {best}; {move} loses the draw.

**Uninterested but Interested**
- `perpetual-available-missed.42.ubi.006` [shared; banter] There was a drawing perpetual available and it has been left unused. A very frustrating development.
- `perpetual-available-missed.42.ubi.007` [shared; banter] A perfectly useful repetitive checking arrangement was available. The game has selected a less convenient alternative.

### `perpetual-instead-of-win` · Choosing perpetual when a win exists

**Eligibility:** Played line objectively draws through perpetual and preferred reliable winning line exists; not a successful rescue. No claim actual draw unless game ended.
**Modular:** No

**Uninterested**
- `perpetual-instead-of-win.u.01` [shared; minimal] Win gone.
- `perpetual-instead-of-win.u.02` [shared; minimal] Back to level.
- `perpetual-instead-of-win.u.03` [shared; minimal] That lets the win slip.

**Enthusiastic**
- `perpetual-instead-of-win.e.01` [shared; explanation; fields: best, move] The checks after {move} would hold a draw, but {best} was winning. The perpetual is safe, just not the best result here.

**Analytical**
- `perpetual-instead-of-win.a.01` [shared; analysis; fields: best, cycleLine, move] {move} leads to a drawing perpetual through {cycleLine}; {best} retains a winning evaluation.

**Uninterested but Interested**
- `perpetual-instead-of-win.42.ubi.006` [shared; banter] A draw by perpetual is available, but there was a win to pursue. I was hoping for the larger prize.
- `perpetual-instead-of-win.42.ubi.007` [shared; banter] A whole point was available. The checking loop settles for a rather less generous outcome.

### `perpetual-checking-side-breaks` · Checking side breaks own drawing resource

**Eligibility:** Established drawable perpetual; checking side deviates; verified position loses and no equivalent draw remains. Distinct from defender escaping by force.
**Modular:** No

**Uninterested**
- `perpetual-checking-side-breaks.u.01` [shared; minimal] Draw gone.
- `perpetual-checking-side-breaks.u.02` [shared; minimal] Could’ve held.
- `perpetual-checking-side-breaks.u.03` [shared; minimal] Missed the draw.

**Enthusiastic**
- `perpetual-checking-side-breaks.e.01` [shared; explanation; fields: best, cycleLine, move] {move} breaks the checking cycle. {best} would have kept it going with {cycleLine}; now the drawing resource is gone.

**Analytical**
- `perpetual-checking-side-breaks.a.01` [shared; analysis; fields: best, move] The checking side abandons the established perpetual with {move}; {best} preserves the draw, while the played move loses.

### `endgame-mate-quiet-progress` · Quiet move preserves forced mate

**Eligibility:** Reliable mate score for mover persists with same shortest schedule or improves; no check or capture on actual move; no named technique unless separately verified.
**Modular:** No

**Uninterested**
- `endgame-mate-quiet-progress.u.01` [shared; minimal] Still mate.
- `endgame-mate-quiet-progress.u.02` [shared; minimal] Getting there.
- `endgame-mate-quiet-progress.u.03` [shared; minimal] On we go.
- `endgame-mate-quiet-progress.u.04` [shared; minimal] One step closer.
- `endgame-mate-quiet-progress.u.05` [shared; minimal] Not long now.

**Enthusiastic**
- `endgame-mate-quiet-progress.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. No check needed; the forced mate is still on.
- `endgame-mate-quiet-progress.e.02` [shared; explanation; fields: move, nextMateIdea] {nextMateIdea}. That's the point of {move}.
- `endgame-mate-quiet-progress.e.03` [shared; deadpan; fields: move] {move}. Even the quiet moves are on the mating schedule.
- `endgame-mate-quiet-progress.e.04` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] Still heading for mate with {move}.

**Analytical**
- `endgame-mate-quiet-progress.a.01` [shared; analysis; fields: move, nextMateIdea] The quiet move {move} preserves the shortest verified mate; {nextMateIdea}.

**Uninterested but Interested**
- `endgame-mate-quiet-progress.ubi.01` [shared; deadpan] We're still heading towards checkmate. I'm starting to consider what to have after the game.
- `endgame-mate-quiet-progress.ubi.02` [shared; deadpan] Another step towards the finish. The credits are warming up.
- `endgame-mate-quiet-progress.ubi.03` [shared; deadpan] The mating sequence continues. I am respectfully reserving my applause for the actual ending.

### `winning-endgame-no-mate-proof` · Routine accurate winning ending without mate proof

**Eligibility:** Mover is winning by reliable score/tablebase and played move preserves win band; no reliable mate score or proof; actual grade not adverse.
**Modular:** No

**Uninterested**
- `winning-endgame-no-mate-proof.u.01` [shared; minimal] Still winning.
- `winning-endgame-no-mate-proof.u.02` [shared; minimal] Carry on.
- `winning-endgame-no-mate-proof.u.03` [shared; minimal] No need to fuss.
- `winning-endgame-no-mate-proof.u.04` [shared; minimal] Fine.
- `winning-endgame-no-mate-proof.u.05` [shared; minimal] On we go.
- `winning-endgame-no-mate-proof.u.06` [shared; minimal; fields: move] {move}. Still ahead.

**Enthusiastic**
- `winning-endgame-no-mate-proof.e.01` [shared; observation; fields: boardAction, move] {move} {boardAction}. Still winning.
- `winning-endgame-no-mate-proof.e.02` [your; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] You're winning. Keep it uncomplicated.
- `winning-endgame-no-mate-proof.e.03` [opponent; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] They're still winning after {move}.
- `winning-endgame-no-mate-proof.e.04` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move] {move}. No need to audition for a tactics puzzle.
- `winning-endgame-no-mate-proof.e.05` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. The advantage remains.
- `winning-endgame-no-mate-proof.e.06` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: boardAction, move] A little endgame housekeeping. {move} {boardAction}.

**Analytical**
- `winning-endgame-no-mate-proof.a.01` [shared; analysis; fields: move, moverColor, playedAction] {move} {playedAction}; the evaluation remains winning for {moverColor}, without a verified mate claim.

**Uninterested but Interested**
- `winning-endgame-no-mate-proof.ubi.01` [shared; deadpan] Still winning. I'm quite happy to watch this without an accompanying lecture.
- `winning-endgame-no-mate-proof.ubi.02` [shared; deadpan] The advantage remains. Nothing particularly dramatic, which is probably for the best.

### `winning-endgame-mate-delayed` · Longer mate but win retained

**Eligibility:** Mover has reliable forced mate after actual move; comparable preferred mate shorter after ply accounting; no loss of win.
**Modular:** No

**Uninterested**
- `winning-endgame-mate-delayed.u.01` [shared; minimal] Still mate. Slower, though.
- `winning-endgame-mate-delayed.u.02` [shared; minimal] Taking the scenic route.
- `winning-endgame-mate-delayed.u.03` [shared; minimal] Mate’s still there.

**Enthusiastic**
- `winning-endgame-mate-delayed.e.01` [shared; explanation; fields: best, move] Mate is still there after {move}, but {best} would finish sooner.
- `winning-endgame-mate-delayed.e.02` [shared; deadpan; fields: best, move] {move} takes the scenic route to mate. {best} was quicker.
- `winning-endgame-mate-delayed.e.03` [shared; explanation; fields: best, move] {move} keeps the forced mate. No need to hurry, though {best} was quicker.

**Analytical**
- `winning-endgame-mate-delayed.a.01` [shared; analysis; fields: move, playedRootMateDistance, rootMateDistance] The forced win survives {move}, but the mate distance increases from {rootMateDistance} to {playedRootMateDistance} compared at the same root.

**Uninterested but Interested**
- `winning-endgame-mate-delayed.ubi.01` [shared; deadpan] The mate is still there, just taking the scenic route. I suppose we have time.
- `winning-endgame-mate-delayed.ubi.02` [shared; deadpan] We can still finish this, but apparently the credits have been postponed.

### `endgame-stalemate-near-miss` · Preserving a win by avoiding stalemate

**Eligibility:** Preferred or played move avoids an independently verified immediate stalemate alternative; winning outcome preserved; actual move is not stalemate.
**Modular:** No

**Uninterested**
- `endgame-stalemate-near-miss.u.01` [shared; minimal] Avoids stalemate.
- `endgame-stalemate-near-miss.u.02` [shared; minimal] Still winning.
- `endgame-stalemate-near-miss.u.03` [shared; minimal] No stalemate.

**Enthusiastic**
- `endgame-stalemate-near-miss.e.01` [shared; explanation; fields: badAlternative, move, otherColor] {move} keeps the win without stalemating the king. {badAlternative} would leave {otherColor} with no legal moves and no check.

**Analytical**
- `endgame-stalemate-near-miss.a.01` [shared; analysis; fields: badAlternative, move] {move} preserves the winning position; the rejected alternative {badAlternative} results in stalemate.

**Uninterested but Interested**
- `endgame-stalemate-near-miss.42.ubi.006` [shared; banter] A stalemate has been avoided and the winning position remains. I appreciate getting that detail right.
- `endgame-stalemate-near-miss.42.ubi.007` [shared; banter] A potentially embarrassing draw was available as an alternative. Fortunately the game has not selected it.

### `first-move-white` · White’s first move from the standard initial position

**Eligibility:** First actual White ply, standard initial position; use verified literal board action. Opening purpose requires independent evidence.
**Modular:** No

**Uninterested**
- `first-move-white.u.01` [shared; minimal] And we’re off.
- `first-move-white.u.02` [shared; minimal] Game begins.
- `first-move-white.u.03` [shared; minimal; fields: move] {move}.
- `first-move-white.u.04` [shared; minimal] A game of chess, then.
- `first-move-white.u.05` [shared; minimal] Right. Let’s begin.
- `first-move-white.42.u.017` [shared; minimal] Started.
- `first-move-white.42.u.018` [shared; minimal] Off we go.
- `first-move-white.42.u.019` [shared; minimal] First move.

**Enthusiastic**
- `first-move-white.e.01` [shared; explanation; guards: Requires verified opening purpose.; fields: move, openingPoint] And we're off! {move}. {openingPoint}.
- `first-move-white.e.02` [your; explanation; guards: Requires verified opening purpose.; fields: move, openingPoint] You start with {move}. {openingPoint}.
- `first-move-white.e.03` [opponent; explanation; guards: Requires verified opening purpose.; fields: move, openingPoint] They open with {move}. {openingPoint}.
- `first-move-white.e.04` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. A game of chess has officially begun.
- `first-move-white.e.05` [shared; deadpan; fields: move] The board has been disturbed. {move}.
- `first-move-white.e.06` [shared; explanation; fields: boardAction, move] {move} opens the game. {boardAction}.
- `first-move-white.42.e.020` [shared; explanation; fields: move] We’re off with {move}!
- `first-move-white.42.e.021` [shared; explanation; fields: move] The game begins with {move}.

**Analytical**
- `first-move-white.a.01` [shared; analysis; fields: boardAction, move, openingPoint] White begins with {move}, which {boardAction}. {openingPoint}.
- `first-move-white.a.02` [shared; analysis; fields: boardAction, move] White opens with {move}, which {boardAction}.
- `first-move-white.42.a.022` [shared; analysis; fields: move] The standard-start game begins with {move}.

**Uninterested but Interested**
- `first-move-white.ubi.01` [shared; deadpan; fields: move] And we're off with {move}! I have high hopes for this game, and absolutely no guarantees.
- `first-move-white.ubi.02` [shared; deadpan] Welcome to the chess. We've moved one piece and the drama is still largely theoretical.
- `first-move-white.ubi.03` [shared; deadpan; fields: move] {move} to begin. Lovely. Let's see how long it takes for something ridiculous to happen.
- `first-move-white.42.ubi.023` [shared; banter] And we are underway! I have arrived with enthusiasm and a very modest commitment to analysis.
- `first-move-white.42.ubi.024` [shared; banter] First move on the board. I am optimistic, mainly because nothing has gone wrong yet.
- `first-move-white.42.ubi.025` [shared; banter] Welcome to the game. I intend to watch with considerable interest and explain with considerably less.
- `first-move-white.42.ubi.026` [shared; banter] We have a first move! The possibilities are extensive and I am not going to enumerate them.

### `first-move-black` · Black’s first response

**Eligibility:** First actual Black ply from the standard start; use actual move and literal board action. Opening purpose requires independent evidence.
**Modular:** No

**Uninterested**
- `first-move-black.u.01` [shared; minimal] Black replies.
- `first-move-black.u.02` [shared; minimal] And now Black.
- `first-move-black.u.03` [shared; minimal; fields: move] {move}.
- `first-move-black.u.04` [shared; minimal] Both sides underway.
- `first-move-black.42.u.014` [shared; minimal] Reply.
- `first-move-black.42.u.015` [shared; minimal] Black moves.

**Enthusiastic**
- `first-move-black.e.01` [shared; explanation; guards: Requires verified opening purpose.; fields: move, openingPoint] Black answers with {move}. {openingPoint}.
- `first-move-black.e.02` [your; explanation; guards: Requires verified opening purpose.; fields: move, openingPoint] Your reply is {move}. {openingPoint}.
- `first-move-black.e.03` [opponent; explanation; guards: Requires verified opening purpose.; fields: move, openingPoint] They respond with {move}. {openingPoint}.
- `first-move-black.e.04` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. Now both sides are underway.
- `first-move-black.e.05` [shared; deadpan; fields: move] Black has joined the proceedings: {move}.
- `first-move-black.42.e.016` [shared; explanation; fields: move] Black replies with {move}.
- `first-move-black.42.e.017` [shared; explanation; fields: move] And Black joins in with {move}.

**Analytical**
- `first-move-black.a.01` [shared; analysis; fields: boardAction, move, openingPoint] Black's first move, {move}, {boardAction}. {openingPoint}.
- `first-move-black.a.02` [shared; analysis; fields: boardAction, move] Black answers with {move}, which {boardAction}.
- `first-move-black.42.a.018` [shared; analysis; fields: move] Black's first reply is {move}.

**Uninterested but Interested**
- `first-move-black.ubi.01` [shared; deadpan; fields: move] Black has responded with {move}. Both parties have officially attended the meeting.
- `first-move-black.ubi.02` [shared; deadpan] And now the other side joins in. It would have been a rather short game otherwise.
- `first-move-black.42.ubi.019` [shared; banter] Black has joined the proceedings. Excellent, we now have all the necessary participants.
- `first-move-black.42.ubi.020` [shared; banter] The reply has arrived. I am looking forward to seeing what this becomes.
- `first-move-black.42.ubi.021` [shared; banter] Both players have now moved. A promising start for the basic operation of a chess game.

### `first-move-custom` · First move from a custom starting position

**Eligibility:** First recorded legal move from FEN or nonstandard start; do not assume an opening or suppress an adverse grade.
**Modular:** No

**Uninterested**
- `first-move-custom.u.01` [shared; minimal] Here we go.
- `first-move-custom.u.02` [shared; minimal; fields: move] {move}.
- `first-move-custom.u.03` [shared; minimal] Starting from here.

**Enthusiastic**
- `first-move-custom.e.01` [shared; explanation; fields: boardAction, move] We start from this position with {move}. {boardAction}.
- `first-move-custom.e.02` [shared; explanation; fields: move, moverColor, playedReason] {moverColor} plays {move} first. {playedReason}.

**Analytical**
- `first-move-custom.a.01` [shared; analysis; fields: boardAction, move] The first recorded move from the supplied starting position is {move}; it {boardAction}.

**Uninterested but Interested**
- `first-move-custom.ubi.01` [shared; deadpan; fields: move] We begin from this position with {move}. I've arrived partway through the story, apparently.
- `first-move-custom.ubi.02` [shared; deadpan; fields: move] {move} starts our little journey from here. I am curious how this one ends.

### `last-move-timeout` · Final recorded move: timeout

**Eligibility:** Final recorded ply; trustworthy explicit termination metadata identifies the timed-out player and actual result. Do not infer the result from flag alone.
**Modular:** No

**Uninterested**
- `last-move-timeout.u.01` [shared; minimal; fields: timedOutColor] Time. {timedOutColor} flagged.
- `last-move-timeout.u.02` [shared; minimal] Clock decides it.

**Enthusiastic**
- `last-move-timeout.e.01` [shared; explanation; fields: move, timedOutColor] {move} was the last move. {timedOutColor} ran out of time.
- `last-move-timeout.e.02` [shared; explanation; fields: move, result, timedOutColor] The clock decides this one. {timedOutColor} flagged after {move}; {result}.

**Analytical**
- `last-move-timeout.a.01` [shared; analysis; fields: move, result, timedOutColor] The game terminates on time after {move}; {timedOutColor} flagged and the recorded result is {result}.

**Uninterested but Interested**
- `last-move-timeout.ubi.01` [shared; deadpan; fields: timedOutColor] {timedOutColor} ran out of time. The clock, rather rudely, has had the final word.
- `last-move-timeout.ubi.02` [shared; deadpan] Time is up. Apparently the clock was less patient than I was.

### `last-move-agreement` · Final recorded move: agreed draw

**Eligibility:** Final recorded ply and explicit draw agreement metadata; not merely result 1/2–1/2.
**Modular:** No

**Uninterested**
- `last-move-agreement.u.01` [shared; minimal] Agreed draw.
- `last-move-agreement.u.02` [shared; minimal] They agreed to draw.

**Enthusiastic**
- `last-move-agreement.e.01` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] After {move}, the players agreed to a draw.
- `last-move-agreement.e.02` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] That’s where they called it a draw: {move}.
- `last-move-agreement.e.03` [shared; explanation; fields: finalContext, move] {move} was the last move before the draw agreement. {finalContext}.

**Analytical**
- `last-move-agreement.a.01` [shared; analysis; fields: finalContext, move] After {move}, the players agree to a draw; {finalContext}.

**Uninterested but Interested**
- `last-move-agreement.ubi.01` [shared; deadpan] They've agreed a draw. A surprisingly diplomatic conclusion to all that moving about.
- `last-move-agreement.ubi.02` [shared; deadpan] An agreed draw. Everyone has decided that a little less chess would be agreeable.

### `last-move-unknown` · Final recorded move: unknown termination

**Eligibility:** Final recorded ply and known final result, but no reliable termination reason. Do not infer cause.
**Modular:** No

**Uninterested**
- `last-move-unknown.u.01` [shared; minimal] That’s the last move.
- `last-move-unknown.u.02` [shared; minimal; fields: result] {result}. Reason unspecified.

**Enthusiastic**
- `last-move-unknown.e.01` [shared; explanation; fields: move, result] The game record ends at {move}, with result {result}.
- `last-move-unknown.e.02` [shared; explanation; fields: move, result] And that is the last recorded move. {move}; {result}. The reason isn’t given.

**Analytical**
- `last-move-unknown.a.01` [shared; analysis; fields: move, result] The last recorded move is {move}; result {result}. Termination reason unconfirmed.

**Uninterested but Interested**
- `last-move-unknown.ubi.01` [shared; deadpan; fields: move] And that's the last recorded move, {move}. I won't invent a dramatic reason for the ending.
- `last-move-unknown.42.ubi.007` [shared; banter] That is the last recorded move. The ending itself has not provided a detailed explanation.

### `last-move-incomplete` · End of incomplete game record

**Eligibility:** Final supplied ply; result * or unknown; no actual terminal board event.
**Modular:** No

**Uninterested**
- `last-move-incomplete.u.01` [shared; minimal] Record ends here.
- `last-move-incomplete.u.02` [shared; minimal] No result recorded.

**Enthusiastic**
- `last-move-incomplete.e.01` [shared; reaction; guards: Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism., Reaction budget applies; critical positions with available causal evidence must use that evidence.] That is as far as this game goes. No result recorded.
- `last-move-incomplete.e.02` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. That is the last move we have, but the result is missing.

**Analytical**
- `last-move-incomplete.a.01` [shared; analysis; fields: move] The supplied record ends at {move}; the game result is unfinished or unknown.

**Uninterested but Interested**
- `last-move-incomplete.ubi.01` [shared; deadpan] That's where the record stops. I was expecting another episode, but apparently this is all we've got.
- `last-move-incomplete.42.ubi.007` [shared; banter] And that is where the record stops. No actual ending has been supplied, which is a little unsatisfying.

### `last-move-adjudication` · Final move: other confirmed termination

**Eligibility:** Final recorded ply and trustworthy explicit termination reason (e.g. adjudication or abandonment) and result; not resignation or timeout.
**Modular:** No

**Uninterested**
- `last-move-adjudication.u.01` [shared; minimal; fields: terminationReason] Game ends by {terminationReason}.
- `last-move-adjudication.u.02` [shared; minimal; fields: result] That’s the end. {result}.

**Enthusiastic**
- `last-move-adjudication.e.01` [shared; explanation; fields: move, terminationReason] The game ends after {move}, by {terminationReason}.
- `last-move-adjudication.e.02` [shared; explanation; fields: move, result, terminationReason] {move} was the last move; {terminationReason} decided the result, {result}.

**Analytical**
- `last-move-adjudication.a.01` [shared; analysis; fields: move, result, terminationReason] Recorded termination after {move}: {terminationReason}; result {result}.

**Uninterested but Interested**
- `last-move-adjudication.ubi.01` [shared; deadpan] That's the end of the recorded game. A rather administrative final chapter.

### `great-only-winning` · Great: only move retaining a winning edge

**Eligibility:** Great grade; at least two legal moves; only the played move retains winning band, with exhaustive uniqueProof. Require a verified mechanism for explanatory variants.
**Modular:** No

**Uninterested**
- `great-only-winning.u.01` [shared; minimal] Only move staying winning.
- `great-only-winning.u.02` [shared; minimal] Only one keeps the advantage.
- `great-only-winning.u.03` [shared; minimal; fields: move] {move}. Good find.

**Enthusiastic**
- `great-only-winning.e.01` [shared; explanation; fields: move, playedReason] That's the one! Only {move} keeps the winning advantage. {playedReason}.
- `great-only-winning.e.02` [shared; explanation; fields: badAlternative, badOutcome, move] {move} is the only move that keeps the winning advantage. {badAlternative} would allow {badOutcome}.
- `great-only-winning.e.03` [your; explanation; fields: move, playedReason] You found it! Only {move} keeps the winning advantage. {playedReason}.
- `great-only-winning.e.04` [opponent; explanation; fields: move, playedReason] Credit to them: only {move} keeps the winning advantage. {playedReason}.

**Analytical**
- `great-only-winning.a.01` [shared; analysis; fields: badAlternative, badReason, move, playedReason] Only {move} retains the winning outcome among the verified legal alternatives; {playedReason}. {badAlternative} fails because {badReason}.
- `great-only-winning.a.02` [shared; analysis; fields: move, playedReason] {move} is the sole legal candidate retaining a winning evaluation; {playedReason}.

**Uninterested but Interested**
- `great-only-winning.ubi.01` [shared; deadpan; fields: move] Only one good answer, and {move} was it. That's a rather impressive way to avoid a very annoying conversation.
- `great-only-winning.ubi.02` [your; deadpan] You found the one move that does the job! I would have spent considerably longer looking at the ceiling.
- `great-only-winning.ubi.03` [opponent; deadpan] They found the one move they needed. How unnecessarily competent of them.
- `great-only-winning.42.ubi.013` [shared; banter] Only one move keeps the win and it has been played. I am very pleased this did not become a disaster.
- `great-only-winning.42.ubi.014` [shared; banter] A single winning choice. Excellent. I would not have enjoyed watching the other options.

### `great-only-good` · Great: only acceptable move

**Eligibility:** Great grade; at least two legal moves; played move alone meets quality threshold, exhaustive uniqueProof; do not imply draw or win unless verified.
**Modular:** No

**Uninterested**
- `great-only-good.u.01` [shared; minimal] Only good move.
- `great-only-good.u.02` [shared; minimal; fields: move] {move}. Only one that works.
- `great-only-good.u.03` [shared; minimal] Had to find that.
- `great-only-good.u.04` [shared; minimal] Good find.

**Enthusiastic**
- `great-only-good.e.01` [shared; explanation; fields: move, playedReason] That's the one! Only {move} is good enough here. {playedReason}.
- `great-only-good.e.02` [shared; explanation; fields: badAlternative, badOutcome, move] {move} is the only good move here. {badAlternative} would allow {badOutcome}.
- `great-only-good.e.03` [your; explanation; fields: move, playedReason] You found it! Only {move} works here. {playedReason}.
- `great-only-good.e.04` [opponent; explanation; fields: move, playedReason] Credit to them: only {move} works here. {playedReason}.
- `great-only-good.e.05` [shared; explanation; fields: move, playedReason] Only {move} keeps the position in good shape. {playedReason}.
- `great-only-good.e.06` [your; explanation; fields: move, playedReason] There were other legal moves, but you needed {move}. {playedReason}.

**Analytical**
- `great-only-good.a.01` [shared; analysis; fields: badAlternative, badReason, move, playedReason] {move} is the sole move meeting the quality threshold in the verified legal set; {playedReason}. {badAlternative} fails because {badReason}.
- `great-only-good.a.02` [your; analysis; fields: badAlternative, badReason, legalCount, move, playedAction] Your move, {move}, is the sole acceptable move out of {legalCount} legal moves. It {playedAction}; {badAlternative} fails because {badReason}.
- `great-only-good.a.03` [opponent; analysis; fields: badAlternative, badOutcome, legalCount, move, playedReason] Your opponent's move {move} is the sole acceptable move out of {legalCount} legal moves. {playedReason}; {badAlternative} would allow {badOutcome}.
- `great-only-good.a.04` [shared; analysis; fields: move, playedReason] Only {move} meets the quality threshold; {playedReason}.

**Uninterested but Interested**
- `great-only-good.ubi.01` [shared; deadpan; fields: move] Only one good answer, and {move} was it. That's a rather impressive way to avoid a very annoying conversation.
- `great-only-good.ubi.02` [your; deadpan] You found the one move that does the job! I would have spent considerably longer looking at the ceiling.
- `great-only-good.ubi.03` [opponent; deadpan] They found the one move they needed. How unnecessarily competent of them.

### `great-only-mate` · Great: only move preserving forced mate

**Eligibility:** Great grade, at least two legal moves, only the played move preserves forced mate (not merely shortest mate); exhaustive or tactical proof.
**Modular:** No

**Uninterested**
- `great-only-mate.u.01` [shared; minimal] Only move keeping mate.
- `great-only-mate.u.02` [shared; minimal; fields: move] {move}. Had to find that.

**Enthusiastic**
- `great-only-mate.e.01` [shared; explanation; fields: move, nextMateIdea] That's the one! Only {move} keeps the forced mate. {nextMateIdea}.
- `great-only-mate.e.02` [shared; explanation; fields: badAlternative, badOutcome, move] {move} is the only move that keeps the forced mate. {badAlternative} would allow {badOutcome}.
- `great-only-mate.e.03` [your; explanation; fields: move, nextMateIdea] You found it! Only {move} keeps the forced mate. {nextMateIdea}.
- `great-only-mate.e.04` [opponent; explanation; fields: move, nextMateIdea] Credit to them: only {move} keeps the forced mate. {nextMateIdea}.

**Analytical**
- `great-only-mate.a.01` [shared; analysis; fields: move, nextMateIdea] Only {move} preserves the verified forced mate in the legal candidate set. {nextMateIdea}.
- `great-only-mate.a.02` [shared; analysis; fields: move, playedLine] {move} is the sole legal candidate that preserves a forced mate. {playedLine}.

**Uninterested but Interested**
- `great-only-mate.ubi.01` [shared; deadpan; fields: move] Only one good answer, and {move} was it. That's a rather impressive way to avoid a very annoying conversation.
- `great-only-mate.ubi.02` [your; deadpan] You found the one move that does the job! I would have spent considerably longer looking at the ceiling.
- `great-only-mate.ubi.03` [opponent; deadpan] They found the one move they needed. How unnecessarily competent of them.
- `great-only-mate.42.ubi.012` [shared; banter] One move keeps the mate and it is on the board. That is wonderfully efficient.
- `great-only-mate.42.ubi.013` [shared; banter] The only way to keep the forced finish has been found. My closing remarks remain on schedule.

### `great-only-resistance` · Great: unique adequate defence

**Eligibility:** Great grade, at least two legal moves; unique move avoiding the specific verified bad outcome or meeting calibrated resistance threshold; all legal alternatives checked.
**Modular:** No

**Uninterested**
- `great-only-resistance.u.01` [shared; minimal; guards: Use only the unique avoidance subcase, not merely unique calibrated resistance threshold.] Only way to avoid that.
- `great-only-resistance.u.02` [shared; minimal; fields: move] {move}. Good resistance.

**Enthusiastic**
- `great-only-resistance.e.01` [shared; explanation; guards: Use only the unique avoidance subcase, not merely unique calibrated resistance threshold.; fields: badOutcome, move, playedReason] {move}! The only way to avoid {badOutcome}. {playedReason}.
- `great-only-resistance.e.02` [your; explanation; guards: Use only the unique avoidance subcase, not merely unique calibrated resistance threshold.; fields: badOutcome, playedReason] You found the one move that avoids {badOutcome}. {playedReason}.

**Analytical**
- `great-only-resistance.a.01` [shared; analysis; fields: badAlternative, badOutcome, move] Only {move} satisfies the verified resistance threshold; {badAlternative} would allow {badOutcome}.

**Uninterested but Interested**
- `great-only-resistance.ubi.01` [shared; deadpan; fields: move] Only one good answer, and {move} was it. That's a rather impressive way to avoid a very annoying conversation.
- `great-only-resistance.ubi.02` [your; deadpan] You found the one move that does the job! I would have spent considerably longer looking at the ceiling.
- `great-only-resistance.ubi.03` [opponent; deadpan] They found the one move they needed. How unnecessarily competent of them.
- `great-only-resistance.42.ubi.009` [shared; banter] The only adequate defence has been found. I can stop worrying about that particular problem.

### `great-unique-unconfirmed` · Great: standout among searched moves

**Eligibility:** Great grade, played move leads compared candidates by meaningful stable gap, but exhaustive uniqueness not established; runnerUp must be distinct and comparable.
**Modular:** No

**Uninterested**
- `great-unique-unconfirmed.u.01` [shared; minimal] Good find.
- `great-unique-unconfirmed.u.02` [shared; minimal] Nice one.
- `great-unique-unconfirmed.u.03` [shared; minimal] That was important.
- `great-unique-unconfirmed.u.04` [shared; minimal] Well spotted.
- `great-unique-unconfirmed.u.05` [shared; minimal; fields: move] {move}. Good.

**Enthusiastic**
- `great-unique-unconfirmed.e.01` [shared; explanation; fields: move, playedReason] {move} stands out among the moves we can compare. {playedReason}.
- `great-unique-unconfirmed.e.02` [shared; explanation; fields: move, playedAction] Lovely find. {move} {playedAction}.
- `great-unique-unconfirmed.e.03` [shared; explanation; fields: move, playedReason, runnerUp] {move} is stronger than {runnerUp}. {playedReason}.

**Analytical**
- `great-unique-unconfirmed.a.99` [shared; analysis; fields: boardAction, move] {move} {boardAction}.

### `board-quiet` · Literal quiet relocation

**Eligibility:** Actual noncapture, nonchecking, nonpromotion, noncastling move; no stronger verified fact. Neutral on grade.
**Modular:** No

**Uninterested**
- `board-quiet.u.01` [shared; minimal] A move has been made.
- `board-quiet.u.02` [shared; minimal] Right.
- `board-quiet.u.03` [shared; minimal; fields: dest, movingPiece] {movingPiece} to {dest}.
- `board-quiet.u.04` [shared; minimal] There it goes.
- `board-quiet.u.05` [shared; minimal] Next.
- `board-quiet.u.06` [shared; minimal] Nothing much to report.
- `board-quiet.42.u.026` [shared; minimal] Moved.
- `board-quiet.42.u.027` [shared; minimal] There.
- `board-quiet.42.u.028` [shared; minimal] Mm.

**Enthusiastic**
- `board-quiet.e.01` [shared; observation; fields: dest, movingPiece] {movingPiece} to {dest}.
- `board-quiet.e.02` [shared; observation; fields: boardAction, move] {move} {boardAction}.
- `board-quiet.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: dest, from, movingPiece] The {movingPiece} has changed postcodes. {from} to {dest}.
- `board-quiet.e.04` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: move] {move}. The board's furniture has been rearranged slightly.
- `board-quiet.e.05` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: dest, from] A trip from {from} to {dest}. No postcards necessary.
- `board-quiet.e.06` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. On we go.
- `board-quiet.e.07` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: dest, movingPiece] And the {movingPiece} goes over there. {dest}, to be precise.
- `board-quiet.e.08` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: movingPiece] The {movingPiece} has moved. Tremendous developments.
- `board-quiet.e.09` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: move] {move}. History will probably cope.
- `board-quiet.e.10` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: dest, movingPiece] The {movingPiece} is now on {dest}, in case anyone was wondering.
- `board-quiet.e.11` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: dest, movingPiece] A {movingPiece} has gone somewhere else. Specifically, {dest}.
- `board-quiet.e.12` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: move] {move}. The board looks marginally different.
- `board-quiet.42.e.029` [shared; explanation] A little repositioning.
- `board-quiet.42.e.030` [shared; explanation] No fireworks this turn.
- `board-quiet.42.e.043` [shared; deadpan; guards: routineNoncritical; fields: move] {move}. A perfectly ordinary Tuesday on the board.
- `board-quiet.42.e.044` [shared; deadpan; guards: routineNoncritical] A small change of address. The board remains intact.
- `board-quiet.42.e.045` [shared; deadpan; guards: routineNoncritical; fields: dest, from, movingPiece] The {movingPiece} has gone from {from} to {dest}. No ceremony required.
- `board-quiet.42.e.046` [shared; deadpan; guards: routineNoncritical] A little relocation. No need to commission a documentary.

**Analytical**
- `board-quiet.a.01` [shared; analysis; fields: dest, from, move, movingPiece] {move} relocates the {movingPiece} from {from} to {dest}.

**Uninterested but Interested**
- `board-quiet.ubi.01` [shared; deadpan; fields: move] {move}. A very pleasant move for those of us who enjoy watching pieces change addresses.
- `board-quiet.ubi.02` [shared; deadpan] Not exactly the stuff of a movie trailer, but I am still here.
- `board-quiet.ubi.03` [shared; deadpan; fields: dest, from, movingPiece] The {movingPiece} has gone from {from} to {dest}. I trust the journey was pleasant.
- `board-quiet.ubi.04` [shared; deadpan] I'm not going to pretend that every turn is a major cultural event. On we go.
- `board-quiet.ubi.05` [shared; deadpan] Well, something moved. I was beginning to wonder whether we'd paused the recording.
- `board-quiet.ubi.06` [shared; deadpan] A modest little chapter in the continuing saga of these thirty-two starting pieces.
- `board-quiet.42.ubi.031` [shared; banter] And the piece moves to a different square. I am happy to report that the chess is continuing.
- `board-quiet.42.ubi.032` [shared; banter] A thoroughly uneventful little relocation. I find that rather comforting.
- `board-quiet.42.ubi.033` [shared; banter] Well, it is a move. Nobody promised that every turn would be a theatrical event.
- `board-quiet.42.ubi.034` [shared; banter] The board has undergone a minor change of scenery. We proceed.
- `board-quiet.42.ubi.035` [shared; banter] Not exactly headline material, but I am still watching with a reasonable degree of interest.
- `board-quiet.42.ubi.036` [shared; banter] That square is now occupied by a different piece. I think that is quite enough reporting for this turn.
- `board-quiet.42.ubi.037` [shared; banter] A quiet decision. I will use this opportunity to gather my thoughts about absolutely nothing.
- `board-quiet.42.ubi.038` [shared; banter] No dramatic announcement required. The game is still happening.
- `board-quiet.42.ubi.039` [shared; banter] An ordinary move, and I am entirely comfortable with its ordinariness.
- `board-quiet.42.ubi.040` [shared; banter] Lovely. A small adjustment to the arrangements on the board.
- `board-quiet.42.ubi.041` [shared; banter] We have moved a piece. That is an integral part of the game, I understand.
- `board-quiet.42.ubi.042` [shared; banter] A little bit of chess has occurred. I am not going to make it sound more exciting than it is.

### `board-new-control` · Literal new square control

**Eligibility:** Actual move creates geometric control over named squares; compare before/after. No claim of safe occupation or strategic benefit.
**Modular:** No

**Uninterested**
- `board-new-control.u.01` [shared; minimal] More squares.
- `board-new-control.u.02` [shared; minimal; fields: squares] Controls {squares}.
- `board-new-control.u.03` [shared; minimal] New squares.

**Enthusiastic**
- `board-new-control.e.01` [shared; observation; fields: dest, movingPiece, squares] From {dest}, the {movingPiece} now controls {squares}.
- `board-new-control.e.02` [shared; observation; fields: move, squares] {move} picks up control of {squares}.
- `board-new-control.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: movingPiece, squares] A slightly bigger jurisdiction for the {movingPiece}: {squares}.

**Analytical**
- `board-new-control.a.01` [shared; analysis; fields: move, squares] The relocation {move} adds geometric control of {squares}.

**Uninterested but Interested**
- `board-new-control.42.ubi.008` [shared; banter; fields: movingPiece] The {movingPiece} has acquired a little more territory. I hope it makes good use of the facilities.
- `board-new-control.42.ubi.009` [shared; banter] A few extra squares under control. The board’s property market is unusually active today.

### `board-new-attack` · Literal new attack

**Eligibility:** Actual moving piece newly attacks named opposing target; verify geometry, no assumption of net material gain.
**Modular:** No

**Uninterested**
- `board-new-attack.u.01` [shared; minimal] An attack.
- `board-new-attack.u.02` [shared; minimal; fields: target] Attacks {target}.
- `board-new-attack.u.03` [shared; minimal] New pressure.

**Enthusiastic**
- `board-new-attack.e.01` [shared; explanation; fields: move, target] {move} puts pressure on {target}.
- `board-new-attack.e.02` [shared; explanation; fields: dest, movingPiece, target] From {dest}, the {movingPiece} now attacks {target}.
- `board-new-attack.e.03` [shared; explanation; fields: move, target] {target} is under attack after {move}.

**Analytical**
- `board-new-attack.a.01` [shared; analysis; fields: dest, move, movingPiece, target] After {move}, the {movingPiece} on {dest} newly attacks {target}.

**Uninterested but Interested**
- `board-new-attack.42.ubi.008` [shared; banter; fields: target] A new attack on {target}. That certainly gives the other side something to think about.
- `board-new-attack.42.ubi.009` [shared; banter] A piece has acquired a problem it did not have a moment ago.

### `board-new-defence` · Literal new defender

**Eligibility:** Actual moving piece adds a legal defender of named friendly target; no claim that all threats are neutralised.
**Modular:** No

**Uninterested**
- `board-new-defence.u.01` [shared; minimal] More protection.
- `board-new-defence.u.02` [shared; minimal] Another defender.

**Enthusiastic**
- `board-new-defence.e.01` [shared; observation; fields: move, target] {move} adds protection to {target}.
- `board-new-defence.e.02` [shared; observation; fields: target] Another defender for {target}.
- `board-new-defence.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.; fields: move, target] {target} has acquired some company. {move} adds a defender.

**Analytical**
- `board-new-defence.a.01` [shared; analysis; fields: dest, move, movingPiece, target] The {movingPiece} on {dest} legally defends {target} after {move}.

**Uninterested but Interested**
- `board-new-defence.42.ubi.007` [shared; banter; fields: target] Somebody has finally arranged a bit of security for {target}. Very responsible.
- `board-new-defence.42.ubi.008` [shared; banter] A piece has received some protection. The board has introduced a sensible precaution.

### `board-quiet-king` · Literal quiet king move

**Eligibility:** Actual king relocation, not castling, capture or check; no unsupported safety claim.
**Modular:** No

**Uninterested**
- `board-quiet-king.u.01` [shared; minimal] King moves.
- `board-quiet-king.u.02` [shared; minimal; fields: dest] King to {dest}.
- `board-quiet-king.u.03` [shared; minimal] A little walk.
- `board-quiet-king.u.04` [shared; minimal] Over there, then.
- `board-quiet-king.42.u.015` [shared; minimal] King moved.
- `board-quiet-king.42.u.016` [shared; minimal] Royal outing.
- `board-quiet-king.42.u.017` [shared; minimal] Right.

**Enthusiastic**
- `board-quiet-king.e.01` [shared; observation; fields: dest] King to {dest}.
- `board-quiet-king.e.02` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}. The king moves over.
- `board-quiet-king.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: dest] The king takes a little walk to {dest}.
- `board-quiet-king.e.04` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: dest] A royal change of address: {dest}.
- `board-quiet-king.e.05` [shared; reaction; guards: Reaction budget applies; critical positions with available causal evidence must use that evidence.; fields: move] {move}.
- `board-quiet-king.e.06` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: dest] The king has opted for {dest}. A brief royal outing.
- `board-quiet-king.e.07` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: dest] King to {dest}. A modest expedition.
- `board-quiet-king.42.e.018` [shared; explanation; fields: dest] A quiet king move to {dest}.
- `board-quiet-king.42.e.019` [shared; deadpan] The king has changed address.
- `board-quiet-king.42.e.026` [shared; deadpan; guards: routineNoncritical; fields: dest] The king has chosen {dest}. A brief royal outing.
- `board-quiet-king.42.e.027` [shared; deadpan; guards: routineNoncritical] A small change of royal residence.

**Analytical**
- `board-quiet-king.a.01` [shared; analysis; fields: dest, from, move] The king relocates from {from} to {dest} with {move}.
- `board-quiet-king.42.a.020` [shared; analysis; fields: dest, move] {move} relocates the king to {dest}.

**Uninterested but Interested**
- `board-quiet-king.ubi.01` [shared; deadpan; fields: dest] The king has decided to go for a little outing. Lovely weather on {dest}, apparently.
- `board-quiet-king.ubi.02` [shared; deadpan; fields: move] {move}. A royal visit to another square. I hope the accommodation is satisfactory.
- `board-quiet-king.42.ubi.021` [shared; banter] The king has decided to go for a little walk. I hope the arrangements are suitable.
- `board-quiet-king.42.ubi.022` [shared; banter] A royal relocation. Nobody has called for the trumpets, which is probably for the best.
- `board-quiet-king.42.ubi.023` [shared; banter; fields: dest] The king is now on {dest}. Please update the relevant administrative records.
- `board-quiet-king.42.ubi.024` [shared; banter] A modest royal excursion. The game continues in its usual fashion.
- `board-quiet-king.42.ubi.025` [shared; banter] The king has left the previous square and is now occupying a different one. I am following along diligently.

### `board-quiet-pawn` · Literal quiet pawn advance

**Eligibility:** Actual noncapturing nonpromotion pawn move; squares are legal on-board geometric attack squares after move.
**Modular:** No

**Uninterested**
- `board-quiet-pawn.u.01` [shared; minimal] Pawn forward.
- `board-quiet-pawn.u.02` [shared; minimal; fields: move] {move}.
- `board-quiet-pawn.u.03` [shared; minimal] There goes a pawn.
- `board-quiet-pawn.u.04` [shared; minimal; fields: dest] Pawn to {dest}.
- `board-quiet-pawn.42.u.017` [shared; minimal] Pawn moved.
- `board-quiet-pawn.42.u.018` [shared; minimal] Forward.
- `board-quiet-pawn.42.u.019` [shared; minimal] Another pawn.

**Enthusiastic**
- `board-quiet-pawn.e.01` [shared; observation; fields: dest, move] {move} advances the pawn to {dest}.
- `board-quiet-pawn.e.02` [shared; observation; fields: squares] The pawn goes forward, gaining control of {squares}.
- `board-quiet-pawn.e.03` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: move] The pawn has made a small but irreversible life decision. {move}.
- `board-quiet-pawn.e.04` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: move] {move}. No reverse gear on that one.
- `board-quiet-pawn.e.05` [shared; observation; fields: dest] Pawn to {dest}. On we go.
- `board-quiet-pawn.e.06` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: dest] A small step for the pawn: {dest}.
- `board-quiet-pawn.e.07` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: move] The pawn’s journey continues. {move}.
- `board-quiet-pawn.e.08` [shared; deadpan; guards: Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose., Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.; fields: move] {move}. The pawn remains committed to going forwards.
- `board-quiet-pawn.42.e.020` [shared; explanation; fields: move] {move}. The pawn moves forward.
- `board-quiet-pawn.42.e.021` [shared; deadpan] The pawn has committed to a new address.
- `board-quiet-pawn.42.e.029` [shared; deadpan; guards: routineNoncritical] A pawn has made a permanent travel arrangement.
- `board-quiet-pawn.42.e.030` [shared; deadpan; guards: routineNoncritical; fields: move] {move}. The pawn is not offering return tickets.
- `board-quiet-pawn.42.e.031` [shared; deadpan; guards: routineNoncritical] Another small step in the pawn’s very linear career.

**Analytical**
- `board-quiet-pawn.a.01` [shared; analysis; fields: dest, move, squares] The pawn advances to {dest} and attacks {squares} after {move}.
- `board-quiet-pawn.42.a.022` [shared; analysis; fields: dest, from, move] {move} advances the pawn from {from} to {dest}.

**Uninterested but Interested**
- `board-quiet-pawn.ubi.01` [shared; deadpan] The pawn has made a small but irreversible life decision. Good for it.
- `board-quiet-pawn.ubi.02` [shared; deadpan] Pawn forward. It has now committed to this particular direction of travel.
- `board-quiet-pawn.ubi.03` [shared; deadpan; fields: move] {move}. An exciting development for one individual pawn, if not for the wider audience.
- `board-quiet-pawn.42.ubi.023` [shared; banter] Another pawn has elected to move forward. That is generally the direction in which they conduct their business.
- `board-quiet-pawn.42.ubi.024` [shared; banter] A modest advance by a pawn with absolutely no option to reverse it later.
- `board-quiet-pawn.42.ubi.025` [shared; banter] The pawn has taken a small step in its career. Good for it.
- `board-quiet-pawn.42.ubi.026` [shared; banter] A pawn move. I do admire the quiet determination of these little objects.
- `board-quiet-pawn.42.ubi.027` [shared; banter] Forward it goes. I suspect we will hear from that pawn again at some point.
- `board-quiet-pawn.42.ubi.028` [shared; banter] A small but permanent change of address. The pawn will not be coming back.

### `board-grade-factual` · Board-grounded grade fallback

**Eligibility:** Actual board action plus reliable displayed grade; no causal detector required. Use after more specific fallback fails.
**Modular:** No

**Uninterested**
- `board-grade-factual.u.01` [shared; minimal; fields: move] {move}.
- `board-grade-factual.u.02` [shared; minimal] Right, next.
- `board-grade-factual.u.03` [shared; minimal] That happened.

**Enthusiastic**
- `board-grade-factual.e.01` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: boardAction, move] {move} {boardAction}.
- `board-grade-factual.e.02` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: grade, move] {move}: {grade}.
- `board-grade-factual.e.03` [shared; explanation; guards: Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.; fields: dest, from, movingPiece] {movingPiece} from {from} to {dest}.

**Analytical**
- `board-grade-factual.a.01` [shared; analysis; fields: boardAction, grade, move] {move} {boardAction}; classification {grade}.

### `ubi-missed-gift-after-blunder` · Missed gift immediately after a blunder

**Eligibility:** The immediately previous recorded ply was made by the opposing side and has a final reliable Blunder (or Catastrophe if its own retrospective definition is satisfied) grade. A legal preferred response demonstrably exploits the consequence of that exact blunder, and the current played response fails to retain a significant part of the opportunity; current grade Miss, Mistake or Blunder. Compare actual-history, preferred and played branches with matching horizons; do not trigger for merely suboptimal but still successful exploitation. Use only in completed review. This scenario is exclusive to UBI; other personalities retain their original routing.
**Modular:** No

**Uninterested but Interested**
- `ubi-missed-gift-after-blunder.ubi.01` [your; deadpan; guards: ubiPreviousBlunderOpportunityMissed] Wow. They handed you a gift on a silver platter, and you threw the platter in the bin.
- `ubi-missed-gift-after-blunder.ubi.02` [your; deadpan; guards: ubiPreviousBlunderOpportunityMissed] They made an enormous mistake, and you have very generously decided not to take advantage of it. Fascinating.
- `ubi-missed-gift-after-blunder.ubi.03` [your; deadpan; guards: ubiPreviousBlunderOpportunityMissed] The opportunity was right there. We have apparently decided that accepting it would be impolite.
- `ubi-missed-gift-after-blunder.ubi.04` [your; deadpan; guards: ubiPreviousBlunderOpportunityMissed] They blundered, and you missed the chance. This is becoming a very expensive game of pass the parcel.
- `ubi-missed-gift-after-blunder.ubi.05` [your; deadpan; guards: ubiPreviousBlunderOpportunityMissed; fields: move] I was ready to celebrate their mistake. Then you played {move}. Now I have to find somewhere else to put the decorations.
- `ubi-missed-gift-after-blunder.ubi.06` [opponent; deadpan; guards: ubiPreviousBlunderOpportunityMissed] You blundered, and they didn't take advantage of it. An extremely generous return policy, apparently.
- `ubi-missed-gift-after-blunder.ubi.07` [opponent; deadpan; guards: ubiPreviousBlunderOpportunityMissed] Well! They have declined the opportunity you gave them. I am delighted, if somewhat confused.
- `ubi-missed-gift-after-blunder.ubi.08` [opponent; deadpan; guards: ubiPreviousBlunderOpportunityMissed] Your mistake went unpunished by that move. I would not recommend relying on this particular arrangement.
- `ubi-missed-gift-after-blunder.42.ubi.009` [your; banter; guards: ubiPreviousBlunderOpportunityMissed] They have opened the door for you and you have politely closed it again. What a remarkable exchange.
- `ubi-missed-gift-after-blunder.42.ubi.010` [your; banter; guards: ubiPreviousBlunderOpportunityMissed] A genuine opportunity, supplied courtesy of your opponent, and we have managed to leave it exactly where it was.
- `ubi-missed-gift-after-blunder.42.ubi.011` [your; banter; guards: ubiPreviousBlunderOpportunityMissed] The gift arrived. We declined delivery. I would like to understand the thinking, but I suspect I would not enjoy it.
- `ubi-missed-gift-after-blunder.42.ubi.012` [your; banter; guards: ubiPreviousBlunderOpportunityMissed] They made a dreadful move and we have responded by missing its consequence. I am running out of sensible commentary.
- `ubi-missed-gift-after-blunder.42.ubi.013` [your; banter; guards: ubiPreviousBlunderOpportunityMissed] That was the chance! The opportunity was not particularly well hidden, either.
- `ubi-missed-gift-after-blunder.42.ubi.014` [your; banter; guards: ubiPreviousBlunderOpportunityMissed] Your opponent made a significant error. You had an answer. Somehow neither of those things has become useful.
- `ubi-missed-gift-after-blunder.42.ubi.015` [your; banter; guards: ubiPreviousBlunderOpportunityMissed] I was ready to celebrate. Apparently we are returning the opportunity to its original sender.
- `ubi-missed-gift-after-blunder.42.ubi.016` [your; banter; guards: ubiPreviousBlunderOpportunityMissed] A blunder followed by a missed chance. The generosity on this board is getting out of hand.

### `event-draw-offered` · Recorded draw offer

**Eligibility:** Explicit nonterminal draw offer by eventActor; pending, not accepted.
**Modular:** No

**Uninterested**
- `event-draw-offered.42.u.001` [shared; minimal; guards: recordedDrawOffer] Draw offered.
- `event-draw-offered.42.u.002` [shared; minimal; guards: recordedDrawOffer] A peace offering.

**Enthusiastic**
- `event-draw-offered.42.e.003` [shared; explanation; guards: recordedDrawOffer; fields: eventActor] {eventActor} offers a draw. The game continues unless it is accepted.
- `event-draw-offered.42.e.004` [shared; explanation; guards: recordedDrawOffer; fields: eventActor] A draw offer from {eventActor}. No result yet.

**Analytical**
- `event-draw-offered.42.a.005` [shared; analysis; guards: recordedDrawOffer; fields: eventActor] {eventActor} makes a draw offer; the position remains in play.

**Uninterested but Interested**
- `event-draw-offered.42.ubi.006` [shared; banter; guards: recordedDrawOffer] A draw offer! Someone has opened negotiations. Nothing has been signed yet.
- `event-draw-offered.42.ubi.007` [shared; banter; guards: recordedDrawOffer; fields: eventActor] Well, {eventActor} would apparently like this meeting to conclude.
- `event-draw-offered.42.ubi.008` [shared; banter; guards: recordedDrawOffer] A peace proposal has arrived. The chess is not over until somebody agrees.

### `event-draw-declined` · Recorded draw decline

**Eligibility:** Explicit decline event, or legally expired offer recorded by source; this pool requires explicit decline, not assumed intent.
**Modular:** No

**Uninterested**
- `event-draw-declined.42.u.001` [shared; minimal; guards: recordedDrawDecline] Declined.
- `event-draw-declined.42.u.002` [shared; minimal; guards: recordedDrawDecline] Playing on.

**Enthusiastic**
- `event-draw-declined.42.e.003` [shared; explanation; guards: recordedDrawDecline; fields: eventActor] {eventActor} declines the offer. Back to the board.
- `event-draw-declined.42.e.004` [shared; explanation; guards: recordedDrawDecline] No agreement; the game continues.

**Analytical**
- `event-draw-declined.42.a.005` [shared; analysis; guards: recordedDrawDecline; fields: eventActor] {eventActor} declines the draw offer; play continues.

**Uninterested but Interested**
- `event-draw-declined.42.ubi.006` [shared; banter; guards: recordedDrawDecline] Offer rejected! Apparently we have more chess to attend to.
- `event-draw-declined.42.ubi.007` [shared; banter; guards: recordedDrawDecline] Negotiations have failed. Back to moving the little wooden objects.
- `event-draw-declined.42.ubi.008` [shared; banter; guards: recordedDrawDecline; fields: eventActor] Not today, says {eventActor}. Fair enough. I was getting comfortable.

### `event-draw-accepted` · Recorded draw acceptance

**Eligibility:** Explicit acceptance of valid offer, confirmed game result 1/2-1/2.
**Modular:** No

**Uninterested**
- `event-draw-accepted.42.u.001` [shared; minimal; guards: recordedDrawAcceptance] Draw accepted.
- `event-draw-accepted.42.u.002` [shared; minimal; guards: recordedDrawAcceptance] Half each.

**Enthusiastic**
- `event-draw-accepted.42.e.003` [shared; explanation; guards: recordedDrawAcceptance; fields: acceptingColor] {acceptingColor} accepts the draw. Half a point each.
- `event-draw-accepted.42.e.004` [shared; explanation; guards: recordedDrawAcceptance] Both players agree to end it here.

**Analytical**
- `event-draw-accepted.42.a.005` [shared; analysis; guards: recordedDrawAcceptance; fields: acceptingColor, offerColor] {acceptingColor} accepts {offerColor}’s draw offer; the recorded result is a draw.

**Uninterested but Interested**
- `event-draw-accepted.42.ubi.006` [shared; banter; guards: recordedDrawAcceptance] Agreement reached! Both parties leave with half a point and nobody has to move another pawn.
- `event-draw-accepted.42.ubi.007` [shared; banter; guards: recordedDrawAcceptance] Well, the negotiations were successful. I hope everyone enjoyed the chess in between.
- `event-draw-accepted.42.ubi.008` [shared; banter; guards: recordedDrawAcceptance] And that is that. An actual agreement, how civilised.

### `event-resigned` · Recorded resignation

**Eligibility:** Explicit resignation by eventActor, decisive result; independent of last mover.
**Modular:** No

**Uninterested**
- `event-resigned.42.u.001` [shared; minimal; guards: recordedResignation] Resigned.
- `event-resigned.42.u.002` [shared; minimal; guards: recordedResignation] That’s that.

**Enthusiastic**
- `event-resigned.42.e.003` [shared; explanation; guards: recordedResignation; fields: eventActor] {eventActor} resigns. The game is over.
- `event-resigned.42.e.004` [shared; explanation; guards: recordedResignation; fields: eventActor] That is the resignation from {eventActor}.

**Analytical**
- `event-resigned.42.a.005` [shared; analysis; guards: recordedResignation; fields: eventActor, eventResult] {eventActor} resigns; the recorded result is {eventResult}.

**Uninterested but Interested**
- `event-resigned.42.ubi.006` [shared; banter; guards: recordedResignation; fields: eventActor] {eventActor} has called it there. Fair enough; that is the end of this particular adventure.
- `event-resigned.42.ubi.007` [shared; banter; guards: recordedResignation] And we have a resignation. No need for a ceremonial extra move.
- `event-resigned.42.ubi.008` [shared; banter; guards: recordedResignation; fields: eventActor] That concludes proceedings. {eventActor} has resigned.

### `event-abandoned` · Recorded abandonment

**Eligibility:** Authoritative platform marks game abandoned; distinguish from timeout, disconnect, unfinished or resignation.
**Modular:** No

**Uninterested**
- `event-abandoned.42.u.001` [shared; minimal; guards: recordedAbandonment] Abandoned.
- `event-abandoned.42.u.002` [shared; minimal; guards: recordedAbandonment] Game abandoned.

**Enthusiastic**
- `event-abandoned.42.e.003` [shared; explanation; guards: recordedAbandonment; fields: abandoningColor] The game is recorded as abandoned by {abandoningColor}.
- `event-abandoned.42.e.004` [shared; explanation; guards: recordedAbandonment] Play ends by abandonment, rather than checkmate.

**Analytical**
- `event-abandoned.42.a.005` [shared; analysis; guards: recordedAbandonment; fields: abandoningColor, eventResult] The source records abandonment by {abandoningColor}; result: {eventResult}.

**Uninterested but Interested**
- `event-abandoned.42.ubi.006` [shared; banter; guards: recordedAbandonment] Well, the game has ended without a final chess conclusion. It is marked abandoned.
- `event-abandoned.42.ubi.007` [shared; banter; guards: recordedAbandonment] An abandonment. Not quite the dramatic finale, but there it is.
- `event-abandoned.42.ubi.008` [shared; banter; guards: recordedAbandonment; fields: abandoningColor] The record says {abandoningColor} abandoned the game. That is where we leave it.

### `event-timeout` · Recorded timeout

**Eligibility:** Authoritative time-forfeit event and decisive result; do not infer from last move.
**Modular:** No

**Uninterested**
- `event-timeout.42.u.001` [shared; minimal; guards: recordedTimeForfeit] Time ran out.
- `event-timeout.42.u.002` [shared; minimal; guards: recordedTimeForfeit] Flagged.

**Enthusiastic**
- `event-timeout.42.e.003` [shared; explanation; guards: recordedTimeForfeit; fields: timedOutColor] {timedOutColor} runs out of time. That decides the game.
- `event-timeout.42.e.004` [shared; explanation; guards: recordedTimeForfeit] The clock, rather than the position, ends this one.

**Analytical**
- `event-timeout.42.a.005` [shared; analysis; guards: recordedTimeForfeit; fields: timedOutColor] {timedOutColor} loses on time under the recorded rules.

**Uninterested but Interested**
- `event-timeout.42.ubi.006` [shared; banter; guards: recordedTimeForfeit] The clock has had the final word. No additional chess required.
- `event-timeout.42.ubi.007` [shared; banter; guards: recordedTimeForfeit] And time is up. That is a rather different ending from checkmate.

### `event-timeout-draw` · Time expiry results in draw

**Eligibility:** Recorded clock expiry and draw under configured mating-possibility rules.
**Modular:** No

**Uninterested**
- `event-timeout-draw.42.u.001` [shared; minimal; guards: recordedTimeDraw] Time. Draw.

**Enthusiastic**
- `event-timeout-draw.42.e.002` [shared; explanation; guards: recordedTimeDraw] Time expires, but the rules make this a draw.
- `event-timeout-draw.42.e.003` [shared; explanation; guards: recordedTimeDraw] The clock runs out; neither side receives the full point.

**Analytical**
- `event-timeout-draw.42.a.004` [shared; analysis; guards: recordedTimeDraw] The recorded time expiry results in a draw under the applicable mating-possibility rule.

**Uninterested but Interested**
- `event-timeout-draw.42.ubi.005` [shared; banter; guards: recordedTimeDraw] The clock runs out and somehow nobody gets the full point. Chess does enjoy its paperwork.
- `event-timeout-draw.42.ubi.006` [shared; banter; guards: recordedTimeDraw] Time is up. Half a point each, as the rules have decided.

### `event-draw-claimed` · Valid recorded draw claim

**Eligibility:** Explicit valid claim under configured rules, actual draw confirmed; claim is not automatic.
**Modular:** No

**Uninterested**
- `event-draw-claimed.42.u.001` [shared; minimal; guards: recordedValidDrawClaim] Draw claimed.
- `event-draw-claimed.42.u.002` [shared; minimal; guards: recordedValidDrawClaim] Half a point.

**Enthusiastic**
- `event-draw-claimed.42.e.003` [shared; explanation; guards: recordedValidDrawClaim; fields: claimantColor, drawRule] {claimantColor} claims the draw under the {drawRule}.
- `event-draw-claimed.42.e.004` [shared; explanation; guards: recordedValidDrawClaim] The draw claim is valid; the game ends here.

**Analytical**
- `event-draw-claimed.42.a.005` [shared; analysis; guards: recordedValidDrawClaim; fields: claimantColor, drawRule] {claimantColor} makes a valid claim under the {drawRule}; the game is drawn.

**Uninterested but Interested**
- `event-draw-claimed.42.ubi.006` [shared; banter; guards: recordedValidDrawClaim] A draw claim! The rules department has finally entered the conversation.
- `event-draw-claimed.42.ubi.007` [shared; banter; guards: recordedValidDrawClaim; fields: claimantColor] {claimantColor} claims the draw. Half a point, officially this time.

### `event-draw-unknown` · Draw result without known method

**Eligibility:** PGN result 1/2-1/2; no trustworthy termination mechanism or terminal board proof.
**Modular:** No

**Uninterested**
- `event-draw-unknown.42.u.001` [shared; minimal; guards: unknownDrawTermination] Draw. Reason unclear.

**Enthusiastic**
- `event-draw-unknown.42.e.002` [shared; explanation; guards: unknownDrawTermination] The record ends in a draw. It does not say how.
- `event-draw-unknown.42.e.003` [shared; explanation; guards: unknownDrawTermination] Half a point each; the draw mechanism is not recorded.

**Analytical**
- `event-draw-unknown.42.a.004` [shared; analysis; guards: unknownDrawTermination] The recorded result is a draw; its termination mechanism is unspecified.

**Uninterested but Interested**
- `event-draw-unknown.42.ubi.005` [shared; banter; guards: unknownDrawTermination] Half a point apiece. The record has declined to tell us how negotiations concluded.
- `event-draw-unknown.42.ubi.006` [shared; banter; guards: unknownDrawTermination] It ends in a draw. We will not be inventing the missing final chapter.

### `event-result-correction` · Non-board adjudication

**Eligibility:** Authoritative adjudicated result, no fabricated mating or resignation event.
**Modular:** No

**Uninterested**
- `event-result-correction.42.u.001` [shared; minimal; guards: recordedAdjudication] Adjudicated.

**Enthusiastic**
- `event-result-correction.42.e.002` [shared; explanation; guards: recordedAdjudication] The recorded adjudication determines the result.

**Analytical**
- `event-result-correction.42.a.003` [shared; analysis; guards: recordedAdjudication; fields: eventResult] The game result {eventResult} is assigned by adjudication, not a terminal board position.

**Uninterested but Interested**
- `event-result-correction.42.ubi.004` [shared; banter; guards: recordedAdjudication] The result has been settled off the board. Not the finale I was expecting.

### `draw-win-lost-actual` · Winning advantage squandered by immediate draw

**Eligibility:** Reliable winning pre-move outcome; actual selected move immediately ends in a draw; mover is former winning side.
**Modular:** No

**Uninterested**
- `draw-win-lost-actual.42.u.001` [your; minimal; guards: winningMoveEndsDraw] Oh dear. Draw.
- `draw-win-lost-actual.42.u.002` [your; minimal; guards: winningMoveEndsDraw] That was winning.
- `draw-win-lost-actual.42.u.003` [your; minimal; guards: winningMoveEndsDraw] Draw. Remarkable.
- `draw-win-lost-actual.42.u.010` [opponent; minimal; guards: winningMoveEndsDraw] They drew it.
- `draw-win-lost-actual.42.u.011` [opponent; minimal; guards: winningMoveEndsDraw] Unexpected.

**Enthusiastic**
- `draw-win-lost-actual.42.e.004` [your; explanation; guards: winningMoveEndsDraw; fields: move] Oh mate, what are you doing! {move} ends a winning position in a draw.
- `draw-win-lost-actual.42.e.005` [your; explanation; guards: winningMoveEndsDraw; fields: move] You had a win available, but {move} ends the game with half a point.
- `draw-win-lost-actual.42.e.012` [opponent; explanation; guards: winningMoveEndsDraw; fields: move] They had a winning position, but {move} ends it in a draw.
- `draw-win-lost-actual.42.e.013` [opponent; explanation; guards: winningMoveEndsDraw] A huge reprieve for you: the game is drawn.

**Analytical**
- `draw-win-lost-actual.42.a.006` [your; analysis; guards: winningMoveEndsDraw; fields: drawErrorReason, move] {move} converts a winning position into an immediate draw: {drawErrorReason}.
- `draw-win-lost-actual.42.a.014` [opponent; analysis; guards: winningMoveEndsDraw; fields: drawErrorReason, move] {move} relinquishes the opponent’s winning position and immediately ends the game in a draw: {drawErrorReason}.

**Uninterested but Interested**
- `draw-win-lost-actual.42.ubi.007` [your; banter; guards: winningMoveEndsDraw] Oh, come on! We had the whole point available and have voluntarily settled for half.
- `draw-win-lost-actual.42.ubi.008` [your; banter; guards: winningMoveEndsDraw] I was preparing the victory speech. Apparently I should have written a much shorter one.
- `draw-win-lost-actual.42.ubi.009` [your; banter; guards: winningMoveEndsDraw] A winning position. One move. Half a point. That is an impressive administrative disaster.
- `draw-win-lost-actual.42.ubi.015` [opponent; banter; guards: winningMoveEndsDraw] They had the full point sitting on the table and have just handed half of it back to you. Extraordinary.
- `draw-win-lost-actual.42.ubi.016` [opponent; banter; guards: winningMoveEndsDraw] Well, I will happily accept that outcome. They had a win and somehow we are all going home with half.

### `draw-last-queens` · Last queens exchanged into dead position

**Eligibility:** Actual capture removes last non-king pieces or otherwise creates proven dead position; immediately drawn; do not use if enemy queen remains.
**Modular:** No

**Uninterested**
- `draw-last-queens.42.u.001` [shared; minimal; guards: lastQueensDeadPosition] Queens gone. Draw.
- `draw-last-queens.42.u.002` [shared; minimal; guards: lastQueensDeadPosition] Well. Half each.

**Enthusiastic**
- `draw-last-queens.42.e.003` [shared; explanation; guards: lastQueensDeadPosition; fields: deadMaterial] Both queens are gone. With only {deadMaterial} left, that is a draw.
- `draw-last-queens.42.e.004` [shared; explanation; guards: lastQueensDeadPosition; fields: move] {move} removes the last mating material. The game ends here.

**Analytical**
- `draw-last-queens.42.a.005` [shared; analysis; guards: lastQueensDeadPosition; fields: deadMaterial, move] {move} leaves a dead position with {deadMaterial}; neither side can mate by any legal continuation.

**Uninterested but Interested**
- `draw-last-queens.42.ubi.006` [shared; banter; guards: lastQueensDeadPosition] And there go the queens. The kings are left standing around with absolutely nothing to do.
- `draw-last-queens.42.ubi.007` [shared; banter; guards: lastQueensDeadPosition] The queens have left the premises. Half a point each; the kings can stop pretending they have plans.

### `draw-forced-not-terminal` · A winning position becomes a forced draw, game continues

**Eligibility:** Reliable winning root outcome, played branch provably drawable with optimal play, not terminal.
**Modular:** No

**Uninterested**
- `draw-forced-not-terminal.42.u.001` [shared; minimal; guards: winToForcedDrawNonterminal] Win gone.
- `draw-forced-not-terminal.42.u.002` [shared; minimal; guards: winToForcedDrawNonterminal] Draw available.

**Enthusiastic**
- `draw-forced-not-terminal.42.e.003` [shared; explanation; guards: winToForcedDrawNonterminal; fields: move, reply] That hurts. {move} gives up the win; {reply} can hold a draw.
- `draw-forced-not-terminal.42.e.004` [shared; explanation; guards: winToForcedDrawNonterminal; fields: drawResource] The winning chance is gone for now: {drawResource}.

**Analytical**
- `draw-forced-not-terminal.42.a.005` [shared; analysis; guards: winToForcedDrawNonterminal; fields: drawResource, move, reply] {move} gives up the winning outcome. The defence can draw with {reply}: {drawResource}.

**Uninterested but Interested**
- `draw-forced-not-terminal.42.ubi.006` [shared; banter; guards: winToForcedDrawNonterminal] A whole point was on offer. Now half is the best reliable outcome. I have several questions.
- `draw-forced-not-terminal.42.ubi.007` [shared; banter; guards: winToForcedDrawNonterminal] We had a perfectly good winning position. It has apparently been downgraded to a draw with paperwork still pending.

### `draw-stalemate-win` · Winning side stalemates opponent

**Eligibility:** Actual stalemate immediately after a move from verified winning root.
**Modular:** No

**Uninterested**
- `draw-stalemate-win.42.u.001` [your; minimal; guards: winningSideStalemates] Stalemate. Oh dear.
- `draw-stalemate-win.42.u.002` [your; minimal; guards: winningSideStalemates] Not mate.
- `draw-stalemate-win.42.u.009` [opponent; minimal; guards: winningSideStalemates] They stalemated.
- `draw-stalemate-win.42.u.010` [opponent; minimal; guards: winningSideStalemates] Lucky.

**Enthusiastic**
- `draw-stalemate-win.42.e.003` [your; explanation; guards: winningSideStalemates; fields: move] Oh mate! {move} leaves the king with no legal move, but it is not in check. That is stalemate, not checkmate.
- `draw-stalemate-win.42.e.004` [your; explanation; guards: winningSideStalemates; fields: move] You had the win. {move} takes away every legal move without giving check.
- `draw-stalemate-win.42.e.011` [opponent; explanation; guards: winningSideStalemates; fields: move] They had the win but {move} stalemates you. Your king is not in check.
- `draw-stalemate-win.42.e.012` [opponent; explanation; guards: winningSideStalemates] A reprieve: the opponent leaves no legal move, without delivering check.

**Analytical**
- `draw-stalemate-win.42.a.005` [your; analysis; guards: winningSideStalemates; fields: move] {move} stalemates the opposing king: there is no legal move and no check. The previous winning position is drawn.
- `draw-stalemate-win.42.a.013` [opponent; analysis; guards: winningSideStalemates; fields: move] {move} ends the opponent’s winning position by stalemate; your side is not in check and has no legal move.

**Uninterested but Interested**
- `draw-stalemate-win.42.ubi.006` [your; banter; guards: winningSideStalemates] No! You have successfully surrounded the king and forgotten the tiny administrative detail called check.
- `draw-stalemate-win.42.ubi.007` [your; banter; guards: winningSideStalemates] I was expecting checkmate. We have instead produced a stationary king and half a point.
- `draw-stalemate-win.42.ubi.008` [your; banter; guards: winningSideStalemates] The king cannot move. Wonderful. The king is not in check. Less wonderful.
- `draw-stalemate-win.42.ubi.014` [opponent; banter; guards: winningSideStalemates] They have just done all the hard work and forgotten the final detail. We take the half point.
- `draw-stalemate-win.42.ubi.015` [opponent; banter; guards: winningSideStalemates] That is stalemate. I was not expecting a gift of this magnitude.

### `draw-escape-stalemate` · Defender forces or induces stalemate resource

**Eligibility:** Defensive move makes stalemate immediate or provably forced against all replies; distinguish tactical threat.
**Modular:** No

**Uninterested**
- `draw-escape-stalemate.42.u.001` [shared; minimal; guards: forcedStalemateResource] Stalemate trick.
- `draw-escape-stalemate.42.u.002` [shared; minimal; guards: forcedStalemateResource] Saved.

**Enthusiastic**
- `draw-escape-stalemate.42.e.003` [shared; explanation; guards: forcedStalemateResource; fields: drawResource, move] What a resource! {move} makes the stalemate unavoidable: {drawResource}.

**Analytical**
- `draw-escape-stalemate.42.a.004` [shared; analysis; guards: forcedStalemateResource; fields: drawResource, move] {move} forces a stalemate defence: {drawResource}.

**Uninterested but Interested**
- `draw-escape-stalemate.42.ubi.005` [shared; banter; guards: forcedStalemateResource] Now that is a loophole I can appreciate. A lost-looking position has found a way to demand half a point.

### `draw-repetition-claim-available` · Threefold draw claim is available

**Eligibility:** Nonterminal position has legal threefold claim; no claim or acceptance yet.
**Modular:** No

**Uninterested**
- `draw-repetition-claim-available.42.u.001` [shared; minimal; guards: threefoldClaimAvailable] Draw claim available.
- `draw-repetition-claim-available.42.u.002` [shared; minimal; guards: threefoldClaimAvailable] Again.

**Enthusiastic**
- `draw-repetition-claim-available.42.e.003` [shared; explanation; guards: threefoldClaimAvailable] This is the third occurrence. A draw can be claimed, but play has not ended.
- `draw-repetition-claim-available.42.e.004` [shared; explanation; guards: threefoldClaimAvailable] The same position returns; the rules allow a claim now.

**Analytical**
- `draw-repetition-claim-available.42.a.005` [shared; analysis; guards: threefoldClaimAvailable] The position is eligible for a threefold repetition claim; no draw has yet been recorded.

**Uninterested but Interested**
- `draw-repetition-claim-available.42.ubi.006` [shared; banter; guards: threefoldClaimAvailable] We have been here before. Twice, in fact. There is now a perfectly legitimate exit available.
- `draw-repetition-claim-available.42.ubi.007` [shared; banter; guards: threefoldClaimAvailable] The board is repeating itself. I appreciate the consistency, if not the originality.

### `draw-fifty-claim-available` · 50-move claim is available

**Eligibility:** Nonterminal valid 50-move claim; 100 halfmoves without pawn move/capture; no claim yet.
**Modular:** No

**Uninterested**
- `draw-fifty-claim-available.42.u.001` [shared; minimal; guards: fiftyMoveClaimAvailable] Fifty-move claim.
- `draw-fifty-claim-available.42.u.002` [shared; minimal; guards: fiftyMoveClaimAvailable] Still playing.

**Enthusiastic**
- `draw-fifty-claim-available.42.e.003` [shared; explanation; guards: fiftyMoveClaimAvailable] Fifty moves each without a pawn move or capture. A draw can now be claimed.
- `draw-fifty-claim-available.42.e.004` [shared; explanation; guards: fiftyMoveClaimAvailable] The fifty-move rule is available; the game is not over yet.

**Analytical**
- `draw-fifty-claim-available.42.a.005` [shared; analysis; guards: fiftyMoveClaimAvailable] The halfmove clock has reached the fifty-move claim threshold; no claim is recorded.

**Uninterested but Interested**
- `draw-fifty-claim-available.42.ubi.006` [shared; banter; guards: fiftyMoveClaimAvailable] Fifty moves each without a capture or pawn move. That is commitment to a very particular lifestyle.
- `draw-fifty-claim-available.42.ubi.007` [shared; banter; guards: fiftyMoveClaimAvailable] We have reached the fifty-move claim. The rules are offering us an exit, should anyone want one.

### `draw-claim-missed` · Legal drawing claim overlooked and later outcome worsens

**Eligibility:** Claim available at selected decision, not taken; subsequent decision loses draw according to rules/evidence; no assertion of intent.
**Modular:** No

**Uninterested**
- `draw-claim-missed.42.u.001` [shared; minimal; guards: missedDrawClaimThenLost] Could have claimed.
- `draw-claim-missed.42.u.002` [shared; minimal; guards: missedDrawClaimThenLost] Draw missed.

**Enthusiastic**
- `draw-claim-missed.42.e.003` [shared; explanation; guards: missedDrawClaimThenLost; fields: move] A draw claim was available before {move}. The move gives up that resource.
- `draw-claim-missed.42.e.004` [shared; explanation; guards: missedDrawClaimThenLost; fields: move] There was a legal draw available here; {move} lets it slip.

**Analytical**
- `draw-claim-missed.42.a.005` [shared; analysis; guards: missedDrawClaimThenLost; fields: move] A valid drawing claim was available at the decision; {move} forfeits that drawing resource.

**Uninterested but Interested**
- `draw-claim-missed.42.ubi.006` [shared; banter; guards: missedDrawClaimThenLost] A half point was available through the rules and we have opted to continue the adventure. That choice has not aged well.

### `mate-converted-clean` · Clean forced mate completed

**Eligibility:** Actual checkmate; reliable root mate N>=4, every attacker move preserves shortest schedule, no missed/lengthened mate, actual mate within N attacker turns (defender may shorten); completed segment.
**Modular:** No

**Uninterested**
- `mate-converted-clean.42.u.001` [shared; minimal; guards: cleanMateConversion] Mate. Nicely done.
- `mate-converted-clean.42.u.002` [shared; minimal; guards: cleanMateConversion] Clean finish.

**Enthusiastic**
- `mate-converted-clean.42.e.003` [shared; explanation; guards: cleanMateConversion; fields: mateStartDistance, mateStartMove] Beautiful finish! From {mateStartMove}, the mate in {mateStartDistance} was handled without a slip.
- `mate-converted-clean.42.e.004` [shared; explanation; guards: cleanMateConversion; fields: mateFinishMove, mateStartMove] That is a clean mating sequence: {mateStartMove} to {mateFinishMove}.

**Analytical**
- `mate-converted-clean.42.a.005` [shared; analysis; guards: cleanMateConversion; fields: mateAttackerTurns, mateStartMove] The forced mate from {mateStartMove} was converted in {mateAttackerTurns} attacking moves without lengthening or losing the shortest route.

**Uninterested but Interested**
- `mate-converted-clean.42.ubi.006` [shared; banter; guards: cleanMateConversion] That was a whole mating sequence without a single detour. I am genuinely impressed, and slightly concerned that I might have to start taking this seriously.
- `mate-converted-clean.42.ubi.007` [shared; banter; guards: cleanMateConversion; fields: mateStartDistance] Mate in {mateStartDistance}, and the finish actually arrived. No unnecessary plot twists. Magnificent.
- `mate-converted-clean.42.ubi.008` [shared; banter; guards: cleanMateConversion] A properly completed mating sequence! I had prepared several complaints and now have nowhere to put them.

### `mate-converted-after-delay` · Mate completed after missed or lengthened route

**Eligibility:** Actual checkmate; earlier verified forced mate was lengthened or lost then regained in same conversion segment.
**Modular:** No

**Uninterested**
- `mate-converted-after-delay.42.u.001` [shared; minimal; guards: mateConversionWithDetour] Mate. Eventually.

**Enthusiastic**
- `mate-converted-after-delay.42.e.002` [shared; explanation; guards: mateConversionWithDetour; fields: mateFinishMove] Checkmate! The route took a detour, but {mateFinishMove} finishes it.
- `mate-converted-after-delay.42.e.003` [shared; explanation; guards: mateConversionWithDetour] The earlier mate was missed, but the attack has finally been converted.

**Analytical**
- `mate-converted-after-delay.42.a.004` [shared; analysis; guards: mateConversionWithDetour] The game ends in checkmate after an earlier mating route was lengthened or lost and recovered.

**Uninterested but Interested**
- `mate-converted-after-delay.42.ubi.005` [shared; banter; guards: mateConversionWithDetour] We arrived! Not by the original itinerary, but we arrived. That is checkmate.
- `mate-converted-after-delay.42.ubi.006` [shared; banter; guards: mateConversionWithDetour] Several unnecessary meetings later, the king has finally run out of options.

### `underpromotion-knight-fork` · Knight promotion creates tactical fork

**Eligibility:** Actual promotion to knight; named targets attacked by new knight, meaningful tactic proved.
**Modular:** No

**Uninterested**
- `underpromotion-knight-fork.42.u.001` [shared; minimal; guards: knightPromotionFork] Knight fork. Fancy.

**Enthusiastic**
- `underpromotion-knight-fork.42.e.002` [shared; explanation; guards: knightPromotionFork; fields: move, targetA, targetB] What a promotion! {move} creates a knight fork against {targetA} and {targetB}.

**Analytical**
- `underpromotion-knight-fork.42.a.003` [shared; analysis; guards: knightPromotionFork; fields: move, targetA, targetASquare, targetB, targetBSquare] The knight created by {move} attacks {targetA} on {targetASquare} and {targetB} on {targetBSquare}.

**Uninterested but Interested**
- `underpromotion-knight-fork.42.ubi.004` [shared; banter; guards: knightPromotionFork] A pawn has become a knight and immediately made two pieces uncomfortable. That is quite a first day at work.
- `underpromotion-knight-fork.42.ubi.005` [shared; banter; guards: knightPromotionFork] A knight promotion AND a fork? The pawn has been very productive.

### `underpromotion-avoids-stalemate` · Underpromotion preserves win by avoiding stalemate

**Eligibility:** Actual rook/bishop/knight promotion; queen promotion immediately stalemates; chosen promotion preserves verified winning outcome.
**Modular:** No

**Uninterested**
- `underpromotion-avoids-stalemate.42.u.001` [shared; minimal; guards: underpromotionAvoidsStalemate] Not queen. Clever.

**Enthusiastic**
- `underpromotion-avoids-stalemate.42.e.002` [shared; explanation; guards: underpromotionAvoidsStalemate; fields: move] That is clever! A queen would stalemate the opponent, but {move} keeps the win.

**Analytical**
- `underpromotion-avoids-stalemate.42.a.003` [shared; analysis; guards: underpromotionAvoidsStalemate; fields: move] Queen promotion would immediately stalemate; {move} preserves the winning outcome by avoiding that terminal position.

**Uninterested but Interested**
- `underpromotion-avoids-stalemate.42.ubi.004` [shared; banter; guards: underpromotionAvoidsStalemate] A queen would have ended this in a draw. The pawn has wisely chosen a different career.
- `underpromotion-avoids-stalemate.42.ubi.005` [shared; banter; guards: underpromotionAvoidsStalemate] Underpromotion with a purpose! I was ready to complain, but it turns out this is genuinely clever.

### `underpromotion-mate` · Underpromotion delivers checkmate

**Eligibility:** Actual nonqueen promotion ends by checkmate.
**Modular:** No

**Uninterested**
- `underpromotion-mate.42.u.001` [shared; minimal; guards: underpromotionActualMate] Underpromotion mate.

**Enthusiastic**
- `underpromotion-mate.42.e.002` [shared; explanation; guards: underpromotionActualMate; fields: move, promotionPiece] {move}! Checkmate by underpromotion. The new {promotionPiece} finishes it.

**Analytical**
- `underpromotion-mate.42.a.003` [shared; analysis; guards: underpromotionActualMate; fields: move, promotionPiece, promotionSquare] Promotion to a {promotionPiece} on {promotionSquare} delivers checkmate with {move}.

**Uninterested but Interested**
- `underpromotion-mate.42.ubi.004` [shared; banter; guards: underpromotionActualMate] A promotion to something other than a queen, followed immediately by the end of the game. Wonderful.
- `underpromotion-mate.42.ubi.005` [shared; banter; guards: underpromotionActualMate; fields: promotionPiece] The pawn has become a {promotionPiece} and ended the entire occasion. Excellent career progression.

### `en-passant-discovery` · En passant uncovers tactical line

**Eligibility:** Actual en passant, removal opens specific relevant ray, verified newly uncovered attack.
**Modular:** No

**Uninterested**
- `en-passant-discovery.42.u.001` [shared; minimal; guards: epDiscoveredAttack] En passant discovery.

**Enthusiastic**
- `en-passant-discovery.42.e.002` [shared; explanation; guards: epDiscoveredAttack; fields: epOpenedRay, epRemovedSquare] Look at that! En passant removes the pawn on {epRemovedSquare} and opens {epOpenedRay}.

**Analytical**
- `en-passant-discovery.42.a.003` [shared; analysis; guards: epDiscoveredAttack; fields: epOpenedRay, epRemovedSquare, move] {move} removes the pawn on {epRemovedSquare}; the resulting clearance opens {epOpenedRay}.

**Uninterested but Interested**
- `en-passant-discovery.42.ubi.004` [shared; banter; guards: epDiscoveredAttack] En passant AND a tactical surprise. The special pawn rule has been doing overtime.
- `en-passant-discovery.42.ubi.005` [shared; banter; guards: epDiscoveredAttack] That pawn has disappeared and an entirely new problem has appeared. Rather satisfying.

### `en-passant-mate` · En passant delivers checkmate

**Eligibility:** Actual legal en passant gives checkmate.
**Modular:** No

**Uninterested**
- `en-passant-mate.42.u.001` [shared; minimal; guards: epActualMate] En passant mate!

**Enthusiastic**
- `en-passant-mate.42.e.002` [shared; explanation; guards: epActualMate; fields: epRemovedSquare, move] En passant checkmate! {move} removes the pawn on {epRemovedSquare} and ends the game.

**Analytical**
- `en-passant-mate.42.a.003` [shared; analysis; guards: epActualMate; fields: epRemovedSquare, move] {move} delivers actual checkmate through en passant; the captured pawn is removed from {epRemovedSquare}.

**Uninterested but Interested**
- `en-passant-mate.42.ubi.004` [shared; banter; guards: epActualMate] En passant checkmate. I have seen enough; this is a very good day for unusual chess.
- `en-passant-mate.42.ubi.005` [shared; banter; guards: epActualMate] We have ended the game with the peculiar pawn rule. That deserves a small ceremony.

### `castle-mate` · Castling delivers checkmate

**Eligibility:** Actual legal castling move ends in checkmate.
**Modular:** No

**Uninterested**
- `castle-mate.42.u.001` [shared; minimal; guards: castleActualMate] Castling mate.

**Enthusiastic**
- `castle-mate.42.e.002` [shared; explanation; guards: castleActualMate; fields: move] Checkmate by castling! {move} brings the rook into the final attack.

**Analytical**
- `castle-mate.42.a.003` [shared; analysis; guards: castleActualMate; fields: move] {move} castles and delivers checkmate from the resulting legal position.

**Uninterested but Interested**
- `castle-mate.42.ubi.004` [shared; banter; guards: castleActualMate] Castling and checkmate in one turn. Outstanding efficiency.
- `castle-mate.42.ubi.005` [shared; banter; guards: castleActualMate] Two pieces move, the game ends, and I have absolutely no complaints.

### `promotion-stalemate` · Promotion causes immediate stalemate

**Eligibility:** Actual promotion gives stalemate, no check; if prior win use more specific draw-stalemate-win combined rare event.
**Modular:** No

**Uninterested**
- `promotion-stalemate.42.u.001` [shared; minimal; guards: promotionActualStalemate] Promotion. Stalemate.

**Enthusiastic**
- `promotion-stalemate.42.e.002` [shared; explanation; guards: promotionActualStalemate; fields: move] {move} promotes, but the opponent has no legal move and is not in check. Stalemate.

**Analytical**
- `promotion-stalemate.42.a.003` [shared; analysis; guards: promotionActualStalemate; fields: move] {move} creates a terminal stalemate position following promotion.

**Uninterested but Interested**
- `promotion-stalemate.42.ubi.004` [shared; banter; guards: promotionActualStalemate] A promotion ceremony followed immediately by a draw. That was not much of a career.
- `promotion-stalemate.42.ubi.005` [shared; banter; guards: promotionActualStalemate] The new piece has arrived and the game has already ended. Stalemate!

### `underpromotion-bad` · Underpromotion wastes significant advantage

**Eligibility:** Actual underpromotion; distinct queen or other legal promotion preserves significantly better outcome; verified reason.
**Modular:** No

**Uninterested**
- `underpromotion-bad.42.u.001` [shared; minimal; guards: badUnderpromotion] Wrong promotion.

**Enthusiastic**
- `underpromotion-bad.42.e.002` [shared; explanation; guards: badUnderpromotion; fields: move, promotionAlternative, promotionTactic] {move} gives up the advantage. {promotionAlternative} was stronger because {promotionTactic}.

**Analytical**
- `underpromotion-bad.42.a.003` [shared; analysis; guards: badUnderpromotion; fields: move, promotionAlternative, promotionTactic] {move} is inferior to {promotionAlternative}: {promotionTactic}.

**Uninterested but Interested**
- `underpromotion-bad.42.ubi.004` [shared; banter; guards: badUnderpromotion] An unconventional career choice for the pawn, and unfortunately not a particularly successful one.
- `underpromotion-bad.42.ubi.005` [shared; banter; guards: badUnderpromotion] The promotion menu offered a better option. We have selected the complicated ending instead.

### `tactic-fork-created` · Fork with identified targets

**Eligibility:** Fork with identified targets. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-fork-created.42.u.001` [shared; minimal; guards: forkCreated] Fork.

**Enthusiastic**
- `tactic-fork-created.42.e.002` [shared; explanation; guards: forkCreated; fields: move, targetA, targetASquare, targetB, targetBSquare] {move} forks {targetA} on {targetASquare} and {targetB} on {targetBSquare}.

**Analytical**
- `tactic-fork-created.42.a.003` [shared; analysis; guards: forkCreated; fields: attackerPiece, attackerSquare, move, targetA, targetASquare, targetB, targetBSquare] After {move}, the {attackerPiece} on {attackerSquare} attacks {targetA} on {targetASquare} and {targetB} on {targetBSquare}.

**Uninterested but Interested**
- `tactic-fork-created.42.ubi.004` [shared; banter; guards: forkCreated] Two problems, one piece. I am rather fond of that arrangement.

### `tactic-fork-allowed` · Move allows a profitable fork

**Eligibility:** Move allows a profitable fork. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-fork-allowed.42.u.001` [shared; minimal; guards: forkAllowed] Fork allowed.

**Enthusiastic**
- `tactic-fork-allowed.42.e.002` [shared; explanation; guards: forkAllowed; fields: reply, targetA, targetB] Watch out: {reply} forks {targetA} and {targetB}.

**Analytical**
- `tactic-fork-allowed.42.a.003` [shared; analysis; guards: forkAllowed; fields: move, reply, targetA, targetASquare, targetB, targetBSquare] {move} allows {reply}, a profitable fork of {targetA} on {targetASquare} and {targetB} on {targetBSquare}.

**Uninterested but Interested**
- `tactic-fork-allowed.42.ubi.004` [shared; banter; guards: forkAllowed] One piece has been given two very convenient targets. That was generous.

### `tactic-fork-missed` · Preferred branch contains missed profitable fork

**Eligibility:** Preferred branch contains missed profitable fork. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-fork-missed.42.u.001` [shared; minimal; guards: forkMissed] Missed fork.

**Enthusiastic**
- `tactic-fork-missed.42.e.002` [shared; explanation; guards: forkMissed; fields: best, targetA, targetB] {best} was the fork to find: it attacks {targetA} and {targetB}.

**Analytical**
- `tactic-fork-missed.42.a.003` [shared; analysis; guards: forkMissed; fields: best, move, targetA, targetASquare, targetB, targetBSquare] The preferred move {best} creates a profitable fork of {targetA} on {targetASquare} and {targetB} on {targetBSquare}; {move} misses it.

**Uninterested but Interested**
- `tactic-fork-missed.42.ubi.004` [shared; banter; guards: forkMissed] There was a fork available and it has been left entirely untouched. I was looking forward to that.

### `tactic-pin-created` · Absolute pin with named ray

**Eligibility:** Absolute pin with named ray. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-pin-created.42.u.001` [shared; minimal; guards: absolutePinCreated] Pinned.

**Enthusiastic**
- `tactic-pin-created.42.e.002` [shared; explanation; guards: absolutePinCreated; fields: frontSquare, frontTarget, move, rearSquare] {move} pins the {frontTarget} on {frontSquare} to the king on {rearSquare}.

**Analytical**
- `tactic-pin-created.42.a.003` [shared; analysis; guards: absolutePinCreated; fields: attackerPiece, attackerSquare, frontSquare, frontTarget, rearSquare] The {attackerPiece} on {attackerSquare} absolutely pins the {frontTarget} on {frontSquare} along the ray to the king on {rearSquare}.

**Uninterested but Interested**
- `tactic-pin-created.42.ubi.004` [shared; banter; guards: absolutePinCreated] That piece has been rather firmly instructed to stay put.

### `tactic-relative-pin` · Relative pin with named rear target

**Eligibility:** Relative pin with named rear target. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-relative-pin.42.u.001` [shared; minimal; guards: relativePinCreated] Relative pin.

**Enthusiastic**
- `tactic-relative-pin.42.e.002` [shared; explanation; guards: relativePinCreated; fields: frontTarget, rearSquare, rearTarget] Moving the {frontTarget} would expose the {rearTarget} on {rearSquare}.

**Analytical**
- `tactic-relative-pin.42.a.003` [shared; analysis; guards: relativePinCreated; fields: frontSquare, frontTarget, move, rearSquare, rearTarget] {move} creates a relative pin: the {frontTarget} on {frontSquare} may move legally but would expose the {rearTarget} on {rearSquare}.

**Uninterested but Interested**
- `tactic-relative-pin.42.ubi.004` [shared; banter; guards: relativePinCreated] A very awkward choice between moving and regretting moving.

### `tactic-pin-exploited` · Pinned defender cannot recapture

**Eligibility:** Pinned defender cannot recapture. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-pin-exploited.42.u.001` [shared; minimal; guards: pinExploited] Pinned defender.

**Enthusiastic**
- `tactic-pin-exploited.42.e.002` [shared; explanation; guards: pinExploited; fields: defender, move] {move} works because the pinned {defender} cannot recapture without exposing its king.

**Analytical**
- `tactic-pin-exploited.42.a.003` [shared; analysis; guards: pinExploited; fields: defendedTarget, defender, move] The absolute pin of {defender} prevents the relevant legal recapture, permitting {move} against {defendedTarget}.

**Uninterested but Interested**
- `tactic-pin-exploited.42.ubi.004` [shared; banter; guards: pinExploited] The defender has a job and is not legally allowed to do it. Excellent for the other side.

### `tactic-skewer-created` · Skewer with valuable rear target

**Eligibility:** Skewer with valuable rear target. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-skewer-created.42.u.001` [shared; minimal; guards: skewerCreated] Skewer.

**Enthusiastic**
- `tactic-skewer-created.42.e.002` [shared; explanation; guards: skewerCreated; fields: move, rearSquare, rearTarget] {move} drives the king off the line and exposes the {rearTarget} on {rearSquare}.

**Analytical**
- `tactic-skewer-created.42.a.003` [shared; analysis; guards: skewerCreated; fields: move, ray, rearSquare, rearTarget] {move} checks along {ray}; the response exposes the {rearTarget} on {rearSquare}.

**Uninterested but Interested**
- `tactic-skewer-created.42.ubi.004` [shared; banter; guards: skewerCreated] The king has to move and the piece behind it is going to have a difficult conversation.

### `tactic-discovered-created` · Discovered attack with revealed attacker

**Eligibility:** Discovered attack with revealed attacker. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-discovered-created.42.u.001` [shared; minimal; guards: discoveredAttackCreated] Discovered attack.

**Enthusiastic**
- `tactic-discovered-created.42.e.002` [shared; explanation; guards: discoveredAttackCreated; fields: move, revealedAttacker, revealedTarget] {move} uncovers the {revealedAttacker}’s attack on {revealedTarget}.

**Analytical**
- `tactic-discovered-created.42.a.003` [shared; analysis; guards: discoveredAttackCreated; fields: from, revealedAttacker, revealedSquare, revealedTarget] The moving piece vacates {from}, opening the line from {revealedAttacker} to {revealedTarget} on {revealedSquare}.

**Uninterested but Interested**
- `tactic-discovered-created.42.ubi.004` [shared; banter; guards: discoveredAttackCreated] The piece moved and something much more interesting was hiding behind it.

### `tactic-deflection` · Deflection of defender from specific duty

**Eligibility:** Deflection of defender from specific duty. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-deflection.42.u.001` [shared; minimal; guards: deflectionProved] Deflection.

**Enthusiastic**
- `tactic-deflection.42.e.002` [shared; explanation; guards: deflectionProved; fields: defendedTarget, defender, deflectionMove, tacticFollowup] {deflectionMove} draws the {defender} away from {defendedTarget}; then {tacticFollowup} works.

**Analytical**
- `tactic-deflection.42.a.003` [shared; analysis; guards: deflectionProved; fields: defendedSquare, defendedTarget, defender, deflectionMove, tacticFollowup] In the bound continuation, {deflectionMove} removes {defender} from the defence of {defendedTarget} on {defendedSquare}, enabling {tacticFollowup}.

**Uninterested but Interested**
- `tactic-deflection.42.ubi.004` [shared; banter; guards: deflectionProved] The defender has been sent on an errand at a very inconvenient time.

### `tactic-decoy` · Decoy onto tactical square

**Eligibility:** Decoy onto tactical square. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-decoy.42.u.001` [shared; minimal; guards: decoyProved] Decoy.

**Enthusiastic**
- `tactic-decoy.42.e.002` [shared; explanation; guards: decoyProved; fields: decoyMove, decoyPiece, decoySquare, tacticFollowup] If the {decoyPiece} goes to {decoySquare} after {decoyMove}, {tacticFollowup} is the point.

**Analytical**
- `tactic-decoy.42.a.003` [shared; analysis; guards: decoyProved; fields: decoyMove, decoyPiece, decoySquare, tacticFollowup] The continuation beginning {decoyMove} draws {decoyPiece} onto {decoySquare}, allowing {tacticFollowup}.

**Uninterested but Interested**
- `tactic-decoy.42.ubi.004` [shared; banter; guards: decoyProved] An invitation to a square that turns out to be a very bad venue.

### `tactic-overload` · Defender with incompatible obligations

**Eligibility:** Defender with incompatible obligations. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-overload.42.u.001` [shared; minimal; guards: overloadProved] Overloaded.

**Enthusiastic**
- `tactic-overload.42.e.002` [shared; explanation; guards: overloadProved; fields: defendedTarget, defender, secondDefendedTarget, threatMove] The {defender} cannot keep both {defendedTarget} and {secondDefendedTarget} safe against {threatMove}.

**Analytical**
- `tactic-overload.42.a.003` [shared; analysis; guards: overloadProved; fields: defendedTarget, defenderSquare, secondDefendedTarget, threatMove] The defender on {defenderSquare} has incompatible obligations to {defendedTarget} and {secondDefendedTarget}; {threatMove} exploits this.

**Uninterested but Interested**
- `tactic-overload.42.ubi.004` [shared; banter; guards: overloadProved] One defender, two jobs, no adequate staffing plan.

### `tactic-interference` · Interference blocks relevant line

**Eligibility:** Interference blocks relevant line. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-interference.42.u.001` [shared; minimal; guards: interferenceProved] Interference.

**Enthusiastic**
- `tactic-interference.42.e.002` [shared; explanation; guards: interferenceProved; fields: defendedTarget, interferedPiece, interferenceSquare, move] {move} cuts the {interferedPiece} off from {defendedTarget} at {interferenceSquare}.

**Analytical**
- `tactic-interference.42.a.003` [shared; analysis; guards: interferenceProved; fields: defendedTarget, interferedPiece, interferenceSquare, move] {move} interposes on {interferenceSquare}, blocking the defensive line from {interferedPiece} to {defendedTarget}.

**Uninterested but Interested**
- `tactic-interference.42.ubi.004` [shared; banter; guards: interferenceProved] That square has become a very effective roadblock.

### `tactic-clearance` · Clearance prepares concrete follow-up

**Eligibility:** Clearance prepares concrete follow-up. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-clearance.42.u.001` [shared; minimal; guards: clearanceProved] Clearance.

**Enthusiastic**
- `tactic-clearance.42.e.002` [shared; explanation; guards: clearanceProved; fields: clearanceMove, clearanceSquare, tacticFollowup] {clearanceMove} frees {clearanceSquare} for {tacticFollowup}.

**Analytical**
- `tactic-clearance.42.a.003` [shared; analysis; guards: clearanceProved; fields: clearanceMove, clearanceSquare, tacticFollowup] {clearanceMove} vacates {clearanceSquare}; the legal continuation uses the clearance with {tacticFollowup}.

**Uninterested but Interested**
- `tactic-clearance.42.ubi.004` [shared; banter; guards: clearanceProved] A piece has moved out of the way and, for once, that was the entire point.

### `tactic-zwischenzug` · In-between move before recapture

**Eligibility:** In-between move before recapture. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-zwischenzug.42.u.001` [shared; minimal; guards: zwischenzugProved] In-between move.

**Enthusiastic**
- `tactic-zwischenzug.42.e.002` [shared; explanation; guards: zwischenzugProved; fields: expectedRecapture, intermediateMove, intermediateThreat] Before recapturing with {expectedRecapture}, play {intermediateMove}: {intermediateThreat}.

**Analytical**
- `tactic-zwischenzug.42.a.003` [shared; analysis; guards: zwischenzugProved; fields: expectedRecapture, intermediateMove, intermediateThreat] {intermediateMove} is a stronger intermediate move than the immediate {expectedRecapture}, because {intermediateThreat}.

**Uninterested but Interested**
- `tactic-zwischenzug.42.ubi.004` [shared; banter; guards: zwischenzugProved] The recapture can wait. There is apparently a more pressing appointment.

### `tactic-trap` · Piece trapped with no adequate escape

**Eligibility:** Piece trapped with no adequate escape. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-trap.42.u.001` [shared; minimal; guards: trapProved] Trapped.

**Enthusiastic**
- `tactic-trap.42.e.002` [shared; explanation; guards: trapProved; fields: trapReason, victim, victimSquare] The {victim} on {victimSquare} is trapped: {trapReason}.

**Analytical**
- `tactic-trap.42.a.003` [shared; analysis; guards: trapProved; fields: trapReason, victim, victimSquare] The {victim} on {victimSquare} has no adequate escape in the bound line: {trapReason}.

**Uninterested but Interested**
- `tactic-trap.42.ubi.004` [shared; banter; guards: trapProved] That piece has run out of good destinations. A rather awkward place to be.

### `tactic-poisoned-capture` · Tempting capture tactically refuted

**Eligibility:** Tempting capture tactically refuted. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-poisoned-capture.42.u.001` [shared; minimal; guards: poisonedCaptureProved] Poisoned capture.

**Enthusiastic**
- `tactic-poisoned-capture.42.e.002` [shared; explanation; guards: poisonedCaptureProved; fields: badAlternative, tacticRefutationReason, tacticRefutingMove] Taking with {badAlternative} fails to {tacticRefutingMove}: {tacticRefutationReason}.

**Analytical**
- `tactic-poisoned-capture.42.a.003` [shared; analysis; guards: poisonedCaptureProved; fields: badAlternative, tacticRefutationReason, tacticRefutingMove] {badAlternative} is refuted by {tacticRefutingMove}, which {tacticRefutationReason}.

**Uninterested but Interested**
- `tactic-poisoned-capture.42.ubi.004` [shared; banter; guards: poisonedCaptureProved] A tempting capture with some very unpleasant terms and conditions.

### `tactic-mate-threat` · Concrete mate threat created, not yet delivered

**Eligibility:** Concrete mate threat created, not yet delivered. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-mate-threat.42.u.001` [shared; minimal; guards: mateThreatCreated] Mate threat.

**Enthusiastic**
- `tactic-mate-threat.42.e.002` [shared; explanation; guards: mateThreatCreated; fields: move, threatMove] {move} threatens {threatMove}. The defence must address that mate threat.

**Analytical**
- `tactic-mate-threat.42.a.003` [shared; analysis; guards: mateThreatCreated; fields: move, threatMove] {move} creates the mating threat {threatMove}; the game has not yet ended.

**Uninterested but Interested**
- `tactic-mate-threat.42.ubi.004` [shared; banter; guards: mateThreatCreated] There is a rather serious threat to the king now. I would not put that on tomorrow’s agenda.

### `tactic-threat-neutralised` · Specific threat neutralised

**Eligibility:** Specific threat neutralised. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-threat-neutralised.42.u.001` [shared; minimal; guards: specificThreatNeutralised] Threat stopped.

**Enthusiastic**
- `tactic-threat-neutralised.42.e.002` [shared; explanation; guards: specificThreatNeutralised; fields: defensiveMethod, move, threatMove] {move} stops {threatMove}: {defensiveMethod}.

**Analytical**
- `tactic-threat-neutralised.42.a.003` [shared; analysis; guards: specificThreatNeutralised; fields: defensiveMethod, move, threatMove] {move} neutralises the previously available {threatMove} by {defensiveMethod}.

**Uninterested but Interested**
- `tactic-threat-neutralised.42.ubi.004` [shared; banter; guards: specificThreatNeutralised] A problem has been dealt with before it became a much larger problem. Refreshing.

### `tactic-xray` · X-ray with demonstrated consequence

**Eligibility:** X-ray with demonstrated consequence. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-xray.42.u.001` [shared; minimal; guards: xrayProved] X-ray.

**Enthusiastic**
- `tactic-xray.42.e.002` [shared; explanation; guards: xrayProved; fields: attackerPiece, frontTarget, rearTarget, tacticFollowup] The {attackerPiece} acts through {frontTarget} towards {rearTarget}; {tacticFollowup} exploits that line.

**Analytical**
- `tactic-xray.42.a.003` [shared; analysis; guards: xrayProved; fields: attackerSquare, frontSquare, rearSquare, tacticFollowup] The shared ray from {attackerSquare} through {frontSquare} to {rearSquare} enables {tacticFollowup}.

**Uninterested but Interested**
- `tactic-xray.42.ubi.004` [shared; banter; guards: xrayProved] There is more going on down that line than the first piece would suggest.

### `tactic-pawn-breakthrough` · Verified pawn breakthrough

**Eligibility:** Verified pawn breakthrough. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-pawn-breakthrough.42.u.001` [shared; minimal; guards: pawnBreakthroughProved] Breakthrough.

**Enthusiastic**
- `tactic-pawn-breakthrough.42.e.002` [shared; explanation; guards: pawnBreakthroughProved; fields: move, tacticPayoff] {move} breaks through the pawn formation; {tacticPayoff}.

**Analytical**
- `tactic-pawn-breakthrough.42.a.003` [shared; analysis; guards: pawnBreakthroughProved; fields: move, tacticPayoff] {move} creates a pawn breakthrough in the line, with {tacticPayoff}.

**Uninterested but Interested**
- `tactic-pawn-breakthrough.42.ubi.004` [shared; banter; guards: pawnBreakthroughProved] The pawns have collectively decided they are not staying put. I approve of the development.

### `tactic-back-rank` · Back rank threat with blocked exits

**Eligibility:** Back rank threat with blocked exits. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-back-rank.42.u.001` [shared; minimal; guards: backRankProved] Back rank.

**Enthusiastic**
- `tactic-back-rank.42.e.002` [shared; explanation; guards: backRankProved; fields: escapeBlocker, escapeBlockerSquare, move] {move} exposes the back rank: {escapeBlocker} on {escapeBlockerSquare} restricts the king.

**Analytical**
- `tactic-back-rank.42.a.003` [shared; analysis; guards: backRankProved; fields: escapeBlocker, escapeBlockerSquare, tacticPayoff] The back-rank mechanism depends on {escapeBlocker} on {escapeBlockerSquare} restricting the king’s escape; {tacticPayoff}.

**Uninterested but Interested**
- `tactic-back-rank.42.ubi.004` [shared; banter; guards: backRankProved] The king’s own surroundings have become a rather inconvenient part of the problem.

### `tactic-recapture-fails` · Tempting recapture fails tactically

**Eligibility:** Tempting recapture fails tactically. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-recapture-fails.42.u.001` [shared; minimal; guards: recaptureFailsProved] Bad recapture.

**Enthusiastic**
- `tactic-recapture-fails.42.e.002` [shared; explanation; guards: recaptureFailsProved; fields: expectedRecapture, recaptureFailure] Don’t automatically recapture with {expectedRecapture}; {recaptureFailure}.

**Analytical**
- `tactic-recapture-fails.42.a.003` [shared; analysis; guards: recaptureFailsProved; fields: expectedRecapture, recaptureFailure] The apparent recapture {expectedRecapture} fails because {recaptureFailure}.

**Uninterested but Interested**
- `tactic-recapture-fails.42.ubi.004` [shared; banter; guards: recaptureFailsProved] The obvious reply is not, in fact, a good reply. How inconvenient.

### `tactic-quiet-only-save` · Only legal good defence is quiet

**Eligibility:** Only legal good defence is quiet. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-quiet-only-save.42.u.001` [shared; minimal; guards: quietOnlySaveProved] Only save.

**Enthusiastic**
- `tactic-quiet-only-save.42.e.002` [shared; explanation; guards: quietOnlySaveProved; fields: defensiveMethod, move] Only {move} holds: {defensiveMethod}. It does not need a check or capture.

**Analytical**
- `tactic-quiet-only-save.42.a.003` [shared; analysis; guards: quietOnlySaveProved; fields: defensiveMethod, move, threatMove] {move} is the sole outcome-preserving legal choice; it neutralises {threatMove} by {defensiveMethod}.

**Uninterested but Interested**
- `tactic-quiet-only-save.42.ubi.004` [shared; banter; guards: quietOnlySaveProved] All that trouble on the board and the answer is one quiet move. I rather like that.

### `tactic-promotion-race` · Pawn race with concrete promotion timing

**Eligibility:** Pawn race with concrete promotion timing. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-promotion-race.42.u.001` [shared; minimal; guards: promotionRaceProved] Pawn race.

**Enthusiastic**
- `tactic-promotion-race.42.e.002` [shared; explanation; guards: promotionRaceProved; fields: move, raceResult] {move} changes the pawn race: {raceResult}.

**Analytical**
- `tactic-promotion-race.42.a.003` [shared; analysis; guards: promotionRaceProved; fields: move, raceResult] After {move}, the compared legal pawn race yields {raceResult}.

**Uninterested but Interested**
- `tactic-promotion-race.42.ubi.004` [shared; banter; guards: promotionRaceProved] A pawn race! Finally, a sport within the sport.

### `tactic-removal-defender` · Removal of key defender creates gain

**Eligibility:** Removal of key defender creates gain. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.
**Modular:** No

**Uninterested**
- `tactic-removal-defender.42.u.001` [shared; minimal; guards: removalDefenderProved] Defender removed.

**Enthusiastic**
- `tactic-removal-defender.42.e.002` [shared; explanation; guards: removalDefenderProved; fields: defendedSquare, defendedTarget, defender, move, tacticFollowup] {move} removes the {defender}; {defendedTarget} on {defendedSquare} is now vulnerable to {tacticFollowup}.

**Analytical**
- `tactic-removal-defender.42.a.003` [shared; analysis; guards: removalDefenderProved; fields: defendedTarget, move, tacticFollowup] The defender of {defendedTarget} is removed by {move}, enabling the follow-up {tacticFollowup}.

**Uninterested but Interested**
- `tactic-removal-defender.42.ubi.004` [shared; banter; guards: removalDefenderProved] The security department has just lost its most useful employee.

### `uninterested-departure` · Uninterested steps away

**Eligibility:** Only on scheduled departure ply, Uninterested mode.
**Modular:** No

**Uninterested**
- `uninterested-departure.42.u.001` [shared; minimal; guards: scheduledCoachAbsenceEvent] Hold on, I’ll be back.
- `uninterested-departure.42.u.002` [shared; minimal; guards: scheduledCoachAbsenceEvent] Give me a moment.
- `uninterested-departure.42.u.003` [shared; minimal; guards: scheduledCoachAbsenceEvent] One second. Back shortly.
- `uninterested-departure.42.u.004` [shared; minimal; guards: scheduledCoachAbsenceEvent] Right. I’ll be back in a bit.
- `uninterested-departure.42.u.005` [shared; minimal; guards: scheduledCoachAbsenceEvent] Excuse me a moment.
- `uninterested-departure.42.u.006` [shared; minimal; guards: scheduledCoachAbsenceEvent] I need to step away briefly.
- `uninterested-departure.42.u.007` [shared; minimal; guards: scheduledCoachAbsenceEvent] Carry on. I’ll be back.
- `uninterested-departure.42.u.008` [shared; minimal; guards: scheduledCoachAbsenceEvent] Just a moment.

### `uninterested-return` · Uninterested returns

**Eligibility:** Only on scheduled return ply, Uninterested mode.
**Modular:** No

**Uninterested**
- `uninterested-return.42.u.001` [shared; minimal; guards: scheduledCoachAbsenceEvent] Right. Where were we?
- `uninterested-return.42.u.002` [shared; minimal; guards: scheduledCoachAbsenceEvent] Anyway. I’m back.
- `uninterested-return.42.u.003` [shared; minimal; guards: scheduledCoachAbsenceEvent] Right then. Carry on.
- `uninterested-return.42.u.004` [shared; minimal; guards: scheduledCoachAbsenceEvent] Back. What did I miss?
- `uninterested-return.42.u.005` [shared; minimal; guards: scheduledCoachAbsenceEvent] Okay. Where are we?
- `uninterested-return.42.u.006` [shared; minimal; guards: scheduledCoachAbsenceEvent] Right. Chess.
- `uninterested-return.42.u.007` [shared; minimal; guards: scheduledCoachAbsenceEvent] I’m back. Still playing, then.
- `uninterested-return.42.u.008` [shared; minimal; guards: scheduledCoachAbsenceEvent] Now then. What’s happened?

### `uninterested-return-terminal` · Uninterested returns at terminal

**Eligibility:** Terminal event interrupts scheduled absence; display return plus accurate terminal reaction, not synthetic game result.
**Modular:** No

**Uninterested**
- `uninterested-return-terminal.42.u.001` [shared; minimal; guards: scheduledCoachAbsenceEvent] Back. That’s the game?
- `uninterested-return-terminal.42.u.002` [shared; minimal; guards: scheduledCoachAbsenceEvent] Right. We’re finished.
- `uninterested-return-terminal.42.u.003` [shared; minimal; guards: scheduledCoachAbsenceEvent] Back. Game over.

### `underpromotion-actual` · Any actual nonqueen promotion

**Eligibility:** Actual legal promotion to rook, bishop or knight, regardless of whether good or bad. Use combined critical scenario first.
**Modular:** No

**Enthusiastic**
- `underpromotion-actual.42.e.001` [shared; explanation; guards: actualUnderpromotion; fields: move, promotionPiece] A {promotionPiece}, not a queen! {move} is an underpromotion.
- `underpromotion-actual.42.e.002` [shared; explanation; guards: actualUnderpromotion; fields: promotionPiece, promotionSquare] Interesting choice: the pawn becomes a {promotionPiece} on {promotionSquare}.

**Analytical**
- `underpromotion-actual.42.a.003` [shared; analysis; guards: actualUnderpromotion; fields: move, promotionPiece, promotionSquare] {move} promotes the pawn to a {promotionPiece} on {promotionSquare}, rather than a queen.

**Uninterested but Interested**
- `underpromotion-actual.42.ubi.004` [shared; banter; guards: actualUnderpromotion] An underpromotion! Somebody has declined the queen package. I have questions, but I respect the occasion.
- `underpromotion-actual.42.ubi.005` [shared; banter; guards: actualUnderpromotion; fields: promotionPiece] A {promotionPiece}! Well, that is a much more interesting career change than usual.
- `underpromotion-actual.42.ubi.006` [shared; banter; guards: actualUnderpromotion] The pawn has reached the other end and chosen an unconventional occupation. Good to see.
- `underpromotion-actual.42.ubi.007` [shared; banter; guards: actualUnderpromotion] Not a queen? Excellent. The promotion menu has finally justified its existence.

## 2. Placeholder registry

| Field | Meaning |
| --- | --- |
| `abandoningColor` | Player marked abandoned by authoritative source; not inferred from inactivity. |
| `accept` | Legal acceptance of the offer in its checked branch. |
| `acceptingColor` | Actual player who accepted the offer. |
| `actualFinishLine` | Recorded historical finishing sequence, not PV. |
| `afterMateDistance` | Attacking turns from the after-position, with attacker explicitly bound. |
| `attackerPiece` | Named attacking piece. |
| `attackerSquare` | Square of attacking piece in bound position. |
| `badAlternative` | Distinct rejected legal candidate, root or after-move as scenario requires. |
| `badOutcome` | Noun phrase describing adverse consequence of badAlternative, e.g. a royal fork on e4 or mate in two. |
| `badReason` | Complete factual clause of why badAlternative fails. |
| `best` | Preferred distinct candidate root SAN; may equal played only in non-comparison contexts. |
| `bestBenefit` | Bare infinitive verb phrase describing independently verified benefit in the named branch. |
| `bestDest` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `bestEndingType` | Grammatical noun phrase for alternative ending. |
| `bestEval` | Preferred candidate score normalised to same mover. |
| `bestGoal` | Noun/gerund phrase of independently verified preferred benefit. |
| `bestLine` | Verified preferred line including preferred root SAN. |
| `bestMethod` | Gerund phrase identifying the verified mechanism in the named branch. |
| `bestMotif` | Motif in preferred branch. |
| `bestMovingPiece` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `bestNetGain` | Grammatical noun phrase of preferred branch net gain. |
| `bestReason` | Complete factual clause of preferred mechanism; no leading because. |
| `bishopColorEffect` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |
| `bishopPairAdvantage` | Noun phrase describing concrete benefit of bishop pair. |
| `bishopPairEffect` | Complete clause explaining verified bishop pair effect. |
| `bishopSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `blocker` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `blockingPawns` | Grammatical plural noun phrase naming restricting pawns. |
| `boardAction` | Third-person present verb phrase describing literal board change, e.g. moves the knight from f3 to g5; no inferred purpose. |
| `branchOutcome` | Complete factual clause describing outcome of the referenced hypothetical branch. |
| `captureReply` | Verified profitable capture against the target, in the appropriate hypothetical branch. |
| `captureSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `capturedPiece` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `capturedTarget` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `castleSide` | kingside or queenside, verified from move flags. |
| `checkSequence` | Legal checking sequence, branch and actor bound. |
| `checker` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `checkerA` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `checkerB` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `checkerSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `checks` | List of legal checks from the stated branch. |
| `claimStatus` | Complete clause distinguishing claim available from claim made. |
| `claimantColor` | Actual player who claimed a draw. |
| `clearanceMove` | Actual or branch clearance move, bound to correct branch. |
| `clearanceSquare` | Square vacated for follow-up. |
| `coordinatingPieces` | Grammatical noun phrase listing coordinated pieces. |
| `coordinationEffect` | Complete clause explaining actual piece coordination. |
| `cycleLine` | Verified repeatable checking cycle, legal position state and drawing outcome proved. |
| `cycleSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `deadMaterial` | Actual remaining material in terminal dead position. |
| `decoyMove` | Legal move that draws target onto square in the sample branch. |
| `decoyPiece` | Piece drawn onto tactical square. |
| `decoySquare` | Square to which target is drawn in bound branch. |
| `defenceReason` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |
| `defendedSquare` | Square of defended target. |
| `defendedTarget` | Named target previously or currently defended. |
| `defender` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `defenderSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `defensiveMethod` | Concrete mechanism neutralising threat. |
| `defensiveMove` | Legal move answering the named threat. |
| `deflectionMove` | Legal move that removes a defender from its job in bound branch. |
| `dest` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `developmentCost` | Complete clause giving concrete cost of delayed development. |
| `drawErrorReason` | Concrete move-specific mechanism losing a win or draw; not numerical commentary. |
| `drawEscapeMove` | Legal move in preferred branch preserving a drawing outcome. |
| `drawEvidence` | Complete factual clause proving the applicable draw rule. |
| `drawLine` | Verified drawing continuation, not necessarily actual history. |
| `drawResource` | Concrete mechanism preserving draw; e.g. perpetual checks on g7/h7. |
| `drawRule` | Exact supported rule/termination label. |
| `endingAssessment` | Complete clause describing outcome or mechanism in resulting ending. |
| `endingContrast` | Complete clause comparing verified played/preferred endings. |
| `endingType` | Grammatical noun phrase for actual/checked ending. |
| `epAlternativeOutcome` | Specific consequence of declining legal en passant in preferred comparison. |
| `epOpenedRay` | Line actually opened by removing en passant pawn and moving capturing pawn. |
| `epRemovedSquare` | Original square of pawn captured en passant, not destination. |
| `escapeBlocker` | Piece occupying or controlling a relevant king escape square. |
| `escapeBlockerSquare` | Square of that blocker. |
| `escapeSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `escapeSquares` | Grammatical list of exact algebraic squares for the named role. |
| `eval` | Played candidate score normalised to mover. |
| `evasionMethod` | Gerund phrase describing legal evasion, e.g. interposing the bishop on e2. |
| `eventActor` | White/Black or named player who performed the recorded non-move event; never infer from result. |
| `eventMoveLabel` | Move label at which an event is timestamped; not a fabricated move. |
| `eventRecipient` | Verified recipient of an offer or action. |
| `eventResult` | Result after confirmed terminal event. |
| `expectedRecapture` | Expected legal recapture displaced by the intermediate move. |
| `expectedRootMateDistance` | Earlier expected mate schedule normalised to current pre-move root. |
| `file` | Single lowercase file letter. |
| `finalContext` | Complete clause about final board state; no implied cause of resignation/agreement. |
| `finalMove` | Actual final recorded move. |
| `firstMaterialMove` | First material event in the compared line. |
| `followup` | Legal continuation move, with branch and ply offset. |
| `followupBenefit` | Bare infinitive verb phrase describing independently verified benefit in the named branch. |
| `followupReason` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |
| `fortressReason` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |
| `from` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `frontSquare` | Square of front target. |
| `frontTarget` | Named front target on tactical ray. |
| `goodMoves` | At least three distinct acceptable alternative SAN moves, formatted as a list. |
| `grade` | Actual displayed classifier grade. |
| `halfmoveCount` | Actual halfmove clock after move. |
| `interferedPiece` | Piece whose defensive line is blocked. |
| `interferenceSquare` | Square where a relevant line is blocked. |
| `intermediateMove` | Forcing move before expected recapture. |
| `intermediateThreat` | Concrete threat of inserted move. |
| `kingDest` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `kingPositions` | Complete clause locating both kings. |
| `kingRisk` | Noun phrase describing verified danger to king. |
| `kingRouteEnd` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `kingRouteLine` | Verified king route, with relevant move order. |
| `kingRouteStart` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `kingSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `lastMaterialMove` | Last relevant capture in the common comparison horizon. |
| `legalCount` | Number of legal moves before the selected move. |
| `lineBeneficiary` | Colour gaining access to the verified opened line. |
| `lossMove` | Move that actually loses/captures the specified material in the checked line. |
| `lossTarget` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `lostGuard` | Noun phrase naming removed protection or escape. |
| `majorityEffect` | Complete clause describing verified majority effect. |
| `mateAttackerTurns` | Count of actual attacking turns in segment. |
| `mateConversionReason` | Specific mating mechanism or geometry, if verified. |
| `mateFinishMove` | Actual final checkmate SAN. |
| `mateGeometry` | Complete clause describing checker, victim king and escape restriction with squares. |
| `matePattern` | Verified named mating pattern. |
| `mateStartDistance` | Attacker moves to mate from verified pre-attack position. |
| `mateStartMove` | Actual first attacking move of a verified conversion segment. |
| `mateTechnique` | Verified named mating technique, not a guess from material alone. |
| `materialBeneficiary` | Colour receiving net material gain. |
| `matingPieceA` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `matingPieceB` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `mobilityChange` | Complete clause giving exact gain/loss in useful squares. |
| `motif` | Verified motif name (noun phrase). |
| `motifMechanism` | Complete factual clause explaining the verified motif. |
| `move` | Actual selected move, SAN. |
| `move1` | First actual motif occurrence, numbered SAN. |
| `move2` | Second actual motif occurrence, numbered SAN. |
| `moverColor` | Actual mover (White/Black). |
| `movingPiece` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `netMaterialLabel` | Grammatical noun phrase for exact verified net material delta, e.g. a rook or two pawns; only if common horizon supports it. |
| `newAccess` | Noun phrase/list of newly accessible useful squares or lines. |
| `newWeakness` | Noun phrase naming newly vulnerable feature. |
| `nextMateIdea` | Complete clause explaining next verified mating idea; not a forced reply unless proved. |
| `numberedMove` | Selected move, numbered SAN. |
| `offerColor` | Actual player who offered a draw. |
| `oldThreat` | Previously verified threat, SAN or specific noun phrase. |
| `openedFeature` | Article-bearing noun phrase of opened line/feature. |
| `opening` | Verified opening name. |
| `openingPoint` | Complete factual clause explaining central control, development or concrete opening feature; do not guess intention. |
| `opportunity` | Noun phrase naming concrete resource. |
| `oppositionEffect` | Complete clause stating verified consequence of opposition. |
| `otherColor` | Non-mover (White/Black). |
| `ownBlockers` | Grammatical noun phrase of king-side pieces blocking escape. |
| `passerAdvantage` | Noun phrase describing concrete benefit of passed pawn(s). |
| `passerEffect` | Complete clause explaining verified passer effect. |
| `passerSquares` | Grammatical list of exact algebraic squares for the named role. |
| `pawnAdvanceBlocker` | Noun phrase identifying actual restriction on advance. |
| `pawnSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `playedAction` | Third-person verb phrase of verified played board/line action. |
| `playedActionSecondPerson` | Second-person present verb phrase grounded in board/line evidence. |
| `playedBenefit` | Bare infinitive verb phrase describing independently verified benefit in the named branch. |
| `playedGoal` | Noun/gerund phrase of independently verified played benefit. |
| `playedLine` | Verified continuation after the actual move; include enough plies to support the claim. |
| `playedMethod` | Gerund phrase identifying the verified mechanism in the named branch. |
| `playedMotif` | Motif in played branch. |
| `playedReason` | Complete factual clause of causal mechanism; no leading because. |
| `playedRootMateDistance` | Played route mate distance measured from same pre-move root. |
| `previousEval` | Before-state score from same mover perspective. |
| `previousMove` | Immediately preceding recorded move, SAN. |
| `priorAdvantage` | Noun phrase of verified prior advantage. |
| `promotionAlternative` | Distinct legal promotion choice with SAN including piece. |
| `promotionPiece` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `promotionSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `promotionTactic` | Concrete tactical reason chosen promotion works. |
| `queenPromotionFailure` | Complete clause explaining why queen promotion fails; phrase after allows must be reformulated if needed. |
| `queenSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `raceResult` | Complete clause specifying who promotes first and consequence. |
| `rank` | Board rank number 1–8. |
| `ray` | Grammatical attack/defence line label, e.g. the a2–g8 diagonal. |
| `rearSquare` | Square of rear target. |
| `rearTarget` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `recaptureFailure` | Concrete reason expected recapture fails. |
| `recaptureMove` | Legal recapture in the stated line. |
| `recoveredMaterial` | Grammatical noun phrase of recovered material. |
| `recoveryMove` | Legal recovery move in the checked line. |
| `recurringReason` | Complete factual clause identifying common concrete mechanism. |
| `refutation` | Verified reply to badAlternative, not to played move. |
| `remainingMaterial` | Exact material on board, grammatical phrase. |
| `repeatMove` | Earlier matching legal position, numbered SAN. |
| `repetitionCount` | Occurrences of exact position key including effective en passant, castling rights and turn. |
| `reply` | Specific verified candidate reply after the played move unless explicitly bound to another branch. |
| `replyAction` | Third-person verb phrase of verified reply action. |
| `replyBenefit` | Bare infinitive verb phrase describing independently verified benefit in the named branch. |
| `replyCaptureTarget` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `replyCheckerSquare` | Square of the checking piece in the hypothetical reply. |
| `replyGoal` | Noun/gerund phrase of verified reply benefit. |
| `replyMethod` | Gerund phrase identifying the verified mechanism in the named branch. |
| `replyOutcome` | Complete factual clause describing consequence of reply. |
| `replyReason` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |
| `replySacOutcome` | Complete clause of verified compensation after reply sacrifice. |
| `replySacPiece` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `replyTargetA` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `replyTargetB` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `resigningColor` | Explicitly confirmed resigning colour. |
| `result` | Actual PGN result, never inferred from evaluation. |
| `revealedAttacker` | Piece whose attack is uncovered. |
| `revealedSquare` | Square of revealed target. |
| `revealedTarget` | Piece or square newly attacked on revealed line. |
| `rookDest` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `rookFrom` | Original rook square in castling. |
| `rookLine` | Grammatical line label, e.g. the d-file or the seventh rank. |
| `rookPawnRole` | Complete clause specifying friendly support or enemy restriction. |
| `rookTargetIdea` | Complete clause naming actual rook access/target; no inferred threat. |
| `rookThreat` | Grammatical noun phrase of verified threat. |
| `rookTo` | Destination of rook in castling. |
| `rootMateDistance` | Shortest verified mate distance from pre-move root. |
| `runnerUp` | Distinct examined runner-up candidate. |
| `runnerUpEval` | Comparable mover-relative score of runnerUp. |
| `sacBenefit` | Noun phrase of verified compensation. |
| `sacOutcome` | Complete factual clause describing consequence of acceptance. |
| `sacPiece` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `sacSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `secondDefendedSquare` | Square of second defensive obligation. |
| `secondDefendedTarget` | Second defensive obligation of same defender. |
| `sliderPiece` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `spaceEffect` | Complete clause explaining useful manoeuvring room. |
| `square` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `squares` | Grammatical list of exact algebraic squares for the named role. |
| `structureChange` | Grammatical noun phrase naming exact structural change. |
| `structureEffect` | Complete clause describing concrete structural consequence. |
| `summaryEventActor` | Explicit actor of summary terminal event. |
| `summaryFinalMove` | Last actual numbered SAN. |
| `summaryLoser` | White or Black, from confirmed decisive result. |
| `summaryMateDistance` | Verified start distance of clean mate conversion. |
| `summaryOpening` | Verified opening name, no guessing. |
| `summaryPlyCount` | Number of recorded legal plies. |
| `summaryPromotionPiece` | Actual promotion piece. |
| `summaryTacticMove` | Actual numbered SAN associated with verified tactic. |
| `summaryTheme` | Verified repeated tactical/strategic theme in natural language. |
| `summaryTurningMove` | Actual numbered SAN of pivotal move. |
| `summaryTurningReason` | Concrete cause of pivotal move, no evaluation jargon. |
| `summaryWinner` | White or Black, from confirmed result. |
| `supportSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `tacticBeneficiaryColor` | Colour that benefits from tactic. |
| `tacticBranch` | played / preferred / opponentReply / actualHistory; internal only. |
| `tacticEvidenceId` | Stable identifier linking proof object and template; internal only. |
| `tacticFollowup` | Legal SAN follow-up in same bound branch. |
| `tacticLine` | Legal sample SAN line, explicitly hypothetical unless history. |
| `tacticPayoff` | Named resulting capture, mate, promotion or preserved outcome. |
| `tacticPlyOffset` | Ply offset from root in named branch, integer. |
| `tacticRefutationReason` | Concrete consequence of refutation. |
| `tacticRefutingMove` | Legal move refuting the tempting option. |
| `tacticRootFen` | Root FEN for replay; internal only. |
| `tacticTargetColor` | Colour of target of tactic. |
| `target` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `targetA` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `targetASquare` | Square of first target. |
| `targetB` | Article-bearing noun phrase identifying the named role, including colour/square when useful. |
| `targetBSquare` | Square of second target. |
| `targetSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `tbDetail` | Complete clause with applicable verified tablebase detail. |
| `tbResult` | Tablebase WDL result from stated side perspective. |
| `tbRule` | Exact relevant tablebase/draw rule. |
| `terminationReason` | Verified explicit reason, short noun phrase. |
| `threat` | Concrete threat, noun phrase or SAN with actor. |
| `threatMove` | Legal concrete threatening move in appropriate continuation, not asserted played. |
| `threatOutcome` | Concrete consequence of threat if not prevented. |
| `timedOutColor` | Explicitly confirmed flagging colour. |
| `tradeLine` | Legal capture/recapture sequence, actual or explicitly hypothetical. |
| `tradeMaterialAfter` | Material remaining after the verified exchange. |
| `trapEscapeSquares` | Relevant candidate escape squares with verified failure; display natural list. |
| `trapReason` | Concrete reason no adequate escape remains. |
| `turningMove` | Verified history turning point, numbered SAN. |
| `turningReason` | Complete factual clause about history swing. |
| `victim` | Lowercase singular piece name, no article; role and colour bound to the scenario. |
| `victimSquare` | Exact algebraic square for the named role; bind branch, colour and board state. |
| `wing` | Grammatical wing name, e.g. queenside. |
| `winnerColor` | Verified actual winner. |
| `zugzwangReason` | Complete factual clause without trailing punctuation, specific to the named role and verified branch; include concrete SAN/squares as appropriate. |

## 3. New tactical evidence schema

```json
{
  "schema": {
    "id": "stable evidence id",
    "motif": "enum of tactic types",
    "relation": "created|allowed|missed|prevented|exploited|actual",
    "branch": "played|preferred|opponentReply|actualHistory",
    "rootFen": "FEN before root ply",
    "plyOffset": "integer, 0 root",
    "actorColor": "White|Black",
    "targetColor": "White|Black",
    "beneficiaryColor": "White|Black",
    "attacker": {
      "piece": "piece type",
      "square": "square"
    },
    "targets": [
      {
        "piece": "piece type",
        "square": "square",
        "color": "colour",
        "role": "front|rear|primary|secondary"
      }
    ],
    "defenders": [
      {
        "piece": "piece type",
        "square": "square",
        "duty": "target square",
        "legalRecapture": "true|false|unknown"
      }
    ],
    "beforeAfter": {
      "beforeFen": "FEN",
      "afterFen": "FEN",
      "openedRays": "ray arrays",
      "lostDefences": "target arrays",
      "newAttacks": "target arrays",
      "escapeSquares": "square arrays"
    },
    "continuation": {
      "moves": "legal UCI moves + SAN",
      "isActual": "boolean",
      "proofKind": "geometry|exhaustive|tablebase|comparableSearch|samplePV",
      "allDefencesProved": "boolean",
      "outcome": "concrete board/material/mate/draw effect",
      "alternative": "legal SAN and refutation if verified"
    },
    "confidence": "verified|candidate|unknown",
    "salience": "0..1",
    "episodeId": "deduplication key for repeated same tactic"
  },
  "projection": "Generate display fields from this object only after validating branch and colour. Never pass raw FEN or evidenceId into prose. Use exact squares before/after and correct article grammar. Example: actual Nf7+ forks king h8 and rook d8 only if a legal resulting board verifies both attacks. A sample PV proves one line, not all alternatives. Geometric fork != profitable fork; verify actual meaningful consequence before strong praise. For missed/allowed use conditional wording, not actual capture. For absolute pin verify legal movement/recapture restriction (sliding along ray may still be legal). For only move, mate and drawing proof require exhaustive/legal/tablebase or reliable scoped mate search as appropriate. Do not claim unique good from top-two MultiPV alone."
}
```

## 4. New guard registry

### `absolutePinCreated`

- Absolute pin with named ray. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `actualCastle`

- The move is legal castling. A claim of greater safety needs board evidence.

### `actualDeadPosition`

- Actual dead position under configured rules: no possible legal sequence can lead to mate for either side. Do not confuse insufficient material to force mate with dead position.

### `actualDoubleCheck`

- Verify two distinct checkers after a legal move; all legal evasions must be king moves (or there are none if checkmate).

### `actualEnPassant`

- Confirm the move flag and use the captured pawn's original square.

### `actualFiftyMoveTermination`

- Confirmed terminal draw by the fifty-move rule under configured platform or claim rules. Nonterminal claim availability routes to the distinct claim pool.

### `actualFivefoldTermination`

- Five identical legal positions trigger an automatic draw.

### `actualFoolsMate`

- Verify the first two White pawn moves open the queen’s mating diagonal and Black delivers actual mate.

### `actualScholarsMate`

- Verify early queen/bishop coordination against f7 or f2 and actual mate.

### `actualSeventyFiveTermination`

- 150 plies without pawn move or capture and precedence of checkmate checked.

### `actualStalemate`

- The other side is out of legal moves and is outside check.

### `actualThreefoldTermination`

- Confirmed terminal draw by threefold repetition under configured platform or claim rules. Nonterminal claim availability routes to the distinct claim pool.

### `actualUnderpromotion`

- Verify why a queen fails or why another piece improves the line.
- Actual legal promotion to rook, bishop or knight, regardless of whether good or bad. Use combined critical scenario first.

### `backRankProved`

- Back rank threat with blocked exits. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `badUnderpromotion`

- Actual underpromotion; distinct queen or other legal promotion preserves significantly better outcome; verified reason.

### `castleActualMate`

- Actual legal castling move ends in checkmate.

### `cleanMateConversion`

- Actual checkmate; reliable root mate N>=4, every attacker move preserves shortest schedule, no missed/lengthened mate, actual mate within N attacker turns (defender may shorten); completed segment.

### `clearanceProved`

- Clearance prepares concrete follow-up. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `decoyProved`

- Decoy onto tactical square. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `deflectionProved`

- Deflection of defender from specific duty. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `discoveredAttackCreated`

- Discovered attack with revealed attacker. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `epActualMate`

- Actual legal en passant gives checkmate.

### `epDiscoveredAttack`

- Actual en passant, removal opens specific relevant ray, verified newly uncovered attack.

### `fiftyMoveClaimAvailable`

- Nonterminal valid 50-move claim; 100 halfmoves without pawn move/capture; no claim yet.

### `forcedStalemateResource`

- Defensive move makes stalemate immediate or provably forced against all replies; distinguish tactical threat.

### `forkAllowed`

- Move allows a profitable fork. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `forkCreated`

- Fork with identified targets. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `forkMissed`

- Preferred branch contains missed profitable fork. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `interferenceProved`

- Interference blocks relevant line. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `knightPromotionFork`

- Actual promotion to knight; named targets attacked by new knight, meaningful tactic proved.

### `lastQueensDeadPosition`

- Actual capture removes last non-king pieces or otherwise creates proven dead position; immediately drawn; do not use if enemy queen remains.

### `mateConversionWithDetour`

- Actual checkmate; earlier verified forced mate was lengthened or lost then regained in same conversion segment.

### `mateThreatCreated`

- Concrete mate threat created, not yet delivered. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `missedDrawClaimThenLost`

- Claim available at selected decision, not taken; subsequent decision loses draw according to rules/evidence; no assertion of intent.

### `overloadProved`

- Defender with incompatible obligations. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `pawnBreakthroughProved`

- Verified pawn breakthrough. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `pinExploited`

- Pinned defender cannot recapture. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `poisonedCaptureProved`

- Tempting capture tactically refuted. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `promotionActualStalemate`

- Actual promotion gives stalemate, no check; if prior win use more specific draw-stalemate-win combined rare event.

### `promotionRaceProved`

- Pawn race with concrete promotion timing. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `quietOnlySaveProved`

- Only legal good defence is quiet. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `recaptureFailsProved`

- Tempting recapture fails tactically. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `recordedAbandonment`

- Authoritative platform marks game abandoned; distinguish from timeout, disconnect, unfinished or resignation.

### `recordedAdjudication`

- Authoritative adjudicated result, no fabricated mating or resignation event.

### `recordedDrawAcceptance`

- Explicit acceptance of valid offer, confirmed game result 1/2-1/2.

### `recordedDrawDecline`

- Explicit decline event, or legally expired offer recorded by source; this pool requires explicit decline, not assumed intent.

### `recordedDrawOffer`

- Explicit nonterminal draw offer by eventActor; pending, not accepted.

### `recordedResignation`

- Explicit resignation by eventActor, decisive result; independent of last mover.

### `recordedTimeDraw`

- Recorded clock expiry and draw under configured mating-possibility rules.

### `recordedTimeForfeit`

- Authoritative time-forfeit event and decisive result; do not infer from last move.

### `recordedValidDrawClaim`

- Explicit valid claim under configured rules, actual draw confirmed; claim is not automatic.

### `relativePinCreated`

- Relative pin with named rear target. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `removalDefenderProved`

- Removal of key defender creates gain. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `routineNoncritical`

- Routine move, no high-salience tactic, significant adverse grade, terminal/rare event or unique Great; compatible scenario criteria still required.

### `scheduledCoachAbsenceEvent`

- Exact scheduled departure/return/terminal interruption for uninterested only; never ordinary candidate.

### `skewerCreated`

- Skewer with valuable rear target. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `specificThreatNeutralised`

- Specific threat neutralised. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `threefoldClaimAvailable`

- Nonterminal position has legal threefold claim; no claim or acceptance yet.

### `trapProved`

- Piece trapped with no adequate escape. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `ubiPreviousBlunderOpportunityMissed`

- The immediately previous recorded ply was made by the opposing side and has a final reliable Blunder (or Catastrophe if its own retrospective definition is satisfied) grade. A legal preferred response demonstrably exploits the consequence of that exact blunder, and the current played response fails to retain a significant part of the opportunity; current grade Miss, Mistake or Blunder. Compare actual-history, preferred and played branches with matching horizons; do not trigger for merely suboptimal but still successful exploitation. Use only in completed review. This scenario is exclusive to UBI; other personalities retain their original routing.

### `underpromotionActualMate`

- Actual nonqueen promotion ends by checkmate.

### `underpromotionAvoidsStalemate`

- Actual rook/bishop/knight promotion; queen promotion immediately stalemates; chosen promotion preserves verified winning outcome.

### `unknownDrawTermination`

- PGN result 1/2-1/2; no trustworthy termination mechanism or terminal board proof.

### `winToForcedDrawNonterminal`

- Reliable winning root outcome, played branch provably drawable with optimal play, not terminal.

### `winningMoveEndsDraw`

- Reliable winning pre-move outcome; actual selected move immediately ends in a draw; mover is former winning side.

### `winningSideStalemates`

- Actual stalemate immediately after a move from verified winning root.

### `xrayProved`

- X-ray with demonstrated consequence. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

### `zwischenzugProved`

- In-between move before recapture. Evidence object must bind branch, actor, targets, before/after geometry, legal continuation and concrete consequence; no unsupported intent or net gain.

## 5. Summary feature definitions

All flags must be fully supported; unknown evidence does not pass a positive guard.

| Feature | Definition |
| --- | --- |
| `abandonment` | explicit authoritative abandonment event |
| `acceptedDrawOffer` | explicit valid offer and accepted event with draw result |
| `adjudication` | explicit adjudication |
| `agreedDraw` | explicit agreed draw event; not PGN result alone |
| `anastasiaMate` | actual final Anastasia’s mate geometry |
| `arabianMate` | actual final Arabian mate geometry |
| `backRankMate` | actual final mate with verified back-rank geometry |
| `badTrade` | verified consequential unfavourable exchange with concrete mechanism |
| `blackWin` | confirmed result 0-1 |
| `bodensMate` | actual final Boden’s mate geometry |
| `castleMate` | actual final castle and checkmate |
| `checkmate` | actual final board checkmate |
| `cleanMate5` | completed clean mate segment starting with proven mate in exactly 5 |
| `cleanMateLong` | completed clean mate segment starting with proven mate in 6 or more |
| `cleanMatePrefix5` | clean prefix from mate in 5 to confirmed resignation; no final mate |
| `cleanMateShort` | completed clean mate segment starting with proven mate in 2–4 |
| `deadPosition` | actual dead position under configured rules |
| `decisive` | confirmed result 1-0 or 0-1 |
| `defenderTheme` | >=2 independent meaningful removal/deflection of key defender events |
| `discoveredMate` | actual final discovered check is mate |
| `discoveryTheme` | one meaningful discovered attack/check with revealed attacker and target |
| `draw` | confirmed result 1/2-1/2 |
| `drawRescue` | confirmed draw plus a side recovers from losing to drawable band with concrete resource or sustained equality |
| `earlySwing` | major causal outcome transition in verified opening phase |
| `enPassant` | at least one actual legal en passant move |
| `epDiscovery` | actual en passant uncovers relevant tactical line |
| `epMate` | actual final en passant move and checkmate |
| `fiftyMove` | confirmed 50-move rule draw, not claim availability |
| `fivefold` | confirmed automatic fivefold termination |
| `flaggedWhileEqual` | flagged actor had reliable equal final position |
| `flaggedWhileWinning` | flagged actor had reliable winning final position |
| `foolsMate` | actual standard-start Fool’s mate on Black move 2, exact geometry |
| `forkTheme` |  >=2 independent profitable fork events, actual or missed branches explicitly distinguished |
| `kingSafetyTheme` | >=2 independent consequential king-safety/mating-threat events |
| `knightPromotionFork` | actual knight underpromotion creates meaningful verified fork |
| `ladderMate` | actual final mate with verified ladder pattern and history |
| `lastQueensDraw` | actual last queen exchange creates dead position |
| `lastQueensWinDraw` | last queen exchange creates actual dead position and pre-move mover winning |
| `lateSwing` | major causal outcome transition in final quarter of a game of >=16 plies |
| `longBook` | standard-start contiguous opening-book prefix >=12 plies |
| `longGame` | >=120 actual plies |
| `loosePieceTheme` | >=2 independent meaningful loose-piece events |
| `mateDetour` | completed mate after missed or lengthened mate in the final continuous conversion episode |
| `minorEnding` | verified minor-piece ending material class persists >=4 actual plies |
| `missedGift` | at least one causally verified missed gift episode |
| `mostlyEqual` | >=70% reliable comparable positions equal, >=12 reliable positions and >=80% coverage |
| `multipleBrilliants` | >=2 distinct Brilliant moves with reliable concrete mechanism |
| `multipleLeadSwaps` | at least two transitions between opposite winning bands across reliable positions; ignore oscillation near thresholds |
| `multipleMissedGifts` | at least two causally verified missed gift episodes, distinct plies |
| `multipleMissedMates` | >=2 distinct missed forced mate opportunities; deduplicate one episode |
| `multiplePromotions` | at least two actual promotion events |
| `multipleUniqueGreats` | >=2 distinct Great moves with unique outcome-preserving legal proof |
| `mutualMajorErrors` | at least one reliable major error per colour; distinct plies |
| `oneSided` | same colour winning on >=75% reliable comparable positions, >=12 reliable positions and >=80% coverage |
| `openingTactic` | meaningful tactical event with phase opening, actual or missed branch clearly labelled |
| `passerTheme` | >=2 independent meaningful passed-pawn endgame events |
| `pawnEnding` | verified king-and-pawn ending material class persists >=4 actual plies |
| `perpetualTheme` | verified perpetual resource, not mere repeated checks |
| `pinTheme` | >=2 independent meaningful pin events |
| `promotionStalemate` | actual final promotion creates stalemate |
| `queenEnding` | verified queen ending material class persists >=4 actual plies |
| `queenLoss` | actual uncompensated queen loss, not a queen exchange |
| `rejectedOffer` | explicit declined offer before termination |
| `resignation` | explicit recorded resignation and decisive result |
| `resignedFacingMate` | resigning actor faced reliable forced mate |
| `resignedWhileEqual` | resigning actor had reliable equal final position |
| `resignedWhileLosing` | resigning actor had reliable losing final position |
| `resignedWhileWinning` | resigning actor had reliable winning final position |
| `rookEnding` | verified rook-and-pawn ending material class persists >=4 actual plies |
| `scholarsMate` | actual Scholar’s mate with queen and bishop geometry and early standard-start sequence |
| `seventyFiveMove` | confirmed automatic 75-move draw; checkmate takes precedence |
| `shortMate` | standard start, <=16 plies, actual checkmate, no named mate required |
| `skewerTheme` | one consequential skewer with rear target and verified payoff |
| `smotheredMate` | actual final mate with verified smothered geometry |
| `soundSacrifice` | at least one verified sound sacrifice with compensation or forced outcome |
| `stalemate` | actual final stalemate |
| `stalemateSave` | actual draw by stalemate following proven defensive resource from losing position |
| `steadyConversion` | decisive result; winner remains in winning band from sustained winning entry to finish with no major reversal, adequate coverage |
| `threefold` | confirmed draw by threefold rule, not claim availability |
| `timeDraw` | recorded time expiry results in draw under applicable rules |
| `timeout` | recorded decisive time-forfeit event |
| `turningPoint` | one most salient actual transition with known numbered SAN and concrete reason, not just score |
| `underpromotion` | at least one actual nonqueen promotion |
| `underpromotionAvoidsStalemate` | actual underpromotion avoids immediate queen-promotion stalemate and preserves win |
| `underpromotionMate` | actual final nonqueen promotion and checkmate |
| `unfinished` | no confirmed result, incomplete or ongoing record; not a completed draw |
| `uniqueDefence` | actual sole outcome-preserving legal defensive choice; exhaustive or exact proof |
| `unknownDecisive` | decisive result without proven board termination or explicit termination type |
| `unknownDraw` | confirmed draw with neither a proven board termination nor explicit termination type |
| `whiteWin` | confirmed result 1-0 |
| `winWasted` | at least one verified winning-to-equal/losing transition caused by recorded move; not merely fluctuations |
| `winnerComeback` | eventual winner goes from reliable losing band to winning band after it, both sustained or proven exact; confirmed decisive result |
| `winningStalemate` | actual terminal stalemate directly from reliable winning mover root |
| `zeroMoves` | record has zero legal plies |

## 6. Full Summary tab preset library

Each preset has one message per personality. The four versions are variants of a single factual context, not independent facts. Priority is a configurable salience score.

### `fools-mate`

Priority: 100 · Requires: foolsMate

- **uninterested:** Fool’s mate. That was quick.
- **enthusiastic:** An exceptionally short game! Black delivers Fool’s mate after the opening pawns expose the king’s diagonal.
- **analytical:** Black wins by Fool’s mate on its second move from the standard start.
- **uninterested-but-interested:** Well, that was almost entirely opening ceremony. Fool’s mate in two Black moves, and we are already finished.

### `scholars-mate`

Priority: 98 · Requires: scholarsMate

- **uninterested:** Scholar’s mate. Already over.
- **enthusiastic:** The queen and bishop combine for Scholar’s mate. Early king safety decides the game.
- **analytical:** The game ends in Scholar’s mate through queen-bishop coordination against the vulnerable f-pawn square.
- **uninterested-but-interested:** The queen and bishop got together, arranged a very short game, and delivered exactly that. Scholar’s mate!

### `ep-mate`

Priority: 105 · Requires: epMate

- **uninterested:** En passant mate. Fancy.
- **enthusiastic:** An extraordinary finish: en passant delivers checkmate. The special capture rule decides the game.
- **analytical:** The final legal move is an en passant capture that produces checkmate.
- **uninterested-but-interested:** En passant checkmate! I am very glad I attended this particular game. The unusual pawn rule has stolen the entire finale.

### `underpromotion-mate`

Priority: 105 · Requires: underpromotionMate

- **uninterested:** Underpromotion mate.
- **enthusiastic:** A rare finish: a pawn promotes to a {summaryPromotionPiece} and delivers checkmate.
- **analytical:** The final move promotes to a {summaryPromotionPiece}, producing actual checkmate.
- **uninterested-but-interested:** A pawn became something other than a queen and immediately ended the game. That is a wonderful career story.

### `castle-mate`

Priority: 105 · Requires: castleMate

- **uninterested:** Castling mate. Done.
- **enthusiastic:** Checkmate by castling! A wonderfully unusual way to finish.
- **analytical:** The final legal castling move produces checkmate.
- **uninterested-but-interested:** Two pieces moved in one turn and the entire event concluded. Extraordinary efficiency.

### `clean-mate-5`

Priority: 94 · Requires: cleanMate5

- **uninterested:** Mate in five. Clean.
- **enthusiastic:** A lovely finish. The forced mate in five was converted without a missed or lengthened mating move.
- **analytical:** A verified mate-in-five starting position was converted without losing or lengthening the shortest mating route.
- **uninterested-but-interested:** Mate in five, with no unnecessary detours. I had prepared complaints and now have nowhere to put them.

### `clean-mate-long`

Priority: 93 · Requires: cleanMateLong

- **uninterested:** Clean mating sequence.
- **enthusiastic:** The forced mate in {summaryMateDistance} was handled accurately all the way to checkmate.
- **analytical:** The verified mate-in-{summaryMateDistance} segment finishes without an attacker move losing or extending the shortest route.
- **uninterested-but-interested:** A long mating sequence, actually completed accurately. I am impressed and slightly worried about having to explain it.

### `clean-mate-short`

Priority: 88 · Requires: cleanMateShort

- **uninterested:** Clean finish.
- **enthusiastic:** The final forced mating sequence was converted accurately. Nice work on the finish.
- **analytical:** The verified short forced mate was converted without a missed or lengthened mating move.
- **uninterested-but-interested:** A short mating sequence completed without additional drama. A very satisfying conclusion.

### `mate-detour`

Priority: 88 · Requires: mateDetour

- **uninterested:** Mate. Eventually.
- **enthusiastic:** The mating route had a few detours, but the attack was eventually converted.
- **analytical:** The winning side lengthened or lost an earlier forced mate before recovering and delivering checkmate.
- **uninterested-but-interested:** We arrived at checkmate eventually. The route was unnecessarily scenic, but I am happy to announce our arrival.

### `winning-stalemate`

Priority: 103 · Requires: winningStalemate

- **uninterested:** Had a win. Stalemate.
- **enthusiastic:** Oh, what a finish to miss. A winning position ends in stalemate because the king has no legal move but is not in check.
- **analytical:** The final move relinquishes a winning outcome by creating a terminal stalemate position.
- **uninterested-but-interested:** A whole point was available and the final move has produced half. The king cannot move, is not in check, and I have several complaints.

### `promotion-stalemate`

Priority: 104 · Requires: promotionStalemate

- **uninterested:** Promotion. Stalemate.
- **enthusiastic:** The final promotion produces stalemate rather than checkmate. Check the opponent’s legal moves before promoting.
- **analytical:** Promotion creates a terminal position with no legal move and no check, resulting in stalemate.
- **uninterested-but-interested:** The pawn completed its entire career and the game immediately ended in a draw. Not quite the promotion ceremony I anticipated.

### `last-queens-win-draw`

Priority: 104 · Requires: lastQueensWinDraw

- **uninterested:** Queens gone. Win gone.
- **enthusiastic:** A winning position is exchanged into bare kings or another dead position. Half a point instead of the full point.
- **analytical:** The final queen exchange creates a dead position from a previously winning outcome.
- **uninterested-but-interested:** We had a winning position, exchanged away the remaining mating material and are now going home with half a point. Remarkable.

### `last-queens-draw`

Priority: 97 · Requires: lastQueensDraw

- **uninterested:** Queens off. Draw.
- **enthusiastic:** The last queens disappear and neither side has a legal route to mate. The game is drawn.
- **analytical:** The final queen exchange creates a dead position under the applicable rules.
- **uninterested-but-interested:** The queens have departed and the kings have been left without enough business to continue. Half a point each.

### `stalemate-save`

Priority: 102 · Requires: stalemateSave

- **uninterested:** Stalemate. Saved.
- **enthusiastic:** A terrific defensive resource: stalemate saves a position that looked lost.
- **analytical:** The defender obtains a draw through a verified stalemate resource from a losing position.
- **uninterested-but-interested:** A lost-looking position has discovered an extremely convenient loophole. Stalemate, and half a point has been rescued.

### `stalemate`

Priority: 91 · Requires: stalemate

- **uninterested:** Stalemate. Draw.
- **enthusiastic:** The game ends in stalemate: the side to move has no legal move and is not in check.
- **analytical:** The final position satisfies the stalemate condition; the result is a draw.
- **uninterested-but-interested:** The side to move cannot move and is not in check, and the rules have officially ended the meeting.

### `threefold`

Priority: 95 · Requires: threefold

- **uninterested:** Threefold draw.
- **enthusiastic:** The players return to the same legal position and the recorded threefold draw ends the game.
- **analytical:** The recorded game terminates by threefold repetition under the applicable rules.
- **uninterested-but-interested:** The same position made three appearances and the game finally decided that was sufficient.

### `fivefold`

Priority: 99 · Requires: fivefold

- **uninterested:** Fivefold. Draw.
- **enthusiastic:** Fivefold repetition brings the game to an automatic draw.
- **analytical:** Five occurrences of the same legal position trigger the recorded automatic draw.
- **uninterested-but-interested:** Five visits to the same position. The rulebook has called time on the sightseeing tour.

### `fifty`

Priority: 98 · Requires: fiftyMove

- **uninterested:** Fifty-move draw.
- **enthusiastic:** Fifty moves each without a capture or pawn move lead to the recorded fifty-move draw.
- **analytical:** The game ends by the fifty-move rule after the required qualifying halfmoves.
- **uninterested-but-interested:** Fifty moves each without a capture or pawn move. That is an extraordinary commitment to avoiding certain activities.

### `seventyfive`

Priority: 100 · Requires: seventyFiveMove

- **uninterested:** Seventy-five. Draw.
- **enthusiastic:** The automatic seventy-five-move rule ends the game without a mating finish.
- **analytical:** The qualifying 150 halfmoves trigger the automatic seventy-five-move draw, with no overriding checkmate.
- **uninterested-but-interested:** Seventy-five moves each without the relevant progress. The rules have finally requested that everyone go home.

### `dead`

Priority: 92 · Requires: deadPosition

- **uninterested:** No mating material. Draw.
- **enthusiastic:** The remaining material cannot lead to checkmate by any legal sequence. The game ends drawn.
- **analytical:** The final position is dead under the applicable mating-possibility rule.
- **uninterested-but-interested:** There is no possible checkmate left on the board. The remaining pieces have been relieved of their duties.

### `agreement`

Priority: 86 · Requires: agreedDraw

- **uninterested:** Draw agreed.
- **enthusiastic:** Both players agree to a draw. Half a point each.
- **analytical:** The recorded result is a draw by agreement, rather than a board-imposed terminal result.
- **uninterested-but-interested:** Negotiations have concluded successfully. Half a point each, and no more chess on the agenda.

### `accepted-after-offer`

Priority: 89 · Requires: acceptedDrawOffer

- **uninterested:** Offer accepted. Draw.
- **enthusiastic:** A recorded draw offer is accepted, bringing the game to a mutual conclusion.
- **analytical:** An explicit offer and acceptance establish the agreed draw.
- **uninterested-but-interested:** A draw offer was made, accepted, and the proceedings concluded in a remarkably civilised manner.

### `draw-offers-rejected`

Priority: 90 · Requires: rejectedOffer, decisive

- **uninterested:** Declined. Decisive game.
- **enthusiastic:** A draw offer was declined, and the game ultimately produced a decisive result.
- **analytical:** A recorded draw offer was declined before the subsequent decisive result.
- **uninterested-but-interested:** Someone suggested ending with half a point. The offer was rejected, and the game eventually picked a winner. Quite a negotiation.

### `unknown-draw`

Priority: 70 · Requires: unknownDraw

- **uninterested:** Draw. Reason unknown.
- **enthusiastic:** The game ends in a draw, but the record does not establish the method.
- **analytical:** The result is recorded as a draw; the termination mechanism is unspecified.
- **uninterested-but-interested:** Half a point each. Unfortunately the record has not supplied the details of the closing ceremony.

### `time-draw`

Priority: 96 · Requires: timeDraw

- **uninterested:** Time expired. Draw.
- **enthusiastic:** Time expired, but the applicable mating-possibility rule makes the result a draw.
- **analytical:** The recorded time expiry results in a draw under the configured rules.
- **uninterested-but-interested:** The clock ran out and nobody received the full point. The rulebook had the last word.

### `timeout`

Priority: 88 · Requires: timeout

- **uninterested:** Time. Game over.
- **enthusiastic:** The clock decides the result rather than a terminal board position.
- **analytical:** The decisive result is recorded as a time forfeit by {summaryEventActor}.
- **uninterested-but-interested:** The chess was not finished, but the clock had other plans. That is how the result was decided.

### `flag-winning`

Priority: 93 · Requires: timeout, flaggedWhileWinning

- **uninterested:** Winning position. Lost on time.
- **enthusiastic:** A winning position is lost on time. The clock, rather than the available chess moves, decides the result.
- **analytical:** The flagged side had a reliable winning position at the final decision; the recorded loss is by time forfeit.
- **uninterested-but-interested:** A winning position on the board and no time left on the clock. Two very different forms of arithmetic.

### `flag-equal`

Priority: 90 · Requires: timeout, flaggedWhileEqual

- **uninterested:** Level. Lost on time.
- **enthusiastic:** The position was balanced when time expired. The clock decides the game.
- **analytical:** A balanced final position ends in a recorded time forfeit.
- **uninterested-but-interested:** Nobody had a meaningful advantage on the board. The clock has resolved the disagreement.

### `resign-winning`

Priority: 97 · Requires: resignation, resignedWhileWinning

- **uninterested:** Resigned while winning.
- **enthusiastic:** An unusual ending: {summaryEventActor} resigns despite having a reliable winning position on the board.
- **analytical:** The recorded resigning side had a winning assessed position at termination; the result is a resignation loss.
- **uninterested-but-interested:** A winning position and a resignation. I will not be pretending to know what happened away from the board, but that is an extraordinary ending.

### `resign-equal`

Priority: 94 · Requires: resignation, resignedWhileEqual

- **uninterested:** Level. Resignation.
- **enthusiastic:** The game ends by resignation despite a balanced final position.
- **analytical:** The resigning side had a balanced assessed position at termination; the result is determined by resignation.
- **uninterested-but-interested:** A fairly even position and an unexpected resignation. The board did not tell us why.

### `resign-mate`

Priority: 93 · Requires: resignation, resignedFacingMate

- **uninterested:** Resigned. Mate pending.
- **enthusiastic:** The game ends by resignation with a forced mate available to the winner.
- **analytical:** The resigning side faces a verified forced mate at termination, but no actual checkmate is played.
- **uninterested-but-interested:** The mating finish was available, but the resignation arrived first. That concludes the game without the final move.

### `resign-losing`

Priority: 84 · Requires: resignation, resignedWhileLosing

- **uninterested:** Resigned.
- **enthusiastic:** The losing side resigns before the advantage is played out to checkmate.
- **analytical:** The game ends by resignation from a reliably losing position.
- **uninterested-but-interested:** The position was difficult and the resignation ended proceedings before a final mate. Fair enough.

### `resign-unknown`

Priority: 79 · Requires: resignation

- **uninterested:** Resigned. Done.
- **enthusiastic:** The game ends by resignation from {summaryEventActor}.
- **analytical:** The recorded terminal event is resignation by {summaryEventActor}; the final board need not be checkmate.
- **uninterested-but-interested:** We have a resignation. That is the end of this particular adventure.

### `abandoned`

Priority: 91 · Requires: abandonment

- **uninterested:** Game abandoned.
- **enthusiastic:** The source records an abandoned game, not a board-imposed ending.
- **analytical:** The recorded termination is abandonment; no resignation or mating event is inferred.
- **uninterested-but-interested:** The game has ended by recorded abandonment. Not the finale I had imagined, but there it is.

### `unfinished`

Priority: 101 · Requires: unfinished

- **uninterested:** Record stops here.
- **enthusiastic:** The available moves stop before a confirmed game result. Review the position, but do not treat it as a completed game.
- **analytical:** The record is incomplete or ongoing; no terminal result is established.
- **uninterested-but-interested:** We have reached the end of the available record, not necessarily the end of the chess. A cliffhanger.

### `adjudicated`

Priority: 90 · Requires: adjudication

- **uninterested:** Adjudicated.
- **enthusiastic:** The game result is set by recorded adjudication rather than the final board alone.
- **analytical:** The source records an adjudicated result; the board is not assumed terminal.
- **uninterested-but-interested:** The result was settled away from the board. A slightly unexpected closing procedure.

### `unknown-win`

Priority: 63 · Requires: unknownDecisive

- **uninterested:** {summaryWinner} wins.
- **enthusiastic:** {summaryWinner} wins according to the recorded result; the termination method is not established.
- **analytical:** The recorded winner is {summaryWinner}; the exact terminal mechanism is unspecified.
- **uninterested-but-interested:** We have a winner, {summaryWinner}, but the record has not supplied a full account of the final ceremony.

### `back-rank-mate`

Priority: 91 · Requires: backRankMate

- **uninterested:** Back-rank mate.
- **enthusiastic:** The final attack exploits the king’s lack of escape squares on the back rank.
- **analytical:** Checkmate is delivered by a verified back-rank mating pattern.
- **uninterested-but-interested:** The king’s back-rank arrangements have proved rather inconvenient. That is the finish.

### `smothered-mate`

Priority: 99 · Requires: smotheredMate

- **uninterested:** Smothered mate. Nice.
- **enthusiastic:** A beautiful smothered mate: the knight delivers the final check while the king’s own pieces block escape.
- **analytical:** A knight delivers checkmate with the king’s escape squares obstructed by its own material.
- **uninterested-but-interested:** A knight has ended the game and the king’s own pieces have helpfully contributed to the problem. Wonderful.

### `ladder-mate`

Priority: 91 · Requires: ladderMate

- **uninterested:** Ladder mate.
- **enthusiastic:** The long-range pieces work together to cut off the king and complete a ladder mate.
- **analytical:** The final mate follows a verified ladder-mating pattern with alternating rank or file restriction.
- **uninterested-but-interested:** The long-range pieces conducted a very orderly closing operation. Ladder mate, and the game is done.

### `arabian-mate`

Priority: 97 · Requires: arabianMate

- **uninterested:** Arabian mate.
- **enthusiastic:** The rook and knight coordinate for an Arabian mate. A lovely pattern to recognise.
- **analytical:** The game ends in a verified Arabian mate using rook-knight coordination at the corner king.
- **uninterested-but-interested:** The rook and knight have arranged a rather elegant ending. Arabian mate, no complaints.

### `bodens-mate`

Priority: 97 · Requires: bodensMate

- **uninterested:** Boden’s mate.
- **enthusiastic:** Crossing bishop diagonals complete Boden’s mate against the restricted king.
- **analytical:** The final board satisfies the verified geometry of Boden’s mate.
- **uninterested-but-interested:** Two bishops have cooperated extremely effectively. Boden’s mate, and I am delighted by the arrangement.

### `anastasia-mate`

Priority: 97 · Requires: anastasiaMate

- **uninterested:** Anastasia’s mate.
- **enthusiastic:** The knight restricts the king while the mating piece finishes along the edge. Anastasia’s mate.
- **analytical:** The final position satisfies the verified Anastasia’s mate geometry.
- **uninterested-but-interested:** The knight has handled the restrictions and another piece has delivered the closing remarks. Anastasia’s mate!

### `discovered-mate`

Priority: 97 · Requires: discoveredMate

- **uninterested:** Discovered mate.
- **enthusiastic:** The final move uncovers the checking line and delivers discovered checkmate.
- **analytical:** The last move reveals a previously blocked line that produces checkmate.
- **uninterested-but-interested:** One piece moved and the real ending appeared from behind it. An excellent final surprise.

### `knight-underpromotion-fork`

Priority: 92 · Requires: knightPromotionFork

- **uninterested:** Knight promotion. Fork.
- **enthusiastic:** A highlight of the game was the knight underpromotion fork. The promotion choice had a concrete tactical purpose.
- **analytical:** A verified knight underpromotion creates a profitable fork; the game features a meaningful nonqueen promotion.
- **uninterested-but-interested:** A pawn became a knight and immediately acquired two targets. An unusually productive first day at work.

### `underpromotion-save`

Priority: 93 · Requires: underpromotionAvoidsStalemate

- **uninterested:** Underpromotion saved it.
- **enthusiastic:** A key highlight is the underpromotion that avoids stalemate and preserves the winning position.
- **analytical:** A nonqueen promotion avoids the immediate stalemate produced by queen promotion and retains a winning outcome.
- **uninterested-but-interested:** Somebody declined a queen for an excellent reason. The alternative avoided a draw. I withdraw all concerns about the promotion menu.

### `ep-discovery`

Priority: 91 · Requires: epDiscovery

- **uninterested:** En passant discovery.
- **enthusiastic:** En passant opens a tactical line and becomes one of the game's memorable moments.
- **analytical:** A verified en passant capture uncovers a relevant attacking line.
- **uninterested-but-interested:** The unusual pawn capture opened an entirely new line of trouble. I enjoyed that particular surprise.

### `ep-ordinary`

Priority: 77 · Requires: enPassant

- **uninterested:** En passant happened.
- **enthusiastic:** The game features a legal en passant capture, a rare opportunity worth recognising.
- **analytical:** A recorded en passant capture removes a pawn from its original square rather than the destination.
- **uninterested-but-interested:** En passant actually happened! I am happy the special pawn rule got a day out.

### `underpromotion`

Priority: 79 · Requires: underpromotion

- **uninterested:** Not a queen.
- **enthusiastic:** The game includes a nonqueen promotion. A memorable departure from the usual queen choice.
- **analytical:** A recorded promotion produces a rook, bishop or knight rather than a queen.
- **uninterested-but-interested:** A pawn reached the last rank and made an unconventional career choice. I enjoyed the novelty.

### `multiple-promotions`

Priority: 85 · Requires: multiplePromotions

- **uninterested:** Several promotions.
- **enthusiastic:** The endgame features multiple promotions, with the pawn races changing the board substantially.
- **analytical:** At least two recorded pawn promotions occur in the game.
- **uninterested-but-interested:** Several pawns completed their careers. The promotion department has had a particularly busy game.

### `zero-moves`

Priority: 110 · Requires: zeroMoves

- **uninterested:** No moves.
- **enthusiastic:** There are no recorded moves to review.
- **analytical:** The record contains no legal chess plies; positional and tactical summary is unavailable.
- **uninterested-but-interested:** Well, we appear to have arrived before the chess did. There are no moves to discuss.

### `short-mate`

Priority: 81 · Requires: shortMate

- **uninterested:** Quick mate.
- **enthusiastic:** A short game ends in checkmate before the opening has fully developed.
- **analytical:** The standard-start game ends by checkmate within the configured short-game threshold.
- **uninterested-but-interested:** A very compact game of chess. The opening barely had time to introduce itself before the finale.

### `long-game`

Priority: 65 · Requires: longGame

- **uninterested:** Long game.
- **enthusiastic:** A long game with plenty of decisions to review. The final result is not explained by length alone.
- **analytical:** The recorded game exceeds the configured long-game threshold; no single cause is asserted from length.
- **uninterested-but-interested:** That was a substantial amount of chess. I have been here for an impressively large number of moves.

### `comeback-white-win`

Priority: 78 · Requires: winnerComeback, whiteWin

- **uninterested:** Big comeback. White wins.
- **enthusiastic:** A major turnaround: the eventual winner recovered from a losing position before taking the lead. White takes the full point.
- **analytical:** The eventual winner transitions from a reliably losing position to a winning position during the recorded game. The recorded result is 1–0.
- **uninterested-but-interested:** The eventual winner was in serious trouble and somehow turned the whole occasion around. Quite a plot twist. White gets the full point.

### `comeback-black-win`

Priority: 78 · Requires: winnerComeback, blackWin

- **uninterested:** Big comeback. Black wins.
- **enthusiastic:** A major turnaround: the eventual winner recovered from a losing position before taking the lead. Black takes the full point.
- **analytical:** The eventual winner transitions from a reliably losing position to a winning position during the recorded game. The recorded result is 0–1.
- **uninterested-but-interested:** The eventual winner was in serious trouble and somehow turned the whole occasion around. Quite a plot twist. Black gets the full point.

### `draw-rescue-draw`

Priority: 80 · Requires: drawRescue, draw

- **uninterested:** Draw rescued. Draw.
- **enthusiastic:** A losing position was recovered to a draw. The defensive resources were the story of the game. Half a point each.
- **analytical:** At least one side moves from a reliably losing position to a drawable one before the recorded draw. The recorded result is ½–½.
- **uninterested-but-interested:** A full point looked to be disappearing, and somebody managed to retrieve half. That is an impressive change of plans. Half a point apiece.

### `win-wasted-white-win`

Priority: 79 · Requires: winWasted, whiteWin

- **uninterested:** Winning chance gone. White wins.
- **enthusiastic:** A winning advantage was lost. The missed conversion is a key moment to revisit. White takes the full point.
- **analytical:** A reliably winning position deteriorates to equality or worse following a consequential move. The recorded result is 1–0.
- **uninterested-but-interested:** A winning advantage was available and then somehow ceased to be available. I had grown rather fond of it. White gets the full point.

### `win-wasted-black-win`

Priority: 79 · Requires: winWasted, blackWin

- **uninterested:** Winning chance gone. Black wins.
- **enthusiastic:** A winning advantage was lost. The missed conversion is a key moment to revisit. Black takes the full point.
- **analytical:** A reliably winning position deteriorates to equality or worse following a consequential move. The recorded result is 0–1.
- **uninterested-but-interested:** A winning advantage was available and then somehow ceased to be available. I had grown rather fond of it. Black gets the full point.

### `win-wasted-draw`

Priority: 79 · Requires: winWasted, draw

- **uninterested:** Winning chance gone. Draw.
- **enthusiastic:** A winning advantage was lost. The missed conversion is a key moment to revisit. Half a point each.
- **analytical:** A reliably winning position deteriorates to equality or worse following a consequential move. The recorded result is ½–½.
- **uninterested-but-interested:** A winning advantage was available and then somehow ceased to be available. I had grown rather fond of it. Half a point apiece.

### `lead-swaps-white-win`

Priority: 77 · Requires: multipleLeadSwaps, whiteWin

- **uninterested:** Several lead changes. White wins.
- **enthusiastic:** The advantage changed hands repeatedly. Review the forcing moves at each swing rather than only the last mistake. White takes the full point.
- **analytical:** The game contains multiple confirmed reversals between opposing winning bands. The recorded result is 1–0.
- **uninterested-but-interested:** The board kept changing its preferred winner. I found this entertaining and somewhat exhausting. White gets the full point.

### `lead-swaps-black-win`

Priority: 77 · Requires: multipleLeadSwaps, blackWin

- **uninterested:** Several lead changes. Black wins.
- **enthusiastic:** The advantage changed hands repeatedly. Review the forcing moves at each swing rather than only the last mistake. Black takes the full point.
- **analytical:** The game contains multiple confirmed reversals between opposing winning bands. The recorded result is 0–1.
- **uninterested-but-interested:** The board kept changing its preferred winner. I found this entertaining and somewhat exhausting. Black gets the full point.

### `lead-swaps-draw`

Priority: 77 · Requires: multipleLeadSwaps, draw

- **uninterested:** Several lead changes. Draw.
- **enthusiastic:** The advantage changed hands repeatedly. Review the forcing moves at each swing rather than only the last mistake. Half a point each.
- **analytical:** The game contains multiple confirmed reversals between opposing winning bands. The recorded result is ½–½.
- **uninterested-but-interested:** The board kept changing its preferred winner. I found this entertaining and somewhat exhausting. Half a point apiece.

### `mutual-blunders-white-win`

Priority: 76 · Requires: mutualMajorErrors, whiteWin

- **uninterested:** Errors both ways. White wins.
- **enthusiastic:** Both players made significant errors. There are useful tactical lessons on both sides of the board. White takes the full point.
- **analytical:** Both sides make major classified errors at distinct recorded decisions with reliable comparison data. The recorded result is 1–0.
- **uninterested-but-interested:** Both players have contributed significant mistakes. The generosity has been remarkably mutual. White gets the full point.

### `mutual-blunders-black-win`

Priority: 76 · Requires: mutualMajorErrors, blackWin

- **uninterested:** Errors both ways. Black wins.
- **enthusiastic:** Both players made significant errors. There are useful tactical lessons on both sides of the board. Black takes the full point.
- **analytical:** Both sides make major classified errors at distinct recorded decisions with reliable comparison data. The recorded result is 0–1.
- **uninterested-but-interested:** Both players have contributed significant mistakes. The generosity has been remarkably mutual. Black gets the full point.

### `mutual-blunders-draw`

Priority: 76 · Requires: mutualMajorErrors, draw

- **uninterested:** Errors both ways. Draw.
- **enthusiastic:** Both players made significant errors. There are useful tactical lessons on both sides of the board. Half a point each.
- **analytical:** Both sides make major classified errors at distinct recorded decisions with reliable comparison data. The recorded result is ½–½.
- **uninterested-but-interested:** Both players have contributed significant mistakes. The generosity has been remarkably mutual. Half a point apiece.

### `missed-gifts-white-win`

Priority: 81 · Requires: multipleMissedGifts, whiteWin

- **uninterested:** Gifts declined. White wins.
- **enthusiastic:** Several genuine opportunities after opposing errors went unused. Practise recognising the immediate tactical reply. White takes the full point.
- **analytical:** The review establishes multiple causally linked errors followed by missed exploitation, not merely consecutive adverse grades. The recorded result is 1–0.
- **uninterested-but-interested:** Opportunities were handed back and forth with extraordinary politeness. The actual chess would have benefited from less generosity. White gets the full point.

### `missed-gifts-black-win`

Priority: 81 · Requires: multipleMissedGifts, blackWin

- **uninterested:** Gifts declined. Black wins.
- **enthusiastic:** Several genuine opportunities after opposing errors went unused. Practise recognising the immediate tactical reply. Black takes the full point.
- **analytical:** The review establishes multiple causally linked errors followed by missed exploitation, not merely consecutive adverse grades. The recorded result is 0–1.
- **uninterested-but-interested:** Opportunities were handed back and forth with extraordinary politeness. The actual chess would have benefited from less generosity. Black gets the full point.

### `missed-gifts-draw`

Priority: 81 · Requires: multipleMissedGifts, draw

- **uninterested:** Gifts declined. Draw.
- **enthusiastic:** Several genuine opportunities after opposing errors went unused. Practise recognising the immediate tactical reply. Half a point each.
- **analytical:** The review establishes multiple causally linked errors followed by missed exploitation, not merely consecutive adverse grades. The recorded result is ½–½.
- **uninterested-but-interested:** Opportunities were handed back and forth with extraordinary politeness. The actual chess would have benefited from less generosity. Half a point apiece.

### `turning-point-white-win`

Priority: 74 · Requires: turningPoint, whiteWin

- **uninterested:** One key moment. White wins.
- **enthusiastic:** {summaryTurningMove} stands out as a turning point: {summaryTurningReason}. White takes the full point.
- **analytical:** The most salient reliable outcome transition occurs at {summaryTurningMove}: {summaryTurningReason}. The recorded result is 1–0.
- **uninterested-but-interested:** There was a point where this game changed substantially, and it was {summaryTurningMove}. I was not emotionally prepared. White gets the full point.

### `turning-point-black-win`

Priority: 74 · Requires: turningPoint, blackWin

- **uninterested:** One key moment. Black wins.
- **enthusiastic:** {summaryTurningMove} stands out as a turning point: {summaryTurningReason}. Black takes the full point.
- **analytical:** The most salient reliable outcome transition occurs at {summaryTurningMove}: {summaryTurningReason}. The recorded result is 0–1.
- **uninterested-but-interested:** There was a point where this game changed substantially, and it was {summaryTurningMove}. I was not emotionally prepared. Black gets the full point.

### `turning-point-draw`

Priority: 74 · Requires: turningPoint, draw

- **uninterested:** One key moment. Draw.
- **enthusiastic:** {summaryTurningMove} stands out as a turning point: {summaryTurningReason}. Half a point each.
- **analytical:** The most salient reliable outcome transition occurs at {summaryTurningMove}: {summaryTurningReason}. The recorded result is ½–½.
- **uninterested-but-interested:** There was a point where this game changed substantially, and it was {summaryTurningMove}. I was not emotionally prepared. Half a point apiece.

### `steady-conversion-white-win`

Priority: 75 · Requires: steadyConversion, whiteWin

- **uninterested:** Clean conversion. White wins.
- **enthusiastic:** The winning side established an advantage and converted it without a major reversal. A controlled finish. White takes the full point.
- **analytical:** The winner retains a reliable winning band through the conversion segment without a major adverse transition. The recorded result is 1–0.
- **uninterested-but-interested:** A lead established and then actually maintained. I appreciate the absence of a completely unnecessary plot twist. White gets the full point.

### `steady-conversion-black-win`

Priority: 75 · Requires: steadyConversion, blackWin

- **uninterested:** Clean conversion. Black wins.
- **enthusiastic:** The winning side established an advantage and converted it without a major reversal. A controlled finish. Black takes the full point.
- **analytical:** The winner retains a reliable winning band through the conversion segment without a major adverse transition. The recorded result is 0–1.
- **uninterested-but-interested:** A lead established and then actually maintained. I appreciate the absence of a completely unnecessary plot twist. Black gets the full point.

### `close-game-white-win`

Priority: 68 · Requires: mostlyEqual, whiteWin

- **uninterested:** Close game. White wins.
- **enthusiastic:** Much of the game remained balanced. Small decisions mattered more than any prolonged one-sided advantage. White takes the full point.
- **analytical:** The majority of reliable positions fall within the calibrated equality band. The recorded result is 1–0.
- **uninterested-but-interested:** A very even contest. The board seemed reluctant to take sides for quite some time. White gets the full point.

### `close-game-black-win`

Priority: 68 · Requires: mostlyEqual, blackWin

- **uninterested:** Close game. Black wins.
- **enthusiastic:** Much of the game remained balanced. Small decisions mattered more than any prolonged one-sided advantage. Black takes the full point.
- **analytical:** The majority of reliable positions fall within the calibrated equality band. The recorded result is 0–1.
- **uninterested-but-interested:** A very even contest. The board seemed reluctant to take sides for quite some time. Black gets the full point.

### `close-game-draw`

Priority: 68 · Requires: mostlyEqual, draw

- **uninterested:** Close game. Draw.
- **enthusiastic:** Much of the game remained balanced. Small decisions mattered more than any prolonged one-sided advantage. Half a point each.
- **analytical:** The majority of reliable positions fall within the calibrated equality band. The recorded result is ½–½.
- **uninterested-but-interested:** A very even contest. The board seemed reluctant to take sides for quite some time. Half a point apiece.

### `one-sided-white-win`

Priority: 71 · Requires: oneSided, whiteWin

- **uninterested:** One-sided game. White wins.
- **enthusiastic:** One side maintained a sustained advantage through most of the reviewed game. White takes the full point.
- **analytical:** A single side holds the winning band for a substantial majority of reliable positions. The recorded result is 1–0.
- **uninterested-but-interested:** One side spent a considerable amount of time in charge of proceedings. The board was not especially democratic today. White gets the full point.

### `one-sided-black-win`

Priority: 71 · Requires: oneSided, blackWin

- **uninterested:** One-sided game. Black wins.
- **enthusiastic:** One side maintained a sustained advantage through most of the reviewed game. Black takes the full point.
- **analytical:** A single side holds the winning band for a substantial majority of reliable positions. The recorded result is 0–1.
- **uninterested-but-interested:** One side spent a considerable amount of time in charge of proceedings. The board was not especially democratic today. Black gets the full point.

### `one-sided-draw`

Priority: 71 · Requires: oneSided, draw

- **uninterested:** One-sided game. Draw.
- **enthusiastic:** One side maintained a sustained advantage through most of the reviewed game. Half a point each.
- **analytical:** A single side holds the winning band for a substantial majority of reliable positions. The recorded result is ½–½.
- **uninterested-but-interested:** One side spent a considerable amount of time in charge of proceedings. The board was not especially democratic today. Half a point apiece.

### `late-swing-white-win`

Priority: 79 · Requires: lateSwing, whiteWin

- **uninterested:** Late swing. White wins.
- **enthusiastic:** A major outcome shift comes late in the game. The endgame is especially worth revisiting. White takes the full point.
- **analytical:** A confirmed high-salience outcome transition occurs in the final quarter of the recorded plies. The recorded result is 1–0.
- **uninterested-but-interested:** The game saved a major surprise for the closing stages. I was getting rather comfortable before that happened. White gets the full point.

### `late-swing-black-win`

Priority: 79 · Requires: lateSwing, blackWin

- **uninterested:** Late swing. Black wins.
- **enthusiastic:** A major outcome shift comes late in the game. The endgame is especially worth revisiting. Black takes the full point.
- **analytical:** A confirmed high-salience outcome transition occurs in the final quarter of the recorded plies. The recorded result is 0–1.
- **uninterested-but-interested:** The game saved a major surprise for the closing stages. I was getting rather comfortable before that happened. Black gets the full point.

### `late-swing-draw`

Priority: 79 · Requires: lateSwing, draw

- **uninterested:** Late swing. Draw.
- **enthusiastic:** A major outcome shift comes late in the game. The endgame is especially worth revisiting. Half a point each.
- **analytical:** A confirmed high-salience outcome transition occurs in the final quarter of the recorded plies. The recorded result is ½–½.
- **uninterested-but-interested:** The game saved a major surprise for the closing stages. I was getting rather comfortable before that happened. Half a point apiece.

### `early-swing-white-win`

Priority: 72 · Requires: earlySwing, whiteWin

- **uninterested:** Early swing. White wins.
- **enthusiastic:** The first major outcome shift arrives early. Opening decisions set the tone for the rest of the game. White takes the full point.
- **analytical:** A confirmed major outcome transition occurs within the opening segment. The recorded result is 1–0.
- **uninterested-but-interested:** The opening introduced a significant complication remarkably quickly. We barely had time to get settled. White gets the full point.

### `early-swing-black-win`

Priority: 72 · Requires: earlySwing, blackWin

- **uninterested:** Early swing. Black wins.
- **enthusiastic:** The first major outcome shift arrives early. Opening decisions set the tone for the rest of the game. Black takes the full point.
- **analytical:** A confirmed major outcome transition occurs within the opening segment. The recorded result is 0–1.
- **uninterested-but-interested:** The opening introduced a significant complication remarkably quickly. We barely had time to get settled. Black gets the full point.

### `early-swing-draw`

Priority: 72 · Requires: earlySwing, draw

- **uninterested:** Early swing. Draw.
- **enthusiastic:** The first major outcome shift arrives early. Opening decisions set the tone for the rest of the game. Half a point each.
- **analytical:** A confirmed major outcome transition occurs within the opening segment. The recorded result is ½–½.
- **uninterested-but-interested:** The opening introduced a significant complication remarkably quickly. We barely had time to get settled. Half a point apiece.

### `opening-theory-white-win`

Priority: 60 · Requires: longBook, whiteWin

- **uninterested:** Long book sequence. White wins.
- **enthusiastic:** The opening follows established theory for a substantial sequence before the players choose their own plans. White takes the full point.
- **analytical:** A substantial contiguous standard-start opening-book sequence is verified. The recorded result is 1–0.
- **uninterested-but-interested:** The book did a considerable amount of the initial thinking. Eventually the players had to take over the arrangements. White gets the full point.

### `opening-theory-black-win`

Priority: 60 · Requires: longBook, blackWin

- **uninterested:** Long book sequence. Black wins.
- **enthusiastic:** The opening follows established theory for a substantial sequence before the players choose their own plans. Black takes the full point.
- **analytical:** A substantial contiguous standard-start opening-book sequence is verified. The recorded result is 0–1.
- **uninterested-but-interested:** The book did a considerable amount of the initial thinking. Eventually the players had to take over the arrangements. Black gets the full point.

### `opening-theory-draw`

Priority: 60 · Requires: longBook, draw

- **uninterested:** Long book sequence. Draw.
- **enthusiastic:** The opening follows established theory for a substantial sequence before the players choose their own plans. Half a point each.
- **analytical:** A substantial contiguous standard-start opening-book sequence is verified. The recorded result is ½–½.
- **uninterested-but-interested:** The book did a considerable amount of the initial thinking. Eventually the players had to take over the arrangements. Half a point apiece.

### `opening-punished-white-win`

Priority: 75 · Requires: openingTactic, whiteWin

- **uninterested:** Opening tactic. White wins.
- **enthusiastic:** A concrete early tactic changes the game. Watch how developing moves and exposed targets interact. White takes the full point.
- **analytical:** A significant verified tactical event occurs in the opening phase. The recorded result is 1–0.
- **uninterested-but-interested:** Something quite important went wrong or right before the opening had properly settled. Very eventful. White gets the full point.

### `opening-punished-black-win`

Priority: 75 · Requires: openingTactic, blackWin

- **uninterested:** Opening tactic. Black wins.
- **enthusiastic:** A concrete early tactic changes the game. Watch how developing moves and exposed targets interact. Black takes the full point.
- **analytical:** A significant verified tactical event occurs in the opening phase. The recorded result is 0–1.
- **uninterested-but-interested:** Something quite important went wrong or right before the opening had properly settled. Very eventful. Black gets the full point.

### `opening-punished-draw`

Priority: 75 · Requires: openingTactic, draw

- **uninterested:** Opening tactic. Draw.
- **enthusiastic:** A concrete early tactic changes the game. Watch how developing moves and exposed targets interact. Half a point each.
- **analytical:** A significant verified tactical event occurs in the opening phase. The recorded result is ½–½.
- **uninterested-but-interested:** Something quite important went wrong or right before the opening had properly settled. Very eventful. Half a point apiece.

### `king-safety-white-win`

Priority: 73 · Requires: kingSafetyTheme, whiteWin

- **uninterested:** King safety mattered. White wins.
- **enthusiastic:** King safety is a recurring theme. Several decisions affect concrete mating threats or the king’s escape squares. White takes the full point.
- **analytical:** Multiple independent verified events concern king exposure, escape-square restriction or mating threats. The recorded result is 1–0.
- **uninterested-but-interested:** The kings have had a particularly eventful game. Their security arrangements deserve some attention. White gets the full point.

### `king-safety-black-win`

Priority: 73 · Requires: kingSafetyTheme, blackWin

- **uninterested:** King safety mattered. Black wins.
- **enthusiastic:** King safety is a recurring theme. Several decisions affect concrete mating threats or the king’s escape squares. Black takes the full point.
- **analytical:** Multiple independent verified events concern king exposure, escape-square restriction or mating threats. The recorded result is 0–1.
- **uninterested-but-interested:** The kings have had a particularly eventful game. Their security arrangements deserve some attention. Black gets the full point.

### `king-safety-draw`

Priority: 73 · Requires: kingSafetyTheme, draw

- **uninterested:** King safety mattered. Draw.
- **enthusiastic:** King safety is a recurring theme. Several decisions affect concrete mating threats or the king’s escape squares. Half a point each.
- **analytical:** Multiple independent verified events concern king exposure, escape-square restriction or mating threats. The recorded result is ½–½.
- **uninterested-but-interested:** The kings have had a particularly eventful game. Their security arrangements deserve some attention. Half a point apiece.

### `forks-white-win`

Priority: 74 · Requires: forkTheme, whiteWin

- **uninterested:** Forks everywhere. White wins.
- **enthusiastic:** Forks are a recurring tactical theme: look for a single piece attacking two valuable targets. White takes the full point.
- **analytical:** Multiple independent profitable forks are verified in the recorded or relevant missed branches. The recorded result is 1–0.
- **uninterested-but-interested:** One piece, two targets, repeated occasions. The forks have been getting an impressive amount of work. White gets the full point.

### `forks-black-win`

Priority: 74 · Requires: forkTheme, blackWin

- **uninterested:** Forks everywhere. Black wins.
- **enthusiastic:** Forks are a recurring tactical theme: look for a single piece attacking two valuable targets. Black takes the full point.
- **analytical:** Multiple independent profitable forks are verified in the recorded or relevant missed branches. The recorded result is 0–1.
- **uninterested-but-interested:** One piece, two targets, repeated occasions. The forks have been getting an impressive amount of work. Black gets the full point.

### `forks-draw`

Priority: 74 · Requires: forkTheme, draw

- **uninterested:** Forks everywhere. Draw.
- **enthusiastic:** Forks are a recurring tactical theme: look for a single piece attacking two valuable targets. Half a point each.
- **analytical:** Multiple independent profitable forks are verified in the recorded or relevant missed branches. The recorded result is ½–½.
- **uninterested-but-interested:** One piece, two targets, repeated occasions. The forks have been getting an impressive amount of work. Half a point apiece.

### `pins-white-win`

Priority: 72 · Requires: pinTheme, whiteWin

- **uninterested:** Pins mattered. White wins.
- **enthusiastic:** Pins and restricted defenders feature prominently. Check whether a piece can legally make its apparent recapture. White takes the full point.
- **analytical:** Multiple independent verified pins affect meaningful tactical or defensive decisions. The recorded result is 1–0.
- **uninterested-but-interested:** Several pieces have had very restricted travel arrangements. The pins have been doing a fair bit of the work. White gets the full point.

### `pins-black-win`

Priority: 72 · Requires: pinTheme, blackWin

- **uninterested:** Pins mattered. Black wins.
- **enthusiastic:** Pins and restricted defenders feature prominently. Check whether a piece can legally make its apparent recapture. Black takes the full point.
- **analytical:** Multiple independent verified pins affect meaningful tactical or defensive decisions. The recorded result is 0–1.
- **uninterested-but-interested:** Several pieces have had very restricted travel arrangements. The pins have been doing a fair bit of the work. Black gets the full point.

### `pins-draw`

Priority: 72 · Requires: pinTheme, draw

- **uninterested:** Pins mattered. Draw.
- **enthusiastic:** Pins and restricted defenders feature prominently. Check whether a piece can legally make its apparent recapture. Half a point each.
- **analytical:** Multiple independent verified pins affect meaningful tactical or defensive decisions. The recorded result is ½–½.
- **uninterested-but-interested:** Several pieces have had very restricted travel arrangements. The pins have been doing a fair bit of the work. Half a point apiece.

### `skewers-white-win`

Priority: 73 · Requires: skewerTheme, whiteWin

- **uninterested:** Skewers featured. White wins.
- **enthusiastic:** A verified skewer is a tactical highlight. Notice how the front target exposes the piece behind it. White takes the full point.
- **analytical:** At least one consequential skewer with a verified rear target and payoff is present. The recorded result is 1–0.
- **uninterested-but-interested:** The front piece had to respond and the piece behind it inherited the problem. An entertaining arrangement, unless it was yours. White gets the full point.

### `skewers-black-win`

Priority: 73 · Requires: skewerTheme, blackWin

- **uninterested:** Skewers featured. Black wins.
- **enthusiastic:** A verified skewer is a tactical highlight. Notice how the front target exposes the piece behind it. Black takes the full point.
- **analytical:** At least one consequential skewer with a verified rear target and payoff is present. The recorded result is 0–1.
- **uninterested-but-interested:** The front piece had to respond and the piece behind it inherited the problem. An entertaining arrangement, unless it was yours. Black gets the full point.

### `skewers-draw`

Priority: 73 · Requires: skewerTheme, draw

- **uninterested:** Skewers featured. Draw.
- **enthusiastic:** A verified skewer is a tactical highlight. Notice how the front target exposes the piece behind it. Half a point each.
- **analytical:** At least one consequential skewer with a verified rear target and payoff is present. The recorded result is ½–½.
- **uninterested-but-interested:** The front piece had to respond and the piece behind it inherited the problem. An entertaining arrangement, unless it was yours. Half a point apiece.

### `discoveries-white-win`

Priority: 73 · Requires: discoveryTheme, whiteWin

- **uninterested:** Discovered attacks. White wins.
- **enthusiastic:** Discovered attacks feature in the tactics. Look beyond the moving piece to the line it uncovers. White takes the full point.
- **analytical:** A consequential discovered attack or check is verified, with a named revealed attacker and target. The recorded result is 1–0.
- **uninterested-but-interested:** Pieces kept moving and revealing other problems behind them. The board has been rather good at surprises. White gets the full point.

### `discoveries-black-win`

Priority: 73 · Requires: discoveryTheme, blackWin

- **uninterested:** Discovered attacks. Black wins.
- **enthusiastic:** Discovered attacks feature in the tactics. Look beyond the moving piece to the line it uncovers. Black takes the full point.
- **analytical:** A consequential discovered attack or check is verified, with a named revealed attacker and target. The recorded result is 0–1.
- **uninterested-but-interested:** Pieces kept moving and revealing other problems behind them. The board has been rather good at surprises. Black gets the full point.

### `discoveries-draw`

Priority: 73 · Requires: discoveryTheme, draw

- **uninterested:** Discovered attacks. Draw.
- **enthusiastic:** Discovered attacks feature in the tactics. Look beyond the moving piece to the line it uncovers. Half a point each.
- **analytical:** A consequential discovered attack or check is verified, with a named revealed attacker and target. The recorded result is ½–½.
- **uninterested-but-interested:** Pieces kept moving and revealing other problems behind them. The board has been rather good at surprises. Half a point apiece.

### `defenders-white-win`

Priority: 74 · Requires: defenderTheme, whiteWin

- **uninterested:** Defenders removed. White wins.
- **enthusiastic:** Removal of defenders is a recurring lesson. Check what a piece is protecting before moving or exchanging it. White takes the full point.
- **analytical:** Multiple meaningful events involve removal or displacement of a necessary defender. The recorded result is 1–0.
- **uninterested-but-interested:** The security department has lost important employees at rather inconvenient moments throughout this game. White gets the full point.

### `defenders-black-win`

Priority: 74 · Requires: defenderTheme, blackWin

- **uninterested:** Defenders removed. Black wins.
- **enthusiastic:** Removal of defenders is a recurring lesson. Check what a piece is protecting before moving or exchanging it. Black takes the full point.
- **analytical:** Multiple meaningful events involve removal or displacement of a necessary defender. The recorded result is 0–1.
- **uninterested-but-interested:** The security department has lost important employees at rather inconvenient moments throughout this game. Black gets the full point.

### `defenders-draw`

Priority: 74 · Requires: defenderTheme, draw

- **uninterested:** Defenders removed. Draw.
- **enthusiastic:** Removal of defenders is a recurring lesson. Check what a piece is protecting before moving or exchanging it. Half a point each.
- **analytical:** Multiple meaningful events involve removal or displacement of a necessary defender. The recorded result is ½–½.
- **uninterested-but-interested:** The security department has lost important employees at rather inconvenient moments throughout this game. Half a point apiece.

### `loose-pieces-white-win`

Priority: 73 · Requires: loosePieceTheme, whiteWin

- **uninterested:** Loose pieces mattered. White wins.
- **enthusiastic:** Loose pieces drive several tactics. Before moving, check which of your pieces could become available to capture. White takes the full point.
- **analytical:** Multiple independent consequential material opportunities involve inadequately defended pieces. The recorded result is 1–0.
- **uninterested-but-interested:** Quite a few pieces were left without adequate supervision. The other side occasionally noticed. White gets the full point.

### `loose-pieces-black-win`

Priority: 73 · Requires: loosePieceTheme, blackWin

- **uninterested:** Loose pieces mattered. Black wins.
- **enthusiastic:** Loose pieces drive several tactics. Before moving, check which of your pieces could become available to capture. Black takes the full point.
- **analytical:** Multiple independent consequential material opportunities involve inadequately defended pieces. The recorded result is 0–1.
- **uninterested-but-interested:** Quite a few pieces were left without adequate supervision. The other side occasionally noticed. Black gets the full point.

### `loose-pieces-draw`

Priority: 73 · Requires: loosePieceTheme, draw

- **uninterested:** Loose pieces mattered. Draw.
- **enthusiastic:** Loose pieces drive several tactics. Before moving, check which of your pieces could become available to capture. Half a point each.
- **analytical:** Multiple independent consequential material opportunities involve inadequately defended pieces. The recorded result is ½–½.
- **uninterested-but-interested:** Quite a few pieces were left without adequate supervision. The other side occasionally noticed. Half a point apiece.

### `sacrifices-white-win`

Priority: 76 · Requires: soundSacrifice, whiteWin

- **uninterested:** Sound sacrifice. White wins.
- **enthusiastic:** A sound sacrifice is a tactical highlight. Study the compensation or forcing continuation rather than the first capture alone. White takes the full point.
- **analytical:** At least one material offer is supported by verified compensation or a forced outcome against credible acceptance. The recorded result is 1–0.
- **uninterested-but-interested:** A piece was offered for a genuinely good reason. I am happy to admire the idea without pretending I calculated it. White gets the full point.

### `sacrifices-black-win`

Priority: 76 · Requires: soundSacrifice, blackWin

- **uninterested:** Sound sacrifice. Black wins.
- **enthusiastic:** A sound sacrifice is a tactical highlight. Study the compensation or forcing continuation rather than the first capture alone. Black takes the full point.
- **analytical:** At least one material offer is supported by verified compensation or a forced outcome against credible acceptance. The recorded result is 0–1.
- **uninterested-but-interested:** A piece was offered for a genuinely good reason. I am happy to admire the idea without pretending I calculated it. Black gets the full point.

### `sacrifices-draw`

Priority: 76 · Requires: soundSacrifice, draw

- **uninterested:** Sound sacrifice. Draw.
- **enthusiastic:** A sound sacrifice is a tactical highlight. Study the compensation or forcing continuation rather than the first capture alone. Half a point each.
- **analytical:** At least one material offer is supported by verified compensation or a forced outcome against credible acceptance. The recorded result is ½–½.
- **uninterested-but-interested:** A piece was offered for a genuinely good reason. I am happy to admire the idea without pretending I calculated it. Half a point apiece.

### `queen-loss-white-win`

Priority: 75 · Requires: queenLoss, whiteWin

- **uninterested:** Queen lost. White wins.
- **enthusiastic:** A major queen loss is a key moment to revisit. Identify the attack or defender that made it possible. White takes the full point.
- **analytical:** An actual uncompensated queen loss is verified at a recorded ply. The recorded result is 1–0.
- **uninterested-but-interested:** A queen left the board on rather unfavourable terms. That was a significant development in the proceedings. White gets the full point.

### `queen-loss-black-win`

Priority: 75 · Requires: queenLoss, blackWin

- **uninterested:** Queen lost. Black wins.
- **enthusiastic:** A major queen loss is a key moment to revisit. Identify the attack or defender that made it possible. Black takes the full point.
- **analytical:** An actual uncompensated queen loss is verified at a recorded ply. The recorded result is 0–1.
- **uninterested-but-interested:** A queen left the board on rather unfavourable terms. That was a significant development in the proceedings. Black gets the full point.

### `queen-loss-draw`

Priority: 75 · Requires: queenLoss, draw

- **uninterested:** Queen lost. Draw.
- **enthusiastic:** A major queen loss is a key moment to revisit. Identify the attack or defender that made it possible. Half a point each.
- **analytical:** An actual uncompensated queen loss is verified at a recorded ply. The recorded result is ½–½.
- **uninterested-but-interested:** A queen left the board on rather unfavourable terms. That was a significant development in the proceedings. Half a point apiece.

### `missed-mates-white-win`

Priority: 78 · Requires: multipleMissedMates, whiteWin

- **uninterested:** Several mates missed. White wins.
- **enthusiastic:** Several forced mating chances are missed. Revisit the checks and quiet threats before choosing a continuation. White takes the full point.
- **analytical:** Distinct reliable mating opportunities are lost or missed on multiple decisions, without double-counting a single segment. The recorded result is 1–0.
- **uninterested-but-interested:** I was ready to conclude the game more than once. The mating chances were not taken, so the appointment continued. White gets the full point.

### `missed-mates-black-win`

Priority: 78 · Requires: multipleMissedMates, blackWin

- **uninterested:** Several mates missed. Black wins.
- **enthusiastic:** Several forced mating chances are missed. Revisit the checks and quiet threats before choosing a continuation. Black takes the full point.
- **analytical:** Distinct reliable mating opportunities are lost or missed on multiple decisions, without double-counting a single segment. The recorded result is 0–1.
- **uninterested-but-interested:** I was ready to conclude the game more than once. The mating chances were not taken, so the appointment continued. Black gets the full point.

### `missed-mates-draw`

Priority: 78 · Requires: multipleMissedMates, draw

- **uninterested:** Several mates missed. Draw.
- **enthusiastic:** Several forced mating chances are missed. Revisit the checks and quiet threats before choosing a continuation. Half a point each.
- **analytical:** Distinct reliable mating opportunities are lost or missed on multiple decisions, without double-counting a single segment. The recorded result is ½–½.
- **uninterested-but-interested:** I was ready to conclude the game more than once. The mating chances were not taken, so the appointment continued. Half a point apiece.

### `unique-defence-white-win`

Priority: 75 · Requires: uniqueDefence, whiteWin

- **uninterested:** Only move found. White wins.
- **enthusiastic:** A unique defensive resource is found at a critical moment. That is a position worth replaying. White takes the full point.
- **analytical:** A verified sole outcome-preserving legal choice is actually played in a critical defensive position. The recorded result is 1–0.
- **uninterested-but-interested:** There was exactly one adequate way out of trouble and it was found. A very welcome development. White gets the full point.

### `unique-defence-black-win`

Priority: 75 · Requires: uniqueDefence, blackWin

- **uninterested:** Only move found. Black wins.
- **enthusiastic:** A unique defensive resource is found at a critical moment. That is a position worth replaying. Black takes the full point.
- **analytical:** A verified sole outcome-preserving legal choice is actually played in a critical defensive position. The recorded result is 0–1.
- **uninterested-but-interested:** There was exactly one adequate way out of trouble and it was found. A very welcome development. Black gets the full point.

### `unique-defence-draw`

Priority: 75 · Requires: uniqueDefence, draw

- **uninterested:** Only move found. Draw.
- **enthusiastic:** A unique defensive resource is found at a critical moment. That is a position worth replaying. Half a point each.
- **analytical:** A verified sole outcome-preserving legal choice is actually played in a critical defensive position. The recorded result is ½–½.
- **uninterested-but-interested:** There was exactly one adequate way out of trouble and it was found. A very welcome development. Half a point apiece.

### `passed-pawns-white-win`

Priority: 71 · Requires: passerTheme, whiteWin

- **uninterested:** Passed pawns mattered. White wins.
- **enthusiastic:** Passed pawns become a major endgame theme. Review the blockades, escorts and promotion races. White takes the full point.
- **analytical:** Multiple meaningful verified passed-pawn events affect the endgame outcome or play. The recorded result is 1–0.
- **uninterested-but-interested:** The passed pawns have been conducting a long-term relocation project. Some very interesting developments there. White gets the full point.

### `passed-pawns-black-win`

Priority: 71 · Requires: passerTheme, blackWin

- **uninterested:** Passed pawns mattered. Black wins.
- **enthusiastic:** Passed pawns become a major endgame theme. Review the blockades, escorts and promotion races. Black takes the full point.
- **analytical:** Multiple meaningful verified passed-pawn events affect the endgame outcome or play. The recorded result is 0–1.
- **uninterested-but-interested:** The passed pawns have been conducting a long-term relocation project. Some very interesting developments there. Black gets the full point.

### `passed-pawns-draw`

Priority: 71 · Requires: passerTheme, draw

- **uninterested:** Passed pawns mattered. Draw.
- **enthusiastic:** Passed pawns become a major endgame theme. Review the blockades, escorts and promotion races. Half a point each.
- **analytical:** Multiple meaningful verified passed-pawn events affect the endgame outcome or play. The recorded result is ½–½.
- **uninterested-but-interested:** The passed pawns have been conducting a long-term relocation project. Some very interesting developments there. Half a point apiece.

### `rook-ending-white-win`

Priority: 69 · Requires: rookEnding, whiteWin

- **uninterested:** Rook ending. White wins.
- **enthusiastic:** The game reaches a rook ending. Rook activity, king placement and pawn support become the key practical issues to examine. White takes the full point.
- **analytical:** A meaningful recorded rook-and-pawn endgame segment is reached. The recorded result is 1–0.
- **uninterested-but-interested:** We arrived at the rook ending. The pieces were fewer, but there was still quite a bit of chess to attend to. White gets the full point.

### `rook-ending-black-win`

Priority: 69 · Requires: rookEnding, blackWin

- **uninterested:** Rook ending. Black wins.
- **enthusiastic:** The game reaches a rook ending. Rook activity, king placement and pawn support become the key practical issues to examine. Black takes the full point.
- **analytical:** A meaningful recorded rook-and-pawn endgame segment is reached. The recorded result is 0–1.
- **uninterested-but-interested:** We arrived at the rook ending. The pieces were fewer, but there was still quite a bit of chess to attend to. Black gets the full point.

### `rook-ending-draw`

Priority: 69 · Requires: rookEnding, draw

- **uninterested:** Rook ending. Draw.
- **enthusiastic:** The game reaches a rook ending. Rook activity, king placement and pawn support become the key practical issues to examine. Half a point each.
- **analytical:** A meaningful recorded rook-and-pawn endgame segment is reached. The recorded result is ½–½.
- **uninterested-but-interested:** We arrived at the rook ending. The pieces were fewer, but there was still quite a bit of chess to attend to. Half a point apiece.

### `queen-ending-white-win`

Priority: 70 · Requires: queenEnding, whiteWin

- **uninterested:** Queen ending. White wins.
- **enthusiastic:** The game reaches a queen ending, where checks and king safety deserve particular attention. White takes the full point.
- **analytical:** A meaningful queen endgame segment is recorded, with the relevant material configuration verified. The recorded result is 1–0.
- **uninterested-but-interested:** The queens have spent part of the endgame conducting very energetic business. I have been following with interest. White gets the full point.

### `queen-ending-black-win`

Priority: 70 · Requires: queenEnding, blackWin

- **uninterested:** Queen ending. Black wins.
- **enthusiastic:** The game reaches a queen ending, where checks and king safety deserve particular attention. Black takes the full point.
- **analytical:** A meaningful queen endgame segment is recorded, with the relevant material configuration verified. The recorded result is 0–1.
- **uninterested-but-interested:** The queens have spent part of the endgame conducting very energetic business. I have been following with interest. Black gets the full point.

### `queen-ending-draw`

Priority: 70 · Requires: queenEnding, draw

- **uninterested:** Queen ending. Draw.
- **enthusiastic:** The game reaches a queen ending, where checks and king safety deserve particular attention. Half a point each.
- **analytical:** A meaningful queen endgame segment is recorded, with the relevant material configuration verified. The recorded result is ½–½.
- **uninterested-but-interested:** The queens have spent part of the endgame conducting very energetic business. I have been following with interest. Half a point apiece.

### `minor-ending-white-win`

Priority: 68 · Requires: minorEnding, whiteWin

- **uninterested:** Minor-piece ending. White wins.
- **enthusiastic:** A minor-piece endgame provides the later practical decisions. Piece activity and pawn structure are worth reviewing. White takes the full point.
- **analytical:** A meaningful minor-piece endgame segment is present in the recorded game. The recorded result is 1–0.
- **uninterested-but-interested:** The board became less crowded and the minor pieces took on considerably more responsibility. White gets the full point.

### `minor-ending-black-win`

Priority: 68 · Requires: minorEnding, blackWin

- **uninterested:** Minor-piece ending. Black wins.
- **enthusiastic:** A minor-piece endgame provides the later practical decisions. Piece activity and pawn structure are worth reviewing. Black takes the full point.
- **analytical:** A meaningful minor-piece endgame segment is present in the recorded game. The recorded result is 0–1.
- **uninterested-but-interested:** The board became less crowded and the minor pieces took on considerably more responsibility. Black gets the full point.

### `minor-ending-draw`

Priority: 68 · Requires: minorEnding, draw

- **uninterested:** Minor-piece ending. Draw.
- **enthusiastic:** A minor-piece endgame provides the later practical decisions. Piece activity and pawn structure are worth reviewing. Half a point each.
- **analytical:** A meaningful minor-piece endgame segment is present in the recorded game. The recorded result is ½–½.
- **uninterested-but-interested:** The board became less crowded and the minor pieces took on considerably more responsibility. Half a point apiece.

### `pawn-ending-white-win`

Priority: 70 · Requires: pawnEnding, whiteWin

- **uninterested:** Pawn ending. White wins.
- **enthusiastic:** The game reaches a king-and-pawn ending. Calculate opposition and promotion races carefully. White takes the full point.
- **analytical:** A meaningful king-and-pawn endgame segment is verified from the actual board material. The recorded result is 1–0.
- **uninterested-but-interested:** The kings and pawns have been left to finish the business. A very stripped-down final act. White gets the full point.

### `pawn-ending-black-win`

Priority: 70 · Requires: pawnEnding, blackWin

- **uninterested:** Pawn ending. Black wins.
- **enthusiastic:** The game reaches a king-and-pawn ending. Calculate opposition and promotion races carefully. Black takes the full point.
- **analytical:** A meaningful king-and-pawn endgame segment is verified from the actual board material. The recorded result is 0–1.
- **uninterested-but-interested:** The kings and pawns have been left to finish the business. A very stripped-down final act. Black gets the full point.

### `pawn-ending-draw`

Priority: 70 · Requires: pawnEnding, draw

- **uninterested:** Pawn ending. Draw.
- **enthusiastic:** The game reaches a king-and-pawn ending. Calculate opposition and promotion races carefully. Half a point each.
- **analytical:** A meaningful king-and-pawn endgame segment is verified from the actual board material. The recorded result is ½–½.
- **uninterested-but-interested:** The kings and pawns have been left to finish the business. A very stripped-down final act. Half a point apiece.

### `perpetual-white-win`

Priority: 78 · Requires: perpetualTheme, whiteWin

- **uninterested:** Perpetual checks. White wins.
- **enthusiastic:** A verified perpetual-check resource is an important part of the game. The defender can keep returning to the checking sequence. White takes the full point.
- **analytical:** A concrete perpetual-check resource is verified rather than inferred from repeated checks alone. The recorded result is 1–0.
- **uninterested-but-interested:** The checking sequence has been making repeated appearances. I appreciate the persistence, if not the novelty. White gets the full point.

### `perpetual-black-win`

Priority: 78 · Requires: perpetualTheme, blackWin

- **uninterested:** Perpetual checks. Black wins.
- **enthusiastic:** A verified perpetual-check resource is an important part of the game. The defender can keep returning to the checking sequence. Black takes the full point.
- **analytical:** A concrete perpetual-check resource is verified rather than inferred from repeated checks alone. The recorded result is 0–1.
- **uninterested-but-interested:** The checking sequence has been making repeated appearances. I appreciate the persistence, if not the novelty. Black gets the full point.

### `perpetual-draw`

Priority: 78 · Requires: perpetualTheme, draw

- **uninterested:** Perpetual checks. Draw.
- **enthusiastic:** A verified perpetual-check resource is an important part of the game. The defender can keep returning to the checking sequence. Half a point each.
- **analytical:** A concrete perpetual-check resource is verified rather than inferred from repeated checks alone. The recorded result is ½–½.
- **uninterested-but-interested:** The checking sequence has been making repeated appearances. I appreciate the persistence, if not the novelty. Half a point apiece.

### `brilliants-white-win`

Priority: 76 · Requires: multipleBrilliants, whiteWin

- **uninterested:** Several brilliants. White wins.
- **enthusiastic:** There are multiple exceptional tactical finds worth revisiting. The interesting part is why each idea works. White takes the full point.
- **analytical:** Multiple distinct Brilliant decisions have verified concrete mechanisms and reliable evidence. The recorded result is 1–0.
- **uninterested-but-interested:** Several brilliant moves! I am delighted to approve of them without conducting a full seminar on the subject. White gets the full point.

### `brilliants-black-win`

Priority: 76 · Requires: multipleBrilliants, blackWin

- **uninterested:** Several brilliants. Black wins.
- **enthusiastic:** There are multiple exceptional tactical finds worth revisiting. The interesting part is why each idea works. Black takes the full point.
- **analytical:** Multiple distinct Brilliant decisions have verified concrete mechanisms and reliable evidence. The recorded result is 0–1.
- **uninterested-but-interested:** Several brilliant moves! I am delighted to approve of them without conducting a full seminar on the subject. Black gets the full point.

### `brilliants-draw`

Priority: 76 · Requires: multipleBrilliants, draw

- **uninterested:** Several brilliants. Draw.
- **enthusiastic:** There are multiple exceptional tactical finds worth revisiting. The interesting part is why each idea works. Half a point each.
- **analytical:** Multiple distinct Brilliant decisions have verified concrete mechanisms and reliable evidence. The recorded result is ½–½.
- **uninterested-but-interested:** Several brilliant moves! I am delighted to approve of them without conducting a full seminar on the subject. Half a point apiece.

### `greats-white-win`

Priority: 73 · Requires: multipleUniqueGreats, whiteWin

- **uninterested:** Several only moves. White wins.
- **enthusiastic:** Several critical unique moves are found. Revisit the rejected alternatives to understand why precision mattered. White takes the full point.
- **analytical:** Multiple Great decisions are independently verified as sole outcome-preserving legal choices. The recorded result is 1–0.
- **uninterested-but-interested:** Several positions offered exactly one useful answer and the right moves were found. I enjoyed being spared the alternatives. White gets the full point.

### `greats-black-win`

Priority: 73 · Requires: multipleUniqueGreats, blackWin

- **uninterested:** Several only moves. Black wins.
- **enthusiastic:** Several critical unique moves are found. Revisit the rejected alternatives to understand why precision mattered. Black takes the full point.
- **analytical:** Multiple Great decisions are independently verified as sole outcome-preserving legal choices. The recorded result is 0–1.
- **uninterested-but-interested:** Several positions offered exactly one useful answer and the right moves were found. I enjoyed being spared the alternatives. Black gets the full point.

### `greats-draw`

Priority: 73 · Requires: multipleUniqueGreats, draw

- **uninterested:** Several only moves. Draw.
- **enthusiastic:** Several critical unique moves are found. Revisit the rejected alternatives to understand why precision mattered. Half a point each.
- **analytical:** Multiple Great decisions are independently verified as sole outcome-preserving legal choices. The recorded result is ½–½.
- **uninterested-but-interested:** Several positions offered exactly one useful answer and the right moves were found. I enjoyed being spared the alternatives. Half a point apiece.

### `trade-error-white-win`

Priority: 74 · Requires: badTrade, whiteWin

- **uninterested:** Costly trade. White wins.
- **enthusiastic:** A consequential exchange changes the position for the worse. Compare the resulting material and activity before trading. White takes the full point.
- **analytical:** A verified unfavourable exchange causes a meaningful loss of material, activity or outcome. The recorded result is 1–0.
- **uninterested-but-interested:** A transaction took place on the board and it was not an especially good bargain. Worth remembering. White gets the full point.

### `trade-error-black-win`

Priority: 74 · Requires: badTrade, blackWin

- **uninterested:** Costly trade. Black wins.
- **enthusiastic:** A consequential exchange changes the position for the worse. Compare the resulting material and activity before trading. Black takes the full point.
- **analytical:** A verified unfavourable exchange causes a meaningful loss of material, activity or outcome. The recorded result is 0–1.
- **uninterested-but-interested:** A transaction took place on the board and it was not an especially good bargain. Worth remembering. Black gets the full point.

### `trade-error-draw`

Priority: 74 · Requires: badTrade, draw

- **uninterested:** Costly trade. Draw.
- **enthusiastic:** A consequential exchange changes the position for the worse. Compare the resulting material and activity before trading. Half a point each.
- **analytical:** A verified unfavourable exchange causes a meaningful loss of material, activity or outcome. The recorded result is ½–½.
- **uninterested-but-interested:** A transaction took place on the board and it was not an especially good bargain. Worth remembering. Half a point apiece.

### `fallback-white`

Priority: 0 · Requires: whiteWin

- **uninterested:** White wins.
- **enthusiastic:** White wins. Review the key moves to see how the game developed.
- **analytical:** The recorded result is 1–0.
- **uninterested-but-interested:** White wins. That is the final outcome of this particular chess adventure.

### `fallback-black`

Priority: 0 · Requires: blackWin

- **uninterested:** Black wins.
- **enthusiastic:** Black wins. Review the key moves to see how the game developed.
- **analytical:** The recorded result is 0–1.
- **uninterested-but-interested:** Black wins. The proceedings have concluded with a full point for Black.

### `fallback-draw`

Priority: 0 · Requires: draw

- **uninterested:** Draw.
- **enthusiastic:** The game finishes in a draw.
- **analytical:** The recorded result is ½–½.
- **uninterested-but-interested:** Half a point each. A perfectly legitimate conclusion.

### `fallback-unknown`

Priority: 0 · Requires: none (last fallback)

- **uninterested:** End of record.
- **enthusiastic:** The available game record can be reviewed move by move.
- **analytical:** The record does not support a more specific game-level conclusion.
- **uninterested-but-interested:** That is the available chess. We shall not invent an ending to make it more dramatic.

### `comeback-checkmate`

Priority: 84 · Requires: winnerComeback, checkmate

- **uninterested:** Comeback. Mate.
- **enthusiastic:** A losing position is turned around and converted all the way to checkmate.
- **analytical:** The eventual winner recovers from a reliably losing position and delivers actual checkmate.
- **uninterested-but-interested:** From serious trouble to an actual checkmate. I did not see that ending coming, and I am rather pleased it arrived.

### `gift-then-mate`

Priority: 90 · Requires: missedGift, checkmate

- **uninterested:** Missed chance. Mate.
- **enthusiastic:** A missed opportunity after an opposing blunder features before the final checkmate.
- **analytical:** A verified missed exploitation precedes the recorded checkmate; no direct causal relation is assumed.
- **uninterested-but-interested:** A gift was declined along the way, and the game still managed to end in checkmate. Quite an eventful appointment.

### `draw-after-multiple-swings`

Priority: 83 · Requires: multipleLeadSwaps, draw

- **uninterested:** Swings. Draw.
- **enthusiastic:** The advantage changes hands repeatedly, but neither player takes the full point.
- **analytical:** Multiple verified winning-band reversals precede a recorded draw.
- **uninterested-but-interested:** The game changed its mind about the winner several times and ultimately decided not to have one.

### `draw-after-missed-mates`

Priority: 86 · Requires: multipleMissedMates, draw

- **uninterested:** Missed mates. Draw.
- **enthusiastic:** Forced mating chances went unused and the game ends with half a point each.
- **analytical:** Multiple distinct forced-mate opportunities are missed before the recorded draw.
- **uninterested-but-interested:** We had more than one opportunity to finish by mate and have instead settled for a draw. The closing remarks have been substantially revised.

### `draw-after-win-wasted`

Priority: 85 · Requires: winWasted, draw

- **uninterested:** Win gone. Draw.
- **enthusiastic:** A winning advantage was relinquished before the drawn result. Review the move that lost the conversion.
- **analytical:** At least one reliably winning position is lost to a drawable or worse outcome before the recorded draw.
- **uninterested-but-interested:** A full point was available at some stage. We are leaving with half. I would like to revisit the moment that happened.

### `clean-mate-5-resign`

Priority: 92 · Requires: cleanMatePrefix5, resignation, resignedFacingMate

- **uninterested:** Mate route. Resigned.
- **enthusiastic:** The winner follows an accurate mate-in-five route until the opponent resigns. The mate was not played on the board.
- **analytical:** A verified mate-in-five segment remains on its shortest route until resignation, without an actual final checkmate.
- **uninterested-but-interested:** The mating route was going splendidly and the resignation arrived before the finale. No need to pretend the last move was played.

### `actual-checkmate`

Priority: 62 · Requires: checkmate

- **uninterested:** Checkmate. Done.
- **enthusiastic:** The game finishes with actual checkmate.
- **analytical:** The recorded final position is checkmate.
- **uninterested-but-interested:** The final checkmate has arrived. The chess, at last, is concluded.

## 7. Implementation contract (machine-readable policy)

```json
{
  "priority": [
    "confirmed combined rare terminal event (including clean mate and squandered win)",
    "confirmed board termination or non-move game event",
    "rare actual move with material consequence (en passant, promotion, castling)",
    "decisive outcome shift / Great uniqueness / Brilliant mechanism",
    "causally linked tactic created/allowed/missed/prevented/exploited",
    "routine board observation and grade",
    "personality-compatible fallback"
  ],
  "gameEvents": {
    "schema": {
      "eventId": "stable unique identifier",
      "type": "draw-offered|draw-declined|draw-accepted|draw-claimed|resigned|abandoned|timeout|adjudicated",
      "atPly": "number of actual plies already played",
      "actorColor": "White/Black or null",
      "recipientColor": "White/Black or null",
      "result": "confirmed result or null",
      "source": "authoritative source/event metadata",
      "confirmed": "boolean"
    },
    "rendering": "Separate timeline item linked to actual ply, not a fake PGN move. If UI has one coach bubble, render event as adjacent line or selected event; preserve the move comment. Terminal events outrank absence. Unknown events must not be inferred from PGN result alone."
  },
  "absence": {
    "personality": "uninterested",
    "probability": 0.01,
    "silentSubsequentPlies": 6,
    "departurePool": "uninterested-departure",
    "returnPool": "uninterested-return",
    "terminalReturnPool": "uninterested-return-terminal",
    "seed": "gameId|4.2|uninterested|ply|absence (perspective-independent)",
    "terminalInterrupt": true,
    "noRerollOnNavigation": true,
    "summaryUnaffected": true,
    "nonterminalRareEventDuringAbsence": "May be silent; preserve event metadata and show rare event in summary if selected. Do not insert fake moves.",
    "rule": "Schedule once in chronological game order. Departure at p; silence p+1 through p+6; return p+7; no roll during absence or return. At terminal before return, show return-terminal plus accurate terminal line. No departure on known terminal ply. Switch personality leaves other voices unaffected."
  },
  "gameSummary": {
    "placement": "Summary tab directly beneath graph, one selected whole-game paragraph. Never concatenate move dialogue. Render after review completes; update only on facts revision/personality/result change.",
    "selection": "Use shared evidence eligibility, including per-personality required fields. Choose eligible preset by priority + min(4, max(0, evidenceStrength*4)) + min(3, specificity) + up to 2 for corroboration; stable tie-break by id. Keep one selection per game and personality; if preferred preset fields missing use next eligible, not invented values. See reference JS.",
    "features": "Only true if fully evidenced. Unknown/partial search must not be treated as false proof. All defined flags are derived from actual history and explicit evidence, independent of dialogue.",
    "fallback": "If no supported claim, use plain confirmed result or incomplete record. Never imply cause from result or chronology alone.",
    "perspective": "All presets use colour-neutral narrative or explicit White/Black. No viewer-dependent grade praise; do not flip result when switching perspective."
  },
  "repetition": "Apply v4.1 cooldowns globally, including added variants and phrase family aliases. For UBI, avoid repetitive administrative metaphors; no repeating exact text within a game until eligible authored pool exhausted. Tag routine/critical separately. Rank distinct specific event > generic banter where actual rare move verified; use rare event wording even for UBI. Do not apply Enthusiastic humour cap to UBI.",
  "draws": "Distinguish equal evaluation, forced draw, valid claim, automatic terminal draw and recorded draw agreement. Claim rights and exact position identity must be respected. A lost queen is not a draw if opponent retains a queen. Dead position means no possible legal checkmate, not merely inability to force mate. 50/75 move counts are halfmove counters; mate takes precedence over automatic 75-move draw. Platform automatic threefold/fifty rules require explicit configuration.",
  "tacticalRendering": "Every new tactic template additionally requires evidence relation and branch matching its wording. For root-specific statements such as “{move} forks”, require actual played root; for “{best} was the fork”, require a missed preferred root; for conditional sample continuation, identify the branch and actor. Disable any template whose noun phrase or pronoun is inconsistent with projected field. Critical error and terminal pools outrank rare-move novelty; combined event pools are preferred.",
  "summaryFlagConsistency": "Validate result/event compatibility before selection. Do not set mutually exclusive outcome flags or both completed and unfinished; only set terminal geometry flags for actual terminal board. Incomplete record may have a useful move review, but no invented winner. Summary priority is thematic salience; retain final result as separate visible UI metadata."
}
```

## 8. Acceptance tests and release checklist

- Preserve all 343 prior pool IDs; import 4.2 without appending old banks. Validate unique IDs and registered fields; test all personalities and both perspectives.
- Render actual en passant, all three nonqueen promotions, legal castle mate, actual stalemate, fivefold, 75-move and dead-position endings. Test queen loss with opponent queen remaining: no dead draw. Test 3-fold/50-move claim availability without termination.
- Import PGN draw without termination: unknown-draw, not agreed draw. Confirm metadata-only resignation/offer/acceptance/abandonment, timeout draw and adjudication separately from moves.
- Test mate-in-five accurate completion versus delayed/missed mate, defender shortening, and resignation before mate.
- Test absence schedule with probability forced to 1 and 0, six silent plies, return, terminal interruption, perspective/navigation stability, no state leak to other personalities.
- Test summary candidates for rare terminal patterns, draw vs claim, comeback, result-only and missing fields; test that actual final result remains visible.
- Run real review fixtures, assess rendered repetition and tone, verify actual detector coverage, reject invalid template fragments. No claim that stockfish PVs alone prove unique moves or tactics.

**Validation performed:** static registry, counts, unique IDs and personality coverage for all summary presets; reference JS tested for deterministic absence, terminal interruption, six silent plies, fallback and rare summary selection across all four voices. The simulated eligible-roll departure rate was 935 / 93,733 (0.9975%). No live website or chess engine integration was performed. The supplied reference JS does not implement chess detectors; it consumes verified upstream facts.
