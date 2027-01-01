# Release notes

## AURA · Chess Replay

### Make a replay
- Open AURA from the workspace, choose a saved review, or use Share to turn the current game into a video. You can also import a Chess.com archive, a public Lichess game or a PGN file.
- Choose a player, pace and visual theme. BestMove checks tactical lines locally before adding cursor movements, highlights, arrows and optional premoves.
- Watch the simulated recording full screen or download it from your browser. Close AURA to return to your previous workspace.

## Tactical Review · 2.1.2

- Grading 5.2 recognises more significant choices as Great, including some check evasions and tactical conversions in winning positions. Miss distinguishes an opportunity that slipped away from a move that creates a decisive new loss.
- Bible 5.2 connects ordinary commentary and Explain across the four coaches. When comparative search supports it, Explain can follow a check through the resulting captures and compare the exchanges in the two lines.
- Game Review distinguishes a tactic's geometry from what works in play, then connects a recorded capture to the earlier setup. Same-square exchanges are counted once when the exchange concludes.
- The coach can explain passed-pawn progress, promotion and verified mating patterns. Sampled mating lines remain separate from the game's actual termination in the full-review PGN export.

## Full Review Export · 2.1.1

- Choose **Export full review (PGN)** when you finish Game Review. The download includes the recorded game, every move classification and evaluation, the game summary and accuracy breakdown, and the current coach’s comments and Explain detail. The export includes both players’ moves even when you reviewed a filtered selection.

## The Connected Coach · 2.1.0

- Bible 5.1 Conversational.1 connects notation-free ordinary comments and deeper explanations to the same chess evidence. The independent editorial review retained 872 templates across 48 proof profiles. Enthusiastic Explain can use an exclamation for a significant event from the appropriate perspective. A bishop can provide first support or join a defender that remains in place. Ask for Explain during the Uninterested coach’s quiet turns.
- Spectrum shows an early set of moves and refines it as more engine results arrive. Desktop analysis keeps the board fixed as panels open and change.
- Game Review tracks recorded moves and experimental branches separately. Opening a saved review can reuse its completed search work.
- Historical clocks retain annotated remaining and elapsed time, preserve the precision of the source PGN, and recognise staged time controls.
- All four coaching personalities run locally and keep their own style. The delivery adjusts to the significance of the position. When the exact reason for a grade is unclear, Explain can show a supported observation and say where the evidence ends.
- Stockfish searches handle verified results more reliably. Supported public-game imports carry forward.
- Defend the Priest has 79 retained acknowledgements across the four voices. The review excluded one of the 80 submitted lines. These only appear on eligible quiet recorded moves where the coach lacks a supported ordinary explanation. They add no claim about why a move received its grade.
- Grading 5.1 recognises a compulsory king decoy into mate for Brilliant and a significant capture with a double attack on the queen for Great. An immediate mating loss in a position already evaluated as heavily lost can be a Blunder. Old saved grades are reanalysed. Accuracy and performance formulas stay unchanged.
- Broader grading research, profiles, Spectate and following, notifications, derived clocks and deeper coaching coverage move to [BestMove 2.2](docs/ROADMAP-2.2.md).

## 2.0.0

- Recognise opening names, variations and transpositions from 3,865 source lines. A recognised opening can still contain a mistake.
- Follow tactical connections across moves. See how a check opens a line, which defender moved away, and whether a later capture really completes the combination.
- Great needs a concrete resource as well as an important engine comparison. Brilliant needs a sound idea with demonstrated compensation. Miss identifies a specific chance. Allowing an immediate legal mate from a position the engine did not already consider a forced mating loss can earn Catastrophe even if the opponent overlooks it.
- Save Game Reviews in this browser, find earlier games and reopen a review where you left it. Existing games keep their PGNs. Older grades refresh using available analysis.
- Preview and choose a game from a multi-game PGN or a public Chess.com or Lichess import. Refresh keeps your inputs, keeps a game selected when available and labels older results if the request fails. Use a direct Lichess game link or PGN when username search fails.
- Try alternatives for either colour directly on the board. Resume takes you back to your game with its original scores. Show line and Explain share simpler playback and return controls.
- Ask for more detail about a move, its consequences, or a positional change. Whole-game summaries connect turning points with recorded replies and respect the documented result.
- Four local coaching personalities keep their individual voices. The coach combines compatible facts into an explanation and tracks repeated wording separately in games and experiments. BestMove 2.0 uses 1,509 approved Bible v5 components across 94 scenarios, including 1,500 distinct written templates and nine formatting records. Specialised v4.2 commentary remains available.
- Keep the ranked moves in Spectrum open as the engine updates its analysis.
- Reuse cached engine work, keep temporary experiments separate from saved history and restore earlier commentary on navigation. All explanations run locally.

