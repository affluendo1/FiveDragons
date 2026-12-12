# Chess intelligence benchmarks

The review benchmark uses the first 24 plies of `tests/fixtures/analysis-benchmark.pgn`, Stockfish 18 Lite and Fast review. Cold wall time is a sample of a timed engine search, so variation in calibration or host scheduling can change individual grades. The Brilliant regression also tests frozen root scores independently of timing.

| Metric | Baseline `ebc8513` | Development branch |
| --- | ---: | ---: |
| Cold review | 3.23 s | 3.28 s |
| Searches | 31 | 31 |
| In-memory replay of completed review | 0.39 ms | 0.39 ms |
| Main JS, gzip | 156.09 kB | About 167 kB |
| Main CSS, gzip | 21.40 kB | 21.80 kB |
| Opening catalogue | Starter grade book | 937,867 bytes raw, 137,274 gzip |
| Mean opening identification, 1,000 fresh legal histories | — | 0.010 ms, excluding catalogue parsing |
| Nd3+ multi-motif replay CPU time | — | 4.00 ms median, 4.98 ms p95 over 100 isolated Node samples |

The deep 24-ply Nd3+ fixture used 33 searches and took about 19.3 seconds locally. It returned Good for Nd3+, comparing +3.41 for the played move with +4.17 for Nxg4 at depth 19. The reported assessment is engine- and budget-dependent. The tactical explanation uses the legally replayed check, discovery, acceptance and recovery separately.

Full browser development checks ran in Chromium at 1,366, 390 and 320 CSS pixels. They exercised opening search, opening names on loaded branches, return to the original game, tactical autoplay, stepping, explicit study, review summary, and all four review coach voices. No horizontal page overflow or uncaught browser errors occurred in those runs.

| Browser viewport | Baseline first board | Development first board | Baseline initial JS heap | Development initial JS heap |
| --- | ---: | ---: | ---: | ---: |
| 1,366 × 900 | 208 ms | 178 ms | 5.67 MB | 8.29 MB |
| 390 × 844 | 150 ms | 139 ms | 4.71 MB | 8.29 MB |
| 320 × 640 | 145 ms | 157 ms | 4.71 MB | 8.33 MB |

These are single Chromium samples served locally. The viewport sizes exercise responsive layout. Engine worker memory, browser process memory and network latency on physical phones were outside this measurement. Vite continues to warn about the main chunk exceeding its 500 kB uncompressed threshold.

## Tactical accuracy probe

| Motif | Positive fixtures | Negative fixtures | False positives | False negatives |
| --- | ---: | ---: | ---: | ---: |
| Fork geometry | 2 | 2 | 0 | 0 |
| Back-rank mate | 2 | 4 | 0 | 0 |
| Smothered mate | 1 | 5 | 0 | 0 |

The positive and negative counts are too small to generalise precision or recall. The held-out JSON additionally checks simple check, en passant and several recorded negatives. The Nd3+ fixture checks that a geometric fork with an available escape is conditional. The four public puzzle samples detected both tagged forks, the tagged discovered attack and the actual mate. The attraction and sacrifice tags on the complicated fork sample were not recovered as separate motifs. Treat incomplete puzzle tagging as a wider sampling input, with labels checked manually before per-motif estimates.

## Dialogue activation audit

The canonical v4.2 bank has 3,457 authored variants in 400 pools. Audit rules name 1,782 approved variants. The generated runtime contains 1,661, leaving 121 approved variants filtered at compilation by guard support or numerical-field policy. Variants can still be ineligible because of actor, personality, verified proof, available tokens, scenario routing or review relevance.

A benchmark of eight legal games used all three perspectives and four personalities through the normal review plan. One game had timed engine evaluations for its first 24 plies. The other games tested actual board and result context. The run offered 463 v4.2 variants to selection and observed 331 different compiled variants in rendered messages. This is a corpus result, not a bound on reachability. The sample produced 20 summary preset-and-voice pairs out of 648 possible. A mechanical redundancy scan flagged zero rendered messages in the revised run. It cannot detect every near-duplicate or unhelpful sentence.

Keep author approval, successful compilation, actual evidence routing and observed usage distinct. `npm run intelligence:bench` emits the unvisited compiled pool names, observed counts across personalities and any redundancy examples. Feed it a longer measured review file and more independent fixtures before using these figures as v5 activation targets.

## Reproduce

```sh
npm run coach:build
npm test
npm run build
BESTMOVE_PLIES=24 node scripts/ledger-benchmark.mjs . /tmp/bestmove-review.json standard fast
npm run intelligence:bench -- /tmp/bestmove-review.json
```

For the interface benchmark, serve `dist` locally and run `python scripts/intelligence-interface.py --url http://127.0.0.1:8852/` with Python Playwright and Chromium installed. An explicit browser executable can be passed with `--chromium`.

## Phase 2 results

| Metric | Phase 1 | Phase 2 |
| --- | ---: | ---: |
| Fast review, same 24-ply fixture | 3.28 s | 3.40 s |
| Engine searches | 31 | 31 |
| Cached in-memory review | 0.39 ms | 0.32 ms |
| Opening lookup mean, 1,000 rooted histories | 0.010 ms | 0.015 ms |
| Nd3+ tactical replay p95, 100 samples | 4.98 ms | 4.91 ms |
| Main JavaScript gzip | About 167 kB | About 181 kB |

The toolkit benchmark found 312 distinct v4.2 compiled variants in the eight-game corpus for this run. That finite corpus and its timed engine sample differ from the earlier run's exact grade distribution. It establishes observed rather than theoretical reachability.

