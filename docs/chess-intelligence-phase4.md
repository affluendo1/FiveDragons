# Phase 4 · Coaching convergence

Development only. The branch head and remote both matched the supplied Phase 3 commit `93a6c56d5da3467e39ec6855daea87ddd78b00c4` before editing. The planner and staging implementation is `54e5d8f5469c860df9ba70c1a80ed60dbce9a894`. The additional Hook geometry correction is `e618f1f9a740f0665bb400d9d75438b4351a0132`. The handoff commit records these identities without attempting to embed its own hash.

**The production catalogue remains v4.2.** No v5 components are enabled. No model calls, extra engine searches for language, new approval list, public release or main merge are part of this work.

- [Implementation and writing contract](coach-v5-runtime-contract.md)
- [All scenario gates](coach-v5-routing.json) and [Phase 3 to 4 developer delta](../coach-dialogue/v5-phase3-to-phase4-delta.json)
- [Read-only candidate audit](coach-v5-candidate-audit.json)
- [Benchmark method](intelligence-benchmarks.md) and [raw measurements, including paired examples](coach-phase4-measurements.json)

## What the audit changed

| Phase 3 finding | Phase 4 handling | Remaining constraint |
| --- | --- | --- |
| The tactical selector returned one event and the dialogue renderer saw mostly a completed string | A shared ranker and rooted planner retain the candidate events, actor, lifecycle, linked claims, provenance and why a route lost | Lower-ranked events stay out of the sentence. Many shared concepts still have no safe v5 adapter |
| A temporary offer could expose the offered piece in the targets field of the discovered attack | The victim and attacker come from the same ray and matching recovery. The field bridge validates square, piece, side, SAN and line | A declined capture or divergent reply cannot borrow the recovery |
| The prior capture disappeared when an intermediate move began a new analysis line | Analyse, recorded review and interactive search now pass the actual preceding move to the replay. The move must lead to this exact FEN | Quiet in-between threats still require additional proof |
| A recapture behind a vacated enemy slider often looked like an ordinary swap | Replay finds the blocker on the line before the response and requires a legal capture and recapture on the same square | This proves the clearance. It says nothing about all defences or soundness |
| Some checks described the same square twice | Legacy rendering retains the qualified checker and drops a duplicated suffix. Selection can use the delayed recapture instead | Other repetitive or generic legacy lines still require editorial review |
| A summary could discard a complete combination when the PGN ended without a result, or retell a played reply as hypothetical | The narrative can link a recorded payoff to its initiating event and identify the actual response to a turning point. The recorded result and terminal evidence stay independent | Incomplete scores and unsupported mechanisms can still yield short summaries |
| Scope and navigation could be blurred by copying a related result | A new planner ledger is built in chronological order per branch and voice. Comparisons are bound to the active move. Exact original history and settings are checked by the controller | No transposition shortcut for a comparison, even if the current board matches |
| Summary presets, rare events and absence are specialised | Original rules stay in place. No replacement pool competes for silence. Production grade, accuracy and retrospective Catastrophe logic are unchanged | Event-specific v5 activation is deferred |

## What reaches a user

### A knight offer, a bishop and a later capture

The saved [Nd3+ prefix](../tests/fixtures/intelligence/nd3.pgn) ends after 12…Bxg1. The frozen probe supplies Good, a preferred Nxg4 at +417 cp and Nd3+ at +344 cp at depth 18. These values exercise presentation. They do not force a verdict.

1. The exact recorded prefix and the legal line f2d3, f1d3, c5g1 enter `reviewEpisodes`. The bishop on c5 can see the knight on g1 after the checking knight moves. The material ledger records the acceptance and recovery.
2. `linkTacticalEpisode` connects the offered piece, the newly opened line, and the capture from that same bishop. The review fact stores that attacker and target together, along with Bxd3, Bxg1, g1 and the payoff index. The recorded episode is verified. A one-line engine preview remains conditional.
3. The planner selects discovered recovery and makes material-offer, discovered-attack and temporary-sacrifice claims available. The full delivery consumes the same propositions, so it cannot repeat them. The v4.2 resolver uses the selected detail through the programmed tactical line. The test resolver can instead join compatible components.
4. On 12…Bxg1 the exact prefix permits a short reference to 11…Nd3+. On 12.Kd1 Bxg1, White never took the offered knight. The identical last move does not qualify as recovery. There is no claim that every reply loses a piece.

These are the actual production-path messages on ply 22 for the neutral viewer with the frozen scores.

