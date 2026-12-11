# BestMove coach dialogue

The v3 Markdown Bible and companion JSON replace v2 as the authoring source. They preserve all 342 scenario and detail pools, 1,164 variants and 195 registered fields. Game Review offers Enthusiastic, Analytical and Uninterested. The default is Enthusiastic.

## Updating the live catalogue

- Update the Bible and its companion JSON together. The builder checks their IDs, voice coverage, token registry and counts.
- Audit each variant’s claims against the evidence the site actually collects. Add verified variant IDs to `approved-variants.txt` and update its JSON checksum. The builder excludes additional unsupported guards and numerical evaluation fields.
- Run `npm run coach:build` and `npm test`. The published catalogue is a compact evidence-gated subset. Adding a pool to the authoring source alone does not activate it.
- The separate writing workbook is for drafts. Production dialogue comes from the v3 catalogue and score-free wording for application-specific situations.

## Evidence

`coach-board.js` and `coach-v3-facts.js` supply move facts, boundaries and typed template values. `coach-review-facts.js` distinguishes the played line, the preferred alternative and recorded moves. `coach-position.js` extracts concrete tactics and legal replies from those branches. The selected grades and scores come from the existing review engine. A Great grade establishes no claim of uniqueness by itself. Unsupported scenarios, including unverified only-move claims, stay dormant.

`coach-dialogue.js` selects perspective- and personality-appropriate wording from cached facts. A line identifies the piece, square, reply, continuation or result when evidence supports a claim. If the exact reason for a preference is unclear, the coach names the preferred move and states that uncertainty. Engine numbers remain available in the evaluation display.
