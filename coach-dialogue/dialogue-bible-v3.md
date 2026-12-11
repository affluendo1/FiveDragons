# BestMove Chess · Coach Dialogue Bible v3

**The coach should explain the move, not merely react to the grade.**

Complete replacement for v2. Australian English. This is a dialogue library, evidence contract and settings implementation specification; it is not a claim that the application already provides these detectors or settings. Existing scenario IDs are retained, with new IDs for missing coverage. Do not merge the old candidate strings back into these pools.

**Coverage:** 322 retained scenario/detail IDs + 20 new IDs = 342 pools; 1,164 authored selectable variants (428 Enthusiastic, 372 Analytical, 364 Uninterested); 195 referenced typed placeholders. Old filler pools removed rather than retained.

## 0. What the coach is for

A review is a conversation about *this game*. The text should answer at least one of: what changed on the board, why it mattered, what could have happened instead, or what to recognise next time. Short is fine. Empty is not. A sentence about the grade is not a substitute for a reason. The best coach knows when an ordinary pawn move deserves one observation and when an only-move defence deserves an actual explanation.

- **Routine:** one specific observation, often 5–18 words. An acknowledgment alone is permissible occasionally in Enthusiastic or intentionally in Uninterested, not as the normal output.
- **Critical:** identify the played move, the causal feature or concrete reply, the consequence, and preferably the stronger candidate or teaching point. Two or three sentences are welcome when needed.
- **Great:** first ask whether it is an only-good move, only drawing move, only winning move, only mating continuation or a decisive defensive/tactical find. Explain what makes it special. Never equate Great with only legal or infer uniqueness from the grade.
- **Brilliant:** describe the verified offer, acceptance and compensation, not merely the fact that a piece was sacrificed. If Brilliant is awarded for another reason, use that actual mechanism; no sacrifice inference.
- **Start and finish:** greet the opening in a move-specific way; explain the final move and actual termination, even if resignation, timeout, agreement, or unfinished record. A final ordinary move is not necessarily the reason the game ended.
- The viewer should be able to remove the grade badge and still learn something from the sentence. Avoid filler such as “a good bit of chess”, “either choice is fine”, “the engine is happy”, “something important changed”, and “worth a second look” without the concrete thing to look at.

### 0.1 Settings: Coach personality

Add a persistent setting to the Game Review settings surface under **Coach personality**. Exactly three choices. Default and migration for missing/invalid stored setting: `enthusiastic`. Selection affects dialogue only, never grades, engine depth, hints, accuracy, navigation or evaluation. No network LLM is required.

| UI label | Key | User-facing description | Behaviour |
|---|---|---|---|
| Uninterested | `uninterested` | Brief, dry acknowledgements. Minimal explanation. | Usually one short clause; routinely names the move or concrete event; critical moves name the key reply or resource if available. No compulsory lesson. |
| Enthusiastic | `enthusiastic` | A lively coach who explains the important ideas, with occasional deadpan humour. | Default. Flexible length; a mixture of concrete observations, praise, teaching, comparisons and occasional grounded humour. Critical moves explain causality. |
| Analytical | `analytical` | Position-focused analysis without jokes or reactions. | No humour, metaphors used for comedy, congratulatory filler, or dramatic reactions. Explain causality, alternatives, and consequences; prefer a complete concrete line if needed. Quiet positions can still be one sentence. |

Example setting state: `coachPersonality: 'enthusiastic'`. Map old settings only if a known migration exists; otherwise default. Do not overwrite unrelated settings. Recompute selected dialogue from cached facts immediately when changing personality or perspective; no engine re-run. Cache by `(gameId, ply, perspective, personality, libraryVersion, factRevision, viewBranch)`. Persist in the app's existing settings mechanism (suggested key `coachPersonality`); validate on load. No blank/flash of the previous personality while toggling. If review is not complete, retain the existing loading gate. Accessible radio group or equivalent, keyboard operable, with clear selected state in all themes.

### 0.2 Personality is not a grade override

Select the factual scenario once, then render the requested voice. Enthusiastic can say “What a find!” when the next clause explains the find. Analytical must use the same evidence, not add unproved detail merely to sound technical. Uninterested does not alter the engine verdict and must never misstate who gained/lost material. It deliberately omits deeper discussion, not facts necessary to distinguish actual from hypothetical events. Its short responses may state only the move and result. A move that has no meaningful mechanism can be described literally.

Recommended distribution, subordinate to evidence: Enthusiastic routine 75% concrete observations, 15% concrete comparisons or teaching, up to 10% reactions/humour combined; critical 90%+ concrete explanation/teaching, with humour avoided on decisive losses. Across the game, humour at most floor(0.10 × reviewed plies), no adjacent jokes; generic ungrounded reactions at most floor(0.05 × reviewed plies). No minimum quota. Analytical: 100% factual analysis or explicit uncertainty; Uninterested: concise by design, no need to fill a quota. A humorous sentence must still contain an independently useful chess fact; count whole output including any modular add-on. Do not attach a generic reaction to every move.

### 0.3 Evidence and temporal semantics (mandatory)

Use a legal PGN replay (including FEN start, castling, promotion and en passant) to derive `before`, `after`, `actualHistory`. Engine candidates form separate branches: `played` rooted at the selected move, `preferred` rooted at the alternative, `opponentReply` rooted immediately after the played move, and `actualHistory` from recorded moves. Bind every fact to its board, actor, target colour, branch ID and ply offset. `viewerColor` is independent of `moverColor`; `otherColor` is the other side. Shared variants refer to the actor by SAN/colour, never ambiguous “you”. Perspective-specific lines require the corresponding viewer and mover. Opponent praise is directed at the opponent's move, not the viewer. Advice can be addressed to the viewer studying either side.

Use mover-relative scores consistently across candidates, convert signs when the engine changes side to move. Keep mate scores separate from centipawns; do not compare raw numerical values across score kinds. A high centipawn score is a winning evaluation, not proof of a forced win. Compare equal search limits, bounds, candidate coverage and stable scores. Do not call a capture free from the first capture alone; account for material over a common horizon and credible compensation, including mate or perpetual. A check by itself is not tempo gain. An attack is geometric unless explicitly legal or profitable; check pinned pieces, en passant, check legality and target ownership. A PV is one sample continuation, not a universal proof. Never claim an unplayed line occurred, even if it matches a later actual move. `reply` is the candidate reply; `actualReply` is actual PGN. Use conditional language for unplayed moves and explicit past tense for recorded events. A confirmed historical conversion can be mentioned retrospectively in review, but should not be rendered in a live hidden-future analysis mode.

Mate: distinguish newly conceded mate, already forced loss, attacker preserving shortest mate, longer mate, missed mate with winning evaluation retained, and actual checkmate. Root distance is attacking turns from the pre-move root; post-move distance is attacking turns from the after-position, with attacker colour bound. Account for consumed plies and side to move. Named mate patterns require actual mate and exact geometry. Perpetual requires a repeatable drawable cycle against best defence, not just checks and score zero. Repetition uses identical legal position (side, rights, effective en passant). Differentiate claim available, claim made and automatic draw; check mate precedence for move-count rules. Explicit PGN termination or trusted metadata required for resignation, agreement, timeout or adjudication; result alone is not evidence of cause.

### 0.4 Great and uniqueness

Build `candidateQuality` from the same review classifier or configured outcome thresholds. `legalCount` is the legal move generator count. `acceptableCount` is the number of moves meeting the calibrated quality threshold, not just top-N returned by MultiPV. `uniqueProof` must be exhaustive comparable scores or a verified tactical/tablebase proof excluding every other legal alternative. A large gap between top two searched moves is not exhaustive proof. Treat score instability or insufficient candidate coverage as unknown. `badAlternative` is a distinct legal inferior move, preferably a natural candidate (capture, check, recapture, obvious retreat); `refutation` is its verified reply, never the played move's reply. `badOutcome` and `badReason` are tied to that candidate, not a random error.

Priority when grade Great: actual terminal event with Great explanation if relevant; unique drawing/winning/mating/adequate defence; unique acceptable move; verified tactical/defensive mechanism; verified candidate comparison; factual fallback. Forced = exactly one legal move; only-good = at least two legal moves, only one acceptable. Never call a unique fastest mate the only mating move if slower mates exist. Use `great-unique-unconfirmed` when only the examined candidates establish a gap; otherwise fallback. `only-holds` and `only-wins` may describe a missed alternative as well; never credit the played move unless it equals `best`. Great grade remains from classifier, not the dialogue router.

### 0.5 Routing and selection

1. Replay and compute reliable legal board facts for every ply. In completed review, retain displayed grade even if engine explanation missing. Incomplete review stays behind loading UI; Unrated only if comparison unreliable.
2. Establish boundary event (first ply for each side, final recorded ply, terminal board event). Terminal event has highest precedence; a starting move that ends the game receives terminal text and optionally first-move context. First move must not suppress a major error from a custom FEN. If final move is non-terminal, combine one factual termination sentence with the salient move explanation only if relevant and independently proved.
3. Rank verified causal scenarios: decisive outcome change/mate, only-move/Great/Brilliant mechanism, severe error with concrete reply, actual material event, specific motif, strategy or useful quiet action, contextual phase/outcome, grade/evaluation fallback, literal board fact. Prefer explanation of *why the evaluation changed* over an incidental motif. Negative grade must not select routine praise simply because an attack/capture occurred.
4. Filter by scenario criteria, personality, perspective, template fields, branch, and any extra claim guard. Missing fields make a template ineligible; do not replace them with “the position”, “a good move”, an empty string, or invented prose. If the selected scenario has no eligible template for that personality, try a less demanding template with the same scenario, then a compatible lower-salience scenario. Never fall back to another personality (Analytical must remain humour-free).
5. Generate eligible shared and actor-specific variants; favour actor-specific when it adds coaching value. Score salience, specificity and recency. Seed by game, ply, perspective, personality, library version and branch. Avoid the exact line and phrase family for the previous 8–12 plies, repeated joke stems and consecutive generic openings. Rare scenarios with a single eligible variant may repeat only when accurate; prioritize correctness. Store deterministic selected IDs.
6. Optional detail: only one, occasionally two on critical moves, if it adds a separate verified fact, line, comparison or lesson. Never append generic assessments or repeat the same reason. Analytical may include a numeric comparison if useful. Uninterested normally omits details. No standalone summary scenario unless the user is on the matching move or summary surface. In preview branch use `best-preview` and branch-specific facts rather than recorded-move grading or final-result claims.
7. If no verified causal explanation exists, state the move-specific board fact plus reliable comparison or explicitly qualified uncertainty; do not fabricate a reason. Use `board-grade-factual`, `evaluation-only`, `quiet-no-proof`, or the exact grade-only fallback. For an adverse move, include the verified best SAN and reply where available even if the causal mechanism is not established.

Example routing pseudocode:

```ts
const facts = collectVerifiedFacts(before, after, analysis, actualHistory);
const context = { viewerColor, moverColor, personality, branch, facts };
const candidates = routeScenarios(context).sort(byCausalSalience);
for (const scenario of candidates) {
  const eligible = scenario.variants.filter(v =>
    v.personality === personality && perspectiveMatches(v, context) &&
    scenarioGuard(scenario.id, facts) && allFieldsBound(v, facts) &&
    allClaimsVerified(v, facts) && withinVoiceBudget(v, context));
  if (eligible.length) return renderWithDistinctDetail(pickStable(eligible, context), context);
}
return renderLiteralBoardFallback(context);
```

`allClaimsVerified` is a real guard function over structured facts, not “placeholder is present”. If a detector isn't implemented, keep its scenario disabled. All prose fragments must be generated deterministically from verified chess evidence (small phrase dictionaries, role-aware SAN and squares), not free-text engine speculation. Candidate and detector absence must be observable in diagnostics. Never run a new expensive engine search per dialogue variant; reuse review search; schedule deeper/expanded candidate checks only as part of review for selected critical positions.

### 0.6 Template notation and grammatical contract

Each bullet is an independent variant. `E` = Enthusiastic, `A` = Analytical, `U` = Uninterested. `shared` = either mover; `your` = viewer is mover; `opponent` = viewer is non-mover. `H` denotes humour (Enthusiastic only). IDs are stable per library version and may be exported to the companion JSON. Bracketed requirements are metadata, never displayed. All placeholders in the bullet are required. An optional field is optional at library level only, never optional inside a selected sentence. Scenario criteria are necessary but not sufficient; verify every stronger claim in the individual sentence. The inherited evidence/status hints are not proof of implementation. Mark all new fields as proposed until integration verifies them.

- SAN tokens include correct check/mate/promotion suffixes; numbered SAN uses PGN move numbering. Never double-prefix a line. `playedLine` is a legal continuation after the selected played move (unless explicitly rendered as a root-inclusive sequence by a separate formatter); `bestLine` includes the preferred root move. `actualFinishLine` is recorded history. Include enough of a line to demonstrate the claim, not a blind PV truncation.
- `movingPiece`, `capturedPiece`, `victim`, `defender`, `attacker`, `sacPiece`, `promotionPiece`, `replySacPiece` are lowercase singular piece names without articles. `target`, `targetA`, `targetB`, `capturedTarget`, `replyTargetA`, `replyTargetB`, `rearTarget`, `checker`, `sliderPiece`, `matingPieceA/B` are article-bearing noun phrases with colour/square as needed (e.g. “the black bishop on h4”). When a possessive is needed, use the piece-only field instead. `squares` = grammatical list of squares. `moverColor` etc. = White/Black, capitalized.
- `*Action` = third-person present verb phrase after SAN (e.g. “moves the knight from f3 to g5”). `boardAction` is literal replay-derived, not a strategic assertion. `playedActionSecondPerson` = second-person verb phrase. `*Benefit` = bare infinitive verb phrase after would/can/to (e.g. “protect the bishop on h4”). `*Goal` = noun/gerund phrase (e.g. “protection of the bishop on h4”). `*Method` = gerund phrase following “by”. `*Reason`, `*Outcome`, `*Effect`, `*Detail` = complete factual clause without trailing punctuation unless a specific typed noun phrase is designated below. No leading “because” in a reason. No period in SAN. `sacBenefit` is a noun phrase; `sacOutcome` is a clause describing the consequence if accepted.
- Inflect number and articles by grammar, not by blindly concatenating tokens. Render curly braces only in developer previews; never leave unresolved placeholders in production. Sanitise PGN/user-provided text and escape markup. A phrase should be grounded in facts, not a generic paraphrase of the grade. Use concrete pieces, squares and SAN whenever a clause describes a mechanism.


## 1. Review grades

### `brilliant` · Brilliant

**Eligibility:** Displayed grade Brilliant and verified sound sacrifice with sufficient compensation. If classifier awards Brilliant without this evidence, use grade-only fallback, not sacrifice language.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `brilliant.e.01` [shared] {move}! The {sacPiece} is available, but if the opponent plays {accept}, {sacOutcome}. That's why the sacrifice works.
- `brilliant.e.02` [your] What a find! Your {move} offers the {sacPiece}, but if they play {accept}, {sacOutcome}.
- `brilliant.e.03` [opponent] That's an impressive idea from your opponent. If you accept the {sacPiece} with {accept}, {sacOutcome}.

**Analytical**
- `brilliant.a.01` [shared] The offer of the {sacPiece} with {move} is sound: after {accept}, {sacOutcome}.
- `brilliant.a.02` [shared] The material offer on {sacSquare} with {move} is sound against {accept}: {sacOutcome}.

**Uninterested**
- `brilliant.u.01` [shared] {move} offers the {sacPiece} for {sacBenefit}.

### `great` · Great

**Eligibility:** Displayed Great. Verify the concrete played mechanism and, for comparison variants, the inferior legal alternative. Route verified uniqueness pools first. Do not infer uniqueness from grade.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `great.e.01` [shared] {move} is a particularly important find: {playedReason}. Compare {badAlternative}, which allows {badOutcome}.
- `great.e.02` [shared] {move} deserves that Great label. The key detail: {playedReason}.

**Analytical**
- `great.a.01` [shared] {move} achieves {playedGoal}; {badAlternative} fails because {badReason}.

**Uninterested**
- `great.u.01` [shared] {move} achieves {playedGoal}.

### `best` · Best

**Eligibility:** The played move matches the top choice or is effectively tied with it.
**Inherited detector hint (not implementation proof):** Best. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `best.e.01` [shared] Good choice. {move} {playedAction}; {playedReason}.
- `best.e.02` [shared] {move} {boardAction}. The engine agrees with that choice.
- `best.e.03` [shared] {move} {boardAction}. Good, keep going.

**Analytical**
- `best.a.01` [shared] {move} {playedAction}. {playedReason}.
- `best.a.02` [shared] {move} {boardAction}; among the highest-ranked candidates in the current search.

**Uninterested**
- `best.u.01` [shared] {move} {playedAction}.
- `best.u.02` [shared] Yep. {move} is accurate.

### `excellent` · Excellent

**Eligibility:** A strong move with only a small gap to the preferred option.
**Inherited detector hint (not implementation proof):** Excellent. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `excellent.e.01` [shared] {move} {playedAction}, and it works well. {best} has a small edge because {bestReason}.
- `excellent.e.02` [shared] {move} {boardAction}. {best} is marginally preferred at {bestEval} versus {eval}, not a major correction.

**Analytical**
- `excellent.a.01` [shared] {move} {playedAction}; {best} is marginally stronger because {bestReason}.

**Uninterested**
- `excellent.u.01` [shared] {move} is close to {best}.
- `excellent.u.02` [shared] Close enough. {move}.

### `good` · Good

**Eligibility:** A playable move with a modest cost.
**Inherited detector hint (not implementation proof):** Good. **Evidence:** line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `good.e.01` [shared] {move} {playedAction}. Playable, but {best} would {bestBenefit}.
- `good.e.02` [shared] {move} {boardAction}. The engine prefers {best}, which would {bestBenefit}.

**Analytical**
- `good.a.01` [shared] {move} achieves {playedGoal}, although {best} would {bestBenefit}.

**Uninterested**
- `good.u.01` [shared] {move} is playable; {best} is stronger.
- `good.u.02` [shared] {move} is playable. Moving on.

### `book` · Book

**Eligibility:** The move matches a recognised opening-book position and entry.
**Inherited detector hint (not implementation proof):** Book. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `book.e.01` [shared] {move} {playedAction}. That's a familiar step in the {opening}.
- `book.e.02` [shared] {move} {boardAction}; still in {opening} theory.

**Analytical**
- `book.a.01` [shared] {move} is a recognised move in the {opening}; it {playedAction}.
- `book.a.02` [shared] {move} matches the book entry for {opening}.

**Uninterested**
- `book.u.01` [shared] {move}: {opening} theory.
- `book.u.02` [shared] Still book. {move}.

### `forced` · Forced

**Eligibility:** The mover had exactly one legal choice.
**Inherited detector hint (not implementation proof):** Forced. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `forced.e.01` [shared; H] Well, the board has made this one easy. {move} is the only legal move.
- `forced.e.02` [shared; H] {move}. One legal move. Not much of a multiple-choice question.

**Analytical**
- `forced.a.01` [shared] {move} is the sole legal move in the position.
- `forced.a.02` [shared] The legal move generator returns only {move}.

**Uninterested**
- `forced.u.01` [shared] Only legal move: {move}.
- `forced.u.02` [shared] {move}. No choice.

### `inaccuracy` · Inaccuracy

**Eligibility:** The move gives up a modest edge and there is a meaningful better option.
**Inherited detector hint (not implementation proof):** Inaccuracy. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `inaccuracy.e.01` [shared] {move} {playedAction}, but {reply} {replyAction}. {best} would {bestBenefit}.

**Analytical**
- `inaccuracy.a.01` [shared] After {move}, {reply} {replyAction}; {best} would {bestBenefit}.

**Uninterested**
- `inaccuracy.u.01` [shared] {best} is a little better than {move}.

### `mistake` · Mistake

**Eligibility:** The grade shows a meaningful loss with a verified reason or reply.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `mistake.e.01` [shared] The problem with {move} is {reply}: {replyReason}. {best} would {bestBenefit}.

**Analytical**
- `mistake.a.01` [shared] {move} permits {reply}, after which {replyOutcome}. {best} avoids this by {bestMethod}.

**Uninterested**
- `mistake.u.01` [shared] {move} allows {reply}.

### `miss` · Miss

**Eligibility:** Displayed grade Miss and a verified significant opportunity for the mover was overlooked; may be win, draw or material resource. Do not assume every Miss loses a win.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `miss.e.01` [shared] There was something better than {move}: {best} would {bestBenefit}. Look at {bestLine}.
- `miss.e.02` [your] Before {move}, you could have played {best} to {bestBenefit}. That is the opportunity to practise finding.
- `miss.e.03` [opponent] They missed {best}, which would {bestBenefit}. {move} leaves that resource unused.

**Analytical**
- `miss.a.01` [shared] {best} would {bestBenefit}, as shown by {bestLine}; {move} misses that resource.

**Uninterested**
- `miss.u.01` [shared] Missed {best}: {bestBenefit}.

### `blunder` · Blunder

**Eligibility:** The move causes a major drop in the position.
**Inherited detector hint (not implementation proof):** Blunder. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `blunder.e.01` [shared] Careful with {move}. {reply} {replyAction}, and {replyOutcome}. {best} would {bestBenefit}.
- `blunder.e.02` [your] {move} lets them play {reply}, and {replyOutcome}. Look at {best} instead: it would {bestBenefit}.
- `blunder.e.03` [opponent] Their move {move} gives you {reply}. In the checked line, {replyOutcome}.

**Analytical**
- `blunder.a.01` [shared] {move} permits {reply}, which {replyAction}; {replyOutcome}. The stronger alternative is {best}.
- `blunder.a.02` [shared] The major evaluation loss after {move} is explained by {reply}: {replyOutcome}.

**Uninterested**
- `blunder.u.01` [shared] {move} allows {reply}: {replyOutcome}.

### `catastrophe` · Catastrophe

**Eligibility:** A roughly equal position conceded mate in one to three and the opponent converted in time.
**Inherited detector hint (not implementation proof):** Catastrophe. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `catastrophe.e.01` [shared] {move} was the turning point. The position was level, but it allowed {otherColor} a forced mate in {afterMateDistance}, starting with {reply}. The game finished with {finalMove}.
- `catastrophe.e.02` [shared] {move} allowed mate in {afterMateDistance} from a roughly level position. The recorded continuation {actualFinishLine} confirms it. The critical detail was {replyReason}.

**Analytical**
- `catastrophe.a.01` [shared] {move} changes the position from approximately equal to forced mate for {otherColor} in {afterMateDistance}. The recorded finish was {actualFinishLine}.

**Uninterested**
- `catastrophe.u.01` [shared] {move} conceded mate in {afterMateDistance}; it was converted.

### `pending` · Pending

**Eligibility:** The move has yet to be reviewed.
**Inherited detector hint (not implementation proof):** Pending. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `pending.e.01` [shared] {move} is on the board; its review is not ready.

**Analytical**
- `pending.a.01` [shared] Analysis for {move} is incomplete.

**Uninterested**
- `pending.u.01` [shared] {move}: pending.

### `unrated` · Unrated

**Eligibility:** The search did not produce a reliable comparison.
**Inherited detector hint (not implementation proof):** Unrated. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `unrated.e.01` [shared] {move} {boardAction}. The search hasn't given us a reliable verdict.

**Analytical**
- `unrated.a.01` [shared] {move} {boardAction}; no reliable classification is available.

**Uninterested**
- `unrated.u.01` [shared] {move}: unclassified.

## 2. Choosing a line

### `near-tie` · Two moves effectively tied

**Eligibility:** Two distinct legal moves {move} and {best}, comparable and stable scores effectively tied. Do not use if the best SAN equals the played SAN.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `near-tie.e.01` [shared] {move} would {playedBenefit}; {best} would {bestBenefit}. The search finds little difference in strength.
- `near-tie.e.02` [shared] The practical difference between {move} and {best} is the plan: {playedReason}. {best} instead would {bestBenefit}. Neither is meaningfully stronger in the current search.
- `near-tie.e.03` [shared] {move} and {best} are effectively tied at {eval} and {bestEval}; the search hasn't confirmed a meaningful improvement.

**Analytical**
- `near-tie.a.01` [shared] {move} achieves {playedGoal}, whereas {best} achieves {bestGoal}; their evaluations are effectively tied.
- `near-tie.a.02` [shared] {move} ({eval}) and {best} ({bestEval}) are effectively tied; the respective benefits are {playedGoal} and {bestGoal}.

**Uninterested**
- `near-tie.u.01` [shared] {move} and {best} are similarly strong.
- `near-tie.u.02` [shared] {move} or {best}. Same strength.

### `better-plan` · The alternative improves the plan

**Eligibility:** The preferred move has an independently verified purpose.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `better-plan.e.01` [shared] {move} {playedAction}, but look at {best}: it would {bestBenefit}.

**Analytical**
- `better-plan.a.01` [shared] {move} achieves {playedGoal}; {best} improves on it by {bestMethod}.

**Uninterested**
- `better-plan.u.01` [shared] {best} would {bestBenefit}.

### `evaluation-only` · The engine prefers another move

**Eligibility:** Both scores are available but a concrete mechanism has yet to be identified.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `evaluation-only.e.01` [shared] The search prefers {best} ({bestEval}) to {move} ({eval}). Compare {playedLine} with {bestLine}; the precise reason for the gap isn't established.

**Analytical**
- `evaluation-only.a.01` [shared] Mover-relative scores: {move} {eval}, {best} {bestEval}. The concrete cause has not been established.

**Uninterested**
- `evaluation-only.u.01` [shared] {best} {bestEval}; {move} {eval}.

### `opponent-reply` · A tactical reply swings the line

**Eligibility:** The best reply has a detected tactic and the played move incurred a meaningful loss.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `opponent-reply.e.01` [shared] Look one move beyond {move}: {reply} {replyAction}. That's where the trouble starts.

