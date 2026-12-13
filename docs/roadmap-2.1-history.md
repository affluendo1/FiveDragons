# BestMove 2.1 historical evidence design

The replay design carries forward from the original planning commit `04bd0dc8eea7e9b9fd07100005d1c05c5a96571c`. Its implementation now spans Phases 3 and 5, with consumer integration in Phase 6. [Revised roadmap](ROADMAP-2.1.md)

## Source capability audit

Paths in this audit are under [pavilion](../pavilion/). “Supported” refers to the stated operation only.

| Path and responsibility | Released behaviour | Boundary for 2.1 |
| --- | --- | --- |
| `chess-evidence.js` and `tactical-proof.js` | `inspectLine`, `linkTacticalEpisode`, `abandonedDefence`, `tacticalRefutation` and `defenceCoverage` connect legally replayed steps, replies and material paths | Strong local proof. A sample line cannot certify every defence or a relationship after the line ends |
| `review-results.js` | `episodeFact` retains source, root FEN, lifecycle, end key, mechanism, descriptions, payoff and up to 16 continuation moves. `tacticalContinuation` checks earlier executed or branch-created events within eight plies | Compact delivery facts lose some participant identity. Capture raw roles before reducing them to display strings |
| `coach-decision.js` | `recordedMessage` has specialised exchange and accepted-check paths. Its later-capture scan looks back up to twelve plies for a particular discovered recovery and stops on square involvement | Useful when the recovering piece stayed there. A general identity proof must also survive relocation |
| `coach-review-facts.js`, `coach-tactical.js` | `reviewCases` handles draw, mate and missed opportunities. `rankTactics` favours refutations and allowed or missed resources on adverse grades, suppressing incidental continuations | Preserve decision relevance. A distant callback can be correct yet unhelpful |
| `coach-plan.js`, `coach-routes.js`, `coach-compose.js` | `validEvent` checks root, move path, prior notation and replays recoveries. `projectTactic` separates prose and SAN. Resolver checks enabled routes, slots, claims, exclusions and limits | Current continuation proof assumes one matching sequence. Do not pass discontinuous history through that guard |
| `position-evidence.js`, `coach-observe.js` | `positionFeatures` supplies pawn groups, file states, outposts, rook and king features. `observeBoard`, `changedCoverage`, `legalEffect` and `mobility` supply local observations and annotations | A detected feature has no general game-long interval or guaranteed dialogue consumer. Reply counts do not prove persistent restriction of a specific piece |
| `openings.js` | `identify` caches per-move-array states from the standard root, retains earlier matches and avoids family downgrades. `match` prefers exact paths, can flag transpositions and narrow ambiguous names to a family | Retained display identity differs from a fresh match. Ambiguous family data cannot establish a specific variation |
| `coach-dialogue.js`, `coach-diversity.js`, `coach-explain.js` | Chronological ordinary planning, protected events and local fallbacks coexist with wording signatures, relationship penalties and a separate detailed ledger keyed by resolver and voice/viewer | Wording history answers “have we said this?” Chess history must answer “does it still hold?” |
| `review-variation.js`, `review-library.js`, `review-cache.js` | Separate branch interaction and comparisons, saved game payloads, lightweight cards and reusable analysis | History should be derived on demand without touching game identity, storage schema or PGN |
| `review-narrative.js`, `coach-dialogue.js` | `reviewNarrative` assembles turns, episodes, character, opening and outcome. `coachSummary` protects specialised endings | Selected turns can carry consequences richer than the available summary slots |

The [scenario manifest](../coach-dialogue/v5-scenario-manifest.json) classifies 146 contracts as shared, 36 legacy, 92 partial and 41 unsupported. This is an implementation inventory. Check `coach-routes.js`, the [sidecar](release/sidecar.json), policy and observed decisions separately. For example, `lifecycle.missed` has a route and 24 authored records but no approved v5 IDs. Specialised local or legacy explanations can still appear. No general historical proof exists for an arbitrary long forcing chain, strategic intent or exact theoretical endgame outcome.

### Architectural limitations

