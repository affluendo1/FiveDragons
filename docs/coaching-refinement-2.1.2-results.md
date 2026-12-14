# BestMove 2.1.2 · Supplemental engineering results

The amendment builds on commit `4b3bfc2` and adds Grading `5.2-critical-opportunities-r2`, coaching evidence `2.1.2-bounded-evidence`, and the fifth annotated review. The four unique owner games supply 231 decisions and five original exports supply 280 rendered plies. The new production export contained no Great or Miss and an explicit “unclear” acknowledgement on 11 of 12 adverse grades.

## Matched classification replay

The original classifier at `9229ee9`, production 2.1.1 at `d32eb5e`, the original engineering preview, and the amended preview received the same inputs within each cohort. The 879 historical decisions include 419 recreated comparison/sensitivity inputs, of which 379 are game-disjoint from the supplied games. These rows overlap across those two cohorts. The original owner games use Stockfish 18 Lite depth 14. The added game uses Stockfish 19 Full depth 17, one thread, 32 MiB hash and cleared hash per root. Its six main probes were also searched at depth 19, with depth 14 Lite as an engine sensitivity check. Where a recorded move fell outside the initial top three, its score and the preferred score came from a separate matched two-root search.

| Cohort | Decisions | Pre-proof Great / Miss | 5.1 | First 5.2 preview | Amended 5.2 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Historical | 879 | 43 / 10 | 2 / 14 | 22 / 23 | 32 / 26 |
| Owner games | 231 | 7 / 2 | 0 / 0 | 5 / 3 | 8 / 4 |
| Game-disjoint | 379 | 10 / 7 | 0 / 13 | 4 / 14 | 10 / 16 |

The historical Great rate is 3.64%, or 2.91 Greats per 80 plies. The owner games reach 3.46%, and the game-disjoint rate is 2.64%. The original historical rate was 4.89%. This restores much of the earlier generosity, and the outside-game rate remains below the desired range. Across the historical cohort Miss is 2.96%. Every recorded point loss is equal to 5.1 in the matched replay. Brilliant, Catastrophe, Forced and Book counts stayed stable.

### Great sensitivity trials

| Trial | Historical 879 | Owner games 231 | Game-disjoint 379 |
| --- | ---: | ---: | ---: |
| Old both gaps | 22 | 5 | 4 |
| Either gap | 32 | 7 | 10 |
| Selected | 32 | 8 | 10 |
| Lower centipawn floor | 32 | 8 | 10 |
| Competitive band expanded | 33 | 8 | 11 |
| Wider without tactics | 33 | 7 | 11 |

The pre-proof rule ordinarily joined a 125 cp gap to .16 expected-score separation and could use depth 12. Later policy layered a minimum depth of 14, routine recapture and check exclusions, a lower runner ceiling and separate proof and won-position gates. Simply lowering two numbers recovered little. The amended policy evaluates important choices by either signal with a bounded runner and a minimum cp separation. It admits a substantiated evasion or competing recapture, and assesses forcing conversions separately from numerical saturation. The largest gain came from the either-gap policy. Lowering the floor from 105 to 85 alone produced no extra historical Greats on these inputs. Widening the competitive band added one historical and one outside-game award. Both were kept as sensitivity trials.

Representative manual adjudication:

- **Vienna 5. Nxe5** retains Great in the important pawn capture path at both prior measured search depths. The replayed initiating decision stands without a future fork.
- **Opera 12.O-O-O** frees White's remaining rook into play along the open file and clears the king out of the centre. The runner trailed by 229 cp despite only .117 expected-score separation, a concrete reason to accept the either-gap branch. **Opera 14.Rd1** is a strong practical choice at 241 cp separation, with .126 expected-score separation.
- **Capablanca–Tartakower 36.Kh4 and 38.Kg5** enter Great as evasions, with matched separations of 167 cp/.259 and 261 cp/.320. Both are supported important choices, not a rule awarding Great just for answering check.
- **Synthetic controls** retain Best when the runner is near-equivalent, when a shallow/partial or restricted search cannot prove uniqueness for the proposed Great route, or when the move is an obvious unopposed recapture/free capture without an independently demonstrated forcing conversion. The separate strong winning alternative control remains Best.
- **17...Nxd1** remains Best in the new game. It is the expected execution of the already established tactic. The payoff is worth teaching separately and does not earn a second Great purely for taking the queen.

Miss expands the opportunity path without using an automatic per-game target. A large advantage can be lost while the board remains playable or favourable. The strong-surrender case requires a matched depth-14+ root, a large cp drop and a verified retained-score band. The widened upper boundary applies only when the loss is at least 350 cp. A new decisive negative evaluation or an allowed forced mate keeps its existing precedence. In the historical set ten Blunders and two Mistakes move to Miss relative to 5.1. On the outside-game cohort three Blunders do. Broad Miss is an evaluation judgment. It does not attach old material-proof claims to positions without the required replay.

## Added game · Stockfish 19 Full

Scores below are from the mover’s perspective. The original export uses White's perspective, so the sign reverses for Black. A “runner” compares the selected best root with the second unrestricted root.

