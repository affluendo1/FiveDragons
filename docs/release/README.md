# BestMove 2.0 editorial decision guide

**Approved by affluendo1** · 13 December 2026

Package SHA-256
`74e664c06f0a95bfe3717615f8deefd85d31a75a8beb824751afc19615fcf8c2`

The decision covers **1,509 specific uses** across **94 scenarios**. There are **1,500 distinct templates with authored words** and nine inherited formatters. The latter join already verified fields, sometimes using only punctuation. They were reviewed separately from the writing target. The canonical bank remains unchanged. The [production policy](../../release/policy.json) records the exact-package decision. The owner also accepted the Lichess username limitation. The files below preserve the original technical recommendations.

## Review the actual words

1. Open [review.csv](review.csv) as UTF-8 with text wrapping. Filter by voice, consumer, scenario and slot. Start with the rendered example, then check the exact template, partners and earlier text. The complete example may include words from partner IDs. An isolated render tests eligibility by restricting competitors.
2. Check whose move the voice describes. Confirm every claim matches the scope and tense. In particular, conditional tactics need the stated response, observations cannot establish a win, and user experiments must stay hypothetical. Check that jokes remain about decisions and fit the voice.
3. Inspect the paired fixture references, required and excluded claims and provenance in [sidecar.json](sidecar.json). Look for a cause in the full partner message before accepting a reaction. Verify combinations still read naturally. The [examples](examples.json) and [selection counts](benchmark.json) show what happens in broader workloads.
4. Check proposed revisions against the source and earlier changes. The CSV column AI describes automated editorial recommendations. The input column is a fingerprint used to bind a later authorisation. Neither records consent. The earlier column refers to Phase 6.2. The [editorial overlay](../../release/editorial.json) marks the 384 new uses with a use object.
5. Keep any unconvincing item pending. The [catalogue audit](audit.json) includes exclusions. Use the [exact decision inventory](recommendations.json) to check the final IDs, package identity and allowed routes.

## Decision procedure

An authorised reviewer can supply their actual name or handle, decision date in YYYY-MM-DD format, package hash and one of the following decisions.

- **approve-exact-package** covers every row and the complete route list in recommendations.json.
- **approve-listed-ids** covers only the specified IDs and their authorised routes. Include the list of IDs and allowed routes. Recheck dependencies and benchmark this exact subset before deployment.

The maintainer must authenticate the decision and transcribe it with the [review script](../../scripts/record-release-review.mjs). Any changes to bound wording, evidence or fixtures require fresh review. A rejection requires no positive record. The [live provider checks](../release-readiness.md) document the limits of username retrieval. Neither decision grants permission to ignore other release gates.