1. **Different keys answer different questions.** A position key supports transposition. A move prefix proves ancestry. A participant ID proves identity. The same position after a repetition can have a different history.
2. **Continuation and persistence diverge.** A line can leave the principal variation while a ray remains open. Conversely an identical attack can disappear and return inside eight plies. Increasing either lookback cannot settle continuity.
3. **Several consumers rebuild context.** Recorded decisions, detailed replay and summary payoff checks use related tests with different output needs. Share the verified link and keep separate delivery rules.
4. **Summary selection has a structural bottleneck.** `planSummary` offers a completed tactical episode only without turns and with exact recorded continuation, payoff and square. `composeGameNarrative` protects a played payoff, a turn carrying a consequence or a preserved ending against replacement. Thus the qualifying recorded episode itself can prevent selecting the staged text. Other gates require coverage of every turn, a maximum of five components and 550 characters including the final length check. Metadata conflict short-circuits composition. No transition IDs are approved. The [benchmark](release/benchmark.json) records selected summary IDs only, so attributing precise fallback shares to these gates would require new traces.

## Historical evidence architecture

### Ownership and contracts

Start with ordered arrays, participant indexes and typed links. A separate graph database or service would add no useful proof. Proposed names below are internal records, never automatic template fields.

| Record | Minimum contract | Owner and invariant |
| --- | --- | --- |
| HistoryRoot | `initialFen, rules, prefixId, parentPrefix, moveCode, ply, origin` | Proposed `pavilion/review-history.js` interns a prefix for each legal move including promotion. Position zero is the supplied root. Preserve full FEN counters for numbering |
| PieceTrack | `pieceId, colour, rootSquare, initialRole, roleChanges[], squareChanges[], capturedAt?` | Replay owns a 64-square map. Identity derives from root and original occupied square, independent of current role |
| EvidenceEvent | `id, prefixId, ply, kind, actor, beneficiary?, roles[], squares[], proof, sourceRef, detectorVersion` | Detector emits typed participants and board facts. Key by version, prefix, kind, ordered roles and distinguishing squares. Canonicalise unordered groups, compare full keys on hash collision |
| RelationInterval | `id, predicate, subjects, object, firstSeen, lastVerified, endExclusive?, endReason?, witnesses[]` | Index opens at first proof, records changes and closes on failure. An unknown gap ends continuity. Mark root features as pre-existing |
| EpisodeLink | `fromId, toId, relation, episodeId, proofRefs[], objective?, outcome?, materialPath?` | Tactical or positional verifier owns each edge. Require chronological witnesses, with explicit within-ply step order. No circular proof |
| EvidenceView | `prefixId, throughPly, consumer, origin, analysisKey, allowedOutcomeRange?` | Planner exposes immutable, scoped queries for active relations, changes at a ply and verified predecessors. Forward outcomes require a separate recorded-only query |

Use one-based plies for events and convert zero-based entry indexes once. Render move numbers from the before-FEN and side, including a Black-to-move custom root. Keep source origin (recorded, experiment, engine, illustration) separate from proof type. Store exact root and ordered legal moves once via parent links. Avoid copying a growing path into every event.

### Replay and identity

Seed each occupied square even when multiple queens already exist. Never infer how a custom position arose. On each legal move validate before-state, move the tracked ID, retire the captured ID at its actual square, move the castling rook too, and record the after-state. En passant removes the pawn off the destination. Promotion keeps the pawn lineage and appends a role change to queen, rook, bishop or knight. Use the role at each cited event. A rook arriving on an exchanged rook’s square receives no earlier duties. Moving away and returning preserves identity but may end a relationship.

Check map against the replayed board after every test ply. On invalid input discard unverified suffix links, retain the unaffected original review and record a diagnostic reason. Derive from legal replay already used by review, never from SAN text parsing or rendered labels.

### Cache and branch boundaries

Attach transient indexes to immutable report lifetimes. Cache board facts by history and detector version, evaluated claims additionally by engine, settings and report revision. Cache wording separately by resolver/package, consumer, voice, viewer, ledger version and exact path. Late opening availability invalidates dependent plans deterministically. Never persist full indexes, legal reply trees or dialogue in library cards.