| Chromium workflow, one run per viewport | 1,366px | 390px | 320px |
| --- | ---: | ---: | ---: |
| Enter empty library | 84 ms | 88 ms | 77 ms |
| Display seven recent cards from 65 index records | 88 ms | 103 ms | 87 ms |
| Display the first 18 cards in the full library | 75 ms | 95 ms | 99 ms |
| Open completed six-ply saved review | 92 ms | 108 ms | 85 ms |
| First uncached alternative from board click through verdict | 1,039 ms | 993 ms | 946 ms |
| Reopen a completed experimental ply | 54 ms | 53 ms | 38 ms |

The 65-record trial uses one genuinely saved review and 64 extra metadata records. It measures index access, pagination and miniature board DOM rendering rather than a large collection of loaded payloads. The six-ply card index serialized to 548 bytes and the report and original PGN to about 5.7–5.9 kB. Raw engine cache storage, IndexedDB overhead, and later growth are separate. Browser data were generated from local Chromium, including mobile viewport and touch emulation, rather than physical phones.

Run `python scripts/review-library-interface.py --chromium <path> --url http://127.0.0.1:8852/` against the built site to repeat the browser workflow. It checks persistent restoration after reload, preview from a multi-game PGN file, the two provider forms with mocked responses, branch analysis for both players, cancelling with Resume, preserved original PGN, card pagination, search and confirmed deletion.

## Phase 3 controlled comparison

Phase 2 commit `0c5b4b7` and the Phase 3 working tree ran on the same host. Fast Stockfish 18 Lite searches alternate versions across three cold runs of the same 24 plies. CPU-only tactic and opening numbers below are single runs of the multi-sample benchmark on the same frozen research lines. Heap is Node process heap at the end of the benchmark. It does not measure the engine worker or peak browser memory.

| Measurement | Phase 2 | Phase 3 |
| --- | ---: | ---: |
| Cold 24-ply game review, median of 3 | 3.03 s | 2.99 s |
| Cold review range | 3.01–3.27 s | 2.97–3.15 s |
| Search count in each run | 31 | 31 |
| Cached complete review, median of 3 | 0.31 ms | 0.28 ms |
| Nd3+ replay median, 100 runs | 4.42 ms | 6.60 ms |
| Nd3+ replay p95, 100 runs | 8.42 ms | 7.81 ms |
| Held-out tactical lines, p95 over 300 | 3.41 ms | 3.79 ms |
| Mean opening lookup, 1,000 replays | 0.016 ms | 0.013 ms |
| End-of-run Node heap | 45.6 MB | 49.7 MB |
| Main JavaScript, gzip | About 181 kB | 188.93 kB |
| Opening rows imported and rejected | 3,865 / 0 | 3,865 / 0 |

Cold-review differences are small relative to the timed engine variation. The representative linked combination takes more median CPU time. Tactics now caches the current bundle of position, candidate lines and replies, so a repeated render with the same inputs need not replay the combination. The build still reports Vite’s large chunk warning.

| Local Chromium workflow, one run per viewport | 1,366px | 390px | 320px |
| --- | ---: | ---: | ---: |
| Uncached experimental move to verdict | 896 ms | 897 ms | 895 ms |
| Reopen a previously analysed move | 38 ms | 35 ms | 50 ms |
| Restore completed six-ply review | 107 ms | 136 ms | 148 ms |
| Display seven cards from 65 history records | 89 ms | 91 ms | 91 ms |

The three browser scripts exercise opening search, tactical replay and main-board isolation, original saved review and both experimental sides, cancellation, exact Resume, and linked Nd3+ and Bxg1 coach cards for all four personalities. Mobile uses Chromium viewport and touch emulation. These runs do not represent physical-phone latency or storage performance.

### Labelled positions

The frozen, separately sampled [Lichess cohort](../tests/fixtures/intelligence/phase3-lichess-holdout.json) has 300 legal puzzle positions and 164 lines ending in actual mate. The CC0 source prefix is pinned by SHA-256, and the selection hashes theme and puzzle IDs before reading detector outputs. Tests replay from the solver's turn. Theme matching measures agreement with publisher tags. An untagged tactic is not a labelled negative, and overlapping or differently defined tags are common. This is why the following counts are reported without a corpus-level precision or recall claim. [Lichess puzzle export and licence](https://database.lichess.org/#puzzles)

| External tag | Tagged samples | Phase 2 matches | Phase 3 matches |
| --- | ---: | ---: | ---: |
| Fork | 12 | 12 | 12 |
| Capturing defender | 12 | 12 | 12 |
| Deflection | 12 | 11 | 11 |
| Sacrifice | 12 | 11 | 11 |
| Swallow’s tail mate | 12 | 0 | 12 |
| Morphy’s mate | 12 | 0 | 3 |
| Hook mate | 12 | 0 | 2 |
| Attraction | 12 | 0 | 1 |
| Interference | 12 | 1 | 1 |
| Intermezzo | 12 | 1 | 1 |
| X-ray attack | 12 | 0 | 0 |
| Epaulette, double-bishop and kill-box mates, combined | 36 | 0 | 0 |

Manual checks of representative finishes distinguish a truly interlocked Hook pattern from looser rook–knight cages. The two-bishop rules require a bare king and therefore deliberately miss the middlegame tag group. The fixture suite covers 12 new terminal patterns with 24 positive executions and 24 rejected unfinished controls after colour reflection. These constructed cases establish regression behaviour. The external sample shows where that behaviour still has limited breadth. Additional legal fixtures cover Nd3+, defender removal, blocked checks, pin breaks, decoys, interference, overload, a desperado, a refuted fork, non-mating summary text and exact variation comparisons.

Reproduce the browser coaching check against the built site with `python scripts/tactical-coaching-interface.py --chromium <path> --url http://127.0.0.1:8852/`. `npm run intelligence:bench` reports all sampled themes, the opening numbers, the eight-game catalogue audit and rendered examples.
