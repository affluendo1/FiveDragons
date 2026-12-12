# Phase 6.1 · Dialogue diversity and editorial review

The clean development checkout matched the fetched Phase 6 handoff `069ee025463c1e29753afb3b78ec70c495ef15f8`, 13 commits ahead of main and zero behind. There were no intervening changes. [Implementation and data](https://github.com/affluendo1/FiveDragons/commit/02189b6d4283f70da671cdc85e22f96a7e35c420) have tree `6f31a61c47cd01808154026016add067ae6bd43a`. The following commit adds this report.

The default build keeps v4.2, with improved local selection and board fallbacks. The separate test build has **1,127 v5 components across 83 routes**. None has independent review or production approval. There is no change to the public version, controls, engine work, grading, saved reports, clocks or walkout rules.

## What changed in the coach

An ordinary review builds in ply order for a given voice and viewer. The selector indexes previous IDs, rendered text, masked sentence forms, introductions and positional observations for that entire history. Legal proof, slot, role, causal prerequisites, adverse and terminal boundaries, tense and length still apply. A repeated ID costs more than a familiar opening. A specific explanation outranks a generic delivery line. A seeded hash breaks ties across eligible choices. A secondary can lose a tie for having already accompanied the same lead. Optional captions and reactions can sit out. Mandatory claims still need a complete explanation.

Explain keeps its own chronological decisions. It also reads the full immutable ordinary plan, including future plies, for wording avoidance only. Looking ahead here supplies no chess evidence. Seeking late first constructs the missing prefix. An earlier visit reads the saved decision. Quiet ordinary moves can stay short. A supported check explanation can identify the checker, king and a legal reply. A conditional fork illustration requires the same attacker, a replayed reply and capture of a named target on the supported line. A bounded fork result alone supplies no guarantee about that continuation. A comparison can follow an adverse assessment only with matched search and legal line evidence, space and no duplicate preferred SAN.

Experiments own a separate, transient history per variation session, resolver, voice and viewer. Alternatives spend wording in analysis order. Reopening a move with the same root, full UCI prefix, branch start and origin, entry, original comparison and continuation restores its choice. Only the actual path contributes recent tactical episodes. Clearing the session discards this state. Different orders of trying **new** branches can give different phrasing. Neither branch history nor Explain consumes original choices or advances the absence schedule.

Legacy choices also use the full history. When routine wording or a signature joke runs out, the coach can point to a verified contact, changed coverage, or a square the piece left behind. A statement about covered squares makes no claim of safe access. A bound adverse grade can stand alone if the report lacks a reliable cause. Terminal, rare and scheduled events retain their existing handlers. No raw catalogue scan, embedding, language model or network request is involved. The phrase index keeps four neighbours per trigram and the shared lexical cache holds at most 2,048 renders. Session storage grows with distinct decisions and is never written to IndexedDB.

## Catalogue and editorial trail

The canonical 4,058 components in 178 scenarios still hash to `0c921c279fac3979ca40fe46ad4a4ce3c1a2d681280c9006ffd5c3a1f9fc87ca`. There are still 315 contracts and 105 projections. The original Markdown, JSON, v4.2 wording, schema and manifest are unchanged. The [routing inventory](coach-v5-routing.json) retains historical fixture keys and adds current ones.

| Per-ID disposition | Phase 6 | 6.1 |
|---|---:|---:|
| Technical test candidate | 814 | 1,127 |
| Needs individual use and fixture review | 1,167 | 868 |
| Needs bridge, fields or slot | 1,410 | 1,398 |
| Prose withheld | 39 | 37 |
| Specialised v4.2 | 595 | 595 |
| Different consumer | 33 | 33 |

Of 313 additions, 306 came from the individual-review pool, five from the bridge group and two from prose review. Seven other IDs now have a projected slot but still lack an individual use. The new routes are ordinary reactions to Brilliant, Great, Best, Excellent and Good. They require a matching non-provisional label and a short prior explanation. They cannot lead. Added uses span 209 Review, 62 experiments, 38 summary and four preview components. The added voices split 72 Enthusiastic, 42 Analytical, 97 Uninterested and 102 Uninterested but Interested. Of the new components 151 are reactions. The remaining expansion includes 60 comparisons, 52 primaries, six continuations and two consequences. The smaller pools for specific tactics, quiet moves, unsupported weaknesses and weaker variations still constrain diversity. No quotas were used to override proof.

- The [JSON audit](phase6.1/audit.json), [CSV audit](phase6.1/audit.csv), [blockers](phase6.1/blockers.json) and [migration table](phase6.1/migration.csv) cover every ID. Technical flags describe the original submission even after a revision.
- The [editorial review](phase6.1/editorial.json) accounts for all 13 previously queued vocabulary flags and all 39 prose holds. [61 stable-ID revisions](../coach-dialogue/v5-phase6-to-phase6.1-delta.json) record original and proposed text, both fingerprints, restrictions, rationale and paired test references. This includes all 13 flagged queued records. The derivative is assembled in memory. There is no new authoring contract.
- The analytical dovetail correction was replayed from `8/8/5K2/6Q1/2pk4/3p4/8/8 w - - 0 1`. After Qe5# the king on f6 protects e5. The check runs diagonally to d4. Black's c4 and d3 pawns obstruct orthogonal exits. Qg6 does not mate. Three related descriptions with the same error remain blocked.
- The [sidecar](phase6.1/sidecar.json) binds a single use per ID to one of 101 distinct positive/negative fixture pairs. Every staged ID is isolated in the actual pipeline in both cases. A short genuine fork lead tests reaction eligibility under the normal caps. [Matrix](phase6.1/matrix.json) separates these tests from observed selections. The [queue](phase6.1/queue.csv) contains proposed receipt inputs, with empty reviewer and date fields. The [allowlist](phase6.1/allowlist.json) is test-only.

## Reproduction and rollback

Use the lockfile and a complete checkout containing the Phase 6 commit. The benchmark extracts that exact revision into a temporary directory and copies only the measurement script and lexical metric helper into it. Historical Phase 5 and 6 reports are snapshots. Use the current commands to avoid overwriting them.

```sh
npm ci
npm run coach:v5:check -- "$PWD/coach-dialogue/phase5/dialogue-library-v5.json"
npm run coach:routes
npm run coach:phase61:audit
npm test
npm run build
npm run coach:preview:build
npm run coach:phase61:bench
```

Serve `dist` for default behaviour or `test-results/coach-test-only` for the isolated candidate. The inspector query only shows diagnostics. To restrict a test build, pass a JSON object with an allowlist array as the final argument to `node scripts/phase5-build.mjs test-only`. An empty array disables all routes. Removing build-time injection with `npm run build` restores the v4.2 path. Reopening a saved review needs no migration. Rebuild the original Phase 6 commit separately if the previous ranking itself is required.

Independent reviewers still need to check the exact proposed wording, voice, factual scope, positive and negative cases, and rendered combinations. Only after separate authorisation may the offline approved build consume an independently supplied file containing a route allowlist and authorisations with id, reviewer, date and exact receipt. The command is `node scripts/phase5-build.mjs approved <review-file>`. The queue is insufficient. Any edited wording or proof must be regenerated and reviewed again. Packaging an approved subset would still require separate release direction.

See [measured outcomes and limitations](intelligence-benchmarks.md#phase-61) and [side-by-side examples](phase6.1/examples.json).
