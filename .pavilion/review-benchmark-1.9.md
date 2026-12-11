# BestMove 1.9 benchmark

Stockfish 18 Lite, Deep mode, 148 plies. The previous build is `a4ac44e` and the revised build is 1.9.0. Both readings are uncached local runs through the production engine pipeline. Parallel verification changes the order in which Stockfish sees positions. Cold timed searches also vary under host load.

## Accuracy and performance

| Measure | White before | White after | White reference | Black before | Black after | Black reference |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Standard accuracy | 72.8% | 74.5% | 70.3% | 75.5% | 80.3% | 79.4% |
| Competitive accuracy | 70.0% | 72.2% | — | 73.0% | 77.6% | — |
| Approximate Elo | ≈350 | ≈700 | 550 | ≈700 | ≈1150 | 1250 |

Across these two players, standard accuracy’s mean absolute distance from the supplied reference moved from 3.20 to 2.55 pp. The revised score is further from the reference for White and closer for Black. Game-rating distance moved from 375 to 125 Elo on average. These are one-game comparisons. They do not establish model accuracy or population-level rating calibration.

| Classification | White before | White after | Black before | Black after |
| --- | ---: | ---: | ---: | ---: |
| Brilliant | 2 | 2 | 0 | 0 |
| Great | 4 | 4 | 6 | 4 |
| Book | 0 | 1 | 0 | 0 |
| Best | 32 | 30 | 31 | 36 |
| Excellent | 14 | 13 | 22 | 19 |
| Good | 5 | 7 | 5 | 6 |
| Forced | 6 | 6 | 1 | 1 |
| Inaccuracy | 3 | 5 | 2 | 4 |
| Mistake | 0 | 3 | 2 | 2 |
| Miss | 0 | 1 | 0 | 0 |
| Blunder | 6 | 2 | 3 | 2 |
| Catastrophe | 0 | 0 | 0 | 0 |
| Unrated | 2 | 0 | 2 | 0 |
| All plies | 74 | 74 | 74 | 74 |

## Selected moves

Evaluations use White’s perspective.

| Move | Previous grade | Revised grade | Supplied reference grade | Previous eval | Revised eval | Supplied reference eval |
| --- | --- | --- | --- | ---: | ---: | ---: |
| 1.e4 | Best | Book | — | +0.34 | +0.41 | — |
| 14.Ne4 | Brilliant | Brilliant | Great | +0.19 | +0.26 | +0.17 |
| 15.fxe3 | Blunder | Mistake | Mistake | -1.39 | -1.25 | — |
| 15…Bf5 | Blunder | Blunder | Blunder | +4.75 | +4.69 | +9.39 |
| 16.Nxf6+ | Great | Great | Great | +4.66 | +4.58 | — |
| 17.Bxf5 | Great | Great | Unmarked | +4.64 | +4.73 | — |
| 19.Bxh7+ | Good | Good | Unmarked | +2.84 | +3.40 | — |
| 20.Qf5 | Blunder | Blunder | Blunder | -0.14 | +0.00 | — |
| 20…Qxe3+ | Great | Great | Great | -0.22 | -0.23 | — |
| 22.Qxf6+ | Brilliant | Brilliant | Brilliant | +0.00 | +0.00 | +0.00 |
| 23.Qh4+ | Blunder | Miss | Miss | -1.94 | -1.48 | -2.28 |
| 24…Kf8 | Blunder | Blunder | Mistake | +1.36 | +1.20 | — |
| 34.Rh3+ | Good | Inaccuracy | — | -4.60 | -5.05 | — |
| 54…f1=Q | Best | Best | — | −M8 | −M9 | — |
| 74…Qa8# | Best | Best | — | −M1 | −M1 | — |

On 9 individually labelled moves, agreement moved from 5 to 7. Unmarked entries are excluded. On 4 available evaluations, the mean absolute difference was 1.25 pawns before and 1.40 after. Most of that comes from 15…Bf5 in a decisive position.

- **15.fxe3** now lands in the substantial-loss band. **23.Qh4+** has a stronger checking continuation beginning with Qxf7+, and dropping that defensive resource receives Miss in Deep mode. A short line establishes a credible checking resource. It does not prove perpetual check.
- **14.Ne4** still passes BestMove’s accepted-sacrifice test. **22.Qxf6+** remains Brilliant and evaluates level. **24…Kf8** remains a Blunder here because the revised search finds a large outcome swing after the missed queen capture.
- **54…f1=Q through 74…Qa8#** remains decisively won. Following promotion, equivalent mating outcomes have zero competitive loss. Changes in mate distance contribute only to the separate technical measure. The whole game remains visible in the per-ply table below.

