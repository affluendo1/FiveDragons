# BestMove Chess 1.5 analysis audit

## Scope and evidence

The supplied 148-ply PGN lives in [the regression fixtures](../tests/fixtures/analysis-benchmark.pgn). The original scheduler was audited at `e9c167e`. The reproduced timing and result runs use the same PGN, Auto mode and a fresh process for each Standard and Full session. The benchmark independently counts worker searches, deepest published iteration, nodes, startup handshake and warm-cache behaviour. The [raw evidence directory](benchmarks/1.5/) includes before-and-after measurements and all requested move samples.

The environment was Linux x86-64 with Node.js 24.24.0 on AMD EPYC 9V45. Node drove the same WASM engine distributions over UCI. It isolates scheduler and engine time from browser rendering and network transfer. Browser checks are separate from the timing table. The original estimates and accuracy screenshots are user-provided reference measurements.

## What the audit confirmed

- **Position and scores.** Both builds receive the root FEN and complete UCI move prefix, including castling, effective en passant and repeatable history. The fixture verifies every intermediate FEN against live replay. A positive UCI score favours the root side to move. Review reverses centipawns and W/D/L for a reused child evaluation and adjusts mate distance. The White-relative graph reverses Black's review scores once. Evaluation digits are the engine's centipawns divided by 100. The graph and bar compress large values visually, independently of displayed scores.
- **Builds and networks.** Stockfish package 18.0.0 ships Standard as Stockfish 18 Lite WASM, one thread and 16 MiB hash at default settings. The full WASM run negotiated four threads and a 32 MiB hash. UCI logged Lite network `nn-9067e33176e8.nnue` and Full networks `nn-c288c895ea92.nnue` and `nn-37f18f62d772.nnue`. The direct benchmark used one thread for both builds to make comparison cleaner. The published files are roughly 7 MiB and 108 MiB. These figures are transfer asset sizes. Engine memory also includes networks, the hash and worker state.
- **Search isolation.** Previously, a Full run could continue with Lite after an error, leaving a mixed result. Full now stops with a retry or explicit Standard choice. Rooted move history, engine build, threads, hash, time and depth budget and method version distinguish caches. Completed entries and the resumable quick scans are in-memory only. Aborted searches drain their final `bestmove` before a worker can be used again. The adapter ignores bound-only UCI results for grades and prefers the last coherent same-depth MultiPV group. Incomplete rows carry quick or unrated status.
- **Accuracy inflation.** The original average credited routine already-decided play equally with competitive decisions. Also, the old expected-score curve flattened some meaningful swings. Method 2.0 uses weighted competitive outcomes and reads Stockfish's optional WDL, a strong-engine self-play model. It blends 45% engine expected score with a wider 55% centipawn curve. That weighting is an explicit product choice, not a claim about human win probabilities.
- **Refinement allocation.** 1.4 prioritised any mate score even when both lines had the same decisive outcome. This consumed slots in the long queen conversion. 1.5 directs its verification budget toward meaningful shifts, unstable estimates and plausible offers. Long mates preserving the outcome still get legal move grades and a small contribution to accuracy. Forced moves get no individual root search. Checking deeper on demand keeps the rest of the completed review.
- **Tactical evidence.** 1.4 could mistake a queen trade for a sacrifice if a later unrelated exchange changed material. It could also miss a bishop whose defender moved away. The revised detector uses legal acceptance moves, compares the actual material committed, and excludes immediate equivalent recaptures. It can verify a natural capture even when the primary line declines it.