**Analytical**
- `opponent-reply.a.01` [shared] After {move}, {reply} {replyAction}; {replyOutcome}.

**Uninterested**
- `opponent-reply.u.01` [shared] {reply} is the key reply to {move}.

### `best-preview` · Preview of the engine move

**Eligibility:** The user is viewing the candidate line instead of the recorded move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `best-preview.e.01` [shared] Try {best} instead of {move}. It would {bestBenefit}; the sample line is {bestLine}.

**Analytical**
- `best-preview.a.01` [shared] Alternative to {move}: {best}, followed in the analysed branch by {bestLine}.

**Uninterested**
- `best-preview.u.01` [shared] Preview: {best}, not {move}.

### `quiet-no-proof` · Quiet position with no clear tactic

**Eligibility:** The score is available but there is no specific idea to assert.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `quiet-no-proof.e.01` [shared] {move} {boardAction}. The mover-relative evaluation is {eval}.

**Analytical**
- `quiet-no-proof.a.01` [shared] {move} {boardAction}; mover-relative evaluation {eval}. No concrete tactical explanation is confirmed.

**Uninterested**
- `quiet-no-proof.u.01` [shared] {move} {boardAction}.

### `forcing-order` · The order of moves changes the result

**Eligibility:** Verify that the same moves in reverse order lose the chance.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `forcing-order.e.01` [shared] Same idea, wrong order. {best} needs to come first; playing {move} first allows {reply}, which {replyAction}.

**Analytical**
- `forcing-order.a.01` [shared] The preferred order begins with {best}; the played order permits {reply} to {replyBenefit}.

**Uninterested**
- `forcing-order.u.01` [shared] {best} first; {move} allows {reply}.

### `only-holds` · Only one move keeps the game level

**Eligibility:** Exactly one legal move preserves equal/drawing outcome and all other legal moves worsen it; selected move or alternative must be bound explicitly. Do not imply played move is that move unless it is. Require at least two legal moves; if the played move is not best, do not praise it.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `only-holds.e.01` [shared] There are other legal moves, but only {best} holds equality: {bestReason}.
- `only-holds.e.02` [shared] {best} is the only move that keeps equality. The checked line is {bestLine}.

**Analytical**
- `only-holds.a.01` [shared] Only {best} preserves equality across the checked legal alternatives; {bestReason}.
- `only-holds.a.02` [shared] Only {best} retains equality in the verified legal set; sample line {bestLine}.

**Uninterested**
- `only-holds.u.01` [shared] Only {best} holds equality.

### `only-wins` · Only one move keeps a winning position

**Eligibility:** Exactly one legal move preserves winning outcome; verify all alternatives, bind selected/alternative branch explicitly. Require at least two legal moves.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `only-wins.e.01` [shared; H] The winning edge has a rather narrow doorway: {best}. {bestReason}.
- `only-wins.e.02` [shared] {best} is the only move retaining the winning evaluation. The line to study is {bestLine}.

**Analytical**
- `only-wins.a.01` [shared] Only {best} retains the winning evaluation; {bestReason}.
- `only-wins.a.02` [shared] Only {best} preserves the winning band in the verified candidate set; {bestLine}.

**Uninterested**
- `only-wins.u.01` [shared] Only {best} keeps the winning edge.

### `bait` · An attractive move has a refutation

**Eligibility:** Check the specific tempting move and the reply that refutes it.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `bait.e.01` [shared] {badAlternative} looks inviting until {refutation}: {badOutcome}.

**Analytical**
- `bait.a.01` [shared] The legal candidate {badAlternative} fails to {refutation}, after which {badOutcome}.

**Uninterested**
- `bait.u.01` [shared] {badAlternative} runs into {refutation}.

## 3. Mate and draw

### `mate-delivered` · Checkmate delivered

**Eligibility:** The board is checkmate after the played move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `mate-delivered.e.01` [shared] Checkmate with {move}! {mateGeometry}. That's the game.
- `mate-delivered.e.02` [your] And there it is! Your move, {move}, is checkmate. {mateGeometry}. Well finished.
- `mate-delivered.e.03` [opponent] That's the finish: {move} is checkmate against you. {mateGeometry}. The arrangement is worth recognising next time.
- `mate-delivered.e.04` [shared] {move}. Checkmate; the king on {kingSquare} has no legal escape, capture or block.

**Analytical**
- `mate-delivered.a.01` [shared] {move} delivers checkmate: {mateGeometry}.
- `mate-delivered.a.02` [your] Your {move} checkmates {otherColor}: {mateGeometry}.
- `mate-delivered.a.03` [opponent] Your opponent checkmates with {move}: {mateGeometry}.
- `mate-delivered.a.04` [shared] {move} is checkmate; no legal response exists.

**Uninterested**
- `mate-delivered.u.01` [shared] {move}. Checkmate.
- `mate-delivered.u.02` [your] You finish with {move}. Checkmate.
- `mate-delivered.u.03` [opponent] They checkmate you with {move}.
- `mate-delivered.u.04` [shared] {move}. Game over.

### `mate-continues` · Mate kept on schedule

**Eligibility:** Selected attacker move keeps forced mate and remains on shortest verified schedule after accounting for consumed ply; includes Catastrophe conversion sequence and ordinary mating endgames. Not final mate.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `mate-continues.e.01` [shared] {move} {playedAction}, keeping the forced mate on schedule. {nextMateIdea}.
- `mate-continues.e.02` [your] You're keeping the mate intact with {move}. It {playedAction}.
- `mate-continues.e.03` [opponent] They keep the forced mate against you with {move}, which {playedAction}.

**Analytical**
- `mate-continues.a.01` [shared] {move} maintains the shortest verified mate; {nextMateIdea}.

**Uninterested**
- `mate-continues.u.01` [shared] {move} keeps the forced mate.
- `mate-continues.u.02` [shared] {move}. Mate is still there.

### `mate-finish` · Checkmate in a confirmed sequence

**Eligibility:** Actual checkmate completes the previously verified mating sequence on schedule. Great grade only if the independent classifier awards it; the final board event remains eligible under any grade.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Excited, warm, or quietly appreciative. **Status:** Production or limited evidence.

**Enthusiastic**
- `mate-finish.e.01` [shared] And there's the finish: {move}! {mateGeometry}.

**Analytical**
- `mate-finish.a.01` [shared] {move} completes the verified mating sequence: {mateGeometry}.

**Uninterested**
- `mate-finish.u.01` [shared] {move} completes the mate.

### `mate-forced` · A forced mate was found

**Eligibility:** Played move preserves or creates a verified positive mate score for mover; distance measured from resulting position for correct side to move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `mate-forced.e.01` [shared] {move} gives {moverColor} a forced finish. The sample line is {playedLine}.

**Analytical**
- `mate-forced.a.01` [shared] After {move}, the search establishes forced mate for {moverColor}; {playedLine} is one continuation.

**Uninterested**
- `mate-forced.u.01` [shared] {move} retains forced mate.

### `mate-allowed` · A forced mate is available to the opponent

**Eligibility:** The opponent has a verified mate after the played move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `mate-allowed.e.01` [shared] {move} allows a forced mate, starting with {reply}. {replyReason}.
- `mate-allowed.e.02` [your] Careful: your move {move} gives them mate in {afterMateDistance}. It starts with {reply}; {replyReason}.
- `mate-allowed.e.03` [opponent] Their move {move} gives you mate in {afterMateDistance}. Start the calculation with {reply}.

**Analytical**
- `mate-allowed.a.01` [shared] After {move}, {otherColor} can force mate in {afterMateDistance}, beginning with {reply}.

**Uninterested**
- `mate-allowed.u.01` [shared] {move} allows mate in {afterMateDistance}.

### `missed-mate` · A forced mate was available but missed

**Eligibility:** The preferred line forces mate and the played move drops the chance.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `missed-mate.e.01` [shared] The finish was there with {best}: {bestLine}. After {move}, that mate is no longer established.
- `missed-mate.e.02` [your] You had a forced mate with {best}. {bestLine} is the line to study, because {move} lets the mate slip.
- `missed-mate.e.03` [opponent] They missed the mate against you with {best}. After {move}, that forced finish is no longer established.

**Analytical**
- `missed-mate.a.01` [shared] {best} forces mate in {rootMateDistance}; {move} loses the verified mating route.

**Uninterested**
- `missed-mate.u.01` [shared] {move} misses mate with {best}.

### `back-rank` · Back-rank mate detail

**Eligibility:** Selected move actually delivers back-rank mate; victim king confined on home rank by own pawns/pieces and controlled escapes. If only a threat, use mate-net or mate-allowed.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `back-rank.e.01` [shared] {move} is back-rank mate. The king on {kingSquare} cannot escape past {ownBlockers}; {checker} closes the rank.

**Analytical**
- `back-rank.a.01` [shared] {move} delivers back-rank mate: {checker} checks along rank {rank}, with {ownBlockers} blocking escape.

**Uninterested**
- `back-rank.u.01` [shared] {move}: back-rank mate.

### `stalemate` · Stalemate

**Eligibility:** The other side is out of legal moves and is outside check.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `stalemate.e.01` [shared] {move} ends the game, but not by checkmate. {otherColor} has no legal move and the king on {kingSquare} isn't in check.

**Analytical**
- `stalemate.a.01` [shared] After {move}, {otherColor} has zero legal moves and is not in check. Stalemate.

**Uninterested**
- `stalemate.u.01` [shared] {move}: stalemate. Draw.

### `board-draw` · Other drawn board outcome

**Eligibility:** Use the verified board rule or known draw reason.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `board-draw.e.01` [shared] That ends the game: {drawRule}. {drawEvidence}.

**Analytical**
- `board-draw.a.01` [shared] The game ends drawn after {move} under {drawRule}; {drawEvidence}.

**Uninterested**
- `board-draw.u.01` [shared] {move}: draw by {drawRule}.

### `missed-conversion` · A forced mate was allowed but the attacker let it slip

**Eligibility:** Selected attacker move drops previously verified forced mate. If mate remains forced and only distance grows, use mate-delayed. Do not assert the win vanished without proof.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `missed-conversion.e.01` [shared] {move} drops the forced finish that {best} retained. Compare {bestLine}; the game may still be winnable.

**Analytical**
- `missed-conversion.a.01` [shared] {best} retains a verified mate; after {move} that mate is no longer established.

**Uninterested**
- `missed-conversion.u.01` [shared] {move} loses the verified mate route.

### `perpetual` · Perpetual check

**Eligibility:** Verify a repeatable checking cycle and no way to escape without worsening the result.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `perpetual.e.01` [shared] The checks after {move} keep returning to {cycleSquare}. The verified cycle {cycleLine} gives {moverColor} a draw.

**Analytical**
- `perpetual.a.01` [shared] {move} enables perpetual check through {cycleLine}; the drawing outcome is supported against best defence.

**Uninterested**
- `perpetual.u.01` [shared] {move} secures a drawing perpetual.

### `draw-to-win` · A drawn position suddenly becomes winning

**Eligibility:** Selected mover makes an error in a level position that gives the non-mover a verified winning chance; use the mover-relative post-move score and correct branch. Do not describe the chance as already converted.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `draw-to-win.e.01` [shared] {move} changes everything: {reply} would {replyBenefit}, giving {otherColor} a winning edge.

**Analytical**
- `draw-to-win.a.01` [shared] {move} turns an approximately equal position into a winning evaluation for {otherColor}; {reply} would {replyBenefit}.

**Uninterested**
- `draw-to-win.u.01` [shared] {move} gives {otherColor} a winning chance.

### `win-to-draw` · A winning position slips to a draw

**Eligibility:** Verify the position was winning and the reply establishes a draw.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `win-to-draw.e.01` [shared] {move} lets the win slip. {reply} would {replyBenefit}; {best} would have kept the advantage.

**Analytical**
- `win-to-draw.a.01` [shared] The winning evaluation drops to equality after {move}; {reply} would {replyBenefit}.

**Uninterested**
- `win-to-draw.u.01` [shared] {move} gives up the winning edge.

### `mate-net` · A move constricts a king before mate is forced

**Eligibility:** Verify escape squares newly covered by mover and do not claim forced mate unless separately proven.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `mate-net.e.01` [shared] {move} covers {escapeSquares}. The king on {kingSquare} is running short of room, although mate isn't proved by this alone.

**Analytical**
- `mate-net.a.01` [shared] {move} newly controls {escapeSquares}, restricting the king on {kingSquare}.

**Uninterested**
- `mate-net.u.01` [shared] {move} restricts the king's escapes.

### `smothered-mate` · Smothered mate

**Eligibility:** Confirm a knight delivers mate and the victim's own pieces block its escapes.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `smothered-mate.e.01` [shared] {move}! The knight checks {kingSquare}, and the king's own {ownBlockers} occupy its escapes. Smothered mate.

**Analytical**
- `smothered-mate.a.01` [shared] {move} delivers smothered mate: knight check on {kingSquare}, with escapes occupied by {ownBlockers}.

**Uninterested**
- `smothered-mate.u.01` [shared] {move}: smothered mate.

### `ladder-mate` · Ladder mate

**Eligibility:** Confirm two long-range pieces take turns cutting off ranks or files.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `ladder-mate.e.01` [shared] {move} finishes the ladder. {matingPieceA} and {matingPieceB} have cut off the king's ranks or files in turn.

**Analytical**
- `ladder-mate.a.01` [shared] The mating sequence {actualFinishLine} uses {matingPieceA} and {matingPieceB} to restrict the king on successive lines.

**Uninterested**
- `ladder-mate.u.01` [shared] {move}: ladder mate.

## 4. Tactics and material

### `fork` · Fork

**Eligibility:** The moving piece attacks two named targets in the resulting position.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `fork.e.01` [shared] {move} puts the {movingPiece} on {dest}, attacking {targetA} and {targetB} at once. Look for the best defence before counting material.
- `fork.e.02` [your] Good spot. Your {movingPiece} on {dest} attacks {targetA} and {targetB} with {move}.
- `fork.e.03` [opponent] Their move {move} forks {targetA} and {targetB}. Check whether you have a way to deal with both threats.

**Analytical**
- `fork.a.01` [shared] After {move}, the {movingPiece} on {dest} simultaneously attacks {targetA} and {targetB}.

**Uninterested**
- `fork.u.01` [shared] {move} forks {targetA} and {targetB}.

### `check-fork` · Fork with check

**Eligibility:** The mover checks the king while attacking a valuable piece.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `check-fork.e.01` [shared] {move} checks the king and attacks {target}. The check needs an answer before that second threat can be addressed.

**Analytical**
- `check-fork.a.01` [shared] {move} gives check and simultaneously attacks {target}.

**Uninterested**
- `check-fork.u.01` [shared] {move}: check and attack on {target}.

### `pin` · Absolute pin

**Eligibility:** The piece is lined up in front of its king.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `pin.e.01` [shared] {move} pins {target} to the king on {kingSquare} along {ray}. Moving off that line would expose the king.

**Analytical**
- `pin.a.01` [shared] After {move}, {target} is absolutely pinned to the king on {kingSquare} along {ray}.

**Uninterested**
- `pin.u.01` [shared] {move} pins {target} to the king.

### `skewer` · Skewer

**Eligibility:** The move checks a king with another valuable target behind it.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `skewer.e.01` [shared] {move} checks along {ray}; {target} is behind the king. If {reply}, {followup} wins the target.

**Analytical**
- `skewer.a.01` [shared] {move} creates a skewer along {ray}: after {reply}, {followup} wins {target}.

**Uninterested**
- `skewer.u.01` [shared] {move} skewers the king and {target}.

### `discovered-attack` · Discovered attack

**Eligibility:** Moving one piece uncovers a previously blocked line to a target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `discovered-attack.e.01` [shared] The clever part of {move} is what doesn't move. The {movingPiece} leaves {from}, uncovering {sliderPiece}'s attack on {target}.

**Analytical**
- `discovered-attack.a.01` [shared] {move} clears {ray}, revealing an attack by {sliderPiece} on {target}.

**Uninterested**
- `discovered-attack.u.01` [shared] {move} uncovers an attack on {target}.

### `discovered-check` · Discovered check

**Eligibility:** Moving one piece uncovers a previously blocked line to the king.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `discovered-check.e.01` [shared] {move} clears {ray}; {sliderPiece} now checks the king.

**Analytical**
- `discovered-check.a.01` [shared] {move} reveals a check by {sliderPiece} along {ray}.

**Uninterested**
- `discovered-check.u.01` [shared] {move}: discovered check.

### `loose-piece` · Loose piece captured

**Eligibility:** The moved piece captures a minor piece or greater, with no immediate recapture on its square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `loose-piece.e.01` [shared] {move} picks up {capturedTarget} on {dest}. There is no immediate legal recapture on that square.

**Analytical**
- `loose-piece.a.01` [shared] {move} captures {capturedTarget} on {dest}; no immediate legal recapture is available.

**Uninterested**
- `loose-piece.u.01` [shared] {move} takes {capturedTarget}.

### `tempo` · Attacking a more valuable piece

**Eligibility:** The moved piece creates a new direct threat against the named target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `tempo.e.01` [shared] {move} attacks {target} from {dest}. If the target moves, {followup} is the useful continuation.

**Analytical**
- `tempo.a.01` [shared] {move} creates a new attack on {target} from {dest}; {reply} is one response.

**Uninterested**
- `tempo.u.01` [shared] {move} attacks {target}.

### `simple-capture` · Straight capture

**Eligibility:** The move captured a named piece but no stronger tactical claim is available.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `simple-capture.e.01` [shared] {move} takes {capturedTarget} on {captureSquare}.
- `simple-capture.e.02` [shared] {move} takes {capturedTarget} on {captureSquare}. Just a capture; the net result depends on the continuation.

**Analytical**
- `simple-capture.a.01` [shared] {move} captures {capturedTarget} on {captureSquare}.
- `simple-capture.a.02` [shared] Captured piece: {capturedTarget} on {captureSquare}, by {move}.

**Uninterested**
- `simple-capture.u.01` [shared] {move} takes {capturedTarget}.

### `sacrifice-accepted` · Sacrifice has a concrete follow-up

**Eligibility:** The selected move offers material; a credible legal accepting branch is verified and compensation has been established. Do not claim acceptance was played unless independently recorded.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `sacrifice-accepted.e.01` [shared] The point of {move} becomes clear if the offer is accepted with {accept}: {sacOutcome}.

**Analytical**
- `sacrifice-accepted.a.01` [shared] After {move}, acceptance with {accept} leads to {sacOutcome}.

**Uninterested**
- `sacrifice-accepted.u.01` [shared] {move} offers material for {sacBenefit}.

### `sacrifice-exposed` · Sacrifice exposes a different piece

**Eligibility:** The sacrificed piece is exposed by the move and taken on a different square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `sacrifice-exposed.e.01` [shared] {move} leaves {victim} on {victimSquare} available, but if the opponent plays {accept}, {sacOutcome}.

**Analytical**
- `sacrifice-exposed.a.01` [shared] {move} exposes {victim} on {victimSquare}; after {accept}, {sacOutcome}.

**Uninterested**
- `sacrifice-exposed.u.01` [shared] {move} offers {victim} for {sacBenefit}.

### `sacrifice-checks` · Sacrifice creates a sequence of checks

**Eligibility:** The accepted line contains multiple verified checks.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `sacrifice-checks.e.01` [shared] {move} offers the {sacPiece}. If {accept}, the checks {checks} are the point: {sacOutcome}.

**Analytical**
- `sacrifice-checks.a.01` [shared] The offer with {move} is justified in the accepted line by {checkSequence}; {sacOutcome}.

**Uninterested**
- `sacrifice-checks.u.01` [shared] {move} offers material for forcing checks.

### `material-loss` · The reply wins material

**Eligibility:** A verified line shows a meaningful net material loss over a shared comparison horizon.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `material-loss.e.01` [shared] {move} allows {reply}. Follow {playedLine}: the net loss is {netMaterialLabel}, not just the first capture.

**Analytical**
- `material-loss.a.01` [shared] After {move}, {playedLine} leaves {moverColor} down {netMaterialLabel} relative to the baseline.

**Uninterested**
- `material-loss.u.01` [shared] {move} permits a loss of {netMaterialLabel}.

### `recapture-still-loses` · The recapture fails to recover material

**Eligibility:** A recapture occurs on the same square but the line still loses material.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `recapture-still-loses.e.01` [shared] Taking back isn't enough here. After {move}, {playedLine} still costs {netMaterialLabel}.

**Analytical**
- `recapture-still-loses.a.01` [shared] The recapture {move} does not restore material balance; {playedLine} leaves a net loss of {netMaterialLabel}.

**Uninterested**
- `recapture-still-loses.u.01` [shared] {move} still loses {netMaterialLabel}.

### `trade-then-loses` · An equal trade precedes a real loss

**Eligibility:** Queens exchange evenly and a later capture causes the loss.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Production or limited evidence.

**Enthusiastic**
- `trade-then-loses.e.01` [shared] The queen exchange itself is even. The real cost of {move} appears later: {lossMove} takes {lossTarget}.

**Analytical**
- `trade-then-loses.a.01` [shared] After the equal queen trade, {playedLine} leads to {lossMove}, losing {lossTarget}.

**Uninterested**
- `trade-then-loses.u.01` [shared] The trade is even; {lossMove} loses {lossTarget}.

### `material-gain` · The line wins material

**Eligibility:** The engine's continuation ends ahead by at least two material points over the measured horizon.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `material-gain.e.01` [shared] {move} starts a line that wins {netMaterialLabel}: {playedLine}. Count through the recaptures, not just the first move.

**Analytical**
- `material-gain.a.01` [shared] The continuation {playedLine} after {move} yields a net gain of {netMaterialLabel}.

**Uninterested**
- `material-gain.u.01` [shared] {move} wins {netMaterialLabel} in the line.

### `equivalent-trade` · The pieces trade evenly

**Eligibility:** The capture and recapture balance out, with no meaningful material swing in the checked line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `equivalent-trade.e.01` [shared] {move} takes {capturedTarget}; {reply} takes back. The checked exchange is even in material.

**Analytical**
- `equivalent-trade.a.01` [shared] The exchange {move}, {reply} produces no net material change in the verified line.

**Uninterested**
- `equivalent-trade.u.01` [shared] {move}: even exchange.

### `hanging-piece` · A move leaves a piece hanging

**Eligibility:** Verify a legal profitable capture after the move and rule out compensation.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `hanging-piece.e.01` [shared] {move} leaves {victim} on {victimSquare} vulnerable to {captureReply}. That is a profitable capture, not just a threat on paper.

**Analytical**
- `hanging-piece.a.01` [shared] After {move}, {captureReply} wins {victim} on {victimSquare} without sufficient compensation.

**Uninterested**
- `hanging-piece.u.01` [shared] {move} hangs {victim} to {captureReply}.

### `defender-removed` · Remove the defender

**Eligibility:** Identify the defender, target and winning follow-up.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `defender-removed.e.01` [shared] {move} removes {defender} from the picture. That frees {followup} against {target}.

**Analytical**
- `defender-removed.a.01` [shared] {move} eliminates {defender}, the defender of {target}; {followup} wins the target in the checked line.

**Uninterested**
- `defender-removed.u.01` [shared] {move} removes the defender of {target}.

### `deflection` · Deflect a defender

**Eligibility:** Verify a forced or strong reply moves a defender away from its job.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `deflection.e.01` [shared] {move} draws {defender} away from {target}. In the line {playedLine}, that defensive job is left undone.

**Analytical**
- `deflection.a.01` [shared] The sequence {playedLine} following {move} deflects {defender} from the defence of {target}.

**Uninterested**
- `deflection.u.01` [shared] {move} deflects the defender of {target}.

### `decoy` · Lure a piece onto a square

**Eligibility:** Verify that the response places the piece on the tactical target square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `decoy.e.01` [shared] {move} invites {reply}, putting {target} on {targetSquare}. That's where {followup} becomes possible.

**Analytical**
- `decoy.a.01` [shared] In the continuation {playedLine}, {move} decoys {target} to {targetSquare}, enabling {followup}.

**Uninterested**
- `decoy.u.01` [shared] {move} lures {target} toward {targetSquare}.

### `overloaded-defender` · A defender has two incompatible jobs

**Eligibility:** Verify each defensive job and the line where one must be abandoned.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `overloaded-defender.e.01` [shared] {defender} has two jobs, guarding {targetA} and {targetB}. {move} exploits that conflict: {playedLine}.

**Analytical**
- `overloaded-defender.a.01` [shared] {move} exploits an overload of {defender}; the line {playedLine} demonstrates incompatible defensive obligations.

**Uninterested**
- `overloaded-defender.u.01` [shared] {move} overloads {defender}.

### `interference` · Interfere with a line of defence

**Eligibility:** Verify that the move blocks a defender from reaching the target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `interference.e.01` [shared] {move} puts the {movingPiece} on {dest}, cutting {defender} off from {target}.

**Analytical**
- `interference.a.01` [shared] {move} interferes with the defensive ray from {defender} to {target} via {dest}.

**Uninterested**
- `interference.u.01` [shared] {move} cuts off the defence of {target}.

### `zwischenzug` · An in-between move

**Eligibility:** Verify an inserted forcing move improves the line before an expected recapture.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `zwischenzug.e.01` [shared] Before taking back, {move} inserts a stronger move. The continuation {playedLine} explains why the order matters.

**Analytical**
- `zwischenzug.a.01` [shared] {move} is an intermediate move before the expected recapture {expectedRecapture}; {playedLine} improves the result.

**Uninterested**
- `zwischenzug.u.01` [shared] {move} comes before {expectedRecapture}.

### `trapped-piece` · A trapped piece

**Eligibility:** Check all relevant retreats and whether material is lost in the verified line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `trapped-piece.e.01` [shared] {move} leaves {target} short of safe retreats. {playedLine} shows how the piece is won.

**Analytical**
- `trapped-piece.a.01` [shared] After {move}, checked retreats of {target} fail; {playedLine} demonstrates the material gain.

**Uninterested**
- `trapped-piece.u.01` [shared] {move} traps {target}.

