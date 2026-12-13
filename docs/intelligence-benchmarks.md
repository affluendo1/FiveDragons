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

## Phase 4 · Coaching convergence

The [measurement record](coach-phase4-measurements.json) includes per-run timings, all external tag strata, the complete eligibility and selection breakdown by voice, family and slot, and paired examples. The comparison used Node 24.24.0 and Chrome for Testing headless shell 159.0.8154.59 on the development host. Fast Stockfish 18 Lite ran the same first 24 plies, alternating a clean checkout of `93a6c56` and the Phase 4 implementation three times each. The review benchmark ends before UI rendering. The CPU-only intelligence suite runs separately. Its 100 repeated discovery probes use the same position. The 300 different puzzle lines each run once per suite.

| Measurement | Published Phase 3 | Phase 3 replay | Phase 4 |
| --- | ---: | ---: | ---: |
| Cold median, 3 runs | 2.99 s | 3.086 s | 3.063 s |
| Cold min to max | 2.97–3.15 s | 3.008–3.115 s | 2.983–3.238 s |
| Searches per cold run | 31 | 31 | 31 |
| Cached complete median | 0.28 ms | 0.31 ms | 0.31 ms |
| Nd3+ median | 6.60 ms | 7.43 ms | 6.25 ms |
| Nd3+ p95 | 7.81 ms | 10.78 ms | 6.75 ms |
| 300-line p95 | 3.79 ms | 4.48 ms | 4.25 ms |
| Opening lookup mean over 1,000 | 0.013 ms | 0.017 ms | 0.011 ms |
| Node heap after suite | 49.7 MB | 61.2 MB | 42.3 MB |
| Main JavaScript gzip | 188.93 kB | — | 197.87 kB |
| Unique v4.2 selections | 328 | 325 | 325 |

Each cached run used zero new searches. The Phase 4 tail for puzzle lines exceeds the historical reference by 0.46 ms. A second Phase 3 CPU run measured 6.36 ms for the Nd3+ median, 3.23 ms for the cohort p95 and 41.7 MB heap. Timing and garbage collection varied enough that the small differences cannot establish a speed or memory improvement. The bundle grew by 8.94 kB gzip. Vite still warns about its main chunk. The opening catalogue legally imported 3,865 entries with zero rejections. No candidate bank, test catalogue, manifest or developer receipt list is bundled.

### Dialogue accounting

The eight PGNs, three viewpoints and four voices produced 5,100 non-silent messages including opening events. Six games exercise board-only evidence, one has 24 frozen engine plies and Nd3+ uses the documented synthetic grade and depth-18 comparison. Both current runs use identical scores saved in `tests/fixtures/intelligence/phase4-scores.json`. The historical run used a different timed set of scores. Eligible counts include alternatives actually offered to selection. Selected counts deduplicate IDs on visible messages, notes and attached events. Summary preset and voice pairs are separate. A broad board-only sample cannot test the whole v4.2 inventory.

| Voice | Legacy eligible | Legacy selected | Synthetic eligible | Synthetic selected |
| --- | ---: | ---: | ---: | ---: |
| Enthusiastic | 86 | 75 | 3 | 3 |
| Analytical | 34 | 32 | 6 | 6 |
| Uninterested | 137 | 114 | 3 | 3 |
| Uninterested but Interested | 155 | 104 | 3 | 3 |
| Total distinct | 412 | 325 | 15 | 15 |

Legacy had 3,457 authored, 1,782 list-approved and 1,661 compiled move/event variants across 144 compiled pools. The audit visited 60 pool names, observed 366 distinct IDs including programmed supplements, and saw 20 summary-and-voice pairs of 648 possible. The simple literal/evaluation scan flagged zero rendered messages. It cannot assess broad semantic repetition or narrative quality.

The separate 38-component synthetic bank compiled only in test mode. Of the same 5,100 messages, 108 used test components, 12 used multiple components, and 4,992 stayed on legacy. Five distinct ordered multi-component selections actually occurred across the viewpoints. The selected component types were four opening, four primary, two secondary, four continuation and one reaction. Interactive comparison, consequence and narrative slots have separate directed tests outside this move-message denominator. Rejection observations included 1,245 missing pools, 846 voice or slot mismatches, 57 incompatible routes, 66 missing primaries, 27 repeats, three missing prior moves and three redundant or exclusive claims. They count candidate decisions and can coexist on a message. No author-provided v5 component was approved, selected or observed.

With the 24-ply Nd3+ evidence already loaded and four warmups, 1,000 cached plan reads took a median 0.00031 ms. Rebuilding the normal analytical plan 100 times took 0.881 ms median, 1.336 ms p95. The same 100 rebuilds with the synthetic bank, full projection and diagnostic traces took 1.876 ms median, 2.508 ms p95. This is combined setup and composition cost. The small fixture cannot predict final bank cost. Serialized review entries for that synthetic game totalled 3,427 bytes and were unchanged by rendering. Neither traces nor language choices go into persistent history.

### Browser workflows

One non-debug pass per viewport produced the following wall times. A separate debug pass tested the exported JSON, the selected ray and all four voices. Browser startup, IndexedDB and timed engine work are noisy. These are emulated CSS viewports with touch enabled at the two small widths.

