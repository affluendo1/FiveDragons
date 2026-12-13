# BestMove Chess 2.1 — The Connected Coach

**Planning document · provisional title · 13 December 2026**

Scope is limited to a proposed successor to the completed 2.0 release. Sections 2–4 audit the released tree. The remaining sections describe future decisions, experiments and acceptance tests.

## 1. Executive summary

When a bishop is captured on g1, the useful question may be “Is that the bishop that recovered the knight earlier?” A second, harder question is “Did the original combination win material?” The first needs reliable piece history. The second needs a defined exchange sequence and an accounting of what followed. Answering one never settles the other.

Build a small, replay-derived index beside the existing review report. Give pieces stable identities, track relationships while their predicates hold, and retain the moves that changed them. Let the existing planner decide whether a connection improves the current explanation. Use Explain for the longer story. Keep the current coaching path whenever proof runs out.

## 2. Released 2.0 baseline

Fetched `main` and dereferenced `v2.0.0` at **5087eb865561c2da293573866842a80b03fe198c**, released 13 December 2026. Use that tree for paired comparisons. The [release record](release-readiness.md), [approved policy](../release/policy.json) and [production measurements](intelligence-benchmarks.md) supersede provisional counts and pending notices in earlier reports.

| Released asset | Verified baseline |
| --- | --- |
| Opening catalogue | 3,865 legally replayed records, including transpositions |
| Authoring | 4,058 canonical components, 315 contracts |
| Approved package | 1,509 IDs across 94 routes, comprising 1,500 substantive templates and nine formatting records |
| Package SHA-256 | `74e664c06f0a95bfe3717615f8deefd85d31a75a8beb824751afc19615fcf8c2` |
| Regression record | 974 passing tests in the release report. Historical result, no new runtime test run for this plan |
| User experience | Four voices, deterministic local composition, saved reviews, PGN, Chess.com and Lichess imports, experiments, Explain, Show line and summaries |

Read the design history in order. [Foundation](chess-intelligence.md) established shared evidence and openings. [Phase 2](chess-intelligence-phase2.md) separated IndexedDB records and session variations. [Phase 3](chess-intelligence-phase3.md) linked mechanisms to outcomes. [Phase 4](chess-intelligence-phase4.md) introduced rooted claims and inspection. [Phase 5](chess-intelligence-phase5.md) bound authoring to evidence and review. [Phase 6](chess-intelligence-phase6.md) added detailed explanations, [6.1](chess-intelligence-phase6.1.md) chronological selection, and [6.2](chess-intelligence-phase6.2.md) classification corrections. Keep those boundaries.

## 3. Current capability audit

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

## 4. Identified architectural limitations

1. **Different keys answer different questions.** A position key supports transposition. A move prefix proves ancestry. A participant ID proves identity. The same position after a repetition can have a different history.
2. **Continuation and persistence diverge.** A line can leave the principal variation while a ray remains open. Conversely an identical attack can disappear and return inside eight plies. Increasing either lookback cannot settle continuity.
3. **Several consumers rebuild context.** Recorded decisions, detailed replay and summary payoff checks use related tests with different output needs. Share the verified link and keep separate delivery rules.
4. **Summary selection has a structural bottleneck.** `planSummary` offers a completed tactical episode only without turns and with exact recorded continuation, payoff and square. `composeGameNarrative` protects a played payoff, a turn carrying a consequence or a preserved ending against replacement. Thus the qualifying recorded episode itself can prevent selecting the staged text. Other gates require coverage of every turn, a maximum of five components and 550 characters including the final length check. Metadata conflict short-circuits composition. No transition IDs are approved. The [benchmark](release/benchmark.json) records selected summary IDs only, so attributing precise fallback shares to these gates would require new traces.

## 5. 2.1 objectives

Answer three questions when useful. What changed earlier? What remained true between then and now? What can we actually demonstrate now? Prioritise played consequences and concrete defensive obligations over resemblance. Make historical explanations available to both colours. Keep short quiet comments, all existing classifications, local deterministic execution and unchanged review controls. A correct decision to omit a callback counts as success on negative fixtures.

## 6. Proposed historical evidence architecture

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

## 7. Detailed development phases

Each phase should leave the released path usable. Evaluate proposed outputs in tests before changing visible selection.

### Phase 1 — Historical evidence foundation