[Stockfish describes its normalised score and WDL model](https://official-stockfish.github.io/docs/stockfish-wiki/Stockfish-FAQ.html). Its centipawns are calibrated to its own model and should not be read as a direct count of material. The Chess.com version, search limits, network, opening configuration and displayed score transform for the supplied screenshot were not available. The local results establish a reproducible gap rather than its exact cause.

## Before and after
| Metric | Original Standard | Original Full | 1.5 Standard | 1.5 Full | Chess.com reference |
| --- | ---: | ---: | ---: | ---: | ---: |
| White accuracy | 87.5% | 87.8% | 70.1% | 70.8% | 70.4% |
| Black accuracy | 90.3% | 90.7% | 76.5% | 74.6% | 79.4% |
| White played Elo | 1650 | 1750 | 100–750 | 100–700 | Unknown |
| Black played Elo | 1850 | 1900 | 350–1150 | 300–1100 | Unknown |
| Brilliant, W / B | 1 / 0 | 0 / 0 | 2 / 0 | 2 / 0 | 1 / 0 |
| Mistake + Miss + Blunder, W / B | 9 / 3 | 7 / 3 | 8 / 5 | 7 / 5 | 12 / 6 |
| Miss, W / B | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 2 / 2 |
| Cold compute | 17.61 s | 16.71 s | 22.88 s | 21.69 s | Unknown |

The original values above are the supplied screenshots, except the cold compute row. In the same environment, 1.4 reproduced 87.7/90.0% on Standard and 88.1/89.3% on Full. Worker scheduling and time limits can produce different grades on repeated uncached runs. Every run accounted for all 148 plies.

| Measurement | 1.4 Standard | 1.4 Full | 1.5 Standard | 1.5 Full |
| --- | ---: | ---: | ---: | ---: |
| Quick summary | 12.14 s | 11.48 s | 8.81 s | 10.06 s |
| Complete review | 17.61 s | 16.71 s | 22.88 s | 21.69 s |
| First UCI handshake | 0.20 s | 0.61 s | 0.34 s | 0.85 s |
| Warm cached review | 0.00 s | 0.00 s | 0.00 s | 0.00 s |
| Root searches | 188 | 188 | 171 | 166 |
| Targeted refinements | 45 | 45 | 28 | 23 |
| Total reported nodes | 29,055,724 | 90,994,190 | 30,524,775 | 75,270,722 |
| Mean deepest reported iteration | 16.0 | 15.4 | 15.2 | 14.4 |
| Searches on cache hit | 0 | 0 | 0 | 0 |

1.5 Standard grades, White and Black respectively.

| Grade | White | Black |
| --- | ---: | ---: |
| Brilliant | 2 | 0 |
| Great | 4 | 6 |
| Best | 29 | 32 |
| Excellent | 17 | 21 |
| Good | 7 | 5 |
| Forced | 6 | 1 |
| Inaccuracy | 1 | 3 |
| Mistake | 1 | 2 |
| Miss | 0 | 0 |
| Blunder | 7 | 3 |
| Unrated | 0 | 1 |

1.5 Full grades, White and Black respectively.

| Grade | White | Black |
| --- | ---: | ---: |
| Brilliant | 2 | 0 |
| Great | 4 | 5 |
| Best | 32 | 32 |
| Excellent | 14 | 19 |
| Good | 7 | 9 |
| Forced | 6 | 1 |
| Inaccuracy | 2 | 2 |
| Mistake | 1 | 1 |
| Miss | 0 | 0 |
| Blunder | 6 | 4 |
| Unrated | 0 | 1 |

The quick summary is earlier and search count is lower. Total cold compute is longer in this game because the second pass now spends its time on positions the old benchmark skipped in favour of inexpensive mate-preserving decisions. A faster overall review is still a target. No browser memory peak, physical-phone cold download or render-overhead figure was measured.

## Independent reference

The standalone Stockfish UCI runner cleared the search state between samples and used one thread, 32 MiB hash, a 3.5-second position limit and depth targets of 10, 14, 18 and 22. It uses the exact game history. Results below are White-relative after the recorded move. The reference JSON files record raw UCI messages, achieved depths and the principal variations.

| Position | Requested PVs | Target depth | Lite first line | Full first line |
| --- | ---: | ---: | ---: | ---: |
| 6…Nf6 | 1 | 10 | +2.04 | +2.32 |
| 6…Nf6 | 1 | 14 | +2.37 | +2.29 |
| 6…Nf6 | 1 | 18 | +2.62 | +2.73 |
| 6…Nf6 | 1 | 22 | +2.69 | +2.70 |
| 6…Nf6 | 3 | 10 | +2.02 | +2.43 |
| 6…Nf6 | 3 | 14 | +2.31 | +2.58 |
| 6…Nf6 | 3 | 18 | +2.49 | +2.69 |
| 6…Nf6 | 3 | 22 | +2.69 (d21) | +2.84 (d19) |
| 7…Be7 | 1 | 10 | +3.63 | +4.27 |
| 7…Be7 | 1 | 14 | +3.86 | +4.29 |
| 7…Be7 | 1 | 18 | +3.92 | +4.30 |
| 7…Be7 | 1 | 22 | +3.96 | +4.22 (d21) |
| 7…Be7 | 3 | 10 | +4.27 | +4.40 |
| 7…Be7 | 3 | 14 | +3.81 | +4.12 |
| 7…Be7 | 3 | 18 | +4.05 | +4.29 |
| 7…Be7 | 3 | 22 | +3.95 (d20) | +4.32 (d20) |
| 22.Qxf6+ | 1 | 10 | +0.05 | +0.00 |
| 22.Qxf6+ | 1 | 14 | +0.00 | +0.00 |
| 22.Qxf6+ | 1 | 18 | +0.00 | +0.00 |
| 22.Qxf6+ | 1 | 22 | +0.00 | +0.00 |
| 22.Qxf6+ | 3 | 10 | Incomplete | Incomplete |
| 22.Qxf6+ | 3 | 14 | Incomplete | Incomplete |
| 22.Qxf6+ | 3 | 18 | Incomplete | Incomplete |
| 22.Qxf6+ | 3 | 22 | Incomplete | Incomplete |
| 24…Kf8 | 1 | 10 | +0.95 | +1.17 |
| 24…Kf8 | 1 | 14 | +1.25 | +1.34 |
| 24…Kf8 | 1 | 18 | +1.32 | +1.47 |
| 24…Kf8 | 1 | 22 | +1.30 | +1.49 |
| 24…Kf8 | 3 | 10 | +1.05 | +1.58 |
| 24…Kf8 | 3 | 14 | +1.46 | +1.48 |
| 24…Kf8 | 3 | 18 | +1.49 | +1.44 |
| 24…Kf8 | 3 | 22 | +1.41 (d21) | +1.40 (d21) |

Depth 18 MultiPV after 7…Be7 gives +4.05 on Lite and +4.29 on Full. That is close to the supplied independent Analyse reading of +3.99 and materially below the Chess.com reading of +8.44. A real engine and configuration difference remains plausible. The same test reproduces a draw after Qxf6+ and a White edge after Kf8. Qxf6+ leaves fewer than three legal replies, so a three-line group is unavailable. The app limits MultiPV to the actual number of legal moves.

## Benchmark moves

Measured review values here are from the played mover's perspective. The accompanying evidence includes the reconstructed before-FEN, raw mover-relative WDL and scores, search depth, best and played PVs in UCI, comparison mode, evaluation loss and explanation for each move. Positive values favour the player who made the move. Mate notation is preserved.

| Move | Standard · Played · Grade · Depth | Full · Played · Grade · Depth | Full best alternative (UCI) | Full explanation |
| --- | --- | --- | --- | --- |
| 1…a5 | -0.77 · Good · d12 quick | -0.87 · Inaccuracy · d16 | e7e5 | e5 is the stronger line. The pawn stakes a claim in the centre and controls d4 and e5. |
| 6…Nf6 | -2.54 · Good · d16 | -2.52 · Good · d11 quick | d8f6 | e5 is the critical reply. The pawn on e5 attacks the knight on f6. |
| 7.e5 | +2.13 · Best · d14 quick | +2.52 · Best · d13 quick | e4e5 | The pawn on e5 attacks the knight on f6. |
| 7…Be7 | -4.02 · Inaccuracy · d17 | -4.30 · Inaccuracy · d16 | f6g8 | exf6 takes the knight on f6. Even after Bxf6, the first 6 plies of this line lose 2 material points. Ng8 keeps more material in its main line. |
| 8.exf6 | +3.92 · Best · d14 quick | +4.34 · Best · d15 quick | e5f6 | The pawn on f6 attacks the bishop on e7. |
| 13…d4 | -0.37 · Best · d14 quick | -0.27 · Best · d12 quick | d5d4 | dxe3 starts a material gain. The first 6 plies gain 3 material points. |
| 14.Ne4 | +0.30 · Brilliant · d18 | +0.30 · Brilliant · d17 | c3e4 | Ne4 leaves the bishop on e3 exposed. After dxe3, Nxf6+ is the follow-up in the engine line. |
| 16.Nxf6+ | +4.31 · Great · d15 quick | +4.71 · Great · d12 quick | e4f6 | Nxf6+ starts a material gain. The first 6 plies gain 3 material points. |
| 19.Bxh7+ | +2.63 · Good · d15 quick | +2.77 · Good · d15 quick | d3e4 | Captures the pawn on h7. |
| 20…Qxe3+ | +0.29 · Great · d17 | +0.37 · Best · d11 quick | e5e3 | Moves the attacked queen from e5 to safety on e3. |
| 22.Qxf6+ | +0.00 · Brilliant · d20 | +0.00 · Brilliant · d17 | f5f6 | Qxf6+ leaves the bishop on h7 exposed. After Kxh7, Qxf7+, Qf6+, Qg6+ keep the checks going and the engine evaluates the line at +0.00. |
| 22…Kxh7 | +0.00 · Forced · rule/— | +0.00 · Forced · rule/— | — | This was the only legal move. Forced moves are excluded from accuracy. |
| 24…Kf8 | -1.18 · Blunder · d19 | -1.44 · Blunder · d18 | e3g3 | Qxe3 and Rxe3 exchange queens evenly. Rxe8+ later takes the rook on e8. Over 6 plies that line loses 5 material points. Qxg3 avoids that sequence. |
| 25.Qxe3 | +1.35 · Great · d18 | +1.15 · Great · d15 | g3e3 | Qxe3 and Rxe3 exchange material evenly in the shown line. The position evaluates at +1.15. |
| 26.h4 | -0.94 · Blunder · d19 | -1.25 · Blunder · d18 | a1e1 | Advances a passed pawn to h4, one step closer to promotion. Re1 is the stronger line. Puts the rook on the open e-file, where it can reach deeper into the position. |
| 28…Rxc2 | +0.38 · Best · d13 quick | +0.39 · Best · d12 quick | c5c2 | Captures the pawn on c2. |
| 29.h7 | -1.00 · Mistake · d18 | -1.09 · Mistake · d15 | h1h5 | Kg7 is the critical reply. The king on g7 attacks the pawn on h7. |
| 32…Rxh7 | +1.81 · Inaccuracy · d18 | +2.89 · Good · d10 quick | a2a1 | Rxh7 and Rxh7+ exchange material evenly in the shown line. The position evaluates at +2.89. |
| 40…Rxg5 | +5.79 · Best · d15 quick | +4.89 · Best · d15 quick | e5g5 | Puts the rook on the open g-file, where it can reach deeper into the position. |
| 41…Kxg5 | +7.02 · Great · d15 quick | +6.85 · Great · d15 quick | g6g5 | Kxg5 starts a material gain. The first 6 plies gain 5 material points. |
| 54…f1=Q | M8 · Best · d15 quick | M6 · Best · d14 quick | f2f1q | This forces mate in 6 after Kg4. |
| 55.Kg4 | M-9 · Best · d15 quick | M-5 · Best · d15 quick | g3g4 | This leaves the opponent a forced mate in 5 with the checks Qg6+. |
| 64…Qb5 | M4 · Excellent · d15 quick | M4 · Excellent · d15 quick | g5g4 | This forces mate in 4 with the checks Qg5+. |
| 74…Qa8# | M1 · Best · rule/— | M1 · Best · rule/— | a7a8 | This delivers checkmate. The king has no legal escape, block or capture. |

## Revisit of the original findings

| # | Issue | Status and evidence |
| --- | --- | --- |
| 1 | Accuracy gap | **Improved, with remaining limitations.** Competitive weighting and a separate competitive view lowered results for both engines. Agreement on this fixture does not validate parity with Chess.com. |
| 2 | Played Elo | **Improved, with remaining limitations.** Opponent-relative experimental ranges use scored, competitive decisions and require the opponent's PGN rating. Neither a point estimate nor an empirically calibrated confidence interval is reported. |
| 3 | Opening evaluations | **Investigated but not changed, with justification.** Fixed local searches support the existing centipawn scale. Chess.com's screenshot settings could not be identified. |
| 4 | Inconsistent Brilliant labels | **Improved, with remaining limitations.** Legal capture branches and net material rule out trades. Depth, engine choice and the explored responses can still change marginal grades. |
| 5 | Queen exchange | **Resolved and verified.** 25.Qxe3 trades queens, and the acceptance ledger rejects it as a sacrifice. |
| 6 | Bishop offer | **Resolved and verified.** 22.Qxf6+ removes a defender and the analysis shows Kxh7 and the forcing checks. |
| 7 | Missing Misses | **Improved, with remaining limitations.** Forced and demonstrated tactical misses pass independent regression tests. This benchmark can still produce zero under the narrower definition. |
| 8 | Severity consistency | **Improved, with remaining limitations.** Outcome change, evidence of material loss and the second line matter. Game-derived grade thresholds are policy, and empirical severity validation is outstanding. |
| 9 | Pawn attack | **Resolved and verified.** The tempo explanation names the pawn on e5 and knight on f6. |
| 10 | Material after Kf8 | **Resolved and verified for the reported line.** The equal queen exchange is separated from any later rook loss. Comparisons use an equal, bounded horizon. |
| 11 | Generic threats | **Resolved and verified for the reported position.** exf6 and the knight-for-pawn consequence outrank development suggestions. Legal mobility is checked for the mover's development ideas. |
| 12 | Build distinction | **Resolved and verified.** UCI confirms different builds and NNUE networks. A failed Full run stops before Standard can be selected. |
| 13 | Quick-pass label | **Improved, with remaining limitations.** The label denotes a genuine unrefined comparison. Check deeper requests a local, longer search and retains the quick label if a reliable comparison is unavailable. |
| 14 | Trivial ending | **Resolved and verified for inflation.** Appending forty quiet decided moves has a bounded effect. Competitive accuracy and the performance sample exclude them. Distance-to-mate results remain visible. |
| 15 | Mobile flow | **Resolved and verified for core navigation.** Key moments advance on a persistent control rail. A 390 × 844 test advanced through consecutive moments at fixed scroll. |
| 16 | Long review | **Improved, with remaining limitations.** A faster first pass is useful sooner. Full completion was slower on this particular game. |
| 17 | Spectrum | **Improved, with remaining limitations.** Loss and resulting eval have separate labels. Recorded rank, approximate ties, mobile ranked list, cancellable refinement and distinct search depth are visible. Legal-move distributions are evidence about the engine's alternatives, not a validated human difficulty measure. |

## Guide and usability

The summary presents the result, both seats, scores and selectable turning points first. Grade and phase tables and engine settings expand on demand. Key moments and every-move modes share one position and can be filtered by perspective, grade or phase. The mobile card moves directly below the board, and bottom navigation stays visible above the safe area. Selecting an alternative uses a temporary line, and the practice board replays an error without modifying the record. Practice compares alternate solutions with a matched Standard-engine search if the move differs from the review's choice. The completion panel links back to the summary or a set of up to five competitive mistakes. Graph selection and the move list stay available.

## Reproduce

- `npm ci`, `npm test`, `npm run build`
- `git worktree add --detach /tmp/bestmove-14 e9c167e` and install dependencies in that worktree.
- `node scripts/ledger-benchmark.mjs /tmp/bestmove-14 /tmp/before.json`
- `node scripts/ledger-benchmark.mjs . /tmp/after.json`
- `node scripts/jade-reference.mjs /tmp/reference.json`
- For another legal fixture, set `BESTMOVE_PGN` to the PGN path. The benchmark keeps the engine command and scheduler instrumentation identical during comparison.

## Remaining work

Validate the performance estimate and thresholds against a rated, representative corpus across time controls. Number the calibration independently from the site release when its methodology changes. Add device-level cold-start, memory and rendering traces before setting mobile performance targets. Add deeper verified patterns for overload, deflection, intermediate moves and opposition. Maintain conservative fallback explanations when such a concept has insufficient evidence. Expand rating-stratified accuracy and tactical coverage with licensed games. Persistent storage across reloads, a separately validated human difficulty measure and native-engine comparisons remain available for future evaluation.
