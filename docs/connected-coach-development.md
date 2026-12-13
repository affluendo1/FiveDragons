# The Connected Coach development checkpoint

**13 December 2026.** Planning is on `planning/connected-coach-2.1` at `994679cd5683fde4e8915c0f55bc36f644baf389`. Development branches from that plan and the verified 2.0 tree `5087eb865561c2da293573866842a80b03fe198c`. [Roadmap](ROADMAP-2.1.md) · [Spectate design](roadmap-2.1-spectate.md)

## Changes exercised in development

| Area | Implemented | Remaining |
| --- | --- | --- |
| Review navigation | Returning an unsaved alternative to its root discards that continuation and restores the recorded anchor. A nested alternative keeps its unrelated sibling line. Cancelling during search rejects late updates. Explicit Resume retains its existing saved-in-session alternative semantics | Extend race and focus coverage across actual mobile browsers and longer sessions |
| Compact layout | Reproduced the leaked `#review-card-slot` when going Review → Analyse at 390 CSS pixels. Leaving Review now moves the shared evaluation rail, card, tape and transport back before drawing Analyse or Play | The broader preflight also reproduced discarded Spectrum disclosure state on 2.0. A synchronous disclosure update now preserves the choice across redraws. Continue the site audit, including background/foreground workers and iOS Safari behavior |
| Search policy | Large credible unmatched loss and suspicious positive contradiction both receive the same bounded priority increment with distinct reasons. Existing danger, insufficient comparison, investment and decided policies retain their ordering. Budget caps and tie-break preserved. Raw searches retain compatibility, and existing completed library snapshots remain available under their original evidence | Use held-out timed/controlled comparisons to evaluate policy on mixed-depth, restricted discovery, delayed mate and decided conversion cases |
| Diagnostics | `?review-debug=1` exposes a bounded local `window.bestMoveReviewDiagnostics()` snapshot. It records root and prefix hash, score perspective, search settings, engine asset/version and UCI identity, requested/achieved depth, nodes, MultiPV scopes, bound-line counts, status and timing, priority reasons and final decision evidence. `?coach-debug=1` gives existing explanation traces plus the candidate's actual rendered text when active | Bound lines remain rejected as exact scores. Initial UCI protocol and reference hashes are pinned. Add more per-iteration instability and compare actual WDL across devices |
| Historical evidence | Replay index tracks piece lineage, promotion, castling and en passant without changing saved PGNs. Views and forks cannot see the original move suffix after divergence. Diagnostic decisions include the piece event. A bounded material interval reports gross captures, promotion, signed net and per-ply balance | Integrate defended relationships, typed historical episodes and whole-exchange closure into coaching. A material interval alone proves neither tactical cause nor final compensation |
| Classifications | Offline trials vary credible losing-position cutoffs for Catastrophe and test one carefully scoped Great witness (significant capture plus a discovered double threat). Quiet fork observations are reported separately from Miss. Production grading logic and formula version stay unchanged | Adjudicate disputed moves independently, then generalise tactical, defensive and strategic Great evidence and Miss witnesses. Test instant and converted-mate paths and quantify error bars before selecting deployment policy |
| Communication | Development-only `?coach-language=plain` checks final ordinary/experimental card prose and replaces forbidden notation with legal-play, mate, recapture, fork, defender-loss and conditional alternatives where supported. Preserves silence and still permits a truthful uncertainty fallback. The 40-ply diagnostic uses six rendered ordinary probes and unit coverage across four voices | Split Explain prose and technical evidence. Audit whole-corpus voice/style and every boundary/announcement path. Add more tested semantic routes so useful content remains available. Dialogue approval remains a separate exact-fingerprint decision |
| Home/Profile | Development-only `?profile-preview=1` opens guest Home and an upper-right Profile control, local display name and public identity, player search and profile display, ratings, completed recent games, saved reviews and Play/Analyse/Review shortcuts. Uses provider-scoped adapters and existing importer. Reuse checks saved identity and compatible analysis. Aborts stale profile requests and detects conflicting saved games | Live credential-free reachability on the hosted origin remains open. Bounded official checks in this environment returned Chess.com profile HTTP 403 and Lichess username export HTTP 404. Mocks verify behavior, while real-provider functionality and isolated-engine CORS still need supported paths. Continue fetch coordination, freshness and cache policy from the plan |

