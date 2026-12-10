# BestMove Chess architecture

## State and rendering

`pavilion/hand.js` replays the selected River from its initial FEN. The engine receives that initial position and the same complete move sequence so repetition is available during search. Lantern plays candidate moves on a small read-only board. Its optional study action forks the current cursor and keeps the fork’s history separate. `pavilion/tile-table.js` owns square interaction, pointer dragging, keyboard focus and SVG recommendations. `pavilion/pavilion.js` validates persisted settings. `pavilion/dealer.js` connects these modules and renders search results. Release Notes reads the repository changelog during the build.

## Engine scheduling

`pavilion/jade.js` starts an unmodified Stockfish Web Worker and communicates via UCI. It reports an exact score from the first available principal variation, then publishes complete same-depth MultiPV groups. A new board position aborts the previous search and waits for its `bestmove` acknowledgement before searching again. A watchdog handles an unresponsive engine.

`pavilion/four-winds.js` gives primary recommendations priority. Auto starts with a short primary search and a shallow all-move scan before deeper passes. The spectrum shows measured candidates as results arrive. A bounded shortlist of opposing responses validates early tactical findings. A generation-specific AbortSignal gates all results. Auto targets depth 11 for the first 250 ms primary pass, depth 5 for the 160 ms breadth pass and depth 20 for the longer primary refinement. Fast targets depth 15 and a 1.2-second primary search budget after startup, Balanced targets 19 and 3.6 seconds, and Deep targets 24 and 13 seconds. The first cold load includes the WASM transfer and startup.

## Review presentation

The review screen progresses from analysis to a summary and then move inspection. The ledger calculates move grades, phase scores and plain-language explanations from engine principal variations, move effects and evaluation differences. The phase heuristic uses remaining non-pawn material and move number. BestMove Chess accuracy blends an ordinary average with a softened harmonic mean of expected-score accuracy per colour. Grade ceilings prevent decisive errors from contributing near-perfect scores. Forced positions are scored independently of engine depth and are excluded from accuracy. Player metadata comes from PGN headers, with optional public profile portraits from the documented Chess.com API. PGNs and position analysis stay local.

The quick review pass searches each non-forced root once and reuses the next root's score when the played move was absent from the primary lines. Scoring reverses the mover perspective and adjusts mate distance. A capped second pass compares complex and critical moves in a single same-depth search using the previous best line and the played move. Forced moves skip their own search and inherit the next available evaluation. Actual mate and automatic draw outcomes use the board rules. A bounded in-memory cache holds complete game reviews keyed by moves and engine parameters. The played Elo estimate uses engine-measured decisions after the first four moves, excludes lopsided positions, and shrinks smaller samples toward the middle of the scale.

Full review can opt into the larger Stockfish 18 model and use two to four threads. On Pages, `jade-isolation.js` provides the cross-origin isolation headers for the opt-in page and engine requests. The current game and cursor survive the reload through a one-time session record. The full model downloads on demand. Smaller devices and failed full-engine searches use the standard worker.

## Tactical plans and draw routes

Open Wall reads concrete features such as loose pieces, passed pawns, open files and king cover for both colours. The tactics panel combines those ideas with verified outcomes from legal moves, and checks immediate mate and material opportunities using Stockfish lines. The plans are position-based ideas. Principal variations show the specific replies behind engine findings.

Draw analysis replays from the game root to carry the repetition history into the scan. It checks every immediate legal move for stalemate or threefold repetition. A draw found deeper in a searched line receives a forced label only when the bounded legal tree verifies every opposing reply along the chosen strategy. The verification is limited to five plies with a shared node cap. Longer and unverified paths are conditional.

## Opening book

`pavilion/flower-book.js` indexes a legal UCI move by the board, turn, castling rights and effective en passant square. Fullmove and halfmove counters are ignored so transpositions work. Review displays the opening name and ECO code on matched moves. Book metadata sits alongside the engine grade.

To supply an opening dataset, add a JSON file under `pavilion/flowers/` containing an array of rows. Each row supplies `fen` before the move, a legal UCI `move`, `name`, and an `eco` code such as `B00`. Include the dataset’s source and licence when adding it. Version 1.2 ships the lookup and review integration with an empty index.

## Classification

Move Spectrum compares exact scores from the same completed root search iteration. The best line is first. Strong alternatives lose up to 45 centipawns, Average up to 105, Bad up to 220 and Blunder beyond that. Within each absolute category the selected entry is closest to its representative loss target. Unfilled middle bands use distinct ranks from the observed move distribution and display relative labels. Mate scores rank ahead of normal scores and use a distance adjustment when both moves preserve the same mate outcome.

Played-move review compares a candidate evaluated at nearly the parent search depth against the parent's strongest line. Brilliant requires the top move to pass the sacrifice screen with sufficient depth, an accepted sacrifice and a significant gap to the second line. Great also uses the parent search depth, gap and absolute evaluation. Other move labels use a bounded expected-score estimate derived from centipawn and mate evaluations. The UI keeps those move labels in Game review.

The sacrifice screen looks for a heavy immediate capture by the opponent, material that stays conceded beyond the obvious reply and a viable engine score. Continued engine support and a wider runner-up gap distinguish confirmed candidates from provisional ones. The opponent check considers up to three moves drawn from clearly weaker alternatives and looks for sacrifices or winning mate scores after those specific moves.

## Alpha B priorities

1. Create a labelled tactics corpus for true and false positives, plus regression examples for mating sacrifices, quiet tactical moves, forced recaptures and already-won positions.
2. Improve reply coverage and adaptive search budgets. Benchmark opening, tactical and endgame positions on Safari and lower-end Android.
3. Add a navigable tree for saved variations and annotated PGN, followed by whole-game analysis with reusable per-position results.

## Reference

[WintrChess](https://github.com/wintrcat/wintrchess) informed the board colour controls, position-linked arrows and expected-score approach to post-game review. BestMove Chess implements these independently and evaluates positions using local Stockfish.

The 1.1 calibration references the WintrChess [classification](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/classify.ts) and [accuracy](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/accuracy.ts) implementations. The closest mathematical similarities are the centipawn-to-expected-points conversion and the exponential conversion from expected-point loss to move accuracy. BestMove Chess’s tanh estimate is equivalent to a logistic curve with a slope of about 0.00357, close to WintrChess’s 0.0035. Both mark a position with one legal move as Forced and use the upstream chess.js library. WintrChess averages move scores arithmetically. BestMove Chess uses its own grading thresholds and mate rules and combines arithmetic and guarded harmonic means with grade-specific accuracy ceilings.

The 1.1.2 source comparison covered 20 BestMove Chess files and 429 WintrChess files at the pinned revision above. A whitespace- and comment-insensitive scan found zero matching 30-token passages containing at least ten longer alphabetic tokens. Hashes for 49 BestMove Chess and 90 WintrChess image files also produced zero matches. A direct-match scan can miss shorter fragments and rewritten code. The scan was paired with a manual comparison of the review formulas and repository history.
