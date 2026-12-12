# Coach v5 runtime contract · Phase 4

**Production still uses the approved v4.2 catalogue.** The authoring contract is frozen. No approval, deployment or public release is implied by an implementation, a successful compiler run or a green fixture. Candidate files and staged banks stay outside the application bundle.

Use the [frozen specification](../coach-dialogue/BestMove-Coach-Dialogue-Bible-v5-Specification.md), [manifest](../coach-dialogue/v5-scenario-manifest.json) and [closed bank schema](../coach-dialogue/v5-bank.schema.json) for writing. The [delta](../coach-dialogue/v5-phase3-to-phase4-delta.json) names the implementation commit and preserves the original constraints. The [runtime inventory](coach-v5-routing.json) is a left join on all 315 IDs. For a projected route, intersect the manifest with the listed fields, consumers, proof scopes and slots. The narrower gate wins. The fixtures key links to tests by name. A missing pair still requires work. Any ID without a projection stays on legacy selection. Even a shared detector may lack a suitable language adapter.

## From position to sentence

1. Legal chess.js moves, engine lines and the recorded prefix feed the shared episode and proof code. The active board DOM never supplies evidence. Review saves compact facts and the classification, accuracy and tactical version stamps. A complete snapshot from an earlier tactical version gets fresh facts from the preserved moves and scores. Wording and diagnostic traces stay out of the saved record.
2. `coach-tactical.js` ranks verified finishes, actual continuations, relevant defences, causal refutations, missed or conceded resources and positive mechanisms. The grade determines which mechanisms can explain the decision. On an error an incidental successful-looking attack cannot displace the adverse line. The rank includes supporting links, a proven contrast and verification. A recent identical lifecycle, beneficiary, endpoint and mechanism suppresses rediscovery for eight messages. Completing the earlier idea changes its lifecycle.
3. `coach-plan.js` rejects stale entry, move, prefix, reply and payoff references. The review, experimental and engine-preview callers share this selector. A full projection adds the initial FEN and UCI prefix, origin, active move, illustrated branch, actor, viewer, beneficiary, episode, legal evidence, causal step, scope, tense and field sources. The normal legacy path skips building unused v5 maps. The inspector and a supplied resolver enable full projection. Internal claim identities use the complete path. Short hashes are solely for diagnostics.
4. `coach-compose.js` applies explicit allowlists, developer guards, supported slots, mandatory tokens, same episode and actor checks, proof, order, recent use, prerequisites, exclusions and length. It tracks propositions independently from text. A complete supported explanation can replace an incomplete assembly. If neither works the resolver declines. Staged output owns the message and does not inherit a second legacy supplement.
5. `coach-dialogue.js` preserves rare boundaries, recorded events, Catastrophe and the Uninterested schedule. Specialised v4.2 pools retain the original 278-field vocabulary, proof guards, actual-reply checks, perspective and repetition rules. Supplementary programmed evidence lines and a minimal contextual reaction remain available when a pool has no safe wording. The inspector only observes the result.

## Meaning of a claim

| Scope | Minimum meaning | Limit |
| --- | --- | --- |
| geometric | A board relationship was recomputed, such as a newly uncovered ray | No implied legal gain or best plan |
| legal | The relevant move or defence legally changes the relationship | No implication that it is unique or sound |
| conditional | The stated moves replay in this precise line | Keep the condition in the text. Never attach an actual payoff from another line |
| engine-supported | The applicable score and candidate checks passed | A principal variation alone cannot prove necessity |
| bounded | The detector checked the specified finite reply and capture horizon | The legacy fork label `forced` maps only to this bounded scope. No broader v5 guarantee is available |
| verified | A played event, exact terminal geometry, catalogue identity or final grade within that route | A verified grade permits reaction only. A recorded acceptance proves that one response occurred |
| unresolved | The available evidence cannot sustain a stronger claim | No upgrade to another scope. Omit the claim or stay on the existing insufficient-evidence path |

Scopes match by equality against the scenario and guard. No numeric confidence ladder is used. An actual move can expose a geometric attack and have a conditional recovery. The ray is a board fact in that episode, while accepting the offer is a separate proposition.

### Field delivery