| Chrome measurement | 1366 | 390 | 320 |
| --- | ---: | ---: | ---: |
| Initial board ms | 162 | 137 | 131 |
| Initial JS heap MB | 7.82 | 7.85 | 7.79 |
| Empty review home ms | 110 | 123 | 102 |
| Recent cards from 65 records ms | 117 | 106 | 90 |
| Saved restore ms | 113 | 111 | 103 |
| Experimental move ms | 884 | 910 | 890 |
| Cached variation ms | 36 | 34 | 31 |
| Fixture payload bytes | 5,962 | 5,918 | 5,942 |

The 65-card setup duplicates records to exercise paging. It does not simulate a large library of unique long games. No physical phone, account sync or live provider reliability test was performed. Provider forms use mocks. No browser assertions failed in the final runs.

### Reproduction

Run these commands in the repository. Use a new output filename for each engine run. Repeat cold tests with independent processes. A fresh ledger run may change evaluations. Keep the checked-in scores for identical corpus comparisons.

```sh
npm run coach:build
npm run coach:v5:check
npm run coach:routes
npm test
npm run build
BESTMOVE_PLIES=24 node scripts/ledger-benchmark.mjs . /tmp/review-4.json standard fast
npm run intelligence:bench -- tests/fixtures/intelligence/phase4-scores.json
npm run coach:bench
python -m http.server 8852 --directory dist
```

From a separate terminal with Python Playwright installed, run the three scripts against the server. Pass `--chromium /path/to/chromium` when necessary.

```sh
python scripts/intelligence-interface.py --url http://127.0.0.1:8852/
python scripts/review-library-interface.py --url http://127.0.0.1:8852/
python scripts/review-library-interface.py --inspect --url http://127.0.0.1:8852/
python scripts/tactical-coaching-interface.py --url http://127.0.0.1:8852/
python scripts/tactical-coaching-interface.py --inspect --url http://127.0.0.1:8852/
```

## Phase 5

See the [integration report and reproducible commands](chess-intelligence-phase5.md), [per-run data](phase5/measurements.json), [coverage, examples and timings](phase5/benchmark.json), [fixture traces](phase5/traces.json) and [315-route matrix](phase5/matrix.json). Measurements are local to the 12 December 2026 run. This is an unapproved candidate.

### Selection and quality

Compare default v4.2 and staged v5 against the **same** frozen scores. The original eight PGNs use the existing Phase 4 replay logic. One game carries frozen analysis, Nd3+ carries a controlled comparison and the other six exercise board and event coverage. The [ten added local scenarios](../tests/fixtures/phase5/games) include a queen exchange trap, rapid mates, opening defences, quiet manoeuvring, a pawn race and opposition. These purpose-built legal sequences include eight unfinished games and two mates. Stockfish 18 Lite standard fast reviewed every supplied ply, 184 plies and 208 searches, before [scores were frozen](../tests/fixtures/phase5/live-scores.json). The per-side review accuracy values range from 45.7 to 100.0. These are illustrative positions of varied quality. They do not establish player ratings, generalisation or population accuracy. The previously inspected 300 CC0 puzzle lines are diagnostic only. External tags can omit true motifs.

| Metric | Original eight | Additional ten |
| --- | ---: | ---: |
| Non-silent moves and opening events, four voices × three views | 5,100 | 2,181 |
| Distinct selected v4.2 IDs before staging | 325 | 282 |
| Distinct selected v4.2 IDs alongside staging | 290 | 252 |
| Messages using v5 | 1,182 (23.2%) | 867 (39.8%) |
| Legacy or other fallback | 3,918 | 1,314 |
| Distinct eligible / selected v5 move IDs | 84 / 80 | 80 / 80 |
| Distinct observed ordered selections / multi-component selections | 76 / 4 | 80 / 0 |
| Multi-component messages | 12 | 0 |
| Distinct v5 move routes | 15 | 14 |
| Repeated full text within eight, before / after | 637 / 550 | 0 / 0 |
| Repeated v5 component within two / duplicate atom within one message | 0 / 0 | 0 / 0 |
| V5 messages by voice in manifest order | 297 / 297 / 291 / 297 | 222 / 222 / 201 / 222 |
| V5 messages for each of White, Black and both | 394 | 289 |
| Opening / primary / continuation / consequence components | 144 / 1,038 / 6 / 6 | 567 / 300 / 0 / 0 |
| Separate original summaries using v5 | 8 / 32 | 0 / 40 |

Across both corpora, **104 distinct move IDs on 20 routes** appeared, plus eight summary IDs on two further routes (equaliser and short mate). Of 300 staged IDs, 188 did not appear in those normal games. Forty-one of 63 test routes were unobserved there, including experiment-specific routes. Separately, 686 targeted fixture traces selected 281 IDs without forcing a particular alternative. Isolated tests rendered all 300. No counts include theoretical combinations. Summaries are counted once per game and voice. Presets, rejection counts, slots and selected IDs are in the JSON. A rejected option is not necessarily a rejected message. The candidate declined 180 incomplete move explanations. The added set is opening-heavy and the repeated text count on the original set still warrants work. The dominant multi-component case is the recorded Nd3+ recovery.