| Voice | Rendered message |
| --- | --- |
| Enthusiastic | Nd3+ gives check and opens a route for the bishop from c5 to g1. After Bxd3 took the knight, Bxg1 recovered the material. |
| Analytical | Nd3+ gives check and opens a line for the bishop on c5 to attack the knight on g1. White took the knight with Bxd3. Black recovered the material with Bxg1. |
| Uninterested | Nd3+ opens the bishop’s line to g1. After Bxd3, Bxg1 recovered the material. |
| Uninterested but Interested | Oh, that matters. I was watching Nd3+. Meanwhile, the bishop on c5 has a clear run at the knight on g1. Bxd3 took the offer. Bxg1 got the material back. |

The test-only analytical composition in this run used four slots. It read “Nd3+ offers material. The attack comes from the bishop on c5 against the knight on g1. The reply to Nd3+ was Bxd3, and Bxg1 recovered the offered material. A useful idea to remember.” This demonstrates assembly and deduplication. The production analytical line is clearer about the check. A successful composition alone is insufficient grounds for approving replacement text.

### Paired review examples

These excerpts come from identical positions and inputs on the two implementations. Full text for all voices, including original punctuation, is in the measurement record.

| Position and surface | Phase 3 | Phase 4 |
| --- | --- | --- |
| Rook on a1 behind the c1 blocker, analytical card | Re1 legally resolves the check from the rook on c1 by interposing the rook on e1. | After Re1, Rxe1+ cleared c1. That opened the line for the rook on a1 to take back with Rxe1. |
| Intermediate check, analytical card | Rd8+ gives check by the rook on d8 on d8 | A recapture was available. Rd8+ gives check first, then Rxe4 makes the delayed recapture after Kf7. |
| Rf1 Rxe3, analytical summary after the swing | If Black plays Rxe3, the knight goes without an immediate recapture. After Ra2, the same capture can be answered by Rxe3. | After the defender stopped guarding e3, the reply was 1… Rxe3. |
| Incomplete Nd3+ game, Uninterested summary | The game reached the English Opening: The Whale. Record stops here. | Nd3+ opens the bishop’s line to g1. After Bxd3, Bxg1 recovered the material. Record stops here. |

In the Rf1 case a legal comparison tests the same Rxe3 after Ra2. Only in the alternative does the original rook have an immediate recapture. The card can teach that counterfactual while the summary describes what actually happened. In the failed Nd6+ fork, Bxd6 removes the attacker. A comparable adverse score and a replayed capture support the conditional refutation. Black benefits even though White initiated the fork.

### Whole-game reasoning

The narrative uses non-provisional, unbounded readings at depth 10 or greater with a gap of at most four and the correct played root. This is a trajectory filter. Interactive comparisons have the stricter equal-depth 13 policy. Changes must cross defined expected-score bands, clear a 0.20 swing and, for smaller changes with later samples, show persistence. Significance considers swing, subsequent support and an associated consequence. Up to two principal changes return to chronological order. Distinct trajectory and closing language remains available across the four voices.

A realised response must match the original move and next UCI move, legal SAN, a capture and the relevant mechanism. A continued episode must have its original source, path and matching payoff. No experiment is an input to the original narrative. An allowed tactic needs independent mate evidence to support a mating claim. Special finishes and explicit endings remain guarded. Inconsistent terminal metadata is qualified. An unknown result remains unknown. The planner does not attempt to infer a player's motives.

## Targeted chess verification

All 300 previously held-out lines were replayed legally from the initial setup moves. The six investigated strata have 12 external positive tags each. A match can occur anywhere in the solver's line. External tags are incomplete and often differ in scope. These are agreement counts only. Reviewing the cohort for this phase makes it diagnostic for subsequent changes. Absent tags were never scored as negative examples.

| External stratum | Phase 3 | Phase 4 | Evidence from legal replay |
| --- | ---: | ---: | --- |
| X-ray attack | 0 | 12 | In 00zkP, Re1+ Rxe1 Rxe1# requires the c1 rook to leave the a1 rook's ray. The new check verifies both captures and the original blocker |
| Intermezzo | 1 | 11 | In 00eae, Bxg5 supplies the missing context for Qxe6+ Kf8 Rxg5. In 04rhy, Nc4 is a quiet intermediate move outside the current check or capture rule |
| Hook mate | 2 | 9 | In 02Uju, Re8# against Ke7 covers e6 as the king steps away. The old attack map stopped at the king. Count only this adjacent rook ray and retain all existing knight, supporting pawn, blocker and cage tests |
| Morphy's mate | 3 | 3 | In 00Yfi, Bxf5# checks the king on g4. The corner geometry is absent. Retain the narrower label |
| Attraction | 1 | 1 | In 02GG8, Rxa6+ Kxa6 Ra8# lures the king to a mating line. The current decoy contract requires an abandoned defensive duty leading to a distinct capture |
| Interference | 1 | 1 | 01RXs has Rh5+ Ke6 Rxh6+. A check followed by a capture alone cannot establish interception of a stationary defender's line |

