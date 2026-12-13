# BestMove 2.1 comparative benchmark record

## Observations and scope

GM_Affluendo (516) played White against Abdel22367 (482) on 13 December 2026. The supplied comparison reports White won by checkmate. The available reconstructed prefix has 40 plies and an unknown result in the replay. Screenshot comparison covers plies 1–37. Plies 38–40 come from visible move history. The complete PGN, original engine provenance and raw per-position screenshots are still needed for a full reproduction.

| Reported statistic | Chess.com | BestMove 2.0 |
| --- | ---: | ---: |
| White standard accuracy | 80.4% | 81.5% |
| Black standard accuracy | 75.4% | 78.2% |
| White competitive accuracy | — | 75.1% |
| Black competitive accuracy | — | 66.8% |
| White game performance estimate | 1200 | ~850 |
| Black game performance estimate | 300 | ~500 |

Reported exact classification agreement was approximately 62.2% (about 23/37). Subjective commentary comparisons recorded 23 Chess.com preferences, nine BestMove preferences and five ties. Chess.com tended to use conversational player-relative language. BestMove identified specific forks, discovered attacks and abandoned defenders, but sometimes foregrounded coordinates, pawn support, or a hypothetical capture while omitting the main tactical event or even the captured piece. These supplied observations are diagnostic. They establish neither ground truth nor the accuracy formulas used by the other platform.

| Move | Chess.com after, White | BestMove after, White | Chess.com grade | BestMove grade |
| --- | ---: | ---: | --- | --- |
| 3…Nf6 | — | — | Inaccuracy | Mistake |
| 8…Nd7 | +2.95 | +1.90 | — | — |
| 9.b4 | +2.95 | +1.14 | Best | Good |
| 9…b6 | +3.54 | +1.14 | Good | Best |
| 10.a3 | +0.68 | +0.74 | Blunder | Mistake |
| 12.Nxc5 | — | — | Inaccuracy | Good |
| 14.Ne5 | −5.14 | −2.68 | Blunder | Mistake |
| 14…Qd6 | −0.64 | −0.64 | Miss | Mistake |
| 17…Qd7 | +8.59 | +4.20 | Blunder | Blunder |
| 18.Nxc5 | +8.59 | +4.22 | Great | Best |
| 18…Ba6 | +10.29 | +7.07 | Mistake | Inaccuracy |
| 19.Nxd7 | +10.29 | +7.12 | — | — |

An after-move score alone cannot explain the grade. For example, the screens agree on the post-`Qd6` score while disagreeing on the previous score and grade. Record the best and played estimates from **the same decision**, plus perspective and provenance, before attributing a discrepancy to a threshold or detector.

## Legally replayed reconstruction

Verified by `chess.js@1.4.0` strict PGN replay. It ends at FEN `r5k1/p2r1ppp/8/4B3/8/P7/2P2PPP/R4QK1 w - - 0 21` and the game is ongoing at that position. Keep this partial fixture separate from the supplied full-game metrics. If the actual export becomes available, compare the prefix and sign off any differences before adding later moves.

```pgn
[Event "BestMove 2.0 comparative benchmark"]
[Date "2026.12.13"]
[White "GM_Affluendo"]
[Black "Abdel22367"]
[WhiteElo "516"]
[BlackElo "482"]
[Result "*"]
1. e4 c6 2. d4 d5 3. Nc3 Nf6
4. Bd3 dxe4 5. Bxe4 Nxe4
6. Nxe4 e6 7. Nf3 c5
8. dxc5 Nd7 9. b4 b6
10. a3 bxc5 11. bxc5 Nxc5
12. Nxc5 Bxc5 13. O-O O-O
14. Ne5 Qd6 15. Nd3 Rd8
16. Bf4 e5 17. Bxe5 Qd7
18. Nxc5 Ba6 19. Nxd7 Bxf1
20. Qxf1 Rxd7 *
```

## Chess facts checked by replay

- **9.b4.** The pawn gives the advanced pawn on c5 another defender. The black knight on d7 and bishop on f8 attack c5. Assess whether the support changes the relevant capture or exchange before making it the main teaching point.
- **12.Nxc5 Bxc5.** The knights trade evenly in the recorded sequence, restoring material balance. An alternative queen exchange can be examined alongside this fact. The recorded reply and a reply from a different engine branch cannot be silently combined.
- **14.Ne5.** The legal `14…Qd4` attacks White’s knight on e5 and rook on a1. In a sampled continuation `15.Nd3 Qxa1 16.Nxc5`, Black captures a rook and White recovers a bishop. At depth 14 the further reply captures the bishop on e5. Other replies and further recovery matter. This is a fork with a verified example, and the full material result depends on the line.
- **17…Qd7 and 18.Nxc5.** On d6 Black’s queen defended the bishop on c5. On d7 it no longer defends it and no other Black piece attacks c5. White’s knight takes the bishop and attacks d7, opening White’s queen’s file to the same target. The immediate material gain and two attacks are legal replay facts. An eventual queen capture requires its own reply evidence. The chess consequences support a strong explanation regardless of the eventual Best/Great decision.
- **18…Ba6 through 20…Rxd7.** The table recomputes conventional White-minus-Black board material (1/3/3/5/9, kings excluded). Distinguish gross capture, change since the reference board and total balance.

| Recorded move | Captured | White material after | Change from after 18…Ba6 |
| --- | --- | ---: | ---: |
| 18…Ba6 | — | +4 | 0 |
| 19.Nxd7 | black queen | +13 | +9 |
| 19…Bxf1 | white rook | +8 | +4 |
| 20.Qxf1 | black bishop | +11 | +7 |
| 20…Rxd7 | white knight | +8 | +4 |