Fork a read-only prefix at the **displayed** position, including any demonstrated steps with their own origin. Copy active interval state on write. A child may read ancestors only through its fork, then its own path. A recorded interval's eventual end, future payoff or summary must be invisible even when its start precedes the fork. Clip indexes and reverse links too. Keep identical experimental moves scoped separately from recorded facts. Discard stale generations on navigation, cancel or game switch. Resume restores the exact anchor and ledgers. Rebuild from original moves on reload without a database migration.

## Tactical continuity

- **Start and deliver.** Extend `chess-evidence.js` and `tactical-proof.js` upstream of `episodeFact`. Preserve the eight-ply and twelve-ply fast paths. Add RelationInterval and EpisodeLink for attacks, pins, defensive coverage, offers and exchange chains. Give fast and historical paths the same episode ID when witnesses agree. Count one opportunity with several stages.
- **Mechanics.** Record creation or preparation as a concrete board delta. Track attacker, victim, defending duty, ray and legal responses. Recheck the relationship after each relevant move, including king movement, changed blockers and pinned defenders. For a pin exploit, prove the same restriction still excludes a relevant legal recapture. For defender removal compare coverage before and after, check substitutes and show the relevant capture. Mere departure supports only a change of coverage.
- **Resolution.** Link acceptance to the actual captured offer. A reply that leaves the offer open is a non-acceptance on that ply. Close it when unavailable. Track intermediate material changes, promotions and final balance relative to the pre-offer board. Require a linked recovery mechanism, even when material returns elsewhere. Distinguish capture of the recovering piece from recovery itself. A stronger unrelated capture breaks the explanation.
- **Defence.** Distinguish preventing a demonstrated alternative, neutralising an existing resource and refuting an attempt by a specific reply. If alternatives remain unsearched say which line was stopped. Promote an engine possibility to a recorded step only after exact replay.
- **Gate.** Feed review, Tactics and branch previews from the same witnesses. Pass the named sequences and long-gap pairs in the regression matrix below, including interrupted rays and competing defenders. Index active duties by square and participant, expire invalid links and measure simultaneous threats. Exclude unrestricted sacrifice compensation and exhaustive search.

## Persistent positional features

Start from `positionFeatures` and `changedCoverage`. Build interval adapters with explicit dependencies, tested against a full recomputation oracle. Consumers are ordinary observations, Explain and summary candidates. Begin with reliable pawn and file features.

| Family | Track and update | Allowed conclusion and stopping condition |
| --- | --- | --- |
| Isolated, doubled, hanging pawns and chains | IDs, adjacent files, pawn support edges and group membership after pawn moves or captures | Describe when isolation began, later attacks and the actual capture. Close or split when support or membership changes |
| Passed, connected and protected passers | Same pawn, enemy pawn corridors, companion and supporting IDs | Trace advances and promotion. Expire protection separately, close pawn state at promotion or capture |
| Open and semi-open files, coordinated rooks | File occupancy by colour, rook IDs, unobstructed connection and entry ranks | Connect file occupation to actual penetration if the path remained usable. Recheck after interposition or pawn arrival |
| Pins, batteries and defence | Ray, blocker, attacker, defended unit, legal recapture conditions | Distinguish alignment from active coverage. Recompute when a blocker moves or a king comes under check |
| King cover, outposts, weak squares and mobility | King-relative pawn mask, pawn challenges, supporting pieces, legal exits for the relevant side | Report observed changes. Reset shelter on castling. Keep heuristic weakness and restriction experimental until independently defined and tested |

For each predicate emit onset, maintenance without repeated commentary, challenge, change, demonstrated use and resolution where applicable. An isolated pawn can remain isolated after advancing. A new pawn on its old square is a separate subject. A capture establishes what happened, while a claim that isolation made it unavoidable requires additional proof.

**Gate.** Interval endpoints and subjects agree with the oracle on both colours and near misses. Demonstrate a surviving passer, a challenged outpost, a repaired structure and a lost defence. Profile dense pawn positions. Exclude universal strategic advice and speculative long-term compensation.