### `double-check` · Double check

**Eligibility:** Verify two distinct checkers after a legal move; all legal evasions must be king moves (or there are none if checkmate).
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `double-check.e.01` [shared] {move} gives check with both {checkerA} and {checkerB}. The king itself has to move.

**Analytical**
- `double-check.a.01` [shared] After {move}, {checkerA} and {checkerB} give simultaneous check; only a king move can evade it.

**Uninterested**
- `double-check.u.01` [shared] {move}: double check.

### `clearance` · Clear a square for a piece

**Eligibility:** Verify the destination is freed and occupied by a later tactical move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `clearance.e.01` [shared] {move} frees {from} for {followup}. The point is the square left behind, not just the destination.

**Analytical**
- `clearance.a.01` [shared] {move} vacates {from}; the continuation {playedLine} uses that square for {followup}.

**Uninterested**
- `clearance.u.01` [shared] {move} clears {from} for {followup}.

### `x-ray` · Pressure through a piece

**Eligibility:** Verify an actual shared line and its resulting tactical consequence.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `x-ray.e.01` [shared] {move} lines up {sliderPiece} with {target} through {blocker}. See how {playedLine} makes that pressure useful.

**Analytical**
- `x-ray.a.01` [shared] {move} establishes x-ray pressure along {ray}; {playedLine} demonstrates its consequence.

**Uninterested**
- `x-ray.u.01` [shared] {move} creates x-ray pressure on {target}.

### `pawn-breakthrough` · Pawn breakthrough

**Eligibility:** Prove that the pawn move or sacrifice produces an unstoppable passer.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-breakthrough.e.01` [shared] {move} opens the way for the pawn on {pawnSquare}. After {playedLine}, no opposing piece can stop its verified promotion.

**Analytical**
- `pawn-breakthrough.a.01` [shared] The breakthrough {move} creates an unstoppable passed pawn on {pawnSquare}, as established by the checked promotion lines.

**Uninterested**
- `pawn-breakthrough.u.01` [shared] {move} creates an unstoppable passer.

## 5. Strategy and special moves

### `castling` · Castling connects king safety and rook activity

**Eligibility:** The move is legal castling. A claim of greater safety needs board evidence.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `castling.e.01` [shared; H] {move} puts the king on {kingDest} and the rook on {rookDest}. Two pieces sorted in one turn.
- `castling.e.02` [shared] King to {kingDest}, rook to {rookDest}. {move}: the only legal two-piece relocation in one turn.

**Analytical**
- `castling.a.01` [shared] {move} relocates the king to {kingDest} and the rook to {rookDest}.

**Uninterested**
- `castling.u.01` [shared] {move}: king and rook relocated.

### `development` · Develop a minor piece and control the centre

**Eligibility:** A knight or bishop leaves its home rank and gains verified central control.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `development.e.01` [shared] {move} brings the {movingPiece} out from {from} and adds control of {squares}. That's useful opening development.

**Analytical**
- `development.a.01` [shared] {move} develops the {movingPiece} to {dest}, gaining control of {squares}.

**Uninterested**
- `development.u.01` [shared] {move} develops the {movingPiece}.

### `pawn-centre` · Claim the centre with a pawn

**Eligibility:** A central pawn advances from home and occupies or attacks central squares.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `pawn-centre.e.01` [shared] {move} claims {dest} and controls {squares}. That's a useful way to start fighting for the centre.

**Analytical**
- `pawn-centre.a.01` [shared] The pawn advance {move} establishes central influence over {squares}.

**Uninterested**
- `pawn-centre.u.01` [shared] {move} claims central space.

### `open-file` · Rook enters an open file

**Eligibility:** The rook changes files and the new file has no pawns.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `open-file.e.01` [shared] {move} puts the rook on the open {file}-file. {rookTargetIdea}.

**Analytical**
- `open-file.a.01` [shared] The rook occupies the pawn-free {file}-file after {move}; {rookTargetIdea}.

**Uninterested**
- `open-file.u.01` [shared] {move} takes the open {file}-file.

### `passed-pawn` · Advance a passed pawn

**Eligibility:** Confirm no enemy pawn in front on the same or adjacent files.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `passed-pawn.e.01` [shared] {move} advances the passer to {dest}. No enemy pawn ahead on its own or neighbouring files can stop it directly.

**Analytical**
- `passed-pawn.a.01` [shared] The passed pawn advances to {dest} with {move}; there are no opposing pawn stoppers ahead on the same or adjacent files.

**Uninterested**
- `passed-pawn.u.01` [shared] {move} advances the passer.

### `retreat` · Move a piece out of attack

**Eligibility:** The moving piece was attacked on its original square and is outside direct attack on the new one.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `retreat.e.01` [shared] {move} gets the {movingPiece} out of attack on {from} and onto {dest}. Sometimes moving backwards is progress.

**Analytical**
- `retreat.a.01` [shared] {move} withdraws the attacked {movingPiece} from {from} to an unattacked square, {dest}.

**Uninterested**
- `retreat.u.01` [shared] {move} saves the attacked {movingPiece}.

### `promotion` · Promotion

**Eligibility:** The pawn reaches the back rank and the actual promotion piece is known.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Production or limited evidence.

**Enthusiastic**
- `promotion.e.01` [shared] {move}! The pawn on {from} becomes a {promotionPiece} on {dest}. {playedReason}.

**Analytical**
- `promotion.a.01` [shared] {move} promotes to a {promotionPiece} on {dest}; {playedReason}.

**Uninterested**
- `promotion.u.01` [shared] {move}: promotion to {promotionPiece}.

### `underpromotion` · Underpromotion is important

**Eligibility:** Verify why a queen fails or why another piece improves the line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `underpromotion.e.01` [shared] A {promotionPiece}, not a queen. With {move}, {playedReason}; queening fails because {queenPromotionFailure}.

**Analytical**
- `underpromotion.a.01` [shared] {move} is a justified underpromotion to {promotionPiece}; queen promotion fails because {queenPromotionFailure}.

**Uninterested**
- `underpromotion.u.01` [shared] {move} underpromotes for {playedGoal}.

### `en-passant` · En passant capture

**Eligibility:** Confirm the move flag and use the captured pawn's original square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `en-passant.e.01` [shared] {move} is en passant: the pawn lands on {dest}, but captures the pawn on {captureSquare}.

**Analytical**
- `en-passant.a.01` [shared] {move} legally captures en passant, removing the pawn on {captureSquare} and occupying {dest}.

**Uninterested**
- `en-passant.u.01` [shared] {move}: en passant.

### `king-safety` · An actual threat is neutralised

**Eligibility:** Compare the threatened checks or entry squares before and after the move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `king-safety.e.01` [shared] {move} takes care of {oldThreat}. The point is {playedReason}, rather than just moving the king around.

**Analytical**
- `king-safety.a.01` [shared] {move} neutralises {oldThreat} by {playedMethod}.

**Uninterested**
- `king-safety.u.01` [shared] {move} deals with {oldThreat}.

### `rook-seventh` · Rook invades the seventh rank

**Eligibility:** Verify relative rank and a concrete threat or restriction.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `rook-seventh.e.01` [shared; H] {move} gets the rook onto its seventh rank, where it attacks {target}. That's a much more useful postcode.

**Analytical**
- `rook-seventh.a.01` [shared] {move} invades the seventh rank and creates {rookThreat}.

**Uninterested**
- `rook-seventh.u.01` [shared] {move} invades the seventh rank.

### `rook-behind-pawn` · Rook supports or restrains a passed pawn from behind

**Eligibility:** Verify colour, file, relative rank and clear line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `rook-behind-pawn.e.01` [shared] {move} places the rook behind the passer on {pawnSquare}. {rookPawnRole}.

**Analytical**
- `rook-behind-pawn.a.01` [shared] After {move}, the rook on {dest} acts against or supports the passed pawn on {pawnSquare}: {rookPawnRole}.

**Uninterested**
- `rook-behind-pawn.u.01` [shared] {move} puts the rook behind the passer.

### `outpost` · Stable outpost

**Eligibility:** Verify a protected square without a realistic enemy pawn challenge.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `outpost.e.01` [shared] {move} plants the {movingPiece} on {dest}, protected by {defender}; enemy pawns have no viable way to chase it off.

**Analytical**
- `outpost.a.01` [shared] {move} occupies the supported outpost {dest}, with no realistic enemy pawn challenge.

**Uninterested**
- `outpost.u.01` [shared] {move} takes the outpost on {dest}.

### `pawn-structure` · Change the pawn structure

**Eligibility:** Verify the exact change and a concrete benefit or cost.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-structure.e.01` [shared] {move} changes the pawn structure around {square}: {structureChange}. The relevant consequence is {structureEffect}.

**Analytical**
- `pawn-structure.a.01` [shared] The structural change after {move} is {structureChange}; {structureEffect}.

**Uninterested**
- `pawn-structure.u.01` [shared] {move}: {structureChange}.

### `pawn-break` · Open or threaten a new line with a pawn

**Eligibility:** Verify which line actually opens after the credible response.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-break.e.01` [shared] {move} challenges the pawn chain at {dest}. After {reply}, {openedFeature} opens for {lineBeneficiary}.

**Analytical**
- `pawn-break.a.01` [shared] The break {move} changes the structure; the checked reply {reply} opens {openedFeature} for {lineBeneficiary}.

**Uninterested**
- `pawn-break.u.01` [shared] {move} breaks the pawn structure at {dest}.

### `prophylaxis` · Prevent an opponent's specific idea

**Eligibility:** Verify the threatened line before the move and its refutation afterwards.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `prophylaxis.e.01` [shared] {move} looks quiet, but it has a job: stopping {oldThreat}. {playedReason}.

**Analytical**
- `prophylaxis.a.01` [shared] {move} prevents the previously available threat {oldThreat} by {playedMethod}.

**Uninterested**
- `prophylaxis.u.01` [shared] {move} prevents {oldThreat}.

### `improve-worst-piece` · Improve a passive piece

**Eligibility:** Confirm measurable improvement in mobility or a named useful square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `improve-worst-piece.e.01` [shared] {move} gives the {movingPiece} something better to do. From {dest}, it can {playedBenefit}.

**Analytical**
- `improve-worst-piece.a.01` [shared] The relocation {move} improves the {movingPiece}'s activity: {mobilityChange}.

**Uninterested**
- `improve-worst-piece.u.01` [shared] {move} improves the {movingPiece}.

### `simplify` · Trade into a favourable ending

**Eligibility:** Compare the material and resulting position, rather than treating all trades as good.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `simplify.e.01` [shared] {move} heads toward {endingType}. The exchange {tradeLine} makes sense because {playedReason}.

**Analytical**
- `simplify.a.01` [shared] The exchange initiated by {move} leads to {endingType}; {endingAssessment}.

**Uninterested**
- `simplify.u.01` [shared] {move} simplifies into {endingType}.

## 6. Endgame and game summary

### `opposition` · King opposition

**Eligibility:** Verify the pawn-ending geometry and which side has the move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `opposition.e.01` [shared] {move} brings the kings into opposition: {kingPositions}. {oppositionEffect}.

**Analytical**
- `opposition.a.01` [shared] After {move}, {kingPositions}; the side to move is {otherColor}, and {oppositionEffect}.

**Uninterested**
- `opposition.u.01` [shared] {move} takes the opposition.

### `king-activity` · Join the endgame with the king

**Eligibility:** Verify the king can enter without walking into an actual tactic.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `king-activity.e.01` [shared] {move} brings the king to {dest}, where it can {playedBenefit}. In this ending, that activity matters.

**Analytical**
- `king-activity.a.01` [shared] {move} safely activates the king on {dest}; {playedReason}.

**Uninterested**
- `king-activity.u.01` [shared] {move} activates the king.

### `pawn-race` · Promotion race

**Eligibility:** Calculate legal ply order and checks. Verify who queens first and what it changes.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-race.e.01` [shared] Count the moves before pushing. {move} leads to {raceResult} in the line {playedLine}.

**Analytical**
- `pawn-race.a.01` [shared] The pawn race after {move} is determined by {raceResult}; the checked sequence is {playedLine}.

**Uninterested**
- `pawn-race.u.01` [shared] {move}: {raceResult}.

### `blockade` · Blockade a passed pawn

**Eligibility:** Verify that a specific piece establishes a sustainable block on the advance square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `blockade.e.01` [shared] {move} parks the {movingPiece} on {dest}, blocking the passed pawn on {pawnSquare}.

**Analytical**
- `blockade.a.01` [shared] {move} establishes a sustainable blockade of the passer on {pawnSquare} using the {movingPiece} on {dest}.

**Uninterested**
- `blockade.u.01` [shared] {move} blockades the passer.

### `fortress` · Hold a fortress

**Eligibility:** Use a proved defensive setup or a reliable tablebase result.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `fortress.e.01` [shared] {move} maintains the defensive setup around {square}. {fortressReason}.

**Analytical**
- `fortress.a.01` [shared] {move} preserves the verified fortress: {fortressReason}.

**Uninterested**
- `fortress.u.01` [shared] {move} maintains the fortress.

### `zugzwang` · Zugzwang

**Eligibility:** Verify that the obligation to move worsens the side's outcome.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `zugzwang.e.01` [shared; H] {move} leaves {otherColor} with the unpleasant privilege of having to move. {zugzwangReason}.

**Analytical**
- `zugzwang.a.01` [shared] After {move}, every legal move for {otherColor} worsens the verified outcome; {zugzwangReason}.

**Uninterested**
- `zugzwang.u.01` [shared] {move} creates zugzwang.

### `tablebase` · Exact endgame result

**Eligibility:** Use a legal tablebase result for the position, with applicable draw rules.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `tablebase.e.01` [shared] {move} gives a tablebase result of {tbResult}. {tbDetail}. No guesswork needed here.

**Analytical**
- `tablebase.a.01` [shared] The tablebase verifies {tbResult} after {move} under {tbRule}; {tbDetail}.

**Uninterested**
- `tablebase.u.01` [shared] {move}: tablebase {tbResult}.

### `summary-turning-point` · Review highlight with the largest competitive swing

**Eligibility:** Verified largest competitive swing from an undecided position; selected move is the swing event. Attribute mover correctly.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `summary-turning-point.e.01` [shared] The biggest competitive swing came at {numberedMove}: {playedReason}. This is the position worth revisiting.

**Analytical**
- `summary-turning-point.a.01` [shared] At {numberedMove}, the mover-relative evaluation changed from {previousEval} to {eval}; {playedReason}.

**Uninterested**
- `summary-turning-point.u.01` [shared] Turning point: {numberedMove}.

### `summary-conversion` · Winning advantage converted

**Eligibility:** Verify the lead stayed winning through the final stretch. Only state final result and winner if the game is complete and the winner is known.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `summary-conversion.e.01` [shared] From {turningMove} onward, {winnerColor} kept a winning edge. {move} closed out that stretch with {playedGoal}.

**Analytical**
- `summary-conversion.a.01` [shared] {winnerColor} retained the winning outcome band from {turningMove} through {numberedMove}; final result {result}.

**Uninterested**
- `summary-conversion.u.01` [shared] {winnerColor} converted from {turningMove}.

### `summary-comeback` · A losing position recovered

**Eligibility:** Verify which side was losing and the specific move that reversed the result. Require actual completed win for named winner.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `summary-comeback.e.01` [shared] {winnerColor} was losing before {turningMove}. The change came with {turningMove}: {turningReason}.

**Analytical**
- `summary-comeback.a.01` [shared] The comeback began at {turningMove}, when {turningReason}; the final result was {result}.

**Uninterested**
- `summary-comeback.u.01` [shared] Comeback at {turningMove}.

### `summary-repeated-theme` · Several important moments share a detected motif

**Eligibility:** Link exact move numbers and the same verified motif.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `summary-repeated-theme.e.01` [shared] Compare {move1} and {move2}: both involve {motif}, specifically {recurringReason}. That's a useful pattern to work on.

**Analytical**
- `summary-repeated-theme.a.01` [shared] The verified recurring feature at {move1} and {move2} is {motif}: {recurringReason}.

**Uninterested**
- `summary-repeated-theme.u.01` [shared] Recurring theme at {move1} and {move2}: {motif}.

## 7. Combined explanations

### `brilliant-perpetual` · Brilliant sacrifice secures perpetual check

**Eligibility:** Displayed Brilliant grade, sound material offer with a verified repeatable checking route after acceptance and a supported draw against best defence. Require all credible alternatives to acceptance to be no worse than the appropriate baseline for the sacrificer. Do not say that accepting is forced unless proved; do not claim a rescue from a losing position unless a distinct prior history position was losing. Do not use if the move throws away a verified win. The checking side must be the mover. An engine score near zero and a few checks alone do not prove perpetual.

**Enthusiastic**
- `brilliant-perpetual.e.01` [shared] {move} offers the {sacPiece}, but accepting with {accept} runs into {cycleLine}. The material offer buys a draw, not just a few checks.
- `brilliant-perpetual.e.02` [your] You can offer the {sacPiece} because {accept} allows the drawing checks {cycleLine}. That's the resource, not the sacrifice on its own.

**Analytical**
- `brilliant-perpetual.a.01` [shared] The sacrifice {move} is sound: {accept} permits a repeatable drawing check sequence {cycleLine}, with other credible replies also checked.

**Uninterested**
- `brilliant-perpetual.u.01` [shared] {move} sacrifices for perpetual check.

### `brilliant-counterplay` · Counterattack

**Eligibility:** Confirm the exposed piece was previously defensible and the counterattack compensates.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** sacrifice, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `brilliant-counterplay.e.01` [shared] The {sacPiece} can go after {move}, but if the opponent plays {accept}, {sacOutcome}. That's real counterplay.

**Analytical**
- `brilliant-counterplay.a.01` [shared] {move} offers the {sacPiece} in exchange for verified counterplay; after {accept}, {sacOutcome}.

**Uninterested**
- `brilliant-counterplay.u.01` [shared] {move} offers material for {sacBenefit}.

### `brilliant-exchange-position` · Exchange sacrifice

**Eligibility:** Verify durable positional compensation and the most natural acceptance.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** sacrifice, position. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `brilliant-exchange-position.e.01` [shared] {move} gives up the exchange for {sacBenefit}. After {accept}, {sacOutcome}; the material count isn't the whole position.

**Analytical**
- `brilliant-exchange-position.a.01` [shared] The exchange sacrifice {move} has durable compensation: after {accept}, {sacOutcome}.

**Uninterested**
- `brilliant-exchange-position.u.01` [shared] {move}: exchange sacrifice for {sacBenefit}.

### `great-only-draw` · Only drawing move

**Eligibility:** Displayed Great; played move is sole drawing choice among at least two legal moves. Exhaustive uniqueProof or exact tactical/tablebase proof excludes all other legal moves. Each other legal move loses.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** all-roots, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Needs stronger verification.

**Enthusiastic**
- `great-only-draw.e.01` [shared] {move}! The only drawing move, because {playedReason}. {badAlternative} would lose to {refutation}.
- `great-only-draw.e.02` [your] That's a very good save. Only {move} draws; {playedReason}. Everything else loses.
- `great-only-draw.e.03` [opponent] Your opponent found the one drawing move, {move}. {playedReason}. There is no forced win for you in the verified line.

**Analytical**
- `great-only-draw.a.01` [shared] Only {move} preserves a draw; {playedReason}. The alternative {badAlternative} fails to {refutation}.
- `great-only-draw.a.02` [shared] Only {move} draws; {playedReason}.

**Uninterested**
- `great-only-draw.u.01` [shared] {move} is the only drawing move.

### `great-defence` · Difficult defence

**Eligibility:** Verify the threat and the line defeating it.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** line, threat. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `great-defence.e.01` [shared] Excellent defence with {move}. It stops {oldThreat} by {playedMethod}.
- `great-defence.e.02` [your] Nice work. You stopped {oldThreat} with {move}, by {playedMethod}.
- `great-defence.e.03` [opponent] Your opponent dealt with your threat {oldThreat} by playing {move}. {playedReason}.

**Analytical**
- `great-defence.a.01` [shared] {move} neutralises {oldThreat} by {playedMethod}; {playedLine} demonstrates the defence.

**Uninterested**
- `great-defence.u.01` [shared] {move} stops {oldThreat}.

### `great-exploit` · Punishing an error

**Eligibility:** Displayed Great; preceding opponent move created an opportunity and selected move exploits it. Verified history and line.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** history, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Needs game-history evidence.

**Enthusiastic**
- `great-exploit.e.01` [shared] After {previousMove}, {target} became vulnerable. {move} makes full use of it: {playedReason}.
- `great-exploit.e.02` [your] You spotted the opportunity after {previousMove}. {move} {playedAction}; {playedReason}.
- `great-exploit.e.03` [opponent] They spotted the opportunity you gave them with {previousMove}. {move} {playedAction}; {playedReason}.

**Analytical**
- `great-exploit.a.01` [shared] {previousMove} created the opportunity {opportunity}; {move} exploits it by {playedMethod}.

**Uninterested**
- `great-exploit.u.01` [shared] {move} exploits {previousMove}.

### `great-mate-sequence` · Mating sequence

**Eligibility:** Verify the shortest attack and that the move preserves it.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** mate, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `great-mate-sequence.e.01` [shared] {move} is the accurate continuation. {nextMateIdea}; the forced mate stays on schedule.

**Analytical**
- `great-mate-sequence.a.01` [shared] {move} preserves the shortest verified mating sequence; {nextMateIdea}.

**Uninterested**
- `great-mate-sequence.u.01` [shared] {move} keeps the fastest mate.

### `miss-perpetual` · Perpetual checks

**Eligibility:** Verify the checking route and an independently supported draw outcome.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** checks, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `miss-perpetual.e.01` [shared] The draw was available with {best}. The checking cycle {cycleLine} is what {move} misses.

**Analytical**
- `miss-perpetual.a.01` [shared] {best} establishes a drawing perpetual through {cycleLine}; {move} fails to retain that resource.

**Uninterested**
- `miss-perpetual.u.01` [shared] Missed perpetual with {best}.

### `miss-tactical` · Winning tactic

**Eligibility:** The alternative must show a material gain on a comparable line.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** line, material. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `miss-tactical.e.01` [shared] There was material to win with {best}: {bestLine}. {move} doesn't get the same result.

**Analytical**
- `miss-tactical.a.01` [shared] The alternative {best} yields {bestNetGain} in {bestLine}; {move} misses this tactical gain.

**Uninterested**
- `miss-tactical.u.01` [shared] {move} misses {bestNetGain} with {best}.

### `miss-drawing` · Draw resource

**Eligibility:** Verify a meaningful outcome drop and the defensive alternative.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** line, draw. **Voice:** Dry humour or concern; no personal insults. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `miss-drawing.e.01` [shared] {best} was the way to hold: {bestReason}. After {move}, {reply} can give the other side a winning edge.

**Analytical**
- `miss-drawing.a.01` [shared] {best} preserves a draw by {bestMethod}; {move} allows {reply} and a losing evaluation.

**Uninterested**
- `miss-drawing.u.01` [shared] Missed drawing resource: {best}.

### `miss-endgame` · Endgame transition

**Eligibility:** Compare the actual ending with the ending after the alternative.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** line, position. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `miss-endgame.e.01` [shared] {best} would lead to {bestEndingType}, where {bestReason}. {move} instead leads to {endingType}.

**Analytical**
- `miss-endgame.a.01` [shared] The comparison is {endingType} after {move} versus {bestEndingType} after {best}; {endingContrast}.

**Uninterested**
- `miss-endgame.u.01` [shared] {best} reaches a better ending.

### `blunder-royal-fork` · Royal fork

**Eligibility:** The opponent must be able to fork king and queen legally.
**Inherited detector hint (not implementation proof):** Blunder. **Evidence:** motif, material. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `blunder-royal-fork.e.01` [shared] {move} puts a friendly piece into fork territory. {reply} checks the king and attacks the queen on {queenSquare}.

**Analytical**
- `blunder-royal-fork.a.01` [shared] After {move}, {reply} creates a legal royal fork against the king and queen on {queenSquare}.

**Uninterested**
- `blunder-royal-fork.u.01` [shared] {move} allows a royal fork with {reply}.

### `blunder-overload` · Overloaded defender

**Eligibility:** Verify both defensive jobs and the failing reply.
**Inherited detector hint (not implementation proof):** Blunder. **Evidence:** motif, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `blunder-overload.e.01` [shared] {move} leaves {defender} guarding both {targetA} and {targetB}. {reply} exploits the fact it can't do both jobs.

**Analytical**
- `blunder-overload.a.01` [shared] After {move}, {reply} overloads {defender}; {playedLine} demonstrates which target is lost.

**Uninterested**
- `blunder-overload.u.01` [shared] {move} allows an overload with {reply}.

### `blunder-king-shield` · King safety

**Eligibility:** Link the weakened pawn shield to a concrete attack.
**Inherited detector hint (not implementation proof):** Blunder. **Evidence:** threat, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `blunder-king-shield.e.01` [shared] {move} opens {ray} toward the king on {kingSquare}. {reply} is the concrete punishment.

**Analytical**
- `blunder-king-shield.a.01` [shared] The shield change after {move} exposes {ray}; {reply} exploits it, with this consequence: {replyOutcome}.

**Uninterested**
- `blunder-king-shield.u.01` [shared] {move} exposes the king to {reply}.

### `mistake-pawn-structure` · Pawn structure

**Eligibility:** Verify the new structural weakness has a relevant consequence.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** position, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `mistake-pawn-structure.e.01` [shared] {move} creates {structureChange}. That matters because {structureEffect}; {best} avoids the problem.

**Analytical**
- `mistake-pawn-structure.a.01` [shared] {move} introduces {structureChange}, with this consequence: {structureEffect}; {best} retains a stronger structure.

**Uninterested**
- `mistake-pawn-structure.u.01` [shared] {move}: {structureChange}.

### `mistake-positional-edge` · Positional advantage