### Classification against the provided labels

| Reference | Previous → count | Revised → count |
| --- | --- | --- |
| Blunder | Blunder 2 | Blunder 2 |
| Brilliant | Brilliant 1 | Brilliant 1 |
| Great | Brilliant 1, Great 2 | Brilliant 1, Great 2 |
| Miss | Blunder 1 | Miss 1 |
| Mistake | Blunder 2 | Blunder 1, Mistake 1 |

## Performance timing

Fast runs use the first 15, 30 and 50 moves of the supplied score, the complete game, and an independent legal synthetic 104-move stress fixture. The single-worker setting is measured on the same machine with the capability flags lowered. Times are individual readings, not medians.

| Game and mode | Before | After | UCI searches before → after | Mean search ms before → after | Repeat searches |
| --- | ---: | ---: | ---: | ---: | ---: |
| 15 moves, Fast | 3.84 s | 3.87 s | 41 → 41 | 79.5 → 85.7 | 0 → 0 |
| 30 moves, Fast | 5.91 s | 4.97 s | 76 → 76 | 73.1 → 73.5 | 0 → 0 |
| 50 moves, Fast | 8.87 s | 6.83 s | 125 → 126 | 66.9 → 63.4 | 0 → 0 |
| 74 moves, Fast | 9.31 s | 7.61 s | 169 → 176 | 52.0 → 55.1 | 0 → 0 |
| 104 moves, Fast | 9.49 s | 7.74 s | 257 → 257 | 34.9 → 35.8 | 0 → 0 |
| 74 moves, Fast, one worker | 9.03 s | 9.87 s | 170 → 178 | 50.2 → 51.8 | 0 → 0 |
| 74 moves, Deep | 65.85 s | 47.54 s | 172 → 181 | 379.3 → 399.2 | 0 → 0 |

Deep analysis was 28% faster in this paired run. The initial pass reached refinement after 22.54 s before and 20.66 s after. Stockfish initialisations were 253 ms before and 425, 335 ms after, including the second worker. Warm Deep reuse took 0.54 ms with no engine commands in the same process. Mobile Chromium also reopened a compatible reference review after reloading with no worker requests.

The 15-move and single-worker readings did not speed up in this run. Sparse-position savings and parallel refinement primarily help the longer jobs. These timings do not include first-time asset download. Physical-device CPU profiling and peak memory figures are unavailable here.

### Independent chess fixtures

| Fixture | Revised verified behaviour |
| --- | --- |
| Fool’s mate | The near-equal blunder received Catastrophe and the actual mating move Great. |
| Missed short mate | The unconverted opportunity did not produce a Catastrophe. |
| Queen and king | The forced defence and immediate actual mate were handled without searching. |
| Claimed repetition | The PGN draw result is kept and the position allows a rule-based claim. |
| Opera Game | 33 plies, with a Brilliant and verified checkmate. Historical player ratings are unavailable. |
| Synthetic stress game | 208 legal plies with no human Elo metadata. Tests throughput, not realistic human play. |

## Complete per-ply comparison

