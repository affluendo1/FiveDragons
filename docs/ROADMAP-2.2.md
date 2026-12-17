# BestMove Chess 2.2 roadmap

**Planned · 14 December 2026**

The owner moved the work below from the original 2.1 plan to 2.2. The [original 2.1 roadmap](ROADMAP-2.1.md), its design notes and fixtures remain the historical record. The [2.1 release ledger](release-readiness-2.1.md) records the frozen scope and publication status. Implementation of 2.2 is a separate assignment.

## Workstream order

| Priority | Workstream | Dependency |
| --- | --- | --- |
| P0 | Coaching truth, usefulness and coverage | Fix the evidence contracts and reserve untouched review cohorts before extending the catalogue. |
| P0 | Independent classification and estimate calibration | Freeze the shipped policy, engine profiles and review data versions before collecting labels. |
| P1 | Home and public profiles | Verify each provider's supported access at the production origin before exposing its dashboard or discovery controls. |
| P1 | Recorded and derived clocks | Establish time-control and provider semantics before deriving values. |
| P1 | Physical devices and accessibility | Test the shipped 2.1 baseline first. Reuse the same journeys for 2.2 regressions. |
| P2 | Passive Spectate, following and notices | Require a supported feed, read-only fair-play controls and an authoritative completion signal before review preparation or notifications. |

P0 means early 2.2 evidence work, P1 follows its listed prerequisites, and P2 is contingent on external feasibility.

## Approval integrity

The owner explicitly moved these two changes into 2.2. Both depend on the [current review process](bible51-conversational-approval.md), the [compiler](../scripts/bible51-release.mjs) and [stale receipt tests](../tests/bible51-release.test.js).

| Requirement | Current boundary and reason | Work and acceptance | Priority |
| --- | --- | --- | --- |
| Stronger independent reviewer authentication | 2.1 checks reviewer fields and dates and relies on authenticated repository review for identity. The trust infrastructure needs a separate migration. | Define an authorised reviewer roster and attestations. Reject forged, expired, revoked and mismatched identities. Retain original receipts and rehearse rollback. | P0 |
| Comprehensive dependency fingerprinting | The existing identity covers a named implementation list and dependency lock. It does not automatically track every nested import. | Trace production decision dependencies from compiler to renderer. Mutation tests must invalidate stale approvals for indirect semantic changes while excluding unrelated documentation. | P0 |

## Coaching evidence, history and editorial integration

2.1 carries Conversational.1, the existing deterministic proof profiles and limitation messages where an explanation or grade cause cannot be verified. The deferred goals concern wider evidence, catalogue selection and independently measured usefulness. The frozen archive contains 2,433 templates. The reduced 2.1 proposal retains 792 of those IDs and 80 release amendments across 48 profiles. Keep the remaining 1,641 source submissions, including summary material, in their original archive. Keep all 80 Defend the Priest acknowledgements in the amendment source and measure them separately from meaningful coverage. Only 79 remain eligible. Reconsider the [eight exclusions](../release/connected-coach-2.1/REVIEW-RECORD.md) only with corrected evidence or wording, paired counterpart checks and renewed review of the exact uses. [2.1 coaching requirements](ROADMAP-2.1.md) · [Communication design](roadmap-2.1-communication.md) · [Historical evidence design](roadmap-2.1-history.md) · [Archived Conversational.1](../coach-dialogue/bible-5.1-candidate.5-conversational.1) · [Evidence registry](bible51-capabilities.json)

