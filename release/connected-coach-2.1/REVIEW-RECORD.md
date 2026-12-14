# BestMove Chess 2.1.0 — Independent editorial decision record

**Reviewer attribution:** ChatGPT (GPT-6.2), the owner-designated AI editorial reviewer in this conversation; not a human chess adjudicator or a separately authenticated GitHub account.
**Review date:** 2026-12-14 (Melbourne local date).
**Review target:** `edfd3c952a66d0440bb50479563f02c96ad93deba251b7b44ee2673dfaaf7df6`
**Review JSON SHA-256:** `0f5d08be370a02e626e58d077fc65f7e9c4cc393df24bd239de3118ba5baeb4b`
**Development commit inspected on GitHub:** `26e10c9a14f3949bb30cb2801af6de5ad0d6450a`
**Bound implementation checkpoint reported by repository and packet:** `df0f390b4278ad186a13f0f9e676d30ea6914bf1`
**Source ZIP SHA-256 (actual submitted amended review ZIP):** `2b4694357c1f0adcfd7c0c9a16fbfe6d885deab3536592f11d58c0d3db541011`

## Decision

**Approve 872 exact submitted rows / 882 submitted row-to-profile associations for editorial suitability under their stated conditions; exclude 8 rows / 8 associations. Hold: 0.** This is a row-level editorial review, not an assertion that the original 880-row proposal may be activated as-is. The compiler requires a new identity after exclusions. No production approval policy or GitHub branch has been changed.

| Measure | Result |
|---|---:|
| Reviewed worksheet entries | 880 |
| Editorially approved exact submitted rows | 872 |
| Excluded exact submitted rows | 8 |
| Held rows | 0 |
| Approved submitted associations | 882 |
| Excluded submitted associations | 8 |
| Retained ordinary / Explain / experimental | 535 / 309 / 28 |
| Retained Priest entries | 79 of 80 |
| Retained rows with narrowed counterpart links | 8 |

## Method and evidence boundary

I read the 880 actual template texts grouped by their permitted projections, the runtime argument and selection conditions, amendment source, applicable chess-semantic and positional-evidence functions, focused test source and supplied test output, and sampled runtime/editorial evidence. I cross-checked the missing pin/skewer/discovery implementation in `pavilion/chess-evidence.js` at the reported implementation commit through GitHub. For each row I recorded the applicable proof rationale and all submitted use groups. Shared proof rules were reviewed once per profile, then applied to each row’s wording; this is not 890 independent engine-search experiments. Approval means editorial suitability for the exact listed conditions and reviewed wording, based on static inspection and supplied engineering evidence. It is not a guarantee of exhaustive chess-engine correctness or human educational effectiveness.

Independently recomputed: all 63 ZIP manifest checks; catalogue canonical SHA-256; exact review JSON SHA-256; all 880 row and permitted-use fingerprints; 21 implementation file digests; 799 original frozen rows unchanged; exchange and matrix digests; all 880 CSV/JSON and blank-worksheet identity matches; all 186 fixture identifiers resolved; 1,970 reciprocal link references with zero missing or inconsistent links; placeholder sets matched declared slots. The supplied test report states 61 focused tests passed; the committed ledger states 1,048 passed. I did not execute the Node/chess.js, Stockfish, browser or protected build suites in this review. Several original fixture-index entries are labelled proposed or not production-executed; the supplied integration test uses legal positive and wrong-position negative frames for each registered projection rather than establishing that every editorial fixture was separately executed.

## Previously requested corrections

- **A:** All three previously flagged expressive Explain rows are approved under the amended shared intensity gate. The focused source tests check counterpart and standalone requests, and reject the losing viewer. The new exclusions below concern a different projection, knight-captures-queen.
- **B:** Both the exact original another-guard row and the new some-support row are approved. The runtime checks a distinct retained defender for the stronger row and supplies a broader first/replacement/additional support route. The retained-defender proof is about a new relationship alongside surviving support, not a guarantee that the total number of defenders increases or a legal recapture succeeds.
- **C:** Accepted king-approach wording is approved with the owner’s geometric proximity interpretation and the unique-passer/no-immediate-promotion guard. No shortest legal route or guaranteed interception is established.
- **D:** The amended identity binds 21 files, including several previous omissions. Transitive dependency completeness and independent authentication remain explicitly deferred; the actual reviewer attribution must not be replaced by a fabricated human identity.

## Excluded rows and required dispositions

### `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-37`
Group: `111`. Wording: The queen goes to the knight!

Unreachable under the current intensity gate: knight-captures-queen is absent from the strong projection set. The wording is accurate but this particular use cannot be selected.

### `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-37.c2-01`
Group: `111`. Wording: Knight takes queen!

Unreachable under the current intensity gate: knight-captures-queen is absent from the strong projection set. The wording is accurate but this particular use cannot be selected.

### `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.c4-variant-111-01`
Group: `111`. Wording: The knight gets the queen!

Unreachable under the current intensity gate: knight-captures-queen is absent from the strong projection set. The wording is accurate but this particular use cannot be selected.

### `v5.1.delivery.first-move-purpose.enthusiastic.explain-prose.c4-pair-111`
Group: `111`. Wording: The knight has captured the queen. That's a major capture, but watch the other pieces before counting how much material the whole sequence gains.