Archived Bible submissions, 2.0 policy and editorial records remain intact. The released approval packet binds its runtime proof. Tests explicitly confirm the development tree rejects that stale authorisation. Use normal development builds for these changes. No approved 2.1 package exists.

## Reproduction and results

- **Released test and package.** `npm test` before runtime edits passed **974/974**. An isolated checkout of `5087eb8` rebuilt the approved 1,509 components on 94 routes under package hash `74e664c06f0a95bfe3717615f8deefd85d31a75a8beb824751afc19615fcf8c2`. No deployment was run. Node 24.24.0. The original historical classification audit records 29/31/2 Greats across v1.12.0, Phase 6.1 and the release candidate.
- **Reference.** Run `node scripts/connected-reference.mjs > reference.json`. This is independently executed Stockfish 18 Full WASM, one thread, 32 MB Hash, clean hash and declared asset SHA-256. Run at fixed depth 18 and fixed 500k/1.5M node limits, comparing unrestricted MultiPV against a restricted matched pair where played is absent. Report snapshot achieved depth, nodes and root scope for every line. It is a reference experiment, not a universal ground truth. The 40-ply PGN comes from the reconstructed diagnostic prefix with 37 compared plies and unknown result. No later moves are assumed.
- **Calibration.** Run `node scripts/connected-calibration.mjs reference.json`. Across 460 frozen decisions, `10…bxc6` is the sole changed label for the tested viability/separation settings, from Catastrophe to Blunder. `18.Nxc5` qualifies as a Great candidate on all three Full reference budgets. This is one demonstration of eligibility, with no holdout precision estimate. `14…Qd4` is identified as a quiet fork against the knight and rook. That geometry does not yet prove the whole winning transaction for Miss.
- **Scheduler comparison.** On one captured 40-ply Fast first pass, replaying the released priority function and the new policy both capped selection at ten. The new policy moved ply 34 from ninth to second and selected plies 19 and 27 instead of 33 and 39. Outstanding effects on final grade accuracy require broad paired replay. Timed browser runs used 54 searches each in the observed candidate samples. Three internal result times were 3.88, 3.96 and 4.15 s before later frontend-only edits. The independently built approved release took 4.07 s from review launch interaction to scorecard on one sample. Browser load, budget and instrumentation can change results. A final instrumented candidate sample used 53 searches and took 3.68 s from launch to scorecard, with 3.51 s traced internal time. These initial samples do not establish a speedup.
- **Browser probes.** Chromium 158 on Linux at 1366, 390 and 320 CSS pixels. `scripts/connected-review-interface.py` and `scripts/connected-home-interface.py` pass end-to-end with local engine and mocked provider requests for the Home suite. Past the old mobile bug, validate transport and evaluation DOM ownership, exact anchor text, review panel hiding and landscape-to-portrait viewport changes. `scripts/connected-review-baseline.py` exercises the benchmark with ordinary/inspector capture, and `--plain` asserts notation-free candidate output. `--released` runs on the isolated approved baseline. The existing library browser suite passed all three sizes with 65 recent records, restore, variation and warm-cache reuse. The broad release preflight passed all three sizes after the Spectrum fix, exercising Analyse, Spectrum, Play, PGN drop and download, reanalysis and deduplication. These are emulated viewports, not physical phones.
- **Checkpoint tests.** The development suite passed 991/991. Release authorisation rejects the development proof as stale while the separately rebuilt 2.0 package validates.
- **Existing benchmark.** `npm run intelligence:bench` passed with 3,865 opening records, zero rejects, and 8.20/13.56 ms tactical p50/p95 in one local run. `npm run coach:build` passed and preserved the 1,661 generated legacy variants. `npm run build` passed with the development bundle. Its size cannot be compared directly with a build embedding the 1,509 approved v5 lines.

### Full engine reference samples

Ranges are **played** centipawn scores from the mover's perspective across the three budgets. Restriction pairs and discovered alternates are in the diagnostic script output. The much larger external scores in the original comparison remain observations from unknown settings.