White gains **four net points over the visible exchange**. The recorded continuation recovers five points of the nine-point gross gain, taking White’s rook and knight while conceding a bishop. The end of the prefix is a defined reporting boundary. A claim about all legal defences or the eventual game outcome requires other evidence.

## Fixed-depth diagnostic probe

A read-only local UCI probe used the released package's Stockfish 18 Lite WASM, Node 24.24.0, one thread, 16 MB Hash and WDL enabled. It replayed the exact startpos move prefix before each of 13 decisions at both depth 14 and 18. For each, clear hash and run unrestricted MultiPV 3, then if played is absent clear hash and compare the unrestricted leader and played with MultiPV 2 and `searchmoves`. Reuse the UCI procedure in `scripts/phase62-search.mjs` with this prefix and both depths in scratch. Unlike the production timed review, both searches use fixed depth and a cleared hash. Select complete exact-score rounds with `readJade`, feed the pair to `rateLedger` with `verified=true` and `unrestricted` set by root scope, the supplied ratings and actual legal move count. No Book override or completed-run postpass. UCI ID was `Stockfish 18 Lite WASM`. WASM SHA-256 `a8fbc05ec6920b56d7485826dcb02c5ffd2826bcbf751cf973046f237a9096f1`, worker JS SHA-256 `2278005057f381491f1c9bb3e44c9f5920b3a00bef9759e33cc6582769a1f1fe`.

| Decision | Grade D14 → D18 | D18 preferred | D18 pair best / played (mover cp) | D18 comparison |
| --- | --- | --- | ---: | --- |
| 3…Nf6 | Mistake → Inaccuracy | dxe4 | −47 / −110 | restricted |
| 8…Nd7 | Mistake → Mistake | Qxd1+ | −58 / −135 | restricted |
| 9.b4 | Best → Best | b4 | +187 / +187 | unrestricted |
| 9…b6 | Best → Excellent | Qc7 | −183 / −196 | restricted |
| 10.a3 | Mistake → Mistake | Ng5 | +178 / +58 | restricted |
| 12.Nxc5 | Inaccuracy → Good | Qxd8+ | −55 / −83 | unrestricted |
| 14.Ne5 | Mistake → Mistake | Qe2 | −80 / −251 | restricted |
| 14…Qd6 | Mistake → Mistake | Qd4 | +268 / +65 | restricted |
| 16.Bf4 | Mistake → Mistake | Qf3 | −27 / −105 | restricted |
| 17…Qd7 | Blunder → Blunder | Qc6 | +33 / −385 | restricted |
| 18.Nxc5 | Best → Best | Nxc5 | +396 / +396 | unrestricted |
| 18…Ba6 | Inaccuracy → Inaccuracy | Qe8 | −413 / −735 | restricted |
| 19.Nxd7 | Best → Best | Nxd7 | +785 / +785 | unrestricted |

These samples demonstrate sensitivity within a single pinned engine. They do not recreate the external run or serve as the high-quality reference. In particular depth-18 `14…Qd6` has +203 cp loss from Black's perspective and no material transaction witness. In `decision-proof.js` the preferred quiet queen fork falls outside the immediate capture, checking-fork and threatened-slider escape patterns at these depths. This explains the lack of Miss in the **probe**. For `18.Nxc5`, the capture with a discovered queen attack has no current Great resource witness despite a large top-vs-runner gap (+396 vs +94 at depth 18). Whether it should count as Great is a calibration question. For `18…Ba6`, a −322 cp difference still scores Inaccuracy under the current expected-score curve and scoped material rule, illustrating saturation. A deeper independent analysis and matched browser trace are still needed to allocate the largest screenshot deltas between build, budget, root scope, instability and display provenance.

## Counterfactual verification queue

| Pair | Explain if independently supported | Negative case |
| --- | --- | --- |
| 3…Nf6 vs …dxe4 | Compare taking the central pawn and the reply to the developing knight, including the tempo of e5 in sampled play | Mention development without claiming a unique central win if replies differ |
| 8…Nd7 vs …Qxd1+ | Show queen recapture, which material remains contested and whether White keeps the pawn | Taking a queen followed by recapture does not yield nine points |
| 12.Nxc5 vs Qxd8+ first | Show the stable difference in move order, king recapture and later knight trade or development | If outcomes converge, describe the trade and qualify the preference |
| 16.Bf4 vs Qf3 | Compare development and legal threats/replies from the common root | An attacked square or camera arrow alone proves no tempo or gain |
| 17…Qd7 vs …Qc6 or other verified defence | Identify the lost bishop defence and the exact duties retained by the suggested move | If the alternative leaves a different stronger tactic, stop at a supported narrower contrast |

File this game as a diagnostic regression with holdout games separately frozen. Do not use its labels or prose preference counts as a tuning target. Record unknowns and collect the authentic PGN and full 2.0 trace during Phase 0. [Engine and grade research](roadmap-2.1-engine.md)


## Great benchmark follow-up

Retrieved the frozen [three-classifier audit](release/classifications.json) and counted 460 decisions from 14 games. It contains 29 Greats in v1.12.0, 31 in Phase 6.1 and two in the Phase 6.2 candidate. The per-ply changes show 27 of the original 29 became Best. This verifies the reported count on the same controlled inputs. It does not establish that each former award was deserved or estimate future game distributions. Independently annotate the downgraded decisions, both retained Greats and similar Best controls. Review the reported low-rated comparison separately because its searches and positions differ. Keep the 37-ply style comparison diagnostic and blind-test actual rendered ordinary and Explain output separately. [Classification research](roadmap-2.1-engine.md#broader-great-eligibility)