The wording is suitable, but all three Enthusiastic ordinary partners in group 111 are unreachable and excluded. Remove this orphaned companion from the current proposal; retain it in the archive for a future calm or correctly guarded sibling.

### `v5.1.delivery.quiet-evidence.uninterested-but-interested.explain-prose.c4-pair-112-02`
Group: `112`. Wording: Two attackers come from one move: the knight takes the bishop, and the queen gets a line to the same opposing queen. The exchange is not finished yet.

The final claim that the exchange is not finished yet goes beyond two newly created geometric queen attacks. The profile does not establish that a material exchange will continue. The other Uninterested but Interested Explain variant in group 112 remains suitable.

### `v5.1.position.development.analytical.ordinary.bishop-ray-cleared.c2-03`
Group: `125`. Wording: Moving the pawn lets {piece_np} reach more squares.

The bishop-access gate establishes at least one newly accessible empty square on the cleared diagonal, not a net increase in squares reachable overall. A two-square pawn advance can clear one bishop ray while blocking another. Prefer the remaining variants describing the newly opened diagonal.

### `v5.1.position.central-control.uninterested-but-interested.ordinary.central-pawn-advance.c2-02`
Group: `126`. Wording: {piece_np} is doing a bit more in the centre now.

The central-pawn-advance gate proves a newly attacked central square, not necessarily greater total central influence. A pawn can exchange one central attack for another. Prefer the other variants identifying the new square.

### `v5.1.defend-the-priest.uninterested-but-interested.ordinary.choice`
Group: `defend-the-priest`. Wording: So we’re going with {piece_np}. Fair enough.

Fair enough can sound like endorsement of a mistake or blunder, both of which are eligible under the fallback classification contract. This particular acknowledgement is unnecessary; use the other neutral variants, or review a neutral replacement separately.

The group-111 Enthusiastic Explain companion is excluded only because no reachable ordinary partner remains in that voice/profile. All eight exclusions can remain in the immutable source archives. No new wording is required to release the smaller inventory. If the owner insists on retaining all 80 Priest variants, provide a new neutral replacement and its exact row/use fingerprints for review; do not silently alter the existing row.

## Classification and release observations

The committed grading report is consistent with narrow validated-development mechanisms, not a population-wide generosity change. In the 879 direct historical inputs, Brilliant stays 1 and Great stays 2, while Catastrophe falls from 9 to 4 and Blunder rises from 62 to 67. The stronger targeted references support the new forced king-decoy Brilliant witness and the discovered double-queen-attack Great witness. The amended engineering report says comparative 18.Nxc5 is Great in all three Full reference budgets. Independent human grading adjudication is not available; these remain engineering-reported results. No additional classification changes are requested in this editorial review.

Defend the Priest is assessed as an acknowledgement route, not as verified reasoning. It is restricted to recorded quiet noncapture relocations, no supported ordinary proposition, no check, promotion, castling or terminal state, and the listed grade compatibility. The reviewed 79 retained lines avoid claiming a grade cause. Preserve separate measurement and honest explicit Explain. The two unresolved quiet-rook examples and deeper independent meaningful-coverage assessment remain within the owner’s accepted 2.2 deferrals.

## Narrowed proposal handoff

1. Preserve the original submitted identity and this attributable decision record. Exclude exactly the eight listed rows from the production inventory, without changing the archived Bible.
2. Remove their reciprocal counterpart references. The accompanying REVIEWED-REDUCTION.json records the exact retained rows and the reviewed narrowed use arrays and fingerprints. No surviving paired use loses all of its original counterparts after these removals. The eight retained use fingerprints that change due solely to deleted links are listed below.
3. Regenerate the actual production proposal and its new catalogue fingerprint. Compare every retained row and permitted use against the reviewed reduction. This record authorises the editorial decision on the exact submitted and explicitly narrowed uses; it does not assert approval of an unseen new implementation identity. Any changed wording, expanded eligibility, changed classification guard, added association or altered implementation relevant to the proof must be separately reviewed and the final fingerprint authenticated under the project’s existing process.
4. Authenticate the genuine AI editorial attribution/date and this record through repository review; do not invent receipts or represent this as an independently authenticated GitHub account. Install only the properly authorised exact final policy, run the protected production build and production smoke tests, then merge and deploy under the owner’s existing conditional authorisation.

Changed retained use fingerprints (link removal only):

- `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-35`
- `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-35.c2-01`
- `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.c4-variant-112-01`
- `v5.1.position.development.analytical.explain-prose.c4-pair-125`
- `v5.1.position.development.analytical.explain-prose.c4-pair-125-02`
- `v5.1.position.development.analytical.explain-prose.c5-variant-189-01`
- `v5.1.position.central-control.uninterested-but-interested.explain-prose.c4-pair-126`
- `v5.1.position.central-control.uninterested-but-interested.explain-prose.c5-variant-190-01`

## Artifact integrity

- REVIEW-DECISIONS.csv SHA-256: `48e0bf4abf41149753b442c2ec8eb0a94ac435b48ae0ea701f770976c7f72da0`
- REVIEWED-REDUCTION.json SHA-256: `7b984d037890c559e954b330c72469f2833b8a82bdf98314b9ba2b21ebcf633d`

**Final status:** Editorial decisions delivered for the exact amended proposal. The original 880-row identity is not approved in full; protected publication remains conditional on the reduced exact proposal, authenticated authorisation and production verification.
