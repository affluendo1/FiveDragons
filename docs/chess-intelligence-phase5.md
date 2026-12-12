# Phase 5 · Real Bible v5 integration

**12 December 2026 AEDT · development/chess-intelligence · candidate only**

The default build still uses v4.2. The [review queue](phase5/queue.csv) contains 300 proposed uses across 63 routes. Every row awaits human review. No approval receipt, release, Pages change, version bump or activation is part of this work.

## Reconciliation

Fetched the remote into a fresh, clean, single worktree. The branch was at `1a27f1bcc80f3db89dd09bf0f8246cc163c6c464`, exactly the handoff, six commits ahead and zero behind main (`ebc85135ca02fd0c2a33d052095681d2e368452f`). No local work or intervening commits needed reconciliation. The tested implementation ends at `0b4f9ca3266ceeb86fd53f7ed10eafea8896a40d` (Git tree `f2fdd6d93b81f123638eb69f31ec4647587af360`). The following documentation commit contains the measurements. Resolve that commit with `git log -1 --format=%H -- docs/phase5/measurements.json`.

| Source | SHA-256 |
| --- | --- |
| Integration kit ZIP | `f83846b69dea380c3f1ef84c1f48345d13d1179344fef882adf0c1b66eefac21` |
| Recovered Phase 4 ZIP | `1fcbc3141d18a4a44a83cfca80a85839835fe1a90471d55399de0df384c674cd` |
| [Exact JSON](../coach-dialogue/phase5/dialogue-library-v5.json) | `0c921c279fac3979ca40fe46ad4a4ce3c1a2d681280c9006ffd5c3a1f9fc87ca` |
| [Readable companion](../coach-dialogue/phase5/dialogue-bible-v5.md) | `10b92621cca05c8a157e5e9432b4c5414d0a831ada2ae16f4a1236edb3d8bab1` |
| Unchanged manifest | `9bb678ec4c175885e59cdb1834af59c48763698c014320c41579c30a24a7b904` |
| Unchanged schema | `3e67a871a7eb029ca00a08adad03400f07bbc73940c5650d0c8328961568714a` |

At the base, the kit verifier checked 138 writer files and 10 pinned objects. The five frozen Phase 3 source files and all seven recovered references matched byte for byte. The [old audit](coach-v5-candidate-audit.json) describes 3,251 earlier candidates. Preserve it as history. The source ZIP remains the non-runtime archive for drafts, builders, mock inspector plans, the earlier bank and editorial files. The repository pins [writer hashes](../coach-dialogue/phase5/WRITER_FILE_HASHES.json), [source index](../coach-dialogue/phase5/SOURCE_INDEX.json) and a compact editorial crosswalk outside the deployed build. No authoring delta or edits to the submission.

## Follow one ID from source to evidence

1. Look up the ID in [audit.csv](phase5/audit.csv) or [audit.json](phase5/audit.json). A blank exact consumer, proof or scope means no tested use for that ID. Arrays describe the adapter's outer limits. [Blockers](phase5/blockers.json) groups overlapping reasons by family, route, slot and voice, and pins source, manifest, proof and guard digests.
2. Check [migration.csv](phase5/migration.csv) for the writer's change reason and old and new fingerprints. All 3,251 earlier IDs remain, including 3,220 unchanged and 31 revised. The 807 additions include 12 promoted drafts. The other 631 pending and 112 archived drafts are outside the bank.
3. Join the [runtime inventory](coach-v5-routing.json) to the [matrix](phase5/matrix.json) by scenario. The 315 contracts include 146 shared, 36 legacy, 92 partial and 41 unsupported. The [developer sidecar](phase5/sidecar.json) specifies one exact use per selected ID. Its two fixture references point to distinct positive and negative tests in [the suite](../tests/intelligence-phase5.test.js). The suffix hashes the suite, fixtures and evidence sources. Writer compatibility metadata supplies editorial hints only.
4. Find the fixture key in [rendered traces](phase5/traces.json). Inspect the initial FEN, full UCI history, ply, speaker, actor, beneficiary, evidence, selection, v4.2 text and negative control. The traces show normal selection within the fixture. The positive tests additionally isolate alternatives to ensure every proposed ID can actually render. Forced choice counts are excluded from [corpus measurements](phase5/benchmark.json).
5. For summaries, compare [37 cases](phase5/summaries.json) across four voices. These are legal replays and controlled scores or metadata inspired by the writer's examples. Cases reuse positions. Some demonstrate why a proposed conclusion must be withheld. Treat them as regression tests, not a sample of 37 independent games.

