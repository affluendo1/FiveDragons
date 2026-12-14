# BestMove 2.1.2 · Engineering preview results

The branch is based on production BestMove 2.1.1, `d32eb5e`. The preview implements Grading 5.2 and typed coaching evidence. Bible 5.2 writing, runtime catalogue integration, review and deployment are separate work. The release guard rejected a 2.1.2 production build as expected.

## Supplied exports and comparison design

The CSV-equivalent PGN annotations confirmed 244 rendered half-moves and 195 unique game half-moves. There were zero Great and zero Miss grades. The three Enthusiastic exports contain 50 pairs where the first unnumbered Explain exactly repeats ordinary prose after normalising whitespace (10 Four Knights, 26 Caro-Kann, 14 Vienna). The other Four Knights render has two such pairs. The bench uses all three complete games and all four voices for fresh renders. The original exports stay with the private writer kit.

Each engine input is replayed through the authentic pre-proof classifier at `9229ee9`, the production 2.1.1 classifier at `d32eb5e`, and this branch. It measures raw classification before the recorded mate-run post-pass. The 879 input cohort combines 460 existing frozen decisions with 419 newly generated depth-14 decisions for the historical holdout and sensitivity positions. It reproduces the reported 43/2 Great and 10/14 Miss counts with a small difference in non-rare grade counts. Earlier search files were not archived at these Git refs. The separate fresh groups use Stockfish 18 Lite, one thread, 32 MiB hash and cleared per-root hash at depth 14. When the recorded move was outside the top three, a matched paired re-search compared it with the first unrestricted root. Another 23 named probes ran at depth 18 with exact FEN and recorded prefixes. Reanalysis and the original timed browser exports can differ.

### 879 historical decisions

| Classification | Pre-proof | Grading 5.1 | Grading 5.2 |
| --- | ---: | ---: | ---: |
| Brilliant | 1 (0.11%) | 1 (0.11%) | 1 (0.11%) |
| Great | 43 (4.89%) | 2 (0.23%) | 22 (2.50%) |
| Best | 353 (40.16%) | 394 (44.82%) | 374 (42.55%) |
| Excellent | 159 (18.09%) | 154 (17.52%) | 127 (14.45%) |
| Good | 97 (11.04%) | 92 (10.47%) | 77 (8.76%) |
| Book | 55 (6.26%) | 55 (6.26%) | 55 (6.26%) |
| Forced | 13 (1.48%) | 13 (1.48%) | 13 (1.48%) |
| Inaccuracy | 55 (6.26%) | 51 (5.80%) | 93 (10.58%) |
| Mistake | 32 (3.64%) | 32 (3.64%) | 30 (3.41%) |
| Miss | 10 (1.14%) | 14 (1.59%) | 23 (2.62%) |
| Blunder | 61 (6.94%) | 67 (7.62%) | 60 (6.83%) |
| Catastrophe | 0 (0.00%) | 4 (0.46%) | 4 (0.46%) |

### 195 user-game decisions after fresh search

| Classification | Pre-proof | Grading 5.1 | Grading 5.2 |
| --- | ---: | ---: | ---: |
| Brilliant | 0 (0.00%) | 0 (0.00%) | 0 (0.00%) |
| Great | 4 (2.05%) | 0 (0.00%) | 3 (1.54%) |
| Best | 79 (40.51%) | 83 (42.56%) | 80 (41.03%) |
| Excellent | 45 (23.08%) | 45 (23.08%) | 40 (20.51%) |
| Good | 20 (10.26%) | 19 (9.74%) | 19 (9.74%) |
| Book | 11 (5.64%) | 11 (5.64%) | 11 (5.64%) |
| Forced | 6 (3.08%) | 6 (3.08%) | 6 (3.08%) |
| Inaccuracy | 13 (6.67%) | 13 (6.67%) | 18 (9.23%) |
| Mistake | 15 (7.69%) | 16 (8.21%) | 15 (7.69%) |
| Miss | 1 (0.51%) | 0 (0.00%) | 1 (0.51%) |
| Blunder | 1 (0.51%) | 2 (1.03%) | 2 (1.03%) |
| Catastrophe | 0 (0.00%) | 0 (0.00%) | 0 (0.00%) |

### 379 fresh game-disjoint decisions

| Classification | Pre-proof | Grading 5.1 | Grading 5.2 |
| --- | ---: | ---: | ---: |
| Brilliant | 0 (0.00%) | 0 (0.00%) | 0 (0.00%) |
| Great | 10 (2.64%) | 0 (0.00%) | 4 (1.06%) |
| Best | 133 (35.09%) | 143 (37.73%) | 139 (36.68%) |
| Excellent | 94 (24.80%) | 89 (23.48%) | 65 (17.15%) |
| Good | 45 (11.87%) | 40 (10.55%) | 27 (7.12%) |
| Book | 4 (1.06%) | 4 (1.06%) | 4 (1.06%) |
| Forced | 3 (0.79%) | 3 (0.79%) | 3 (0.79%) |
| Inaccuracy | 28 (7.39%) | 26 (6.86%) | 63 (16.62%) |
| Mistake | 13 (3.43%) | 12 (3.17%) | 12 (3.17%) |
| Miss | 7 (1.85%) | 13 (3.43%) | 14 (3.69%) |
| Blunder | 42 (11.08%) | 47 (12.40%) | 46 (12.14%) |
| Catastrophe | 0 (0.00%) | 2 (0.53%) | 2 (0.53%) |