## Opening and strategic context

- **Opening stream.** Extend the existing cached timeline with match ply, catalogue candidates, exact path versus transposition, family, variation, ECO when unambiguous, and retained-versus-fresh status. Keep announcement state in the wording ledger. If a tactic wins priority, retain the match for a relevant later explanation or summary. Suppress stale announcements after refinement. Use actual development, central attacks or pawn changes as independent witnesses.
- **Game stream.** Extend `reviewNarrative` with chronological spans carrying start/end, comparable samples, lead side, phase, related episode IDs and uncertainty. Reuse the current swing and conversion logic first. Require sustained readings across replies, ignore provisional or incompatible scores and end spans at data gaps. Keep the existing four-entry endgame confirmation. Never use catalogue absence alone to date the middlegame.
- **Interpretation.** Group successive distinct inaccuracies by side and compare their accumulated effect to the largest single change. Attribute repeated misses only to separately verified opportunities. Count one surviving threat once. A defensive sequence requires specific threats and actual answers. Describe a failed attack when its objective was neutralised. Use durable structural changes for gradual deterioration and repeated verified forcing resources for initiative. If only evaluations survive, report just the change of advantage. Track simplification, material retention and recorded result separately for conversion.
- **Gate.** Reuse cached opening states and one ordered pass over entries. Require correct transposition and ambiguity handling, a suppressed announcement, clean and failed conversions, multiple reversals, noisy equal play and incomplete metadata. No new opening theory or grade thresholds.

## Evidence projection and language budgets

### Proof rules

| Evidence available | Maximum claim | Reject |
| --- | --- | --- |
| Geometry or board predicate | Attack, alignment, file state, observed restriction | Guaranteed gain, safe square or best strategy |
| Legal replay or checked reply | Specific legal option from that root | Claim that a response is forced from a single line |
| Conditional or engine-supported line | “If” consequence or strongest measured alternative, with search provenance | Recorded history or exhaustive proof |
| Bounded exhaustive result | Quantified result for the checked scope and horizon | Unbounded inevitability |
| Recorded step | Exact actor and actual effect. Numbered SAN belongs in labelled technical evidence | Intent or inevitability |
| Historical link | Same participant, uninterrupted relation or demonstrated dependency according to witnesses | Causation from chronology, similar notation or score movement |
| Missing, contradictory or unresolved | Narrower verified fact or omit | Guessing missing placeholders |

Keep proof dimensions separate. A recorded fork can be geometrically verified while its material return remains conditional. Never promote certainty merely because two claims are composed. Retain the existing comparison requirements in `review-variation.js`, including matching rooted history/settings and non-provisional, unbounded same-depth centipawn comparisons at depth 13 or higher where required. First-ranked claims require unrestricted root evidence.

### Projection and grammar

Extend the [runtime contract](coach-v5-runtime-contract.md) with a proposed internal history reference carrying `sourceEventId, priorPly, currentPly, subjectIds, relation, proofRefs, outcomePly?`. Resolve each reference against the view before projecting declared fields. Keep `priorMove`, legal `payoffMove` and `payoffSquare` as internal or technical fields. Ordinary prose uses verified semantic roles and prior-event phrases. Legacy `payoff` prose requires re-realisation or validation before it can enter the ordinary card. Bind `defender` only for the witnessed role. Actor, beneficiary and viewer remain distinct. Never render internal status codes.

Treat persistence, interruption followed by recurrence, and enabling a later move as different predicates. A dependency needs a before/after change, preserved intervening conditions and a demonstrated use. Require a separate approved route or explicit contract amendment for any newly permitted scope. Omit templates needing unavailable optional tokens. Deduplicate by episode, proposition, subject and time, then apply existing lexical checks. Keep a complete single explanation on failed composition.