| Original 2.1 requirement | Existing implementation and limitation | 2.2 work and dependency | Acceptance | Priority |
| --- | --- | --- | --- | --- |
| Integrate more valuable Bible 5.1 candidates and guarded tactical and positional profiles | Current adapters cover common moves, tactics, selected endgame ideas and recorded examples. The remainder lacks a reviewed route, grounded arguments or both. | Rank omitted uses by observed gaps. Add exact position and event adapters before proposing any wording. Rebind every approved use to the exact new fingerprint. | A positive and a negative replay for each new guard. Require exact independent approval before activation. | P1 |
| Broader historical connections, maintained and restored tactical opportunities, interrupted tactical sequences | The replay tracks piece identity, exact prefixes, immediate recaptures and some sustained threats. It lacks general recovery and interruption rules. | Track opening, tactical and positional episodes over explicit ply intervals. Define interruption, resumption and expiry using piece identity and unchanged legal obligations. Build on exact branch ownership. | Cover continuity, reversal, interruption, restored opportunity, false attribution, saved review and Resume on recorded and alternate branches. | P1 |
| More comprehensive sacrifice and compensation evidence | Existing logic can show verified offers and recoveries in specific lines. Unanswered offers and unresolved exchanges have limited support. | Model material offered, the legal responses and the verified recovery or compensation interval. Separate proof of an offer from proof of a payoff. | Test accepted, declined, refuted, incomplete and order-sensitive offers. Conditional replies remain visibly conditional. | P1 |
| Generic and counterfactual transactions | The comparative four-capture account has an exact recorded endpoint. The earlier bishop recapture is proved separately. | Generalise transaction boundaries, stable piece identities and immediate recapture accounting. Add validated alternate-branch comparisons after ordinary replay is exact. | Check mixed pieces, moves between captures, partial or interrupted exchanges, off-by-one payoffs and branch leakage. | P1 |
| Stronger alternative-move explanations and adverse-grade cause coverage | Current paired comparisons prove some missed chances, immediate mates and legal captures. Other grades carry a limitation. | Add root- and depth-comparable checks for concrete prevention, safer responses and payoff. Use a conservative uncertainty state when the evaluation and chess cause cannot both be verified. | Label observed versus hypothetical outcomes correctly in prose and on the board. Re-run mismatched-root, stale, capped and insufficient-proof cases. | P0 |
| Remaining quiet-move reasoning and universal independently verified meaningful Explain | All established frozen and disjoint audit turns had a supported fact. Capablanca–Tartakower plies 96 and 98 from the additional games still lack useful reasons for the rook manoeuvres. | Investigate transferable containment, passed-pawn pressure, rook repositioning and alternatives. Judge added reasoning in representative unseen quiet and tactical positions with independent readers. | Every reviewable move opens Explain. Independently verify meaningful reasoning across the reserved test corpus and record unresolved cases individually. | P0 |
| At least 95% meaningful ordinary coaching on representative game-disjoint datasets | The 2.1 audit measured eligible delivery and proof availability. Delivery is an upper bound on educational usefulness. | Freeze game-disjoint training, validation and test groups. Label usefulness, accuracy, parity with Explain and independence of the observation. Report each cohort and count intentional silence separately. | At least 95% independently assessed meaningful ordinary coaching across representative game-disjoint evaluations. Require zero detected notation leakage and review any serious false claim. | P0 |
| More dialogue variation, better fallback wording and less repetition | All four personalities, protected silence and deterministic selection exist. Ordinary and Explain sometimes use the same fallback phrasing, and rare contexts can reuse lines too often. | Measure exact, near and semantic repeats by game and voice. Extend variation with grounded observations before adding reaction-only wording. | Report repetition and fallback frequency against the pinned baseline. Require restored sessions to preserve the deterministic voice, ownership, significance and absence schedule. | P1 |
| Expanded summary integration | Existing narrative and result handling remain available. The 68 archived summary candidates sit outside the current 2.1 authored proposal. | Give summaries their own evidence and chronology contracts after history and transaction work. Link grade, tactical events and end result only where the record supports the connection. | Independent review of quiet, tactical, draw, resumption and alternate-branch cases. A hypothetical line cannot change the recorded result. | P1 |

[Coaching renderer](../pavilion/coach-editorial.js) · [Semantics](../pavilion/coach-semantics.js) · [Positional evidence](../pavilion/coach-positional-evidence.js) · [History](../pavilion/piece-history.js) · [Tactical proof](../pavilion/tactical-proof.js) · [Review fixtures](../tests/fixtures/release21) · [Pinned runtime findings](release/bible51-closure-runtime-samples.json)

## Classification and estimates

The final owner amendment returned Brilliant, Great and Catastrophe to 2.1. The 5.1 classifier adds forced king decoys and significant discovered double attacks and limits Catastrophe from heavily lost baselines. See the [comparison](release/connected-grading-5.1.md). Broader independent measurement, Miss adjudication and estimate research continue here. Keep the existing grade and accuracy versions readable in saved reviews. [Original engine plan](roadmap-2.1-engine.md) · [2.1 benchmark](roadmap-2.1-benchmark.md) · [Grading](../pavilion/ledger-pass.js) · [Reference harness](../scripts/connected-reference.mjs) · [Calibration](../scripts/connected-calibration.mjs) · [Fixtures](../tests/fixtures/phase62)

