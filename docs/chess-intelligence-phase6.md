# Phase 6 · The Coaching Renaissance

12 December 2026 AEDT · development/chess-intelligence

Started at `84e51c16d1d268ae06be7368b03637f3ab2961f9` in a clean checkout, 11 ahead of main and zero behind. The fetched development head matched the handoff. [Implementation](https://github.com/affluendo1/FiveDragons/commit/1a504505d43d027fccecb782e582a3e15408e5af) has tree `e618196043c3fc7603d1425a71321f92c99c28d3`. The following documentation commit adds measurements and this report. No version change or publication. The canonical bank SHA-256 remains `0c921c279fac3979ca40fe46ad4a4ce3c1a2d681280c9006ffd5c3a1f9fc87ca`. The [original assets and provenance](chess-intelligence-phase5.md) are unchanged.

## Using Review

The action bar has Show line, Explain and Next. Next becomes Finish at the end. During either demonstration it becomes Return. Select the active action again, press Escape or use Return to restore the recorded position. Switching demonstrations always starts at the same reviewed decision. The last frame stays on screen. With reduced motion a played line goes to its end. Explain keeps the teaching position and static arrows. The old status row is gone.

Play on the visible board to try a continuation for either side. To replace a move, step back one ply and make a different move. A branch started in a demonstration takes the displayed prefix. Resume restores the recorded anchor and the original demonstration step. The recorded River remains the source of the cursor, history, grade, result and report. Navigation invalidates the frame. The timer checks owner, mode, ply and presentation identity before drawing. Changes to settings stop playback. Voice or viewer changes refresh the explanation.

New Review waits for the completed report's existing save, retries a failed save, writes the original cursor and pane, then returns to the library. A storage failure asks whether to leave and lets the player cancel and retry. An unfinished unsaved review requires explicit confirmation to leave. Review identity and payload format are unchanged. Session-only demonstrations, diagnostic output and selection history are excluded.

## Evidence and selection

[Explain](../pavilion/coach-explain.js) reads the same facts and rooted planner as ordinary Review. It checks the selected SAN, FEN chain and legal moves. The [observation adapter](../pavilion/coach-observe.js) compares contacts and positional features on the two legal boards. A pinned piece can geometrically cover a square without a legal recapture. The adapter reports support without promising a capture. A material transition uses the existing phase rule and four recorded endgame positions. No new searches, network generation, clock inference or saved analysis changes.

Recorded continuations are replayed from the original decision. An engine illustration is qualified. The stronger comparison requires matching, unrestricted, finite unbounded CP lines at the same integer depth of at least 13, first rank and a gap of at least 50 cp. If those fields are absent a legal reply can still be illustrated without ranking it. Static explanations draw up to two relationships checked against the board after the move. Subsequent frames show the next legal move from that frame. The original move's classification stays in the callout.

Explain is an explicit read-only request, including during Uninterested silence. It answers without advancing or rerolling the schedule. The ordinary return and terminal handlers remain separate. The default build uses v4.2 with local board explanations. Ordinary selection favours an existing concrete attack, defence or recapture over generic reactions on suitable quiet moves. Independent chronological ledgers prevent recent component reuse across a scrub. They are keyed by report, resolver, voice and view. A new late-game view has a one-time prefix cost.

| Voice | Ordinary components / characters | Explain components / characters |
| --- | --- | --- |
| Enthusiastic | 3 / 285 | 4 / 445 |
| Analytical | 4 / 345 | 5 / 510 |
| Uninterested | 2 / 155 | 3 / 235 |
| Uninterested but Interested | 3 / 250 | 4 / 390 |

These are composition ceilings with opening-name allowance. Optional board sentences are appended only if they fit. Complete legacy and terminal accounts are preserved. No SAN is clipped. Observed maxima were 272 and 311 characters. The longest analytical budget leaves room for explicit checks, two pieces, a reply and the payoff. The ordinary slot order and summary ceiling are unchanged.

## Bank audit

All 4,058 variants validate. [Routing](coach-v5-routing.json) now covers 105 of 315 contracts. The [delta](../coach-dialogue/v5-phase5-to-phase6-delta.json) details 13 new projections and eight adjustments. No manifest, schema, quota or authoring field changed. The compiler accepts an optional ordinary or explain restriction on Review guards. A role-bound claim can select only that slot. A secondary needs a compatible lead. Opening plus an independent positional change and an exchange plus its concrete effect account for much of the increased composition. Previous selection often had only a primary or a complete tactical fact, and no independently projected supporting claim.

| Disposition | IDs |
| --- | ---: |
| Technical staging only | 814 |
| Need use and fixture review | 1,167 |
| Need bridge, field or slot | 1,410 |
| Need wording review | 39 |
| Preserve specialised v4.2 | 595 |
| Defer consumer | 33 |

[JSON](phase6/audit.json) and [CSV](phase6/audit.csv) contain one decision per ID. [Blockers](phase6/blockers.json) groups overlapping reasons by route, family, voice and slot. [Migration](phase6/migration.csv) tracks immutable fingerprints. A shared detector status alone grants no use. The 814 guards cover 78 routes with 95 distinct fixture keys. There are 68 inherited and 70 additional positive/negative test pairs, including keys exercised in both phases. The [matrix](phase6/matrix.json) separates targeted selection from isolated tests. [Examples](phase6/examples.json), [summaries](phase6/summaries.json) and [benchmarks](intelligence-benchmarks.md#phase-6) distinguish observations on the corpus. The scope is deliberate. No guard was added solely to approach 1,000.

The frozen Nd3+ remains Good at +344 against +417 for Nxg4 at depth 18. The Uninterested Phase 5 selection described the bishop and recovery. Explain now adds the checking knight on d3 and king on e1. The recorded Bxg1 can refer to 11… Nd3+ only after the accepted offer. A Kd1 deviation prevents that attribution. The [writing handoff](../coach-dialogue/phase6-writing-handoff.md) covers remaining awkward central-control language, vocabulary flags and a proposed dovetail correction. No human reviews or receipts were created.

## Reproduce and roll back

Use Node 24 with the repository lockfile. From the repository root run the following commands. The audit regenerates proof references after any dependency change. Keep the historical Phase 5 archive intact.

```sh
npm ci
npm run coach:v5:check -- "$PWD/coach-dialogue/phase5/dialogue-library-v5.json"
npm run coach:routes
npm run coach:phase6:audit
npm run coach:v5:stage -- "$PWD/coach-dialogue/phase5/dialogue-library-v5.json" "$(mktemp -d)/report.json" docs/phase6/sidecar.json
npm test
npm run build
npm run coach:preview:build
npm run coach:phase6:bench
```

The default output is dist. Serve test-results/coach-test-only on loopback for the candidate. The existing diagnostic query `?coach-debug=1` only makes the inspector visible. Verify context, legal path, claims, scopes, component order, fallback and demonstration. The position may identify a game. No headers or PGNs are exported.

Every [queue](phase6/queue.csv) decision is pending. Check the [guard](phase6/sidecar.json), wording and both fixture references individually. Approval requires the exact independent per-ID reviewer, date and receipt against the proposed derivative and approved guard. Only after separate authorisation use `node scripts/phase5-build.mjs approved decisions.json` with arrays `authorisations` (id, reviewer, date, receipt) and `allowlist`. This creates a separate output directory. The [test allowlist](phase6/allowlist.json) has no approval authority. To remove one test route pass a reduced allowlist file to `node scripts/phase5-build.mjs test-only subset.json`. An empty array disables every candidate. Rebuild with `npm run build` and serve dist for the full default rollback. Saved games need no migration.

## Verification record

On 12 December 2026 AEDT, Node 24.24.0 and npm 11.21.3 ran the existing lockfile installation. The initial test run passed 337 tests. The final run passed 485 with zero failures or skips. Validation, audit, production-mode stage with the technical sidecar, routing check, default build, candidate build and Phase 6 benchmark exited zero. The compiler reported 4,058 structurally valid and zero production-compiled components. Initial development runs exposed a countercheck that also ended in insufficient material, a displaced isolation fixture, a missing bishop square and repeated detailed components. Corrected the fixtures, the ordering and the rendering, then reran the affected suites.

The final browser commands all exited zero with Python Playwright and local Chromium. Serve each directory using `python -m http.server 8852 --bind 127.0.0.1 --directory dist` or substitute the candidate directory. Use the same origin for the separate rollback script, which supplies its own server. Run from another shell with CHROMIUM set to the browser executable. Add `--candidate` to the three commands using `--inspect` on the test build.

```sh
python scripts/intelligence-interface.py --url http://127.0.0.1:8852/ --chromium "$CHROMIUM"
python scripts/review-library-interface.py --url http://127.0.0.1:8852/ --chromium "$CHROMIUM" --inspect
python scripts/tactical-coaching-interface.py --url http://127.0.0.1:8852/ --chromium "$CHROMIUM" --inspect
python scripts/phase6-interface.py --url http://127.0.0.1:8852/ --chromium "$CHROMIUM" --inspect
python scripts/phase5-interface.py --chromium "$CHROMIUM"
```

Both builds passed the four interface suites at 1366, 390 and 320 CSS pixels. The final suite checks shared-origin saved-game rollback and the actual mate summary. The new tests cover direct switching, double toggles, keyboard and reduced motion, final move, voice changes, exact cursor restoration, failed IndexedDB write, cancellation and retry without duplicates. The library suite covers direct play, both colours, Resume and stale branch cancellation. The 320 px library run restored in 111 ms default and 107 ms staged. These are individual emulated runs. Live provider reliability, other browser engines and physical devices were not verified. The provider tests use mocked responses.