### Reading real outputs

* In the recorded Nd3+ fixture Uninterested uses `v5.tactical.discovered-attack.uninterested.002` then `v5.tactical.temporary-sacrifice.uninterested.006`. “The bishop on c5 now attacks the knight on g1. After Nd3+ and Bxd3, Bxg1 recovered the offered material.” The preview instead says “Nd3+ opens the bishop’s line to g1. After Bxd3, Bxg1 can recover the material.”
* The Analytical move at ply 17 of the original benchmark goes from a generic statement about viability to “Qd5 aligns a front piece with a more valuable rear target.” The specific role is useful, though naming the pieces would be clearer. For promotion at ply 108, “f1=Q replaces the pawn with its selected promotion piece” is less direct than the old text naming the queen. Hold this candidate for editorial judgement.
* The first interposition trial lost both squares. The corrected `v5.tactical.interposition.uninterested.p4-004` now says “Qd2. It blocks the bishop’s line from b4 to the king on e1.” Compare the four voices in the examples. The longer Analytical introduction can still sound formal.
* Four dovetail variants describe diagonal obstructions where the two blocked flights are orthogonal to the king. They are flagged and excluded. The writer's 144 technical-vocabulary flags represent 48 unique IDs. Three selected for technical staging still need a readability decision, all Analytical (insufficient material, repeat-original-error and improve-on-blunder). No approval follows from passing these tests.

### Cost and controls

Three fresh processes per series on the first 24 benchmark plies. Engine timings exclude the subsequent planning pass. Staged runs use the same completed engine review for both planners, ordinary first. The second benefits from warm state. Use the separate warm CPU measurements below for selector comparisons.

| Metric | Handoff rerun | Final default | Candidate run |
| --- | ---: | ---: | ---: |
| Median cold engine review, s | 3.112 | 3.322 | 3.092 |
| Median cached review, ms | 0.322 | 0.380 | 0.341 |
| Searches cold / cached | 31 / 0 | 31 / 0 | 31 / 0 |
| JavaScript bytes | 799,797 | 804,570 | 912,920 |
| JavaScript gzip bytes, same Node zlib settings | 196,784 | 198,255 | 212,243 |
| Candidate IDs in bundle | 0 | 0 | 300 |
| Restore saved review, ms across widths | 103–117 | 105–128 | 106–150 |
| Recent cards from 65 saved records, ms | 113–134 | 82–108 | 95–129 |
| Interactive variation, ms | 888–897 | 885–911 | 879–935 |
| Cached variation, ms | 31–48 | 31–39 | 32–44 |

Timed searches vary in nodes and depth. The slower final default median came with a larger median node count. No extra searches were issued by either planner. The Nd3+ tactical probe median / p95 was 6.24 / 6.67 ms at the handoff and 6.84 / 8.41 ms on the final run. The 300-line p95 moved from 4.21 to 3.83 ms. These samples cannot establish a speedup or a stable slowdown. The opening data remains 937,867 bytes (137,274 gzip). The isolated candidate catalogue is 110,492 bytes before bundling. The ordinary build adds 1,471 gzip bytes over the handoff. The preview adds 13,988 more. Neither ships the raw Bible, receipts, fixture source, editorial data or audit. Debug code is available on request and the panel is hidden by default.

Offline compilation of all 4,058 inputs took median 33.20 ms and p95 87.41 ms over ten samples. Resolver indexing took 0.040 / 0.099 ms over 100. Warm traced plan rebuilds on the same frozen game took 0.90 / 1.72 ms for legacy and 1.85 / 2.66 ms for the candidate over 100 trials. The extra proof work has a measurable cost. Repeated legal replay and tactical revalidation were expensive in an early run, so the implementation reuses validated object stamps and evidence signatures. A two-voice branch rebuild took 2.67 / 3.15 ms, a fresh experimental fixture and selection 29.34 / 30.98 ms, and a cached lookup under 0.002 ms at p95. The full offline benchmark process used a sampled 101.9 MB JS heap including fixtures and reports. Initial Chromium JS heap was 8.06–8.21 MB default and 8.43–9.17 MB candidate. Browser timings are one observation per width, including UI and engine scheduling. Touch emulation does not measure physical mobile performance.

## Phase 6

[Machine-readable results](phase6/benchmark.json) and [paired output](phase6/examples.json) use the same eight Phase 4 games and ten additional Phase 5 reviews. These are repeated diagnostics on 615 plies with four voices and three views. Two of the first eight games have stored readings, six exercise board facts only. All ten additional games use the stored Stockfish reviews. No new search was performed for dialogue. The engine and UI runs in the browser tests are separate. Historical [Phase 5 measurements](phase5/benchmark.json) remain frozen.

| Delivery | Calls | With v5 | Multiple | Eligible IDs | Observed IDs | Mean components per call | Same text in last eight |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Earlier 300 on current host | 7,281 | 2,049 | 12 | 104 | 104 | 0.283 | 552 |
| Ordinary | 7,281 | 4,299 | 373 | 366 | 318 | 0.642 | 347 |
| Explain | 7,380 | 4,344 | 1,305 | 346 | 324 | 0.767 | 180 |

