# Reaction, recognition and reasoning — proposed component architecture

The historical Phase 5 `composition-compatibility-guide.md` in the preserved writer kit already defines primary, secondary, continuation, consequence, comparison, reaction, opening and narrative slots, with an atomic claim budget. Candidate.4 does not introduce new runtime slots or change legacy argument meanings. Treat the following roles as external editorial metadata. A single self-contained template may cover multiple roles. Prefer a complete natural sentence over concatenating fragments.

| Proposed editorial role | Existing slot/surface relationship | Eligibility / handoff |
|---|---|---|
| Reaction | reaction, ordinary | Final grade or salient fact; viewer/beneficiary calibrated; never substitute for available recognition on important moves. |
| Ordinary acknowledgement | primary or proof-backed reaction | Actual concrete move fact; recapture literal route is supported in rev 6. |
| Ordinary linked consequence | continuation/consequence | Same tracked episode and current ancestry; separate legal or verified payoff. |
| Explain mechanism | primary/secondary, explain-prose | Same anchor fact as ordinary; name the actual causal board relation. |
| Explain consequence | consequence or continuation, explain-prose | Conditional or observed interval with explicit branch and endpoint. |
| Explain defensive resource | primary/secondary/comparison | Exact legal reply or alternative; distinguish one reply from all replies. |
| Explain stronger alternative | comparison | Same root, depth, settings and perspective; concrete reason separate from score. |
| Explain historical connection | continuation/consequence | Stable piece IDs and actual ancestry, exact event links. |
| Explain educational principle | primary/secondary | General rule clearly framed as such, anchored to a verified local fact; no unproved actual outcome. |
| Explain uncertainty qualifier | attached to a verified observation | Limit the inference, not a standalone explanation; if no fact is available mark unresolved coverage. |

## Selection and evidence identity

Proposed sidecar fields: anchor fact ID, episode ID, exact root/prefix hash, branch/source kind, step, actor, beneficiary, target track IDs, atomic claims, required proof, classification eligibility, editorial roles, dependency/exclusion keys, and optional technical demonstration ID. These are requests, not implemented APIs. Select a salient fact before reaction. Suppress praise on an adverse move when the positive fact is incidental. Compose at most one genuinely new ordinary consequence; avoid duplicate atomic claims. Explain reuses the anchor and adds a mechanism, legal reply, comparison, historical connection or educational principle only if separately supported. Preserve technical SAN and coordinates in labelled board evidence, not prose. A fragment such as “Recaptured.” is complete when exact immediate-recapture proof exists; no appended generic explanation is needed.

## Silence and explicit Explain

Ordinary Uninterested departure, six silent recorded plies, return and terminal interruption remain protected. Do not alter the delivery controller. Explicit user-requested Explain should independently resolve the same board anchor even if ordinary delivery was silent. Engineering must implement and test this separation: positive = a silent recorded ply with a verified local fact and explicit Explain request; negative = automatic ordinary output during the protected silence, changed branch, or missing evidence. Do not invent a replacement lesson if the board fact is unavailable.

## Evidence levels: fork example

1. **Geometric double attack**: exact new distinct targets; ordinary and Explain `tactical.fork` / `fork-geometry`. No legal capture or gain claim. Rev 6 supports ordinary and experimental only.
2. **Legal capture opportunity**: `fork-legal-opportunity` requires a legal opponent reply and subsequent legal capture of the same tracked target. The conditional clause identifies that reply. No profit claim.
3. **Conditional material gain**: `fork-conditional-gain` adds signed net material over a complete, explicitly bounded illustrated interval, including captures/promotions. No guarantee across all replies.
4. **Verified complete transaction**: `fork-complete-transaction` requires actual ancestry, closure of the linked transaction and full material accounting. Do not equate a finite observed window with closure. This is a proposed route, not the existing comparative four-capture preview.
5. **Recorded tactical success**: `fork-recorded-success` proves a later actual capture of a tracked earlier fork target by the same attacker. It need not prove net gain; it is not a stronger material claim than level 4. These levels are independent proof profiles, not an automatic numerical confidence ladder.

The four new fork profiles are authored on ordinary and Explain surfaces and held for evidence. The ordinary-to-Explain matrix lists their exact IDs. Analogous distinctions apply to pin geometry, legal restrictions, capture opportunities and recorded outcomes.

## Limited evidence and universal Explain

Use exact local check constraints, capture/recapture identity, increased legal quiet mobility, concrete changed guard/ray/target, passed-pawn geometry, castling, or a verified same-root comparison when available. The limited-observation clause must contain a meaningful fact, not a generic grade or coordinate narration. A caveat can qualify a real observation, but a caveat alone is unresolved. Do not use the same generic clause to pretend all quiet positions are covered. Current engineering supports no candidate Explain exchange profile; preview facts are separate. Universal Explain is an open runtime and editorial coverage objective.