## 1.12.0

- Coach Bible v4.2 brings personality-specific whole-game summaries, rare-move commentary and recorded termination events.
- Uninterested can step away for six plies and return. Review navigation continues during the absence.
- Find a game sits beside Import. Engine, analysis and coaching preferences live in Settings under Models & review.

## 1.11.1

- Coach Dialogue Bible v4.1 adds **Uninterested but Interested**, a talkative spectator who celebrates good moves and roasts the occasional blunder.
- Quiet moves get more varied, shorter reactions. Critical advice uses verified chess facts. The coach avoids repeated jokes and report language across the review.

## 1.11.0

- Coach Dialogue Bible v3 replaces the v2 dialogue bank. Game Review remembers the selected Enthusiastic, Analytical or Uninterested personality.
- Coaching explains concrete replies, pieces and squares without quoting evaluation scores. In uncertain positions the coach names the preferred move and qualifies the explanation.

## 1.10.1

- Review explains the board effect or named continuation behind a grade. Great moves include the nearest verified alternative and the reason it falls short when the evidence shows one.
- A Coach voice setting switches between conversational and direct wording. Move numbers, notation, verdicts and evaluations use high-contrast colours on the cream coaching card.

## 1.10 · 1.10.0

### Coach dialogue

- Game Review uses the Coach Dialogue Bible v2 with verified move facts, actor-specific lines, stable phrasing and a game-wide humour limit.
- The alternative preview, summary, analysis tactics and Play hint reveal share the dialogue engine.
- The review explanation card now has a bright cream surface and dark text, with more room for the explanation.

## 1.9 · 1.9.0

### Game Review

- Review opens after all moves, refinements and totals are ready. The completion ring fades out and closes the gap above the scorecard.
- An updated outcome model distinguishes tactical misses, major errors and slower winning conversions. Accuracy follows the measured loss, and game rating draws on decision quality and rating context.
- Stockfish workers, raw readings and finished reviews are reused. Supported devices can refine critical positions with two workers.
- Shared board motion now shows captures, check and checkmate. Brilliant, Great and Catastrophe each have a distinct review effect.

### Coach authoring

- The standalone workbook includes a sentence constructor, 191 scenarios, evidence checks and JSON or Markdown draft exchange.

## 1.8 · 1.8.0

- Every reviewed move has a verdict and coaching note. The move list marks selected categories, and the scorecard expands with a single chevron.
- Catastrophe marks an approximately equal position that gives up a short forced mate which the opponent actually delivers on schedule. The mating sequence is graded Best through the final checkmate, which is Great.
- The review summary opens on the final position. Adjacent moves animate forward and back, while jumps render the destination immediately.
- Play supports local two-player games on the same device, including clocks, history, PGN sharing and review.
- Play, Analyse and Game Review use larger, borderless boards and consistent footer placement on desktop and mobile.

## 1.7 · 1.7.0

### Game Review

- Highlights sit above an expandable classification scorecard. Routine moves remain plain in the move list. Game rating is shown as a rounded one-game estimate.
- Review starts on move one. Show line animates up to six plies, Best demonstrates the preferred move, and Next plays through every intervening move to the next marked position. The replay arrows still step one ply.
- Review settings open in a compact dialog. Deep review is the default, with Stockfish 19 Lite and Full available as optional engines. Practise mistakes is paused.

### Boards

