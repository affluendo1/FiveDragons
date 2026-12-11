# BestMove Chess architecture

## State and rendering

`pavilion/hand.js` replays the selected River from its initial FEN. The engine receives that initial position and the same complete move sequence so repetition is available during search. Lantern plays candidate moves on a small read-only board. Its optional study action forks the current cursor and keeps the fork’s history separate. `pavilion/tile-table.js` owns square interaction, pointer dragging, keyboard focus and SVG recommendations. `pavilion/pavilion.js` validates persisted settings. `pavilion/dealer.js` connects these modules and renders search results. Release Notes reads the repository changelog during the build.

## Engine scheduling

`pavilion/jade.js` starts an unmodified Stockfish Web Worker and communicates via UCI. It reports an exact score from the first available principal variation, then publishes complete same-depth MultiPV groups. A new board position aborts the previous search and waits for its `bestmove` acknowledgement before searching again. A watchdog handles an unresponsive engine.

`pavilion/four-winds.js` gives primary recommendations priority. Auto starts with a short primary search and a shallow all-move scan before deeper passes. The spectrum shows measured candidates as results arrive. A bounded shortlist of opposing responses validates early tactical findings. A generation-specific AbortSignal gates all results. Auto targets depth 11 for the first 250 ms primary pass, depth 5 for the 160 ms breadth pass and depth 20 for the longer primary refinement. Fast targets depth 15 and a 1.2-second primary search budget after startup, Balanced targets 19 and 3.6 seconds, and Deep targets 24 and 13 seconds. The first cold load includes the WASM transfer and startup.

## Game Review pipeline · method 2.0

`four-winds.js` schedules the search, `ledger-pass.js` matches parent and played lines, `fortune.js` scores them, and `ledger.js` aggregates grades and generates review comments. `tile-ledger.js`, `tile-offers.js` and `tile-ideas.js` derive evidence from legal continuations. `review-screen.js` renders the review. `review-trail.js` navigates a single original-game cursor and `review-practice.js` replays positions separately.

Every quick-pass root with more than one legal move gets up to two variations. When the played move is outside those variations, the quick pass can reuse the next root's best reply. Lifting the child's result reverses its score and WDL and adjusts mate distance. The comparison requires a compatible depth and is marked as provisional. Targeted verification compares the played and preferred root moves at a shared depth. Plausible offers can get a separate search restricted to a legal natural capture. Forced moves skip the root search and rule-proven outcomes such as checkmate and automatic draws use chess.js.

| Review setting | Quick budget per root | Verification budget per root | Targeted share upper bound |
| --- | ---: | ---: | ---: |
| Fast | 70 ms / d13 | 290 ms | 24% |
| Auto | 90 ms / d15 | 490 ms | 30% |
| Balanced | 150 ms / d16 | 850 ms | 36% |
| Deep | 220 ms / d18 | 1,500 ms | 43% |
| Custom | Based on the selected seconds and depth | Up to 1,800 ms | 40% |

The scheduler can use fewer slots than the upper bound and can run separate acceptance searches in eligible positions. Time and depth are limits, with actual depth dependent on engine build, position and device. Check deeper revisits one comparison while retaining the completed game. The UCI adapter records the build name, WDL, nodes and latest complete exact-score group. Bound scores are ignored for review comparisons. Display divides UCI centipawns by 100 and keeps mate as a signed move count. Scores are relative to the root side to move. Review cards use the mover and the graph uses White.

A bounded in-memory cache distinguishes the method version, rooted move history, build, threads, hash and budget. Completed games and quick scan checkpoints can be reused during the session. Navigating away or pausing aborts the active search and waits for its final UCI acknowledgement. Analysis is retained across supported view changes in the session. Reloading can require a fresh review.

The default is Stockfish 18 Lite with one thread. Full is an explicit opt-in to the larger Stockfish 18 WASM model with two to four threads. Pages serves `jade-isolation.js` to enable cross-origin isolation on the opt-in page. The import and cursor survive the reload through a one-time session record. Full downloads on demand and uses the browser HTTP cache. Its failure stops the current review and allows a separate Standard review.

## Tactical plans and draw routes

Open Wall reads concrete features such as loose pieces, passed pawns, open files and king cover for both colours. The tactics panel combines those ideas with verified outcomes from legal moves, and checks immediate mate and material opportunities using Stockfish lines. The plans are position-based ideas. Principal variations show the specific replies behind engine findings.

Draw analysis replays from the game root to carry the repetition history into the scan. It checks every immediate legal move for stalemate or threefold repetition. A draw found deeper in a searched line receives a forced label only when the bounded legal tree verifies every opposing reply along the chosen strategy. The verification is limited to five plies with a shared node cap. Longer and unverified paths are conditional.