| Original 2.1 requirement | Existing implementation and limitation | 2.2 work and dependency | Acceptance | Priority |
| --- | --- | --- | --- | --- |
| Additional Miss adjudication and classification threshold research | Existing Miss guards handle selected missed opportunities. Stockfish 18 Full references and held-out decisions are available. | Re-label missed tactical, positional and defensive chances across search modes. Evaluate interactions with Brilliant, Great and Forced before changing thresholds. | Report precision, recall and category coverage with versioned fixtures, search provenance and explicit promotion criteria. | P0 |
| Independent accuracy and performance estimation | Accuracy 2.0 and the one-game rating estimate remain versioned. Existing estimates have limited generalisation evidence. | Collect independent comparisons by strength, provider, phase, game length and mode. Separate accuracy, estimated playing strength and runtime measurements. | Report calibration and uncertainty with game-level splits, including missing ratings. Retain readable prior reviews and document any future version change. | P0 |

## Home, Profile and discovery

The existing public game imports, guest tools and manual PGN workflows remain part of 2.1. New profile screens and adapters are preview-gated. Mock browser runs passed. Earlier live probes observed a Lichess listing 404, an intermittent profile timeout and a Chess.com profile 403 in the available environment. Complete provider integration when supported-origin access has been reproduced. [Original provider plan and diagnostics](roadmap-2.1-profiles.md) · [Profile adapters](../pavilion/public-profile.js) · [Preview UI](../pavilion/profile-screen.js) · [Importer](../pavilion/review-import.js) · [Provider fixtures](../tests/connected-profile.test.js)

| Original 2.1 requirement | Existing implementation and limitation | 2.2 work and dependency | Acceptance | Priority |
| --- | --- | --- | --- | --- |
| Comprehensive Chess.com and Lichess profiles | Device-local profile preferences and both mock adapter paths exist. Existing import coverage does not verify new dashboards. | Validate identity, optional ratings and recent completed games separately for both provider schemas. Depend on the supported origin and request paths. | Namespaces preserve provider identity. Switching, closing and unlinking cannot publish stale data. Empty, private, renamed and unavailable responses have distinct UI outcomes. | P1 |
| Provider reachability and production-origin verification | Earlier checks separate direct access, diagnostics and mocks. Mock success does not establish hosted reachability. | Test current documented endpoints from the hosted normal and Full-engine contexts. Check CORS, isolation, provider identification, timeouts and rate limits. | Real responses work in the intended browser contexts. Errors and refresh preserve guest navigation, manual PGN and legal public-game imports. | P1 |
| Expanded statistics and additional public-game discovery | Supported basic rating and archive inputs exist. Comprehensive stats, filters and discovery are incomplete. | After origin verification, extend supported stats and bounded completed-game pagination with source names, freshness and consent-aware caching. | Distinguish missing data from zero. Bound requests, bytes and retention. Each supported game opens through the existing validation and saved-review path. | P1 |

## Passive Spectate, following and notifications

2.1 includes no new live spectator or following workflow. The designs and provider research stay in the roadmap because a provider-approved feed, reliable terminal state and fair-play boundaries must precede automation. [Original Spectate plan](roadmap-2.1-spectate.md) · [Review importer](../pavilion/review-import.js) · [Saved review storage](../pavilion/review-library.js)

| Original 2.1 requirement | What exists and what remains | Dependency and acceptance | Priority |
| --- | --- | --- | --- |
| Supported passive public spectating, with delayed boards where required | The design covers provider capabilities and review ownership. No verified live adapter or delay policy ships. | Demonstrate supported availability, legal replay, required delay and reconnect handling. The board is read-only and provides no live competitive engine evaluations, coaching or move assistance. | P2 |
| Player and game following | Local public-profile preferences are separate from following an actual game. Feed subscriptions and recovery are planned. | Require explicit opt-in, a verified feed, provider-namespaced IDs, manageable subscriptions, an unsubscribe path and bounded reconnect/backoff. | P2 |
| Verified completion detection and post-game review preparation | Existing imports validate completed PGNs and can reuse compatible saved reviews. Live event and completion orchestration is unimplemented. | Require provider-confirmed completion plus complete legal replay before queueing. Test disconnects, abnormally terminated games, rematches, duplicate events, stale callbacks and exact review reuse. | P2 |
| Completion notifications | Design covers notices after verified transitions. No new notification service ships. | Build after authoritative completion and idempotent job transitions. Start with explicit in-app consent and deduplication. Verify permission denial, quiet hours, retry and cancellation. External delivery needs its own consent and feasibility checks. | P2 |