**Eligibility:** Show the relevant positional advantage and how the move relinquishes it.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** position, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `mistake-positional-edge.e.01` [shared] {move} gives up {priorAdvantage}. {best} would have kept it by {bestMethod}.

**Analytical**
- `mistake-positional-edge.a.01` [shared] The positional benefit {priorAdvantage} is lost after {move}; {best} preserves it by {bestMethod}.

**Uninterested**
- `mistake-positional-edge.u.01` [shared] {move} gives up {priorAdvantage}.

### `inaccuracy-slow-development` · Development

**Eligibility:** Compare time to development and the practical consequence.
**Inherited detector hint (not implementation proof):** Inaccuracy. **Evidence:** position, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `inaccuracy-slow-development.e.01` [shared] {move} spends a turn on {playedGoal}, but {best} develops the {bestMovingPiece} to {bestDest} and {bestReason}.

**Analytical**
- `inaccuracy-slow-development.a.01` [shared] Compared with {best}, {move} delays development of the {bestMovingPiece}; {developmentCost}.

**Uninterested**
- `inaccuracy-slow-development.u.01` [shared] {best} develops more efficiently than {move}.

### `catastrophe-conversion` · Mating conversion

**Eligibility:** Confirm roughly equal prior evaluation and a mate in one to three actually converted on schedule.
**Inherited detector hint (not implementation proof):** Catastrophe. **Evidence:** mate, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `catastrophe-conversion.e.01` [shared] {move} allowed a mate in {afterMateDistance}. {otherColor} found the recorded sequence {actualFinishLine}, ending the game.

**Analytical**
- `catastrophe-conversion.a.01` [shared] From approximately equal, {move} concedes a forced mate in {afterMateDistance}, converted in {actualFinishLine}.

**Uninterested**
- `catastrophe-conversion.u.01` [shared] {move} conceded the mating sequence.

### `best-quiet` · Quiet positional move

**Eligibility:** Verify why the quiet move improves the position.
**Inherited detector hint (not implementation proof):** Best. **Evidence:** position, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `best-quiet.e.01` [shared] {move} doesn't need a check or capture. It {playedAction}, and {playedReason}.

**Analytical**
- `best-quiet.a.01` [shared] The quiet move {move} achieves {playedGoal} by {playedMethod}.

**Uninterested**
- `best-quiet.u.01` [shared] {move} {playedAction}.

### `excellent-near-tie` · Near-equivalent moves

**Eligibility:** Require comparable scores and stable alternatives. Require distinct played and preferred moves.
**Inherited detector hint (not implementation proof):** Excellent. **Evidence:** evaluation, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `excellent-near-tie.e.01` [shared] {move} gets {playedGoal}; {best} would achieve {bestGoal}. Both are strong, with only a small evaluation difference.

**Analytical**
- `excellent-near-tie.a.01` [shared] {move} {eval} and {best} {bestEval} achieve {playedGoal} and {bestGoal}, respectively.

**Uninterested**
- `excellent-near-tie.u.01` [shared] {move} is nearly as strong as {best}.

### `forced-evasion` · Check evasion

**Eligibility:** The mover is in check and exactly one legal response exists.
**Inherited detector hint (not implementation proof):** Forced. **Evidence:** legality, checks. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `forced-evasion.e.01` [shared; H] {move} is the only legal escape from the check by {checker}. The rest of the move list is empty.

**Analytical**
- `forced-evasion.a.01` [shared] {move} is the sole legal response to the check from {checker}.

**Uninterested**
- `forced-evasion.u.01` [shared] {move}: forced check evasion.

### `book-transposition` · Opening transposition

**Eligibility:** Match the position and move in the opening book despite different move order.
**Inherited detector hint (not implementation proof):** Book. **Evidence:** book, history. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `book-transposition.e.01` [shared] Different move order, same position. {move} reaches the recognised {opening} position.

**Analytical**
- `book-transposition.a.01` [shared] {move} transposes into the known {opening} position despite the earlier move order.

**Uninterested**
- `book-transposition.u.01` [shared] {move} transposes into {opening}.

### `checkmate-pattern` · Mating pattern

**Eligibility:** Actual board checkmate and exact named mating geometry; pattern description is independently verified.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `checkmate-pattern.e.01` [shared] {move} is {matePattern}. {mateGeometry}. Worth recognising that arrangement next time.

**Analytical**
- `checkmate-pattern.a.01` [shared] {move} delivers {matePattern}: {mateGeometry}.

**Uninterested**
- `checkmate-pattern.u.01` [shared] {move}: {matePattern}.

### `alternate-motifs` · Competing ideas

**Eligibility:** Identify each motif on its own branch without mixing positions.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** motif, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `alternate-motifs.e.01` [shared] Two different ideas: {move} would {playedBenefit}, while {best} would {bestBenefit}. Compare their consequences, not just the motifs.

**Analytical**
- `alternate-motifs.a.01` [shared] The played branch uses {playedMotif} ({playedLine}); the preferred branch uses {bestMotif} ({bestLine}).

**Uninterested**
- `alternate-motifs.u.01` [shared] {move}: {playedMotif}; {best}: {bestMotif}.

## 8. Tactical motifs

### `royal-fork` · Royal fork

**Eligibility:** A single attacking piece legally threatens the king and queen.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `royal-fork.e.01` [shared] {move} checks the king and attacks the queen on {queenSquare}. That's a royal fork; check the follow-up before counting the queen.
- `royal-fork.e.02` [shared; H] {move} forks the king and queen. The king gets priority, rather inconveniently for the queen.

**Analytical**
- `royal-fork.a.01` [shared] {move} creates a legal royal fork against the king and queen on {queenSquare}.

**Uninterested**
- `royal-fork.u.01` [shared] {move}: royal fork.

### `pawn-fork` · Pawn fork

**Eligibility:** The same pawn attacks two relevant targets after the move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `pawn-fork.e.01` [shared; H] {move} puts one pawn in charge of attacking both {targetA} and {targetB}. Quite an efficient little pawn.

**Analytical**
- `pawn-fork.a.01` [shared] The pawn on {dest} after {move} attacks both {targetA} and {targetB}.

**Uninterested**
- `pawn-fork.u.01` [shared] {move}: pawn fork of {targetA} and {targetB}.

### `knight-fork` · Knight fork

**Eligibility:** The same knight attacks both named targets.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `knight-fork.e.01` [shared] {move} puts the knight on {dest}, attacking {targetA} and {targetB}. That's why knight jumps deserve a second look.
- `knight-fork.e.02` [shared; H] The knight has acquired two appointments. {move} attacks {targetA} and {targetB} at once.

**Analytical**
- `knight-fork.a.01` [shared] After {move}, the knight on {dest} attacks {targetA} and {targetB} simultaneously.

**Uninterested**
- `knight-fork.u.01` [shared] {move}: knight fork.

### `relative-pin` · Relative pin

**Eligibility:** Moving the pinned piece is legal but exposes a more valuable target on the same ray.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `relative-pin.e.01` [shared] {move} pins {target} to {rearTarget}. Moving the front piece is legal, but exposes the more valuable one.

**Analytical**
- `relative-pin.a.01` [shared] The relative pin after {move} aligns {target} with {rearTarget} along {ray}.

**Uninterested**
- `relative-pin.u.01` [shared] {move} pins {target} to {rearTarget}.

### `attraction` · Attraction

**Eligibility:** Verify a reply that moves the target onto the critical square.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `attraction.e.01` [shared] {move} invites {reply}, bringing {target} to {targetSquare}; then {followup} becomes available.

**Analytical**
- `attraction.a.01` [shared] The sequence {playedLine} attracts {target} onto {targetSquare}, enabling {followup}.

**Uninterested**
- `attraction.u.01` [shared] {move} attracts {target} to {targetSquare}.

### `poisoned-material` · Poisoned material

**Eligibility:** A plausible legal capture is refuted with a verified continuation.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line, material. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `poisoned-material.e.01` [shared; H] That material is not a free lunch. After {move}, taking with {badAlternative} allows {refutation}: {badOutcome}.

**Analytical**
- `poisoned-material.a.01` [shared] After {move}, the capture {badAlternative} is refuted by {refutation}; {badOutcome}.

**Uninterested**
- `poisoned-material.u.01` [shared] {badAlternative} fails to {refutation}.

### `exchange-sacrifice` · Exchange sacrifice

**Eligibility:** Verify a rook-for-minor imbalance and meaningful compensation.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** sacrifice, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `exchange-sacrifice.e.01` [shared] {move} offers a rook for a minor piece. After {accept}, {sacOutcome}. That's the justification for the exchange sacrifice.

**Analytical**
- `exchange-sacrifice.a.01` [shared] The rook-for-minor offer {move} has verified compensation: {sacOutcome} after {accept}.

**Uninterested**
- `exchange-sacrifice.u.01` [shared] {move}: exchange sacrifice.

### `temporary-sacrifice` · Temporary sacrifice

**Eligibility:** Verify later recovery along a credible response line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** sacrifice, material. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `temporary-sacrifice.e.01` [shared] {move} gives up the {sacPiece} for now. The line {playedLine} recovers {recoveredMaterial}.

**Analytical**
- `temporary-sacrifice.a.01` [shared] The temporary material offer {move} is recovered in the checked continuation {playedLine}.

**Uninterested**
- `temporary-sacrifice.u.01` [shared] {move} offers material temporarily.

### `queen-sacrifice` · Queen sacrifice

**Eligibility:** Verify legal queen capture and adequate compensation, without assuming acceptance is forced.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** sacrifice, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `queen-sacrifice.e.01` [shared] {move} leaves the queen available to {accept}. The catch is {sacOutcome}.

**Analytical**
- `queen-sacrifice.a.01` [shared] The queen sacrifice {move} is justified against acceptance {accept} by the following consequence: {sacOutcome}.

**Uninterested**
- `queen-sacrifice.u.01` [shared] {move} offers the queen for {sacBenefit}.

### `counterattack` · Counterattack

**Eligibility:** An opponent already threatens something and the played move answers with a concrete new threat.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `counterattack.e.01` [shared] Instead of answering {oldThreat} directly, {move} attacks {target}. {playedReason}.

**Analytical**
- `counterattack.a.01` [shared] {move} responds to {oldThreat} with a counterattack on {target}; {playedReason}.

**Uninterested**
- `counterattack.u.01` [shared] {move} counterattacks {target}.

### `tactical-retreat` · Tactical retreat

**Eligibility:** Verify the retreat creates or preserves a concrete follow-up.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** motif, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `tactical-retreat.e.01` [shared] {move} retreats to {dest}, but the idea isn't passive: {playedReason}.

**Analytical**
- `tactical-retreat.a.01` [shared] The retreat {move} to {dest} retains the tactical resource {followup}, as shown by {playedLine}.

**Uninterested**
- `tactical-retreat.u.01` [shared] {move} retreats with a tactical point.

### `pawn-shield` · Pawn shield

**Eligibility:** Verify a file or diagonal opened toward the king with a specific follow-up.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, threat. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-shield.e.01` [shared] {move} opens {ray} toward the king. The specific continuation to watch is {playedLine}.

**Analytical**
- `pawn-shield.a.01` [shared] The pawn-shield change after {move} opens {ray}; {playedLine} demonstrates its consequence.

**Uninterested**
- `pawn-shield.u.01` [shared] {move} opens a line toward the king.

### `open-diagonal` · Open diagonal

**Eligibility:** A specific cleared diagonal links a long-range piece to the target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `open-diagonal.e.01` [shared] {move} opens {ray} for {sliderPiece}, which now attacks {target}.

**Analytical**
- `open-diagonal.a.01` [shared] {move} clears the diagonal {ray}, connecting {sliderPiece} to {target}.

**Uninterested**
- `open-diagonal.u.01` [shared] {move} opens {ray}.

### `repetition-resource` · Repetition

**Eligibility:** Reconstruct matching board states including turn, castling rights and effective en passant rights.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** history, draw. **Voice:** Observational, playful or educational. **Status:** Needs game-history evidence.

**Enthusiastic**
- `repetition-resource.e.01` [shared] {move} returns toward the position at {repeatMove}. The verified repeat includes the same side to move and legal rights.

**Analytical**
- `repetition-resource.a.01` [shared] The line after {move} reproduces the legal state at {repeatMove}, enabling the verified repetition resource.

**Uninterested**
- `repetition-resource.u.01` [shared] {move} retains the repetition resource.

### `promotion-tactic` · Promotion tactic

**Eligibility:** Verify the promotion and its tactical effect on the following reply.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** line, material. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `promotion-tactic.e.01` [shared] {move} promotes to a {promotionPiece}, and that's not the end of it: {playedReason}.

**Analytical**
- `promotion-tactic.a.01` [shared] The promotion {move} creates {playedGoal}, as demonstrated by {playedLine}.

**Uninterested**
- `promotion-tactic.u.01` [shared] {move}: promotion with {playedGoal}.

### `defensive-sacrifice` · Defensive sacrifice

**Eligibility:** Verify material is offered and the threat is neutralised against the best reply.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** sacrifice, threat. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `defensive-sacrifice.e.01` [shared] {move} offers the {sacPiece} to stop {oldThreat}. After {accept}, {sacOutcome}.

**Analytical**
- `defensive-sacrifice.a.01` [shared] The material offer {move} neutralises {oldThreat}; after {accept}, {sacOutcome}.

**Uninterested**
- `defensive-sacrifice.u.01` [shared] {move} sacrifices to stop {oldThreat}.

### `counter-sacrifice` · Counter-sacrifice

**Eligibility:** Verify both offers and the reply reversing the pressure.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** sacrifice, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `counter-sacrifice.e.01` [shared] An offer answered with another offer: {move} gives up the {sacPiece} in response to {previousMove}. {playedReason}.

**Analytical**
- `counter-sacrifice.a.01` [shared] {move} counter-sacrifices the {sacPiece} after {previousMove}; {playedLine} verifies the reversal of pressure.

**Uninterested**
- `counter-sacrifice.u.01` [shared] {move} counter-sacrifices for {sacBenefit}.

## 9. Mate and draw

### `mate-one` · Mate in one

**Eligibility:** Prove a legal move immediately produces mate. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `mate-one.e.01` [shared] {move} is mate in one, and there it is. {mateGeometry}.

**Analytical**
- `mate-one.a.01` [shared] {move} immediately checkmates: {mateGeometry}.

**Uninterested**
- `mate-one.u.01` [shared] {move}: mate in one.

### `mate-two` · Mate in two

**Eligibility:** Verify an attack and mate on the next attacking turn against every legal defence. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, all-roots. **Voice:** Observational, playful or educational. **Status:** Needs stronger verification.

**Enthusiastic**
- `mate-two.e.01` [shared] {move} is the first step of a forced mate in two. {playedLine} shows one of the finishes.

**Analytical**
- `mate-two.a.01` [shared] From the pre-move position, {move} forces mate within two attacking turns; {playedLine} is a sample branch.

**Uninterested**
- `mate-two.u.01` [shared] {move} finds mate in two.

### `mate-three` · Mate in three

**Eligibility:** Verify a forced route with a three-turn maximum against the best defence. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, all-roots. **Voice:** Observational, playful or educational. **Status:** Needs stronger verification.

**Enthusiastic**
- `mate-three.e.01` [shared] {move} starts a forced mate in three. Look at the role of {matingPieceA} in {playedLine}.

**Analytical**
- `mate-three.a.01` [shared] From the root, {move} forces mate within three attacking turns against all legal defences.

**Uninterested**
- `mate-three.u.01` [shared] {move} finds mate in three.

### `mate-long` · Forced mate

**Eligibility:** Reliable multi-ply mate proof or coherent mate score with appropriate uncertainty. Bind the mating side to the mover, from the pre-move root; use mate-allowed when the mating side is the other side.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `mate-long.e.01` [shared] {move} begins the mating route. {playedLine} illustrates the idea; the search finds mate in {rootMateDistance}.

**Analytical**
- `mate-long.a.01` [shared] The search establishes mate in {rootMateDistance} from the root with {move}; sample continuation {playedLine}.

**Uninterested**
- `mate-long.u.01` [shared] {move} starts the forced mate.

### `mate-prevented` · Mate prevented

**Eligibility:** Verify the previous mate threat and show how the played move defeats it.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `mate-prevented.e.01` [shared] {move} takes the mating threat {oldThreat} off the board. {playedReason}.

**Analytical**
- `mate-prevented.a.01` [shared] {move} neutralises the previously verified mating threat {oldThreat} by {playedMethod}.

**Uninterested**
- `mate-prevented.u.01` [shared] {move} prevents {oldThreat}.

### `mate-delayed` · Mate delay

**Eligibility:** Selected attacker move keeps a reliable forced mate but lengthens the shortest route versus the best alternative, after accounting for consumed ply. Not a defender move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, line. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `mate-delayed.e.01` [shared] The mate survives {move}, but {best} was quicker: {playedRootMateDistance} versus {rootMateDistance} attacking turns from the same position.

**Analytical**
- `mate-delayed.a.01` [shared] The played route mates in {playedRootMateDistance} from the root; {best} mates in {rootMateDistance}.

**Uninterested**
- `mate-delayed.u.01` [shared] {move} keeps mate, but {best} is faster.

### `mate-escaped` · Mate escaped

**Eligibility:** Selected attacker move loses the previously verified forced mate; king has an escape in the checked branch. No claim of equality unless separately verified.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, history. **Voice:** Dry humour or concern; no personal insults. **Status:** Needs game-history evidence.

**Enthusiastic**
- `mate-escaped.e.01` [shared] {move} lets the king find an escape at {escapeSquare}. {best} would have kept the forced mate with {bestLine}.

**Analytical**
- `mate-escaped.a.01` [shared] The established mate is lost after {move}; the checked escape is {escapeSquare}. {best} retains mate.

**Uninterested**
- `mate-escaped.u.01` [shared] {move} lets the king escape the mate.

### `discovered-mate` · Discovered mate

**Eligibility:** A piece steps off the checking ray and the revealed check is mate.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `discovered-mate.e.01` [shared] {move} moves the blocker away from {ray}, revealing mate by {sliderPiece}. The piece that moved isn't the only star here.

**Analytical**
- `discovered-mate.a.01` [shared] {move} uncovers the mating check by {sliderPiece} along {ray}; {mateGeometry}.

**Uninterested**
- `discovered-mate.u.01` [shared] {move}: discovered mate.

### `scholars-mate` · Scholar’s mate

**Eligibility:** Verify early queen/bishop coordination against f7 or f2 and actual mate.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `scholars-mate.e.01` [shared] {move} finishes Scholar's Mate on {dest}. The queen and bishop combine against the weak square; {mateGeometry}.

**Analytical**
- `scholars-mate.a.01` [shared] {move} delivers Scholar's Mate with coordinated queen and bishop pressure on {dest}.

**Uninterested**
- `scholars-mate.u.01` [shared] {move}: Scholar's Mate.

### `fools-mate` · Fool’s mate

**Eligibility:** Verify the first two White pawn moves open the queen’s mating diagonal and Black delivers actual mate.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, history. **Voice:** Observational, playful or educational. **Status:** Needs game-history evidence.

**Enthusiastic**
- `fools-mate.e.01` [shared] {move} ends the game through the newly exposed queen diagonal {ray}. That's Fool's Mate, not a name for either player.

**Analytical**
- `fools-mate.a.01` [shared] {move} delivers Fool's Mate on the queen's diagonal {ray}; {mateGeometry}.

**Uninterested**
- `fools-mate.u.01` [shared] {move}: Fool's Mate.

### `anastasias-mate` · Anastasia’s mate

**Eligibility:** A knight limits an edge king while the rook or queen delivers mate and own material blocks escape.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `anastasias-mate.e.01` [shared] {move} completes Anastasia's Mate. The knight covers {escapeSquares}; {checker} delivers the check.

**Analytical**
- `anastasias-mate.a.01` [shared] Anastasia's Mate with {move}: {checker} checks while the knight controls {escapeSquares}, and {ownBlockers} restrict escape.

**Uninterested**
- `anastasias-mate.u.01` [shared] {move}: Anastasia's Mate.

### `arabian-mate` · Arabian mate

**Eligibility:** Verify the corner king, mating rook and knight protection of the relevant squares.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `arabian-mate.e.01` [shared] {move} is Arabian Mate. The knight guards the rook and covers the corner king's escape; {mateGeometry}.

**Analytical**
- `arabian-mate.a.01` [shared] {move} delivers Arabian Mate with rook and knight against the king on {kingSquare}.

**Uninterested**
- `arabian-mate.u.01` [shared] {move}: Arabian Mate.

### `bodens-mate` · Boden’s mate

**Eligibility:** Two bishops use crossing diagonals and the mated king is restricted by its own material.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `bodens-mate.e.01` [shared] {move} finishes Boden's Mate. The bishops cross their diagonals and {ownBlockers} leave the king nowhere to go.

**Analytical**
- `bodens-mate.a.01` [shared] {move} delivers Boden's Mate through crossing bishop diagonals; {mateGeometry}.

**Uninterested**
- `bodens-mate.u.01` [shared] {move}: Boden's Mate.

### `dovetail-mate` · Dovetail mate

**Eligibility:** Verify the adjacent diagonal queen and two own blockers outside the queen’s line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `dovetail-mate.e.01` [shared] {move} delivers dovetail mate: the queen checks diagonally, while {ownBlockers} close the other escapes.

**Analytical**
- `dovetail-mate.a.01` [shared] Dovetail mate after {move}: the adjacent diagonal queen check and {ownBlockers} restrict the king.

**Uninterested**
- `dovetail-mate.u.01` [shared] {move}: dovetail mate.

### `hook-mate` · Hook mate

**Eligibility:** Verify rook and knight support, plus the pawns or pieces shutting the king in.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, motif. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `hook-mate.e.01` [shared] {move} completes the hook. The rook checks, the knight supports it, and {ownBlockers} finish the enclosure.

**Analytical**
- `hook-mate.a.01` [shared] {move} delivers hook mate through the verified rook, knight and blocking-piece geometry: {mateGeometry}.

**Uninterested**
- `hook-mate.u.01` [shared] {move}: hook mate.

### `king-hunt` · King hunt

**Eligibility:** Verify a sequence of checks driving the king away from shelter.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** checks, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `king-hunt.e.01` [shared] {move} is part of a king hunt. The checks {checkSequence} drive the king toward {kingRouteEnd}.

**Analytical**
- `king-hunt.a.01` [shared] The verified checking sequence {checkSequence} drives the king from {kingRouteStart} to {kingRouteEnd}.

**Uninterested**
- `king-hunt.u.01` [shared] {move} continues the king hunt.

### `threefold` · Threefold repetition

**Eligibility:** Three identical positions with the same legal rights permit a claim. Claim status must be verified; do not call a claimable draw an actual termination.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** history, draw. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `threefold.e.01` [shared] {move} reaches the same legal position for the third time. {claimStatus}.

**Analytical**
- `threefold.a.01` [shared] After {move}, the position has occurred three times with identical relevant rights; {claimStatus}.

**Uninterested**
- `threefold.u.01` [shared] {move}: threefold repetition resource.

### `fivefold` · Fivefold repetition

**Eligibility:** Five identical legal positions trigger an automatic draw.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** history, draw. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `fivefold.e.01` [shared] {move} repeats the position for the fifth time. That's an automatic draw under the configured rules.

**Analytical**
- `fivefold.a.01` [shared] After {move}, the fifth occurrence triggers an automatic repetition draw.

**Uninterested**
- `fivefold.u.01` [shared] {move}: fivefold repetition. Draw.

### `material-draw` · Insufficient material

**Eligibility:** Actual dead position under configured rules: no possible legal sequence can lead to mate for either side. Do not confuse insufficient material to force mate with dead position.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, legality. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `material-draw.e.01` [shared] After {move}, only {remainingMaterial} remains. Neither side can deliver mate by any legal sequence under the applicable rule.

**Analytical**
- `material-draw.a.01` [shared] {move} reaches a dead position with {remainingMaterial}; mate is impossible under the supported rules.

**Uninterested**
- `material-draw.u.01` [shared] {move}: dead position. Draw.

### `fifty-move` · 50-move rule

**Eligibility:** At least 100 plies without a pawn move or capture; title it a claim when the game has not ended. Use verified clock and claim status; a move-count claim does not automatically end the game.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `fifty-move.e.01` [shared] {move} takes the count to {halfmoveCount} halfmoves without a pawn move or capture. {claimStatus}.

**Analytical**
- `fifty-move.a.01` [shared] The halfmove clock after {move} is {halfmoveCount}; {claimStatus}.

**Uninterested**
- `fifty-move.u.01` [shared] {move}: fifty-move rule applies.

### `seventy-five-move` · 75-move rule

**Eligibility:** 150 plies without pawn move or capture and precedence of checkmate checked.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** draw, history. **Voice:** Observational, playful or educational. **Status:** Limited detector or supported combination.

**Enthusiastic**
- `seventy-five-move.e.01` [shared] {move} completes the seventy-five-move condition without a pawn move or capture, and isn't checkmate. Automatic draw.

**Analytical**
- `seventy-five-move.a.01` [shared] The halfmove clock reaches 150 with {move}; no checkmate overrides the automatic draw.

**Uninterested**
- `seventy-five-move.u.01` [shared] {move}: seventy-five-move draw.

### `drawing-sacrifice` · Drawing sacrifice

**Eligibility:** Verify accepted material offer and a reliable resulting draw.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** sacrifice, draw. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `drawing-sacrifice.e.01` [shared] {move} offers the {sacPiece}. If {accept}, {sacOutcome}; the material is less important than securing the draw.

**Analytical**
- `drawing-sacrifice.a.01` [shared] The sacrifice {move} retains a draw; acceptance {accept} leads to {sacOutcome}.

**Uninterested**
- `drawing-sacrifice.u.01` [shared] {move} sacrifices to hold a draw.

### `lost-draw` · Losing a forced draw

**Eligibility:** Verify a drawable baseline and a missing save with reliable evidence.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** draw, line. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `lost-draw.e.01` [shared] The draw was still available with {best}: {bestReason}. {move} loses that resource.

**Analytical**
- `lost-draw.a.01` [shared] {best} retains the drawable position, while {move} produces a losing evaluation; {bestReason}.

**Uninterested**
- `lost-draw.u.01` [shared] {move} misses the draw with {best}.

### `save-lost-looking` · Drawing resource

**Eligibility:** Distinguish a position with a verified drawing resource from a theoretically lost one.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** draw, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `save-lost-looking.e.01` [shared] {move} finds a drawing resource: {playedReason}. The position looks difficult, but this line holds.

**Analytical**
- `save-lost-looking.a.01` [shared] {move} establishes a verified drawing resource through {playedLine}.

**Uninterested**
- `save-lost-looking.u.01` [shared] {move} holds a draw.

## 10. Strategy and endgames

### `space` · Space advantage

**Eligibility:** Show which controlled squares give more legal, safe manoeuvring room.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `space.e.01` [shared] {move} takes control of {squares}. That gives {moverColor} more room to manoeuvre the {movingPiece}.

**Analytical**
- `space.a.01` [shared] {move} increases usable space by gaining control of {squares}; {spaceEffect}.

**Uninterested**
- `space.u.01` [shared] {move} gains space on {squares}.

### `delayed-castle` · Delayed castling

**Eligibility:** Compare whether the king is genuinely threatened and castling is legal.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, threat. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `delayed-castle.e.01` [shared] {move} postpones castling while {oldThreat} remains relevant. {best} would {bestBenefit}.

**Analytical**
- `delayed-castle.a.01` [shared] Compared with legal castling, {move} leaves {kingRisk}; {best} would {bestBenefit}.

**Uninterested**
- `delayed-castle.u.01` [shared] {move} delays castling.

### `semi-open-file` · Semi-open file

**Eligibility:** Confirm the mover has no pawns on that file and show a useful target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `semi-open-file.e.01` [shared] {move} puts the rook on the semi-open {file}-file, where {target} is a useful target.

**Analytical**
- `semi-open-file.a.01` [shared] {move} occupies the {file}-file, which contains no friendly pawns and provides pressure against {target}.

**Uninterested**
- `semi-open-file.u.01` [shared] {move} takes the semi-open {file}-file.

### `rook-lift` · Rook lift

**Eligibility:** Verify a lateral rook manoeuvre and a credible target on the third or fourth rank.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `rook-lift.e.01` [shared] {move} lifts the rook to {dest}, ready to use {ray} against {target}. Rooks needn't spend their lives on the back rank.

**Analytical**
- `rook-lift.a.01` [shared] The rook lift {move} enables lateral access along {ray} toward {target}.

**Uninterested**
- `rook-lift.u.01` [shared] {move} lifts the rook toward {target}.

### `doubled-rooks` · Doubled rooks

**Eligibility:** Verify both rooks share a useful file or rank with a concrete target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `doubled-rooks.e.01` [shared] {move} lines up the rooks on {rookLine}. Their shared target is {target}.

**Analytical**
- `doubled-rooks.a.01` [shared] After {move}, both rooks occupy {rookLine}, increasing pressure on {target}.

**Uninterested**
- `doubled-rooks.u.01` [shared] {move} doubles rooks on {rookLine}.

### `bishop-pair` · Bishop pair

**Eligibility:** Verify a bishop pair and open lines that support a practical advantage.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `bishop-pair.e.01` [shared] {move} keeps both bishops useful. {bishopPairEffect}. That's where the pair earns its keep.

**Analytical**
- `bishop-pair.a.01` [shared] The bishop pair after {move} benefits from {bishopPairAdvantage}.

**Uninterested**
- `bishop-pair.u.01` [shared] {move} maintains the bishop pair.

### `bad-bishop` · Bad bishop

**Eligibility:** Check pawn colour restrictions and real mobility, including outside-the-chain bishops.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `bad-bishop.e.01` [shared] {move} leaves the bishop on {bishopSquare} restricted by {blockingPawns}. {best} would {bestBenefit}.

**Analytical**
- `bad-bishop.a.01` [shared] After {move}, {blockingPawns} restrict the bishop on {bishopSquare}; {mobilityChange}.

**Uninterested**
- `bad-bishop.u.01` [shared] {move} leaves the bishop restricted.

### `mobility` · Piece mobility

**Eligibility:** Compare safe squares or reachable roles before and after the move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `mobility.e.01` [shared] {move} gives the {movingPiece} access to {newAccess}. More useful squares, not just a different square.

**Analytical**
- `mobility.a.01` [shared] The relocation {move} changes useful mobility of the {movingPiece}: {mobilityChange}.

**Uninterested**
- `mobility.u.01` [shared] {move} improves access to {newAccess}.

### `coordination` · Piece coordination

**Eligibility:** Verify the pieces support one another or converge on a meaningful target.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `coordination.e.01` [shared] {move} links {coordinatingPieces} around {target}. {coordinationEffect}.

**Analytical**
- `coordination.a.01` [shared] {move} improves coordination of {coordinatingPieces} against or around {target}; {coordinationEffect}.

**Uninterested**
- `coordination.u.01` [shared] {move} coordinates {coordinatingPieces}.

### `overextended` · Overextension

**Eligibility:** Identify an advanced piece or pawn that is difficult to support and give a credible reply.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, threat. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `overextended.e.01` [shared] {move} pushes to {dest}, but {reply} exploits {newWeakness}. Expansion needs support.

**Analytical**
- `overextended.a.01` [shared] After {move}, {newWeakness} is vulnerable to {reply}; {replyOutcome}.

**Uninterested**
- `overextended.u.01` [shared] {move} overextends at {dest}.

### `doubled-pawns` · Doubled pawns

**Eligibility:** Check same-colour pawns on a file and the actual consequence.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `doubled-pawns.e.01` [shared] {move} leaves doubled pawns on the {file}-file. {structureEffect}; the shape alone doesn't decide whether it was bad.

**Analytical**
- `doubled-pawns.a.01` [shared] The resulting doubled pawns on the {file}-file have the verified consequence: {structureEffect}.

**Uninterested**
- `doubled-pawns.u.01` [shared] {move} creates doubled {file}-pawns.

### `backward-pawn` · Backward pawn

**Eligibility:** Check neighbouring pawns, safe advance squares and pressure on the resulting weakness.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `backward-pawn.e.01` [shared] {move} leaves a backward pawn on {pawnSquare}. Its advance is restricted by {pawnAdvanceBlocker}; {structureEffect}.

**Analytical**
- `backward-pawn.a.01` [shared] After {move}, the pawn on {pawnSquare} lacks supporting advances and is restricted by {pawnAdvanceBlocker}.

**Uninterested**
- `backward-pawn.u.01` [shared] {move} leaves a backward pawn on {pawnSquare}.

### `connected-passers` · Connected passed pawns

**Eligibility:** Check both passers and neighbouring files, then show mutual support.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `connected-passers.e.01` [shared] {move} advances connected passers on {passerSquares}. {passerEffect}.

**Analytical**
- `connected-passers.a.01` [shared] The connected passed pawns on {passerSquares} after {move} create {passerAdvantage}.

**Uninterested**
- `connected-passers.u.01` [shared] {move} advances connected passers.

### `outside-passer` · Outside passed pawn

**Eligibility:** Verify outside passer geometry and a concrete way to draw the opposing king away.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `outside-passer.e.01` [shared] {move} advances the outside passer on {dest}. {passerEffect}.

**Analytical**
- `outside-passer.a.01` [shared] The outside passed pawn on {dest} after {move} creates {passerAdvantage}.

**Uninterested**
- `outside-passer.u.01` [shared] {move} advances the outside passer.

### `protected-passer` · Protected passed pawn

**Eligibility:** Verify the passer is currently protected by another pawn.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `protected-passer.e.01` [shared] {move} establishes a passer on {pawnSquare}, protected by the pawn on {supportSquare}.

**Analytical**
- `protected-passer.a.01` [shared] After {move}, the passed pawn on {pawnSquare} is protected by the friendly pawn on {supportSquare}.

**Uninterested**
- `protected-passer.u.01` [shared] {move} establishes a protected passer.

### `pawn-majority` · Pawn majority

**Eligibility:** Count pawns on the flank and verify a way to use the extra pawn.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-majority.e.01` [shared] {move} uses the majority on {wing}. {majorityEffect}.