- Primary boards are larger in Play, Analyse and Game Review on desktop and mobile.

## 1.6.3 · 1.6.3

### Mobile review

- Keep the nearby move strip in view above the fixed review controls on typical phone screens.

## 1.6.2 · 1.6.2

### Game Review and sharing

- Desktop review keeps the board beside a compact scorecard or a coach panel with a move list, graph and replay controls. On phones, the coach sits above the board, with a swipeable move strip below it.
- The verdict, board highlights and move list use consistent grade colours and familiar chess annotations. Expand Explain for the full coaching note and the engine line.
- The scorecard compares competitive-position accuracy and estimated game performance, with phase accuracy available separately.
- Share opens the game’s PGN for copying or downloading across Play, Analyse and Game Review.

## 1.6 · 1.6.1

### Workspace redesign

- Desktop has a dedicated navigation rail, a larger board on tall displays and an inline move list on wide screens. The evaluation bar sits beside the board and follows board orientation.
- Mobile has an app-style bottom bar, full-width board controls and bottom sheets for settings and move history. Play puts setup first before the game begins.

### Game Review

- The scorecard puts both players and accuracy above the clickable game-momentum graph. Open highlights directly or start the guided review.
- Original grade symbols appear on the board and in the move breakdown. The review board has a parchment and evergreen palette with an option to use your workspace colours. Reviewed moves put the verdict and explanation above the available actions, with engine details expandable.
- Mobile review keeps the board, grade card and pinned step controls together.

## 1.5 · 1.5.0

### Guided review

- Start with key moments or inspect every move. Filter by player, phase or grade, jump from the graph and keep navigation within reach on phones.
- Replay the preferred line, retry an error on a separate practice board and check a specific decision more deeply.
- See a game summary, selectable turning points and a short practice queue at the end of review.

### Analysis

- Show provisional results earlier and spend refinement time on consequential decisions. Pause and resume without discarding completed scans.
- Distinguish queen trades from genuine offers and recognise when a move exposes a different piece. Prioritise immediate legal tactics and explain their concrete consequences.
- Weigh competitive decisions more heavily in accuracy. Played Elo is an experimental range where the game provides enough evidence.
- Compare resulting scores, loss and played rank in Spectrum. A deeper scan is optional and can be cancelled.
- Keep Standard and Full reviews separate and show an explicit choice if Full cannot continue.

## 1.4 · 1.4.0

### Game review
- A quick pass reuses the evaluation from the next position. A second pass spends the full search budget on critical moves.
- Move comments describe concrete threats, captures and continuations. The summary adds a played Elo estimate once each player has enough scored decisions.
- Search public Chess.com games by username and month directly from Review.

### Play and tactics
- Bots vary their move choices with human preferences and spend more time on their decisions when the clock allows.
- Added clickable move history, game navigation, board flip and PGN copy to Play. A regular board click clears manual annotations.
- Tactics tests natural captures even when the engine prefers to decline the offer. It can identify a blunder, sacrifice or trade and show the acceptance line.
- The analysis workspace returns to the previous tab when an automatic tactical alert clears.

## 1.3 · 1.3.0

### Play
- Added a separate board for local games against the bot with player names, six approximate strength levels, timed play, premoves and board annotations.
- Optional coaching starts with a prompt and reveals the motif, piece and move in stages. Coaching and suggestion arrows start off.
- Send a finished game directly to Game review.

### Analysis
- Player rows show PGN names, captured pieces and the material lead. The near seat is your side.
- Tactics groups alerts, your opportunities and your opponent’s threats. Open an idea to see the move and its targets on a preview board.
- Set up a position by placing or erasing pieces and choosing the side to move, castling rights and both names.

## 1.2 · 1.2.0

### BestMove Chess
- Renamed the site to BestMove Chess. Existing bookmarks and saved preferences still work.
- Legal destinations appear as soon as you press a piece. A dragged piece settles from where you release it.
- Large screens use a larger board beside a wider analysis panel. Five arrows show at least five candidate lines when available. Default line previews show up to three moves per side.
- On desktop, Move Spectrum adds a labelled loss scale, a clearer card for each band and a ranked comparison of scored moves.

