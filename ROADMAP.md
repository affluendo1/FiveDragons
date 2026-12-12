# BestMove chess intelligence roadmap

The openings, tactics, analytics and coaching work now share one development cycle. The previous planning-only roadmap is preserved on `docs/openings-and-tactics-roadmap`. The development branch is `development/chess-intelligence`. The completed v5 Bible is a separate input from Jayden.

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