| Voice | Ordinary components / characters | Explain components / characters | Historical emphasis |
| --- | --- | --- | --- |
| Enthusiastic | 3 / 285 | 4 / 445 | Reward a well-timed connection when it simplifies the lesson |
| Analytical | 4 / 345 | 5 / 510 | Identify mechanism and exact limitation |
| Uninterested | 2 / 155 | 3 / 235 | One useful consequence, often no callback |
| Uninterested but Interested | 3 / 250 | 4 / 390 | Dry reaction to an actual development |

These character/component counts are existing upper bounds. Aim for one or two natural ordinary sentences with zero notation for all voices. Detailed Explain separates technical evidence from prose. [Coaching communication](roadmap-2.1-communication.md)

Preserve the seeded departure, six-ply absence, terminal interruption and return. An explicit Explain request must not consume the schedule. Protect legacy special events, speaker perspective and rare draw logic.

## Bible audit inventory

Join the [canonical variants](../coach-dialogue/phase5/dialogue-library-v5.json) to [release audit records](release/audit.json) by ID and reconcile “proposed” against the approved policy. Compare final derivatives in [recommendations](release/recommendations.json) before judging wording. Of 2,549 outside the package, 1,398 need a bridge, 481 individual use and fixture review, 24 are editorial holds, 18 need prose review, 595 retain specialised v4.2 handling and 33 await another consumer.

| Slice | Authored | Approved | Needs use and fixture review | Needs bridge |
| --- | ---: | ---: | ---: | ---: |
| Lifecycle | 188 | 30 | 26 | 131 |
| Narrative | 590 | 97 | 64 | 201 |
| Position | 337 | 217 | 1 | 60 |
| Defence | 157 | 43 | 0 | 19 |
| Opening | 47 | 47 | 0 | 0 |
| Continuation slot | 328 | 38 | 28 | 262 |
| Consequence slot | 333 | 52 | 32 | 188 |
| Transition slot | 174 | 0 | 24 | 102 |

Families overlap the slot breakdown. Remaining differences include other audit dispositions. The prior plan identified **84** disjoint slot candidates (28 + 32 + 24). The transitions split evenly across advantage, equaliser and reversal. Across the other two slots, 26 lifecycle candidates include eight allowed, eight prevented, four missed and three each continued and refuted. Review the tactical remainder for the precise mechanism, especially defender removal and temporary investment. Prioritise existing routes and proof projection in the rendered communication audit. Revisit these potential additions only where the surfaced lesson needs new wording.

### Contract decisions

- `lifecycle.continued` and `lifecycle.refuted` already have 17 and 13 approved IDs. Test new witnesses against existing permissions first. The 15 available, 16 created and 16 executed records all require bridges. For example, `v5.lifecycle.created.enthusiastic.001` announces an opportunity without identifying a payoff. Require a specific partner or revise it. Exclude game-tense wording such as `v5.lifecycle.executed.enthusiastic.001` from experiments.
- A transition such as `v5.narrative.reversal.enthusiastic.003` presupposes an earlier lead and changed pressure. Require two distinct ordered readings and a compatible following turn. No transition on a first lead or mere equalisation. Add negative tests for wrong side, repeated episode, missing beneficiary, displaced result and truncated close.
- Reuse positional observations for current facts. Longitudinal prose may need optional, typed earlier-square or subject-at-event values. Specify grammatical form and a complete fallback without each new field. Audit claims of necessity in isolated-pawn wording and legal ability in defender wording.
- `opening.identified` (24) and `opening.variation` (23) already cover the approved opening pool. Test a verified different move order as a separately qualified fact. `opening.opening-plan`, `opening.leaving-theory` and `opening.opening-trap` are partial contracts with no canonical variants in this bank. Current data supports concrete central-control and development observations alongside a name. Keep all three general claims blocked without independent theory or specific trap evidence. Never equate a catalogue miss with novelty.

## Consumer views and restoration

Keep **Show line | Explain | Next**, Return during demonstrations and Resume for experiments as an explicit action. Backward navigation reaching an unsaved branch root auto-resumes the recorded review. Home and Profile are separate shell views. [Application quality](roadmap-2.1-quality.md) Prototype historical playback within the existing Explain path only after text is useful alone.