Ordinary counts exclude scheduled silence and include separate opening events. Explain asks once on every ply. Each mode had zero duplicate atoms within messages and zero component IDs reused within two preceding messages. This tests the selection rules. Wording can still duplicate meaning. Chronology for Explain includes all earlier plies even when they were never clicked.

| Context | Zero | One | Two | Three | Opening | Primary | Secondary | Continuation | Consequence | Comparison |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Ordinary | 2,982 | 3,926 | 373 | 0 | 711 | 3,588 | 361 | 9 | 3 | 0 |
| Explain | 3,036 | 3,039 | 1,293 | 12 | 732 | 3,603 | 1,305 | 9 | 12 | 0 |

Ordinary fell back for 2,652 unavailable, 132 incomplete, 33 absence and 165 legacy event or ending decisions. Explain supplied local explanations for 2,877 unavailable and 159 incomplete selections. A fallback can contain several useful chess facts. Across both move contexts and 72 separate summaries, 365 distinct IDs appeared on 33 of 78 routes. The summaries contributed eight different IDs. The other 45 routes include experimental comparisons, uncommon endings and precise tactical conditions absent in these games. The [fixture matrix](phase6/matrix.json) records 411 distinct normal targeted choices for the neutral view. Isolating alternatives in tests exercised all 814. None of these frequencies estimates accuracy in other games.

| Voice | Ordinary with v5 | Ordinary multi | Explain with v5 | Explain multi | Mean characters in staged Explain |
| --- | ---: | ---: | ---: | ---: | ---: |
| Enthusiastic | 1,089 | 126 | 1,095 | 330 | 154 |
| Analytical | 1,080 | 123 | 1,044 | 294 | 142 |
| Uninterested | 1,032 | 3 | 1,104 | 342 | 92 |
| Uninterested but Interested | 1,098 | 121 | 1,101 | 339 | 142 |

The three perspectives each contributed 1,433 ordinary and 1,448 detailed selections. See the JSON for every route, rejection, family and ordered selection count. Most of the increase is positional. Explain selected 2,109 position components, 1,677 delivery components and 648 tactical components. Continuations and consequences remain rare. Frozen scores omit some match and restriction metadata. No natural comparison component passed the guard. The positive comparison fixture demonstrates the stricter case.

All 7,380 demonstrations replayed legally, including 7,165 recorded prefixes (many static) and 215 illustrations. The benchmark checked 6,024 first-frame relationships against actual attackers. A captured or displaced piece cannot be an arrow source. The fixture suite separately exercises the alternative board. Browser checks cover frame changes, reduced motion, toggles and restoration.

### Performance on this host

Node 24.24.0, npm 11.21.3. Run both builds, then `npm run coach:phase6:bench`. Values in milliseconds measure CPU work on saved analyses with warm caches. The full script retains examples and both catalogues, so process memory includes the harness.

| Work | Samples | Median | p95 |
| --- | ---: | ---: | ---: |
| Replan 24 plies with 300 | 40 | 1.92 | 2.52 |
| Replan 24 plies with 814 | 40 | 2.02 | 3.15 |
| Sequential Explain | 7,380 | 0.21 | 1.61 |
| Jump to ply 148 with fresh resolver | 8 | 27.04 | 27.49 |
| Compile all guards | 5 | 30.82 | 36.18 |
| Index by route and voice | 50 | 0.13 | 0.16 |

The 148-ply jump includes building prior choices on the first request for a lens. The process ended at 66,036,600 bytes of used JS heap with peak RSS of 299,772 KiB. Summed production JS was 821,093 bytes, 204,127 gzip, up 5,872 gzip from the archived build. Test JS was 1,106,891 bytes, 233,675 gzip, including a compact 302,493-byte candidate artefact. Production included zero known candidate IDs. Vite still warns about its large main chunk. These are local measurements, including Chromium emulation for layout. No physical device timing or population claims.

## Phase 6.1

[Full measurements](phase6.1/benchmark.json) · [Replays](phase6.1/stress.json) · [Rendered comparisons](phase6.1/examples.json) · [Method and staging](chess-intelligence-phase6.1.md)

Run `npm run coach:phase61:bench` with Node 24, Git, tar, installed dependencies and the Phase 6 history. The first process runs the original 069ee02 implementation, the second runs the working implementation. Both read the same eight frozen and ten previously engine-reviewed games, 615 plies, four voices and three views. These are controlled diagnostics. No new engine analysis, rating inference or population accuracy estimate is involved. The original Phase 6 aggregate counts reproduced. The 99 scheduled silent plies are excluded from ordinary messages. Explain includes every ply.

The additional seven deterministic legal workloads total 688 plies. The generator fixes a shared opening where applicable, seed, capture or quiet preference, and synthetic label pattern. Lengths range from 18 to 160 plies, with a 148-ply rook ending. These artificial games stress high-volume pools. The experiment exercise starts from e4 as the recorded decision, with 19 different legal alternatives, four voices and five score settings for stronger, similar, adverse improvement, weaker and a retry set containing a preferred choice. Scores are synthetic matched depth-18 inputs. They say nothing about the merits of those opening moves. Returning to the first branch checks restoration and does not add a decision.

### Whole-history diversity