**Analytical**
- `pawn-majority.a.01` [shared] The pawn majority on {wing} is advanced by {move}; {majorityEffect}.

**Uninterested**
- `pawn-majority.u.01` [shared] {move} mobilises the {wing} majority.

### `pawn-minority` · Minority attack

**Eligibility:** Identify fewer advancing pawns against a greater number and the weakness the exchange creates.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `pawn-minority.e.01` [shared] {move} advances the minority on {wing} to challenge {target}. {structureEffect}.

**Analytical**
- `pawn-minority.a.01` [shared] The minority advance {move} targets {target}, with this verified structural effect: {structureEffect}.

**Uninterested**
- `pawn-minority.u.01` [shared] {move} starts a minority attack.

### `weak-square` · Weak square

**Eligibility:** Check inability to contest the square with pawns and practical access.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `weak-square.e.01` [shared] {move} leaves {square} without a viable enemy pawn challenge. {reply} can exploit it.

**Analytical**
- `weak-square.a.01` [shared] After {move}, {square} is a weak square; the checked exploitation is {reply}.

**Uninterested**
- `weak-square.u.01` [shared] {move} weakens {square}.

### `structural-exchange` · Structural exchange

**Eligibility:** Compare pawn recaptures and resulting structure rather than material alone.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** material, position. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `structural-exchange.e.01` [shared] {move} exchanges material to change the pawn structure: {structureChange}. {structureEffect}.

**Analytical**
- `structural-exchange.a.01` [shared] The exchange {tradeLine} after {move} produces {structureChange}; {structureEffect}.

**Uninterested**
- `structural-exchange.u.01` [shared] {move}: structural exchange.

### `bad-simplification` · Unfavourable simplification

**Eligibility:** Compare the proposed ending with the starting advantage.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** line, position. **Voice:** Dry humour or concern; no personal insults. **Status:** Proposed detector.

**Enthusiastic**
- `bad-simplification.e.01` [shared] The trade with {move} looks tidy, but the resulting {endingType} is worse for this reason: {endingAssessment}. {best} keeps a better position.

**Analytical**
- `bad-simplification.a.01` [shared] The simplification {move} produces {endingType}; {endingContrast}.

**Uninterested**
- `bad-simplification.u.01` [shared] {move} trades into a worse ending.

### `distant-opposition` · Distant opposition

**Eligibility:** Verify aligned kings, relevant odd-square opposition and equivalent resources.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, all-roots. **Voice:** Observational, playful or educational. **Status:** Needs stronger verification.

**Enthusiastic**
- `distant-opposition.e.01` [shared] {move} takes distant opposition. The kings are on {kingPositions}; {oppositionEffect}.

**Analytical**
- `distant-opposition.a.01` [shared] The king move {move} establishes distant opposition in the verified geometry {kingPositions}.

**Uninterested**
- `distant-opposition.u.01` [shared] {move}: distant opposition.

### `triangulation` · Triangulation

**Eligibility:** Verify the move sequence restores the position with the opposite side to move.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `triangulation.e.01` [shared] {move} is part of the route {kingRouteLine}. It hands the move to the other side in the critical position.

**Analytical**
- `triangulation.a.01` [shared] The triangulation {kingRouteLine} changes the side to move in the relevant position, with {zugzwangReason}.

**Uninterested**
- `triangulation.u.01` [shared] {move} is part of triangulation.

### `rook-ending` · Rook-and-pawn ending

**Eligibility:** Verify an exact ending or state the limits of the engine line.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, tablebase. **Voice:** Observational, playful or educational. **Status:** Needs tablebase.

**Enthusiastic**
- `rook-ending.e.01` [shared] {move} {playedAction}. In this rook ending, the important detail: {playedReason}.

**Analytical**
- `rook-ending.a.01` [shared] In the rook ending, {move} achieves {playedGoal}; {playedReason}.

**Uninterested**
- `rook-ending.u.01` [shared] {move} {playedAction}.

### `queen-ending` · Queen ending

**Eligibility:** Compare checks, shelter and pawn racing without assuming an exact result.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** checks, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `queen-ending.e.01` [shared] {move} {playedAction}. The queen ending hinges on {playedReason}.

**Analytical**
- `queen-ending.a.01` [shared] In the queen ending, {move} achieves {playedGoal}; {playedReason}.

**Uninterested**
- `queen-ending.u.01` [shared] {move} {playedAction}.

### `minor-ending` · Minor-piece ending

**Eligibility:** Verify the bishop or knight’s access to both sides and the relevant pawn threats.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, line. **Voice:** Observational, playful or educational. **Status:** Proposed detector.

**Enthusiastic**
- `minor-ending.e.01` [shared] {move} {playedAction}. Here, {playedReason}.

**Analytical**
- `minor-ending.a.01` [shared] In the minor-piece ending, {move} achieves {playedGoal}; {playedReason}.

**Uninterested**
- `minor-ending.u.01` [shared] {move} {playedAction}.

### `opposite-bishops` · Opposite-coloured bishops

**Eligibility:** Verify square colours and a supported defensive block or winning plan.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** position, tablebase. **Voice:** Observational, playful or educational. **Status:** Needs tablebase.

**Enthusiastic**
- `opposite-bishops.e.01` [shared] {move} {playedAction}. The opposite-coloured bishops matter because {bishopColorEffect}.

**Analytical**
- `opposite-bishops.a.01` [shared] With opposite-coloured bishops, {move} achieves {playedGoal}; {bishopColorEffect}.

**Uninterested**
- `opposite-bishops.u.01` [shared] {move} {playedAction}.

### `basic-mate` · Basic theoretical mate

**Eligibility:** Verify exact material, actual board rules and the mating plan.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, tablebase. **Voice:** Observational, playful or educational. **Status:** Needs tablebase.

**Enthusiastic**
- `basic-mate.e.01` [shared] {move} {playedAction}, using {mateTechnique} to reduce the king's room. {nextMateIdea}.

**Analytical**
- `basic-mate.a.01` [shared] {move} advances the verified {mateTechnique} mating technique; {nextMateIdea}.

**Uninterested**
- `basic-mate.u.01` [shared] {move} progresses the {mateTechnique} mate.

### `technical-conversion` · Conversion efficiency

**Eligibility:** Separate slower mate distance from a changed theoretical outcome.
**Inherited detector hint (not implementation proof):** Any. **Evidence:** mate, line. **Voice:** Excited, warm, or quietly appreciative. **Status:** Proposed detector.

**Enthusiastic**
- `technical-conversion.e.01` [shared] {move} {playedAction}. That's useful conversion technique: {playedReason}.

**Analytical**
- `technical-conversion.a.01` [shared] {move} retains the winning position by {playedMethod}; {playedReason}.

**Uninterested**
- `technical-conversion.u.01` [shared] {move} preserves the winning edge.

## 11. High-frequency personality and contextual overlays

### `pawn-lost-actual` · Actual uncompensated pawn capture

**Eligibility:** Selected move actually captures an enemy pawn; verified line shows net gain of one pawn and no adequate compensation. Do not fire on an earlier move that merely allows capture. Merge with pawn-win-actual into one event.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Your move: gain; opponent move: loss. **Status:** New proposed routing.

**Enthusiastic**
- `pawn-lost-actual.e.01` [shared] {move} picks up the pawn on {captureSquare}. The checked line confirms it is a net pawn gain.
- `pawn-lost-actual.e.02` [your; H] Yoink! {move} wins you the pawn on {captureSquare}.
- `pawn-lost-actual.e.03` [opponent; H] Zoinks. Their move {move} picks up your pawn on {captureSquare}, with no adequate return.

**Analytical**
- `pawn-lost-actual.a.01` [shared] {move} captures the pawn on {captureSquare}, yielding an uncompensated net pawn gain for {moverColor}.

**Uninterested**
- `pawn-lost-actual.u.01` [shared] {move} wins a pawn.
- `pawn-lost-actual.u.02` [shared] {move}. One pawn gone.

### `pawn-loss-threat` · Pawn loss available, not yet played

**Eligibility:** Selected move permits a profitable capture or forced net loss of a pawn in checked continuation; pawn has not yet been captured on the selected move.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover suffers. **Status:** New proposed routing.

**Enthusiastic**
- `pawn-loss-threat.e.01` [shared] After {move}, the pawn on {victimSquare} is available to {captureReply}. That capture is still a possibility, not a capture that has happened yet.

**Analytical**
- `pawn-loss-threat.a.01` [shared] {move} permits the profitable capture {captureReply} of the pawn on {victimSquare}.

**Uninterested**
- `pawn-loss-threat.u.01` [shared] {move} hangs the pawn on {victimSquare}.

### `queen-lost-actual` · Actual uncompensated queen loss

**Eligibility:** Selected move actually captures enemy queen, without a comparable return or compensation in verified continuation. Exclude equal queen trades and sound sacrifices.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Capturer benefits. **Status:** New proposed routing.

**Enthusiastic**
- `queen-lost-actual.e.01` [shared] {move} takes the queen on {captureSquare}. That's an uncompensated material loss for {otherColor}, not a queen trade.
- `queen-lost-actual.e.02` [your] {move} wins you the queen on {captureSquare}. That is quite a lot of material to be collecting in one turn.
- `queen-lost-actual.e.03` [opponent] They take your queen with {move}; the checked line doesn't recover enough material to compensate.

**Analytical**
- `queen-lost-actual.a.01` [shared] {move} captures the queen on {captureSquare}, with no adequate return or compensation in the checked line.

**Uninterested**
- `queen-lost-actual.u.01` [shared] {move} wins the queen.

### `minor-lost-actual` · Actual uncompensated minor-piece loss

**Eligibility:** Selected move actually captures enemy bishop or knight and checked line confirms uncompensated net loss for its owner.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Capturer benefits. **Status:** New proposed routing.

**Enthusiastic**
- `minor-lost-actual.e.01` [shared] {move} picks up the {capturedPiece} on {captureSquare}. The continuation confirms a net piece gain.

**Analytical**
- `minor-lost-actual.a.01` [shared] {move} captures the {capturedPiece} on {captureSquare}, producing an uncompensated net gain.

**Uninterested**
- `minor-lost-actual.u.01` [shared] {move} wins the {capturedPiece}.

### `many-good-options` · Many good choices, but not this one

**Eligibility:** At least three distinct legal alternatives other than played move pass same-depth quality threshold; played move meaningfully inferior. Not a unique-move position.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover errs. **Status:** New proposed routing.

**Enthusiastic**
- `many-good-options.e.01` [shared] {move} is the weaker choice here. {goodMoves} all meet the quality threshold, and {best} would {bestBenefit}.

**Analytical**
- `many-good-options.a.01` [shared] At least three alternatives ({goodMoves}) are acceptable; {move} is meaningfully inferior, with {best} achieving {bestBenefit}.

**Uninterested**
- `many-good-options.u.01` [shared] Better options: {goodMoves}.

### `winning-routine` · Routine move while winning

**Eligibility:** Before and after, mover is winning by configured reliable outcome band; grade Best/Excellent/Good or routine accurate mate progression; no salient tactic or material event.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover benefits. **Status:** New proposed routing.

**Enthusiastic**
- `winning-routine.e.01` [shared] {move} {playedAction}. The winning edge is still there; keep making moves that have a job.
- `winning-routine.e.02` [your] You {playedActionSecondPerson} with {move}. You're still winning; keep the position under control.
- `winning-routine.e.03` [opponent] Your opponent {playedAction} with {move}. They're maintaining the winning edge.

**Analytical**
- `winning-routine.a.01` [shared] {move} {playedAction}; the evaluation remains in the winning band for {moverColor}.

**Uninterested**
- `winning-routine.u.01` [shared] {move} keeps the winning edge.
- `winning-routine.u.02` [shared] {move}. Still winning.

### `equal-routine` · Routine move while equal

**Eligibility:** Before and after roughly equal; acceptable grade; stable search; no salient event.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Neutral. **Status:** New proposed routing.

**Enthusiastic**
- `equal-routine.e.01` [shared] {move} {playedAction}. The position remains balanced, so there's still a game to play.

**Analytical**
- `equal-routine.a.01` [shared] {move} {playedAction}; the position remains approximately equal.

**Uninterested**
- `equal-routine.u.01` [shared] {move}; still equal.
- `equal-routine.u.02` [shared] {move}. Still level.

### `losing-best` · Best move in a lost position

**Eligibility:** Mover already losing with best play and remains losing; grade Best or Excellent, no stronger story; avoid claiming forced loss on centipawn estimate alone.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover resists. **Status:** New proposed routing.

**Enthusiastic**
- `losing-best.e.01` [shared] {move} {playedAction}. The position is still difficult, but this is the strongest resistance the search finds.

**Analytical**
- `losing-best.a.01` [shared] {move} {playedAction}; the losing evaluation persists despite accurate play.

**Uninterested**
- `losing-best.u.01` [shared] {move} is strong resistance.

### `winning-but-error` · Inferior move but still winning

**Eligibility:** Mover remains winning despite meaningful evaluation loss; grade Inaccuracy/Mistake/Blunder as supported; no lost win.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover errs. **Status:** New proposed routing.

**Enthusiastic**
- `winning-but-error.e.01` [shared] {move} gives up some advantage through {reply}. Still winning, but {best} would {bestBenefit}.

**Analytical**
- `winning-but-error.a.01` [shared] {move} incurs an evaluation loss while retaining a winning band; {reply} would {replyBenefit}.

**Uninterested**
- `winning-but-error.u.01` [shared] {move} slips, but remains winning.

### `losing-but-error` · Inferior move while already losing

**Eligibility:** Mover was losing, remains losing, and reliable comparison shows a meaningful further loss.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover errs. **Status:** New proposed routing.

**Enthusiastic**
- `losing-but-error.e.01` [shared] {move} makes the defence harder: {reply} {replyAction}. {best} would {bestBenefit}.

**Analytical**
- `losing-but-error.a.01` [shared] Already losing, {moverColor} concedes further advantage with {move}; {reply} would {replyBenefit}.

**Uninterested**
- `losing-but-error.u.01` [shared] {move} worsens the losing position.

### `quiet-endgame-best` · Quiet accurate endgame move

**Eligibility:** Verified endgame phase; Best/Excellent; no capture, check, promotion, material swing, forced-mate transition or salient motif.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** board/line/evaluation as required by criteria. **Voice:** Short reaction, dry wit, or factual note; Mover plays well. **Status:** New proposed routing.

**Enthusiastic**
- `quiet-endgame-best.e.01` [shared] {move} {playedAction}. Nothing flashy required; {playedReason}.
- `quiet-endgame-best.e.02` [shared; H] {move} {playedAction}. {playedReason}. No fireworks necessary.

**Analytical**
- `quiet-endgame-best.a.01` [shared] The quiet endgame move {move} achieves {playedGoal}; {playedReason}.

**Uninterested**
- `quiet-endgame-best.u.01` [shared] {move} {playedAction}.
- `quiet-endgame-best.u.02` [shared] {move}. Carry on.

## 12. Additional everyday situations and outcome transitions

### `check-only` · Ordinary check

**Eligibility:** Selected move gives legal check, not mate; no verified stronger tactic or claim of material gain.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `check-only.e.01` [shared] {move} gives check from {checkerSquare}. The king's response matters more than the check symbol itself.
- `check-only.e.02` [shared; H] {move} gives check. The king has some paperwork to deal with, but that alone doesn't win material.

**Analytical**
- `check-only.a.01` [shared] {move} gives check by {checker} on {checkerSquare}; no additional tactical gain is established.

**Uninterested**
- `check-only.u.01` [shared] {move} gives check.
- `check-only.u.02` [shared] Check with {move}.

### `check-evasion` · Ordinary legal check evasion

**Eligibility:** Mover was in check and now legally escapes; more than one legal response; no stronger motif.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `check-evasion.e.01` [shared] {move} gets the king out of check by {evasionMethod}. The position can continue.
- `check-evasion.e.02` [shared] {move} answers the check by {evasionMethod}. Back to making choices.

**Analytical**
- `check-evasion.a.01` [shared] {move} legally resolves the check from {checker} by {evasionMethod}.

**Uninterested**
- `check-evasion.u.01` [shared] {move} answers the check.

### `rook-won-actual` · Actual uncompensated rook capture

**Eligibility:** Selected move captures enemy rook; verified net rook-value gain without adequate compensation; no equal trade.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `rook-won-actual.e.01` [shared] {move} takes the rook on {captureSquare}. That's a net rook gain in the checked continuation.

**Analytical**
- `rook-won-actual.a.01` [shared] {move} captures a rook on {captureSquare} without adequate compensation for {otherColor}.

**Uninterested**
- `rook-won-actual.u.01` [shared] {move} wins a rook.

### `queen-hang` · Queen left available

**Eligibility:** Selected move allows profitable queen capture or forced queen loss; not yet captured; no adequate compensation.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `queen-hang.e.01` [shared] {move} leaves the queen on {victimSquare} available to {captureReply}. That is the immediate tactical problem.
- `queen-hang.e.02` [your] Your queen on {victimSquare} is available to {captureReply}. {move} permits that profitable capture.
- `queen-hang.e.03` [opponent] Their queen on {victimSquare} is available to you with {captureReply}. Check the continuation before taking it.

**Analytical**
- `queen-hang.a.01` [shared] {move} permits uncompensated queen loss through {captureReply}.

**Uninterested**
- `queen-hang.u.01` [shared] {move} hangs the queen to {captureReply}.

### `rook-hang` · Rook left available

**Eligibility:** Selected move allows profitable rook capture; no compensation; not yet captured.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `rook-hang.e.01` [shared] {move} leaves the rook on {victimSquare} available to {captureReply}. Check the opponent's captures before committing.

**Analytical**
- `rook-hang.a.01` [shared] After {move}, {captureReply} wins the rook on {victimSquare} without adequate compensation.