| Move | Depth 17 | Depth 19 | Coaching outcome |
| --- | --- | --- | --- |
| 9...Nc6 | +7.03 → +2.31, Miss | +7.06 → +2.28, Miss | Retains a substantial edge but leaves a much larger one. Qe6+ is the preferred root. After the played move the pawn takes a bishop; the replayed queen exchange leaves White two points ahead in captures within that sample. This local consequence does not establish the full alternative score gap. |
| 12...Nb5 | +1.12 → −6.65, Blunder | +1.06 → −6.61, Blunder | The fresh preferred root is ...c5, not the export’s ...Ne6. In the tested played line White checks with the queen, takes the knight, and comes out three material points ahead after the queens are exchanged. It is a sampled line and differs in Black’s defence from the archived continuation. |
| 13.Bd2 | +6.56 → −0.52, Miss | +6.74 → −0.39, Miss | The preferred Qe2+ brings the same queen exchange and knight gain into view. Bd2 lets the winning chance slip without creating a newly decisive loss. This line was available after the preceding knight move and did not occur in the actual game. |
| 16...Nc3+ | +8.42 vs +4.60 runner, Great | +8.69 vs +6.15 runner, Great | The knight attacks the queen and knight while Black’s queen gives discovered check. White has to deal with the check, and the knight takes the queen in the sampled reply. One sampled immediate recapture still leaves a six-point gain. |
| 17...Nxd1 | +9.55 vs +7.98 runner, Best | +9.84 vs +8.20 runner, Best | This is the recorded payoff of the earlier fork. White could recapture with a rook, but in the recorded game White played Nxc7. No permanent nine-point gain is claimed. |
| 18...Qb6+ | M3, Best | M3, Best | The actual game ended by abandonment. The engine’s replay reaches checkmate only in the analysis line. Both the recorded termination and the hypothetical line are preserved in the export. |

The additional probes cover Nxd4, Qa5+, Kf1, a4 and Nxc7. Nxd4 admits a legal bishop capture of the knight, but that capture alone is not a complete grade cause. Qa5+ and Kf1 still illustrate the limits of score comparisons when the bounded lines supply no reliable material or mating difference. After a4 the searched queen capture and rook recapture leave a six-point sampled gain for Black. The already lost Nxc7 position sees a material deterioration to a replayable mate, without a new Catastrophe.

## Coach and Explain quality

This is a matched-input run of the previous and amended source-authored engines across all 231 owner-game decisions, Enthusiastic and both players. “Same proposition” counts exact/normalised reuse or the same tagged underlying proposition without a recognised extension. “Specific witness” requires a structured rendering signal. These automatic categories are conservative diagnostics, not independent human ratings. An explanation ranked under uncertainty can still contain both a specific observation and generic wording.

| Explain measure | First preview | Amended preview |
| --- | ---: | ---: |
| Exactly repeats Coach | 0 | 0 |
| Same-proposition flag | 93 | 0 |
| Standalone generic flag | 0 | 0 |
| Explicit limit or uncertainty | 103 | 74 |
| Specific witness signal | 35 | 157 |
| Unadjudicated | 0 | 0 |

| Adverse grade evidence, 51 plies in each run | First preview | Amended preview |
| --- | ---: | ---: |
| Specific comparison or strong cause signal | 0 | 18 |
| Verified local consequence without full causal claim | 0 | 4 |
| Explicit limitation | 42 | 25 |
| Cause not demonstrated by the instrumentation | 9 | 4 |


The new game was rendered under all four personalities for both-player, White and Black perspectives (432 Explain decisions). No exact ordinary/Explain copies, empty responses or notation leaks were detected. In its matched Enthusiastic sample, adverse explicit limits fell from 13 to 8 of 15 compared with the first preview. Production’s 11 of 12 is a different timed-search and grade cohort, so it is a separate observation.

Manual checks covered the new queen-and-knight combination, the two near-identical threat contexts at 12...Nb5 and 13.Bd2, and the actual fork payoff. The key improvement is a verified next relationship rather than a different phrasing of the same board fact. Short quiet and unstable positions still lack reliable counterfactual explanations. A reliable reply can be instructional without proving a cause. The original Four Knights shared-output measure was 35 of 49 between Enthusiastic and Uninterested but Interested in the preview, while the amended replay shows 36. The targeted new routes vary sentence construction, and the approved lens wins on both surfaces. Full-game diversification still belongs to the catalogue assignment.

## Browser and engineering verification

| View | Engine | First preview, verified unrestricted and matched | Amended, verified unrestricted and matched | First preview time | Amended time |
| --- | --- | ---: | ---: | ---: | ---: |
| 1366 px | Stockfish 19 Full | 3 | 4 | 36.79 s | 33.43 s |
| 390 px | Standard · Stockfish 18 Lite | 3 | 6 | 20.72 s | 20.54 s |


Both candidate browser runs ranked Nc3+ Great and Nc6/Bd2 Miss. In the earlier browser runs Nc3+ was an unverified Best. Both runs kept the same 16-position verification budget. The amendment reserves some existing checks for credible unrestricted choices and promotes forcing conversion checks without displacing the mate-danger priority. Comparative availability remains sparse on these timed runs. The fixed-depth benchmark results therefore cannot be assumed for every device or timeout.

The historical in-process audit timed production 5.1 and amended 5.2 at 2101 ms and 2900 ms for 879 decisions on this run, with legal validation and excluding engine search. The browser timing is one smoke run per setup and is not a general speed claim. The application build and 1,057 tests passed, including tied alternatives, constrained and shallow roots, check-source attribution, recapture, explicit approved-template precedence, release checks and the existing review tests. Both browser runs downloaded the reviewed 36-ply PGN with the documented abandonment. The checks used Chromium desktop and emulated mobile, rather than a physical mobile device.

Retain broader opportunity identity work, independent coach-adjudication studies and performance tuning across devices in the existing 2.2 roadmap. Follow the [writer handoff](bible52-writing-handoff.md) and [updated evidence contract](bible52-evidence-contract.md) for the full-catalogue assignment and later protected integration.
