# BestMove chess intelligence development audit

[Phase 6.2](chess-intelligence-phase6.2.md) supersedes the historical classification notes below. See [release readiness](release-readiness.md) for the 2.0 candidate and the independent approval gate.

[Phase 6.1](chess-intelligence-phase6.1.md) records the selection rules, editorial derivative, 4,058-ID audit, whole-review and branch measurements, and rollback. The default build has zero v5 approvals.

The [Phase 5 integration report](chess-intelligence-phase5.md) records the verified Phase 4 base, unchanged final Bible, [per-ID decisions](phase5/audit.csv), [proof inventory](coach-v5-routing.json), normal-path fixtures, measurements and rollback. The four coach voices can use the test catalogue in a separate local build. The default build retains v4.2 and no v5 approvals.

## Historical baseline

The original baseline is `ebc8513`, with the v4.2 coach catalogue and the classification-table styling update. The planning-only roadmap at `dc8d05d` on `docs/openings-and-tactics-roadmap` matched the workspace copy. Its prior sequencing has been superseded by the combined development cycle. See the [scenario-by-scenario matrix](../coach-dialogue/v5-scenario-manifest.json) for scope and authoring status.

## Repository findings

| Code path | Baseline behaviour and gap | Development implementation |
| --- | --- | --- |
| `tile-ideas.js`, `coach-board.js` | One motif per move in the Analyse detector, two candidate plies, and a second fork implementation in review. Attack maps included pins and could overstate value. | Shared multi-finding move inspection. Legacy template routes are still needed where their proof rules and fields differ. Forks with few legal defences can get a bounded immediate-capture check. |
| `tile-ledger.js`, `tile-offers.js`, `fortune.js` | Loss in one accepted branch served as evidence of an offer. Equal exchanges, distant compensation and declined lines needed careful handling. Brilliant depended on the first engine move and a score gap to the runner-up. | Confirm fresh offers, replay conditional acceptance and recovery, retain same-square trade rejection, compare independently strong alternatives, and preserve the original accuracy values. Existing targeted offer searches are capped. |
| `open-wall.js`, `coach-position.js` | Some candidate plans and square-specific moves, but mostly heuristic. Acute move explanations and strategic observations were separate. | Preserve useful plans and add shared pawn and piece-structure observations. Endgame features identify geometry, with exact tablebase conclusions deferred. |
| `coach-tactics.js`, `coach-review-facts.js`, `coach-v3-facts.js` | Strong specific cases where legal capture or reply evidence exists. A few motifs had proof in review while Analyse showed only geometry. Other pools restated SAN or attached positions to arbitrary first-move markers. | Feed linked review evidence into the coach. Suppress mechanical narration. Keep distinctive legacy proof gates and prefer supported tactical causes. |
| `four-winds.js`, `ledger-pass.js`, `ledger.js` | Reuse position/engine caches, bounded candidate comparisons, and depth-based targeted refinement. Cached grades needed invalidating if criteria change. | Reuse existing PVs. Bump the classification model key to recompute conclusions while preserving reusable raw searches. Keep move loss and grade presentation separate. |
| `dealer.js`, `review-screen.js`, `lantern.js`, `tile-table.js`, `sparring.js` | Tactics could list the same incident as an alert, sacrifice and discovered attack. Preview used annotations from a root card after advancing. Play had its own limited hint detector. | Group by triggering route, add confidence and legal replies, play or step a separate board, update annotations per move, and permit explicit study on the main board. Add tactical review and graph jumps. Play hints use shared episode evidence. |
| `flower-book.js` | A second matching name overwrote the first. Some rows applied names earlier than the position supported, such as Ruy Lopez after 1…e5. | Preserve colliding legacy records. The starter book still sets Book grading. The full catalogue resolves display and naming independently. |
| `coach-game.js`, `coach-timeline.js`, `coach-dialogue.js` | Explicit metadata and some board endings were verified. A priority winner chose one summary preset. Upstream did not supply strengths or corroboration to that selector. A theme or rare event could dominate. | Keep the canonical v4.2 ending bridge and build a chronological list of evidence-backed swings with significance, duration and deduplication. Compose selected events and the recorded ending; retain the former preset for short or sparse games. |
| Compiler, canonical Markdown/JSON, approvals and workbook | Source approval is pinned by SHA-256. Unknown guard names and numerical fields cannot compile. At runtime, actor, personality, proof, token completeness and repetition affect delivery. The workbook lists scenarios and can draft/export text. It cannot establish detector support. | Leave canonical v4.2 files and workbook intact. Publish structured v5 authoring contracts, schema and validation. Add an audit hook for eligible versus rendered variants through the normal review selector. |

