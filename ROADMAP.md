# BestMove chess intelligence roadmap

## BestMove Chess 2.1.0

The reviewed Connected Coach candidate retains 79 of 80 Defend the Priest acknowledgements, guarded bishop support, expressive Explain and the 5.1 Brilliant, Great and Catastrophe changes. The development candidate provides notation-free ordinary coaching linked to Explain, four deterministic personalities, progressive Spectrum, stable desktop review, annotated PGN clocks and saved-review reuse. Publication awaits authenticated independent approval of the exact Bible 5.1 inventory and verification of the resulting protected build. See the [2.1 release ledger](docs/release-readiness-2.1.md), [publication process](docs/release-2.1-publication.md) and [original 2.1 roadmap](docs/ROADMAP-2.1.md).

## BestMove Chess 2.2

The [2.2 roadmap](docs/ROADMAP-2.2.md) carries the remaining Miss and statistical research, approval hardening, provider, passive Spectate, following, notification, advanced clock, coaching intelligence and broader device-verification work. The earlier development record follows.

The openings, tactics, analytics and coaching work now share one development cycle. The previous planning-only roadmap is preserved on `docs/openings-and-tactics-roadmap`. The development branch is `development/chess-intelligence`. The final v5 writing submission is pinned in `coach-dialogue/phase5` for development.

## Development cycle

| Stage | Deliverable |
| --- | --- |
| Audit and baseline | Inspect the active release, measure fixed review workloads, and map actual detection and wording paths. |
| Openings | Import all five source volumes, retain every row and its provenance, recognise transpositions, and surface the active opening with an explorer. |
| Shared chess evidence | Expand multi-motif replay, separate legal, conditional, engine-supported and terminal evidence, and reuse it across review, tactics and hints. |
| Move classifications | Improve verified Brilliant alternatives and critical Great decisions. Preserve accuracy math and converted-mate precedence. |
| Tactics and analytics | Lead with the best-supported finding, show concrete board demonstrations, and let review users jump to tactical moments and turning points. |
| Coaching and narrative | Prefer causal details to literal narration. Join significant game events with recorded outcomes, keeping all four personalities. |
| v5 preparation | Keep v4.2 canonical. Supply the scenario manifest, authoring specification, validation and reachability benchmark. |
| Verification | Test opening coverage, branching, conditional tactics, classification, performance and actual rendered views. Keep unfinished work isolated. |

The implementation audit and remaining evidence work are tracked in [Chess intelligence](docs/chess-intelligence.md). The [v5 writing specification](coach-dialogue/BestMove-Coach-Dialogue-Bible-v5-Specification.md) covers the future integration stage.

## Follow-up evidence work

Verify broader mating geometries, branch-dependent sacrifice compensation and defensive counterplay. Add held-out tactical labels and cross-check false positives before activating unsupported v5 claims. Consider an opt-in tablebase only after evaluating coverage, caching, licence, browser bandwidth and whether position requests would leave the device.

Keep the Uninterested walkout. The earlier roadmap’s candidate extras remain provisional. At 0.1% per eligible ply, briefly becoming interested or abandoning a board rating could work. At 0.01%, try a one-off sticky note or a tiny piece-specific end credit. Use a seeded roll, at most one event, and skip critical or terminal messages. No new Easter egg rates are activated in this cycle.

## Phase 2 · Review library and interactive review

The development branch now includes a local IndexedDB game library, the unified PGN and public provider import flow, temporary variations on the Game Review board, and a second pass over tactical and positional evidence. See [Phase 2 implementation and verification](docs/chess-intelligence-phase2.md).

Priorities before a release decision include a wider labelled corpus for the new motifs, tighter proof for multi-piece offers and defensive draw resources, and broader exact endgame and mating-pattern coverage. Live Chess.com access needs checking from a browser network where the public archive service responds. The v5 catalogue remains an authoring input in a later stage.

## Phase 3 · Tactical causes in Review and Analyse

Tactics, Game Review and temporary variations now share causal explanations for selected combinations, defender duties, concrete refutations and recorded payoffs. Phase 3 expands terminal mating geometry and adds a stratified Lichess benchmark. See the [Phase 3 audit](docs/chess-intelligence-phase3.md) and the [v5 migration record](coach-dialogue/v5-phase2-to-phase3-delta.json).

Continue with verified move-order comparisons, defence across more than one reply, broader compensation and exact endgame cases. Use the held-out sample to identify gaps and reserve a fresh cohort for evaluating further detector changes.

## Phase 4 · Coaching convergence

The [development audit](docs/chess-intelligence-phase4.md) records the evidence planner, linked tactical replay, narrative changes and staging results. The [runtime contract](docs/coach-v5-runtime-contract.md) and [authoring delta](coach-dialogue/v5-phase3-to-phase4-delta.json) preserve the 315 writing contracts. See [benchmarks](docs/intelligence-benchmarks.md) and [routing gates](docs/coach-v5-routing.json). Approved v4.2 stays active. The diagnostic toggle cannot install a bank.

## Phase 5 · Real-bank review candidate

The [integration audit](docs/chess-intelligence-phase5.md) covers the 4,058-component submission, the [300 proposed uses](docs/phase5/queue.csv), 63 test-only routes and the [measured comparison](docs/intelligence-benchmarks.md#phase-5). Production stays on v4.2. Preserve the four special state contracts and the complete legacy catalogue. Use the documented build and rollback workflow for independent editorial review.

## Phase 6 · The Coaching Renaissance

[Explain and Game Review](docs/chess-intelligence-phase6.md) share the original board and analysis. Show line and Explain return to the current ply. New Review saves the original cursor before returning to the library. The [814 uses awaiting review](docs/phase6/queue.csv) span 78 test routes. Read the [writing handoff](coach-dialogue/phase6-writing-handoff.md) before revising any candidates. Keep the default catalogue on v4.2.

## Phase 6.1 · Dialogue diversity and editorial refinement

[Game-wide wording history](docs/chess-intelligence-phase6.1.md) coordinates ordinary coaching, Explain and temporary branches. The candidate has 1,127 individually tested components across 83 routes. Independent review, remaining narrow fallback pools and [measured near-duplicates](docs/intelligence-benchmarks.md#phase-61) remain open. Default v4.2 and the existing interface stay in place.

## BestMove 2.0 release checks

[Phase 6.2](docs/chess-intelligence-phase6.2.md) established immediate mating errors, concrete missed chances, exceptional decisions and saved-analysis migration. The [final review packet](docs/release/README.md) supersedes the earlier 311 and 1,125 nominations. The production catalogue includes 1,500 distinct written templates plus nine formatters on 94 routes. The importer keeps the saved-review action available after a failed refresh.

The owner approved the complete package and accepted the Lichess username restriction on 13 December 2026. Follow the [build, deployment and rollback checks](docs/release-readiness.md). Public game links and PGN remain available when username lookup fails.