**Uninterested**
- `rook-hang.u.01` [shared] {move} hangs the rook to {captureReply}.

### `missed-free-piece` · Missed material win

**Eligibility:** Preferred move wins uncompensated material; selected move fails to retain that opportunity.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `missed-free-piece.e.01` [shared] {best} could have won {target} through {bestLine}. {move} leaves that material opportunity unused.

**Analytical**
- `missed-free-piece.a.01` [shared] The legal alternative {best} wins uncompensated {target}; {move} misses the gain.

**Uninterested**
- `missed-free-piece.u.01` [shared] Missed {target} with {best}.

### `mate-still-winning` · Forced mate disappears but mover still winning

**Eligibility:** Before selected move mover had reliable forced mate; after no reliable mate score but position remains winning; no assumption mate impossible.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `mate-still-winning.e.01` [shared] {move} loses the verified forced mate, but not the winning edge. {best} was the direct finish with {bestLine}.

**Analytical**
- `mate-still-winning.a.01` [shared] After {move}, the prior forced mate is no longer established, but the evaluation remains winning.

**Uninterested**
- `mate-still-winning.u.01` [shared] {move} drops the mate, not the advantage.

### `mate-distance-shorter` · Mating route gets shorter

**Eligibility:** Comparable reliable mate scores show a shorter mate for mover after accounting for consumed move; distinguish defender error.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `mate-distance-shorter.e.01` [shared] {move} finds a faster finish than the earlier route. The new line is {playedLine}.

**Analytical**
- `mate-distance-shorter.a.01` [shared] The verified mate distance for {moverColor} shortens from {expectedRootMateDistance} to {playedRootMateDistance}, measured from the same root.

**Uninterested**
- `mate-distance-shorter.u.01` [shared] {move} finds a shorter mate.

### `defender-mate-resist` · Best resistance against forced mate

**Eligibility:** Mover faces forced mate before and after; selected move among longest verified legal resistance routes.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `defender-mate-resist.e.01` [shared] {move} {playedAction}. Mate remains forced, but this is among the longest available defences.

**Analytical**
- `defender-mate-resist.a.01` [shared] {move} provides maximal verified resistance against the forced mate; {otherColor} retains mate in {afterMateDistance}.

**Uninterested**
- `defender-mate-resist.u.01` [shared] {move} prolongs the defence.

### `defender-mate-shortens` · Defender hastens own forced loss

**Eligibility:** Mover faces forced mate and selected move gives attacker shorter mate than best resistance, with comparable distances.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `defender-mate-shortens.e.01` [shared] {move} allows a quicker finish starting with {reply}. {best} would have offered longer resistance, though not a save.

**Analytical**
- `defender-mate-shortens.a.01` [shared] {move} reduces the attacker’s mate distance compared with the best resistance {best}; {reply} starts the shorter line.

**Uninterested**
- `defender-mate-shortens.u.01` [shared] {move} allows a faster mate.

### `winning-to-losing` · Winning position becomes losing

**Eligibility:** Reliable outcome flips from mover winning to mover losing; use Catastrophe only under its separate confirmed grade rule.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `winning-to-losing.e.01` [shared] {move} turns a winning position into a losing one. The concrete problem is {reply}: {replyOutcome}.

**Analytical**
- `winning-to-losing.a.01` [shared] The mover-relative outcome changes from winning to losing after {move}; {reply} would {replyBenefit}.

**Uninterested**
- `winning-to-losing.u.01` [shared] {move} flips the advantage to the other side.

### `equal-to-losing` · Equal position becomes losing

**Eligibility:** Reliable evaluation changes from equal to mover losing; no required mate proof.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `equal-to-losing.e.01` [shared] {move} breaks the balance. {reply} would {replyBenefit}; {best} would {bestBenefit}.

**Analytical**
- `equal-to-losing.a.01` [shared] The position changes from approximately equal to losing for {moverColor}; {reply} would {replyBenefit}.

**Uninterested**
- `equal-to-losing.u.01` [shared] {move} turns equality into a losing position.

### `losing-to-equal` · Losing position recovers to equal

**Eligibility:** The mover was losing before the preceding opponent error; that error creates an equalising resource and selected move successfully exploits it, retaining equality. Do not attribute the entire swing to the selected move.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `losing-to-equal.e.01` [shared] {previousMove} offered a way back into the game, and {move} takes it by {playedMethod}. The position is level again.

**Analytical**
- `losing-to-equal.a.01` [shared] After {previousMove} created an equalising resource, {move} retains equality by {playedMethod}.

**Uninterested**
- `losing-to-equal.u.01` [shared] {move} takes the equalising chance.

### `losing-to-winning` · Losing position becomes winning

**Eligibility:** The mover was losing before the preceding opponent error; that error creates a winning chance and selected move successfully exploits it. Confirm winning evaluation after selected move. Attribute the initial swing to the previous error, not the selected reply.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `losing-to-winning.e.01` [shared] {previousMove} changed the game, and {move} capitalises on it: {playedReason}. The former losing side now has the winning edge.

**Analytical**
- `losing-to-winning.a.01` [shared] {previousMove} created the winning resource; {move} exploits it, retaining a winning evaluation for {moverColor}.

**Uninterested**
- `losing-to-winning.u.01` [shared] {move} takes the winning chance.

### `opening-exit` · First move outside opening book

**Eligibility:** Book matched previous position/moves; selected legal move not in configured book; not inherently inaccurate.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `opening-exit.e.01` [shared] {move} leaves the configured opening book. It {boardAction}; leaving theory isn't itself a mistake.

**Analytical**
- `opening-exit.a.01` [shared] {move} is outside the matched opening-book continuation; it {boardAction}.

**Uninterested**
- `opening-exit.u.01` [shared] {move} leaves book.

### `promotion-quiet` · Routine safe promotion

**Eligibility:** Actual promotion, no immediate mate, decisive newly created threat or material loss; chosen piece supported by evaluation.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `promotion-quiet.e.01` [shared] {move} turns the pawn on {from} into a {promotionPiece}.

**Analytical**
- `promotion-quiet.a.01` [shared] {move} promotes the pawn to a {promotionPiece} on {dest}.

**Uninterested**
- `promotion-quiet.u.01` [shared] {move}: {promotionPiece} promotion.

### `safe-trade-while-ahead` · Even exchange with advantage preserved

**Eligibility:** Even material exchange confirmed; mover winning before and after; simplifies without conceding relevant advantage.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `safe-trade-while-ahead.e.01` [shared] {move} begins an even exchange, {tradeLine}. The winning advantage survives, with less material to manage.

**Analytical**
- `safe-trade-while-ahead.a.01` [shared] The exchange {tradeLine} initiated by {move} is materially even and retains the winning evaluation.

**Uninterested**
- `safe-trade-while-ahead.u.01` [shared] {move} trades safely while ahead.

### `ordinary-recapture` · Ordinary recapture

**Eligibility:** Selected move recaptures on same square as previous capture; no special tactic or net-material assertion unless verified.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `ordinary-recapture.e.01` [shared] {move} takes back on {captureSquare}. Straightforward recapture.
- `ordinary-recapture.e.02` [shared] {move} takes back on {captureSquare}. Fair exchange if the line confirms it; no free material assumed.

**Analytical**
- `ordinary-recapture.a.01` [shared] {move} recaptures {capturedTarget} on the previous capture square, {captureSquare}.

**Uninterested**
- `ordinary-recapture.u.01` [shared] {move} recaptures on {captureSquare}.
- `ordinary-recapture.u.02` [shared] {move}. Takes back.

### `only-good-not-forced` · Only strong move found, not only legal

**Eligibility:** At least two legal moves; exactly one passes quality threshold among exhaustive or adequately proven candidates; do not claim forced win/draw unless verified.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `only-good-not-forced.e.01` [shared] {move} is the only move that meets the quality threshold. Other moves are legal, but {badAlternative} would allow {badOutcome}.

**Analytical**
- `only-good-not-forced.a.01` [shared] Among the verified legal alternatives, only {move} is acceptable; {badAlternative} fails because {badReason}.

**Uninterested**
- `only-good-not-forced.u.01` [shared] {move} is the only good move.

### `quiet-defence` · Quiet defensive move

**Eligibility:** Verified defensive purpose without forcing check/capture; no unsupported claim of unique move.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `quiet-defence.e.01` [shared] {move} isn't a check or capture, but it stops {oldThreat} by {playedMethod}.

**Analytical**
- `quiet-defence.a.01` [shared] The quiet defensive move {move} prevents {oldThreat}; {playedReason}.

**Uninterested**
- `quiet-defence.u.01` [shared] {move} quietly stops {oldThreat}.

### `resignation` · Game ends by resignation

**Eligibility:** PGN termination explicitly confirms resigning side; selected move is final recorded move; identify actual resigning player, not inferred from eval. The resigning side need not be the last mover.
**Inherited detector hint (not implementation proof):** Any compatible with event. **Evidence:** verified board/line/history/evaluation as required. **Voice:** Conversational, factual, playful when appropriate. **Status:** New proposed routing.

**Enthusiastic**
- `resignation.e.01` [shared] {move} is the final recorded move. {resigningColor} resigned; the result is {result}. {finalContext}.
- `resignation.e.02` [your] The game ends after your move {move}. {resigningColor} resigned; {result}.
- `resignation.e.03` [opponent] Their move {move} is the last move played. {resigningColor} resigned; {result}.

**Analytical**
- `resignation.a.01` [shared] The game terminates by resignation of {resigningColor} after {move}; result {result}.

**Uninterested**
- `resignation.u.01` [shared] {move}; {resigningColor} resigned.
- `resignation.u.02` [shared] {resigningColor} resigned after {move}.

## 13. Grade-only fallback when specific reasons are unavailable

### `grade-only-brilliant` · Brilliant without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Brilliant. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-brilliant.e.01` [shared] {move} {boardAction}. The Brilliant grade is confirmed, but the mechanism is not yet verified.

**Analytical**
- `grade-only-brilliant.a.01` [shared] {move} {boardAction}; Brilliant classification, mechanism unconfirmed.

**Uninterested**
- `grade-only-brilliant.u.01` [shared] {move}: Brilliant.

### `grade-only-great` · Great without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Great. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-great.e.01` [shared] {move} {boardAction}. The current search prefers {best} ({bestEval} versus {eval}); the exact reason is not confirmed.
- `grade-only-great.e.02` [shared] {move} {boardAction}. It receives Great; the search has not established why it is uniquely important.

**Analytical**
- `grade-only-great.a.01` [shared] The mover-relative scores are {eval} for {move} and {bestEval} for {best}; the causal mechanism is unconfirmed.
- `grade-only-great.a.02` [shared] {move} {boardAction}; Great classification. Neither a causal explanation nor uniqueness is established.

**Uninterested**
- `grade-only-great.u.01` [shared] {move}: Great.

### `grade-only-best` · Best without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Best. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-best.e.01` [shared] {move} {boardAction}. Among the strongest choices in the current search.

**Analytical**
- `grade-only-best.a.01` [shared] {move} {boardAction}; classified Best.

**Uninterested**
- `grade-only-best.u.01` [shared] {move}: Best.

### `grade-only-excellent` · Excellent without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Excellent. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-excellent.e.01` [shared] {move} {boardAction}. The current search prefers {best} ({bestEval} versus {eval}); the exact reason is not confirmed.
- `grade-only-excellent.e.02` [shared] {move} {boardAction}. The search rates it close to the preferred move.

**Analytical**
- `grade-only-excellent.a.01` [shared] The mover-relative scores are {eval} for {move} and {bestEval} for {best}; the causal mechanism is unconfirmed.
- `grade-only-excellent.a.02` [shared] {move} {boardAction}; classified Excellent.

**Uninterested**
- `grade-only-excellent.u.01` [shared] {move}: Excellent.

### `grade-only-good` · Good without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Good. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-good.e.01` [shared] {move} {boardAction}. The current search prefers {best} ({bestEval} versus {eval}); the exact reason is not confirmed.
- `grade-only-good.e.02` [shared] {move} {boardAction}. Playable, though the review identifies a stronger option.

**Analytical**
- `grade-only-good.a.01` [shared] The mover-relative scores are {eval} for {move} and {bestEval} for {best}; the causal mechanism is unconfirmed.
- `grade-only-good.a.02` [shared] {move} {boardAction}; classified Good.

**Uninterested**
- `grade-only-good.u.01` [shared] {move}: Good.

### `grade-only-book` · Book without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Book. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-book.e.01` [shared] {move} {boardAction}. It matches the configured opening book.

**Analytical**
- `grade-only-book.a.01` [shared] {move} {boardAction}; verified book entry.

**Uninterested**
- `grade-only-book.u.01` [shared] {move}: Book.

### `grade-only-forced` · Forced without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Forced. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-forced.e.01` [shared] {move} is the only legal move.

**Analytical**
- `grade-only-forced.a.01` [shared] The legal move generator identifies only {move}.

**Uninterested**
- `grade-only-forced.u.01` [shared] Only legal move: {move}.

### `grade-only-inaccuracy` · Inaccuracy without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Inaccuracy. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-inaccuracy.e.01` [shared] {move} {boardAction}. The current search prefers {best} ({bestEval} versus {eval}); the exact reason is not confirmed.
- `grade-only-inaccuracy.e.02` [shared] {move} {boardAction}. The review marks a modest loss of accuracy; the cause is not confirmed.

**Analytical**
- `grade-only-inaccuracy.a.01` [shared] The mover-relative scores are {eval} for {move} and {bestEval} for {best}; the causal mechanism is unconfirmed.
- `grade-only-inaccuracy.a.02` [shared] {move} {boardAction}; Inaccuracy, concrete mechanism unverified.

**Uninterested**
- `grade-only-inaccuracy.u.01` [shared] {move}: Inaccuracy.

### `grade-only-mistake` · Mistake without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Mistake. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-mistake.e.01` [shared] {move} {boardAction}. The current search prefers {best} ({bestEval} versus {eval}); the exact reason is not confirmed.
- `grade-only-mistake.e.02` [shared] {move} {boardAction}. The review finds a meaningful error, but the specific consequence is not confirmed.

**Analytical**
- `grade-only-mistake.a.01` [shared] The mover-relative scores are {eval} for {move} and {bestEval} for {best}; the causal mechanism is unconfirmed.
- `grade-only-mistake.a.02` [shared] {move} {boardAction}; Mistake, causal mechanism unconfirmed.

**Uninterested**
- `grade-only-mistake.u.01` [shared] {move}: Mistake.

### `grade-only-miss` · Miss without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Miss. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-miss.e.01` [shared] {move} {boardAction}. The current search prefers {best} ({bestEval} versus {eval}); the exact reason is not confirmed.
- `grade-only-miss.e.02` [shared] {move} {boardAction}. The review identifies a missed opportunity; the precise resource is unconfirmed.

**Analytical**
- `grade-only-miss.a.01` [shared] The mover-relative scores are {eval} for {move} and {bestEval} for {best}; the causal mechanism is unconfirmed.
- `grade-only-miss.a.02` [shared] {move} {boardAction}; Miss classification, resource unconfirmed.

**Uninterested**
- `grade-only-miss.u.01` [shared] {move}: Miss.

### `grade-only-blunder` · Blunder without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Blunder. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-blunder.e.01` [shared] {move} {boardAction}. The current search prefers {best} ({bestEval} versus {eval}); the exact reason is not confirmed.
- `grade-only-blunder.e.02` [shared] {move} {boardAction}. The review finds a major evaluation loss, but the exact cause is unconfirmed.

**Analytical**
- `grade-only-blunder.a.01` [shared] The mover-relative scores are {eval} for {move} and {bestEval} for {best}; the causal mechanism is unconfirmed.
- `grade-only-blunder.a.02` [shared] {move} {boardAction}; Blunder, causal mechanism unconfirmed.

**Uninterested**
- `grade-only-blunder.u.01` [shared] {move}: Blunder.

### `grade-only-catastrophe` · Catastrophe without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Catastrophe. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-catastrophe.e.01` [shared] {move} {boardAction}. The confirmed Catastrophe classification indicates a short mate was conceded and converted.

**Analytical**
- `grade-only-catastrophe.a.01` [shared] {move} {boardAction}; confirmed Catastrophe under the classifier’s historical conversion rule.

**Uninterested**
- `grade-only-catastrophe.u.01` [shared] {move}: Catastrophe.

### `grade-only-pending` · Pending without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Pending. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-pending.e.01` [shared] Review of {move} is incomplete.

**Analytical**
- `grade-only-pending.a.01` [shared] Analysis of {move} is pending.

**Uninterested**
- `grade-only-pending.u.01` [shared] {move}: pending.

### `grade-only-unrated` · Unrated without a verified explanation

**Eligibility:** Final reliable displayed grade matches exactly; no stronger verified context. Pending/Unrated only on diagnostic surfaces. Forced requires legal move count; Book requires book membership; Catastrophe requires final classifier confirmation. Do not infer a sacrifice, tactic or exact consequence from grade alone.
**Inherited detector hint (not implementation proof):** Unrated. **Evidence:** final grade and required grade facts. **Voice:** Reaction only, no invented chess facts. **Status:** New proposed routing.

**Enthusiastic**
- `grade-only-unrated.e.01` [shared] {move} {boardAction}. The search does not support a reliable grade.

**Analytical**
- `grade-only-unrated.a.01` [shared] {move} {boardAction}; classification unavailable.

**Uninterested**
- `grade-only-unrated.u.01` [shared] {move}: Unrated.

## 14. Optional second-sentence and modular detail library
These are optional details only, not independently selected full move messages. Apply branch and role guards and deduplicate against the chosen main line.

### `assessment-grade` · Assessment

**Eligibility:** board. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `assessment-grade.e.01` [shared] {move} is graded {grade}.

**Analytical**
- `assessment-grade.a.01` [shared] Classification: {grade}.

**Uninterested**
- `assessment-grade.u.01` [shared] {grade}.

### `assessment-forced` · Assessment

**Eligibility:** legality. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `assessment-forced.e.01` [shared] There was no other legal move besides {move}.

**Analytical**
- `assessment-forced.a.01` [shared] Legal move count: one.

**Uninterested**
- `assessment-forced.u.01` [shared] Only legal move.

### `assessment-book` · Assessment

**Eligibility:** book. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `assessment-book.e.01` [shared] This is still part of {opening} theory.

**Analytical**
- `assessment-book.a.01` [shared] The position and move match {opening}.

**Uninterested**
- `assessment-book.u.01` [shared] Book move.

### `assessment-uncertain` · Assessment

**Eligibility:** evaluation. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `assessment-uncertain.e.01` [shared] The exact cause of the evaluation difference isn't confirmed.

**Analytical**
- `assessment-uncertain.a.01` [shared] No verified causal explanation is available.

**Uninterested**
- `assessment-uncertain.u.01` [shared] Cause unconfirmed.

### `consequence-capture` · Board consequence

**Eligibility:** board. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `consequence-capture.e.01` [shared] The capture is on {captureSquare}, where {capturedTarget} was sitting.

**Analytical**
- `consequence-capture.a.01` [shared] {capturedTarget} is removed from {captureSquare}.

**Uninterested**
- `consequence-capture.u.01` [shared] Takes {capturedTarget}.

### `consequence-attacked` · Board consequence

**Eligibility:** motif. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `consequence-attacked.e.01` [shared] From {dest}, the {movingPiece} also attacks {target}.

**Analytical**
- `consequence-attacked.a.01` [shared] The {movingPiece} on {dest} newly attacks {target}.

**Uninterested**
- `consequence-attacked.u.01` [shared] Attacks {target}.

### `consequence-line` · Board consequence

**Eligibility:** position. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `consequence-line.e.01` [shared] The move opens {ray} for {sliderPiece}.

**Analytical**
- `consequence-line.a.01` [shared] {ray} becomes accessible to {sliderPiece}.

**Uninterested**
- `consequence-line.u.01` [shared] Opens {ray}.

### `consequence-king` · Board consequence

**Eligibility:** checks. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `consequence-king.e.01` [shared] The king now has access to {escapeSquare}.

**Analytical**
- `consequence-king.a.01` [shared] A legal king escape becomes available at {escapeSquare}.

**Uninterested**
- `consequence-king.u.01` [shared] Escape: {escapeSquare}.

### `consequence-restrict` · Board consequence

**Eligibility:** position. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `consequence-restrict.e.01` [shared] Notice that {target} no longer has access to {squares}.

**Analytical**
- `consequence-restrict.a.01` [shared] The move removes access to {squares} for {target}.

**Uninterested**
- `consequence-restrict.u.01` [shared] Restricts {target}.

### `motif-create` · Creates a motif

**Eligibility:** motif. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `motif-create.e.01` [shared] That's {motif}: {motifMechanism}.

**Analytical**
- `motif-create.a.01` [shared] The created motif is {motif}, specifically {motifMechanism}.

**Uninterested**
- `motif-create.u.01` [shared] Creates {motif}.

### `motif-threaten` · Threatens a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `motif-threaten.e.01` [shared] The new threat is {threat}.

**Analytical**
- `motif-threaten.a.01` [shared] The move threatens {threat}.

**Uninterested**
- `motif-threaten.u.01` [shared] Threat: {threat}.

### `motif-exploit` · Allows a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `motif-exploit.e.01` [shared] The reply {reply} would exploit {motifMechanism}.

**Analytical**
- `motif-exploit.a.01` [shared] {reply} exploits the verified motif {motif} through {replyMethod}.

**Uninterested**
- `motif-exploit.u.01` [shared] Allows {motif} with {reply}.

### `motif-alternate` · Alternative uses a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `motif-alternate.e.01` [shared] The trick in {best} is {motifMechanism}.

**Analytical**
- `motif-alternate.a.01` [shared] The preferred branch uses {motif}: {bestReason}.

**Uninterested**
- `motif-alternate.u.01` [shared] {best} uses {motif}.

### `motif-prevent` · Prevents a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `motif-prevent.e.01` [shared] It also stops {oldThreat} by {playedMethod}.

**Analytical**
- `motif-prevent.a.01` [shared] The prior threat {oldThreat} is neutralised by {playedMethod}.

**Uninterested**
- `motif-prevent.u.01` [shared] Stops {oldThreat}.

### `motif-overlook` · Overlooks a motif

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `motif-overlook.e.01` [shared] There was the tactic {motif} available with {best}: {bestReason}.

**Analytical**
- `motif-overlook.a.01` [shared] The missed motif {motif} is demonstrated by {bestLine}.

**Uninterested**
- `motif-overlook.u.01` [shared] Misses {motif} with {best}.

### `motif-later` · Occurs later in the line

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `motif-later.e.01` [shared] The point becomes clear further along the line, at {followup}: {followupReason}.

**Analytical**
- `motif-later.a.01` [shared] At {followup} in the checked branch, {motifMechanism}.

**Uninterested**
- `motif-later.u.01` [shared] Later: {followup}.

### `motif-possible` · Possible continuation

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `motif-possible.e.01` [shared] If {reply}, {followup} would {followupBenefit}.

**Analytical**
- `motif-possible.a.01` [shared] The sample branch {reply}, {followup} produces {branchOutcome}.

**Uninterested**
- `motif-possible.u.01` [shared] If {reply}, then {followup}.

### `reply-capture` · Opponent reply

**Eligibility:** line, material. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-capture.e.01` [shared] The answer {reply} would take {replyCaptureTarget}.

**Analytical**
- `reply-capture.a.01` [shared] The reply {reply} captures {replyCaptureTarget} in the analysed branch.

**Uninterested**
- `reply-capture.u.01` [shared] {reply} takes {replyCaptureTarget}.

### `reply-check` · Opponent reply

**Eligibility:** line, checks. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-check.e.01` [shared] Watch the check {reply}; {replyReason}.

**Analytical**
- `reply-check.a.01` [shared] The checked continuation includes the reply {reply}, giving check from {replyCheckerSquare}.

**Uninterested**
- `reply-check.u.01` [shared] Reply: {reply}, check.

### `reply-fork` · Opponent reply

**Eligibility:** line, motif. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-fork.e.01` [shared] With {reply}, the other side would attack {replyTargetA} and {replyTargetB} at once.

**Analytical**
- `reply-fork.a.01` [shared] The reply {reply} forks {replyTargetA} and {replyTargetB}.

**Uninterested**
- `reply-fork.u.01` [shared] {reply} forks {replyTargetA} and {replyTargetB}.

### `reply-pin` · Opponent reply

**Eligibility:** line, motif. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-pin.e.01` [shared] The reply {reply} would pin {replyTargetA} to {replyTargetB}.

**Analytical**
- `reply-pin.a.01` [shared] {reply} creates a pin of {replyTargetA} to {replyTargetB}.

**Uninterested**
- `reply-pin.u.01` [shared] {reply} pins {replyTargetA}.

### `reply-sacrifice` · Opponent reply

**Eligibility:** line, sacrifice. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-sacrifice.e.01` [shared] The reply {reply} offers {replySacPiece}, but {replySacOutcome}.

**Analytical**
- `reply-sacrifice.a.01` [shared] The counter-sacrifice {reply} is supported by {replySacOutcome}.

**Uninterested**
- `reply-sacrifice.u.01` [shared] {reply} sacrifices {replySacPiece}.

### `reply-defence` · Opponent reply

**Eligibility:** line, threat. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-defence.e.01` [shared] The other side could stop the threat with {reply}, by {replyMethod}.

**Analytical**
- `reply-defence.a.01` [shared] {reply} neutralises the verified threat by {replyMethod}.

**Uninterested**
- `reply-defence.u.01` [shared] {reply} defends.

### `reply-position` · Opponent reply

**Eligibility:** line, position. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-position.e.01` [shared] The reply {reply} would {replyBenefit}.

**Analytical**
- `reply-position.a.01` [shared] {reply} achieves {replyGoal} in the checked branch.

**Uninterested**
- `reply-position.u.01` [shared] Reply: {reply}.

### `reply-mate` · Opponent reply

**Eligibility:** line, mate. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-mate.e.01` [shared] The mating route starts with {reply}, and the other side has mate in {afterMateDistance}.

