# BestMove coach dialogue

The v4.2 Markdown Bible and JSON bank replace v4.1. The bank contains 400 move and event pools and 162 whole-game summary presets. The builder checks the catalogue and produces a compact runtime bundle. The approval list and runtime guards activate templates whose claims can be verified from recorded moves, explicit metadata and available engine evidence.

## Review integration

- Summaries use verified board endings, result metadata, rare moves, mating sequences and supported changes in the course of the game. They use the selected voice and appear beneath the evaluation graph.
- The Uninterested absence schedule is deterministic per game. A departure leaves the next six move comments blank, then a return appears. A confirmed ending can interrupt the absence.
- PGN `Termination` metadata supplies the documented reason for a resignation, timeout, agreement, abandonment, adjudication or valid draw claim. Add an optional `BestMoveDrawEvents` header such as `[BestMoveDrawEvents "12:White:offer,12:Black:decline,27:Black:offer,27:White:accept"]` for authenticated or explicitly supplied draw events. The number indexes the completed plies. An acceptance must be at the final ply with a recorded draw. Offers and responses render beside the move card.
- Unsupported tactics, unique-outcome claims and unavailable metadata stay gated. No additional engine searches are scheduled for the dialogue.

Run `npm run coach:build` after approved content changes and `npm test` to check the generated catalogue and review fixtures.
