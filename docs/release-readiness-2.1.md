# BestMove Chess 2.1 release-readiness ledger

## 14 December 2026 · RELEASED AND VERIFIED

[BestMove Chess 2.1.0 — The Connected Coach](https://affluendo1.github.io/FiveDragons/) is live. [PR #1](https://github.com/affluendo1/FiveDragons/pull/1) merged the validated development revision [`f2860d735399c97fbb5c6b72b8613f5dfe99998f`](https://github.com/affluendo1/FiveDragons/commit/f2860d735399c97fbb5c6b72b8613f5dfe99998f) into main at [`5b46228f9aed40c48ed4705903ab0e9c89db0226`](https://github.com/affluendo1/FiveDragons/commit/5b46228f9aed40c48ed4705903ab0e9c89db0226). Both trees equal `4c9d527885bdd235d63564d81774d07bcbe92cae`. The [production workflow](https://github.com/affluendo1/FiveDragons/actions/runs/49200008042) completed build, Pages deployment and stable release successfully. [v2.1.0](https://github.com/affluendo1/FiveDragons/releases/tag/v2.1.0) points to that main commit. This post-deployment record is a documentation-only follow-up on development.

The public page displayed 2.1.0. The HTML, entry JavaScript, CSS, openings, Stockfish Lite 18 worker and WASM matched the protected build byte for byte over HTTPS. Live Chromium checks used the workspace proxy. Chromium did not trust its local certificate, so the isolated sessions used Playwright's HTTPS error override and the asset comparison used certificate-verified curl separately.

- [Public Game Review captures](release/published-2.1-smoke.json.gz) cover all four personalities over 160 plies with Quick, Balanced and Deep, White, Black and neutral views, explicit Explain on all 160 turns, 6 silent ordinary turns, branch return and saved restoration. 75 ordinary cards and 57 Explain cards matched the authenticated catalogue and row fingerprints. The ordinary total includes 20 Defend the Priest acknowledgements. The comparison at ply 24 correctly showed the bishop taking the knight.
- Live Analyse, Spectrum, Tactics, Play, review, branch clocks, viewport transitions, PGN import/export, reanalysis and library checks passed. All three tested desktop sizes kept board bounds unchanged with zero page scroll. The first three Deep Spectrum moves appeared at 8.175 seconds from page navigation through the proxy and all 20 at 8.296 seconds, followed by deeper refinement. These timings include network loading and represent one run. Rapid style toggles cancelled some in-flight outline image requests. All 12 deployed SVGs were fetched separately and matched the release files.
- The [2.0.0 tag](https://github.com/affluendo1/FiveDragons/releases/tag/v2.0.0) still resolves to the tested recovery commit. Retain the limitations below and the [2.2 scope](ROADMAP-2.2.md).

## 14 December 2026 · Approved production build

**Local production validation passed.** The [release pull request](https://github.com/affluendo1/FiveDragons/pull/1) and [Pages workflow](https://github.com/affluendo1/FiveDragons/actions/workflows/four-winds.yml) track publication. This section supersedes the earlier review checkpoints below.

- [Tested production implementation](https://github.com/affluendo1/FiveDragons/commit/d262d0c6346efd5b715ccd514e6bde6178c37adb) at `d262d0c6346efd5b715ccd514e6bde6178c37adb`. Catalogue `25007d119399acae51550f9f2d3360ce6a8819956f55ec73283cdc42379807f5`.
- [Owner authentication](https://github.com/affluendo1/FiveDragons/pull/1#issuecomment-7682229445) confirms the separate ChatGPT (GPT-6.2) editorial review dated 14 December 2026 in Melbourne. The [decision record](../release/connected-coach-2.1/REVIEW-RECORD.md) covers the precise reduction to 872 IDs and 882 uses. Eight IDs were excluded and eight retained use fingerprints changed only through removal of reciprocal links. No wording, classification guard or proof profile changed.
- The protected build installs 535 ordinary, 309 Explain and 28 experimental IDs across 48 profiles. 79 of the 80 Defend the Priest lines are eligible. The [review details](bible51-conversational-approval.md) identify the frozen source, receipts and historical exclusions. The two visible version labels now match the package. Diagnostic switches are confined to the development server.
- [Grading 5.1](release/connected-grading-5.1.md) retains the verified forced king decoy for Brilliant, the discovered double attack for Great and the already-lost guard for Catastrophe. The previous 879-input direct comparison changed five Catastrophes to Blunders. No new population-level claim is made.
- Linux, Node 24.24.0 and Chromium 158. `npm test` passed 1,051 tests with no skips or failures in 23.99 s. Stale permission, earlier catalogue, duplicate and old-policy tests passed. `npm run build:release` and the clean `npm ci` plus `GITHUB_ACTIONS=true GITHUB_REF=refs/heads/main npm run build` produced byte-identical directories. Both passed `node scripts/connected-artifact.mjs`. Entry asset `index-DEbktmbj.js` SHA-256 `1d266c4ab0b85c00ed145c3f67ff8ca58de1bbd75347b5c44b6a037bcb1eaf07`. Vite warned about chunk size.
- Served the protected files under `/FiveDragons/`. The release, importer, review-library, intelligence, connected-analysis and connected-review interface suites passed. Three desktop sizes held the board fixed with page scroll zero. One Deep Spectrum run showed three results at 504 ms and 20 at 596 ms while refining. Mobile widths 390 and 320 are emulation.
- `connected-editorial-interface.py --production` covered 160 plies, four voices, three perspectives and all three review modes, with explicit Explain during silence, experimental return, the ply 24 bishop recapture and saved restoration. 82 authored ordinary cards included 19 acknowledgements, plus 65 authored Explain cards. Quick, Balanced, Deep and Quick engine times were 5.27, 14.03, 24.03 and 4.07 seconds. Restoration took 368–873 ms. [Actual renders and audit results](release/production-2.1-verification.json.gz) are gzip-compressed JSON.
- The reduced selector audit across frozen, disjoint and historical games measured 8,056 supported ordinary propositions, 1,106 other observations, 697 acknowledgements, 29 uncertainties, 99 silent and 33 absence turns. The first three cohorts used 78 distinct acknowledgements. No notation or authored pair mismatch was detected. Explain was accessible on all 10,020 turns with 9,996 supported facts. Capablanca–Tartakower plies 96 and 98 still disclose limits. 768 grade causes remained unverified. These numbers measure availability. Independent educational quality, additional coverage, real iOS, Android, Safari, assistive technology and the remaining provider, clock and research scope are tracked in [2.2](ROADMAP-2.2.md).
- [Recovery](release-2.1-publication.md) to `5087eb865561c2da293573866842a80b03fe198c` preserved the original 1,509-component policy. `connected-rollback-interface.py` reopened a production 2.1 save under 2.0, required reanalysis for incompatible grades and exported the annotated PGN byte for byte.

## Historical checkpoints before authentication

The checked development starting point was `354d404e5c3aab791eb49e24cd2ec266e61fc5b2`. Main was `5087eb865561c2da293573866842a80b03fe198c` and planning was `994679cd5683fde4e8915c0f55bc36f644baf389`. The Candidate.3 and Candidate.4 archives were added at `3f990e0d26af0a7e7cb2cb47e795ca4dd05981b6`. The 2.0 publication and rollback record remains authoritative for 2.0. [Roadmap](ROADMAP-2.1.md) · [2.0 release record](release-readiness.md)

## Final amended production decision · 14 December 2026

**RELEASE BLOCKED** pending genuine independent decisions for the amended inventory and protected production verification. Owner authorisation to merge and deploy remains valid once those gates pass. No 2.1 production artefact, main merge, release tag, deployment run or live 2.1 verification exists. The previous approved main remains `5087eb865561c2da293573866842a80b03fe198c` with 1,509 approved components.

| Item | Current result |
| --- | --- |
| Reconciled starting point | Clean development branch at `2ea079c22d8692f0d68eb824484c24f8453248e8`. The historical 2.1 roadmap and archive remain intact. |
| Tested development implementation | [df0f390b4278ad186a13f0f9e676d30ea6914bf1](https://github.com/affluendo1/FiveDragons/commit/df0f390b4278ad186a13f0f9e676d30ea6914bf1) |
| Release identity | `edfd3c952a66d0440bb50479563f02c96ad93deba251b7b44ee2673dfaaf7df6` proposed. **0 approved, 0 activated** for 2.1. |
| Review JSON | `0f5d08be370a02e626e58d077fc65f7e9c4cc393df24bd239de3118ba5baeb4b` from `node scripts/bible51-release.mjs` |
| Inventory | 880 distinct IDs across 48 guarded profiles and 890 associations. 541 ordinary including 80 Defend the Priest and one new bishop line, 311 Explain and 28 experimental. The 799 frozen rows retain their original wording. The other 1,634 frozen rows stay archived. |
| Independent review | The owner accepted the targeted punctuation, bishop and king resolutions. The designated separate ChatGPT editorial reviewer must decide all amended uses. The earlier inspection granted no receipts. [Exact requirements](bible51-conversational-approval.md) |
| Grading | [5.1-connected-resources](release/connected-grading-5.1.md) runs on development. It adds a verified forced king decoy and significant discovered double attack, and excludes already lost baselines from Catastrophe. 879 paired direct decisions, 18 comparative Full reference rows and 42 targeted Full results. Rare-grade human adjudication and population precision remain unmeasured. |
| Scope | Connected ordinary and Explain, protected silence, deterministic voices, historical and tactical proofs, bounded engine searches, progressive Spectrum, fixed desktop board, annotated clocks, saved reviews, variations and core Analyse, Play, library and PGN flows stay in 2.1. See the [2.2 roadmap](ROADMAP-2.2.md) for the remaining research, provider, Spectate, clock, platform, authentication and dependency work. |

### Coaching and browser evidence

[Runtime captures and per-profile totals](release/bible51-amended-runtime.json) come from the isolated development selector and Chromium. The first three cohorts contain 10,020 decisions. The separate sensitivity set includes a known comparative fixture. “Supported ordinary” counts authored or typed propositions, and “other” counts remaining delivered prose without that attribution. Acknowledgements are excluded from both. These metrics do not establish independent meaningful coverage.

| Corpus | Eligible | Supported ordinary | Other | Defend the Priest | Uncertainty | Silence / absence | Explain facts / turns | Grade cause unverified |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Frozen | 5,436 | 4,590 | 593 | 224 | 29 | 63 / 21 | 5,520 / 5,520 | 372 |
| Disjoint | 2,616 | 2,035 | 280 | 301 | 0 | 36 / 12 | 2,664 / 2,664 | 324 |
| Historical | 1,836 | 1,431 | 233 | 172 | 0 | 0 / 0 | 1,812 / 1,836 | 72 |
| Sensitivity | 504 | 419 | 35 | 50 | 0 | 18 / 6 | 528 / 528 | 120 |

Across the first three cohorts 697 acknowledgements used 79 distinct new IDs. Isolated legal fixture tests rendered all 80 under all three views. Zero notation detections or mismatched authored pairs. The 9,996 supported Explain turns still leave Capablanca–Tartakower plies 96 and 98 with honest limitations in all 12 configurations. The audit still counts 3,484 repeated ordinary and Explain fallback pairs in the three cohorts. Further variation, unsupported grade causes and independently assessed meaning remain 2.2 work. Explicit Explain remained available during all 99 ordinary silent turns in those cohorts.

Four Chromium 158 preview sessions covered all 40 comparative plies in each voice, White, Black and neutral lenses, Quick, Balanced and Deep, branch return and saved restoration. The 160 review steps included 78 authored ordinary cards, 20 of those acknowledgements, and 61 authored explanations. Engine review times were 4.53, 13.35, 23.41 and 4.57 seconds in run order. Restores took 306–389 ms with no fresh searches. The renderer audit p95 was 1.66–2.61 ms across the three main cohorts. These are local samples only.

### Final engineering verification and recovery

- Node 24.24.0 on Linux. `npm test` passed 1,048 tests with zero failures or skips in 16.10 seconds of test runner time. 61 focused proof, release and integration tests passed separately. The frozen inspector independently yielded 139 eligible, 2,294 quarantined, zero rejected. The board verifier extracted 126 historical fixture pairs and passed 17 comparative checks.
- Ran `node scripts/connected-reference.mjs` with and without `--amendments`, the calibration harness on both comparison sets, and `node scripts/connected-editorial-audit.mjs` on all four cohorts. The [grading record](release/connected-grading-5.1.md) includes score provenance, historical controls, limitations and reproduction.
- `npm run build` passed with a bundle-size warning. The development build contained the new grading version, zero proposed candidate IDs and no unapproved preview label or endpoint. Both `npm run build:release` and `GITHUB_ACTIONS=true GITHUB_REF=refs/heads/main npm run build` rejected the missing or stale Connected Coach package. No protected artefact can be smoke-tested yet.
- All six compiled-development Chromium suites passed using `scripts/{release,importer,review-library,intelligence,connected-analysis,connected-review}-interface.py`. Mocked Home and provider error screens plus authored review passed on Vite. Physical iOS and Android, Safari, assistive technologies and real provider-origin reachability remain unverified.
- The initial 1024×600 review check intermittently caught a 354×336 board. Reserving the arrow legend and enforcing a square frame passed three consecutive targeted reruns plus the final suite. Deep Spectrum first showed three moves at 577 ms and all 20 at 695 ms, then refined further. The board remained fixed through tactics with zero page scroll at 1366×768, 1024×600 and 900×550.
- The previous direct snapshot rollback check failed as expected on the changed grading version. The revised `scripts/connected-rollback-interface.py` verified that approved 2.0 detects the model change, reanalyses the saved game and exports the exact original clock-annotated PGN. A protected 2.1 artefact still needs the same [recovery and publication checks](release-2.1-publication.md).

## Superseded scope and review packet · 14 December 2026

**RELEASE BLOCKED — independent editorial approval pending.** The owner froze the revised Connected Coach scope and authorised merging and deployment after the exact independent review and protected production validation pass. The owner designated their separate ChatGPT editorial review agent. The retrieved repository branches, pull requests and saved-file search yielded no 2.1 approval receipts. The tracked policy still holds the 2.0 approvals. Approved and activated 2.1 templates **0**. No main merge, 2.1 production deployment or 2.1 live-site verification took place.

### Scope and accepted limitations

- 2.1 includes Bible 5.1 Conversational.1 under the approved compiler, connected ordinary and Explain reasoning, four local deterministic personalities, significance-sensitive delivery, protected ordinary silence and explicit Explain, tactical and positional evidence, recorded history and branch tracking, improved search reliability, progressive Spectrum and desktop board stability, experimental moves, annotated historical PGN clocks, compatible saved reviews and cache reuse, and the existing core Analyse, Play, library and PGN workflows.
- The owner retained the validated 2.0 grading policies and moved broader Great, Catastrophe and Miss calibration and accuracy and performance-estimation research to 2.2. Comprehensive public profiles and player discovery, origin and provider checks, passive Spectate, following and notifications, advanced derived clocks, coaching intelligence and coverage expansion, and additional physical device and accessibility testing also move to 2.2. Existing supported provider imports, guest access, manual PGN, and recorded elapsed and remaining clock values stay within 2.1. [2.2 roadmap](ROADMAP-2.2.md) · [Original 2.1 plan](ROADMAP-2.1.md)
- Explain must remain accessible for reviewable moves, with accurate evidence, protected voice behaviour, no algebraic notation in ordinary dialogue, and a clear limitation where the exact cause cannot be verified. The prior 95% independently assessed meaningful ordinary target for representative game-disjoint datasets and universal independently verified meaningful Explain are now 2.2 evaluation goals. The 2.1 requirement still excludes known serious factual or misleading authored lines.
- The audited Explain fact total is **9,996 / 10,020 (99.76%)** across the three datasets below. Ordinary delivery remains **95.3% / 88.5% / 90.6%**. These measure delivered lines and supporting facts. Independent educational effectiveness remains unmeasured. Comparative ply 24 still passes the bishop-recapture regression. At Capablanca–Tartakower plies 96 and 98, the rook stays on the same open file and the available evidence still fails to establish a useful move-specific reason. The honest limitation is retained and the transferable quiet-rook proof problem moves to 2.2.

### Exact editorial handoff and publication steps

| Item | Verified state |
| --- | --- |
| Implementation | `6d93c4b984e6e480faa3dfa9434834f8a6cba823` |
| Reconciled development starting point | `29777d70e4db032a1e89e045f65c3025bba0c061` |
| Production main and previous approved rollback | `5087eb865561c2da293573866842a80b03fe198c` |
| Proposal | 799 IDs, 460 ordinary, 311 Explain and 28 experimental, across 47 proof profiles. 1,634 other archive rows remain outside the proposal. |
| Exact catalogue SHA-256 | `3de8c1cdef37898435bd4657344ff78ec9a24d1096b3a7e74d95069badf5bd04` |
| Exact review JSON SHA-256 | `3ca33a29b7822e8ee0158fe34f160170a538f0979a72b4fe8a19b9213cacc35f` |
| Delivered review ZIP SHA-256 | `f0247ef1f1bf3cf83c88ec67bfeceea4a57f9fc8a76bd4a6c6a4be9b5bde8c14`. The ZIP checks all file hashes and covers 809 row-to-profile associations and 180 fixture identifiers. |
| Independent review | Provide the designated agent with the ZIP. Obtain the attributable approve, exclude or hold decisions and authenticate them through repository review. Record exact row and permitted-use receipts only from that review. |
| Protected build | The local explicit release build and the Pages-mode guard both rejected the missing 2.1 approval package. The development build remains separate. |
| Production | After receipt installation, validate and serve the protected artefact, then merge to main, monitor the deployment and review the actual published site. The owner has already authorised publication after the gates pass. [Publication and rollback runbook](release-2.1-publication.md) |

The designated reviewer's decisions are the outstanding approval. Validate the resulting protected artefact before publication. The 2.2 deferrals are settled. [Independent review instructions](bible51-conversational-approval.md)

### Final pre-approval verification

On Node 24 and Linux Chromium 158, the current development source passed **1,040 tests with zero failures or skips**. The development bundle built successfully, and the compiled assets excluded the unapproved exchange marker and preview label and endpoint. All 23 targeted editorial, integration and release-guard tests passed. Six Chromium smoke suites passed on the development bundle, including review and variation navigation, progressive Spectrum, desktop board stability, library restoration, PGN and opening flows. The existing recorded ten-session, 420-ply coaching assessment remains the most recent full authored browser audit because this closure changes documentation only. The approved 2.0.0 build again reopened a saved 2.1 review and exported its annotated PGN byte-for-byte. Approved 2.1 browser and deployment smoke are pending. Physical mobile, Safari and assistive-technology verification belong to the 2.2 scope.

## 13 December development checkpoint and earlier gate decision (historical)

**RELEASE BLOCKED · 13 December 2026.** The owner has authorised the main merge and deployment once the mandatory gates pass. That publication authorisation does not supply independent editorial receipts or settle the proposed scope deferrals. Final implementation [`6d93c4b984e6e480faa3dfa9434834f8a6cba823`](https://github.com/affluendo1/FiveDragons/commit/6d93c4b984e6e480faa3dfa9434834f8a6cba823) is on `development/connected-coach-2.1`. Main remains `5087eb865561c2da293573866842a80b03fe198c`. No production workflow was triggered for 2.1.0.

### Fixed and verified

- Corrected the comparative ply 24 fallback. The current bishop is the recapturing piece. The preceding knight is named only as a prior capture. Explain identifies what the bishop's capture answers and checks whether White can take back immediately. The four-capture material account stays scoped to its separate recorded endpoint. Regression tests cover all four voices, all three perspectives, and recorded and experimental use through both authored and fallback rendering. An unrelated predecessor cannot establish a recapture.
- Added replay-backed facts for rook access, bishop development and cover, king steps and pawn cover, and a legal flank-pawn advance. Every previously unresolved frozen or disjoint position now has a supported fact. Explain separates those facts from unverified grade causes and can give the specific legal queen capture, mating reply, or kinds of reply to check. The selected local explanations keep the board on the played position.
- Preserved Conversational.1 wording, archive and exchange hash `6cba366fc012702e53e076e2a9ff3f5190a99466eacfbdb06f7f2a0e4de10836`, matrix `dd462d62ca0c7cfd61d04027c3082c4bbb570fb7854553b1300a10768a5c7c06`, protected absence schedule, capability revision 8 and all 47 authored proof profiles. The 799 proposed rows remain 460 ordinary, 311 Explain and 28 experimental. **Approved and activated in production: zero.**

| Measure | Frozen | Original disjoint | Additional historical games |
| --- | ---: | ---: | ---: |
| Ordinary delivered / eligible, upper bound on meaningful coverage | 5,183 / 5,436 (95.3%) | 2,315 / 2,616 (88.5%) | 1,664 / 1,836 (90.6%) |
| Typed or authored ordinary | 4,580 | 2,033 | 1,431 |
| Uncertainty fallbacks | 253 | 301 | 172 |
| Explain with a supported fact | 5,520 / 5,520 | 2,664 / 2,664 | 1,812 / 1,836 (98.7%) |
| Explain grade cause explicitly unverified | 372 | 324 | 72 |
| Exact repeats where both cards used fallback | 1,786 | 1,102 | 596 |
| Detected notation leaks / authored link mismatches | 0 / 0 | 0 / 0 | 0 / 0 |
| Plain / authored ordinary exclamation marks | 95 / 2 | 35 / 0 | 21 / 0 |

The unverified-cause count now includes typed observations whose classification cause is unverified. It is not comparable directly to the earlier count that only flagged the generic Explain fallback. Supported facts, absence preservation, authorship, repeated wording and grade-cause coverage are separate. Independent educational-quality, factual-claim and voice review are still required. The Node per-card p95 was 1.57 ms frozen, 2.62 ms on the original disjoint set and 1.88 ms on the additional set under the sampled local workload. This does not establish the performance gate across environments.

Two fresh game scores were drawn from [PGN Mentor's New York 1924 event](https://www.pgnmentor.com/events/NewYork1924.pgn) and [Rubinstein archive](https://www.pgnmentor.com/players/Rubinstein.zip). Their 153 plies are game-disjoint from the established cohorts. Stockfish 18 Lite depth 14 replayed the exact roots and every prefix. Score file SHA-256 `8992366a9a344a4874afbc74d705dc7edfa4b7f21b75c5b79594da3faf1b289d`. Three earlier development gaps in this set were used to test general development proofs; this set is an additional engineering check rather than an untouched independent evaluation. The remaining 24 Explain turns reduce to Capablanca–Tartakower plies **96** and **98**. Black's rook slides along the same open file while White's passed pawns remain active. The current proof finds no new capture, pawn support, containment, or verified alternative mechanism worth explaining. Those are unresolved, even though the UI can display an honest limitation.

### Approval and protected build

- Proposed catalogue fingerprint `3de8c1cdef37898435bd4657344ff78ec9a24d1096b3a7e74d95069badf5bd04`. Generated independent review JSON SHA-256 `3ca33a29b7822e8ee0158fe34f160170a538f0979a72b4fe8a19b9213cacc35f`. The fingerprint changed because the implementation it binds changed. No editorial source row was rewritten. The prior proposal stays historical.
- The reviewer must approve each selected row and permitted use under this exact fingerprint, or record specific exclusions and regenerate the proposal. [Review instructions](bible51-conversational-approval.md). Release policy still uses the original 2.0 receipts and correctly rejects the 2.1.0 protected build. No approved 2.1.0 artefact or production website verification exists.
- Fresh exact-source suite passed **1,040 tests, zero failures or skips**. The 2.1.0 development bundle built with `npm run build`. Its compiled assets exclude the unapproved exchange fingerprint, the preview endpoint and the preview label. The separate protected command `node scripts/release-build.mjs release` rejected unapproved input. Intelligence benchmarks passed on the first closure implementation. Independent Full Stockfish comparisons repeated 18 references, 460 frozen and 222 disjoint grading positions. No thresholds changed for Great, Catastrophe, Brilliant, Miss or Forced.

### Browser and rollback evidence

Ten Game Review sessions exercised 420 plies in local Chromium 158. The comparative game ran in Quick, Balanced and Deep with all four personalities and neutral, White and Black viewers, once with authored candidates enabled and once with only fallback delivery. Two Quick reviews exercised the additional Rotlewi–Rubinstein game. Explain was present at all 420 plies. Ply 24 checks verified the bishop on the displayed board and checked that fallback Explain adds the legal recapture detail. The runs preserved Uninterested's six-turn silence, experimental ancestry, return to the saved anchor, and report restoration without new search. [Actual text and rooted evidence](release/bible51-closure-runtime-samples.json)

The comparative fallback now says “Black recaptures White’s knight with the bishop.” Explain identifies the knight that made the previous capture and tells the player there is no immediate recapture. The weaker rook cases both say “The rook changes position. There is no clear tactical or positional consequence in the available evidence.” Those lines count as unresolved, even though visible in the app.

Chromium application regressions, including the preview-gated Profile checks on the development server, covered Analyse, progressive Spectrum, Lines, opening information, review and branch navigation, Play, library, PGN import/export, settings, restored reviews, guest Home and mocked Profile. Desktop board coordinates stayed fixed at 1,366×768, 1,024×600 and 900×550. Spectrum showed three scored moves before all twenty while Lines was still refining. Mobile checks at 390 and 320 CSS pixels were emulated. No physical device, Safari, or assistive-technology pass is claimed.

The previously approved 2.0.0 artefact reopened a review saved by the final development build and exported its annotated PGN byte-for-byte. Restore the 2.0.0 approved source and policy at `5087eb865561c2da293573866842a80b03fe198c`, build with `npm ci && npm run build:release`, and use the established Pages recovery procedure if an authorised production rollback is ever required. Its rapid Spectrum disclosure limitation is recorded below. An approved 2.1.0 artefact is still needed for a full production-to-production rollback rehearsal.

### Remaining mandatory decisions

1. Raise the original disjoint and additional game delivery above the 95% meaningful-ordinary gate and demonstrate actual meaningful coverage with independent readers, or obtain explicit authorisation for a revised ordinary target. Both current delivery upper bounds are below the existing target. Resolve the two additional Explain positions, remaining unverified adverse causes and thin or duplicated fallback explanations without disguising them as covered.
2. Obtain actual independent editorial decisions with exact wording and use fingerprints. Only then update the policy, build and smoke-test the approved 2.1.0 artefact, and run the already-authorised publication workflow.
3. Resolve the proposed release scope. Retain validated 2.0 grading behaviour and defer unverified provider profiles, live Spectate, game following, completion notices and provider-derived elapsed reconstruction unless those specific features are approved for deferral or fully verified. The core guest path, manual PGN and recorded PGN clocks remain in scope. Physical iOS/Android, Safari and assistive-technology testing remain unverified.

### Reproduction

```sh
npm test
npm run build
node scripts/release-build.mjs release
node scripts/bible51-release.mjs > /tmp/bestmove-2.1-independent-review.json
node scripts/phase62-search.mjs --closure-holdout /tmp/bestmove-closure-scores.json
node scripts/connected-editorial-audit.mjs
node scripts/connected-editorial-audit.mjs /tmp/bestmove-holdout.json
node scripts/connected-editorial-audit.mjs /tmp/bestmove-closure-scores.json
node scripts/connected-reference.mjs > /tmp/bestmove-reference.json
node scripts/connected-calibration.mjs /tmp/bestmove-reference.json --holdout /tmp/bestmove-holdout.json
```

## Original Conversational.1 release-candidate validation (historical)

**HOLD · 13 December 2026.** The development branch contains the frozen Conversational.1 baseline and the approval-bound 2.1.0 compiler. The 2.1.0 production build remains gated. The previous Candidate.4 checklist and data below remain historical milestones.

| Gate | Current evidence and disposition |
| --- | --- |
| Exact source and lineage | The supplied archive SHA-256 is `6135fc8b62b4a84821eb5166d3e55d039f48bc0973a8ef2eaeed2dba5a07463b`. Verified 57 outer checksum entries, 52 internal manifest entries, both embedded predecessor archives, source Git pins, all 4,058 canonical migration keys and all 1,710 Candidate.4 IDs. Verified all 2,433 candidate fingerprints, 215 matrix groups, exact placeholder counts, and schema acceptance against the archived contract. Only the three handoff directories were tracked. [Archive](https://github.com/affluendo1/FiveDragons/commit/c888f4ce9d9e55673538ec42f5fee3322de6012f) |
| Static eligibility | Current inspector returned 139 eligible for review, 2,294 quarantined, zero rejected. Authored writing changed 583 rows, including 377 Explain rows. Punctuation stayed at 73 exclamation marks, down from 477 in original Candidate.5. |
| Integrated proof profiles | Registry revision 8 registers 47 branch-specific profiles. The development and proposed production inventory has 799 distinct drafts: 460 ordinary, 28 experimental and 311 Explain. The selector preserves exact fixture groups, row scope, voice, branch and classification, suppresses excited lines on routine plies and on verified outcomes against the viewer, and separately keeps the ordinary silence schedule. New profiles include bishop and pawn support, king activity, connected rooks, forced king moves, double check and checking promotion. |
| Approval and package | Exchange SHA-256 `6cba366fc012702e53e076e2a9ff3f5190a99466eacfbdb06f7f2a0e4de10836`. Proposed 2.1.0 catalogue fingerprint `39444b9fd1847866f7958173798f8a3ee65fdced14f4c57211d8613284cc24f1`. None of the 799 uses is approved. Policy rejects missing receipts, duplicates, stale wording, stale permitted uses, and the older approval. The 2.1.0 version and changelog are staged on development. The exact reviewed production bundle is not available. [Independent review packet](bible51-conversational-approval.md) |
| Rollback | Rebuilt the unmodified 2.0.0 release commit `5087eb865561c2da293573866842a80b03fe198c` in a detached worktree with the original approved 1,509 components. No publish action was run. |
| Search and classification | Reproduced 18 Stockfish 18 Full reference rows across six positions and three budgets. Calibration examined 460 frozen positions, 222 game-disjoint positions, and the separate 44-position sensitivity set. Great and Catastrophe experimental rules were not promoted. Retaining the validated 2.0 grading policies for this release remains an explicit scope decision. The browser mode tests are coverage checks and do not provide device-wide performance or accuracy estimates. |
| Home, Profile and Spectate | Mock-provider and guest browser regressions were exercised separately from real provider calls. In this environment the latest public endpoint probes returned a timeout for Lichess profile, HTTP 404 for Lichess completed-game listing and HTTP 403 for Chess.com profile. Keep provider features gated until verified from the intended origin or obtain an explicit approved deferral. Propose deferring unsupported live feeds, following and notices until provider-supported delivery, confirmed game completion, delay/fair-play rules and notification consent are verifiable. |
| Historical clocks | Existing remaining and elapsed PGN annotations and staged/increment metadata stay separate from Play. Clock differences do not establish elapsed time without a validated provider and stage contract. Proposed deferral of provider-specific elapsed reconstruction. |

The development preview uses `BESTMOVE_EDITORIAL_PREVIEW=1 npm run dev` and `?coach-language=bible51`. Deployment builds require the authorised install path. The ordinary bundle build succeeded and contains neither the unapproved packet nor its preview endpoint and label.

### Measured dialogue and Explain

| Measure | Frozen 14 games | Disjoint four games |
| --- | ---: | ---: |
| Eligible ordinary decisions | 5,436 | 2,616 |
| Delivered ordinary lines, upper bound on meaningful coverage | 5,114 (94.1%) | 2,243 (85.7%) |
| Typed or authored ordinary lines | 4,445 (81.8%) | 1,928 (73.7%) |
| Uncertainty fallbacks | 322 (5.9%) | 373 (14.3%) |
| Authored ordinary uses | 2,177 | 333 |
| Authored Explain uses | 2,262 | 345 |
| Explain with a supported fact | 5,424 / 5,520 (98.3%) | 2,616 / 2,664 (98.2%) |
| Explain unresolved | 96 turns across 8 positions | 48 turns across 4 positions |
| Protected silent and absence decisions | 84 | 48 |
| Exact plus recent near repeats within authored sessions | 125 + 32 | 18 + 0 |
| Ordinary exclamation marks, all delivery / authored only | 103 / 2 | 36 / 0 |
| Detected notation leaks and authored link mismatches | 0 / 0 | 0 / 0 |
| Matched-window Node renderer median / p95 | 0.25 / 0.92 ms | 0.19 / 1.40 ms |

The audit separates a concrete fact from independent review of its value or the reason for the grade. It identified 216 frozen and 228 disjoint Explain decisions with a fallback fact and an explicitly unverified adverse-grade cause. The two original cohorts retain 12 unresolved positions. The current 44-position sensitivity set had a supported fact on 528 of 528 decisions, including 72 with unverified grade cause. Its 454 delivered ordinary lines out of 504 eligible decisions cannot establish 95% independent holdout coverage.

| Outstanding positions | What still needs evidence |
| --- | --- |
| `phase5/games/opposition` plies 4 and 10 | King sidesteps away from direct opposition. Show the specific access the move preserves or gives up without inferring it from king distance alone. |
| `phase62/complete` plies 48 and 69 | Quiet king approach and rook repositioning. Verify pawn support or containment against the alternative. |
| `analysis-benchmark` plies 74, 95, 97 and 114 | Rook-endgame king step, two lateral responses against a lone passer, and a king step in queen conversion. A grade or proximity alone does not establish the purpose. |
| `analysis-stress` plies 101, 156, 166 and 177 | Quiet king steps and a rook retreat. Compare exact defensive options and stable board threats before attributing a reason. |

No independent human finding establishes a numeric meaningful coverage rate, a general unsupported-claim rate, or voice fidelity. Those assessments remain open. The automated evidence and pair tests cover wrong-board, wrong-branch, viewer, identity, and unsupported-use cases and preserve the comparative bishop recapture at ply 24. The fallback remains eligible only where its claim is supported.

### Current application verification

The implementation snapshot is [`ad9e488f3113fe24430d3cf9767e6f4926762c60`](https://github.com/affluendo1/FiveDragons/commit/ad9e488f3113fe24430d3cf9767e6f4926762c60). The [runtime evidence](release/bible51-conversational-runtime-samples.json) contains actual rendered text, both row and exchange fingerprints, rooted evidence IDs, per-profile delivery counts and all current unresolved audit positions.

| Browser review | Setup | Cold latency | Searches | Saved reopen | Authored ordinary / Explain |
| --- | --- | ---: | ---: | ---: | ---: |
| 40-ply tactical | Quick · Analytical · neutral | 5.72 s | 54 | 0.35 s | 14 / 14 |
| 40-ply tactical | Balanced · Enthusiastic · White | 13.72 s | 60 | 0.39 s | 12 / 14 |
| 40-ply tactical | Deep · Uninterested · Black | 23.75 s | 63 | 0.51 s | 13 / 14 |
| 40-ply tactical | Quick · Uninterested but Interested · neutral | 4.99 s | 54 | 0.45 s | 17 / 17 |
| 74-ply endgame | Quick · Analytical · neutral | 5.04 s | 92 | 0.68 s | 24 / 24 |
| 74-ply endgame | Quick · Uninterested but Interested · neutral | 4.85 s | 92 | 0.66 s | 23 / 23 |
| 33-ply checkmate | Quick · Analytical · neutral | 4.05 s | 41 | 0.27 s | 17 / 17 |
| 33-ply checkmate | Quick · Uninterested but Interested · neutral | 3.94 s | 41 | 0.25 s | 18 / 18 |

All 374 browser plies displayed an Explain card. Six intentional Uninterested silent plies retained explicit Explain, and every restored session reused the report without new searches. The experiment resumed its exact anchor. All recorded authored pairs compared in the browser retained the same proof profile, ordinary ID and evidence identity. The sample tested checkmate, a dead-material draw and a recorded four-capture exchange. Timings are single samples from local Chromium and include engine/runtime overhead.

Current Chromium regression suites passed at desktop and mobile emulated widths for Spectrum, Lines, Tactics, opening information, Analyse, Play, guest Home, mocked Profile, PGN import and export, review navigation, library restores and error recovery. Desktop runs at 1,366×768, 1,024×600 and 900×550 kept the board fixed. Spectrum displayed 3 of 20 moves first and reached 20 while Lines was still refining. The production downgrade rehearsal rebuilt 2.0.0 successfully. Its old browser suite still exhibited the rapid Spectrum disclosure reset when repainting immediately, a regression that passed on 2.1.0. The remaining 2.0 smoke tests passed at all three widths. The approved 2.0.0 browser also reopened a review saved by 2.1.0 at the same origin and re-exported the original annotated PGN byte-for-byte.

### Verification and remaining approval

- Ran fresh `npm test` on Node 24.24.0, 1,036 passed, zero skipped or failed. `npm run build`, the final Vite bundle build, `npm run intelligence:bench`, and the earlier-Bible rehearsal build succeeded. The 2.1.0 release build exited nonzero with “Missing or stale Connected Coach approval package.” The original 2.0.0 approved release build passed the rollback build and saved-review compatibility rehearsal. Reproduce with `python scripts/connected-rollback-interface.py --current dist --rollback /path/to/2.0/dist --chromium /path/to/chromium`.
- Ran the pinned Candidate.5 legal replay verifier and the revision 8 inspector. Reproduced the C4 lineage, independent row hash and schema checks. The supplied fixed-fixture render reports are editorial fixtures; the integrated browser runs use the application selector.
- Run the exact review packet command from the [approval instructions](bible51-conversational-approval.md), `node scripts/connected-editorial-audit.mjs` with the original and disjoint caches, and `node scripts/connected-reference.mjs` plus `node scripts/connected-calibration.mjs` to reproduce the Node evidence. Cohort score fingerprints below remain valid.
- Physical iOS/Android, Safari and assistive-technology testing remain open. The 95% meaningful ordinary gate, unresolved Explain cases and independent factual and editorial assessment remain mandatory. Require an explicit owner decision for any proposed deferral, the exact fingerprint-bound receipts and a successful protected 2.1.0 build before requesting publication authorisation.

## Candidate.4 integration checklist (historical)

- [x] Verify the handoff, exact source pins, guarded pools, IDs, fixture references and ordinary-to-Explain matrix. Keep Candidates 1 through 4 independently available.
- [x] Connect a checked subset to Game Review through an explicitly enabled development server. Bind the authored pair and board demonstration to the same replayed evidence.
- [x] Check all four voices, three perspectives, exact replay and branch ancestry, quiet and tactical positions, saved review restoration, and explicit Explain during ordinary silence.
- [x] Re-run the normal suite, fingerprinted release guard, independent Stockfish references and offline calibration. Track unresolved teaching cases separately from any wording.
- [ ] Complete ordinary meaning and universal Explain gates with independent factual and editorial assessment.
- [ ] Integrate the separately approved production catalogue and validate its final fingerprint and bundle.
- [ ] Confirm provider, physical-device and browser gates or obtain explicit scope disposition.
- [ ] Prepare the 2.1 package version, labels, changelog and rollback receipt against the final approved tree. Bring the verified snapshot to the owner for publication authorisation.

## Candidate.4 roadmap dispositions (historical)

| Requirement | Evidence and status | Release gate |
| --- | --- | --- |
| Phase 0 benchmark and diagnostics | Implemented and tested. The original comparative PGN, rooted diagnostics and 18 independent Full Stockfish reference paths cover three search limits. [Benchmark](roadmap-2.1-benchmark.md) | Broader adjudication remains pending. |
| Phase 1 engine reliability | Implemented and tested for complete comparable rounds, bounded follow-ups, cancellation, direct/child distinctions, cache and saved-review reuse. [Engine design](roadmap-2.1-engine.md) | Median and tail error across devices, more game lengths, repeated mode samples and physical-mobile load remain unvalidated. |
| Phase 2 grading and estimates | Existing validated grading and versioned accuracy/performance remain in use. Great/Catastrophe candidates are independently rerun offline against the frozen and holdout positions. Target counts cannot justify an adoption. Miss, Brilliant and Forced still use the established guards. | New policies require adjudication. Any proposal to defer broader calibration requires explicit acceptance. |
| Phase 3 tactical/positional proof | Implemented and tested for the current 35 development profiles. These cover central occupation and coverage, development, castling, file activity, pins, skewers, discovered moves, exposed defenders, capture, immediate recapture, passed pawns, opposition and several terminal and comparative cases. [Profiles](bible51-capabilities.json) | Unsupported sacrifices, comparative alternatives, many quiet defence routes, and conditional gains still need their own exact fixtures. |
| Bounded transactions | Implemented and tested in Explain for the recorded four-capture interval. Stable capture identity and recorded proof keep the net payoff separate from a single capture. | Catalogue projections for generic, incomplete and counterfactual transactions are pending. |
| Phase 4 meaning and language | Integrated preview and fallback render notation-free across both measured cohorts. Factual scope, voice and ownership have automated controls. [Audit](#coaching-and-explain-benchmark) | Frozen and holdout ordinary delivery remain below 95%. Independent educational-value, factual-language, naturalness and accessibility review is pending. |
| Phase 5 history and contextual delivery | Implemented and tested for exact prefix identity, immediate recapture and continued double queen pressure. Ordinary and Explain use the same rooted evidence ID for a selected pair. [History design](roadmap-2.1-history.md) | Threat recovery, maintained mate, interrupted and restored opportunities and multi-turn authored callbacks remain incomplete. |
| Phase 6 Candidate.4 archive | Implemented and verified. C4 has 1,710 drafts, 301 exact guarded pools and 119 scenarios. All 778 C3 IDs are present. C3's 770 exchange drafts and eight held drafts are retained in the separately verified payload. | All submissions are unapproved. Independent exact-fingerprint editorial decisions remain mandatory. |
| Integrated ordinary and Explain | Tested within the flagged development preview. The current packet exposes linked rows only for explicit proof adapters and eligible contexts. Unrated, adverse and terminal contexts have separate restrictions. | Production approval and summary projection are pending. An independent review must confirm every proposed template use and partial-proof wording. |
| Universal Explain and ordinary silence | Explicit Explain operates on the current recorded or experimental step without advancing the ordinary absence ledger. A narrow board observation is labelled when it cannot explain the grade. | Measurable unresolved positions and missing grade causes remain. Unsupported lines stay out of authored delivery. |
| Determinism, repetition and perspective | Implemented and tested. Chronological authored selections prefer fresh wording, preserve all four voices, and reconstruct under the same game, viewer, branch and package fingerprint. | Near-repeat rates, accessible naming and perceived personality fidelity need independent review across more game types. |
| Review lifecycle and desktop/mobile QA | Chromium browser tests cover early and deep reviews, retention, exact board/ply ownership, cancellation on branch return, play and analysis transitions, clocks and mobile-size rotation. Progressive Spectrum kept the board fixed in the tested layouts. | Physical Android/iOS, Safari, assistive technology and slower-device checks remain untested in this environment. |
| Home and Profile | Guest and mock provider flows tested across three widths. Prior official endpoint probes showed Lichess profile success, Lichess completed-listing HTTP 404 and Chess.com profile HTTP 403 in the available environment. Manual PGN is available in the app. [Provider contract](roadmap-2.1-profiles.md) | Keep provider preview gating until supported production-origin flows pass or the owner explicitly approves a narrower scope. |
| Historical clock import and display | Implemented and tested for PGN remaining and elapsed annotations, staged and increment metadata, precision, invalid inputs, branch boundaries, export and restoration. Active Play owns its own live clocks. | Estimating elapsed from clock differences, provider-specific increment timing and staged clock reconstruction require independently validated provider samples. |
| Spectate, following and notices | Design and fair-play boundary recorded. Completed-game import and post-game review are separate from live analysis. [Spectate design](roadmap-2.1-spectate.md) | Proposed deferral of live feed, following and notices, subject to owner authorisation. Dependencies are supported provider access, verified stream completion and legal public data, delay/fair-play controls, and notification consent. |
| Candidate.5 | Writer handoff is published with exact proof adapter groups, fixture references and release limitations. [Handoff](bible51-integration.md#candidate4-live-development-preview-and-candidate5-handoff) | Candidate.5 delivery and independent import validation are pending. |
| Release artefact and rollback | The development build works and excludes the 5.1 preview inventory. The protected 2.1 build rejects the historical approval. The 2.0 policy, catalogue and workflow remain authoritative for 2.0. | An exact approved package, protected production build, package/review fingerprints, 2.1 version and changelog, rollback dry run and final owner authorisation are required. |

## Candidate.4 coaching and Explain benchmark (historical)

The frozen set contains 14 games. The original disjoint set contains four games and 222 positions generated at Stockfish 18 Lite depth 14. The Node integration audit uses the same compiled packet, game ledger and fallback renderer as the development preview. It measures typed or authored evidence separately from delivered text. Those counts and the labelled board observations require human adjudication before they can be treated as educational quality.

| Measure | Frozen | Disjoint |
| --- | ---: | ---: |
| Eligible ordinary decisions | 5,436 | 2,616 |
| Delivered ordinary lines | 4,956 (91.2%) | 2,171 (83.0%) |
| Uncertainty fallbacks | 480 (8.8%) | 445 (17.0%) |
| Typed or authored ordinary | 4,273 | 1,845 |
| Authored ordinary uses | 2,121 | 333 |
| Authored Explain uses | 2,193 | 336 |
| Explain with an available supported fact | 5,376 / 5,520 | 2,580 / 2,664 |
| Explain unresolved | 144 turns across 12 positions | 84 turns across 7 positions |
| Explicit Explain on ordinary silent turns with a supported fact | 57 | 36 |
| Explain with an unverified adverse-grade cause disclosed | 240 | 228 |
| Authored ordinary-to-Explain link mismatches | 0 | 0 |
| Exact repeats within the authored timeline | 252 | 6 |
| Detected notation leaks in measured coaching text and attached events | 0 | 0 |
| Renderer p50 / p95, local Node with diagnostic metadata | 0.24 / 1.05 ms | 0.19 / 1.38 ms |

Ordinary availability improved from 4,937 to 4,956 frozen and from 2,166 to 2,171 on the disjoint set. These figures are upper bounds on meaningful ordinary coverage. Repetition is measured within each game, voice and viewer. Other notes such as legacy courtroom grading and static authored examples are separate measurements. No independent claim-error or personality-quality rate is available. Authored pairs were verified at their chess proof boundary, including wrong-board negatives, ownership, recorded/experimental source and opposite-mover cases.

Unresolved positions mostly involve quiet piece manoeuvres with unchanged geometric reach and no more important local proof. Examples on the original holdout are `analysis-stress` plies 101, 128, 156, 166, 175, 177 and 184. The audit emits the game, ply, move, grade and reason for every unresolved position. The cases with a concrete board fact and an unresolved grade cause are counted separately.

## Candidate.4 verification commands (historical)

Executed from the repository checkout with Node 24.24.0 and the lockfile dependencies. Chromium 158 exercised both the gated Vite runtime and a served development build. Browser results apply to the local Linux environment.

```sh
npm test
npm run build
npm run intelligence:bench
node scripts/bible51-candidate.mjs coach-dialogue/bible-5.1-candidate.4/dialogue-library-v5.1-candidate.json
node coach-dialogue/bible-5.1-candidate.4/verify-board-fixtures.mjs "$PWD" /tmp/bestmove-c4-boards.json
node scripts/connected-editorial-audit.mjs
node scripts/phase62-search.mjs --language-holdout /tmp/bestmove-holdout.json
node scripts/connected-editorial-audit.mjs /tmp/bestmove-holdout.json
node scripts/connected-language-audit.mjs
node scripts/connected-language-audit.mjs --holdout /tmp/bestmove-holdout.json
node scripts/phase62-search.mjs --rc-holdout /tmp/bestmove-rc-extra.json
node scripts/connected-reference.mjs > /tmp/bestmove-reference.json
node scripts/connected-calibration.mjs /tmp/bestmove-reference.json --holdout /tmp/bestmove-holdout.json
node scripts/connected-calibration.mjs /tmp/bestmove-reference.json --holdout /tmp/bestmove-rc-extra.json
node scripts/release-build.mjs release
```

The release command must reject this tree with “Missing or stale approval package”. The compiled development artefact excludes the preview endpoint and all Candidate.4 text. Production activation requires its own exact approval and normal release compiler. The release-readiness recommendation remains **hold**.

### Browser, engine and release results

| Browser sample on the same 40-ply game | Perspective | Cold review | Searches | Saved reopen | Authored ordinary / Explain |
| --- | --- | ---: | ---: | ---: | ---: |
| Quick · Analytical | Both | 6.14 s | 54 | 0.39 s | 15 / 15 |
| Balanced · Enthusiastic | White | 13.78 s | 60 | 0.42 s | 15 / 15 |
| Deep · Uninterested | Black | 23.35 s | 63 | 0.40 s | 16 / 17 |
| Quick · Uninterested but Interested | Both | 4.46 s | 54 | 0.39 s | 16 / 16 |

Every sample displayed Explain on all 40 plies. All four saved reviews reopened with zero searches. The Uninterested run exercised six ordinary silent plies with explicit Explain available. The test verified ordinary/Explain IDs, perspective, experimental Explain, return to the original card and detected notation. The first browser pass was interrupted by Vite restarting during an edit. The final pass used a stable server and completed all four configurations. These wall-clock samples were collected alongside other local work and are neither speed targets nor paired estimates of improvement.

The browser regression commands passed with widths 1,366, 390 and 320 for navigation, recorded elapsed/remaining clock labels and restoration, mock Home/Profile, importer, library and full application preflight. The separate desktop Spectrum tests kept the board bounds fixed at 1,366×768, 1,024×600 and 900×550, and observed a three-move preview before all 20 legal moves while Lines was still refining. Static checks covered keyboard Analyse, opening explorer, Play, review/experiment, PGN drop/download, reanalysis, deduplication, and a 65-entry saved library. Commands were `scripts/connected-{editorial,review,analysis,home}-interface.py` against the relevant dev server and `scripts/{release,review-library,importer,intelligence}-interface.py` against the served build, with `--chromium` and `--url`. Public account providers were mocked in browser regressions. The last real provider responses are preserved in the preceding [development log](connected-coach-development.md).

The final Node suite passed **1,034 tests**, with zero failures or skips. The development build and intelligence benchmark passed. The on-disk Candidate.4 inspector returned 117 eligible and 1,593 quarantined with zero rejections, and the carried-forward board checker executed 17 comparative legal assertions. Integrated fixtures tested 30 distinct projection families in three perspectives, including result, ancestry, next-step and wrong-position cases. The packet's 35 paired or branch-specific profiles include 560 distinct draft rows before contextual selection. No draft is an approved production use.

The earlier 222-position holdout fingerprint is `f8bcfedb20fe5406bb06dc65c5a2b7631f7a98d05b2063f8828db6df3b723b45`. The additional 44-position set uses exact root, prefix and position fields on the comparative game and Fool's Mate. It is game-disjoint from both language cohorts. The comparative game is a known development fixture, and Fool's Mate shares early positions with the missed-short-mate holdout, so the set is a sensitivity check. Its SHA-256 is `d21e987a5049875c396f52ae4655a0956e03d4f18b0726309ee16d9f658fb8e4`. It delivered 454/504 eligible ordinary decisions, had 50 fallbacks, displayed a supported Explain fact on 528/528 measured turns, and detected zero notation leaks or authored pair mismatches. Seventy-two adverse turns still lacked a verified grade cause there.

The Full Stockfish 18 reference reproduced 18 rows over six exact positions and three limits. Offline calibration retained the earlier one frozen and four original-holdout Catastrophe-to-Blunder trials. The Great witness at the comparative bishop capture again qualified under the three Full reference budgets. The extra depth-14 set provides no positive depth-16 Great calibration claim. No candidate grading policy was promoted.