### Bank decisions

All 4,058 components passed both structural validators. The four voices contribute 1,017, 996, 971 and 1,074 in manifest order. The 178 scenarios cover 1,884 of 1,932 nominal slots. All 16 missing scenario/voice combinations belong to the four intentionally exempt state contracts.

| Primary disposition | IDs |
| --- | ---: |
| Renders in a paired test, awaiting human review | 300 |
| Needs an individually reviewed use and fixture | 1,456 |
| Needs a bridge, field or slot | 1,638 |
| Needs prose review first | 36 |
| Preserve the specialised legacy route | 595 |
| Defer to the correct consumer | 33 |

Running the final bank against the unmodified compiler found 1,934 without an adapter, 459 with unwired slots, 122 missing projected fields and 58 flagged claims. With the new inventory those overlapping counts are 1,710, 546, 158 and 58. An added adapter can expose slot and field problems previously hidden by the first check. The approval-mode audit still reports 4,058 pending, 3,758 without a developer guard and 300 test-only. **Zero approved, zero compiled for production.** Writer mock renders and token tests are separate from these figures.

### Route decisions

The 83 earlier projections became 92. Review gained fork, absolute and relative pin, skewer, discovered and double check, promotion, underpromotion and en passant. Summary gained endgame transition. Distant opposition remains available to Analyse only. Of the 68 previously lacking a dedicated staging reference, 42 now have real-bank pairs, 25 remain unpaired and one lost its inappropriate Review projection. Eleven of the 15 referenced projections and all ten additions have new pairs too. There are 68 pairs for 63 allowlisted routes. Several distinct mechanisms share the complete explanation route.

| Remaining projections without a direct staged use | Reason to keep the fallback |
| --- | --- |
| X-ray, intermediate check, interference, decoy | The complete conditional explanation carries the blocker, preceding capture or lost duty and payoff. Standalone fragments lack a separate verified use. Decoy is tested in preview. |
| Material offer | The recorded ray and recovery already explain acceptance. Adding the offer alone can lose the cause or duplicate it. |
| Defender removal, deflection, square clearance, zwischenzug | Need distinct paired replay and prose checks tying the removed duty or cleared square to a specific payoff. |
| Generic checkmate | Preserve existing finish handling. All 20 named terminal projections have separate two-colour controls. |
| Missed, allowed, prevented | Each needs its own searched counterfactual, actor and tense check. A legal illustration alone is insufficient. |
| Eleven grade reactions | No stand-alone reaction replaces a chess explanation. Grade alone cannot establish a cause. |
| Conversion, gradual advantage, decisive swing, tactical episode | Keep the original chronology and causal detail until the full account survives a paired replacement. |
| Alternative line | The abandoned-defence explanation already checks the same opposing capture and the original rook's recapture. Avoid a second comparison. |

The other 223 contracts have no projection. See the inventory's per-route gate and the manifest's detector requirements. A shared detector can lack a consumer. Blockaded passers, wrong-bishop rook-pawn geometry, distant opposition and partial desperado evidence confer no theoretical result. No new tablebase, network analysis or language service.

## What the runtime protects

