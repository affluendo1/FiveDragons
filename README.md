# Endline

Endline is a free chess analysis workbench for practice, position exploration and post-game review. The current release is **1.1.0**.

[Open Endline](https://affluendo1.github.io/FiveDragons/) · [Release notes](CHANGELOG.md) · [Technical notes](.pavilion/architecture.md)

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm test
npm run build
```

Use `npm run preview` to serve the production build. Production is a static GitHub Pages site published by [.github/workflows/four-winds.yml](.github/workflows/four-winds.yml). The repository's Pages source is GitHub Actions. Each push to `main` tests, builds and deploys the site. A successful stable version also publishes release notes and a Git tag. The site uses relative asset paths so that it can run under a project subdirectory.

## Use the workbench

- Play either colour by clicking or dragging. For keyboard play, tab onto the chessboard, move focus with the arrow keys, then select a square with Enter or Space.
- Choose a search mode and arrow count under Engine analysis. Select a candidate and watch its continuation on the inline preview. **Study on board** opens a temporary line you can extend, and **Back to game** restores the original game.
- Import a position or a game's main line through **FEN / PGN**. Copy FEN exports the current position. Copy PGN exports the complete line on the active board.
- **Move Spectrum** compares the legal roots at a common depth. **Tactics** shows opportunities and conditional replies found with the current budget. **Game review** shows progress and a two-player summary first. Start review to open the evaluation graph, grade card, explanations, and best alternatives. Use the graph or Move history to jump to any analysed move.
- **Release notes** opens the changelog inside the application. Settings persist on the device. Board positions and games remain in the current session, so export a PGN to keep them.

Swipe the panel below the board to switch between Lines, Spectrum and Tactics. Game Review has its own Move, Graph and Summary panels. Tabs also work by tapping or with the arrow keys.

## Review notes and limits

- Stockfish 18 Lite is single-threaded and downloads roughly 7 MiB on a cold load. Search depths vary with the position, analysis mode and device.
- The Move Spectrum is a separate, shallower search. It can rank a different move first. Relative samples fill missing middle ranges when distinct ranks are available, and the blunder band requires a qualifying loss. If no complete scan reaches depth four, it shows that the budget ran out.
- Brilliant and Great are Endline heuristics. Engine-confirmed refers to passing depth and score checks, and even that assessment can change with deeper analysis. Opponent threats are conditional on one of up to three screened moves. PGN import keeps the main line and headers. Comments, NAGs and nested variations are omitted.
- Analysis supports orthodox chess. Threefold repetition and the 50-move rule are shown when a draw claim is available. Automatic draws, checkmate and stalemate end play on the active line.

- Endline accuracy combines a mean and a softened harmonic mean of expected-score accuracy. Grades cap the contribution of serious mistakes. Positions with a single legal move receive Forced and are excluded from accuracy. Phase boundaries use move count and remaining non-pawn material. PGN Elo is the recorded rating.
- The White and Black PGN tags determine player names. Chess.com PGNs can fetch public avatars via its Published-Data API. A missing or unavailable picture uses player initials. Endline is independently developed.

## Licensing

The unmodified [Stockfish.js 18.0.0 browser release](https://github.com/nmrugg/stockfish.js/releases/tag/v18.0.0) runs in a separate Web Worker. The site serves the GPLv3 license and author notices alongside the engine. The [corresponding source and build scripts](https://github.com/nmrugg/stockfish.js/tree/v18.0.0) are available at the matching upstream tag.

[chess.js](https://github.com/jhlywa/chess.js) uses BSD-2-Clause. Alexis Luengas's [Chessnut](https://github.com/LexLuengas/chessnut-pieces) artwork uses Apache-2.0. The illustrated pieces are [RhosGFX's](https://rhosgfx.itch.io/) CC0 artwork. Fantasy and Spatial are by [Maurizio Monge](https://github.com/maurimo/chess-art) under the MIT license. The pieces are distributed using the [Lichess asset collection](https://github.com/lichess-org/lila/blob/768292f8177523dc4b44698d77b3ad0e62722a3a/COPYING.md). Inter and Cormorant Garamond use the SIL Open Font License 1.1. Notices ship with the site.