### Capability and uncertainty

| Family | Supports now | Needs further work before stronger claims |
| --- | --- | --- |
| Direct attacks | Geometric forks, including royal and multiple, absolute and relative pins, skewers, discoveries, checking moves, double check and selected legal pinned-defender cases. | Pins can allow moves along the line. A geometric attack may be illegal or too slow. Fork checks are capped at eight immediate replies and one possible recapture. Separate threats, batteries, X-rays, cross-pins and multi-stage exploitation need explicit proofs. |
| Defender manipulation and move order | A named legal removal followed by a capture in a replayed line. An intermediate check followed by a delayed legal recapture. Track several linked findings instead of flattening to one. | Attachment to target geometry does not establish necessary deflection. Verify alternative defenders, overload, decoy, interference, windmill, quiet tactical retreats and counterchecks over branches. |
| Sacrifice and conversion | Track acceptance and balance at each ply. Identify a fresh offer, recovery elsewhere, and conditional line. Detect when ordinary trades fail the offer gate. Score comparisons separate compelling offers from inferior moves. | Delayed recovery beyond the available PV, multi-piece commitments, positional compensation, all accept/decline outcomes, and perpetual/promotion/stalemate compensation require richer branch evidence. |
| Mates and draws | Actual checkmate, verified back-rank and smothered geometry, underpromotion mate, and legacy rare mating patterns supported by exact played positions. Separate legal draw routes, draw claims, actual result and conditional checking lines. | Most named mating patterns are still pending. A legal mating line cannot prove a forced mate or a unique defence. Engine mate reports are distinguished from terminal evidence. Named fortress or tablebase claims remain unavailable. |
| Position and endgame | Pawn islands/chains, doubled/isolated pawns, rook presence on files and the seventh, pawn passers, bishop pair colours, nearby opposition, rook behind passer, opposite-coloured bishops and a conservative pawn-race cue. | Higher-level ideas such as triangulation, Lucena, Philidor, corresponding squares, blockades and long-term compensation need position-specific fixtures and proof. No general principles are treated as forced advice. |
| Tactical lifecycle | Available in Analyse; created, executed, missed, allowed and prevented in review for selected concrete routes. Missed requires a worse measured outcome. Material recovered in a recorded sequence is separated from conditional possibilities. | Continuation, neutralisation, and logical refutation have partial coverage. Multi-motif evidence in one route cannot be counted as independent chances. Similar routes across non-adjacent episodes may still need deduplication. |
| Visual presentation | Responsive cards, associated squares/arrows, step and autoplay controls, legal alternatives and opt-in study. Summary links to selected events and separate tactical counts. | Alternatives may be legal previews without a searched refutation or payoff. Main-board annotations remain partly independent of the new card layer. Lines and Spectrum still use their existing primary layouts. |
| Coaching | Known position/branch-specific evidence can foreground a tactical explanation, deterministic opening name, verified comparison or short reaction. Existing absence survives. | Several meaningful v4.2 templates still lack proof or routes. Narrative and attempt tracking are incomplete for rare cases. A larger real-game corpus is needed to establish broader reach. |

## Openings and classification

