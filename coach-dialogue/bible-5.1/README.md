# The Art of Explanation

Bible 5.1 is a deterministic coaching dialogue candidate for BestMove Chess 2.1. It contains **464 unapproved templates** in **116 evidence-specific pools** across **97 scenarios**, including all **94 historically approved 2.0 scenario families**. Each pool has one distinct draft for each of the four voices. Some families have pools for an additional surface or a narrower comparative-game case.

The whole 4,058-record v5 source has been reconciled with the exact IDs, source wording and 2.0 receipt inventory. This is complete structural coverage and a first substantive writing pass. Of those canonical records, 376 have explicit candidate lineage, 3,087 are held for individual wording or proof review, and 595 legacy records are deferred from this exchange. Each disposition and pending ID is in the audit and migration map. Additional variants, remaining manifest slots, voice tuning and live rendering still need review.

## Read or integrate the candidate

| File | Contents |
| --- | --- |
| [Dialogue Bible](dialogue-bible-v5.1-candidate.md) | Human-readable wording by scenario, surface and voice |
| [Candidate exchange](dialogue-library-v5.1-candidate.json) | Templates, guards, exact lineage, claims, scope and fixture IDs |
| [Editorial review](editorial-review.md) | Decisions, paired writing examples, limits and next batches |
| [Source audit](source-audit.csv) and [coverage](coverage.csv) | All canonical records and all 3,804 manifest scenario, voice and slot combinations |
| [Archived render audit](archived-render-audit.csv) | 576 archived public, prior-phase and candidate output records, with prose flags |
| [Legacy inventory](legacy-fallback-inventory.csv) | Canonical v4.2 variants, the committed 2.1 compiled subset and legacy summary inventory, with raw-field flags |
| [Semantic requests](semantic-slot-requests.json) and [fixture expectations](fixture-expectations.json) | Exact proof gaps, expected inputs, positive and negative cases |
| [Rendered examples](rendered-examples.json) | 120 isolated development renders and 448 explicitly synthetic interpolations |
| [Migration map](migration-map.json) and [manifest](MANIFEST.json) | Exact old-to-new IDs, versions, counts and SHA-256 fingerprints |

## Source and gates

The canonical exchange source is `09e671dfe59726ebea116654f0cb115fbbe142d7`. Historical approvals come from BestMove 2.0 commit `5087eb865561c2da293573866842a80b03fe198c`. The validation snapshot is development commit `2adc79f1aa770f1d540f7fa2ae95cd2baf3c2f1d`, with capability revision 3 of `bible51-editorial-contract/0.1`. The writing branch is based on the frozen canonical source. Engineering should import only this directory.

Sixteen candidates cleared the existing development inspector for editorial review and rendered in isolated legal-replay tests. They cover fork geometry and completed checkmate on the ordinary and experimental surfaces. The other **448** are quarantined. Every row has `approved: false`. The old v5 compiler and release authorisations remain separate. Independent editorial approval and runtime integration are future gates.

## Reproduce the checks

Use a checkout of the committed development snapshot with its existing dependencies and opening asset. Select the repository root as the working directory for the existing tests and the board fixture verifier. Replace the two absolute path placeholders below with the corresponding checkouts.

```sh
npm run openings:build
node --test tests/bible51.test.js tests/release-candidate.test.js
node scripts/bible51-candidate.mjs /absolute/writing/coach-dialogue/bible-5.1/dialogue-library-v5.1-candidate.json
node /absolute/writing/coach-dialogue/bible-5.1/verify-render.mjs /absolute/development
node /absolute/writing/coach-dialogue/bible-5.1/verify-board-fixtures.mjs /absolute/development /tmp/bible51-fixtures.json
```

The writer kit’s `tools/screen_candidates.py` also accepts the candidate exchange path. Its pending warnings identify rows held out of activation. The verification scripts can replay or render test data offline and never build a deployable bank.