| Field group | Producer and grammar |
| --- | --- |
| `move`, `reply`, `best` | SAN on the legal reviewed move, demonstrated response and supported distinct alternative respectively. On a missed or allowed tactic the current move and opposing line have different provenance. Use the linked explanation when an initiating SAN alone would be ambiguous |
| `attacker`, `targets`, `defender` | Qualified phrases such as “the bishop on c5”. Supply no extra article. A defender needs an established duty. Check the route list. The frozen generic delivery contract excludes `defender` even when the inspector shows a defender in raw evidence |
| `payoff` | A prose clause within the demonstrated line. It can already include SAN. A recovery requires an actual recovery link, and captured material requires a matching capture square |
| `payoffMove`, `payoffSquare`, `priorMove` | SAN, square and earlier initiating move. The last is numbered in a recorded game and plain SAN inside the matching experimental prefix. A matching final square or SAN after a different reply is insufficient |
| `tacticalDetail`, `mechanism`, `tacticStatus` | The first is already a complete contextual explanation. The other two control routing and cannot appear verbatim in prose |
| `beneficiary`, `observation` | White or Black according to the episode, separately from the mover. An observed feature must have changed and involve the moved piece. Avoid recommended plans, intention or claims of objective gain |
| `openingName`, `eco` | Re-resolved at the named active ply. Preserve the full source label. Omit missing ECO. Opening announcements are separate from book quality and yield to critical events |
| `originalMove`, `variantMove` | Legal recorded and user SAN after matched comparison. The relation and branch origin are internal selection data. No raw experiment is added to a recorded summary |
| `turningMove`, `result`, `finish` | Numbered SAN of the selected original event, actual outcome and rule or consistent termination. The short-mate closing is the current staged finish route. Other explicit endings stay with the legacy or narrative formatter |

An optional manifest token is optional **for the writer**. Once a template references it, the runtime must have it. No default pronouns, guessed actor, invented squares or synthetic payoff text for unsupported cases. The inventory lists fields the projection allows. No individual move is guaranteed to populate them all. Fields such as grade, branch origin, relationship and relation can guide internal selection without being made available for interpolation.

### Claim compatibility and chronology

Use one proposition per independently useful fact. For a linked temporary offer the simple atoms are `offer`, `ray`, `acceptance`, `recovery`. A complete delivery consumes all mechanisms it explains, including a comparison if already present. A generic grade consumes only `reaction`. Other mechanism claims normally use the mechanism ID. A terminal route consumes `mate` or `draw`. The branch comparison consumes `comparison`. Inspect the actual claims before preparing a guard.

Move order is primary or opening, secondary, continuation, consequence, comparison, closing, reaction. Slots are optional. A dependent fragment cannot lead. Overlapping claim IDs, conflicting exclusions, wrong source, earlier steps after a later step, mismatched viewer voice or a different branch fail selection. A complete causal single line may be preferable. Caps for ordinary moves are three components and 285 characters for Enthusiastic, four and 345 for Analytical, two and 155 for Uninterested, three and 250 for the invested spectator. The opening label gets additional space. Deterministic ranking uses bank, full episode, perspective, voice and variant ID. The last two messages exclude the identical component, and the last eight lower the priority of recently used components.

Narrative uses its own original-game plan. It orders character, turning points, transitions and ending by actual ply. Transitions must connect to a subsequent supported turning point. Two turning points must be distinct. A generic staged paragraph cannot replace a known tactical cause or discard the recorded finish. Summary atoms are `character`, `turn`, `transition`, `episode` and `finish`. A summary is capped at five components and 550 characters. A general-purpose semantic parser is intentionally absent. Review claims manually even when the structural and wording checks pass.

### Experiments and persistence

The controller checks the entire initial FEN and UCI history and the review settings key before supplying a reference. The comparator checks both matched flags, legal root SAN when bound to a move, integer depth at least 13, exact equal-depth finite unbounded centipawn scores and absence of provisional results. Repeat takes precedence, gain at least 50 cp gives stronger, loss at least 50 gives weaker and absolute gap at most 20 gives near-equivalence. The remaining gap is unresolved. A repeated error requires adverse labels on both moves. A better error can still be an error. Finding the leading move also requires explicit unrestricted search, rank one and matching PV at that depth. Weaker remains a legacy comparison. No new v5 ID was created.