Counts compare Phase 6 with 6.1. A hit counts once on the later message within the same game, voice, viewer and context, even if several components repeat. Rates use non-silent calls. Exact matches use the complete message. Eight-message results are retained for comparison.

| Set | Calls | Whole-game exact | Current rate | Last eight | Reused ID | Same masked text | Same introduction |
|---|---:|---:|---:|---:|---:|---:|---:|
| Default ordinary | 7,281 | 1,482 → 161 | 2.21% | 639 → 16 | 3,644 → 2,371 | 3,168 → 2,856 | 2,861 → 1,935 |
| Staged ordinary | 7,281 | 837 → 98 | 1.35% | 347 → 12 | 3,392 → 2,301 | 2,877 → 2,247 | 2,101 → 1,230 |
| Staged Explain | 7,380 | 397 → 105 | 1.42% | 180 → 70 | 2,256 → 1,651 | 2,587 → 2,281 | 2,046 → 1,402 |
| Stress ordinary | 8,166 | 1,135 → 171 | 2.09% | 292 → 16 | 4,590 → 2,991 | 4,096 → 3,008 | 2,800 → 1,779 |
| Stress Explain | 8,256 | 897 → 142 | 1.72% | 342 → 41 | 2,777 → 2,187 | 4,036 → 3,705 | 2,558 → 1,907 |
| Experimental | 380 | 108 → 58 | 15.26% | 108 → 50 | 356 → 279 | 339 → 235 | 301 → 217 |

| Voice | Ordinary exact / calls | Explain exact / calls | Experimental exact / calls |
|---|---:|---:|---:|
| Enthusiastic | 24 / 1,845 | 29 / 1,845 | 13 / 95 |
| Analytical | 15 / 1,845 | 29 / 1,845 | 13 / 95 |
| Uninterested | 53 / 1,746 | 24 / 1,845 | 25 / 95 |
| Uninterested but Interested | 6 / 1,845 | 23 / 1,845 | 7 / 95 |

All 98 staged ordinary exact repeats were legacy-led. Of 105 Explain repeats, 104 were in the local path, which can incorporate a legacy assessment. Experiments had 52 legacy and six v5 repeats. These are leading-source categories. A mixed message counts once. ID reuse includes legacy IDs and notes where available. Local board messages have no authored ID. The JSON includes per-voice, source and length groups, fallback scenarios, selected IDs, eligible but unused counts, raw counts and per-call rates. Length groups use fewer than 60, 60–120 and over 120 plies. Source slices classify the later message, with eligibility recorded at the parent level only.

The mask replaces SAN, squares, piece names, colours and numbers. Introductions count the first three words when they include something beyond common chess and function words. A different masked form qualifies as near if its informative word trigrams reach Dice 0.68 with at least three per side. A composition structure is the ordered slot/atom pattern of a multi-part message. Repeated observations use actor, route and identical observation text. Repeated humour uses tagged jokes or a small catchphrase list with matching masked wording. These are lexical proxies, with both false positives and missed paraphrases. The online selector bounds its neighbour search. Offline comparisons span the full game. Exhaustion annotations are new in 6.1. A zero in the prior exhaustion field means uninstrumented. They identify choices reused within compatible pools or across contexts, without proving every possible alternative inferior.

Ordinary/Explain overlap on the same decision (identical text or shared v5 ID) fell from 3,025 to 500. Repeated positional observations fell from 237 to six in ordinary and 165 to 78 in Explain. Ordinary humour repetitions fell from 37 to 32 and from 246 to 12 under stress. Limitations remain. Distinct but similar wording went from 896 to 895 ordinary, 1,523 to 1,595 Explain, 376 to 784 default and 19 to 34 experimental. Some exact repetitions became recognisable variations. Repeated multi-part structures went from 141 to 180 ordinary and 504 to 576 Explain. A recurring short grade, coverage statement or thin comparison pool can still sound familiar. Branches and Uninterested remain the clearest gaps.

### Catalogue reach and trade-offs

| Context | Messages with v5 | Multi-part v5 | Distinct v5 | Eligible but unused in 6.1 |
|---|---:|---:|---:|---:|
| Ordinary | 4,299 → 3,864 | 373 → 618 | 318 → 426 | 89 |
| Explain | 4,344 → 4,104 | 1,305 → 1,224 | 324 → 349 | 36 |
| Experiments | 304 → 262 | 0 → 0 | 16 → 64 | 6 |

The controlled union including summaries rose from 365 to 495 across 37 routes. This includes 127 new IDs. Across all measured workloads, 620 of 1,127 staged IDs appeared on 44 of 83 routes, including 191 new IDs. The other 507 passed targeted tests only in this measurement. Forced fixture choices never enter the natural counts. Optional repeated captions can now give way to concrete local observations. Fewer messages use v5 even though more distinct lines appear. Ordinary ordered sequences rose from 382 to 621, Explain fell from 457 to 436. There were 12 ordinary continuations, 21 Explain continuations, nine Explain consequences and 261 experimental comparisons. No staged comparison appeared in controlled Explain. The matched alternative fixture remains important. No wider scope was inferred from rarity.

