# BestMove Coach Dialogue Bible 5.1: The Art of Explanation
## Editorial Candidate.2 | 13 December 2026 | UNAPPROVED

A complete exchange snapshot for this editorial increment, not a completed review of all canonical wording and not a runtime bank. 712 original-language candidates, 133 guarded pools, 105 scenarios, all 94 historically approved scenario families covered. Each voice has 178 drafts. 464 stable Candidate.1 IDs survive (25 revised); 248 added. Canonical Bible 5, release receipts and original Candidate.1 ZIP are preserved in the outer archive. Do not import the archives or authoring tools into the runtime catalogue.

## Reading order and handoff

| Artifact | Purpose |
|---|---|
| `dialogue-bible-v5.1-candidate.md` | Full human-readable dialogue, grouped by proof and surface |
| `dialogue-library-v5.1-candidate.json` | Complete candidate exchange under unchanged contract 0.1 |
| `source-audit.csv`, `migration-map.json` | Every original 4,058 record, original wording, disposition, exact lineage; no inherited approval |
| `individual-review-ledger.csv`, `outstanding-canonical-ids.csv`, `audit-counts.json` | Exact substantive review increment and work outstanding |
| `coverage.csv`, `diversity-audit.csv`, `repetition-review-flags.json` | 3,804 manifest cells, guarded pool depth and duplicate screening |
| `semantic-slot-requests.json`, `fixture-expectations.json` | 129 capability requests and positive/negative contracts; new evidence is proposed only |
| `editorial-review.md`, `personality-review.md` | Editorial reasoning, quality gates, outstanding work |
| `rendered-examples.json`, `validation-report.json` | New offline synthetic examples and executed screens |
| `historical-candidate1-rendered-examples.json` | Historical isolated replay/output evidence, not Candidate.2 results |
| `before-after-comparison.json`, `blinded-editorial-packet.json`, `blinded-answer-key.json` | 25 frozen comparison pairs; keep the key from assessors |
| `changelog.json` | Every retained ID, wording revision and addition |
| `contract/`, `source-snapshot.json`, `MANIFEST.json` | Contract, current capability registry, source pins, exact fingerprints |
| `archived-render-audit.csv`, `legacy-fallback-inventory.csv` | Unchanged historical audits inherited from Candidate.1 |

## Approval and integration

44 drafts match supported route definitions in capability revision 3, verified by exact table matching offline. 596 adapter-needed, 68 evidence-needed, 4 blocked. These are writer compatibility labels, not new engineering eligibility decisions or actual runtime renders. All 712 have `approved:false`. The original 16 compatible drafts and 120 isolated renders were historical Candidate.1 results only. Engineering must re-inspect the exact exchange fingerprint and preserve the existing inactive flag. Import only the `coach-dialogue/bible-5.1/` directory on the authorised development branch after checking the contents; never modify the released catalogue or approval history. The existing Uninterested departure, six silent recorded plies, return, and terminal interruption are not ordinary exchange templates.

## Reproduction

Offline from this directory:

```sh
python tools/screen_candidates.py dialogue-library-v5.1-candidate.json
python tools/validate_candidate2.py
```

The second script uses the frozen original inputs plus new explicitly synthetic input sets. It requires Python 3; optional jsonschema enables full schema validation (installed for this run). It regenerates examples, validation results and comparison packets. Use an isolated copy for regeneration if preserving package hashes. At the outer package root run `sha256sum -c SHA256SUMS` before modifying any file. The outer `references/` archives and `reproduction/` inputs permit reconstructing the editorial bank and audit. See outer `REPRODUCE.md`.

For actual engine validation, at a checkout of `eca965e98af1b0aa9ffffaf5cf263b59cb8aa793` with repository dependencies and opening asset installed:

```sh
npm run openings:build
node --test tests/bible51.test.js tests/release-candidate.test.js
node scripts/bible51-candidate.mjs /absolute/writing/coach-dialogue/bible-5.1/dialogue-library-v5.1-candidate.json
node /absolute/writing/coach-dialogue/bible-5.1/verify-render.mjs /absolute/development
node /absolute/writing/coach-dialogue/bible-5.1/verify-board-fixtures.mjs /absolute/development /tmp/bible51-fixtures.json
```

These engineering commands were NOT successfully run in this assignment: local chess.js dependency missing and remote checkout unavailable (DNS). The scripts are supplied as reproduction instructions, not test receipts. No release, merge, deployment or GitHub write was performed.