- **Start and deliver.** Instrument the existing replay feeding `finalReview` and `ReviewVariations`. Produce HistoryRoot, PieceTrack, EvidenceEvent and scoped EvidenceView, a reference replay oracle and benchmark harness. Establish baseline output snapshots for all consumers first.
- **Scope.** Expose piece-at-ply and move-of-piece queries to tests and the existing inspector. No callbacks, persistent data changes or additional searches.
- **Gate.** Every legal fixture reconstructs every board and capture exactly, including both castling sides, off-square captures, promotions, repeated positions and custom roots. Random access, branch replacement and reload preserve all released messages with new features disabled. Profile one forward pass and bounded branch copies before proceeding.

### Phase 2 — Tactical episode continuity

- **Start and deliver.** Extend `chess-evidence.js` and `tactical-proof.js` upstream of `episodeFact`. Preserve the eight-ply and twelve-ply fast paths. Add RelationInterval and EpisodeLink for attacks, pins, defensive coverage, offers and exchange chains. Give fast and historical paths the same episode ID when witnesses agree. Count one opportunity with several stages.
- **Mechanics.** Record creation or preparation as a concrete board delta. Track attacker, victim, defending duty, ray and legal responses. Recheck the relationship after each relevant move, including king movement, changed blockers and pinned defenders. For a pin exploit, prove the same restriction still excludes a relevant legal recapture. For defender removal compare coverage before and after, check substitutes and show the relevant capture. Mere departure supports only a change of coverage.
- **Resolution.** Link acceptance to the actual captured offer. A reply that leaves the offer open is a non-acceptance on that ply. Close it when unavailable. Track intermediate material changes, promotions and final balance relative to the pre-offer board. Require a linked recovery mechanism, even when material returns elsewhere. Distinguish capture of the recovering piece from recovery itself. A stronger unrelated capture breaks the explanation.
- **Defence.** Distinguish preventing a demonstrated alternative, neutralising an existing resource and refuting an attempt by a specific reply. If alternatives remain unsearched say which line was stopped. Promote an engine possibility to a recorded step only after exact replay.
- **Gate.** Feed review, Tactics and branch previews from the same witnesses. Pass the named sequences and long-gap pairs in §11, including interrupted rays and competing defenders. Index active duties by square and participant, expire invalid links and measure simultaneous threats. Exclude unrestricted sacrifice compensation and exhaustive search.

### Phase 3 — Persistent positional intelligence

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

### Phase 4 — Opening and strategic context

- **Opening stream.** Extend the existing cached timeline with match ply, catalogue candidates, exact path versus transposition, family, variation, ECO when unambiguous, and retained-versus-fresh status. Keep announcement state in the wording ledger. If a tactic wins priority, retain the match for a relevant later explanation or summary. Suppress stale announcements after refinement. Use actual development, central attacks or pawn changes as independent witnesses.
- **Game stream.** Extend `reviewNarrative` with chronological spans carrying start/end, comparable samples, lead side, phase, related episode IDs and uncertainty. Reuse the current swing and conversion logic first. Require sustained readings across replies, ignore provisional or incompatible scores and end spans at data gaps. Keep the existing four-entry endgame confirmation. Never use catalogue absence alone to date the middlegame.
- **Interpretation.** Group successive distinct inaccuracies by side and compare their accumulated effect to the largest single change. Attribute repeated misses only to separately verified opportunities. Count one surviving threat once. A defensive sequence requires specific threats and actual answers. Describe a failed attack when its objective was neutralised. Use durable structural changes for gradual deterioration and repeated verified forcing resources for initiative. If only evaluations survive, report just the change of advantage. Track simplification, material retention and recorded result separately for conversion.
- **Gate.** Reuse cached opening states and one ordered pass over entries. Require correct transposition and ambiguity handling, a suppressed announcement, clean and failed conversions, multiple reversals, noisy equal play and incomplete metadata. No new opening theory or grade thresholds.

### Phase 5 — Composition, Explain and narrative integration

- **Deliver.** Route scoped links into `planMove`, `rankTactics`, `explainReview` and `planSummary`. Add inspectable rejection reasons for broken continuity, stale origin, missing witness, incompatible tense, repetition and length. Keep game-wide lexical penalties and an independent set of already-explained propositions. New evidence about an old subject can earn another mention.
- **Ordinary.** Prefer terminal truth and the immediate reason for the grade. Admit one compact callback when it resolves or changes a relationship. Suppress unchanged observations and weak similarities. A brief reaction remains valid.
- **Explain.** Select one chain of establishment, change and consequence. Reuse existing demonstrations as in §10. Compare an engine alternative only from the original decision root with compatible scores. Cache explanation decisions independently of click order.
- **Summary.** Rank actual consequences, lead duration, defensive recovery and relevance to the recorded finish. Merge equivalent episode references before selecting turns. Pair the early cause with the later result or state their chronology without asserting causation. Allow a verified tactical clause to fulfil a turn only if it covers that turn's required facts. Preserve protected endings and full legacy fallback. Instrument the first failed gate before attempting transitions.
- **Gate.** Compare against 2.0 blind to version across all voices and perspectives. Require exact restoration after demonstrations, coherent summaries and zero branch leaks. Measure cold and warm selection separately. No compulsory longer messages, control redesign or catalogue activation.