The analytical Nd3+ case now reads “The bishop on c5 stayed put, but now attacks the knight on g1. After Nd3+, the reply was Bxd3. Then Bxg1 recovered the offered material.” The components are `v5.tactical.discovered-attack.analytical.005` and `v5.tactical.temporary-sacrifice.analytical.007`. A weaker example is the analytical exd4 Explain message in analysis-benchmark.pgn. It correctly identifies a doubled pawn and the recorded recapture but still uses the abstract phrase “Assess adjacent-file control and mobility”. See the linked examples before approving any text.

### Local cost and regression checks

Node 24.24.0, npm 11.21.3. Times below are median / p95 milliseconds, single host, sequential offline replay. Rebuilds include diagnostic observation. Cached navigation measures a lookup in the ordinary default plan after the first load. A cold last-ply Explain uses a new entry array with existing move objects. Neither is a physical device rendering benchmark.

| Operation | Samples per build | Phase 6 | Phase 6.1 |
|---|---:|---:|---:|
| Rebuild plan | 300 | 2.71 / 24.79 | 3.40 / 37.36 |
| Sequential Explain | 15,636 | 0.19 / 0.81 | 0.21 / 1.01 |
| Cold last-ply Explain | 25 | 50.78 / 160.49 | 58.74 / 164.84 |
| Revisit final Explain | 300 | 0.12 / 3.33 | 0.12 / 4.23 |
| Random ordinary lookup | 750 | <0.01 / <0.01 | <0.01 / <0.01 |
| Experiment | 380 | 0.39 / 0.78 | 0.45 / 0.77 |

One cold compilation plus indexing took 102.4 and 53.1 ms respectively. One GC-delimited estimate for the already-warm 160-ply plan and Explain caches was 891,520 and 860,576 bytes. Both samples are noisy and do not establish a speedup or memory saving. Longer first visits still cost more than sequential reading. Default Vite JS rose from 821.09 to 829.11 kB raw and 205.16 to 208.07 kB gzip. The isolated test build was 1,220.57 / 246.56 kB with a 415,926-byte compact catalogue. An ID scan found 0 / 1,127 staged IDs in default / test JS and no proof fixture paths in either. Vite still warns about large chunks.

Clean baseline installation, baseline test (485), baseline build, final canonical check, routes, audit, tests (695), default and preview builds and comparison benchmark exited 0. During development isolated resolver caching, fork field provenance, historical reaction selection, rollback equality and missing fallback perspective failed checks. The final run passed after corrections. Python Playwright ran intelligence-interface.py, review-library-interface.py, tactical-coaching-interface.py and phase6-interface.py on both local targets at 1366, 390 and 320 CSS pixels. Use `--url` with each local origin and `--chromium` with the executable. The last three also use `--inspect` and the staged runs add `--candidate`. The self-hosted phase5-interface.py checked same-origin rollback and mate summaries. All nine runs exited 0. One 320 px library restore took 148 ms default and 107 ms staged. Mobile sizes are emulated. These tests cover local engine interactions and mocked imports, with no claim of live provider or physical-device verification.

## Phase 6.2 release rehearsal

[Same-depth classification comparison](chess-intelligence-phase6.2.md) and [raw distributions](phase6.2/classifications.json) cover 460 decisions. [Timed measurements](phase6.2/performance.json) and [per-voice diversity, fallbacks, costs and selected IDs](phase6.2/benchmark.json) use separate workloads. The rehearsal contains the 311 nominated components. Independent approvals, compiled approved components and deployed v5 components are all zero.

Three alternating cold processes per tree, Fast, Stockfish 18 Lite, same first 24 plies, Node 24.24.0 on Linux. Phase 6.1 median was 3,066 ms, range 2,929–3,083. The candidate median was 3,037 ms, range 3,021–3,055. Both used 31 searches each and zero on cached replay. Median cached time was 0.285 ms and 0.335 ms respectively. The difference in cold medians falls within run variability. Separate timed game samples took 3.14 versus 3.20 s for Qe6 (29 versus 28 searches), 4.19 versus 4.09 s for Pyriproxifen (92 each). These measure review computation before the final experimental wording adjustment. The selector and browser benchmarks below include that adjustment.

| Build | Browser v5 IDs | Main JS bytes | Node gzip bytes |
|---|---:|---:|---:|
| Phase 6.1 default | 0 | 829113 | 206998 |
| 6.2 default or explicit rollback | 0 | 845894 | 212562 |
| 6.2 restricted rehearsal | 311 | 960190 | 226173 |
| 6.2 full technical test | 1127 | 1237351 | 251272 |

Single main JS asset, identical gzip method. The restricted catalogue adds 13,611 compressed bytes to the updated default. Its compact installation input was 115,766 bytes. Vite warns about the main chunk. Worker WASM and opening data load separately. Opening data used 937,867 bytes, 137,274 gzip. All 3,865 rows imported with zero rejections. The independent intelligence benchmark measured Nd3+ p95 6.81 ms and the 300-line diagnostic p95 4.15 ms.

### Whole-review measures

The same frozen 18-game workload, legal stress positions and 380 exploratory decisions as Phase 6.1 preserve the original scores and grade labels for dialogue comparison. Stress and experiment scores are synthetic. They do not measure grading accuracy. Exact repeats are occurrences after the first at different decisions within one voice/view session. No navigation repeats are included. Controlled calls span four voices and three views. Fallback counts include local board prose and legacy handlers.