| Ply and move | Preferred at depth 18 | Played value range | Observation |
| --- | --- | ---: | --- |
| 27 · 14.Ne5 | Qe2 | −296 to −280 | The fork reply survives deeper sampling |
| 28 · 14…Qd6 | Qd4 | +60 to +79 | Root preference and missed quiet fork recur |
| 34 · 17…Qd7 | Qc6 | −442 to −415 | Verification priority selected this decision |
| 35 · 18.Nxc5 | Nxc5 | +426 to +439 | Distinct runner, bishop capture and new dual queen attack |
| 36 · 18…Ba6 | Qe7 | −842 to −808 | Higher node limit prefers Qe8. Broad adverse outcome remains |
| 37 · 19.Nxd7 | Nxd7 | +812 to +844 | Moves attack/recaptures need complete exchange context |

Read-only browser artifacts can contain positions and move lines. Store them locally for review, with no account names or original PGN in diagnostic exports. Preserve the supplied original and the already published controlled/stress benchmark data.

## Next development increments

1. Gather paired cold/warm engine traces on the frozen benchmark and a game-disjoint holdout across all review modes. Adopt only classification changes with independently supported significance and comparable proof. Retain the released Brilliant/Forced outcomes and treat Miss, Great and Catastrophe individually.
2. Use the captured semantic failures to fix source routes in the notation-free preview. Add Explain's labelled techniques, route-level editorial examples and blind comprehension. Keep the decision baseline and material closure independent of presentation.
3. Extend browser regression across backgrounding and actual mobile engines. Confirm provider reachability under production headers and constraints before enabling Home. Use approved completed-PGN fallback where listings are unavailable.
4. Connect stable identities to exact typed tactical episodes and compare evidence at the displayed ply. Pursue historical clocks when the contract is settled. Spectate, following, notifications and live/sealed precomputation stay in the planning workstream.

## Parallel integration continuation · 13 December 2026

Source snapshot `37c4a82d31656c5c0212e46c848140825ca33440` was four commits ahead of the supplied `09e671dfe59726ebea116654f0cb115fbbe142d7` checkpoint. The existing writer contract, profile changes, evidence work and search report were retained. Main remained `5087eb865561c2da293573866842a80b03fe198c`; planning remained `994679cd5683fde4e8915c0f55bc36f644baf389`. No local repository/worktree was mounted in the available execution environment. Git HTTPS DNS failed; the repository connector supported branch reads and individual file commits but did not provide a runnable checkout or dependency installation. The existing 991/991 checkpoint and browser results above are historical, not newly reproduced.

### Changes

- `5a385168` / `9da22e64`: ordinary preview notation catches lower-case moves, single-dot move numbering and bidi-obscured moves. Natural fork arguments reject invalid roles, ownership, viewer and scope, and retain all attacked role types and multiplicity rather than truncating to two.
- `34b13336` / `1bb587d8`: require all capability-mandated tokens, rebuild supported fixture propositions via local legal replay before rendering, and reject conflicting claims. Added four regression tests. The fixture renderer remains isolated from the runtime catalogue and cannot activate candidates.
- `d9a6a8b7` / `6ca50c63` / `21906829`: event membership compares the complete canonical payload, including array lengths; geometric relation intervals identify attack versus defence and carry their exact root/prefix/origin. Reject reversed ranges and forged payloads. Added two replay regression tests. No exchange-closure claim.
- `8bf4437f` / `ebdf7021`: publish revision 3 of the capability table and handoff without changing exchange contract `bible51-editorial-contract/0.1`, route keys, grammar fields, source pin, supported route list or approval policy.
- `379f7b88` / `b0496dfd` / `37b9b8e4`: derive newly opened queen attacks upstream of prose, tracking direct versus discovered geometric relationships and excluding already-attacking identities. Only a uniquely identified queen is used for the richer count. The comparative bishop capture gets a four-voice preview realisation, with no asserted material profit or grade change. One additional legal-replay regression was added and the two existing wording expectations were updated to the richer expected explanation. This is engineering preview content, not editorially approved Bible 5.1 text.

### Verification and limits

