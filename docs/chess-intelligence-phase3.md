# Chess intelligence Phase 3

Phase 3 continues `development/chess-intelligence` from `0c5b4b7`. It focuses on chess explanations in Analyse, Game Review and its temporary variations. The original grade thresholds, accuracy calculation and retrospective Catastrophe policy carry forward. The active authored bank remains v4.2.

## Architecture audit and changes

| Layer | Phase 2 audit finding | Phase 3 behaviour |
| --- | --- | --- |
| `chess-evidence.js`, `tile-ideas.js` | Multi-motif replay grouped cards by root, but a fixed motif ranking and concatenated explanations could lead with a superficial attack. Legacy hints requested the first motif. | Single legal replay creates per-step facts and a linked mechanism with a reply, payoff, material path and proof scope. Useful consequences move ahead of incidental geometry. Short legacy hints can still use a single board fact. |
| `tile-offers.js`, `tile-ledger.js`, `ledger-pass.js`, `fortune.js`, `four-winds.js` | The targeted acceptance search and the root comparison had different meanings. The Analyse card could attach the unrestricted root score to a forced acceptance branch. | The acceptance line carries its own depth and bound fields. Review can use retained forced-acceptance evidence at already measured sound roots. Material recovery in a line explains the move independently of its grade. The first-ranked move remains unnecessary for Brilliant, and no thresholds were loosened. |
| `open-wall.js`, `position-evidence.js` | Draw verification and strategic features were separate. The pawn-race cue considered distance to promotion more than the path. | Pawn races check the traversed squares and tempo. Added site observations for distant opposition, a wrong-coloured bishop with a rook pawn, and a bishop’s blocked forward diagonal. The existing bounded draw search remains the more authoritative path for claimable repetitions and forced stalemate. |
| `coach-board.js`, `coach-tactics.js`, `coach-review-facts.js` | Valuable older proof-specific routes coexisted with a duplicate attack-map layer. Some low-information score or grade reactions took precedence in Review. | A ranked episode can supply the explanation first. Legacy exact finish and draw routes still apply where needed, along with authored contextual dialogue and ordinary board commentary. |
| `coach-dialogue.js`, `coach-evidence-lines.js`, `coach-wording.js` | A recorded recovery was the main shared route. Similar phrasing could be avoided, but the same tactical fact could still be restated. | Select a cause by lifecycle and impact, then render that fact through the four voices. Recent identical episode claims are suppressed. A verified later payoff can cite the earlier move. For significant tactical explanations, legacy supplemental notes are skipped unless they add a recorded ending. |
| `review-variation.js`, `dealer.js` | Same-depth comparisons recognised stronger and approximately equivalent moves. Critical grades often fell back to separate legacy lines. | Conditional causes travel through the same ranked selector. Exact comparative scores also support weaker, repeated error, improved blunder and best-found reactions. Recorded and experimental continuations check their own full move prefixes. The review cache, cancellation, loading UI and Resume still apply. |
| `review-narrative.js`, `coach-game.js` | Summaries could describe an evaluation swing and a named move without connecting the defender, capture or earlier event. | A turning point can use the recorded error’s exposed defender or conditional refutation. Chronology links successful recorded continuations back to the original episode without counting the capture as a second discovery. Voices also differ in how they describe turning points. Result and known termination stay separate from engine scores. |
| `review-results.js`, `review-screen.js`, `dealer.js` | Cards, coach and graphs sometimes used different tactical text. Older reviewed games cached derived evidence along with scores. | Tactics and Review consume the same relationships and follow-up evidence. Demonstrations describe the current stage. Separate reply labels identify searched lines, bounded fork outcomes and legal previews. A saved Phase 2 report with compatible scores derives Phase 3 tactical evidence on open without scheduling a full review. |

## How a tactic reaches the player

### 11… Nd3+ and the g1 recovery

1. The [recorded position and continuation](../tests/fixtures/intelligence/nd3.pgn) play Nd3+, Bxd3 and Bxg1.
2. `inspectMove` reads the check and compares the bishop’s attack map before and after Nd3+. c5 did not attack g1 before the move. The knight vacates the diagonal and the g1 knight remains there.
3. `inspectLine` validates acceptance, tracks the material commitment, and matches the c5 bishop and g1 target to the actual capture. The link types are `offer-accepted`, `opens-capture-line` and `recovers-material`. A guarded history check rules out cases where a different piece arrives on one of the squares first. The root has four legal White replies. The immediate fork check does not claim a forced profitable knight capture.
4. Game Review labels the replay as executed. The later capture points back to Nd3+ only when the actual continuation matches. The same line in Analyse or an experimental coach has conditional phrasing until the moves occur. The tactical preview changes from the opening ray to acceptance to recovery as the user steps.
5. The coach selects the relationship. Good remains a possible rating from the frozen comparable searches. Optional voice wording affects length and delivery.

For comparison, Phase 2’s analytical Review rendered the separate acceptance and discovery facts together. Phase 3 connects the offer to the capture and credits the actual reply. An experimental answer that declines the offer can still lead to Bxg1. That move alone does not recover sacrificed material because nothing was accepted.