| Context | Calls | v5 | Fallback | Multi | Unique v5 | Exact repeats | Phase 6.1 repeats |
|---|---:|---:|---:|---:|---:|---:|---:|
| Ordinary | 7281 | 2148 | 5133 | 481 | 146 | 151 (2.07%) | 98 |
| Explain | 7380 | 2679 | 4701 | 936 | 129 | 140 (1.90%) | 105 |
| Stress ordinary | 8166 | 1890 | 6276 | 488 | 116 | 213 (2.61%) | 171 |
| Stress Explain | 8256 | 2584 | 5672 | 924 | 100 | 317 (3.84%) | 142 |
| Experimental siblings | 380 | 236 | 144 | 0 | 56 | 20 (5.26%) | 58 |

**Trade-off.** Against the full Phase 6.1 test catalogue, the smaller release subset increases repetition in ordinary and Explain. The current default ordinary lane recorded 161 repeats. The new sibling fallback can identify an actual change in coverage once a comparison sentence is exhausted. The first 190-component rehearsal produced 121 experimental repeats. Additional authored comparisons and coverage brought this down to 20. There are still 200 repeated normalised experimental structures, and concise reactions share many introductions. Do not equate a changed square with a new teaching point.

The controlled workload naturally selected 179 unique v5 components. The synthetic stress and branch workloads observed 138 and 56 respectively, with overlap. Across all three there were 259 distinct components and 52 unobserved nominations. No nominated summary component was naturally selected in these runs. The five summary nominations have targeted tests only. In the controlled lanes 32 eligible ordinary and six eligible Explain IDs were unused. Three were unused for branches. Forced isolated examples do not count as natural selections.

Test preparation took 52.31 ms. An exposed-GC sample retained about 1.66 MB across the 160-ply plan and Explain caches. On this host median/p95 in milliseconds were 4.63/38.66 for whole plans, 0.217/1.251 for Explain, 0.536/1.064 for experimental dialogue and 0.121/4.14 for a late revisit. Cold late Explain including earlier history cost 61.51/166.88. The 750 cached navigation reads measure array access only. Browser review restore took 114–140 ms. A 65-item library rendered seven recent cards in 101–135 ms and 18 cards in 56–85 ms. First branch analysis took 887–932 ms and cached access 34–54 ms. These are local Chromium samples. Mobile widths emulate layout, with no claim about phone CPU or memory.

## 2.0 final editorial rehearsal

Compare the [saved workload](release/benchmark.json) with the same file at 332e29f. Package `74e664c06f0a95bfe3717615f8deefd85d31a75a8beb824751afc19615fcf8c2` covers 1,509 proposed IDs (1,500 distinct templates plus nine formatting records) on 94 routes. These measurements used the test-only rehearsal before approval. The 18 controlled games retain their earlier scores. The seven legal stress games and experimental decisions use synthetic scores. Counts exclude isolated renders, silent messages and navigation repeats. Reading left to right, paired values show 1,125 → 1,509 IDs. The planner uses four voices and three perspectives for the main move workload.

| Workload | Calls | v5 messages | Other messages | Multi-part v5 | Distinct v5 | Eligible unused | Exact repeats |
|---|---:|---:|---:|---:|---:|---:|---:|
| Ordinary | 7281 | 3861 → 3891 | 3420 → 3390 | 631 → 634 | 422 → 473 | 96 → 144 | 98 → 98 |
| Explain | 7380 | 4104 → 4215 | 3276 → 3165 | 1220 → 1285 | 347 → 421 | 32 → 61 | 105 → 104 |
| Experiments | 380 | 262 → 272 | 118 → 108 | 0 → 0 | 67 → 76 | 6 → 8 | 8 → 3 |
| Stress ordinary | 8166 | 3441 → 3474 | 4725 → 4692 | 763 → 785 | 348 → 382 | 45 → 58 | 167 → 170 |
| Stress Explain | 8256 | 3884 → 3990 | 4372 → 4266 | 1156 → 1235 | 302 → 340 | 43 → 54 | 136 → 107 |

| Workload | Reused ID | Masked wording | Near match | Intro | Slot / claim pattern | Joke | Same observation | Ordinary overlap |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ordinary | 2326 → 2185 | 2261 → 2130 | 898 → 855 | 1250 → 1179 | 183 → 184 | 32 → 32 | 6 → 9 | 0 → 0 |
| Explain | 1655 → 1553 | 2304 → 2191 | 1588 → 1498 | 1437 → 1366 | 579 → 615 | 0 → 1 | 78 → 84 | 492 → 467 |
| Experiments | 275 → 264 | 202 → 193 | 45 → 42 | 176 → 168 | 0 → 0 | 1 → 1 | 0 → 0 | 0 → 0 |
| Stress ordinary | 2991 → 2857 | 3003 → 2869 | 1051 → 942 | 1772 → 1744 | 303 → 316 | 7 → 14 | 42 → 48 | 0 → 0 |
| Stress Explain | 2186 → 2142 | 3734 → 3592 | 2637 → 2537 | 1890 → 1885 | 699 → 738 | 1 → 1 | 302 → 327 | 347 → 330 |