The 379-row group is also part of the historical 879. A 40-ply comparison sharing the Caro-Kann prefix was excluded from the game-disjoint group. It remains in the historical group to preserve the original benchmark composition. The 379 include synthetic and stress fixtures, so the distribution is not an unbiased population sample. Great improved materially over 5.1 but remained below the 3.75–5% target on these cohorts. Miss increased to 2.62% on the historical cohort, about two in 80 half-moves. The supplied depth-14 cohort still yields only one.

### Sensitivity and transition audit

| Great rule trial | Historical 879 | Supplied 195 | Game-disjoint 379 |
| --- | ---: | ---: | ---: |
| Conservative | 19 | 2 | 3 |
| Selected | 22 | 3 | 4 |
| Wider | 24 | 4 | 4 |

The selected rule admits an important pawn capture at a 105 cp and .11 expected-score separation, with competitive runner and baseline guards. Material and important-choice paths use similarly sized but distinct minima. Only-saving and important conversion can qualify, and established advanced resources keep their individual gates. Great needs an actual matched unrestricted comparison. A single legal move remains Forced. Comparable searches with near-equivalent options, already secure evaluations, routine recaptures and free queens fail the new path. The recapturable `Nxf6+` probe qualifies by comparative choice on both Full reference limits. The new rule explicitly withholds the material and advanced discovery labels because the pawn can take back. Additional manual adjudication is still needed before using win rates as a precision estimate.

Miss requires a reliable paired or unrestricted comparison and a meaningful surrendered advantage or drawing chance. A fresh decisive loss, allowed immediate mate and explicit material or mate proof retain their original precedence. Historical transitions were:

- Best → Great · 20
- Blunder → Miss · 7
- Mistake → Miss · 2
- Good → Inaccuracy · 15
- Excellent → Inaccuracy · 27

Brilliant, Catastrophe, Forced and Book counts were unchanged from 5.1 in all three groups. Good and Excellent can become Inaccuracy after a substantive deterioration in an already-lost position. The bench asserted identical numerical point loss per decision. Accuracy and performance formulas were preserved.

### Named game checks

| Probe | Depth 18 result | Interpretation |
| --- | --- | --- |
| Vienna 5. Nxe5 | Great, +1.99 vs +0.79 runner | At depth 14 the comparison was +2.04 vs +0.64. The capture qualifies by immediate comparison, without credit for a future fork. |
| Vienna 17... Re6 and 18... Re7 | Inaccuracy, −12.41 vs −19.06 and −13.83 vs a forced mate against Black | The outcome is already heavily lost and the best available defence still matters. |
| Four Knights 7... b6, 8... Bb7, 10. Rad1 | Mistake | Fresh depth-18 gaps were 1.14, 1.32 and 1.37 pawns. The original suspected Misses did not pass the new win/draw thresholds. |
| Four Knights 13... Nd4 and 17... d5 | Mistake and Inaccuracy | Depth-18 reanalysis reads −2.76 to −4.69 and −3.70 to −5.34 respectively. |
| Caro-Kann 10. a3 | Mistake, +1.66 vs +0.55 | Recorded export was +2.91 vs +0.39. Explain shows what the preferred line and actual reply do and keeps causal uncertainty. |
| Caro-Kann 12... Bxc5 | Good, +0.81 vs +0.44 from Black’s view | The depth-14 adverse comparison verifies a Black queen exchange on the preferred branch and a White queen capture available after the played move. They are distinct branches. |
| Caro-Kann 14... Qd6 | Miss, +2.74 vs +0.72 from Black’s view | Both search depths support a missed advantage. |
| Caro-Kann 37. f8=R | Excellent, mate in four vs queen promotion’s mate in three | Both matches support the same honest promotion comparison. |
| Caro-Kann 47. Rb8# and Vienna 27. Qxg8# | Verified ladder and queen-and-knight mate | Explain names the checking and supporting roles, including the knight’s protection of the queen. |

The complete named probe list, per-grade transitions, role renders and engine lines are included in the private writing kit.

## Coaching and verification

The new frontend selected separate ordinary and Explain strings for the 195 Enthusiastic replays and for each of the other three voice cohorts. No Explain was empty and no notation was detected in the tested prose. These checks measure exact coverage. Some explanations still require more instructional depth: in the Enthusiastic renders 70 include the explicit limitation that the available evidence does not establish a more specific consequence. General comparative causation and concept memory remain open. The preview shared 35 of 49 ordinary Four Knights strings between Enthusiastic and Uninterested but Interested, compared with 20 of 49 in the live 5.1 exports. Different available draft banks make this an end-to-end reading result, rather than a controlled measure of the new routes alone. Selected major routes expose significance and voice to the writer. Broad voice differentiation remains editorial work for Bible 5.2.

Matched engine classifications are replayed without new searches in the CPU timing. The one-run measurements for 5.1 and 5.2 across 879 decisions were 2190 ms and 2777 ms. These include classification and legal validation in Node 24, omit engine searches and cache startup, and do not establish a device-wide result.

Validated on Chromium desktop and emulated mobile: Finish and annotated PGN export (1,366 and 390 px); experiment/resume, review layout, historical clocks and tab transitions (1,366, 390 and 320 px); saved review restore and reanalysis, provider mocks, cached variations, and multi-game import (same widths). No physical handset or Safari testing was performed.

See the [writing handoff](bible52-writing-handoff.md), [runtime evidence contract](bible52-evidence-contract.md), and [2.2 roadmap](ROADMAP-2.2.md#follow-up-from-212-coaching-refinement).