**Analytical**
- `reply-mate.a.01` [shared] {reply} begins a forced mate in {afterMateDistance} for {otherColor}.

**Uninterested**
- `reply-mate.u.01` [shared] Mate starts with {reply}.

### `reply-draw` · Opponent reply

**Eligibility:** line, draw. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-draw.e.01` [shared] {reply} would hold a draw by {replyMethod}.

**Analytical**
- `reply-draw.a.01` [shared] The reply {reply} preserves a draw through {replyMethod}.

**Uninterested**
- `reply-draw.u.01` [shared] {reply} holds a draw.

### `reply-quiet` · Opponent reply

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-quiet.e.01` [shared] The preferred reply isn't a check or capture: {reply}. It would {replyBenefit}.

**Analytical**
- `reply-quiet.a.01` [shared] The quiet reply {reply} achieves {replyGoal}.

**Uninterested**
- `reply-quiet.u.01` [shared] Quiet reply: {reply}.

### `reply-uncertain` · Opponent reply

**Eligibility:** evaluation, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `reply-uncertain.e.01` [shared] The current search suggests {reply}, but the consequence isn't established.

**Analytical**
- `reply-uncertain.a.01` [shared] {reply} is the current candidate reply; its concrete effect remains unverified.

**Uninterested**
- `reply-uncertain.u.01` [shared] Candidate reply: {reply}.

### `line-follow` · Continuation

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `line-follow.e.01` [shared] Try replaying {playedLine}; watch what happens to {target}.

**Analytical**
- `line-follow.a.01` [shared] Sample continuation: {playedLine}.

**Uninterested**
- `line-follow.u.01` [shared] Line: {playedLine}.

### `line-checks` · Continuation

**Eligibility:** checks, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `line-checks.e.01` [shared] The checks in this line are {checks}.

**Analytical**
- `line-checks.a.01` [shared] The analysed checking sequence is {checkSequence}.

**Uninterested**
- `line-checks.u.01` [shared] Checks: {checks}.

### `line-mate` · Continuation

**Eligibility:** mate, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `line-mate.e.01` [shared] One route to the verified mate is {playedLine}.

**Analytical**
- `line-mate.a.01` [shared] Sample mating continuation: {playedLine}.

**Uninterested**
- `line-mate.u.01` [shared] Mate line: {playedLine}.

### `line-draw` · Continuation

**Eligibility:** draw, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `line-draw.e.01` [shared] The drawing continuation to study is {drawLine}.

**Analytical**
- `line-draw.a.01` [shared] Verified drawing resource: {drawLine}.

**Uninterested**
- `line-draw.u.01` [shared] Draw line: {drawLine}.

### `material-pawn` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-pawn.e.01` [shared] The net change is one pawn for {materialBeneficiary}.

**Analytical**
- `material-pawn.a.01` [shared] The checked material delta is one pawn in favour of {materialBeneficiary}.

**Uninterested**
- `material-pawn.u.01` [shared] Net: one pawn for {materialBeneficiary}.

### `material-minor` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-minor.e.01` [shared] The exchanges leave {materialBeneficiary} with a net gain of {netMaterialLabel}.

**Analytical**
- `material-minor.a.01` [shared] The checked net material gain is {netMaterialLabel} for {materialBeneficiary}.

**Uninterested**
- `material-minor.u.01` [shared] Net: {netMaterialLabel} for {materialBeneficiary}.

### `material-exchange` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-exchange.e.01` [shared] After the captures, {materialBeneficiary} wins the exchange.

**Analytical**
- `material-exchange.a.01` [shared] The verified rook-versus-minor imbalance favours {materialBeneficiary}.

**Uninterested**
- `material-exchange.u.01` [shared] Exchange for {materialBeneficiary}.

### `material-rook` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-rook.e.01` [shared] Count the recaptures and {materialBeneficiary} is a rook better off than before the line.

**Analytical**
- `material-rook.a.01` [shared] The verified net change is one rook in favour of {materialBeneficiary}.

**Uninterested**
- `material-rook.u.01` [shared] Net rook for {materialBeneficiary}.

### `material-queen` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-queen.e.01` [shared] The line ends with a net queen gain for {materialBeneficiary}.

**Analytical**
- `material-queen.a.01` [shared] The verified net change is one queen in favour of {materialBeneficiary}.

**Uninterested**
- `material-queen.u.01` [shared] Net queen for {materialBeneficiary}.

### `material-even` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-even.e.01` [shared] The captures balance out materially in this line.

**Analytical**
- `material-even.a.01` [shared] The verified material delta is zero.

**Uninterested**
- `material-even.u.01` [shared] Material exchange is even.

### `material-temporary` · Material consequence

**Eligibility:** material, sacrifice, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-temporary.e.01` [shared] The material comes back at {recoveryMove}.

**Analytical**
- `material-temporary.a.01` [shared] The temporary material deficit is recovered with {recoveryMove}.

**Uninterested**
- `material-temporary.u.01` [shared] Recovered at {recoveryMove}.

### `material-compensation` · Material consequence

**Eligibility:** sacrifice, position, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-compensation.e.01` [shared] The material offer buys {sacBenefit}.

**Analytical**
- `material-compensation.a.01` [shared] The verified compensation for the material deficit is {sacBenefit}.

**Uninterested**
- `material-compensation.u.01` [shared] Compensation: {sacBenefit}.

### `material-insufficient` · Material consequence

**Eligibility:** sacrifice, evaluation, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-insufficient.e.01` [shared] There isn't enough compensation: {replyOutcome}.

**Analytical**
- `material-insufficient.a.01` [shared] The checked continuation establishes insufficient compensation for {netMaterialLabel}.

**Uninterested**
- `material-insufficient.u.01` [shared] Insufficient compensation.

### `material-recapture-loss` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-recapture-loss.e.01` [shared] Even after taking back with {recaptureMove}, {moverColor} loses {netMaterialLabel}.

**Analytical**
- `material-recapture-loss.a.01` [shared] The recapture {recaptureMove} does not recover the net loss of {netMaterialLabel}.

**Uninterested**
- `material-recapture-loss.u.01` [shared] Recapture still loses {netMaterialLabel}.

### `material-none` · Material consequence

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `material-none.e.01` [shared] The idea here is {playedGoal}, not a material gain.

**Analytical**
- `material-none.a.01` [shared] The verified continuation has no material gain; its benefit is {playedGoal}.

**Uninterested**
- `material-none.u.01` [shared] No net material gain.

### `alternative-plan` · Better alternative

**Eligibility:** position, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `alternative-plan.e.01` [shared] {best} would {bestBenefit}, rather than {playedGoal}.

**Analytical**
- `alternative-plan.a.01` [shared] The preferred move {best} achieves {bestGoal} by {bestMethod}.

**Uninterested**
- `alternative-plan.u.01` [shared] Better plan: {best}.

### `alternative-tactic` · Better alternative

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `alternative-tactic.e.01` [shared] With {best}, the tactic is {bestReason}.

**Analytical**
- `alternative-tactic.a.01` [shared] {bestLine} demonstrates the tactical improvement with {best}.

**Uninterested**
- `alternative-tactic.u.01` [shared] Tactical alternative: {best}.

### `alternative-score` · Better alternative

**Eligibility:** evaluation. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `alternative-score.e.01` [shared] The search scores {best} at {bestEval}, compared with {eval} for {move}.

**Analytical**
- `alternative-score.a.01` [shared] Mover-relative evaluations: {best} {bestEval}, {move} {eval}.

**Uninterested**
- `alternative-score.u.01` [shared] {best}: {bestEval}.

### `alternative-draw` · Better alternative

**Eligibility:** draw, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `alternative-draw.e.01` [shared] {best} would hold by {bestMethod}.

**Analytical**
- `alternative-draw.a.01` [shared] The alternative {best} retains a draw through {bestMethod}.

**Uninterested**
- `alternative-draw.u.01` [shared] Drawing move: {best}.

### `alternative-only` · Better alternative

**Eligibility:** all-roots, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `alternative-only.e.01` [shared] Only {best} meets the verified quality threshold; {badAlternative} allows {badOutcome}.

**Analytical**
- `alternative-only.a.01` [shared] The exhaustive comparison identifies {best} as the sole acceptable move.

**Uninterested**
- `alternative-only.u.01` [shared] Only good move: {best}.

### `takeaway-check` · Takeaway

**Eligibility:** checks, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `takeaway-check.e.01` [shared] Before moving the {movingPiece} from {from}, check whether {oldThreat} becomes available.

**Analytical**
- `takeaway-check.a.01` [shared] A relevant calculation step is to verify {oldThreat} after moving the {movingPiece}.

**Uninterested**
- `takeaway-check.u.01` [shared] Check {oldThreat} first.

### `takeaway-count` · Takeaway

**Eligibility:** material, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `takeaway-count.e.01` [shared] Count through {lastMaterialMove}, not just the capture at {firstMaterialMove}.

**Analytical**
- `takeaway-count.a.01` [shared] Evaluate net material after {lastMaterialMove}, including the preceding recaptures.

**Uninterested**
- `takeaway-count.u.01` [shared] Count through {lastMaterialMove}.

### `takeaway-target` · Takeaway

**Eligibility:** motif, line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `takeaway-target.e.01` [shared] Before leaving {from}, check whether {target} still has adequate protection.

**Analytical**
- `takeaway-target.a.01` [shared] The defensive relationship between {movingPiece} and {target} should be checked before relocating the former.

**Uninterested**
- `takeaway-target.u.01` [shared] Check the defence of {target}.

### `takeaway-thread` · Takeaway

**Eligibility:** line. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `takeaway-thread.e.01` [shared] Compare {move1} with {move2}: the shared issue is {recurringReason}.

**Analytical**
- `takeaway-thread.a.01` [shared] The same mechanism {motif} appears at {move1} and {move2}.

**Uninterested**
- `takeaway-thread.u.01` [shared] Review {move1} and {move2}.

### `takeaway-fallback` · Takeaway

**Eligibility:** board. Also verify all claims and bind the correct branch and actor.

**Enthusiastic**
- `takeaway-fallback.e.01` [shared] Replay {bestLine} beside {playedLine} and compare where the positions diverge.

**Analytical**
- `takeaway-fallback.a.01` [shared] Compare the analysed played and preferred branches: {playedLine} versus {bestLine}.

**Uninterested**
- `takeaway-fallback.u.01` [shared] Compare {move} with {best}.

## 17. Evidence-first observations and educational explanations (rewritten)

### `abandoned-defender-free-capture` · Moving the last defender away

**Eligibility:** A stationary friendly target was legally defended by the mover before the move; the moving defender no longer legally protects it; enemy already attacked target; profitable legal immediate capture with no sufficient compensation is verified. Require no adequate remaining defender for free-capture wording.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `abandoned-defender-free-capture.e.01` [shared] {move} moves the {movingPiece} from {from}, leaving the {victim} on {victimSquare} unprotected. {captureReply} wins it. Before moving a defender, check what it was guarding.
- `abandoned-defender-free-capture.e.02` [your] Your {movingPiece} was guarding the {victim} on {victimSquare}. With {move}, you've left it available to {captureReply}. Check both the square you're moving to and the one you're leaving.
- `abandoned-defender-free-capture.e.03` [opponent] Look at what their {movingPiece} used to protect. After {move}, you can win the {victim} on {victimSquare} with {captureReply}.

**Analytical**
- `abandoned-defender-free-capture.a.01` [shared] After {move}, the {victim} on {victimSquare} loses its last adequate defender; {captureReply} is a profitable capture.
- `abandoned-defender-free-capture.a.02` [your] Your {move} removes adequate protection of the {victim} on {victimSquare}, permitting {captureReply}.
- `abandoned-defender-free-capture.a.03` [opponent] Their move {move} removes adequate protection of the {victim} on {victimSquare}; you can capture profitably with {captureReply}.

**Uninterested**
- `abandoned-defender-free-capture.u.01` [shared] {move} leaves {victim} hanging to {captureReply}.

### `weakened-defence-not-free` · Moving one of several defenders

**Eligibility:** Target remains defended but the departure of the moving defender makes the verified capture sequence profitable; compare recaptures and material/compensation, not raw counts.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `weakened-defence-not-free.e.01` [shared] {move} removes one defender of the {victim} on {victimSquare}. It's still defended, but {playedLine} shows why that isn't enough.

**Analytical**
- `weakened-defence-not-free.a.01` [shared] The departure of the {movingPiece} reduces adequate protection of the {victim} on {victimSquare}; {playedLine} establishes the resulting loss.

**Uninterested**
- `weakened-defence-not-free.u.01` [shared] {move} weakens the defence of {victim}.

### `pinned-defender-cannot-recapture` · A defender cannot legally recapture

**Eligibility:** A geometric defender cannot make the relevant legal recapture because it exposes own king; verified profitable enemy capture.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `pinned-defender-cannot-recapture.e.01` [shared] The {defender} looks as though it guards the {victim} on {victimSquare}. It can't make the required recapture without exposing its own king. That's why {captureReply} works.

**Analytical**
- `pinned-defender-cannot-recapture.a.01` [shared] The apparent defender on {defenderSquare} is absolutely pinned and cannot legally make the relevant recapture after {captureReply}.

**Uninterested**
- `pinned-defender-cannot-recapture.u.01` [shared] {captureReply} works because the defender is pinned.

### `opened-line-own-target` · Moving a blocker exposes own piece

**Eligibility:** Moving piece was blocking an enemy slider's ray to another friendly piece; after move enemy has a legal profitable capture; correct ray and actors verified.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `opened-line-own-target.e.01` [shared] {move} takes the {movingPiece} off {from}, opening {ray} against the {victim} on {victimSquare}. Now {captureReply} is available.

**Analytical**
- `opened-line-own-target.a.01` [shared] {move} clears the enemy slider's ray to the friendly {victim} on {victimSquare}, permitting {captureReply}.

**Uninterested**
- `opened-line-own-target.u.01` [shared] {move} exposes {victim} to {captureReply}.

### `missed-capture-after-defender-left` · Missing newly available material

**Eligibility:** Previous enemy move removed adequate protection; best alternative captures profitably and played move misses the opportunity, with no equivalent compensation. Verify history, alternative and played branches.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `missed-capture-after-defender-left.e.01` [shared] After {previousMove}, the {victim} on {victimSquare} lost its protection. {best} would have won it; {move} misses that chance.

**Analytical**
- `missed-capture-after-defender-left.a.01` [shared] The preceding move removed adequate protection of the {victim} on {victimSquare}; {best} wins it, unlike {move}.

**Uninterested**
- `missed-capture-after-defender-left.u.01` [shared] {move} misses {best}, winning the {victim}.

### `attacker-captured-saves-target` · Removing an attacker to protect a piece

**Eligibility:** Actual move legally captures a specific threatening attacker and neutralises the verified profitable capture against a stationary friendly target; no comparable replacement threat.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `attacker-captured-saves-target.e.01` [shared] {move} takes the attacker and saves the {victim} on {victimSquare}. Sometimes the simplest defence is removing the problem entirely.

**Analytical**
- `attacker-captured-saves-target.a.01` [shared] {move} removes {capturedTarget}, neutralising the previously profitable capture against the {victim} on {victimSquare}.

**Uninterested**
- `attacker-captured-saves-target.u.01` [shared] {move} removes the attacker of {victim}.

### `reinforced-target` · Adding adequate protection

**Eligibility:** Move adds a legal defender to a threatened friendly target; compare the formerly profitable attack with checked after-line showing it no longer works.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `reinforced-target.e.01` [shared] {move} adds the {movingPiece} as a defender of the {victim} on {victimSquare}. The old capture {oldThreat} no longer works: {defenceReason}.

**Analytical**
- `reinforced-target.a.01` [shared] After {move}, the added legal defender on {dest} neutralises {oldThreat}; {defenceReason}.

**Uninterested**
- `reinforced-target.u.01` [shared] {move} reinforces the {victim}.

### `interpose-attack` · Blocking an attack on a piece

**Eligibility:** Move interposes between enemy slider and friendly threatened target, neutralising prior profitable attack; verify interposed piece is not just lost without compensation.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `interpose-attack.e.01` [shared] {move} puts the {movingPiece} on {dest}, between the attacker and the {victim} on {victimSquare}. {defenceReason}.

**Analytical**
- `interpose-attack.a.01` [shared] The interposition {move} blocks {ray} and neutralises the prior threat against the {victim} on {victimSquare}.

**Uninterested**
- `interpose-attack.u.01` [shared] {move} blocks the attack on {victim}.

### `forced-recapture-fails` · Automatic recapture loses material

**Eligibility:** Actual recapture has adverse grade and verified line showing material loss; stronger legal alternative avoids the loss. Do not equate any recapture with a mistake.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `forced-recapture-fails.e.01` [shared] {move} takes back automatically, but {reply} would {replyBenefit}. {best} avoids that problem. Recaptures still deserve a calculation.

**Analytical**
- `forced-recapture-fails.a.01` [shared] The recapture {move} permits {reply}, with this consequence: {replyOutcome}; {best} avoids the loss.

**Uninterested**
- `forced-recapture-fails.u.01` [shared] {move} recaptures into {reply}.

### `missed-intermediate-check` · Missing a checking in-between move

**Eligibility:** Preferred branch inserts a legal check before expected capture/recapture, improving result; actual branch misses it; verified continuation.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `missed-intermediate-check.e.01` [shared] Before {move}, there was time for {best}, a check. The line {bestLine} shows why taking back immediately was premature.

**Analytical**
- `missed-intermediate-check.a.01` [shared] The alternative {best} inserts a checking move before the expected recapture, improving the result as shown by {bestLine}.

**Uninterested**
- `missed-intermediate-check.u.01` [shared] {best} was the intermediate check.

### `checking-without-benefit` · Check that misses a stronger option

**Eligibility:** Played legal check has adverse grade; preferred legal alternative clearly better; no claim check always bad; specific threat only if verified.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `checking-without-benefit.e.01` [shared] {move} is check, but {best} would {bestBenefit}. A check is a candidate, not an obligation.

**Analytical**
- `checking-without-benefit.a.01` [shared] The checking move {move} is inferior to {best}, which would {bestBenefit}.

**Uninterested**
- `checking-without-benefit.u.01` [shared] {best} is stronger than the check {move}.

### `missed-quiet-defence` · Quiet defence missed

**Eligibility:** Verified threat persists after played move; preferred nonchecking noncapture move neutralises it and improves result.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `missed-quiet-defence.e.01` [shared] {move} leaves {oldThreat} available. The quiet move {best} would stop it by {bestMethod}.

**Analytical**
- `missed-quiet-defence.a.01` [shared] The threat {oldThreat} survives {move}; {best} neutralises it by {bestMethod}.

**Uninterested**
- `missed-quiet-defence.u.01` [shared] {best} would stop {oldThreat}.

### `castling-into-attack` · Castling into a concrete attack

**Eligibility:** Actual legal castle materially worsens evaluation because specific verified attack becomes available against castled king. Do not infer unsafe from pawn shape alone.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `castling-into-attack.e.01` [shared] {move} gets the king to {kingDest}, but that square is vulnerable to {reply}. {replyReason}.

**Analytical**
- `castling-into-attack.a.01` [shared] Castling with {move} permits the concrete attack {reply} against the king on {kingDest}; {replyOutcome}.

**Uninterested**
- `castling-into-attack.u.01` [shared] {move} castles into {reply}.

### `quiet-move-stops-fork` · Preventing a specific fork

**Eligibility:** Before move opponent had verified fork threat against named friendly targets; after move fork fails or is unavailable with checked reason.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `quiet-move-stops-fork.e.01` [shared] {move} quietly takes the fork {oldThreat} out of the position. {defenceReason}.

**Analytical**
- `quiet-move-stops-fork.a.01` [shared] The relocation {move} prevents the prior fork threat {oldThreat} by {playedMethod}.

**Uninterested**
- `quiet-move-stops-fork.u.01` [shared] {move} prevents the fork.

### `missed-fork-by-moving-target` · Allowing a new fork

**Eligibility:** Actual move relocates a named friendly piece into a geometry where a legal enemy fork of two valuable targets is available and meaningful; compare before/after.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `missed-fork-by-moving-target.e.01` [shared] {move} puts the {movingPiece} on {dest}, and now {reply} can fork {replyTargetA} and {replyTargetB}.

**Analytical**
- `missed-fork-by-moving-target.a.01` [shared] The relocation {move} creates the fork geometry exploited by {reply} against {replyTargetA} and {replyTargetB}.

**Uninterested**
- `missed-fork-by-moving-target.u.01` [shared] {move} allows a fork with {reply}.

### `trade-opens-file` · Exchange opens a useful file

**Eligibility:** Actual capture/recapture sequence removes file pawns and creates verified usable rook access to named target; if only prospective use conditional wording.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `trade-opens-file.e.01` [shared] The exchange started by {move} opens the {file}-file. In the checked line, {rookTargetIdea}.

**Analytical**
- `trade-opens-file.a.01` [shared] The exchange {tradeLine} opens the {file}-file, creating rook access: {rookTargetIdea}.

**Uninterested**
- `trade-opens-file.u.01` [shared] {move} opens the {file}-file through exchange.

### `improves-piece-with-tempo` · Improvement with attack

**Eligibility:** Mover improves verified mobility or occupation of useful square and creates a meaningful attack on named enemy target, with credible response; no forced retreat claim without proof.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `improves-piece-with-tempo.e.01` [shared] {move} gets the {movingPiece} to {dest} and attacks {target} at the same time. Two useful jobs, one move.

**Analytical**
- `improves-piece-with-tempo.a.01` [shared] {move} improves the activity of the {movingPiece} and creates a new meaningful attack on {target}.

**Uninterested**
- `improves-piece-with-tempo.u.01` [shared] {move} improves the piece with an attack.

### `blocks-own-bishop` · Restricting own bishop

**Eligibility:** Move puts friendly pawn/piece on verified ray reducing bishop's usable mobility; adverse evaluation mechanism supported against alternative; no unsupported claim bishop permanently bad.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `blocks-own-bishop.e.01` [shared] {move} puts a friendly piece on {dest}, blocking the bishop on {bishopSquare} along {ray}. {best} would {bestBenefit}.

**Analytical**
- `blocks-own-bishop.a.01` [shared] {move} reduces mobility of the bishop on {bishopSquare} by occupying {dest} on {ray}; {mobilityChange}.

**Uninterested**
- `blocks-own-bishop.u.01` [shared] {move} blocks the bishop on {bishopSquare}.

### `creates-back-rank-weakness` · Creating back-rank vulnerability

**Eligibility:** Actual move removes a necessary escape/guard and allows verified back-rank attack; if mate not proved say threat/capture only.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `creates-back-rank-weakness.e.01` [shared] {move} leaves the back rank vulnerable. {reply} would exploit the missing protection: {replyReason}.

**Analytical**
- `creates-back-rank-weakness.a.01` [shared] After {move}, the loss of {lostGuard} permits the verified back-rank threat {reply}.

**Uninterested**
- `creates-back-rank-weakness.u.01` [shared] {move} allows {reply} on the back rank.

### `creates-luft` · Creating a usable escape square

**Eligibility:** Pawn move creates safe legal king escape against a verified back-rank threat; check no other danger defeats move's purpose.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `creates-luft.e.01` [shared] {move} gives the king an escape square on {escapeSquare}. The previous back-rank threat {oldThreat} no longer works.

**Analytical**
- `creates-luft.a.01` [shared] {move} creates a legal king escape at {escapeSquare}, neutralising {oldThreat}.

**Uninterested**
- `creates-luft.u.01` [shared] {move} gives the king {escapeSquare}.

### `passed-pawn-supported` · Supporting a passed pawn

**Eligibility:** Move adds real legal protection or improves verified advance of own passed pawn; no claim unstoppable without proof.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `passed-pawn-supported.e.01` [shared] {move} adds protection to the passed pawn on {pawnSquare}. That matters because {passerEffect}.

**Analytical**
- `passed-pawn-supported.a.01` [shared] {move} supports the passer on {pawnSquare}; {passerEffect}.

**Uninterested**
- `passed-pawn-supported.u.01` [shared] {move} supports the passer.

### `passed-pawn-lost-support` · Leaving a passer undefended

**Eligibility:** Moved defender withdraws adequate protection from own passed pawn, allowing verified profitable capture with no compensation.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `passed-pawn-lost-support.e.01` [shared] {move} removes protection from the passer on {pawnSquare}. Now {captureReply} can win it.

**Analytical**
- `passed-pawn-lost-support.a.01` [shared] The passed pawn on {pawnSquare} loses adequate protection after {move}; {captureReply} is profitable.

**Uninterested**
- `passed-pawn-lost-support.u.01` [shared] {move} hangs the passed pawn.

### `king-blocks-pawn` · King stops a passed pawn

**Eligibility:** King occupies or controls verified critical advance/promotion square and holds against calculated line; no claim exact draw without proof.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `king-blocks-pawn.e.01` [shared] {move} brings the king to {dest}, controlling {promotionSquare}. That stops the passer on {pawnSquare} in the checked line.

**Analytical**
- `king-blocks-pawn.a.01` [shared] The king on {dest} controls the critical square {promotionSquare}, restraining the pawn on {pawnSquare}.

**Uninterested**
- `king-blocks-pawn.u.01` [shared] {move} stops the passer.

### `perpetual-continues` · Continuing an established perpetual

**Eligibility:** Mover is the checking side; previous same-side turn established supported repeatable draw; selected check retains the same verified cycle, no actual draw yet.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `perpetual-continues.e.01` [shared] {move} keeps the checking cycle alive. The drawing route still runs through {cycleLine}.

**Analytical**
- `perpetual-continues.a.01` [shared] {move} preserves the established perpetual-check cycle {cycleLine}.

**Uninterested**
- `perpetual-continues.u.01` [shared] {move} keeps the perpetual.

### `only-perpetual-no-sacrifice` · Only drawing move gives perpetual