### Tactics and review
- Added specific plans for both sides and ways to counter them. Tactics separates verified draw routes from conditional traps and shows urgent mates, draw opportunities and material wins on the board.
- Review compares moves at matching search depths and explains concrete ideas such as forks, development, open files and material exchanges when the line supports them.
- Full Stockfish 18 is available in Game review on compatible devices. It uses up to four threads and preserves the game when switching engines.
- Added opening book lookup and review annotations for a future opening dataset.

## 1.1.2 · 1.1.2

### Workbench
- Restored serif headings, brass accents and an emerald and parchment palette across the mobile and desktop workbenches.
- Made Release notes easier to spot on phones.

### Evaluation bar
- Redesigned the bar with marked White and Black ends, an even-position tick and a dedicated score display.
- The bar holds its last shape while the next position is evaluated, then moves smoothly to the new score.
- Forced mate and checkmate fill the winner’s side completely. Draws show an even split.

## 1.1.1 · 1.1.1

### Position analysis
- Selecting a line highlights its two squares and emphasises its arrow and notation.

### Game review
- Review arrows show the played move, the best alternative when applicable, and the engine’s reply to the played move.

## 1.1 · 1.1.0

### Mobile workbench
- Rebuilt the workbench around a centred board, a horizontal evaluation bar and swipeable Lines, Spectrum and Tactics panels.
- Game review keeps the board in view as you swipe between the move explanation, graph and game summary.

### Review and accuracy
- Added Forced for positions with one legal move. Forced moves do not contribute to accuracy.
- Review compares candidate scores from the same search depth when possible. Practically equivalent moves can share a Best grade.
- Recalibrated accuracy to give significant mistakes more weight and account for scores in forced-mate positions.

## 1.0.1 · 1.0.1

### Board
- Stabilised board sizing in mobile webviews and protected the playable board size on shorter screens.
- Added translucent glass-style recommendation arrows with colour-coded highlights.

## 1.0 · 1.0.0

### Workbench
- Fit the default board, engine lines, preview, spectrum, and tool controls into the viewport across desktop and mobile sizes.
- Refined arrow shapes, placement, and selection during analysis updates. Move history and tactics open on demand.

### Game review
- Show review progress, followed by a two-player summary with Endline accuracy, grade counts, and accuracy by game phase.
- Read player names and Elo from PGN tags. Chess.com imports can load available public avatars, and supported image tags are recognised.
- Give every reviewed move a dedicated grade card. It explains engine evidence such as a forcing reply, material capture, or change in evaluation and lets you inspect the best alternative.

## Alpha A.1 · 0.1.1-alpha.a

### Position analysis
- Best lines, an animated preview board and the colour-coded Move Spectrum share one workspace. Candidate scores follow the side to move, and the evaluation bar follows White.
- Auto shows the first search data as it arrives and refines lines and the spectrum in the background. Early tactical findings appear when the engine discovers them.
- Spectrum samples median and lower-ranked candidates when fixed loss ranges have gaps. A blunder needs a substantial loss.

### Game review
- Review a played or imported game in order, with an evaluation graph, move classifications and the option to reveal the best alternative from the preceding position.
- The separate Variation Board tab has become the inline preview. Study on board gives a continuation its own temporary line.

### Appearance
- Added Royal, Coral and custom square colours, two new piece sets, piece sizing, arrow styles and labels, and animation controls.
- Release Notes is now in the header.

## Alpha A · 0.1.0-alpha.a

### Chessboard
- Play both sides with click, drag or keyboard controls, then navigate the game or import and export FEN and PGN.
- Open an engine line on the independent Variation Board and continue it with your own moves.

### Analysis
- Stockfish 18 Lite searches locally and updates scores, arrows and principal variations as depth increases.
- Move Spectrum compares legal moves across five quality categories and leaves unsupported categories empty.
- Tactical alerts flag supported sacrifices and conditional opponent replies within the search budget.

### Appearance
- Choose a theme, board palette, pieces and analysis preferences. Settings are saved on this device.
