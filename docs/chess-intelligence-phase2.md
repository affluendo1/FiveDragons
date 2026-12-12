# Chess intelligence Phase 2

This milestone continues the intelligence development branch from c8dcd53. The Phase 1 audit, benchmark and v5 authoring contracts were reviewed against the active import, scheduler, rendering, review and coaching code. The existing worker, board renderer, review model, opening catalogue and canonical v4.2 bank carry the new work.

## Saved Game Review

IndexedDB version 2 of bestmove-review preserves the existing bounded raw analysis store and adds two stores. The library index holds small cards with player names and ratings, result, date, ending metadata, source, opening and ECO where identified, final FEN, timestamps, cursor and accuracy. The payload holds the original PGN and structured report with grades, evaluations, tactical records, highlights, and the versioned engine settings. Reconstruct the initial position, original moves, summaries and dialogue when loading a saved report. Existing public player portraits are derived from PGN/source identity through the scorecard path. Miniature cards use local board and piece assets.

A completed analysis writes index and payload in one transaction. A source ID pins a provider game when known. Otherwise SHA-256 covers the normalized starting position, move history and identifying PGN headers. Distinct provider IDs and different histories can coexist even when boards finish in the same position. Reanalysing a game replaces its saved snapshot. Deleting a review deletes both persistent library records after confirmation. The separate recent engine cache retains its existing small eviction policy and is not exposed as game history. Browser quotas trigger a clear save failure while the active review remains available. The version 1 cache does not contain original PGNs. It migrates as a reusable raw cache without creating fabricated library cards.

Open only the card index for the recent grid and complete library. Recent shows seven reviews and the complete library pages in sets of 18. Opening a card validates the saved PGN and its final position and identity. A compatible snapshot opens without full analysis. A model or engine mismatch offers explicit reanalysis. Reanalysis can reuse raw searches when engine package, timing, root and search arguments match. A user can export a PGN even if stored analysis no longer passes compatibility checks.

## Import sources

Review opens on the library when no review is active. New Game Review offers PGN, Chess.com and Lichess. Paste, file upload and file drop share validation. A file can hold multiple games and the interface deliberately lets the user choose. The preview shows the actual final board, names, ratings, result, source and available metadata. Unfinished games show their recorded plies. Standard games that start from a valid FEN are supported. Unsupported variants are rejected.

Chess.com uses the public Published-Data API. Public live and daily game links filter a player's public monthly archive by exact game ID. The latest month can be inferred if the month is omitted. Lichess uses the documented single-game export endpoint or up to 20 completed public games by username. Requests omit credentials, cancel when the source changes, and set a timeout. Both providers share PGN validation and duplicate detection.

The live Lichess public PGN request succeeded. The development network received a 403 challenge from Chess.com. The Chess.com interface, archive selection, matching and error flow were checked with mocked responses. [Chess.com PubAPI documentation](https://support.chess.com/en/articles/9650547-what-is-the-pubapi-and-how-do-i-use-it) · [Lichess API specification](https://lichess.org/api)

## Interactive review

Retry copies the position before the highlighted original move. Making a legal move directly starts from the displayed position. When that position comes from Best or Show Line, the user branch copies the applicable engine prefix. The original game’s cursor, pane, demo kind and demo step are recorded as the anchor. Resume returns to the anchor, card, annotations and original history. The original PGN remains the source for sharing and the completed report remains the source for the graph, scorecard, summary and saved game.

A temporary variation owns its moves and analysis. Both colours are playable with the normal board controls. Rewinding and playing a different move forks a sibling continuation. Branch moves are attached to the original move in the history, and can be reopened during the review session. The session retains up to 24 branches and the engine retains up to 48 compatible experimental comparisons. User variations have no persistent storage footprint.

On a new move the board updates immediately and the coach card clears any old grade and displays an indeterminate comparison state. The engine reuses the review worker, and can reuse an exact, matched original line for the same root, move and settings. Otherwise it compares unrestricted candidates first, then searches the played and preferred roots together if needed. It waits for a final matched search, using shared grading and tactical evidence. The same depth and soundness checks apply to exceptional grades. A comparison missing dependable lines shows insufficient evidence. The interactive path does not apply the retrospective Catastrophe sequence rewrite.

While searching, further board moves wait for a complete verdict. Resume, navigation, settings, workspaces and game swaps can cancel immediately. A result is applied only to the active controller and exact rooted replay. Failed analysis is retryable. The coaching renderer uses local v4.2 wording and branch-specific evidence. The v5 manifest documents stricter comparison requirements for original versus experimental moves.

## Evidence and coverage

| Area | Phase 2 addition | Proof boundary |
| --- | --- | --- |
| Line geometry | Batteries, X-rays, cross-pins and two-piece threats | A line or target relationship. Material remains conditional. |
| Manipulation and move order | Deflection, overloaded recaptures, interference, intermediate captures and checks, square clearance, counterchecks and delayed recovery | A legally replayed route with an explicit affected target. Alternative responses can upset the outcome. |
| Named checkmates | Ladder, Arabian, Anastasia’s, Boden’s, epaulette and dovetail | Actual checkmate plus the defining local geometry. |
| Recorded sequences | Scholar’s, Legal’s and Opera mate | Standard starting position, recorded move pattern and correct mating geometry. |
| Position | Protected knight outposts, backward and hanging pawn structures, thin pawn cover, passer blockades and rook cutoffs | Narrow position features. They do not establish a best move. |
| Lifecycle and narrative | Material threats allowed, attempted ideas refuted in checked lines, deduplication of repeated episodes, and an endgame transition cue | A mating attack claim requires explicit mate evidence. The original recorded result retains priority. |

The Nd3+ fixture and calibration assertions remain active. Higher-level work still includes decoys and desperados across alternative replies, stronger multi-piece and defensive sacrifice proofs, broader neutralisation and refutation tests, named patterns such as hook and Morphy’s mates, and exact endgame theory including Lucena, Philidor, zugzwang and triangulation. Some continuation families have a limited detector and still need broader positive and negative examples.

The [v5 scenario manifest](../coach-dialogue/v5-scenario-manifest.json) covers 315 contracts, including 22 interactive review contracts. Its split is 123 shared, 36 legacy, 99 partial and 57 unsupported. The [authoring specification](../coach-dialogue/BestMove-Coach-Dialogue-Bible-v5-Specification.md) distinguishes original play, a displayed engine demonstration, a temporary user move and a conditional reply.
