# BestMove Game Review 1.9

## Analysis and completion

The browser reads the PGN into a move timeline, preserves the root and move history for each Stockfish command, and records the set of legal options, terminal outcomes, opening coverage, phase and mover at each ply. Repetition and draw-claim rules use game history. Stockfish evaluation is normalised to the mover’s point of view and reversed for White on the graph when appropriate. Child-root mate values account for the already-played move. The UCI reader discards search bounds and retains a coherent MultiPV round when available. The review accepts adjacent-root reuse only at comparable depth and selectively searches the preferred and played moves together from the same root. A constrained round cannot prove that its leading move was the only good legal choice.

The initial pass keeps its depth budget, uses cheaper searches in sparse positions and reuses follow-up positions when possible. The verification pass prioritises unresolved, mating, sacrificial and consequential decisions. Worker startup is reused, and a failed worker can be restarted once. On devices reporting at least eight logical CPUs and 8 GB of memory, the Standard Lite review can use a second single-threaded worker for the refinement pass. Alternate engine builds and lower-capability devices refine serially. Completed reviews can be reused from memory or IndexedDB, where available. Raw readings are keyed by engine build, hash, threads, game root, complete game history and individual search settings. Derived data adds model versions, review quality and rating context to its key. IndexedDB retains eight recent games and is optional.

A job progresses through preparing, analysing, refining, finalising and complete. Cancelled and failed jobs never expose partial results. Work-unit progress allocates 4% to preparation, up to 59% to the first pass, up to 95% to refinement and 98% to finalisation. It measures completed work, not elapsed time. Finalisation resolves mating sequences, classifies every ply, and builds totals, accuracy, performance estimates and highlights before publishing the review. On completion the ring and its space collapse. Compatible cached results can render without the collapse. Reduced-motion users receive an immediate reveal. The graph reuses the game path while updating its cursor.

## Classification

The expected outcome curve is symmetric in the mover’s evaluation. For a centipawn estimate x and rating r clamped to 400–2400, the curve is 0.5 + 0.5 × tanh(x / (485 − 0.07 × (r − 400))). Missing rating uses 1200. When available, 24% of the outcome comes from Stockfish’s win and half-draw probability and 76% from the curve. This reduces the influence of the engine’s self-play WDL on human review while giving established ratings a modest effect. A positive mate score gives outcome 1, and a negative mate score gives outcome 0. This is a transparent heuristic without a fitted population model. Chess.com’s public description of mover-relative expected points was a design reference. [Expected Points Model](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)

Ordinary grades use the difference between preferred and played expected outcomes. Best includes effectively tied positions within twelve centipawns. Otherwise the outcome bands transition at 0.030, 0.064, 0.115 and 0.280 from Excellent to Good, Inaccuracy, Mistake and Blunder. A short mate conceded can override ordinary bands. When a verified tactical gain is turned down, reasonable equality is lost despite a strong checking resource, or a short available mate slips, Miss can take precedence over ordinary severity. Evidence for a drawing check sequence establishes a defensive resource in the analysed line. Proving perpetual check requires more than a sample line.

Forced requires one legal move. Book uses a matched move in the position-keyed opening starter set and stops after the game leaves that set. The graph still has engine readings for known book positions. Great requires a substantial gap between coherent unrestricted alternatives, unless a confirmed mating sequence supplies the terminal Great. Brilliant uses the existing legal sacrifice and acceptance analysis, checks for competitive compensation, and leaves accuracy tied to the actual evaluated loss. Confirmation of a roughly level position conceding mate in one to three still requires the opponent to convert on schedule. Pending is a loading state only. Unrated remains possible when a comparable search cannot be recovered.

When both lines preserve a forced mate for the same side, the outcome penalty is zero. Delaying mate contributes a capped technical penalty of up to 0.075, recorded separately. A still-overwhelmingly-winning centipawn line after a proven mate carries a technical cost of 0.04. Stalemate and other real outcome changes remain competitive losses when the alternative would keep the win.

## Standard and competitive accuracy

For competitive loss L and technical conversion loss T, a move contributes 100 × exp(−6L − 1.5T) to standard accuracy. Standard weights are 1 for unsettled decisions, 0.38 for equally decisive positions and 0.04 for equally decisive sparse endings. Forced, Book and unresolved moves have no scored contribution. Competitive Accuracy uses the same construction with the coefficient of L set to 4.6 and different weights. For unsettled positions its weight is 0.8 + 0.65 × min(1, alternative separation / 0.22) + min(0.55, 1.7L). Decided non-sparse positions can still carry 0.30 × min(1, separation / 0.22) in this metric. Equally decided sparse positions have zero competitive weight. Large genuine reversals retain normal decision weight.