The selected source is the [Lichess chess-openings repository at 48a8c0e](https://github.com/lichess-org/chess-openings/tree/48a8c0e733facfdc9a3723fe882e51ec28014074), published under CC0-1.0. Raw A–E TSVs, licence, citation and commit are checked in. The build replays every SAN sequence with chess.js. The official source has ECO, name and PGN columns. BestMove keeps the original strings, decomposes family and variations, and assigns a stable row ID for this snapshot. There is no alias column. An explicit parenthetical alternative is retained as a search term rather than inferring aliases from similar names.

| A | B | C | D | E | Total imported | Rejected |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 823 | 781 | 1,250 | 644 | 367 | 3,865 | 0 |

There are 3,177 distinct names, 308 names represented by multiple paths, 3,865 position keys and zero collisions in this source snapshot. The catalogue retains multiple candidate records for a position if future snapshots add collisions. Exact legal history can break ties. Ambiguous same-family matches fall back to their shared family. Cross-family ambiguity preserves the previous verified label. Rewinding and branching have independent histories. Effective en passant uses chess.js legal FEN. Unmatched custom roots have no history-based name.

Review classification precedence starts with Forced and verified terminal readings. Match the actual move and the candidate line, reject incomparable or bound score pairs for exceptional claims, preserve Best’s near-tie rule and use the existing expected-score loss calibration for ordinary quality. Brilliant can overlay Best, Excellent or Good when comparative depth and proof of a meaningful offer support it. Great can recognise strong resistance or recovery compared with a clearly worse runner-up. Book still uses separate starter data. Miss and Blunder use the existing outcome-loss precedence. In Phase 6.2 a verified new immediate mate against the mover takes Catastrophe precedence even without conversion. Longer converted sequences retain a separate gate, with no automatic Great for the final mate. The change does not inject accuracy bonuses for impressive grades.

### Permanent Nd3+ regression

Review the legal prefix in [nd3.pgn](../tests/fixtures/intelligence/nd3.pgn). At 11…Nd3+, Black gives check and reveals the bishop’s c5–g1 diagonal. Bxd3 is legal and Bxg1 restores the three points of material offered. Kd1, Kd2 and Ke2 are also legal replies. The d3 knight also attacks c1. The bounded reply check finds escapes from an immediate profitable fork capture, so that relationship is separate from the bishop tactic.

Fixed-depth mover-relative scores from the included Stockfish builds were:

| Engine | Depth and search | Best or Nxg4 | Nd3+ |
| --- | --- | ---: | ---: |
| 18 Lite | 16, MultiPV 6 | Nxg4 +4.17 | +3.44, rank 3 |
| 18 Lite | 18, individual root searches | Nxg4 +4.17 | +3.44 |
| 19 Lite | 16, MultiPV 6 | Nxe4 +5.86 | +4.71, rank 4 |
| 19 Lite | 18, individual root searches | Nxg4 +5.76 | +4.65 |

Both engines also searched all four legal replies after Nd3+ at depth 16. Bxd3 was ranked best for White in both. Stockfish 18 Lite scored Bxd3 at −3.29 from White’s perspective, against −5.88 for Kd1, −5.97 for Kd2 and −6.78 for Ke2. Stockfish 19 Lite also ranked all three king moves below Bxd3. This supports showing the acceptance as the principal defence while preserving the three legal alternatives.

The old exact-root bonus could never make Nd3+ Brilliant on those rankings. The new score policy permits a different root when comparatively sound and supported by the material sequence. The depth-18 Stockfish 18 pair still produces Good under the tested thresholds, and tests cover a comparably stronger temporary-sacrifice alternative that earns Brilliant. Different search budgets and engines may change the grade. The coach can explain the temporary offer regardless of that label.

## Verification and next evidence work

Run the existing build, tests and coach compiler. Run the new importer, v5 manifest validator and intelligence benchmark. The benchmark separates positive/negative held-out motif checks, measured search timings, and observations from ordinary review planning. One legal continuation, one short review sample and a few geometric labels are deliberately insufficient to estimate precision across the entire ontology.

Before activating unsupported v5 claims, add a larger labelled set with legal and superficial motifs for each side, more named mating patterns, verified defensive alternatives and a wider game-summary corpus. Puzzle labels are candidates for sampling and human verification, since a theme may describe the intended solution but omit related motifs. Tablebases should stay optional. An external lookup would require consent and connectivity and sends a board position off-device, while local tables increase download and storage requirements. Compare endgame coverage and resource requirements before adding either path.

The [Lichess puzzle export](https://database.lichess.org/#puzzles) is CC0. Its first UCI move is the opponent’s setup, so the benchmark starts the demonstration at ply two. Four published samples are available in the supplemental probe. Their theme tags are compared with detected motifs, and are treated as weak labels. Sample selection is too small for population estimates. The [Lichess tablebase server](https://github.com/lichess-org/lila-tablebase) is an optional later integration to evaluate, particularly for rule-sensitive exact endgames.

## Phase 2 continuation

The [Phase 2 audit](chess-intelligence-phase2.md) records the local review library, import and variation architecture, newer detectors and benchmark results. The current manifest counts 123 shared, 36 legacy, 99 partial and 57 unsupported contracts. Shared describes a bounded implementation or presentation path. Each scenario’s fixtures and verification requirements govern which claims can be authored and activated.

## Phase 3 continuation

The [Phase 3 audit](chess-intelligence-phase3.md) explains how a legal position now becomes linked evidence, a Tactics demonstration, a move-specific coach message and a chronological game event. It also records coverage gaps and the results of the 300-position external theme sample.

## Phase 4 follow-up

See the [coaching audit](chess-intelligence-phase4.md) for the current planner, targeted detector changes, staging and integration checklist. The [runtime contract](coach-v5-runtime-contract.md) and [measured results](intelligence-benchmarks.md) separate detector support from actual message selection.

## Phase 6 follow-up

See [the Review and Explain implementation](chess-intelligence-phase6.md) for the action bar, save boundary, independent chronological selection, 105 runtime projections, real-bank tests and comparison with [Phase 5](chess-intelligence-phase5.md). Only local test builds contain candidates.