| Consumer | Evidence view and expected behaviour |
| --- | --- |
| Ordinary | Current decision in one or two natural sentences with zero algebraic notation. Include an earned reference only if it clarifies the lesson. Mark documented later outcomes as retrospective |
| Explain | Earlier position, current change and optional actual conclusion. Put technical move text in separately labelled evidence. For long gaps show labelled snapshots and avoid animating an illegal jump |
| Show line | Separate engine path from its true root. Label a legal-only preview separately from a searched line |
| Experiments | Shared prefix and current hypothetical suffix only. Support either colour, retry from an earlier ply via navigation and preserve loading/cancellation |
| Summary | Completed original report, ordered significant links and documented result only |
| Analyse and Tactics | Reuse episode IDs where rooted history matches. A FEN alone starts local observations. Demonstration annotations belong to the visible step only |

Capture the original cursor, report revision, branch, board orientation, displayed opening, selected move, coach text, annotations and focus before playback. Clear stale arrows at every change. Clearly label earlier recorded play, later recorded outcome, engine alternative, illustration and user experiment. Fork from the exact shown board when a legal experiment starts. Cancel pending playback on navigation or disposal. Return, Escape and action toggles restore the original state without advancing. If restoration cannot be guaranteed, ship text-only references. Preserve keyboard focus, live announcements, reduced motion, touch targets and small-screen wrapping.

## Historical regression matrix

Add future tests beside [intelligence fixtures](../tests/fixtures/intelligence) and [classification fixtures](../tests/fixtures/phase62). Independently replay each line. Label subject IDs, valid interval, break ply, expected edge, permitted sentence meaning and forbidden inference before evaluating output.

| Positive | Paired rejection or boundary |
| --- | --- |
| Maintain a pin across 8, 9, 12, 13 and 24 plies, then exploit it | Unpin for one ply, re-pin, move the king or replace the victim. Reject uninterrupted history |
| Move a recovering bishop twice, return it and later exchange it | Exchange it first and put another bishop on that square. Reject identity by SAN or type |
| `Nd3+ Bxd3 Bxg1` then later `Rxg1` in the complete game | Decline, deviate or play a visually similar branch capture. No inherited recovery, no forced gain. Use `nd3.pgn` for the shorter prefix |
| `Nd2`, `Rxc4`, `Nxc4` with newly established recapture coverage | Pin or remove the defender, supply a different recapturer or pre-existing coverage. Reject an invented new duty |
| Both castles, en passant, captures on promotion and all four promotion roles | Wrong captured square, promoted piece confused with original queen, two identical rooks, Black-to-move FEN |
| Persistent isolated target, supported passer to promotion, rook entry | Structure repaired, support lost, pawn captured, file blocked or rook replaced |
| Real transposition, later refinement and tactic suppressing announcement | Family collision, retained stale match, custom start and unmatched continuation. No invented theory |
| Multi-turn comeback, repeated defensive saves, endgame transition and clean conversion | Noisy scores, unrelated losses, missing result, contradictory termination, time loss while ahead, short mate and special draw |
| Fork before the actual payoff, play both sides, reopen sibling, cancel mid-search | Same final FEN via different paths, future interval end visible in prefix, stale verdict after Resume |
| Reopen a 2.0 review and inspect late move first | Compare sequential, reverse, shuffled, reload and voice/viewer round trips. Check original PGN, accuracy, graph, cursor, annotations and summary |

Freeze the existing `qe6.pgn` depth-18 results (Catastrophe, Miss, Catastrophe, Best) as a 2.0 baseline. Adjudicate any changes from the stricter Catastrophe policy. [Grading research](roadmap-2.1-engine.md#stricter-catastrophe-eligibility) Preserve `complete.pgn` comparisons including Good for Nd3+, Miss for Rxf5 and Best for Rxg1 at their recorded settings. Do not generalise those grades across depths.

## Future clock provenance

Key recorded clock samples by original game and exact ply. Keep player side separate from orientation, track missing and estimated states, and clip clock access at the experiment prefix. Restoring recorded history restores the matching frozen clock state. [Clock timeline](roadmap-2.1-spectate.md#historical-clock-timeline)