## Opening book

`pavilion/flower-book.js` indexes a legal UCI move by the board, turn, castling rights and effective en passant square. Fullmove and halfmove counters are ignored so transpositions work. Review displays the opening name and ECO code on matched moves. Book metadata sits alongside the engine grade.

To supply an opening dataset, add a JSON file under `pavilion/flowers/` containing an array of rows. Each row supplies `fen` before the move, a legal UCI `move`, `name`, and an `eco` code such as `B00`. Include the dataset’s source and licence when adding it. Version 1.2 ships the lookup and review integration with an empty index.

## Interpretation and accuracy

| Grade | Evidence |
| --- | --- |
| Brilliant | Strongest line with sufficient depth, a consequential legal offer and sound compensation. |
| Great | Strongest line with a significant expected-score and evaluation gap to a viable runner-up. |
| Best | Preferred line or within the narrow score-equivalence tolerance. |
| Excellent | Small expected-score loss below 3.4 percentage points. |
| Good | Expected-score loss below 7.5 points. |
| Forced | Exactly one legal move. |
| Inaccuracy | Expected-score loss below 12 points by default. |
| Mistake | Expected-score loss below 21.2 points by default. |
| Miss | A missed short forced win, or a sufficiently important transition into a winning advantage supported by concrete material evidence. |
| Blunder | A decisive expected-score loss or grave tactical outcome, including allowing a new short forced mate in a previously defensible position. |
| Unrated | No sufficiently deep matched comparison or rule-proven grade. |

Special outcomes and material evidence can change the default grade. Forced has precedence. The Brilliant detector follows legal captures and looks at the material actually offered and recovered. An immediate equal recapture cancels apparent material commitment. A moving piece can offer another piece by removing a defender. Draw-saving checks and recovery of part of the material can provide compensation. Comments use legal continuations and compare material on the same even-length horizon. With limited evidence they describe the observed evaluation or immediate board effect.

Expected score combines 55% of a smooth centipawn curve with 45% of the engine's WDL expected points when supplied. Mate maps to the appropriate endpoint. The per-move accuracy curve is exponential and caps serious grades. Overall accuracy combines a 70% weighted arithmetic mean with a 30% guarded harmonic mean. Most decisions weigh 1, stable decided positions weigh 0.17 and stable decided positions with a bare king weigh 0.04. Forced and unrated moves never enter this calculation. Competitive accuracy excludes the two decided bands entirely. The played Elo range uses average expected-score loss against an opponent-relative prior, requires at least eight scored competitive decisions after the first four full moves and expands when the sample is small. It is experimental and is not a statistically calibrated confidence interval. The player's actual PGN rating remains independent.

## Spectrum

Spectrum compares exact same-depth lines from a separate breadth search. It orders moves by current engine score, uses mate distance for mate positions and reports the evaluation loss separately. Absolute bands are at 45, 105 and 220 centipawns. A missing middle band can show an explicitly relative rank sample when one exists. A missing blunder stays empty. The complete observed ranked list is selectable and the recorded game move is marked when available. Tight score groups have an approximate rank. Optional deeper breadth uses its own time cap and cancels when the user leaves it. The distribution describes search alternatives and has no calibrated human difficulty score.

## Benchmark and maintenance

See the [1.5 audit](review-audit-1.5.md) for reproducible runs, per-position evidence, verification status and remaining calibration and device work. Increment `ledgerMethod` whenever review semantics change enough to invalidate cached entries.

## Reference

[WintrChess](https://github.com/wintrcat/wintrchess) informed the board colour controls, position-linked arrows and expected-score approach to post-game review. BestMove Chess implements these independently and evaluates positions using local Stockfish.

The 1.1 calibration references the WintrChess [classification](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/classify.ts) and [accuracy](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/accuracy.ts) implementations. The closest mathematical similarities are the centipawn-to-expected-points conversion and the exponential conversion from expected-point loss to move accuracy. BestMove Chess’s tanh estimate is equivalent to a logistic curve with a slope of about 0.00357, close to WintrChess’s 0.0035. Both mark a position with one legal move as Forced and use the upstream chess.js library. WintrChess averages move scores arithmetically. BestMove Chess uses its own grading thresholds and mate rules and combines arithmetic and guarded harmonic means with grade-specific accuracy ceilings.

The 1.1.2 source comparison covered 20 BestMove Chess files and 429 WintrChess files at the pinned revision above. A whitespace- and comment-insensitive scan found zero matching 30-token passages containing at least ten longer alphabetic tokens. Hashes for 49 BestMove Chess and 90 WintrChess image files also produced zero matches. A direct-match scan can miss shorter fragments and rewritten code. The scan was paired with a manual comparison of the review formulas and repository history.
