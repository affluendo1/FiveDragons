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