### An exposed defender and a refuted fork

In the legal Rf1 test, moving the rook abandons the knight on e3. The searched Rxe3 takes it without an immediate legal recapture. The comparison replays exactly the same black capture after Ra2, then checks that White’s original rook can legally answer Rxe3. This yields an **allowed** event with a specific alternative. A bound-only score, a mismatched root or a near-equivalent result cannot establish the claim.

The Nd6+ fork fixture has the apparent geometry against king and queen. Bxd6 takes the attacker, and an adverse comparable search supports a **refuted** event. A countercheck can also refute an immediate fork capture when the bounded reply check finds no profitable capture. This is a statement about an immediate resource, with no claim about every subsequent line.

### Verification vocabulary

- **Geometric** describes observable lines or attack maps. A battery, relative pin or opened ray can exist even where the apparent capture fails.
- **Legal** means the replay or particular defence was validated. A pin break removes the identified absolute pin. An interposition blocks the checking line.
- **Conditional** applies to a consequence shown after a specified reply. Decoy, deflection, the narrow desperado and acceptance branches normally use this scope.
- **Engine-supported** describes a comparable search result or a reported mate, with depth and bound checks where relevant.
- **Bounded** applies to the explicit immediate fork-response test over at most eight legal replies. The outcome covers the capture and an immediate recapture, with later play outside the proof.
- **Verified** describes a recorded event, a complete legal mating cage or an actual board ending. **Unresolved** covers incomplete lines, unsupported root comparisons and branches with no proven consequence.

## Scope and authoring

The 315 v5 IDs are preserved. Coverage changes from 123 shared, 36 legacy, 99 partial and 57 unsupported to **146 shared, 36 legacy, 92 partial and 41 unsupported**. Shared indicates a specific supported route with the stated scope. The [machine-readable delta](../coach-dialogue/v5-phase2-to-phase3-delta.json) records status, consumers, fields and fixtures.

New named finishes include Hook, Morphy’s, Greco’s, Swallow’s tail, Damiano’s, Lolli’s, suffocation, two-bishop, bishop-and-knight, queen-and-knight, queen-and-bishop and pawn checkmates. The endgame two-bishop detector covers the bare king cage. It does not cover every middlegame position tagged as a double-bishop mate. Blackburne’s, corridor and kill-box remain unsupported. Terminal geometry is checked on the finished board, separately from an engine-reported mating threat. These are bounded definitions based on role and geometry rather than visual piece count. [Reference patterns](https://www.chess.com/blog/Avetik_ChessMood/the-complete-checkmate-patterns-list)

Exact Lucena, Philidor, zugzwang, triangulation and broad theoretical endgame outcomes are still open. An optional local tablebase subset would add an exact outcome for covered material, but would bring separate download, licence and fifty-move-rule considerations. An external service would receive the position. This branch makes no tablebase requests.

Further tactical work includes continued pressure when moves transpose into a related but different route, broader avoidance and neutralisation, full multi-piece compensation, other promotion and mate forks, and move-order comparisons across sampled alternatives. The absence of a defended capture in the illustrated PV cannot establish that an exchange or sacrifice is sound. See the [benchmark report](intelligence-benchmarks.md) for detection and timing results.

## Rendered Nd3+ in Game Review

These messages came from the normal review interface, with Stockfish running in Chromium and the original game imported through New Game Review. Tactical facts were independently validated from the full recorded continuation.

| Personality | First tactical message, desktop |
| --- | --- |
| Enthusiastic | There’s a concrete idea here. Nd3+ opens a route for the bishop from c5 to g1. After Bxd3 took the knight, Bxg1 recovered the material. |
| Analytical | Nd3+ gives check and opens a line for the bishop on c5 to attack the knight on g1. White took the knight with Bxd3. Black recovered the material with Bxg1. |
| Uninterested | Nd3+ opens the bishop’s line to g1. After Bxd3, Bxg1 recovered the material. |
| Uninterested but Interested | Now I see it. Nd3+ gives check and opens a line for the bishop on c5 to attack the knight on g1. White took the knight with Bxd3. Black recovered the material with Bxg1. |

At 12… Bxg1, the analytical voice says that the capture recovers the material offered with 11… Nd3+. The Review keeps the unknown result visible as unknown. The Phase 2 analytical message at that ply focused on a new attack against the rook on h2, leaving the payoff of the original combination unstated.

In the same eight-game catalogue benchmark, 346 distinct compiled variants rendered on Phase 2 and 328 on Phase 3. Eligible distinct compiled variants were 497 and 431. Both runs used the same frozen numerical review sample and rendered 5,100 messages across three perspectives and four voices. Phase 3 competes with the v4.2 catalogue on linked tactical moments and omits certain generic supplements. Unsupported guards, missing slots, perspective, and the corpus’s rare-event coverage still limit reachability. This comparison does not establish a gain in authored v4.2 activation. The new evidence fields and routing provide a path to author more exact v5 explanations without lifting proof requirements.
