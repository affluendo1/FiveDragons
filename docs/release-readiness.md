# BestMove 2.0.0 release readiness

**Editorial approval recorded on 13 December 2026.** The owner, affluendo1, approved this exact package and explicitly accepted the documented Lichess username limitation. The [production policy](../release/policy.json) contains the 1,509 per-use authorisations. The original authoring bank and the technical rehearsal are preserved separately.

## Approval package

Package SHA-256 `74e664c06f0a95bfe3717615f8deefd85d31a75a8beb824751afc19615fcf8c2`

Read the [decision guide](release/README.md), [review sheet](release/review.csv), [inventory and fingerprints](release/recommendations.json), [proof restrictions](release/sidecar.json), [selection examples](release/examples.json) and [benchmark results](intelligence-benchmarks.md#20-final-editorial-rehearsal). The 1,125-ID package at 332e29f and its 80277680… checksum are superseded.

| Stage | Count | Interpretation |
|---|---:|---|
| Immutable authoring submission | 4,058 | Original flags unchanged |
| Guarded rehearsal and recommendation | 1,509 | 94 scenarios, including 11 additional routes |
| Distinct written templates | 1,500 | Excludes nine inherited renderers containing only fields and punctuation |
| Selected in the combined workload | 728 | 721 written and seven formatters, excluding isolated fixture forcing |
| Approved production build | 1,509 | All 94 reviewed routes enabled |

The overlay preserves the previous 1,125, including 275 revisions, and adds 384 uses. Of those, 356 came from 837 awaiting use and fixture review, nine from 33 prior editorial holds and 19 from 37 prose holds. The [audit](release/audit.json) leaves 481 needing more use and fixture assessment, 1,398 needing evidence or routing, 24 editorial holds, 18 prose holds, 595 specialised legacy cases and 33 deferred consumers. Review the unresolved 2,549 separately. The technical assessment remains separate from the owner’s decision.

The 1,509 approved uses include 918 recommendations without a new release edit and 591 revised wordings. The 61 earlier Phase 6.1 edits are tracked in the CSV and can overlap. There are 1,288 review/Explain, 106 experiment, 97 summary and 18 preview uses. Additions include 160 primary, 60 reaction, 53 closing, 42 consequence, 25 continuation, 17 comparison, 15 character, seven secondary and five opening components.

### What changed

- Only the frozen prior overlay may reuse earlier sibling associations. New uses bind source and final fingerprints, scope, tense, actor context, consumer, slot, claims and paired evidence tests. The [renderer](../scripts/release-render.mjs) constrains competing templates to exercise each use through the planner, verifies the output, and checks that the paired negative fails to select it. This tests an available path. The full-pool workload measures frequent and rare selection separately.
- Removal of a defender, deflection, interference, decoy, x-ray, intermediate moves and clearance can name the follow-up on the illustrated reply. Square clearance distinguishes a piece using an empty square from a capture. Related delivery and tactical candidates compete on the same supported line. Explain retains the sequence leading to a recorded recovery. The Uninterested absence schedule, saved review identities, engine version and grading thresholds are unchanged.
- An adverse reaction can follow the documented cause of a Mistake or Blunder. It cannot change the hypothetical reply into an actual capture. Miss reactions keep the underlying local comparison. An Inaccuracy cannot meet the required serious-loss threshold here. Fifteen candidate reactions were left out. The original specialist commentary remains available.
- A delayed saved-game lookup now belongs to the mounted preview. A failed refresh preserves that preview and labels the previous results. Detached choices cannot take over an active request. Closing an older dialog cannot clear a newly opened one. Refresh uses no-store retrieval. The importer keeps the existing three sources.
- A same-position redraw could discard an expanded Spectrum list before the browser delivered its toggle event. Reproducing a piece-style redraw in the same event task left zero ranked rows. Spectrum now reads the live open state before replacing the list, retains keyboard focus and still resets for a new position.

### Independent decision and production checks

The owner selected `approve-exact-package` for the full ordered allowlist in recommendations.json. The transcription script and production compiler validated the approval keys. The exact approved IDs, templates, selection seed, benchmark selections, component frequencies and repetition counters matched the reviewed rehearsal. See [approved build measurements](intelligence-benchmarks.md#20-approved-production-build).

For a future decision, authenticate the reviewer, date, exact package and scope. The decision file must contain reviewer, date, packageHash, decision and allowlist. Use approve-exact-package with the inventory’s complete ordered allowlist, or approve-listed-ids with the authorised IDs and route subset. Run `node scripts/record-release-review.mjs decision.json new-policy.json` only for the genuine decision, in a clean checkout. Review the output and commit the validated policy. The tool transcribes authorisation. It has no default reviewer or decision. Changes affecting package identity require a new review.

Run `node --expose-gc scripts/phase61-benchmark.mjs /tmp/approved.json --approved` and compare IDs, routes, selection and repetition with the benchmarked rehearsal. A subset requires new partner and fallback checks, a revised count in the notes and owner acceptance where the agreed target is missed. Verify the production count in the changelog before publication. A full-package approval covers all 1,509 uses including the nine formatting records.

## Build and rollback

The [workflow](../.github/workflows/four-winds.yml) still installs with Node 24, tests, runs `npm run build` and uploads `dist`. [The build entry](../scripts/release-build.mjs) recognises GitHub Actions on `refs/heads/main` and requires the release policy. Ordinary local builds and pull requests use the legacy default. A protected build never selects the rehearsal. Vite replaces only the coach installation module for that invocation. The approved compiler validates independent decisions, regenerates the derivative in memory and retains only approved records. The allowlist, field provenance, claims, chronology, caller context and deterministic selection remain enforced. No URL, preference or inspector setting changes mode.

1. Fetch main and development, confirm ancestry and a clean tree. Reconcile any newer commits. The previous production target is `ebc85135ca02fd0c2a33d052095681d2e368452f`. The development candidate is based directly on its history. Keep a recoverable reference to the previously deployed tree.
2. Run the checks below on the exact revision with approvals. Rebuild using `npm run build:release`, then `node scripts/phase62-artifacts.mjs --release`. Repeat with `GITHUB_ACTIONS=true GITHUB_REF=refs/heads/main npm run build` in an isolated checkout. Confirm identical IDs, assets, relative paths and browser behaviour. An exit failure invalidates any old dist directory. Never promote files from test-results.
3. Confirm the version in package metadata, both visible labels and the changelog heading. Read the exact changelog excerpt extracted by the workflow. Confirm that the owner’s conditional publication requirements are met. Check the upstream heads again and stop if the tree has changed. Only then merge the reviewed development revision through the normal main-branch process. Check the main tree, Actions build, Pages deployment and generated stable release/tag. No separate manual release is needed if the workflow succeeds.
4. On the live project path verify version, uncached and returning visits, board and fonts, openings, worker negotiation, legal search, Game Review, a saved prior analysis, Explain, experiments, both providers and mobile layout. Confirm the installed subset in local diagnostics. Verify no PGN or inspector traces leave the browser through coaching. Do not paste an unpublished game into provider tests.
5. For an authorised coaching rollback set the tracked policy to `{"mode":"legacy"}` in a reviewed change, rebuild with the same release command, assert zero v5 IDs and repeat saved-game, variation and return checks. This preserves the classification corrections and storage. For a full site rollback use a reviewed revert to the previous production tree and normal Pages workflow. Preserve history, PGNs, IndexedDB and raw engine cache. An older app can require reanalysis of newer grades. Do not force-push, delete tags, or clear user data.

## Executed checks

13 December 2026. Linux x64, Node 24.24.0, npm 11.21.3, Python Playwright and Chromium 158.0.8127.0. Chromium ran from an external test installation outside the lockfile. The following commands passed. Regenerating a benchmark will change host timing data.

```sh
npm ci --no-audit --no-fund
npm run coach:build
npm run coach:v5:check -- "$PWD/coach-dialogue/phase5/dialogue-library-v5.json"
node scripts/phase62-editorial.mjs
node scripts/phase62-report.mjs
node --expose-gc scripts/phase61-benchmark.mjs docs/release/benchmark.json --release
npm test
npm run coach:bench
BESTMOVE_PLIES=24 node scripts/ledger-benchmark.mjs . /tmp/ledger3.json standard fast
npm run intelligence:bench -- /tmp/ledger3.json
for i in 1 2 3; do
  BESTMOVE_COACH=release BESTMOVE_PLIES=24 node scripts/ledger-benchmark.mjs . "/tmp/last$i.json" standard fast
done
npm run build
npm run build:rehearsal
npm run coach:preview:build
node scripts/phase62-artifacts.mjs
```

**974 tests passed, zero failed or skipped.** The suite includes opening validation (3,865 replayed, zero rejected), contract checks, 126 paired fixture groups, editorial fingerprints, unsupported approvals and review migration. The separate 1,127-ID historical build is for comparison. Bundle verification checks exact inventories, relative assets, version, opening and worker files and exclusions for authoring and proof material. Vite still warns about the main chunk size.

**Before approval, the protected builds failed closed as expected.** In an isolated checkout both `npm run build:release` and `GITHUB_ACTIONS=true GITHUB_REF=refs/heads/main npm run build` exited 1 with “Missing or stale approval package”. The same isolated checkout with explicit legacy rollback passed the simulated main build and `node scripts/phase62-artifacts.mjs --release` with zero v5 IDs. After approval, the protected build passed and the artifact verifier found all 1,509 approved IDs. The bundle excludes review receipts and raw authoring records.

### Classification regression

The [frozen comparisons](release/classifications.json) retain 9…Qe6 Catastrophe, 10.Bxc6+ Miss, 10…bxc6 Catastrophe and 11.Qd8# Best. The Nd3+ comparison remains Good, with a knight offer and bishop recovery on the accepted line. Rxf5 remains Miss, Rxg1 Best, and Rxg7+, Rxc4 and Rxc1+ Blunders. These are frozen searches including the depth-18 comparisons. The tests replayed the saved evidence. Search depth, time and alternative coverage can change live grades. Catastrophe still tests the voluntary move newly allowing mate in one even when the opponent misses it.

### Browser verification

For production checks, serve dist under /FiveDragons/ on loopback port 8863. For the isolated rehearsal, serve test-results/rehearsal under the same path and use --candidate in place of --approved. CHROME below is the local browser executable. The worker and historical rollback suites start their own servers.

```sh
url=http://127.0.0.1:8863/FiveDragons/
for suite in importer-interface intelligence-interface release-interface phase62-interface; do
  python "scripts/$suite.py" --chromium "$CHROME" --url "$url"
done
for suite in review-library-interface phase6-interface tactical-coaching-interface; do
  python "scripts/$suite.py" --chromium "$CHROME" --url "$url" --inspect --approved
done
python scripts/phase5-interface.py --chromium "$CHROME"
python scripts/phase62-workers.py --chromium "$CHROME" --build dist
```

Checks used 1366, 390 and 320 CSS pixels for the responsive workflows. The long classification and settings suite runs at 1366. Viewport checks do not establish phone performance. The suites exercise keyboard input, local two-player moves, analysis and ranked previews, opening lookup and rollback, tactical playback, scorecard, graph seeking, theme and palette changes, review projection, all four voices, Show line, Explain, Return, Resume, branch isolation, a saved cursor, migration, storage failure and retry. The 65-entry library exercise covers incremental pages, filtering and deletion. Drop, exact PGN download, reanalysis and deduplication run through the browser. All three review engines started and completed a short game under /FiveDragons/. The default legacy build also passed the Explain workflow.

Provider fixtures exercise retrieval, refreshed responses, retained selection, delayed IndexedDB results, stale requests, changed inputs, closing and reopening, rate limits, unsupported variants, malformed and unfinished games, file and game limits. Numeric and UUID matching use deterministic archive fixtures. No guarantee of a match exists when a public archive omits its UUID.

### Live provider results and limitation

```sh
python scripts/provider-live.py --chromium "$CHROME" --url "$url"
python scripts/provider-live.py --chromium "$CHROME" --url "$url" --proxy "$HTTPS_PROXY" --test-proxy-ca
```

Ordinary direct Chromium requests failed with ERR_EMPTY_RESPONSE. Using the configured proxy alone gave ERR_CERT_AUTHORITY_INVALID. An isolated public-data browser using the test proxy CA option received real responses. No provider credentials or mocked network handlers were used in this run. The option is confined to the browser test. It does not change the website.

- Lichess public ID yyznGmXs returned HTTP 200 twice. Chess.com player hikaru returned the archive list and latest month twice. Both workflows completed retrieval, refresh, review, save and reopen after reload. A separate run adding `--only chesscom --month 2024-01` also passed on the earlier rehearsal with the same importer.
- Lichess username export returned HTTP 404 for DrNykterstein and ZensAlviani with ordinary Chromium. The combined live suite therefore exited nonzero. A separate diagnostic adding `--only lichess --identified-client` returned 200 twice and completed the workflow. This explicitly identifies the diagnostic client. The application cannot rely on an ordinary browser sending that identity. See [Lichess API issue 667](https://github.com/lichess-org/api/issues/667). Public game links, IDs and PGN remain available. No browser spoofing or intermediary service was added to the application.
- **Accepted limitation.** The owner accepted this limitation for 2.0 on 13 December 2026. The isolated proxy tests do not guarantee that an arbitrary browser can retrieve a username. Use a public game ID, link or PGN as the fallback.
