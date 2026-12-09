# Alpha A technical notes

## State and rendering

`pavilion/hand.js` replays the selected River from its initial FEN. The engine receives that initial position and the same complete move sequence so repetition is available during search. The Variation Board forks the current cursor and keeps its own history. `pavilion/tile-table.js` owns square interaction, pointer dragging, keyboard focus and SVG recommendations. `pavilion/pavilion.js` validates persisted settings. `pavilion/dealer.js` connects these modules and renders search results. Release Notes reads the repository changelog during the build.

## Engine scheduling

`pavilion/jade.js` starts an unmodified Stockfish Web Worker and communicates via UCI. It reports an exact score from the first available principal variation, then publishes complete same-depth MultiPV groups. A new board position aborts the previous search and waits for its `bestmove` acknowledgement before searching again. A watchdog handles an unresponsive engine.

`pavilion/four-winds.js` gives primary recommendations priority. It then compares the played move against a parent search, searches all legal root moves for the Move Spectrum and examines a bounded shortlist of opposing responses. Completed results use an in-memory cache keyed by rooted position, moves and engine settings. A generation-specific AbortSignal gates all results. Fast targets depth 15 and a 1.2-second primary search budget after startup, Balanced targets 19 and 3.6 seconds, and Deep targets 24 and 13 seconds. The first cold load includes the WASM transfer and startup.

## Classification

Move Spectrum compares exact scores from the same completed root search iteration. The best line is first. Strong alternatives lose up to 45 centipawns, Average up to 105, Bad up to 220 and Blunder beyond that. Within each category the selected entry is closest to its representative loss target. Mate scores rank ahead of normal scores and use a distance adjustment when both moves preserve the same mate outcome.

Played-move review compares a candidate evaluated at nearly the parent search depth against the parent's strongest line. Brilliant requires the top move to pass the sacrifice screen with sufficient depth, an accepted sacrifice and a significant gap to the second line. Great also uses the parent search depth, gap and absolute evaluation. Other move labels follow loss bands.

The sacrifice screen looks for a heavy immediate capture by the opponent, material that stays conceded beyond the obvious reply and a viable engine score. Continued engine support and a wider runner-up gap distinguish confirmed candidates from provisional ones. The opponent check considers up to three moves drawn from clearly weaker alternatives and looks for sacrifices or winning mate scores after those specific moves.

## Alpha B priorities

1. Create a labelled tactics corpus for true and false positives, plus regression examples for mating sacrifices, quiet tactical moves, forced recaptures and already-won positions.
2. Improve reply coverage and adaptive search budgets. Benchmark opening, tactical and endgame positions on Safari and lower-end Android.
3. Add a navigable tree for saved variations and annotated PGN, followed by whole-game analysis with reusable per-position results.