**Eligibility:** All legal alternatives verified lose; played move holds a draw through perpetual; no sound material offer required. Grade from classifier, not this detector.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `only-perpetual-no-sacrifice.e.01` [shared] {move} is the only drawing move. The checks {cycleLine} keep the king in a repeatable pattern; all other verified legal moves lose.

**Analytical**
- `only-perpetual-no-sacrifice.a.01` [shared] Only {move} preserves a draw via the perpetual-check cycle {cycleLine}.

**Uninterested**
- `only-perpetual-no-sacrifice.u.01` [shared] {move} is the only drawing perpetual.

### `perpetual-available-missed` · Missing a drawing perpetual

**Eligibility:** Preferred line proves a drawable recurring checking route, played move drops to losing; no actual checks claimed in unplayed branch.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `perpetual-available-missed.e.01` [shared] {best} would have held a draw with {cycleLine}. {move} misses that checking resource and leaves a losing position.

**Analytical**
- `perpetual-available-missed.a.01` [shared] The perpetual-check resource {cycleLine} is available with {best}; {move} loses the draw.

**Uninterested**
- `perpetual-available-missed.u.01` [shared] {move} misses a drawing perpetual.

### `perpetual-instead-of-win` · Choosing perpetual when a win exists

**Eligibility:** Played line objectively draws through perpetual and preferred reliable winning line exists; not a successful rescue. No claim actual draw unless game ended.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `perpetual-instead-of-win.e.01` [shared] The checks after {move} would hold a draw, but {best} was winning. The perpetual is safe, just not the best result here.

**Analytical**
- `perpetual-instead-of-win.a.01` [shared] {move} leads to a drawing perpetual through {cycleLine}; {best} retains a winning evaluation.

**Uninterested**
- `perpetual-instead-of-win.u.01` [shared] {move} takes a draw instead of the winning line.

### `perpetual-checking-side-breaks` · Checking side breaks own drawing resource

**Eligibility:** Established drawable perpetual; checking side deviates; verified position loses and no equivalent draw remains. Distinct from defender escaping by force.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `perpetual-checking-side-breaks.e.01` [shared] {move} breaks the checking cycle. {best} would have kept it going with {cycleLine}; now the drawing resource is gone.

**Analytical**
- `perpetual-checking-side-breaks.a.01` [shared] The checking side abandons the established perpetual with {move}; {best} preserves the draw, while the played move loses.

**Uninterested**
- `perpetual-checking-side-breaks.u.01` [shared] {move} abandons the drawing perpetual.

### `endgame-mate-quiet-progress` · Quiet move preserves forced mate

**Eligibility:** Reliable mate score for mover persists with same shortest schedule or improves; no check or capture on actual move; no named technique unless separately verified.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `endgame-mate-quiet-progress.e.01` [shared] {move} {playedAction}. No check needed; the forced mate remains on schedule.
- `endgame-mate-quiet-progress.e.02` [shared] {move} doesn't give check, but it still keeps the forced mate. {nextMateIdea}.

**Analytical**
- `endgame-mate-quiet-progress.a.01` [shared] The quiet move {move} preserves the shortest verified mate; {nextMateIdea}.

**Uninterested**
- `endgame-mate-quiet-progress.u.01` [shared] {move} keeps mate on schedule.

### `winning-endgame-no-mate-proof` · Routine accurate winning ending without mate proof

**Eligibility:** Mover is winning by reliable score/tablebase and played move preserves win band; no reliable mate score or proof; actual grade not adverse.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `winning-endgame-no-mate-proof.e.01` [shared] {move} {playedAction}. Still winning; no need to force a combination.
- `winning-endgame-no-mate-proof.e.02` [shared] {move} {boardAction}; the winning evaluation is intact. Carry on.

**Analytical**
- `winning-endgame-no-mate-proof.a.01` [shared] {move} {playedAction}; the evaluation remains winning for {moverColor}, without a verified mate claim.

**Uninterested**
- `winning-endgame-no-mate-proof.u.01` [shared] {move} keeps the advantage.

### `winning-endgame-mate-delayed` · Longer mate but win retained

**Eligibility:** Mover has reliable forced mate after actual move; comparable preferred mate shorter after ply accounting; no loss of win.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `winning-endgame-mate-delayed.e.01` [shared] {move} still forces mate, just a little more slowly than {best}. From the root, that's {playedRootMateDistance} rather than {rootMateDistance} attacking turns.

**Analytical**
- `winning-endgame-mate-delayed.a.01` [shared] The forced win survives {move}, but the mate distance increases from {rootMateDistance} to {playedRootMateDistance} compared at the same root.

**Uninterested**
- `winning-endgame-mate-delayed.u.01` [shared] {move} retains a longer mate.

### `endgame-stalemate-near-miss` · Preserving a win by avoiding stalemate

**Eligibility:** Preferred or played move avoids an independently verified immediate stalemate alternative; winning outcome preserved; actual move is not stalemate.
**Inherited detector hint (not implementation proof):** determined independently by review classifier; do not route contradictory grade/outcome. **Status:** proposed evidence-first detector. Require all used fields and proof of the statement.

**Enthusiastic**
- `endgame-stalemate-near-miss.e.01` [shared] {move} keeps the win without stalemating the king. {badAlternative} would leave {otherColor} with no legal moves and no check.

**Analytical**
- `endgame-stalemate-near-miss.a.01` [shared] {move} preserves the winning position; the rejected alternative {badAlternative} results in stalemate.

**Uninterested**
- `endgame-stalemate-near-miss.u.01` [shared] {move} avoids stalemate.

## 18. New boundary, uniqueness and literal-board scenarios

### `first-move-white` · White’s first move from the standard initial position

**Eligibility:** First actual White ply, standard initial position; use verified literal board action. Opening purpose requires independent evidence.

**Enthusiastic**
- `first-move-white.e.01` [shared] And we're off with {move}, which {boardAction}. {openingPoint}.
- `first-move-white.e.02` [your] Let's see how this goes. You start with {move}, which {boardAction}. {openingPoint}.
- `first-move-white.e.03` [opponent] Your opponent starts with {move}, which {boardAction}. {openingPoint}.
- `first-move-white.e.04` [shared] {move} opens the game by {playedMethod}. [Requires verified opening purpose.]
- `first-move-white.e.05` [shared] First move: {move}, which {boardAction}.
- `first-move-white.e.06` [shared] The game begins with {move}, which {boardAction}.

**Analytical**
- `first-move-white.a.01` [shared] White begins with {move}, which {boardAction}. {openingPoint}.
- `first-move-white.a.02` [shared] White opens with {move}, which {boardAction}.

**Uninterested**
- `first-move-white.u.01` [shared] Opening move: {move}.
- `first-move-white.u.02` [shared] {move}. We have a game.

### `first-move-black` · Black’s first response

**Eligibility:** First actual Black ply from the standard start; use actual move and literal board action. Opening purpose requires independent evidence.

**Enthusiastic**
- `first-move-black.e.01` [shared] Black replies with {move}, which {boardAction}. {openingPoint}.
- `first-move-black.e.02` [your] Your first move is {move}. It {boardAction}; {openingPoint}.
- `first-move-black.e.03` [opponent] They answer the opening with {move}, which {boardAction}. {openingPoint}.
- `first-move-black.e.04` [shared] Black answers with {move}; it {boardAction}.

**Analytical**
- `first-move-black.a.01` [shared] Black's first move, {move}, {boardAction}. {openingPoint}.
- `first-move-black.a.02` [shared] Black answers with {move}, which {boardAction}.

**Uninterested**
- `first-move-black.u.01` [shared] Black starts with {move}.
- `first-move-black.u.02` [shared] {move}. Black responds.

### `first-move-custom` · First move from a custom starting position

**Eligibility:** First recorded legal move from FEN or nonstandard start; do not assume an opening or suppress an adverse grade.

**Enthusiastic**
- `first-move-custom.e.01` [shared] From this starting position, {moverColor} begins with {move}. {boardAction}.

**Analytical**
- `first-move-custom.a.01` [shared] The first recorded move from the supplied starting position is {move}; it {boardAction}.

**Uninterested**
- `first-move-custom.u.01` [shared] First recorded move: {move}.

### `last-move-timeout` · Final recorded move: timeout

**Eligibility:** Final recorded ply; trustworthy explicit termination metadata identifies the timed-out player and actual result. Do not infer the result from flag alone.

**Enthusiastic**
- `last-move-timeout.e.01` [shared] {move} is the last recorded move. {timedOutColor} ran out of time; the result is {result}.

**Analytical**
- `last-move-timeout.a.01` [shared] The game terminates on time after {move}; {timedOutColor} flagged and the recorded result is {result}.

**Uninterested**
- `last-move-timeout.u.01` [shared] {move}; time expired. {result}.

### `last-move-agreement` · Final recorded move: agreed draw

**Eligibility:** Final recorded ply and explicit draw agreement metadata; not merely result 1/2–1/2.

**Enthusiastic**
- `last-move-agreement.e.01` [shared] The game ends after {move}, by agreement. {finalContext}.

**Analytical**
- `last-move-agreement.a.01` [shared] After {move}, the players agree to a draw; {finalContext}.

**Uninterested**
- `last-move-agreement.u.01` [shared] Draw agreed after {move}.

### `last-move-unknown` · Final recorded move: unknown termination

**Eligibility:** Final recorded ply and known final result, but no reliable termination reason. Do not infer cause.

**Enthusiastic**
- `last-move-unknown.e.01` [shared] That's where the record ends: {move}. The recorded result is {result}; the reason isn't specified.

**Analytical**
- `last-move-unknown.a.01` [shared] The last recorded move is {move}; result {result}. Termination reason unconfirmed.

**Uninterested**
- `last-move-unknown.u.01` [shared] Last recorded move: {move}. {result}.

### `last-move-incomplete` · End of incomplete game record

**Eligibility:** Final supplied ply; result * or unknown; no actual terminal board event.

**Enthusiastic**
- `last-move-incomplete.e.01` [shared] {move} is as far as this record goes. No final result is recorded.

**Analytical**
- `last-move-incomplete.a.01` [shared] The supplied record ends at {move}; the game result is unfinished or unknown.

**Uninterested**
- `last-move-incomplete.u.01` [shared] Record ends at {move}.
- `last-move-incomplete.u.02` [shared] {move}. Record ends there.

### `last-move-adjudication` · Final move: other confirmed termination

**Eligibility:** Final recorded ply and trustworthy explicit termination reason (e.g. adjudication or abandonment) and result; not resignation or timeout.

**Enthusiastic**
- `last-move-adjudication.e.01` [shared] {move} is the last move in the record. The game ends by {terminationReason}, with result {result}.

**Analytical**
- `last-move-adjudication.a.01` [shared] Recorded termination after {move}: {terminationReason}; result {result}.

**Uninterested**
- `last-move-adjudication.u.01` [shared] {move}; {terminationReason}. {result}.

### `great-only-winning` · Great: only move retaining a winning edge

**Eligibility:** Great grade; at least two legal moves; only the played move retains winning band, with exhaustive uniqueProof. Require a verified mechanism for explanatory variants.

**Enthusiastic**
- `great-only-winning.e.01` [shared] {move}! Everything else gives up the winning edge. {playedReason}; {badAlternative} would allow {badOutcome}.
- `great-only-winning.e.02` [your] You found the only move that keeps your winning advantage: {move}. {playedReason}.
- `great-only-winning.e.03` [opponent] They needed {move} to stay winning, and they found it. {playedReason}.
- `great-only-winning.e.04` [shared] {move} keeps the winning edge when no other legal move does. {playedReason}.

**Analytical**
- `great-only-winning.a.01` [shared] Only {move} retains the winning outcome among the verified legal alternatives; {playedReason}. {badAlternative} fails because {badReason}.
- `great-only-winning.a.02` [shared] {move} is the sole legal candidate retaining a winning evaluation; {playedReason}.

**Uninterested**
- `great-only-winning.u.01` [shared] {move} is the only move that keeps the win.

### `great-only-good` · Great: only acceptable move

**Eligibility:** Great grade; at least two legal moves; played move alone meets quality threshold, exhaustive uniqueProof; do not imply draw or win unless verified.

**Enthusiastic**
- `great-only-good.e.01` [shared] {move} is a great find. Other moves are legal, but this is the only acceptable one: {playedReason}. For example, {badAlternative} allows {badOutcome}.
- `great-only-good.e.02` [your] That's the one! Your move, {move}, is the only good move here: {playedReason}. {badAlternative} would allow {badOutcome}.
- `great-only-good.e.03` [opponent] Credit to your opponent: {move} is the only good move here. It {playedAction}; {badAlternative} would allow {badOutcome}.
- `great-only-good.e.04` [shared] {move} is the only acceptable move among the verified legal choices. {playedReason}.

**Analytical**
- `great-only-good.a.01` [shared] {move} is the sole move meeting the quality threshold in the verified legal set; {playedReason}. {badAlternative} fails because {badReason}.
- `great-only-good.a.02` [your] Your move, {move}, is the sole acceptable move out of {legalCount} legal moves. It {playedAction}; {badAlternative} fails because {badReason}.
- `great-only-good.a.03` [opponent] Your opponent's move {move} is the sole acceptable move out of {legalCount} legal moves. {playedReason}; {badAlternative} would allow {badOutcome}.
- `great-only-good.a.04` [shared] Only {move} meets the quality threshold; {playedReason}.

**Uninterested**
- `great-only-good.u.01` [shared] Only good move: {move}.
- `great-only-good.u.02` [shared] {move}. Only good move.

### `great-only-mate` · Great: only move preserving forced mate

**Eligibility:** Great grade, at least two legal moves, only the played move preserves forced mate (not merely shortest mate); exhaustive or tactical proof.

**Enthusiastic**
- `great-only-mate.e.01` [shared] {move} is the only move that keeps the forced mate. {nextMateIdea}; {badAlternative} loses that route.
- `great-only-mate.e.02` [your] You found the one move that keeps the mate: {move}. {nextMateIdea}.
- `great-only-mate.e.03` [opponent] They found the only move that keeps the forced mate against your king: {move}. {nextMateIdea}.

**Analytical**
- `great-only-mate.a.01` [shared] Only {move} preserves the verified forced mate in the legal candidate set. {nextMateIdea}.
- `great-only-mate.a.02` [shared] {move} is the sole legal candidate that preserves a forced mate. {playedLine}.

**Uninterested**
- `great-only-mate.u.01` [shared] {move} is the only mating continuation.

### `great-only-resistance` · Great: unique adequate defence

**Eligibility:** Great grade, at least two legal moves; unique move avoiding the specific verified bad outcome or meeting calibrated resistance threshold; all legal alternatives checked.

**Enthusiastic**
- `great-only-resistance.e.01` [shared] {move} is the one move that avoids {badOutcome}. {playedReason}.

**Analytical**
- `great-only-resistance.a.01` [shared] Only {move} satisfies the verified resistance threshold; {badAlternative} would allow {badOutcome}.

**Uninterested**
- `great-only-resistance.u.01` [shared] {move} is the only adequate defence.

### `great-unique-unconfirmed` · Great: standout among searched moves

**Eligibility:** Great grade, played move leads compared candidates by meaningful stable gap, but exhaustive uniqueness not established; runnerUp must be distinct and comparable.

**Enthusiastic**
- `great-unique-unconfirmed.e.01` [shared] {move} {playedAction}. The search clearly prefers it to {runnerUp}, though the other legal moves have not all been ruled out.
- `great-unique-unconfirmed.e.02` [shared] {move} is the strongest candidate examined so far. Compare {runnerUp} ({runnerUpEval}) with {move} ({eval}); uniqueness is not proved.

**Analytical**
- `great-unique-unconfirmed.a.01` [shared] Among examined candidates, {move} scores {eval} and {runnerUp} scores {runnerUpEval}; uniqueness is not established.

**Uninterested**
- `great-unique-unconfirmed.u.01` [shared] {move} leads the checked candidates.

### `board-quiet` · Literal quiet relocation

**Eligibility:** Actual noncapture, nonchecking, nonpromotion, noncastling move; no stronger verified fact. Neutral on grade.

**Enthusiastic**
- `board-quiet.e.01` [shared] {move} moves the {movingPiece} from {from} to {dest}.
- `board-quiet.e.02` [shared] {move}: {movingPiece} from {from} to {dest}.

**Analytical**
- `board-quiet.a.01` [shared] {move} relocates the {movingPiece} from {from} to {dest}.

**Uninterested**
- `board-quiet.u.01` [shared] {movingPiece} to {dest}.
- `board-quiet.u.02` [shared] {movingPiece} to {dest}. Next.

### `board-new-control` · Literal new square control

**Eligibility:** Actual move creates geometric control over named squares; compare before/after. No claim of safe occupation or strategic benefit.

**Enthusiastic**
- `board-new-control.e.01` [shared] {move} puts the {movingPiece} on {dest}, where it newly controls {squares}.
- `board-new-control.e.02` [shared] Notice the squares gained by {move}: {squares}.

**Analytical**
- `board-new-control.a.01` [shared] The relocation {move} adds geometric control of {squares}.

**Uninterested**
- `board-new-control.u.01` [shared] {move} controls {squares}.

### `board-new-attack` · Literal new attack

**Eligibility:** Actual moving piece newly attacks named opposing target; verify geometry, no assumption of net material gain.

**Enthusiastic**
- `board-new-attack.e.01` [shared] {move} brings a new attack on {target} from {dest}.

**Analytical**
- `board-new-attack.a.01` [shared] After {move}, the {movingPiece} on {dest} newly attacks {target}.

**Uninterested**
- `board-new-attack.u.01` [shared] {move} attacks {target}.

### `board-new-defence` · Literal new defender

**Eligibility:** Actual moving piece adds a legal defender of named friendly target; no claim that all threats are neutralised.

**Enthusiastic**
- `board-new-defence.e.01` [shared] {move} adds a defender to {target}.
- `board-new-defence.e.02` [shared] {move} brings another defender to {target}.

**Analytical**
- `board-new-defence.a.01` [shared] The {movingPiece} on {dest} legally defends {target} after {move}.

**Uninterested**
- `board-new-defence.u.01` [shared] {move} defends {target}.

### `board-quiet-king` · Literal quiet king move

**Eligibility:** Actual king relocation, not castling, capture or check; no unsupported safety claim.

**Enthusiastic**
- `board-quiet-king.e.01` [shared] {move} brings the king to {dest}.

**Analytical**
- `board-quiet-king.a.01` [shared] The king relocates from {from} to {dest} with {move}.

**Uninterested**
- `board-quiet-king.u.01` [shared] King to {dest}.

### `board-quiet-pawn` · Literal quiet pawn advance

**Eligibility:** Actual noncapturing nonpromotion pawn move; squares are legal on-board geometric attack squares after move.

**Enthusiastic**
- `board-quiet-pawn.e.01` [shared] {move} advances the pawn from {from} to {dest}. It now controls {squares}.

**Analytical**
- `board-quiet-pawn.a.01` [shared] The pawn advances to {dest} and attacks {squares} after {move}.

**Uninterested**
- `board-quiet-pawn.u.01` [shared] Pawn to {dest}.

### `board-grade-factual` · Board-grounded grade fallback

**Eligibility:** Actual board action plus reliable displayed grade; no causal detector required. Use after more specific fallback fails.

**Enthusiastic**
- `board-grade-factual.e.01` [shared] {move} {boardAction}. The review gives it {grade}.
- `board-grade-factual.e.02` [shared] {move} {boardAction}. {grade}.

**Analytical**
- `board-grade-factual.a.01` [shared] {move} {boardAction}; classification {grade}.
- `board-grade-factual.a.02` [shared] {move} {boardAction}; mover-relative evaluation {eval}, grade {grade}.

**Uninterested**
- `board-grade-factual.u.01` [shared] {move}: {grade}.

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

## 20. Representative rendered dialogue (synthetic facts, not engine results)

These are conditional examples, not claims about a particular game. SAN and the mechanism must be validated on actual board replay before use.

| Situation | Uninterested | Enthusiastic | Analytical |
|---|---|---|---|
| First move, 1.e4 | Opening move: e4. | And we're off with e4. The pawn occupies e4 and controls d5 and f5. | White begins with e4, advancing the e-pawn from e2 to e4. It controls d5 and f5. |
| Quiet knight development | Nf3 develops the knight. | Nf3 brings the knight out from g1 and adds control of d4 and e5. | Nf3 develops the knight to f3, gaining central control of d4 and e5. |
| Great: only acceptable move | Only good move: [SAN]. | That's the one! [SAN] is the only good move here: [verified mechanism]. [inferior SAN] would allow [verified consequence]. | [SAN] is the sole acceptable move out of [legal count] legal moves; [mechanism]. [inferior SAN] fails because [refutation mechanism]. |
| Defender moved, bishop now hangs | Ng5 leaves bishop hanging to Bxh4. | Your knight was guarding the bishop on h4. With Ng5, you've left it available to Bxh4. Check both the square you're moving to and the one you're leaving. | Your Ng5 removes adequate protection of the bishop on h4, permitting Bxh4. |
| Quiet winning rook ending | Rook to d2. | Rd2 brings the rook to d2. Still winning; keep making moves that have a job. | Rd2 relocates the rook to d2; the evaluation remains in the winning band. |
| Mate | Qh7#. Checkmate. | And there it is! Qh7# is checkmate. [verified escape geometry]. Well finished. | Qh7# delivers checkmate: [verified checker and escape geometry]. |
| Last move, opponent resigns | [SAN]; Black resigned. | The game ends after your [SAN]. Black resigned; 1–0. | The game terminates by resignation of Black after [SAN]; result 1–0. |

## 21. Acceptance tests and diagnostics

### Content and settings tests

- Every original scenario ID remains present, and every pool has E/A/U variants. Every required token is registered and no selected render contains unresolved braces or blank fragments. Verify grammatical rendering of roles, articles, SAN, clauses and square lists; test names and promotion notation. Do not claim a placeholder is implemented just because it is registered.
- Switch E → A → U → E at a cached move. Grade, evaluation and move list stay unchanged; first E text returns deterministically. Persist/reload selection. Switch viewer colour and ensure personal pronouns reverse correctly. Test unknown viewer uses shared. Uninterested should be conspicuously shorter in ordinary gameplay, not just E minus an exclamation mark. Analytical has zero humour, reactions or anthropomorphised engine commentary.
- Sample 100+ varied plies and report per-mode word counts (median and p90), generic reaction fraction, humour fraction, move/board fact coverage, critical causal coverage, repeated template count and fallback rate by detector. Initial targets: ≥95% E/A output has an actual SAN or board-specific anchor; ≥90% of critical E/A messages with available causal evidence include cause and consequence; U median ≤12 words; 0% A humour; E humour ≤10%; zero unresolved tokens and zero actor/branch contradictions. These are proposed acceptance targets, not measured application results.
- First move by each colour, FEN-start move with immediate tactic, first move that is final, final mate, resignation by last mover and non-mover, timeout with actual draw result, agreement, unknown termination, incomplete PGN and automatic/claimed draws. No fabricated resignation reason. Terminal event outranks generic Great/Best.

### Chess correctness tests

- Only legal versus only acceptable: one legal evasion, five legal moves with one acceptable, two equally acceptable moves, top two scores far apart but incomplete candidate set, only draw, only win, only mate versus merely shortest mate. Test all from both perspectives and all three modes. Great must not imply uniqueness where not proved. Verify candidate-refutation pairing and legalCount.
- The knight on f3 guards bishop h4, moves away, Bxh4 becomes profitable; repeat with another adequate defender, a pre-existing profitable capture, and sound compensation. Test absolute pin where a defender can still move along the ray. Prospective loss, actual capture, missed capture and compensated exchange must route differently. Test no compensation claim with insufficient horizon.
- Test each tactic with actor inverted and in played/preferred/reply/history branches. A fork by the opponent on the next move is not a fork by the selected mover. Do not award praise for a losing incidental fork. For checking moves, test check with no gain, check that gives up material, and verified forcing check.
- Test Brilliant sacrifice to perpetual, ordinary perpetual, only drawing perpetual without sacrifice, missed perpetual, abandoning drawing cycle, and choosing a draw instead of win. Check repetition state rights, mating side, claim status, and credible non-accepting replies. A few checks and a zero eval do not prove perpetual.
- Test attack continuing shortest mate, longer mate, no mate proof but winning edge, missed mate, mate allowed, defender prolonging mate, defender shortening mate, actual mate, named patterns with a near-miss geometry, stalemate and avoidance, and FIDE move-count precedence. Validate mate distance from common root.
- Test quiet moves without causal facts: choose literal origin/destination, control, capture or evaluation comparison; do not hallucinate plans. When a critical reason is missing, fall back to truthful comparison and record missing detector. Review summary only on suitable surface or actual turning point.

### Debug record (suggested)

For every chosen dialogue log scenario ID, variant ID, grade, personality, perspective, evidence IDs, branch IDs, used fields, unavailable fields, suppression reason, uniqueness confidence, humour flag, selected fallback tier and elapsed dialogue-selection time. Track detector coverage by scenario and measure the gap between populated fields and verified claims. Snapshot tests alone cannot validate chess causality: replay fixture lines and verify all claims. Disable detectors that fail. Do not report live implementation or acceptance targets as achieved until integrated tests have run.

## 22. Integration checklist

1. Replace the v2 text bank, do not append it. Import the scenario IDs and new personality-tagged variants from this file or companion JSON.
2. Audit the existing engine/board adapter and map available fields; implement literal replay facts first, then cause/branch facts, unique-move proof, start/end events and high-frequency tactics. Keep unimplemented scenarios ineligible.
3. Add persistent personality setting, deterministic caching and rerender on change; preserve all existing game review controls.
4. Build the per-scenario guard registry. The JSON contains human-readable eligibility rules, not executable chess detectors. Convert them and every stronger per-variant claim to tested predicates. Do not treat string presence as proof.
5. Run regression fixtures and real-game audits for both colours, all personalities and all game phases. Review the output, not merely the grade badges. If too many fallbacks occur, improve evidence extraction, not the amount of vague dialogue.