* The normal Review, branch, preview and original summary paths accept the same compiled resolver. It indexes by route and voice. Only an explicit build substitutes [the installation module](../pavilion/coach-installation.js). Debug visibility cannot install a resolver.
* Phase 4 rejected every false approval flag even during explicit test compilation. The quarantined path now accepts a valid test-only guard only when pending approval is the sole remaining objection. Production compilation and the approved resolver independently reject test data. The canonical bank stays unchanged.
* Legal replay checks the initial position, full prefix, SAN, UCI, both FENs and roles. Recompute the selected tactical evidence against the current lines before reuse. Cache replay stamps and proof checks by object with content checks. Keep recorded outcomes separate from provisional engine judgments. Exact scope, consumer, voice, chronology, actor, viewer, beneficiary, branch, lifecycle, required atoms and field origins constrain composition. A complete explanation consumes its facts. Incomplete combinations fall back. Existing length and repetition limits stand.
* In the depth-18 control, 11… Nd3+ remains Good at +344 against +417 for Nxg4. The bishop on c5 attacks the knight on g1. Bxd3 accepts the knight and Bxg1 recovers material. Kd1 changes the route. The preview stays conditional. A refuted Nd6+ credits Black after Bxd6. Rf1 versus Ra2 requires legal Rxe3 in both branches and a real recapture in the alternative.
* Comparisons retain exact history and settings, matched finite unbounded non-provisional CP at equal integer depth ≥13, ±50 cp for stronger or weaker and ≤20 cp for near equivalence. Intermediate gaps are unresolved. Repeating an error needs two adverse labels. Preferred needs an unrestricted rank-one matching PV. Weaker stays legacy. Summary uses original readings, depth ≥10 and gap ≤4, expected-score bands, persistence and significant swings, up to two chronological turns and documented endings. A tactical episode or realised answer takes priority over generic prose.
* [Legacy ledger](phase5/legacy.csv) accounts for all 3,457 move/event and 648 summary/voice records. Retain all 278 fields, 1,782 listed approvals and the 1,661 compiled move/event variants with their existing proof and perspective guards. No removals for the 299 proposed mappings, 3,803 compatibility suggestions or three proposed duplicate retirements. The preservation list alone is incomplete. Stored reviews retain original analysis, scores, result, PGN and grading. Rebuild derived explanations from the saved moves and scores. No inspector, transient ledger or rendered candidate is persisted.
* Walkout, return, silence and role-aware actor stay on the seeded legacy path. Only Uninterested can leave at the established 1% per eligible original ply. The departure replaces that ply, the next six are silent and return is at +7 or interrupted by the terminal event. Scrubbing and experiments do not advance this schedule.

## Reproduce the checks

Run from the repository root on Node 24. The two audit paths must be new because the stage command deliberately refuses to overwrite a report. The default build and the preview build write different directories. The benchmark regenerates timing-dependent JSON.

```sh
npm ci --no-fund --no-audit --fetch-retries=1
BANK="$PWD/coach-dialogue/phase5/dialogue-library-v5.json"
D=$(mktemp -d)
npm run openings:build
npm run coach:build
npm run coach:v5:check -- "$BANK"
npm run coach:v5:stage -- "$BANK" "$D/audit.json"
npm run coach:phase5:audit
npm run coach:v5:stage -- "$BANK" "$D/guards.json" docs/phase5/sidecar.json
npm run coach:routes
npm test
npm run build
npm run coach:bench
npm run coach:preview:build
npm run coach:phase5:bench
for i in 1 2 3; do
  BESTMOVE_PLIES=24 node scripts/ledger-benchmark.mjs . "$D/review$i.json" standard fast
  BESTMOVE_COACH=phase5 BESTMOVE_PLIES=24 node scripts/ledger-benchmark.mjs . "$D/staged$i.json" standard fast
done
npm run intelligence:bench -- "$D/review1.json"
for pgn in tests/fixtures/phase5/games/*.pgn; do
  BESTMOVE_PGN="$pgn" node scripts/ledger-benchmark.mjs . "$D/$(basename "$pgn" .pgn).json" standard fast
done
```

The baseline used the same commands available at the handoff, substituting the absolute path to the kit bank. Separate live runs used the ordinary series then the staged series. The paired runs time the engine first, then apply both coaches to those scores. For reproducible text comparisons, use the checked-in frozen readings. A fresh timed engine run may search a different number of nodes.

For a source audit with the original kit extracted at `$KIT`, run the first check in the handoff checkout. Reconstructing the editorial index requires the full writer directory. The archive itself needs no changes.

```sh
python "$KIT/tools/verify_handoff.py" --repo .
cp -R "$KIT/bible" "$D/preflight"
(cd "$D/preflight" && python tools/validate_phase4_bank.py dialogue-library-v5.json --report fresh-preflight.json)
python scripts/phase5-import.py "$KIT/bible"
```

To inspect locally, serve `test-results/coach-test-only` on loopback. Import [nd3.pgn](../tests/fixtures/intelligence/nd3.pgn), select ply 22, switch voices and visit ply 24. Use `?coach-debug=1` to reveal the keyboard-operable inspector. The JSON export includes a bounded selection of chess data, version and digests, claims, sources, chosen IDs, rejections and fallback. It excludes headers, PGN, accounts, URL and preferences. A position may still identify a game. There is no telemetry.