### Phase 6 — Bible alignment, editorial review and release verification

Use the existing manifest, compiler and independent review process. Deliver a compatibility delta, per-use fixture pairs, rendered examples, trace and workload comparisons, release packet and rollback rehearsal. Review held records before commissioning any gaps. Verify the exact approved artifact independently of staging. Gate on §§15–18, including payload growth and zero language-driven searches. Exclude automatic approvals, quota-driven expansion and changes to original submissions.

## 8. Evidence and dialogue contracts

### Proof rules

| Evidence available | Maximum claim | Reject |
| --- | --- | --- |
| Geometry or board predicate | Attack, alignment, file state, observed restriction | Guaranteed gain, safe square or best strategy |
| Legal replay or checked reply | Specific legal option from that root | Claim that a response is forced from a single line |
| Conditional or engine-supported line | “If” consequence or strongest measured alternative, with search provenance | Recorded history or exhaustive proof |
| Bounded exhaustive result | Quantified result for the checked scope and horizon | Unbounded inevitability |
| Recorded step | Exact actor, numbered SAN and actual effect | Intent or inevitability |
| Historical link | Same participant, uninterrupted relation or demonstrated dependency according to witnesses | Causation from chronology, similar notation or score movement |
| Missing, contradictory or unresolved | Narrower verified fact or omit | Guessing missing placeholders |

Keep proof dimensions separate. A recorded fork can be geometrically verified while its material return remains conditional. Never promote certainty merely because two claims are composed. Retain the existing comparison requirements in `review-variation.js`, including matching rooted history/settings and non-provisional, unbounded same-depth centipawn comparisons at depth 13 or higher where required. First-ranked claims require unrestricted root evidence.

### Projection and grammar

Extend the [runtime contract](coach-v5-runtime-contract.md) with a proposed internal history reference carrying `sourceEventId, priorPly, currentPly, subjectIds, relation, proofRefs, outcomePly?`. Resolve each reference against the view before projecting declared fields. Preserve `priorMove` formatting for numbered review moves versus branch SAN. Keep `payoffMove` legal SAN, `payoff` prose and `payoffSquare` the proven destination. Bind `defender` only for the witnessed role. Actor, beneficiary and viewer remain distinct. Never render internal status codes.

Treat persistence, interruption followed by recurrence, and enabling a later move as different predicates. A dependency needs a before/after change, preserved intervening conditions and a demonstrated use. Require a separate approved route or explicit contract amendment for any newly permitted scope. Omit templates needing unavailable optional tokens. Deduplicate by episode, proposition, subject and time, then apply existing lexical checks. Keep a complete single explanation on failed composition.

| Voice | Ordinary components / characters | Explain components / characters | Historical emphasis |
| --- | --- | --- | --- |
| Enthusiastic | 3 / 285 | 4 / 445 | Reward a well-timed connection |
| Analytical | 4 / 345 | 5 / 510 | Identify mechanism and exact limitation |
| Uninterested | 2 / 155 | 3 / 235 | One useful consequence, often no callback |
| Uninterested but Interested | 3 / 250 | 4 / 390 | Dry reaction to an actual development |

Preserve the seeded departure, six-ply absence, terminal interruption and return. An explicit Explain request must not consume the schedule. Protect legacy special events, speaker perspective and rare draw logic.

## 9. Bible authoring and integration strategy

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

Families overlap the slot breakdown. Remaining differences include other audit dispositions. Start with **84** disjoint slot candidates (28 + 32 + 24). The transitions split evenly across advantage, equaliser and reversal. Across the other two slots, 26 lifecycle candidates include eight allowed, eight prevented, four missed and three each continued and refuted. Review the tactical remainder for the precise mechanism, especially defender removal and temporary investment. A reasonable planning estimate is **a few dozen** potentially usable additions if roughly a quarter to half pass. This is a staffing assumption, with no minimum. Re-estimate after rendered review.

### Contract decisions

