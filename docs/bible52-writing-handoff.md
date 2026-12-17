# BestMove 2.1.2 · Bible 5.2 writing handoff

Target the Grading 5.2 engineering preview on the 2.1.2 development branch. This handoff covers an editorial candidate for independent review. The app runs deterministic chess evidence and source-authored wording. Authoring from this kit does not activate anything in BestMove.

## Read the kit in this order

1. Start with the engineering results and the annotated reference PGNs. The Four Knights game has two exports of the same moves. Use that pair to judge voice, and use the four unique games for chess decisions.
2. Read the evidence contract and coverage matrix. The included 5.1 slot registry, exchange schema, compiler, source files and authorisation record show how literal wording and exact allowed uses are bound together.
3. Use the generated approved 5.1 packet as the production wording reference. It contains the 872 approved IDs and their actual templates. The adjacent review inventory includes all 882 uses and links. The complete original submission and prior candidate exchanges are labelled separately.
4. Compare the recorded **2.1.1** exports with the engineering replay in the benchmark JSON. The latter uses new fixed-depth searches and the source-authored 2.1.2 frontend. Engine disagreements occur, so use the provided position and score evidence for each proposed claim.

## Required candidate delivery

Return a single ZIP with the following editable files.

| File | Contents |
| --- | --- |
| `README.md` | Exact engineering commit, contract, editorial edition, row totals by voice and surface, and validation results. |
| `dialogue-library-v5.2-candidate.json` | Complete proposed 5.2 exchange keyed by stable candidate ID. Use the 5.1 field definitions, the supplied 5.2 candidate-only schema and the 5.2 evidence identifiers. |
| `ordinary-explain-coverage.csv` | One row per allowed pairing. Include scenario, branch, scope, voice, ordinary ID, Explain ID, primary claim, new instructional claim, positive fixture and negative fixture. Explain can have a separate supported proposition or an explicit unresolved fallback. |
| `migration-map.json` | Original source ID, disposition (retained, revised, superseded, deferred), replacement ID and scope change if any. Keep editorial revision lineage separate from production approval. |
| `editorial-review.md` | Before-and-after examples across all four personalities and the main regression cases. Explain omitted, rejected and unproved claims. Include repeated-meaning checks beyond exact text. |
| `MANIFEST.json` | SHA-256 and byte length of every other output file, plus source commit and schema version. |

The 5.2 candidate keeps the exchange shape rather than shipping executable adapters. Each row declares candidate ID, source IDs, scenario, voice, slot, surface, template, required slots, fact scope, claims, positive and negative fixtures, status, approval flag and notes. Reused text can cite its exact predecessor. Mark all rows `approved: false`. Request unsupported fields separately in the editorial review. A template can contain a literal statement only when its route proves that statement for every eligible input. Names of chess pieces and principles belong in prose. SAN, coordinates and full move lists belong in the technical line.

### Editorial priorities

- Great should feel like meaningful good chess. Give simple but important pawn captures, strong positional choices and defensive finds credit in the same Great family as advanced tactics. Praise should fit the perspective and the significance of the move.
- A Miss needs an opportunity and a consequence. Separate a missed advantage, a failed defence and a newly created losing position. Where the runtime only supports an engine difference, say that plainly.
- Ordinary commentary leads with the instructional point. Explain gives the next piece of reasoning. For a fork this might be why check takes priority, how a defender can answer, or what a proven continuation wins. Shared fact, different job.
- Prioritise development and purposeful central contacts early. For promotion and mate, name the demonstrated choice and show what the supporting pieces do. Passed-pawn progression can describe distance and history.
- Keep the four personalities distinct during major tactics as well as quiet moves. Keep facts equivalent across voices. In restrained or analytical delivery, precision is generally more useful than added interjections.
- Preserve deliberate Uninterested silence and return. Offer Explain on explicit request. Avoid emotional quotas and vary emphasis according to verified significance.

## Subsequent Codex integration

Work from the preview branch and the exact submitted ZIP. Validate the manifest, exchange schema, source lineage, claim identifiers, exact scope and placeholder grammar before touching production. Add proof adapters for each reviewed scenario and declare surface, branch, eligible grades, voice, perspective, claim scope and prerequisites. The candidate schema and this handoff define an editorial exchange. They grant zero runtime routes by themselves.

Use the existing 5.1 architecture in `scripts/bible51-candidate.mjs`, `scripts/bible51-review-preview.mjs`, `pavilion/coach-editorial.js` and `scripts/bible51-release.mjs` as the compatibility model. Add a version-specific, development-only candidate validator and renderer. The 5.1 inspector can validate archived 5.1 input and rejects the new contract by design. Reuse its checks for evidence, scopes, fixtures and exact fingerprints. Each retained ordinary/Explain use needs a positive legal replay and a negative ownership, root, causation or branch control. Test all perspectives and voices and reject notation in prose. Rerun `npm test`, the grading audit, the browser smoke and full PGN export parity before making the review packet.

Derive the exact reviewed proposal from immutable data and the running selectors. Obtain new independent wording and permitted-use receipts tied to the catalogue fingerprint and authenticated owner/reviewer decision. Verify withdrawals or exclusions invalidate affected paired uses. Old Bible 5.1 receipts are historical evidence and fail against the changed implementation. Publication requires a new protected 5.2 release branch path that validates the new packet, a passing production build, and separate merge and deployment authorisation. The engineering preview explicitly blocks publication until that work is completed.


## Amendment handoff

Use this revision as a complete replacement for the original writing kit. Its public evidence contract and companion audit use `5.2-critical-opportunities-r2` and `2.1.2-bounded-evidence`. The fifth export adds 36 unique half-moves. The fixture set now contains four unique games and five exported renders.

Author the full catalogue across the original families and the amended bounded comparison, linked forcing check and fork, observed payoff, and short sampled-mate families. Include root/branch scope and actual-versus-hypothetical conditions in the pairing matrix. A row can refer to the first check and a later material exchange when both are in the same legal sample. Distinguish a difference between samples from a verified local consequence. For the most important new examples, provide complete ordinary and Explain phrasing for each voice rather than shared wording with different interjections.

Use the Stockfish 19 Full replays as the primary evidence for the new game and the Stockfish 18 Lite replay as a sensitivity check. The end-of-game example needs an engine-line qualifier and a separate actual abandonment event. The observed queen capture needs the possible rook recapture as conditional information. The revised selector gives compatible approved text priority on both surfaces. These new evidence routes still need writer output, exact editorial review, and version-specific production adapters.

## Final integration holdout

The additional Kings Pawn review expands the private set to five unique games, six production exports, 309 unique half-moves and 358 original coaching decisions. Keep this game out of threshold selection. Run it for compatibility and editorial adjudication after importing the exact Bible 5.2 submission. The [holdout gates and preliminary engineering checks](bible52-holdout-regression.md) are part of the integration assignment. Keep unsupported claims inactive and carry the result into the final integration report and independent exact-fingerprint review.
