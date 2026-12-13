# Bible 5.1 Conversational.1 independent review

**Status: proposed. The owner designated their separate ChatGPT editorial review agent on 14 December 2026. Its decisions are outstanding. Publication is conditionally authorised under the revised 2.1 scope.**

## Exact review target

- Proposed production catalogue: `3de8c1cdef37898435bd4657344ff78ec9a24d1096b3a7e74d95069badf5bd04`
- Source ZIP: `6135fc8b62b4a84821eb5166d3e55d039f48bc0973a8ef2eaeed2dba5a07463b`
- Exchange: `6cba366fc012702e53e076e2a9ff3f5190a99466eacfbdb06f7f2a0e4de10836`
- Ordinary/Explain matrix: `dd462d62ca0c7cfd61d04027c3082c4bbb570fb7854553b1300a10768a5c7c06`
- Archive: `c888f4ce9d9e55673538ec42f5fee3322de6012f`
- Registry revision: 8. Editorial exchange contract: `bible51-editorial-contract/0.1`.

Generate the exact review payload on this snapshot:

```sh
node scripts/bible51-release.mjs > /tmp/bestmove-2.1-editorial-review.json
```

The generated review JSON SHA-256 is `3ca33a29b7822e8ee0158fe34f160170a538f0979a72b4fe8a19b9213cacc35f`. The payload includes 799 proposed IDs, individually fingerprinted wording and exact permitted uses, the proof claims and slots, ordinary-to-Explain ID links, and positive/negative fixture identifiers. The 47 branch-specific profiles expose 460 ordinary records, 28 experimental records and 311 Explain records. The other 1,634 source rows are outside the proposal. This includes all 68 summaries and the four blocked source rows. The full exclusion list is the exchange ID set minus `identity.rows[].id`; the static inspector reports route dispositions independently. Keep a separate review decision for any excluded draft the reviewer wishes to consider in a later proposal.

The approval fingerprint covers the proposal, individual row fingerprints, permitted-use links, relevant runtime, tests and dependency lock. The writer's CSV verifies row identities. It does not provide engineering permitted-use approval. The currently offered proof profiles run the development preview, while release builds require repository-authenticated authorisations for each exact row and use before embedding a compact bank.

## Review order

1. Review P0 fixtures and runtime samples. For each proposal ID check the actual wording, required arguments, actor/viewer, legal branch and scope, classification guard, allowed use and the paired Explain. Check the board relationship or demonstration where available. Require a separate explanation of any mechanics that the ordinary comment leaves out.
2. Record approve, hold or reject through independent repository review. Cite the catalogue fingerprint and exact row and use fingerprints, add reviewer identity and date, and retain evidence for each decision. Amend the proposed inventory and regenerate the fingerprint if any proposed IDs or uses are rejected. Retain the archived sources exactly as supplied.
3. Only after independent approval is recorded, bring the authorised receipt change to `release/policy.json` through normal repository review. The compiler requires the mode `connected-coach`, this proposal's `catalogueFingerprint`, and uniquely matching authorisations containing `id`, `rowFingerprint`, `useFingerprint`, `reviewer`, and `date`. The original v5 release policy and receipts remain available at the 2.0.0 release commit.
4. Re-run the complete build and approved-artifact checks. Wait for all mandatory gates before merging to main under the existing conditional owner authorisation. The main workflow publishes when main is pushed.

## Reviewer handoff

The downloadable editorial review ZIP contains the byte-identical payload, a row index with the exact text and fingerprints, the full permitted-use associations, compiled profile guards, fixture requirements, replay evidence, the observed browser sample and a blank decision sheet. Start with `START-HERE.md`. The reviewer can approve a row as proposed, request an exact exclusion, or hold it with a reason tied to a profile, fixture, perspective or linked row. Return the decision sheet and written findings to the owner for authentication in the repository review. The blank worksheet is a work aid. Authorisations are recorded only from the attributable, authenticated decision.

The owner has moved universal independently verified meaningful Explain and 95% independently assessed meaningful ordinary coverage on representative game-disjoint datasets to [2.2](ROADMAP-2.2.md). The review still needs to reject serious misleading chess claims, notation leakage, broken branch or voice scope, and mismatches between the ordinary card, Explain and the displayed evidence. Honest uncertainty is part of the 2.1 evidence contract.

## Narrow editorial follow-up

Some Enthusiastic proof pools, including recorded checkmate and the comparative bishop capture with two attacks on the queen, have no calm ordinary variants. The runtime intentionally falls back when an exclamation would celebrate a threat to the viewer or pile onto recent high intensity. If the reviewer wants authored delivery in these contexts, request a calm sibling for the specific pool and review its viewer eligibility. Leave the frozen submitted wording intact.

The [actual browser renders and audit counts](release/bible51-closure-runtime-samples.json) include voice, viewer, rooted evidence identity and candidate fingerprints. The engineering audit measures supported facts, linkage, punctuation and notation. It cannot certify naturalness, factual quality across all authored routes, or educational usefulness for every decision. Independent reviewers should start with the [release-readiness ledger](release-readiness-2.1.md) and distinguish missing evidence from a wording defect.

## Rollback

The detached `5087eb865561c2da293573866842a80b03fe198c` snapshot can rebuild the original approved 2.0.0 artefact with `npm run build:release`. The rehearsal reproduced 1,509 approved components. The served 2.0.0 build reopened a 2.1.0 saved review and preserved its annotated PGN. Keep its exact source, approval and publish record for rollback. Under a separately authorised production rollback use that known release snapshot and the documented Pages process. The 2.1.0 release target rejects the old approval and cannot use it to build a substitute. The reviewed build remains pending for 2.1.0.