| Move | Grade before | Grade after | White eval before | White eval after | Minimum compared depth before → after |
| --- | --- | --- | ---: | ---: | ---: |
| 1.e4 | Best | Book | +0.34 | +0.41 | 14 → 16 |
| 1…a5 | Good | Good | +0.76 | +0.78 | 20 → 20 |
| 2.Nf3 | Best | Best | +0.70 | +0.75 | 17 → 17 |
| 2…e5 | Mistake | Inaccuracy | +1.25 | +1.21 | 21 → 21 |
| 3.Nc3 | Inaccuracy | Inaccuracy | +0.86 | +0.75 | 19 → 21 |
| 3…Nc6 | Good | Good | +0.82 | +1.04 | 15 → 14 |
| 4.d4 | Best | Best | +0.89 | +1.04 | 14 → 13 |
| 4…exd4 | Best | Best | +0.89 | +1.00 | 16 → 16 |
| 5.Nxd4 | Best | Best | +0.97 | +0.94 | 18 → 17 |
| 5…Nxd4 | Inaccuracy | Inaccuracy | +1.52 | +1.53 | 19 → 19 |
| 6.Qxd4 | Great | Great | +1.55 | +1.59 | 20 → 20 |
| 6…Nf6 | Good | Good | +2.58 | +2.19 | 19 → 14 |
| 7.e5 | Best | Best | +2.41 | +2.19 | 15 → 14 |
| 7…Be7 | Inaccuracy | Inaccuracy | +3.99 | +3.97 | 20 → 19 |
| 8.exf6 | Best | Best | +3.98 | +3.92 | 17 → 15 |
| 8…Bxf6 | Best | Best | +4.02 | +4.18 | 15 → 17 |
| 9.Qd5 | Good | Good | +2.72 | +2.92 | 16 → 19 |
| 9…c6 | Excellent | Excellent | +3.22 | +3.17 | 15 → 16 |
| 10.Qb3 | Good | Good | +1.98 | +2.17 | 15 → 13 |
| 10…O-O | Excellent | Best | +2.27 | +2.17 | 14 → 12 |
| 11.Bc4 | Blunder | Mistake | +0.89 | +0.35 | 18 → 19 |
| 11…Qe8+ | Blunder | Mistake | +2.53 | +2.24 | 19 → 19 |
| 12.Be3 | Blunder | Mistake | +0.36 | +0.33 | 20 → 21 |
| 12…d5 | Best | Best | +0.17 | +0.30 | 13 → 19 |
| 13.Bd3 | Best | Best | +0.30 | +0.34 | 14 → 13 |
| 13…d4 | Best | Best | +0.34 | +0.24 | 14 → 14 |
| 14.Ne4 | Brilliant | Brilliant | +0.19 | +0.26 | 20 → 19 |
| 14…dxe3 | Best | Best | +0.38 | +0.28 | 15 → 16 |
| 15.fxe3 | Blunder | Mistake | -1.39 | -1.25 | 21 → 20 |
| 15…Bf5 | Blunder | Blunder | +4.75 | +4.69 | 19 → 18 |
| 16.Nxf6+ | Great | Great | +4.66 | +4.58 | 17 → 18 |
| 16…gxf6 | Best | Best | +4.67 | +4.49 | 14 → 15 |
| 17.Bxf5 | Great | Great | +4.64 | +4.73 | 17 → 19 |
| 17…Qe5 | Best | Best | +4.71 | +4.73 | 16 → 15 |
| 18.Qd3 | Excellent | Excellent | +4.57 | +4.56 | 17 → 16 |
| 18…Rad8 | Best | Best | +4.68 | +4.58 | 16 → 16 |
| 19.Bxh7+ | Good | Good | +2.84 | +3.40 | 15 → 18 |
| 19…Kh8 | Best | Excellent | +2.95 | +3.15 | 15 → 14 |
| 20.Qf5 | Blunder | Blunder | -0.14 | +0.00 | 20 → 21 |
| 20…Qxe3+ | Great | Great | -0.22 | -0.23 | 19 → 19 |
| 21.Kf1 | Forced | Forced | -0.11 | -0.26 | — → — |
| 21…Rfe8 | Best | Excellent | +0.00 | +0.00 | 16 → 14 |
| 22.Qxf6+ | Brilliant | Brilliant | +0.00 | +0.00 | 22 → 22 |
| 22…Kxh7 | Forced | Forced | +0.00 | +0.00 | — → — |
| 23.Qh4+ | Blunder | Miss | -1.94 | -1.48 | 22 → 22 |
| 23…Kg8 | Excellent | Excellent | -1.51 | -1.53 | 21 → 19 |
| 24.Qg3+ | Best | Best | -1.37 | -1.19 | 14 → 13 |
| 24…Kf8 | Blunder | Blunder | +1.36 | +1.20 | 21 → 20 |
| 25.Qxe3 | Great | Great | +1.40 | +1.31 | 22 → 22 |
| 25…Rxe3 | Best | Best | +1.53 | +1.21 | 17 → 18 |
| 26.h4 | Blunder | Blunder | -0.87 | -0.92 | 20 → 21 |
| 26…Re5 | Mistake | Mistake | -0.13 | -0.06 | 21 → 20 |
| 27.h5 | Excellent | Excellent | -0.32 | -0.27 | 16 → 16 |
| 27…Rc5 | Excellent | Excellent | +0.05 | +0.00 | 15 → 15 |
| 28.h6 | Excellent | Good | -0.28 | -0.32 | 16 → 17 |
| 28…Rxc2 | Best | Best | -0.28 | -0.32 | 15 → 16 |
| 29.h7 | Inaccuracy | Inaccuracy | -0.91 | -0.84 | 21 → 21 |
| 29…Kg7 | Great | Great | -0.90 | -0.82 | 20 → 20 |
| 30.b3 | Inaccuracy | Inaccuracy | -1.09 | -1.31 | 21 → 20 |
| 30…Rh8 | Best | Best | -1.24 | -1.56 | 20 → 15 |
| 31.Re1 | Excellent | Excellent | -1.90 | -1.95 | 16 → 16 |
| 31…Rxa2 | Best | Best | -1.90 | -1.95 | 16 → 15 |
| 32.Re3 | Good | Inaccuracy | -3.88 | -4.14 | 15 → 20 |
| 32…Rxh7 | Good | Inaccuracy | -2.52 | -2.49 | 20 → 20 |
| 33.Rxh7+ | Best | Best | -2.56 | -2.14 | 16 → 14 |
| 33…Kxh7 | Great | Great | -2.64 | -2.67 | 21 → 22 |
| 34.Rh3+ | Good | Inaccuracy | -4.60 | -5.05 | 15 → 20 |
| 34…Kg7 | Best | Best | -4.60 | -4.41 | 16 → 16 |
| 35.g4 | Excellent | Excellent | -5.26 | -5.27 | 17 → 15 |
| 35…a4 | Excellent | Excellent | -4.88 | -4.75 | 16 → 15 |
| 36.bxa4 | Best | Best | -4.80 | -4.75 | 14 → 16 |
| 36…Rxa4 | Best | Best | -5.05 | -4.86 | 18 → 17 |
| 37.Rg3 | Excellent | Best | -5.49 | -5.61 | 13 → 16 |
| 37…Kg6 | Excellent | Excellent | -4.65 | -4.81 | 15 → 15 |
| 38.g5 | Excellent | Excellent | -5.83 | -5.80 | 15 → 15 |
| 38…Ra5 | Best | Best | -5.83 | -5.80 | 16 → 16 |
| 39.Ke2 | Best | Best | -5.93 | -5.91 | 16 → 17 |
| 39…Re5+ | Excellent | Best | -5.70 | -5.86 | 17 → 18 |
| 40.Kd3 | Excellent | Best | -5.96 | -5.90 | 17 → 17 |
| 40…Rxg5 | Best | Best | -5.96 | -5.98 | 17 → 17 |
| 41.Rxg5+ | Excellent | Good | -8.32 | -8.44 | 18 → 18 |
| 41…Kxg5 | Great | Great | -8.32 | -8.44 | 17 → 18 |
| 42.Kc4 | Best | Excellent | -8.41 | -10.02 | 18 → 15 |
| 42…Kf6 | Best | Best | -8.47 | -8.04 | 18 → 22 |
| 43.Kc5 | Best | Best | -8.47 | -9.75 | 17 → 12 |
| 43…Ke6 | Best | Best | -14.13 | -78.20 | 15 → 17 |
| 44.Kb6 | Excellent | Best | -63.34 | -66.89 | 15 → 15 |
| 44…f6 | Excellent | Best | -8.49 | -16.08 | 16 → 22 |
| 45.Kxb7 | Excellent | Excellent | -81.15 | -18.33 | 15 → 18 |
| 45…f5 | Excellent | Excellent | -12.27 | -9.15 | 18 → 18 |
| 46.Kxc6 | Best | Best | -12.27 | -9.15 | 18 → 18 |
| 46…Ke5 | Excellent | Best | -74.67 | -56.82 | 18 → 18 |
| 47.Kc5 | Best | Best | -13.36 | -46.99 | 18 → 18 |
| 47…f4 | Excellent | Best | -10.83 | -47.21 | 16 → 18 |
| 48.Kc4 | Best | Best | -12.48 | -47.21 | 13 → 18 |
| 48…Ke4 | Best | Best | -12.33 | -48.13 | 18 → 18 |
| 49.Kc3 | Excellent | Excellent | −M15 | -51.41 | 16 → 15 |
| 49…f3 | Excellent | Excellent | -10.39 | -16.75 | 16 → 17 |
| 50.Kd2 | Best | Best | -8.81 | -11.31 | 16 → 16 |
| 50…Kf4 | Best | Best | -11.99 | -54.01 | 18 → 18 |
| 51.Ke1 | Best | Best | -11.04 | -54.01 | 16 → 18 |
| 51…Ke3 | Best | Best | −M12 | -81.15 | 18 → 18 |
| 52.Kf1 | Best | Excellent | −M11 | −M12 | 18 → 18 |
| 52…f2 | Great | Best | −M11 | −M12 | 18 → 18 |
| 53.Kg2 | Forced | Forced | −M10 | −M11 | — → — |
| 53…Ke2 | Great | Best | −M10 | −M11 | 18 → 18 |
| 54.Kg3 | Best | Excellent | −M8 | −M9 | 18 → 18 |
| 54…f1=Q | Best | Best | −M8 | −M9 | 18 → 18 |
| 55.Kg4 | Best | Best | −M7 | −M8 | 18 → 18 |
| 55…Kf2 | Excellent | Good | -11.94 | −M11 | 14 → 15 |
| 56.Kh5 | Unrated | Good | −M5 | −M5 | 13 → 22 |
| 56…Qg1 | Best | Best | −M5 | −M5 | 18 → 18 |
| 57.Kh6 | Best | Best | −M4 | −M4 | 18 → 18 |
| 57…Kg3 | Unrated | Good | -9.86 | −M9 | 13 → 17 |
| 58.Kh7 | Unrated | Good | −M4 | −M4 | 12 → 16 |
| 58…Kg4 | Excellent | Excellent | −M6 | −M6 | 18 → 18 |
| 59.Kg7 | Excellent | Best | −M4 | −M5 | 18 → 18 |
| 59…Qf1 | Excellent | Excellent | −M6 | −M6 | 18 → 18 |
| 60.Kg6 | Best | Best | −M5 | −M5 | 18 → 18 |
| 60…Qf5+ | Best | Best | −M5 | −M5 | 18 → 18 |
| 61.Kg7 | Best | Best | −M4 | −M4 | 18 → 18 |
| 61…Qg5+ | Excellent | Excellent | −M6 | −M6 | 18 → 18 |
| 62.Kf7 | Best | Best | −M5 | −M5 | 18 → 18 |
| 62…Kf5 | Best | Best | −M4 | −M5 | 18 → 18 |
| 63.Ke8 | Best | Best | −M3 | −M4 | 18 → 18 |
| 63…Ke6 | Best | Best | −M3 | −M4 | 18 → 18 |
| 64.Kf8 | Forced | Forced | −M2 | −M2 | — → — |
| 64…Qb5 | Good | Good | −M5 | −M5 | 18 → 18 |
| 65.Kg7 | Best | Best | −M4 | −M4 | 18 → 18 |
| 65…Kf5 | Excellent | Excellent | −M4 | −M4 | 18 → 18 |
| 66.Kf7 | Best | Best | −M3 | −M3 | 18 → 18 |
| 66…Qc6 | Excellent | Excellent | −M4 | −M4 | 18 → 18 |
| 67.Ke7 | Best | Best | −M3 | −M3 | 18 → 18 |
| 67…Qe6+ | Excellent | Excellent | −M5 | −M5 | 18 → 18 |
| 68.Kf8 | Best | Excellent | −M4 | −M3 | 18 → 18 |
| 68…Qa6 | Excellent | Excellent | −M5 | −M5 | 18 → 18 |
| 69.Kg7 | Excellent | Excellent | −M3 | −M3 | 18 → 18 |
| 69…Qf6+ | Excellent | Excellent | −M4 | −M5 | 18 → 18 |
| 70.Kg8 | Best | Excellent | −M3 | −M3 | 18 → 18 |
| 70…Qe7 | Best | Best | −M3 | −M3 | 18 → 18 |
| 71.Kh8 | Forced | Forced | −M2 | −M2 | — → — |
| 71…Qa7 | Excellent | Excellent | −M3 | −M3 | 18 → 18 |
| 72.Kg8 | Forced | Forced | −M2 | −M2 | — → — |
| 72…Kf6 | Best | Best | −M2 | −M2 | 18 → 18 |
| 73.Kh8 | Best | Best | −M1 | −M1 | 18 → 18 |
| 73…Kg6 | Unrated | Excellent | −M2 | −M2 | 2 → 22 |
| 74.Kg8 | Forced | Forced | −M1 | −M1 | — → — |
| 74…Qa8# | Best | Best | −M1 | −M1 | 0 → 0 |
