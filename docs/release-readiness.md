# BestMove 2.0 release readiness

**Hold publication.** Development and a test-only rehearsal are ready for review. Independent editorial decisions and the owner's explicit release authorisation are outstanding. The workflow can create a public Pages deployment, stable release and Git tag on a successful main build. Do not merge, dispatch it or create a release during rehearsal.

## Approval package

- The pinned [Phase 5 source](../coach-dialogue/phase5/dialogue-library-v5.json) has 4,058 components across 178 authored scenarios. Canonical SHA-256 is `0c921c279fac3979ca40fe46ad4a4ce3c1a2d681280c9006ffd5c3a1f9fc87ca`. Its approval flags remain false. There are 315 contracts and 105 runtime projections.
- [Technical assessment](phase6.2/review.json) covers all 1,127 staged IDs across 83 routes and includes all 61 existing revisions, exact renders, composition partners, voice, guard, proof scope and approval prerequisites. Staging evidence is independent of approval. [Sidecar](phase6.2/sidecar.json) and [legacy grade audit](phase6.2/legacy-grades.json) show the restrictions. No editor is attributed to this automated work.
- [Review packet](phase6.2/recommendations.json) contains 311 individually nominated IDs across 35 routes, including 37 revisions. There are 233 review/Explain, 67 experiment, six preview and five summary IDs. These are proposed uses. Zero are independently approved, compiled for approved mode or activated. Example compositions retain only nominated partners. The fixture and proof digest are part of each proposed use. The [examples](phase6.2/examples.json) separately show ordinary selection.
- Package SHA-256 is `1bfc73e48028f0a5dfe3332d227ecc5f22f4fb1323a93d016eb3fa74f34dda00`. It binds canonical, manifest, proof, derivative, sidecar and sorted proposal keys. Each proposal input is `approvalKey(variant,guard)` for the exact proposed approved derivative. Keys are public checksums. Human identity and authority must be verified independently through repository review. A checksum alone is never a decision.
- An independent reviewer should consider each ID's rendered text, voice, perspective, fixture pair, explanatory content and partners. Omit declined and pending IDs. Where a guard requires a partner, review the intended combination and verify it still renders with only the approved partners present. Inspect all four voices, edge cases and summary substitutions. The proposed allowlist is the maximum permitted set. Withholding an entire route is supported.

For the authorised change only, replace the pending [policy](../release/policy.json) in a reviewed commit with a JSON object. Its fields are `mode` equal to `approved`, exact `packageHash`, `allowlist` of distinct approved scenarios, and `authorisations` containing one record per approved ID. Each record requires `id`, the exact reviewed `receipt` matching that row's input, the real `reviewer`, and the actual `date` in YYYY-MM-DD format. Exclude personal contact details. Do not copy the review packet as authorisations. Missing, duplicate, stale, unknown or out-of-scope grants fail. Every enabled route requires an approved ID. Any changes affecting a digest require regenerated checks and fresh review. No sample positive receipts are committed. A successful positive production build awaits genuine receipts.

## Build and rollback

The [workflow](../.github/workflows/four-winds.yml) still installs with Node 24, tests, runs `npm run build` and uploads `dist`. [The build entry](../scripts/release-build.mjs) recognises GitHub Actions on `refs/heads/main` and requires the release policy. Ordinary local builds and pull requests use the legacy default. A protected build never selects the rehearsal. Vite replaces only the coach installation module for that invocation. The approved compiler validates independent decisions, regenerates the derivative in memory and retains only approved records. The allowlist, field provenance, claims, chronology, caller context and deterministic selection remain enforced. No URL, preference or inspector setting changes mode.

1. Fetch main and development, confirm ancestry and a clean tree. Reconcile any newer commits. The previous production target is `ebc85135ca02fd0c2a33d052095681d2e368452f`. The development candidate is based directly on its history. Keep a recoverable reference to the previously deployed tree.
2. Run the checks below on the exact revision with approvals. Rebuild using `npm run build:release`, then `node scripts/phase62-artifacts.mjs --release`. Repeat with `GITHUB_ACTIONS=true GITHUB_REF=refs/heads/main npm run build` in an isolated checkout. Confirm identical IDs, assets, relative paths and browser behaviour. An exit failure invalidates any old dist directory. Never promote files from test-results.
3. Confirm the version in package metadata, both visible labels and the changelog heading. Read the exact changelog excerpt extracted by the workflow. Get explicit owner approval for the candidate, verified policy, merge and deployment. Only then merge the reviewed development revision through the normal main-branch process. Check the main tree, Actions build, Pages deployment and generated stable release/tag. No separate manual release is needed if the workflow succeeds.
4. On the live project path verify version, uncached and returning visits, board and fonts, openings, worker negotiation, legal search, Game Review, a saved prior analysis, Explain, experiments, both providers and mobile layout. Confirm the installed subset in local diagnostics. Verify no PGN or inspector traces leave the browser through coaching. Do not paste an unpublished game into provider tests.
5. For an authorised coaching rollback set the tracked policy to `{"mode":"legacy"}` in a reviewed change, rebuild with the same release command, assert zero v5 IDs and repeat saved-game, variation and return checks. This preserves the classification corrections and storage. For a full site rollback use a reviewed revert to the previous production tree and normal Pages workflow. Preserve history, PGNs, IndexedDB and raw engine cache. An older app can require reanalysis of newer grades. Do not force-push, delete tags, or clear user data.