Both scores combine 80% weighted arithmetic mean and 20% weighted harmonic mean, with an 18-point offset in the harmonic component. The result is bounded 0–100. Changing an ordinary grade label leaves the loss and contribution alone. Competitive Accuracy can exceed standard accuracy if the player was better at the decisions that received more weight.

## Approximate game rating

Game rating uses an anchor of 70% of the recorded mover’s rating and 30% of the opponent’s rating. Either rating alone can be used if that is all the PGN supplies. It requires eight meaningful scored decisions from ply five onwards. The effective sample is (sum of weights)² divided by the sum of squared weights. Confidence is effective sample / (effective sample + 12). Given the competitive score Q, the estimate starts at its anchor and adds confidence × (1050 × tanh((Q − expected quality) / 26) + 335 × (recorded result − expected Elo result)). Expected quality starts at 65, increases by 0.009 per point of rating anchor above 800, and shifts by −5 for starting time below three minutes or +3 for at least twenty minutes. The result term is omitted for unfinished games. The displayed estimate is rounded to 50 Elo, with a sample-dependent uncertainty band available internally.

The estimator is experimental. The one game with comparable published game ratings shows a smaller discrepancy. A holdout sample with matched time controls and a wide range of ratings is needed to establish calibration. Per-move clock-pressure data is not used.

## Board animation and coach authoring

The shared board uses legal move transitions to identify captures and the actual checked king. En passant effects use the removed pawn’s square. Checkmate takes priority over check, and captured pieces fade independently of the capturing piece. Non-adjacent review jumps leave the position itself stationary. Brilliant, Great and Catastrophe have separate particle profiles with bounded lifetimes. Board motion and system reduced-motion settings control these effects.

The workbook preserves the 98 stable scenario IDs from v1, adds 93 scenarios, and includes 53 individually editable sentence components and 35 placeholder definitions. The 24 curated combinations in its combined explanations section include four with existing or limited detectors and 20 proposed or stronger-evidence cases. Across the entire workbook, 66 scenarios have existing or partial evidence and 125 require additional support. A proposed scenario remains a writing exercise. The constructor checks tokens, basic SAN shape, evidence requirements, grade tone and Catastrophe compatibility. It does not independently validate positions or variations. Imports merge unique lines and retain unrecognised IDs in exports. Older drafts from a separate file origin can be brought in via the v1 Markdown export.

A future live generator can use move facts from `ledger.js`, `tile-ideas.js`, `open-wall.js` and `tile-ledger.js` to construct evidence records before choosing language. It should identify the causal idea, keep the played and alternative branches separate, and fall back to verified board or evaluation facts when a motif cannot be established. Checking lines can be described without promising a forced draw, while material examples should compare equal horizons and give the later cause of an actual loss.

## Reproducing the comparison

```sh
node scripts/ledger-benchmark.mjs . /tmp/bestmove-deep.json standard deep
BESTMOVE_PLIES=60 node scripts/ledger-benchmark.mjs . /tmp/bestmove-30-moves.json standard fast
BESTMOVE_PGN=tests/fixtures/analysis-stress.pgn node scripts/ledger-benchmark.mjs . /tmp/bestmove-stress.json standard fast
BESTMOVE_CPUS=2 BESTMOVE_RAM=2 node scripts/ledger-benchmark.mjs . /tmp/bestmove-single-worker.json standard fast
node scripts/build-coach-workbook.mjs
```

The benchmark uses the actual analysis pipeline and native Node wrappers around the same WASM engine artifacts. It emits search settings, timings, nodes and depths, all move evaluations and labels, versioned statistics, highlights and cache timing. Benchmarked worktree baselines are identified by commit in the report. The historical Opera Game exercises sound combinations without an invented contemporary Elo. The remaining small fixtures exercise legal mate, repetition and a missed mating continuation. [Opera Game score](https://rookhabit.com/en/games/morphy-opera-1858)

## Current limitations

The opening book is a small curated starter set. Exact tablebases are not included. Timed cold searches vary with CPU load and can produce a different borderline label on a later uncached run. The 208-ply fixture is legal synthetic stress data, without a human rating claim. The browser was tested at desktop and handheld viewport sizes, with a single-worker configuration measured on the same host to exercise the low-capability pathway. This is not a physical-device performance test. Shared motion covers the interactive boards that exist in the workbench. There is no separate multiplayer lobby or public puzzle site to exercise.