Only comparison objects bound to the current chess move instance can drive wording. `branchCoach` reconstructs the ledger in branch order and caches it by trial, version, voice, origin, start, entry, move and reference. Scrubbing, a divergent child, a personality change or Resume cannot carry over a sibling's explanation. A continuation needs every UCI move through its payoff, within the eight-ply backward window. Recorded plans cache perspectives on compatible review data. Staging rebuilds chronologically. No variation text or selection ledger is written to IndexedDB.

### Special state exceptions

The author proposed six Uninterested departures, six returns and zero lines for silence or other voices. Those proposals remain unapproved. Keep the existing v4.2 state machine for all four exceptions and defer their v5 writing quotas. This decision leaves the frozen manifest intact.

| Frozen route | Live handling |
| --- | --- |
| `narrative.walkout` | Only Uninterested. Existing seeded 1% roll per eligible actual ply. Departure replaces that ply’s message |
| `delivery.coaching-absence` | Synthetic state. Plies p+1 through p+6 are silent. No move template or timer |
| `narrative.walkout-return` | Return at p+7. A terminal interruption uses the existing return and terminal handling |
| `delivery.role-aware-actor` | Existing perspective guard derives shared, your or opponent from the actual viewer and mover. Beneficiary cannot substitute |

Changing viewer or revisiting a ply cannot reroll the timeline. Experimental moves do not increment it. No new Easter eggs or probability adjustments.

## Import, approval and rollback

The canonical bank remains exactly the version 5 envelope and variant properties defined in the schema. These commands read the bank and leave its source unchanged. The report destination must be new.

```sh
npm run coach:v5:check -- /path/to/dialogue-library-v5.json
npm run coach:v5:stage -- /path/to/dialogue-library-v5.json /tmp/new-audit.json
npm run coach:routes
npm run coach:bench
```

A third staging argument is the UTF-8 JSON developer sidecar. Use version 1, `manifestHash` equal to the frozen manifest SHA-256, and a `variants` object keyed by exact variant ID. Each guard carries the exported `fingerprint(variant)`, one scope, consumer, tense (actual, conditional or summary), exact claims, optional requires and excludes arrays, at least two distinct fixture references and decision (test-only or approved). A guard describes one validated use. Multiple independently reviewed uses of the same text need a deliberate future policy. Source, manifest and guard digests travel with the compiled artifact. Test data in `tests/fixtures/intelligence/phase4-test-bank.js` demonstrates all slots.

The compiler rejects malformed envelopes, extra properties, invalid voices, unknown tokens, duplicate IDs, duplicate normalized wording in a pool and unsupported contracts. A malformed bank fails as a unit. Pending decisions, missing fields, unavailable adapters and suspect claims remain per-ID exclusions. The staging CLI never supplies release receipts. Even an approved bank flag and approved guard need an independently reviewed `approvalKey(variant, guard)` in the developer receipts set. That key binds the exact guard including its fixture references, canonical component and manifest. A receipt records a human review decision. It does not execute fixture code or verify natural language automatically. No production receipt list ships in Phase 4.

For tests only, use `compileBank(bank, sidecar, {testOnly:true})`, then `createResolver(artifact, {mode:'test-only', enabled:[...]})`. Pass this resolver into review, experimental, preview or summary planning. An approved resolver refuses any test artifact. Default mode is legacy. A future reviewed build must supply receipts, explicitly enable individual routes and inject the approved resolver. Removing a route, using an empty list or removing the injection restores existing selection. There is no URL, user setting or browser storage switch for dialogue activation. Recheck rendered rollback for saved and interactive games.

## Inspect a decision

Serve the local build and open `/?coach-debug=1`. In Game Review select a move or try a variation. Open **Coach Inspector** below the coach text, or focus its summary and press Enter. Inspect root and branch hashes, ply, origin, viewer, actor, selected voice, legal move, ranked evidence, lifecycle, available claims, field sources, selected IDs, fallback reason, exclusions and rendered text. Choose **Export diagnostic JSON** to download the record locally. The normal URL omits the inspector.

Diagnostics allowlist chess fields and exclude player headers, PGN, URLs, account data and preferences. The position and relevant moves remain visible for reproduction. A chess position may identify a public game. Review the file before sharing. Ranked events stop at eight, links at six per event, continuation at 16 plies, claims at 12 and rejections at 32. Text is capped at 600 characters. Legacy IDs use legacy and supplement slots. Production shows its default v4.2 decision, while pending candidate IDs and staged rejection totals are available offline. There is no external logging or new engine query.