```sh
python -m http.server 8864 --bind 127.0.0.1 -d dist &
ordinary=$!
python -m http.server 8865 --bind 127.0.0.1 -d test-results/coach-test-only &
candidate=$!
# Set CHROME to the local Chromium executable. Wait for both servers.
for port in 8864 8865; do
  url="http://127.0.0.1:$port/"
  flag=""
  if [ "$port" = 8865 ]; then flag=--candidate; fi
  python scripts/intelligence-interface.py --url "$url" --chromium "$CHROME"
  python scripts/review-library-interface.py --url "$url" --chromium "$CHROME" --inspect $flag
  python scripts/tactical-coaching-interface.py --url "$url" --chromium "$CHROME" --inspect $flag
done
kill "$ordinary" "$candidate"
python scripts/phase5-interface.py --chromium "$CHROME"
```

### Verification log

On Linux x86_64, Node 24.24.0, npm 11.21.3 and Python 3.12.16, the final commands above exited 0. The source check, disposable writer validation and read-only crosswalk passed. The handoff and current validators accepted all 4,058. Both opening builds retained 3,865 rows and zero rejections. The handoff had 154 passing tests. The final run had 337 passing, including 183 added checks and no skips. The older 38-item benchmark remains a synthetic regression control. See [measured results](intelligence-benchmarks.md#phase-5) and [per-run data](phase5/measurements.json).

Playwright 1.62.0 and local headless Chromium 158.0.8127.0 exercised 1366, 390 and 320 px. The original three browser suites ran against the base, ordinary and candidate builds. They check board and preview isolation, navigation, both colours, retry, cancellation, exact Resume, local import and provider mocks, saved games and library paging. The candidate checks verify the actual selected components for the recorded recovery in all four voices. The fourth suite switches builds on one origin with the same IndexedDB, compares the saved scorecard, text and IDs and opens a short-mate summary. Branch and preview selection for specific conditional lines is asserted in deterministic pipeline tests. A live engine may choose another PV. Real provider availability, physical mobile devices and assistive technology were not verified.

An early browser launch found an unusable system Chromium wrapper. A separate temporary Chromium executable solved that without repository dependencies. A repeated staging attempt returned exit 1 on an existing output path. A fresh output directory passed. Earlier fixture and browser assertions exposed provisional-score handling and a selector issue that were corrected before the final run. Vite still reports a large main chunk and npm reports the environment proxy warning. Terminal Git push lacked credentials. The connected GitHub workflow checks every uploaded blob and commit tree against local Git, with an expected branch head before updating the development ref.

## Editorial review and rollback

1. Review the actual template, expanded text, guard, claims, voice and two controls for each proposed use. Check the full context against the legacy alternative. Mark unsafe or weaker rows for revision or retention on v4.2. Preserve the original files. Any future revision needs a separate pinned derivative, change reason and fingerprints.
2. [Queue](phase5/queue.csv) entries show the original fingerprint, proposed fingerprint, proposed guard digest and expected `approvalKey` input. These are reproducible checksums, **not authorisations or signatures**. Independent reviewers must record decisions separately. For a reviewed ID, `proposal(id)` computes the prospective in-memory variant with its approval flag, the matching fingerprint and approved guard, and `approvalKey(variant, guard)`. Changing a fixture or protected evidence source invalidates earlier keys. Regenerate the audit and review again.
3. Only after independent approval, supply an external JSON document containing `authorisations` with one `id`, `receipt`, `reviewer` and `date` (YYYY-MM-DD) per approved use and an explicit `allowlist` of reviewed scenario IDs. A receipt must match the independently reviewed key. The process relies on provenance of that document. The hashes cannot authenticate a person. Do not substitute the queue, the writer metadata or the [test allowlist](phase5/allowlist.json).
4. For an independently authorised build, run `node scripts/phase5-build.mjs approved /outside/review.json` after asset generation. The isolated output is `test-results/coach-approved`. Missing or stale receipts fail closed. No such real approvals or positive production build were created. Review the resulting artifact and rerun the pipeline, browser and performance checks for that exact subset. Jayden's explicit separate activation and release direction is still required.
5. For a test rollback, copy the test allowlist to a new local file, remove a route, and run `node scripts/phase5-build.mjs test-only /tmp/routes.json`. Use `{"allowlist":[]}` for no routes. For a complete rollback serve a fresh `npm run build` output from `dist` and reload the page. No cache or database deletion is needed. Disabled routes, empty lists and no injection are tested across recorded, preview, branch and summary consumers. The saved-review browser test compares real builds. Never copy the test directory over the ordinary site.