- `lifecycle.continued` and `lifecycle.refuted` already have 17 and 13 approved IDs. Test new witnesses against existing permissions first. The 15 available, 16 created and 16 executed records all require bridges. For example, `v5.lifecycle.created.enthusiastic.001` announces an opportunity without identifying a payoff. Require a specific partner or revise it. Exclude game-tense wording such as `v5.lifecycle.executed.enthusiastic.001` from experiments.
- A transition such as `v5.narrative.reversal.enthusiastic.003` presupposes an earlier lead and changed pressure. Require two distinct ordered readings and a compatible following turn. No transition on a first lead or mere equalisation. Add negative tests for wrong side, repeated episode, missing beneficiary, displaced result and truncated close.
- Reuse positional observations for current facts. Longitudinal prose may need optional, typed earlier-square or subject-at-event values. Specify grammatical form and a complete fallback without each new field. Audit claims of necessity in isolated-pawn wording and legal ability in defender wording.
- `opening.identified` (24) and `opening.variation` (23) already cover the approved opening pool. Test a verified different move order as a separately qualified fact. `opening.opening-plan`, `opening.leaving-theory` and `opening.opening-trap` are partial contracts with no canonical variants in this bank. Current data supports concrete central-control and development observations alongside a name. Keep all three general claims blocked without independent theory or specific trap evidence. Never equate a catalogue miss with novelty.

### Writing handoff

Prefer an incremental v5 addendum. After Phase 1 share an inventory for read-only triage. After Phases 2–4 freeze the proven fields and supply a writer with scenario and slot, use scope, voice budget, actor and tense, positive and near-miss PGNs, exact projected values, compatible partners, exclusions, expected rollback text and observed gaps. Request fresh writing only for uncovered verified relationships. Keep IDs and grammatical meanings stable. Version new contracts explicitly with migration guidance.

Keep original submissions immutable. Track derivative wording and original fingerprints. For each use require a normal-path rendered example, negative rejection, proof sidecar, editorial recommendation and independent approval. Recheck `scripts/release-candidate.mjs` for semantic compatibility beyond sibling token shape. Report authored, compiled, approved, eligible, selected and distinct observed IDs separately. A callback that improves with existing language needs no new component.

## 10. User experience implications

Keep **Show line | Explain | Next**, Return during demonstrations and Resume for experiments. No extra top-level control. Prototype historical playback within the existing Explain path only after text is useful alone.

| Consumer | Evidence view and expected behaviour |
| --- | --- |
| Ordinary | Current decision with one earned reference. Mark any documented later outcome explicitly as retrospective |
| Explain | Earlier numbered position, current change and optional actual conclusion. For long gaps show labelled snapshots with move numbers, never animate an illegal jump |
| Show line | Separate engine path from its true root. Label a legal-only preview separately from a searched line |
| Experiments | Shared prefix and current hypothetical suffix only. Support either colour, retry from an earlier ply via navigation and preserve loading/cancellation |
| Summary | Completed original report, ordered significant links and documented result only |
| Analyse and Tactics | Reuse episode IDs where rooted history matches. A FEN alone starts local observations. Demonstration annotations belong to the visible step only |

Capture the original cursor, report revision, branch, board orientation, displayed opening, selected move, coach text, annotations and focus before playback. Clear stale arrows at every change. Clearly label earlier recorded play, later recorded outcome, engine alternative, illustration and user experiment. Fork from the exact shown board when a legal experiment starts. Cancel pending playback on navigation or disposal. Return, Escape and action toggles restore the original state without advancing. If restoration cannot be guaranteed, ship text-only references. Preserve keyboard focus, live announcements, reduced motion, touch targets and small-screen wrapping.

## 11. Testing and benchmark strategy

### Fixtures and adversarial pairs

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

Freeze `qe6.pgn` at its documented depth-18 sequence of Catastrophe, Miss, Catastrophe, Best. Preserve `complete.pgn` comparisons including Good for Nd3+, Miss for Rxf5 and Best for Rxg1 at their recorded settings. Do not generalise those grades across depths.

### Evaluation design

Re-run the released 18-game controlled and seven-game stress sets, all four personalities and three viewer settings where applicable. Preserve the 380 experimental decisions. Add a separately labelled holdout of at least 24 legal games across short mates, quiet openings, tactical club play, strong defence, exchanges and long endings. Include games below 40, around 80, over 160 and stress replays of 320+ plies. Keep colour, opening and strength diversity. Split by game before tuning. Avoid inferring negatives from missing external tags.