Reused ID includes legacy selections. Near matches exclude identical normalised shapes. Intro and humour flags use phrase heuristics. Repeated observations share actor, route and observation text. Overlap means matching text or a shared component between ordinary and Explain. See [counter definitions](../scripts/phase61-benchmark.mjs) for scope. Exact repeats on the ordinary stress run increased by three. All three came from legacy selections (151 → 154), with local wording at 16 and composed v5 at zero in both runs. Different choices alter the subsequent ledger. Stress Explain reused more structures even as exact repeats declined. Preserving anchored explanations and confidence limits takes priority over eliminating repeats at all costs.

The union across workloads rose from 618 to 728 distinct IDs (721 substantive, seven formatters). Of the 384 additions, 120 appeared through normal selection across the combined workloads. Of 781 unobserved nominations, 85 appeared in eligibility traces without selection. The remaining 696 have no recorded eligibility in this sample. Summary selection logged eight v5 results in 72 controlled calls and zero in 28 stress calls. Summary traces only count selected IDs. These gaps matter especially for conditional lines, endings and previews. Controlled Explain picked 21 continuations and 16 consequences, previously 21 and nine. Controlled ordinary picked three consequences and nine closings. A fixture demonstrates a possible use, never its expected frequency.

| Voice | Nominated | Selected across workloads | Controlled ordinary v5 / calls | Explain v5 / calls | Experiment v5 / calls |
|---|---:|---:|---:|---:|---:|
| enthusiastic | 392 | 184 | 990 / 1845 | 1071 / 1845 | 66 / 95 |
| analytical | 347 | 167 | 990 / 1845 | 1059 / 1845 | 70 / 95 |
| uninterested | 339 | 172 | 921 / 1746 | 1002 / 1845 | 66 / 95 |
| uninterested-but-interested | 431 | 205 | 990 / 1845 | 1083 / 1845 | 70 / 95 |

### Costs and limits

Linux x64, Node 24.24.0. Three independent 24-ply fast reviews using Stockfish 18 Lite took 3,079, 3,525 and 3,564 ms with 31 searches each. The median was 3,525 ms, versus 3,285 in three separate default runs. Timing ends before coaching. Replaying cached engine work took 0.43–0.51 ms. Planning added zero searches. Run-to-run noise and concurrent test jobs preclude a speed claim. The table uses one exposed-GC benchmark process. Branch wording uses precomputed scores.

| Measurement | Samples | Median ms | p95 ms |
|---|---:|---:|---:|
| plan | 300 | 5.3720 | 40.1904 |
| explain | 15636 | 0.2366 | 1.4198 |
| lateRevisit | 300 | 0.1291 | 4.0884 |
| coldLate | 25 | 67.6913 | 197.6015 |
| randomNavigation | 750 | 0.0004 | 0.0011 |
| experiment | 380 | 0.5921 | 1.2042 |

Compilation took 74.86 ms. The 160-ply cache retained an estimated 2,064,872 bytes in one GC sample. Cached random navigation times measure array reads. Opening lookup averaged 0.0177 ms cold. The Nd3+ probe measured 6.70/7.43 ms median/p95. The 300-line diagnostic p95 was 3.94 ms. The independent legacy corpus selected 335 of 469 eligible compiled variants and flagged zero suspicious renders.

Main JS sizes in bytes using the artifact verifier's gzip settings were 849,845 / 214,049 for default, 1,375,488 / 263,987 for rehearsal and 1,242,113 / 252,845 for the historical 1,127 test installation. The candidate adds 49,938 compressed bytes to default. Vite flags the large chunk. Workers and 937,867 bytes of opening data load separately.

In one Chromium run per viewport at 1366, 390 and 320 CSS pixels, boards mounted in 215/151/149 ms. Initial JS heap was 9.3–9.5 MB. Saved reviews restored in 107/101/105 ms, first branch verdicts took 969/922/912 ms and cached returns 47/34/33 ms. With 65 indexed reviews, recent cards took 92/119/79 ms and the first 18 took 98/62/80 ms. The six-ply sample used 548 index bytes and 5,808–6,032 payload bytes as serialised JSON. Layout emulation does not measure mobile hardware. The following section covers the approved build.

## 2.0 approved production build

The production compiler accepted the exact 1,509 IDs and 94 routes reviewed on 13 December 2026. The ordered IDs, template bytes and resolver seed matched the reviewed rehearsal. Running `node --expose-gc scripts/phase61-benchmark.mjs /tmp/approved.json --approved` reproduced the [reviewed benchmark](release/benchmark.json) for every field except execution mode, elapsed times and retained heap. All 728 observed IDs and their usage counts matched. The same holds for compositions, fallback counts, summary selection and repeated language.

The approved main JS file was 1,373,997 bytes (263,979 gzip). Startup compilation in the Node benchmark took 89.58 ms. Planning took 4.81 ms median and 34.73 ms p95 over 300 samples. Explain took 0.21/1.14 ms over 15,636 samples and branch wording took 0.44/0.90 ms over 380 samples. The 160-ply retained heap estimate was 2,061,224 bytes. Timing and memory are local samples. The UI uses a precompiled catalogue.
