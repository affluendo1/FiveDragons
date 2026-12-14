# BestMove Chess

BestMove Chess is a free chess workbench for local games, position exploration and post-game review. **2.1.0 — The Connected Coach** connects ordinary commentary and Explain to shared chess evidence, uses four deterministic personalities, refines Spectrum progressively, and preserves annotated PGN clocks and saved reviews. The approved 2.1 catalogue contains 872 Bible 5.1 templates across 48 proof profiles, including 79 Defend the Priest acknowledgements. These can acknowledge a quiet move when its purpose is unclear. Explain keeps the evidence and any limitations separate. The 5.1 grading policy recognises additional verified sacrifices and tactical resources and limits Catastrophe in already lost positions. Older reviews require regrading. Check the publication status and known limits in the [2.1 release ledger](docs/release-readiness-2.1.md). The [2.0 production record](docs/release-readiness.md) documents the previous approved build and its 1,509 components.

[Open BestMove Chess](https://affluendo1.github.io/FiveDragons/) · [Release notes](CHANGELOG.md) · [Technical notes](.pavilion/architecture.md) · [Review model](.pavilion/review-model-1.9.md) · [1.9 benchmark](.pavilion/review-benchmark-1.9.md)

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm test
npm run build
```

Use `npm run preview` to serve the last build. Ordinary local builds use the legacy fallback. The protected `npm run build:release` command for 2.1 requires independently recorded Bible 5.1 approvals. The [publication and rollback procedure](docs/release-2.1-publication.md) covers the approval-bound artefact and production verification through [GitHub Pages](.github/workflows/four-winds.yml). The site uses relative asset paths for project-subdirectory hosting.

## Use the workbench

- Play either colour by clicking or dragging. For keyboard play, tab onto the chessboard, move focus with the arrow keys, then select a square with Enter or Space.
- Choose a search mode and arrow count under Engine analysis. Select a candidate and watch its continuation on the inline preview. **Study on board** opens a temporary line you can extend, and **Back to game** restores the original game.
- Import a position or a game's main line through **FEN / PGN**. Copy FEN exports the current position. **Share** copies or downloads a PGN. While you inspect a Game Review alternative, Share still exports the original game.
- **Move Spectrum** compares the legal roots at a common depth. Expand the ranked list to preview alternatives and compare their resulting evaluations and losses. Choose Search deeper for more time on the current position. **Tactics** groups related motifs into episodes with a separate board demonstration, conditional continuations and legal defensive replies.
- **Game Review** opens a local library. Use **New Game Review** to paste, drop or select a PGN, choose a game from a file or retrieve a public game. Check the final board and players before starting. Completed reviews and preferences stay in this browser. Keep a PGN copy if you need the game on another device or might clear site data.
- **Next** advances by the selected review setting. Use the transport arrows for individual moves. **Show line** demonstrates a continuation and **Explain** gives a closer look. Use **Return**, the same action again or Escape to restore your place. Play either side directly on the review board and choose **Resume** to leave the experiment without changing the game.
- **Release notes** opens the changelog inside the application.
- **Play** offers timed games against the bot or both sides on one device. Bot strength labels range from 400 to 2400 and are approximate. Premove during the bot’s turn, right-click a square to highlight it, or right-drag to draw an arrow. Clicking the board normally clears manual markings. Use the history to inspect earlier moves while the clock keeps running. Bot coaching and suggestion arrows are optional and start off.
- **Chess.com** searches a player's archive by month or uses the latest available month. A link must match a game in that archive. **Lichess** accepts a public game link or ID. If username search fails, use a game link or PGN. **Refresh** requests fresh results and keeps the selected game when it is still present.
- **Set up position** lets you arrange pieces freely and choose the names, turn and castling rights. Applying the setup checks that the position can be analysed as standard chess.
- **Openings** searches the full versioned opening catalogue by name and ECO. Load a position in Analyse and use **Back to game** to resume. Play, Analyse and Game Review show the last verified opening above the board.

On a phone, switch between the Play, Analyse and Game Review workspaces from the bottom bar. Swipe the analysis panel to switch between Lines, Spectrum and Tactics. On desktop the workspaces are in the side rail, with inline move history on wider screens. A newly completed Game Review opens on the final position with a scorecard and clickable momentum graph. The coach explains the selected move, matching the colour of the badge on its destination square. Desktop has a vertical move list and replay controls, and phones have a swipeable move strip.

## Review notes and limits

- Game Review defaults to Deep with Stockfish 18 Lite. Review settings also offers Stockfish 19 Lite and Full via Stockfish.js 19.0.2. Stockfish 19 Full uses a single thread and fetches about 95 MiB on its first run. Search depths vary by position, mode and device. The existing isolated Stockfish 18 Full session can return to the selected engine through Review settings.
- Move Spectrum can show an initial scored set and then refine it. The Spectrum search is separate and shallower. It can rank a different move first. Relative samples fill missing middle ranges when distinct ranks are available, and the blunder band requires a qualifying loss. If no complete scan reaches depth four, it shows that the budget ran out.
- Brilliant and Great are BestMove Chess heuristics. Engine-confirmed refers to passing depth and score checks, and even that assessment can change with deeper analysis. Opponent threats are conditional on one of up to three screened moves. PGN import keeps the main line and headers. Historical remaining and elapsed clock annotations are read when present. Unannotated or unverified clock values remain unavailable.
- Analysis supports orthodox chess. Threefold repetition and the 50-move rule are shown when a draw claim is available. Automatic draws, checkmate and stalemate end play on the active line. The tactics panel checks immediate draw moves and can verify short draw routes from searched lines. A conditional preview requires the shown replies. Longer forced draws can escape the bounded scan.

- Accuracy method 2.0 weighs competitive decisions more heavily. Forced moves are excluded, and routine moves in decided endgames have limited influence. The move list marks critical decisions and leaves routine moves plain. Game rating is an experimental one-game estimate and requires enough competitive decisions and a recorded opponent rating. The PGN player rating appears separately.
- The White and Black PGN tags determine player names. Chess.com PGNs can fetch public avatars via its Published-Data API. A missing or unavailable picture uses player initials. BestMove Chess is independently developed.
- Opening labels follow the active game or branch, including verified transpositions. Book classification still uses the separate starter book. See the [intelligence audit](docs/chess-intelligence.md) and the [v5 writing specification](coach-dialogue/BestMove-Coach-Dialogue-Bible-v5-Specification.md).

## Connected Coach scope

Explain stays accessible during intentional ordinary silence. Coaching can show a verified board fact even when an exact strategic purpose or grade cause is uncertain. The measured audits distinguish available supporting evidence from independently assessed educational quality. The [2.2 roadmap](docs/ROADMAP-2.2.md) carries broader coaching coverage, grading research, comprehensive profiles and discovery, passive Spectate and following, notifications and advanced clock derivation. Existing guest play, public-game import where supported and manual PGN remain available.

## Licensing

The [Lichess chess-openings dataset](https://github.com/lichess-org/chess-openings) is distributed under CC0-1.0. See the pinned source and attribution in [data/openings](data/openings).

The unmodified [Stockfish.js 18.0.0 browser release](https://github.com/nmrugg/stockfish.js/releases/tag/v18.0.0) runs in a separate Web Worker. The site serves the GPLv3 license and author notices alongside the engine. The [corresponding source and build scripts](https://github.com/nmrugg/stockfish.js/tree/v18.0.0) are available at the matching upstream tag.

[chess.js](https://github.com/jhlywa/chess.js) uses BSD-2-Clause. Alexis Luengas's [Chessnut](https://github.com/LexLuengas/chessnut-pieces) artwork uses Apache-2.0. The illustrated pieces are [RhosGFX's](https://rhosgfx.itch.io/) CC0 artwork. Fantasy and Spatial are by [Maurizio Monge](https://github.com/maurimo/chess-art) under the MIT license. The pieces are distributed using the [Lichess asset collection](https://github.com/lichess-org/lila/blob/768292f8177523dc4b44698d77b3ad0e62722a3a/COPYING.md). Inter and Cormorant Garamond use the SIL Open Font License 1.1. Notices ship with the site.

The [Coach Writing Workbook v2](https://affluendo1.github.io/FiveDragons/BestMove-Coach-Writing-Workbook-v2.html) runs independently. Use `npm run workbook:build` to rebuild it from the `coach-workbook` source.

[Coach dialogue source and integration](coach-dialogue/README.md) documents evidence gates and how to regenerate the runtime catalogue.