## Executed checks

Linux x64, Node 24.24.0, npm 11.21.3, Python Playwright and local Chromium. The host's system Chromium was unusable, so the tests used the Chromium executable extracted from the externally installed Playwright-compatible binary package. This dependency is outside the app and lockfile. The original Phase 6.1 checkout passed 695 tests. The candidate passed **715/715** with no skips. The revised regression expectations explicitly cover removal of automatic Great, insufficient speculation and score-only Miss. Earlier failures during development included those obsolete expectations, a changed fixture digest, a truncated investment transaction and unexpanded legacy variation planning. All were repaired and rerun.

The following commands exited 0. Run from the repository root with full Git history for historical comparisons. The comparisons with earlier revisions use isolated archives and the installed dependencies.

```sh
npm ci --prefer-offline --no-audit
npm run coach:build
npm run coach:v5:check -- "$PWD/coach-dialogue/phase5/dialogue-library-v5.json"
npm test
npm run build
npm run build:rehearsal
npm run coach:preview:build
node scripts/phase62-artifacts.mjs
node scripts/phase62-editorial.mjs
node scripts/phase62-report.mjs
node --expose-gc scripts/phase61-benchmark.mjs docs/phase6.2/benchmark.json --release
BESTMOVE_PLIES=24 node scripts/ledger-benchmark.mjs . /tmp/review.json standard fast
npm run intelligence:bench -- /tmp/review.json
npm run coach:bench
```

`npm test` includes opening import, v4.2 catalogue validation, manifest and route checks. Build scripts generate the existing public workbook. `node scripts/phase62-search.mjs`, `--corpus` and `--extra` also exited 0. They overwrite checked-in fixture outputs and should be run in a disposable checkout when regenerating evidence. Fixed searches clear the engine hash per decision and use matched MultiPV roots. [The classifier report](chess-intelligence-phase6.2.md) and [performance report](intelligence-benchmarks.md) detail limits. Use `BESTMOVE_PGN=tests/fixtures/phase62/complete.pgn` or `qe6.pgn` instead of the ply limit for full timed runs. Alternate the baseline and candidate target arguments in fresh processes.

**Negative gate tests passed.** With the committed pending policy both `npm run build:release` and the main Actions environment's ordinary build exited 1 for a missing or stale package. A separate checkout with explicit legacy rollback built successfully under the main environment and passed the release artifact check, matching the default bundle. The 311-ID rehearsal and 1,127-ID technical build were test-only. No positive production activation was attempted.

### Browser verification

Serve `test-results/rehearsal` on loopback, for example with `python -m http.server --bind 127.0.0.1 -d test-results/rehearsal 8863`. Set `CHROME` to the Chromium executable. The following checks exited 0. The full-bank rollback and worker scripts serve their own directories.

```sh
URL=http://127.0.0.1:8863/
python scripts/intelligence-interface.py --url "$URL" --chromium "$CHROME"
python scripts/phase6-interface.py --url "$URL" --chromium "$CHROME" --inspect --candidate
python scripts/tactical-coaching-interface.py --url "$URL" --chromium "$CHROME" --inspect --candidate
python scripts/review-library-interface.py --url "$URL" --chromium "$CHROME" --inspect --candidate
python scripts/phase62-interface.py --url "$URL" --chromium "$CHROME"
python scripts/phase5-interface.py --chromium "$CHROME"
python scripts/phase62-workers.py --chromium "$CHROME"
```

- At 1366, 390 and 320 CSS pixels the existing suites exercised analysis, opening lookup, tactical preview and playback, PGN paste and file input, history navigation, summary, keyboard Explain, Show line, Return, both-colour trials, cache, cancellation, Resume, saved cursor, pagination, quota failure, deduplication, inspector, reduced motion and layout. The obsolete retry and preview row stayed absent. The Phase 6 suite also passed against default dist with `--inspect` alone. The Phase 5 script switched full candidate and default on one origin with saved data intact. Corrupt records are covered by automated storage tests.
- The new desktop test verified PGN drop and graph navigation to the missed mate, both complete games, all voices and three perspectives, board flipping, both themes and seven palette choices. It tried Bxc6+ and Qd8# from one anchor, restored commentary, and migrated a deliberately old-stamped snapshot with a stale Good grade to Catastrophe in 102–121 ms including navigation. It verified identical saved ID and PGN. This simulates a previous stamp on a real IndexedDB record. During harness development a wrong tab selector timed out and a raw coordinate click during panel movement selected the wrong ply. The final test waits for the chart to settle and clicks at the plotted Miss coordinate. It passed.
- The nested `/FiveDragons/` smoke test loaded the actual review workers for 18 Lite/Balanced, 19 Lite/Deep and 19 Full/Fast and completed a short game on each. No physical phone, cross-browser matrix or published-host verification was available.
- A separate `--live` run used both real provider forms. Chromium reported it could not reach Chess.com or Lichess. The Chess.com archive request separately encountered a challenge. A successful Lichess profile request does not verify game import. Mocked import tests passed. Repeat both live imports on an unrestricted network before sign-off.