Measure once per labelled episode for detector accuracy and separately per rendered call for selection. Report raw denominators by mechanism, gap, voice, viewer and consumer. Count true links only with correct subjects, endpoints and relation. Report false joins, missed links, precision and recall where labels suffice. Audit false causal language separately even on correct joins. Report naturally selected callbacks per eligible decision, distinct historical IDs, opening mentions per new match, withheld announcements later used, fallback reasons, duplicate episode statements and missed summary consequences. Keep direct guard probes out of natural counts.

Blindly compare same-position outputs for factuality, relevance, chronology, clarity and voice. Include no-history controls. Have two readers mark important turns before seeing summaries, record disagreements and adjudicate unsupported statements. Archive examples of abstentions as well as wins.

## 12. Performance requirements

Use [released measurements](intelligence-benchmarks.md) and reproduce both trees on the same device and runtime before assessing deltas. The following limits are **proposed engineering budgets**, subject to explicit review with paired evidence.

| Released reference | Proposed check |
| --- | --- |
| 24-ply fast review, median 3.525 s across three runs, 31 searches, timing before coaching | Same frozen engine settings and search count. Zero new searches for wording or history. Time index construction separately |
| Planning median/p95 4.81/34.73 ms over 300 samples | Report cold build, whole plan and warm retrieval separately. Target paired whole-plan p95 within 20% and warm lookup below 2 ms p95 |
| Explain 0.21/1.14 ms over 15,636 samples | Warm p95 below 2 ms. Track first late-game request separately against paired cold baseline |
| Branch wording 0.44/0.90 ms over 380 decisions | Target p95 below 2 ms with cached scores. Measure engine wait and fork cost separately |
| Estimated retained heap 2,061,224 bytes at 160 plies | Target at most 25% extra retained heap at that length. Verify release on game switch |
| Production main JS 1,373,997 bytes, 263,979 gzip | Budget 5% gzip growth. Keep fixtures, full bank and audit data out of the application |

Run `node --expose-gc scripts/phase61-benchmark.mjs /tmp/approved.json --approved` in an isolated approved checkout. Use the existing candidate path for unapproved work. Record Node, browser, hardware, engine, depths, warm-up and cache state. Alternate baseline and candidate for at least five runs, reporting medians, p95 with adequate samples and ranges for small sets. Compare 40/80/160/320-ply scaling. Count replayed plies to detect quadratic work. Reuse changed-square indexes and periodic checkpoints only where profiling warrants them. Prefer yielding between batches to blocking navigation. Measure input-to-paint and long tasks at 1366, 390 and 320 CSS pixels. Verify on a physical phone separately before claiming mobile speed.

## 13. Risks and mitigations

| Failure | Mitigation and stop condition |
| --- | --- |
| Same-looking pieces or repeated boards create false memories | Compare lineage and full ancestry. Drop ambiguous references |
| A sliding line disappears between sampled endpoints | Require continuous predicate verification. Split intervals at gaps |
| Correct facts form an unsupported causal sentence | Require a typed enabling edge, test the joined text and downgrade to chronology |
| Future result leaks through a shared object | Immutable prefix views, clipped outcomes and divergent sibling tests. Block release on any leak |
| New prose displaces stronger legacy explanations | Compare protected facts before accepting composition. Keep specialised handler on any omission |
| Long histories slow the first late Explain | Instrument cold replay and cap optional work. Fall back to existing local proof while unavailable without changing settled wording on revisit |
| Historical analysis corrupts library compatibility | No index persistence by default. Test old snapshots and original exports before rollout |

## 14. Dependencies

Phase 1 establishes identity, proof vocabulary and benchmarks. Phases 2 and 3 can proceed independently against that interface. Opening timeline work in Phase 4 can start alongside them. Strategic interpretation waits for verified episode and interval outputs. Prepare Phase 5 playback tests early, then integrate the three evidence streams once. The writer can triage withheld records in parallel, with final text waiting for actual field examples. Phase 6 requires integrated traces, frozen scope and an independent reviewer. No external data service, new engine, tablebase or model is required.

## 15. Acceptance criteria

