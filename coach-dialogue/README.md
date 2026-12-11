# BestMove coach dialogue

The supplied v2 Bible is preserved as the authoring source. It contains 269 scenario and fallback pools, 53 detail pools and 3,792 entries. BestMove currently links 142 audited pools with 1,294 approved variants. Approval is deliberately narrower than the complete source bank. Proposed mechanisms such as broad tablebase claims, unique wins without exhaustive comparison and unsupported combinations stay in the Bible. An approval itself is also not enough to make a line appear. The matching runtime case and its fields must be present.

## Update the catalogue

- Read the pool criterion and each line's own claims. Choose the appropriate actor and mode for each legacy line. Tagged lines with extra bracketed requirements stay out unless separately reviewed and represented by runtime evidence.
- Edit `approved-variants.txt` using source ordinals. The manifest binds the input SHA-256 so reordering the source cannot silently enable unrelated lines. Review the affected approvals before changing that checksum.
- Run `npm run coach:build`, then `npm test`. The test command verifies the committed runtime catalogue matches the approved source.
- Keep the workbook authoring drafts separate. Importing a draft into the workbook cannot change production dialogue.

## Runtime routes

`coach-board.js` derives concrete board facts from the exact move and positions. `coach-review-facts.js` compares replayed played and preferred branches at a common horizon and recognises verified review, conversion, capture and terminal events. `coach-tactics.js` compares legal captures and recaptures across moves, including defense removal, opened capture rays and certain pinned defences. A sample checking sequence does not establish perpetual. The perpetual cases require the bounded drawing-route verifier to return forced repetition and the checking side to match. The production classifier and score calculation are unchanged by dialogue selection.

`pavilion/coach-context-lines.js` contains paired conversational and direct templates for position-specific review. Keep the chess claims equivalent across both versions. `coach-position.js` supplies tactical replies, new attacks or defences, and legal continuations. It can compare the runner-up recorded by a Great grade or show when the preferred move adds a recapture that the played move leaves unavailable.

`coach-dialogue.js` caches evidence across voices and chooses authored wording reproducibly. The selected review perspective governs eligible Bible lines. Standalone move cards require a board detail, a verified continuation, a named comparison, or an exact game event. Generic praise, reactions and jokes cannot carry the explanation. Each template requires every referenced field, and factual descriptions cover unsupported cases.

Game Review uses its completed report, recorded moves and genuine alternative branch. Summary conversion notes compare the late-game readings for both sides. Analysis tactics use board facts from the candidate line, while the Play coach uses the shared language only after the player requests a reveal. Engine and live hint statuses remain basic interface messages. Future coverage can be added through typed evidence cases, without activating prose that asserts unsupported tactics or outcomes.