The available isolated JavaScript evaluator executed extracted, actual changed pure functions against the fetched manifest/capability table and synthetic inputs. Results: 37/37 notation, phrase, and route eligibility assertions; 10/10 evidence equality assertions (before the subsequent array-length guard); 13/13 attack-set and four-voice assertions using explicitly synthetic board API inputs. These 60 checks are **not** Node's full suite, chess.js legal replay, browser results, live provider validation, engine timings or independent editorial review. The full new test files have not been executed. The actual comparative replay and the proof-reconstruction path require chess.js and the repository checkout. The local `git ls-remote https://github.com/affluendo1/FiveDragons.git 'refs/heads/*'` command failed with “Could not resolve host: github.com”. No new engine, calibration, provider or browser claim is made. Release approval, writer candidates, original game data, grading rules, model versions and production defaults were not changed.

Next run from the authorised development checkout: `node --test tests/bible51.test.js tests/connected-evidence.test.js tests/connected-coach.test.js`, then `npm test`, `npm run build`, `npm run intelligence:bench`, and the documented connected browser probes. Treat failures as genuine blockers. Follow with paired cold/warm all-mode traces and disjoint holdout, actual Explain/accessibility surface audits, transaction closure and rooted historical episode integration. The new capture pressure proposition is a preview source fact, not a newly supported editorial route. Existing supported fork and completed-mate routes remain the only supported exchange projections. No release, merge, deployment, activation or production approval.

## Desktop workspace, Spectrum and Explain continuation · 13 December 2026

Resumed at development `26bf7ab760e3a8f2e8329f440b1d7397021f0c0a` and pushed implementation `11928ab8163eb4eaa053eb8bd75e7882c61815d1`. The original worktree was left in place. Its language-audit script was carried into this work in an isolated worktree. Main was `5087eb865561c2da293573866842a80b03fe198c` and planning was `994679cd5683fde4e8915c0f55bc36f644baf389`.

- **Desktop.** The shell fits the viewport and long content scrolls inside the side and library panes. Available vertical space determines the square board size. Reserved opening and feedback rows keep Analyse stable when text appears or disappears. Tactical alerts stay on the board and open Tactics on click. Opening a demonstration scrolls the desktop side pane only. The normal mobile layout still uses document scrolling.
- **Spectrum.** A short narrow search publishes the first candidates in every Analyse search mode. Spectrum then publishes coherent complete legal-root rounds as their depth increases, before the longer Lines search and tactical verification. A bounded automatic scan and the existing optional deeper scan use the same engine and cancellation queue. The UI identifies the initial Lines preview, active refinement and shallow results. The browser check verifies that full legal coverage arrives while Lines is still refining.
- **Explain.** The development-only `?coach-language=plain` displays conversational prose separately from the labelled legal line. Selecting a move in that line updates its selected step, the board and the explanation. The comparative bishop capture explains the knight's attack and the opened line from the queen with verified geometry. The preview also guards summary text and highlight tooltips against notation. A summary with unsafe legacy text is temporarily omitted. Active candidate routes and exchange contract `bible51-editorial-contract/0.1` stay at capability revision 3. There was no editorial candidate package on the writing branch or among matching saved files.
- **Comparisons.** Reference samples now carry initial FEN and a prefix fingerprint. The browser report requires those fields alongside exact position and mover perspective before aggregating an evaluation difference. It reports root-search and reconstructed-child errors separately. The replay and grading rules used by Game Review are unchanged.
- **Home.** A connection failure or timeout during public lookup now names the provider and gives a retryable status. Fresh unmocked Chromium checks from the local preview received `ERR_EMPTY_RESPONSE` on both public profile endpoints. Production-origin CORS behavior remains unverified.

### Verification

- Node 24.24.0. The recovered starting snapshot passed **1,011/1,011**. The final development snapshot passed **1,013/1,013**, including **30/30** targeted contract, evidence and coaching tests and **5/5** profile tests. The development and coaching builds passed. The intelligence benchmark loaded **3,865** opening records with zero rejects and measured tactical p50 and p95 of **6.64 ms** and **8.86 ms** on this host.
- Chromium 158 Linux. Board bounds held during moves, a mating alert, the explicit Tactics demo and wheel/programmatic scroll at **1366×768**, **1024×600** and **900×550**. Play fitted the viewport at all three sizes and Review stayed fixed during side-pane scrolling at 1024×600. Connected review and mocked Home tests, release preflight, and the intelligence interface passed at **1366**, **390** and **320** CSS pixels. The comparative Explain probe exercised its legal move controls and restored the ordinary card. These are desktop browser viewport tests. Physical-phone, Safari and screen-reader validation remain open.
- In the original desktop reproduction, the mating alert auto-selected Tactics and moved the board from top coordinate 248 to 7 pixels. With the fixed layout, the comparable 1366×768 board held at 236 pixels. Three alternating Chromium runs measured Deep Spectrum's complete depth-six opening scan at **6.61–7.18 s** on the starting snapshot and **0.53–0.62 s** on the candidate (medians **6.72 s** and **0.54 s**, from navigation). The measured position had 20 legal moves.
- The frozen language audit covered **5,520** ordinary decisions across 14 games, all four voices and three viewer perspectives. The notation detector found zero tokens in the final preview text. **2,235** decisions fell back to the uncertainty message. All **63** silent decisions and **21** absence messages were retained. The local renderer measured about **0.19 ms** median and **0.82 ms** at p95. This audit does not measure beginner comprehension.
- The isolated 2.0 build and artifact validator reproduced the approved 1,509-component package. The development checkout fails release-mode validation with a stale approval. No release or deployment job ran as part of this continuation.

The paired Game Review runs used the comparative prefix and the game-disjoint `phase62/qe6` fixture. The harness now validates the selected Review mode and accepts Quick, Balanced and Deep. Earlier runs labelled Auto used the Deep fallback and were excluded from the table. Warm raw timings deliberately invalidate the derived snapshot in a disposable profile, retaining the raw search cache. Every saved and warm raw run used zero new worker searches.

| Fixture | Mode | Cold | Saved reopen | Warm raw | Cold worker searches |
| --- | --- | ---: | ---: | ---: | ---: |
| Comparative | Quick | 4.50 s | 0.27 s | 0.50 s | 54 |
| Comparative | Balanced | 13.61 s | 0.35 s | 0.55 s | 60 |
| Comparative | Deep | 23.34 s | 0.29 s | 0.49 s | 63 |
| qe6 | Quick | 2.57 s | 0.20 s | 0.32 s | 29 |
| qe6 | Balanced | 10.84 s | 0.17 s | 0.34 s | 30 |
| qe6 | Deep | 16.13 s | 0.18 s | 0.31 s | 30 |

These are single browser samples per fixture and mode with the standard engine. On the six rooted depth-18 reference probes, the preferred move agreed in four Quick cases and five each in Balanced and Deep. Replacing the recorded prefix fingerprint at one decision excludes that decision from the comparison. Offline grading replay covered **460** frozen decisions and **18** fixed-budget Full Stockfish reference rows. The tested policy moved the same already-lost Catastrophe to Blunder and found the Great candidate on the bishop capture under all three budgets. The quiet fork remains a geometric finding pending transaction proof. Timed worker results vary with machine load and budget.

### Next increment

Project exact recorded and illustrated exchanges separately from the same rooted piece history. Start with the comparative queen-capture sequence and prove each capture, reply and bounded endpoint before claiming net material. Add positive and interrupted-exchange controls and use the live Explain step to present the result. The language audit makes quiet positions and missing defensive context the next ordinary-prose priorities. Hold candidate clocks, historical payoff and broader editorial routes inactive until their evidence contracts and reader checks pass.
## Candidate.1 engineering and conversational audit · 13 December 2026

The [Bible 5.1 integration record](bible51-integration.md) gives the attachment fingerprint, source verification and candidate checks. Revision 5 of the [capability table](bible51-capabilities.json) records the comparative proofs exercised by the development preview. Direct captures, conditional replies, matching engine alternatives and observed material intervals have separate evidence. The preview and Explain render the new facts deterministically. Classifications, the canonical v5 catalogue, the writer's proof requirements and deployment defaults were preserved.

The audit used the frozen 14-game set and a four-game holdout disjoint from it. The holdout contains 222 positions scored with Stockfish 18 Lite at requested depth 14. Both audits ran four personalities and all three perspectives. The comparison uses the exact prior renderer from `2adc79f1aa770f1d540f7fa2ae95cd2baf3c2f1d`. Re-create the holdout and run the audit from the repository root.

```sh
node scripts/phase62-search.mjs --language-holdout /tmp/bestmove-language-holdout.json
node scripts/connected-language-audit.mjs --examples
node scripts/connected-language-audit.mjs --holdout /tmp/bestmove-language-holdout.json --examples
```

For the baseline, add `--renderer-checkout` pointing at a checkout of `2adc79f`. The holdout score file used here had SHA-256 `f8bcfedb20fe5406bb06dc65c5a2b7631f7a98d05b2063f8828db6df3b723b45`.

| Measure | Frozen baseline | Frozen preview | Holdout baseline | Holdout preview |
| --- | ---: | ---: | ---: | ---: |
| Eligible ordinary decisions | 5,436 | 5,436 | 2,616 | 2,616 |
| Uncertainty, eligible decisions | 2,235 (41.1%) | 499 (9.2%) | 1,325 (50.6%) | 462 (17.7%) |
| Delivered ordinary explanations | 3,201 (58.9%) | 4,937 (90.8%) | 1,291 (49.4%) | 2,154 (82.3%) |
| Specific typed explanations | — | 3,190 | — | 1,582 |
| Low-information flags | 1,318 | 993 | 386 | 347 |
| Exact repeats within eight delivered lines | 242 | 629 | 417 | 507 |
| Near repeats within eight delivered lines | 2 | 173 | 0 | 96 |
| Four distinct voice strings when all speak | 2 / 411 | 81 / 1,101 | 3 / 204 | 21 / 480 |
| Analytical ordinary and Explain anchor fact matches | — | 384 / 384 | — | 165 / 165 |
| Detected notation leaks in prose or attached events | 0 | 0 | 0 | 0 |
| Preserved silence and absence announcements | 63 + 21 | 63 + 21 | 36 + 12 | 36 + 12 |
| First perspective render p50 / p95 | 0.20 / 0.76 ms | 0.41 / 4.82 ms | 0.31 / 2.27 ms | 0.77 / 10.53 ms |

Against all 5,520 frozen decisions, the original 40.5% fallback rate fell to 9.0%. Analytical fell from 960 to 207 fallbacks in 1,380 decisions. The mixed render p95 was 0.32 ms on the frozen preview and 0.58 ms on the holdout preview. That mix includes reuse across views of the same decision. All timings are local Node samples of the renderer, excluding engine search and DOM work.

Delivered coverage is an upper bound on meaningful coverage and remains below 95% on both cohorts. The specificity and low-information columns use typed evidence and route heuristics. More positions now get a sentence, and exact and near repetition also rose. Different strings are only a proxy for personality. The legal replays and focused regressions check factual scope, causal language, perspective, grammatical ownership, ignored non-recorded moves and material overstatement. The broad runs do not assign corpus-wide rates for unsupported facts, incorrect causality, perspective or grammar errors, or lost educational detail. Reporting those requires annotation and independent editorial assessment. Explain fact matches compare the typed observation at the anchor, with separate browser checks for the board and line controls.

The full test suite passed 1,022 tests and the development build succeeded. The release build rejected the stale approval package. Chromium verified comparative Explain step controls and exact return, the four-capture replay and review restore with zero searches. Branch navigation passed at widths 1,366, 390 and 320. The desktop regression at 1,366×768, 1,024×600 and 900×550 kept the board bounds unchanged and window scroll at zero when a tactical alert arrived, Tactics opened and the user scrolled. In the sampled Deep Spectrum run, an initial three-move preview appeared before all 20 legal moves were scored while Lines was still refining.
## Conversational contracts, review clocks and bounded verification · 13 December 2026

Candidate.2 was imported byte-for-byte in development as a separate archive. Capability revision 6 adds the narrow central pawn-advance profile and a literal recapture profile with exact ancestry. Offline rehearsal exercises authored punctuation and fragments with explicit proofs and a deterministic repetition preference. Read the [Candidate.3 handoff](bible51-integration.md#candidate2-and-the-candidate3-writer-handoff) for route and fixture keys. All editorial candidates are inactive. The coaching preview gained a conditional explanation for a newly exposed piece when legal replay shows an opposing capture and rules out immediate recapture. It neither expects a particular reply nor names the engine score as the cause.

Historical `%clk` values are attached to the corresponding legal PGN mainline ply. No defaults are invented at the root. A missing, malformed or duplicated field leaves that side unavailable at its unannotated move. The timeline stores remaining time and recorded precision, preserves clocks on PGN export and recreates them on saved-review restore. Review and Analyse show those values without ticking. A variation does not display recorded clocks beyond its ancestry. Explain now shares its actual root with the board, labels, clocks and the branch created from a displayed step. Elapsed time, increments and staged controls remain separate work. Player clocks and Spectate retain their separate ownership.

Stockfish round handling discards mixed-depth, out-of-order, duplicate-root, off-root and bound mixtures. Partial first lines can display while a complete round is unavailable. The raw cache only reuses complete comparable rounds and will replace a legacy partial raw result on a fresh search. The automatic verification allowance is the configured primary search time plus at most one additional slice of up to 430 ms, shared between a paired follow-up and a sacrifice probe. Manual analysis retains the longer paired allowance. These are requested UCI budgets. Worker startup, recovery and teardown have their own timing.

### Measured results

| Ordinary coaching measure | Frozen at `ac2103f` → this increment | Holdout at `ac2103f` → this increment |
| --- | ---: | ---: |
| Eligible decisions | 5,436 | 2,616 |
| Uncertainty | 499 → 499 (9.2%) | 462 → 450 (17.2%) |
| Delivered | 4,937 → 4,937 (90.8%) | 2,154 → 2,166 (82.8%) |
| Typed explanation with specific detail | 3,190 → 3,190 | 1,582 → 1,594 |
| Low-information flags | 993 → 993 | 347 → 347 |
| Exact repeats within game / near repeats in recent eight | 862 / 173 | 829 / 96 |
| Typed root and actor check | 3,940 / 3,940 | 1,781 / 1,781 |
| Same typed fact in Analytical Explain anchors | 384 / 384 | 166 / 166 |
| Notation leaks | 0 → 0 | 0 → 0 |

The audit preserved 63 silences and 21 absence announcements on the frozen set and 36 silences and 12 absence announcements on the holdout. Median frozen lengths were 11 words for Enthusiastic, 11 for Analytical, four for Uninterested and 13 for Uninterested but Interested. The audit counted 697 typed deliveries of five words or fewer on the frozen set and 167 on the holdout. Length is measured separately from specificity. First-perspective p95 was 4.95 ms frozen and 9.15 ms holdout in this Node run, including diagnostic trace creation. Delivered coverage sets an upper bound on meaningful coverage. The 95% target and perceptual editorial assessment remain open.

The Full Stockfish 18 reference replay verified 18 exact paths, made up of six comparative positions at three search limits. Offline trials applied the same thresholds to 460 frozen decisions and 222 decisions from four game-disjoint holdouts. The Catastrophe trial downgraded one frozen case and four holdout cases already judged lost. All four holdout cases were from the same game. The Great trial supported the one comparative bishop capture under all three limits. The unmodified depth-14 holdout cannot establish Great precision at the trial's minimum depth of 16. The grade rules, accuracy and performance model versions are unchanged.

The paired Quick comparative browser sample returned 54 complete worker searches on each revision. The old/new cold results were 5.43/4.46 s, the forced regrade used 54 raw-cache hits and zero fresh searches on both, and saved reviews reopened with zero searches. Matched decision counts were 26/25. These single local samples show the new round and cache paths work. A broad speed or score-quality improvement still needs repeated runs.

Chromium checked desktop board stability, progressive Spectrum, mobile and desktop review navigation and clock restoration after a variation, and mocked Home/profile/import across three widths. Actual credential-free probes returned HTTP 403 for the Chess.com public profile, HTTP 200 for the Lichess public profile and HTTP 404 for that Lichess completed-game listing request in this environment. Provider calls still use supported endpoints and give accurate failures and manual PGN access. Game imports preserve the provider's retry delay for Home and use a bounded request. Production reachability, physical mobile verification and Spectate/following gates remain open.

### Reproduction commands

```sh
npm test
npm run build
npm run intelligence:bench
node scripts/release-build.mjs release  # Expected stale approval rejection
node scripts/bible51-candidate.mjs coach-dialogue/bible-5.1-candidate.2/dialogue-library-v5.1-candidate.json
node coach-dialogue/bible-5.1-candidate.2/verify-board-fixtures.mjs "$PWD" /tmp/bible51-c2-boards.json
node coach-dialogue/bible-5.1-candidate.2/verify-render.mjs "$PWD"
node scripts/phase62-search.mjs --language-holdout /tmp/bestmove-holdout.json
node scripts/connected-language-audit.mjs
node scripts/connected-language-audit.mjs --holdout /tmp/bestmove-holdout.json
node scripts/connected-reference.mjs > /tmp/bestmove-reference.json
node scripts/connected-calibration.mjs /tmp/bestmove-reference.json --holdout /tmp/bestmove-holdout.json
```

Against a development server, run `scripts/connected-review-interface.py`, `scripts/connected-analysis-interface.py`, `scripts/connected-home-interface.py` and `scripts/connected-review-baseline.py --plain --explain --restore --warm-raw --output /tmp/bestmove-review.json`, with `--url` and an available `--chromium` executable.