## Advanced clock intelligence

2.1 keeps exact annotated PGN remaining and elapsed values, staged and increment metadata, original precision and variation boundaries. Provider-derived times and analytics need proven time semantics. [Clock research](roadmap-2.1-spectate.md#historical-clock-timeline) · [PGN clocks](../pavilion/pgn-clocks.js) · [Clock tests](../tests/pgn-clocks.test.js)

| Original 2.1 requirement | What exists and what remains | Dependency and acceptance | Priority |
| --- | --- | --- | --- |
| Provider-specific elapsed reconstruction and increment-aware derived timing | Annotated values are parsed and preserved. They do not prove the provider's increment convention, delay, resets or missing samples. | Pin provider time units, move ownership and increment semantics. Report recorded, derived and unavailable times distinctly. Verify Fischer increment, missing samples, precision conflicts and impossible values. | P1 |
| Staged clock reconstruction | Stage metadata is preserved while bonus timing is unresolved. | Establish each stage boundary and bonus against authoritative examples. Verify stage transitions, custom starts, export and alternate branches. Unknown boundaries yield unavailable results. | P1 |
| Advanced time-management analytics | The existing display and replay carry sourced historical values. Reliable estimates and comparative analytics remain planned. | Use verified clocks after provenance and precision gates pass. Report missingness, player and filter ownership, and sources of uncertainty. Never infer live Play time from historical data. | P2 |

## Verification expansion

The 2.1 Chromium checks at desktop and emulated mobile widths are the baseline. Physical iOS and Android, Safari and assistive-technology assessments move to 2.2. Test Game Review, Explain and silence, keyboard and screen-reader focus, Spectrum under load, historical clocks, responsive motion and reduced-motion preferences, PGN, saved-review restoration and provider error states. Record the real device, OS, browser, assistive technology, cold and warm path and result. Prioritise discoverable controls, board stability, cache recovery and safe retry on low-resource devices. [Original quality plan](roadmap-2.1-quality.md) · [2.1 runtime evidence](release/bible51-closure-runtime-samples.json) · [Browser regression scripts](../scripts/connected-review-interface.py)


## Follow-up from 2.1.2 Coaching Refinement

The 2.1.2 engineering branch adds matched-search Great and Miss pathways, review-only comparative explanations, source-authored evidence routing for selected openings, promotions and mating patterns, and a bounded local link for recorded tactical payoffs and passed-pawn progress. The patch includes a typed evidence handoff for a separately reviewed Bible 5.2. The original 2.2 workstreams above govern the broader implementation.

| Remaining investigation | 2.1.2 boundary and 2.2 acceptance |
| --- | --- |
| Persistent opportunity identity and interruption | Local replay and existing payoff links cover short observed sequences. Establish identity through a changed or restored defence, overlapping opportunities and branch boundaries using explicit proof. |
| Strategic comparisons and teaching progression | The patch compares bounded samples with late captures, checks, and material endpoints. Research causal positional differences, transferable opening principles and independent whole-game teaching summaries on game-disjoint fixtures. |
| Technical endgames and opening research | Reuse the existing mate detectors and local promotion facts. Research conversion plans, king interception, pawn races and more complete opening/transposition recognition separately. |
| Independent grade and estimate research | Calibrate broader Great and Miss on human-adjudicated games across ratings and device search depths. Research accuracy, rating and additional visible classifications separately. |
| Diagnostics export | The patch keeps the annotated PGN and local decision diagnostics. Define a consent-aware, schema-versioned research export for engine provenance, evidence and review metrics. |

The supplemental 2.1.2 preview also links a discovered check to its recorded fork payoff and keeps sampled mate distinct from actual game termination. General piece tracking across interruptions, search-budget calibration by device and independent semantic adjudication of Explain remain 2.2 work.