1. Every positive and negative regression pair passes through legal replay and normal consumer selection. Require zero wrong identities, branch leaks, fabricated results, unsupported forced claims or unsupported causal statements in the audited release set. A known failure blocks the affected route.
2. On held-out data target at least 95% precision and 80% recall for each promoted historical relationship with at least 20 labelled positives and 20 hard negatives. Publish counts and uncertainty. With less evidence keep the general claim experimental. A high aggregate must not hide a broken subtype.
3. Show naturally selected, correct long-range tactical and positional links in multiple independent games, including beyond twelve plies. Require increased correct callbacks on labelled opportunities versus 2.0 and no increase in false links. Preserve quiet controls. Readers must prefer or tie the candidate for clarity in at least 80% of paired reviews and identify an improvement in each promoted family.
4. Preserve all independently labelled decisive outcomes and protected endings in audited summaries. Require chronological order and no duplicate episode credit. Diagnose summary use against 8/72 controlled and 0/28 stress v5 selections. Never optimise a selection quota.
5. Repeat identical navigation traces byte-for-byte per voice and perspective. Compare ordinary, Explain and experimental v5 uses of 3,891/7,281, 4,215/7,380 and 272/380, with 3,390, 3,165 and 108 fallbacks respectively. Track the 728 observed IDs separately from 85 eligible unselected and 696 without eligibility traces. Avoid inferring universal unreachability.
6. Target no increase in exact repeats (98, 104, 3), ordinary/Explain overlap (467), masked forms (2,130, 2,191, 193) and near matches (855, 1,498, 45) on identical workloads. Compare introductions, jokes, observation reuse and component patterns too. Document any regression with paired examples and obtain explicit review before accepting a trade-off.
7. Satisfy the performance, saved-data, browser and approval gates. Demonstrate zero extra language-driven engine searches and identical original statistics after every experiment.

## 16. Deferred future projects

These projects have no assigned delivery version or dependency on this milestone.

- **Opening Academy** — educational encyclopedia, model lines, structures, common errors and interactive lessons.
- **Gambit Encyclopedia** — accepted and declined investments, compensation, defensive resources and practical choices.
- **Endgame Academy** — mating technique, pawn and rook endings, advanced lessons and potential tablebases.
- **Advanced Analyse workspace** — persistent trees, annotated studies and deeper opening and ending exploration.
- **Personal Training Centre** — exercises from games, recurring weaknesses and adaptive practice.
- **Player Lab** — longitudinal progress, opening performance and tactical analytics.
- **Connected Play** — authorised Lichess Board API access, authentication, live multiplayer and automatic post-game review. Chess.com live play depends on permission. Isolate all competitive play from analysis and coaching assistance.
- **Conversational AI Coach** — optional provider-independent lessons and coaching games grounded in Stockfish, verified facts and authored resources. Preserve deterministic ordinary coaching. Require verification, privacy, provider eligibility, secure authentication, spending controls and fair-play review before any integration.

## 17. Release and rollback requirements

This plan authorises no release. For future implementation, work off a verified baseline on a separate branch. Keep the 2.0 resolver and evidence path available for a paired replay and rollback. Maintain a release inventory of enabled uses, proof versions, exclusions, known limitations and benchmark artifacts.

1. Run `npm ci`, `npm test`, `npm run intelligence:bench` and the release report's browser suites. Exercise saved reviews, PGN import, workers, opening data, tactical demonstrations, experiments and keyboard restoration. Check cold and returning sessions.
2. Use `scripts/release-candidate.mjs` and the existing package process. Re-fingerprint changed wording, scope, fixtures and partners. Only transcribe genuine exact-package or listed-ID approval through `scripts/record-release-review.mjs`. Reject stale fingerprints, pending uses and test-only builds.
3. In isolation run `npm run build:release`, `node scripts/phase62-artifacts.mjs --release` and `GITHUB_ACTIONS=true GITHUB_REF=refs/heads/main npm run build`. Verify the approved IDs, assets and behaviour under `/FiveDragons/`. Compare against the benchmarked package. Follow [release instructions](release-readiness.md) and [deployment workflow](../.github/workflows/four-winds.yml) only after separate release authorisation.
4. Rehearse disabling a failing historical route with a reviewed build. If shared replay or planner integrity fails, restore the known-good 2.0 code and matching approved package together via reviewed revert or redeployment. Invalidate derived caches only. Preserve PGNs, saved records, settings and Git history. Verify original output, workers, Resume, Explain, saved cursors and classification fixtures after rollback.

## 18. Final definition of done

A reviewer can select a real late-game decision, trace the explanation to the correct earlier piece and position, inspect every intervening condition and see precisely what happened next. Changing an essential witness removes the claim. An experimental sibling cannot borrow the conclusion. Ordinary coaching stays brief, Explain supplies the evidence, and the summary preserves the important outcome once. The team can reproduce that behaviour from a saved game, measure its cost and roll it back safely.