The [new line probes](../tests/fixtures/intelligence/phase4-lines.json) separate three development cases from four held-out X-ray and intermediate-check cases. A truncated line must not qualify. The [review suite](../tests/intelligence-phase4.test.js) also checks six new non-corner Hook positions, three development and three colour-reflected holdouts. All are legal mates, but replacing the supporting pawn with a bishop or the required blocking pawn with a knight must suppress the name. The 13 directed cases passed. Mirrored cases test orientation and near misses. These samples are too small and related for general precision or recall estimates.

The Tactics demonstration highlights the rear slider and the blocker, then the capture square as the line opens. Step changes rebuild annotations. Searched alternatives preserve the original evidence. A legal-only preview remains a preview. No expansion of the search horizon or change in classification thresholds was used to achieve these matches.

## Writing handoff and activation audit

The frozen 315 contracts contain 146 shared, 36 legacy, 92 partial and 41 unsupported entries. There are **83 narrower runtime projections**, of which 15 have an explicit dedicated staging fixture reference in the routing inventory. The other 68 need individual fixture review even where earlier detector tests exist. None has production v5 approval. The four special routes remain on their legacy handlers. There are zero changes to author fields, IDs, quotas, confidence or slots. The sidecar does not edit the bank.

The read-only expanded Phase 2 ZIP was available. Its canonical bank, compatibility proposals, composition notes, handoff, migration map, preservation archive, pending contracts and coach-state proposal were inspected separately from this repository. The input predates the Phase 3 contract. The 3,251 unapproved components across 155 scenarios passed structural authoring checks. All 743 drafts covering 160 outstanding or blocked routes stayed outside compilation. The 4,105 historical mapping records include 299 proposed retained or rewritten IDs, 3,803 proposed specialised compatibility records and three proposed duplicate retirements. No legacy entry was actually removed or approved by this audit.

| Candidate exclusion | Variants |
| --- | ---: |
| Pending approval | 3,251 |
| Missing developer sidecar | 3,251 |
| No verified adapter | 1,818 |
| Unwired slot | 219 |
| Unavailable projected field | 68 |
| Additional wording review | 49 |

Reasons overlap. 1,201 entries had only the two universal exclusions in this static pass. They still need actual proof, context, editorial review, selection and approval. The audit stores the SHA-256 of the exact source, inclusive index ranges for every rejection set, the proposed ID mappings and retired IDs. Regenerate the explicit per-ID report with the staging command in the runtime contract. No candidate text was copied into the project.

## Verification and limitations

All 154 automated tests passed, including 29 Phase 4 tests. The opening rebuild, canonical coach compiler, manifest validator, route check, read-only candidate validation, staging report, production build and both benchmark suites completed. See the [browser and latency report](intelligence-benchmarks.md). The default UI shows no inspector. Local diagnostics use `?coach-debug=1`. Opening them does not install a bank or request an engine search.

Unresolved work includes longer move-order counterfactuals, quiet intermediate threats, multi-piece compensation, unrestricted windmills, broad attraction and interference, exact endings and complete defensive trees. Most reviewed games in the language corpus lack full engine evaluations. Timing a small synthetic bank cannot establish large-bank performance. The claim ledger detects annotated overlap, while naturalness, implicit claims and paraphrases still need human review. Keep unsupported writing blocked even if a detector recognises a related shape.

## Phase 5 integration checklist

- [ ] Receive the author's reconciled canonical files. Record source hash and verify stable IDs against the frozen manifest and delta. Keep drafts and proposed legacy data separate.
- [ ] Re-run closed-schema validation and staging. Reconcile every rejected ID with the writer. Preserve valid specialised legacy routes, guards, voice and perspective.
- [ ] For each proposed route supply proof-bearing fields, exact scope, atom mapping, positive and negative review fixtures and an observed normal review trace. Reject accidental overlap between actual and hypothetical play.
- [ ] Review chronology, grammar, absence, terminal interruption, repeated facts, rare events and long opening names in all applicable voices and perspectives. Never use a generic grade to explain chess.
- [ ] Require explicit per-variant decisions, independent fixture receipts and an allowlist. Do not grant approval to a whole bank. Demonstrate the empty allowlist and route rollback on saved games.
- [ ] Compare the real eligible, selected, repeatedly used and unobserved pools. Measure actual message combinations, review and branch latency, storage, memory and bundle growth. Test physical mobile devices before making device-level claims.
- [ ] Run the full automated and browser suite again on the integrated build. Obtain Jayden's explicit instruction before activating the final Bible, merging to main or publishing.
