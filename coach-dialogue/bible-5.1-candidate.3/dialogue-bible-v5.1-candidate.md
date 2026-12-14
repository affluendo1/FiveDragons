# BestMove Coach Dialogue Bible 5.1
## Editorial Candidate.3 — Conversational Rewrite

All 778 candidates are unapproved. This is the full editorial catalogue, including eight narrowly guarded rows not in the engineering exchange. Technical slot names are placeholders, not player-facing notation.

The coach should make the point, then get out of the way. The surface, proof and fixture requirements below control selection. Do not turn a geometric fact into a promise of material, safety, mate or a forced reply.

## defence.blockade-passer · primary · ordinary
**Scope:** geometric | **Claims:** blockade-passer | **Positive fixture:** legacy-defence.blockade-passer:positive

### Enthusiastic

- **That blocks the passer's next square!**
  - `v5.1.defence.blockade-passer.enthusiastic.ordinary.defence.blockade-passer` | adapter-needed | exchange | canonical lineage: v5.defence.blockade-passer.enthusiastic.001
  - Guard: A defending piece actually occupies the square immediately in front of an opposing passed pawn. No promise of a permanent blockade.
  - Negative fixture: legacy-defence.blockade-passer:negative
- **Look! A piece right in front of the passed pawn.**
  - `v5.1.defence.blockade-passer.enthusiastic.ordinary.defence.blockade-passer.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A defending piece actually occupies the square immediately in front of an opposing passed pawn. No promise of a permanent blockade. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-defence.blockade-passer:negative

### Analytical

- **{defender_np} blocks the passed pawn's next square.**
  - `v5.1.defence.blockade-passer.analytical.ordinary.defence.blockade-passer` | adapter-needed | exchange | canonical lineage: v5.defence.blockade-passer.analytical.001
  - Guard: A defending piece actually occupies the square immediately in front of an opposing passed pawn. No promise of a permanent blockade.
  - Negative fixture: legacy-defence.blockade-passer:negative
- **The passed pawn can't advance while {defender_np} occupies the square in front.**
  - `v5.1.defence.blockade-passer.analytical.ordinary.defence.blockade-passer.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A defending piece actually occupies the square immediately in front of an opposing passed pawn. No promise of a permanent blockade. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-defence.blockade-passer:negative

### Uninterested

- **Passer blocked by {defender_np}.**
  - `v5.1.defence.blockade-passer.uninterested.ordinary.defence.blockade-passer` | adapter-needed | exchange | canonical lineage: v5.defence.blockade-passer.uninterested.001
  - Guard: A defending piece actually occupies the square immediately in front of an opposing passed pawn. No promise of a permanent blockade.
  - Negative fixture: legacy-defence.blockade-passer:negative
- **{defender_np} blocks the pawn.**
  - `v5.1.defence.blockade-passer.uninterested.ordinary.defence.blockade-passer.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A defending piece actually occupies the square immediately in front of an opposing passed pawn. No promise of a permanent blockade. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-defence.blockade-passer:negative

### Uninterested But Interested

- **The passed pawn has {defender_np} right in its way.**
  - `v5.1.defence.blockade-passer.uninterested-but-interested.ordinary.defence.blockade-passer` | adapter-needed | exchange | canonical lineage: v5.defence.blockade-passer.uninterested-but-interested.001
  - Guard: A defending piece actually occupies the square immediately in front of an opposing passed pawn. No promise of a permanent blockade.
  - Negative fixture: legacy-defence.blockade-passer:negative
- **For now, {defender_np} is parked in front of the passer.**
  - `v5.1.defence.blockade-passer.uninterested-but-interested.ordinary.defence.blockade-passer.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A defending piece actually occupies the square immediately in front of an opposing passed pawn. No promise of a permanent blockade. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-defence.blockade-passer:negative

## defence.insufficient-material · primary · ordinary
**Scope:** verified | **Claims:** draw | **Positive fixture:** legacy-defence.insufficient-material:positive

### Enthusiastic

- **Draw! There's no possible checkmate with these pieces.**
  - `v5.1.defence.insufficient-material.enthusiastic.ordinary.defence.insufficient-material` | adapter-needed | exchange | canonical lineage: v5.defence.insufficient-material.enthusiastic.001
  - Guard: Final board meets the verified no-mating-possibility predicate. Keep resignations, time and other draw causes separate.
  - Negative fixture: legacy-defence.insufficient-material:negative

### Analytical

- **Neither side can deliver checkmate with the remaining material.**
  - `v5.1.defence.insufficient-material.analytical.ordinary.defence.insufficient-material` | adapter-needed | exchange | canonical lineage: v5.defence.insufficient-material.analytical.001
  - Guard: Final board meets the verified no-mating-possibility predicate. Keep resignations, time and other draw causes separate.
  - Negative fixture: legacy-defence.insufficient-material:negative

### Uninterested

- **Insufficient material.**
  - `v5.1.defence.insufficient-material.uninterested.ordinary.defence.insufficient-material` | adapter-needed | exchange | canonical lineage: v5.defence.insufficient-material.uninterested.001
  - Guard: Final board meets the verified no-mating-possibility predicate. Keep resignations, time and other draw causes separate.
  - Negative fixture: legacy-defence.insufficient-material:negative

### Uninterested But Interested

- **Not enough material for either side to mate. That's it.**
  - `v5.1.defence.insufficient-material.uninterested-but-interested.ordinary.defence.insufficient-material` | adapter-needed | exchange | canonical lineage: v5.defence.insufficient-material.uninterested-but-interested.001
  - Guard: Final board meets the verified no-mating-possibility predicate. Keep resignations, time and other draw causes separate.
  - Negative fixture: legacy-defence.insufficient-material:negative

## defence.luft · primary · ordinary
**Scope:** legal | **Claims:** pawn-move-creates-legal-flight-square | **Positive fixture:** c2-new-legal-king-flight:positive

### Enthusiastic

- **A little room for the king to escape!**
  - `v5.1.defence.luft.enthusiastic.ordinary.new-legal-king-flight.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual pawn move creates an adjacent king square currently empty and not enemy-attacked; legal king step must be established on a counterfactual same-side-to-move view consistent with check and pins; no guaranteed later mate prevention. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-new-legal-king-flight:negative
- **That pawn move gives the king another way out!**
  - `v5.1.defence.luft.enthusiastic.ordinary.new-legal-king-flight.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual pawn move creates an adjacent king square currently empty and not enemy-attacked; legal king step must be established on a counterfactual same-side-to-move view consistent with check and pins; no guaranteed later mate prevention. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-new-legal-king-flight:negative

### Analytical

- **Moving the pawn gives the king another legal escape square.**
  - `v5.1.defence.luft.analytical.ordinary.new-legal-king-flight.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual pawn move creates an adjacent king square currently empty and not enemy-attacked; legal king step must be established on a counterfactual same-side-to-move view consistent with check and pins; no guaranteed later mate prevention. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-new-legal-king-flight:negative
- **The king can now step into the space opened by the pawn.**
  - `v5.1.defence.luft.analytical.ordinary.new-legal-king-flight.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual pawn move creates an adjacent king square currently empty and not enemy-attacked; legal king step must be established on a counterfactual same-side-to-move view consistent with check and pins; no guaranteed later mate prevention. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-new-legal-king-flight:negative

### Uninterested

- **Extra escape square.**
  - `v5.1.defence.luft.uninterested.ordinary.new-legal-king-flight.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual pawn move creates an adjacent king square currently empty and not enemy-attacked; legal king step must be established on a counterfactual same-side-to-move view consistent with check and pins; no guaranteed later mate prevention. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-new-legal-king-flight:negative
- **More room for the king.**
  - `v5.1.defence.luft.uninterested.ordinary.new-legal-king-flight.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual pawn move creates an adjacent king square currently empty and not enemy-attacked; legal king step must be established on a counterfactual same-side-to-move view consistent with check and pins; no guaranteed later mate prevention. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-new-legal-king-flight:negative

### Uninterested But Interested

- **One more exit for the king. Useful.**
  - `v5.1.defence.luft.uninterested-but-interested.ordinary.new-legal-king-flight.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual pawn move creates an adjacent king square currently empty and not enemy-attacked; legal king step must be established on a counterfactual same-side-to-move view consistent with check and pins; no guaranteed later mate prevention. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-new-legal-king-flight:negative
- **That pawn move gives the king somewhere else to go.**
  - `v5.1.defence.luft.uninterested-but-interested.ordinary.new-legal-king-flight.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual pawn move creates an adjacent king square currently empty and not enemy-attacked; legal king step must be established on a counterfactual same-side-to-move view consistent with check and pins; no guaranteed later mate prevention. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-new-legal-king-flight:negative

## defence.quiet-prophylaxis · primary · ordinary
**Scope:** legal | **Claims:** specific-capture-prevented, stable-target | **Positive fixture:** c2-prevent-legal-capture:positive

### Enthusiastic

- **That stops {attacker_np} from taking {target_np} right now!**
  - `v5.1.defence.quiet-prophylaxis.enthusiastic.ordinary.prevent-legal-capture.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact counterfactual before move opponent could legally capture stable target; after actual move same tracked attacker cannot legally capture same tracked target, both survive; distinguish prevented capture from prevented threat or all captures. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-prevent-legal-capture:negative
- **Look what changed: {attacker_np} can't take {target_np} anymore, at least for now.**
  - `v5.1.defence.quiet-prophylaxis.enthusiastic.ordinary.prevent-legal-capture.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact counterfactual before move opponent could legally capture stable target; after actual move same tracked attacker cannot legally capture same tracked target, both survive; distinguish prevented capture from prevented threat or all captures. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-prevent-legal-capture:negative

### Analytical

- **{attacker_np} can no longer take {target_np} on the next move.**
  - `v5.1.defence.quiet-prophylaxis.analytical.ordinary.prevent-legal-capture.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact counterfactual before move opponent could legally capture stable target; after actual move same tracked attacker cannot legally capture same tracked target, both survive; distinguish prevented capture from prevented threat or all captures. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-prevent-legal-capture:negative
- **The move stops the immediate capture of {target_np} by {attacker_np}.**
  - `v5.1.defence.quiet-prophylaxis.analytical.ordinary.prevent-legal-capture.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact counterfactual before move opponent could legally capture stable target; after actual move same tracked attacker cannot legally capture same tracked target, both survive; distinguish prevented capture from prevented threat or all captures. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-prevent-legal-capture:negative

### Uninterested

- **{attacker_np} can't take {target_np} now.**
  - `v5.1.defence.quiet-prophylaxis.uninterested.ordinary.prevent-legal-capture.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact counterfactual before move opponent could legally capture stable target; after actual move same tracked attacker cannot legally capture same tracked target, both survive; distinguish prevented capture from prevented threat or all captures. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-prevent-legal-capture:negative
- **Capture stopped: {attacker_np} taking {target_np}.**
  - `v5.1.defence.quiet-prophylaxis.uninterested.ordinary.prevent-legal-capture.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact counterfactual before move opponent could legally capture stable target; after actual move same tracked attacker cannot legally capture same tracked target, both survive; distinguish prevented capture from prevented threat or all captures. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-prevent-legal-capture:negative

### Uninterested But Interested

- **Not flashy. But {attacker_np} can't take {target_np} right now.**
  - `v5.1.defence.quiet-prophylaxis.uninterested-but-interested.ordinary.prevent-legal-capture.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact counterfactual before move opponent could legally capture stable target; after actual move same tracked attacker cannot legally capture same tracked target, both survive; distinguish prevented capture from prevented threat or all captures. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-prevent-legal-capture:negative
- **The interesting bit is what can't happen now: {attacker_np} taking {target_np}.**
  - `v5.1.defence.quiet-prophylaxis.uninterested-but-interested.ordinary.prevent-legal-capture.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact counterfactual before move opponent could legally capture stable target; after actual move same tracked attacker cannot legally capture same tracked target, both survive; distinguish prevented capture from prevented threat or all captures. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-prevent-legal-capture:negative

## defence.stalemate · primary · ordinary
**Scope:** verified | **Claims:** draw | **Positive fixture:** legacy-defence.stalemate:positive

### Enthusiastic

- **Stalemate! No legal moves, but no check.**
  - `v5.1.defence.stalemate.enthusiastic.ordinary.defence.stalemate` | adapter-needed | exchange | canonical lineage: v5.defence.stalemate.enthusiastic.001
  - Guard: After the legal move the side to play has no legal move and is not in check. Allow the lens to be either player.
  - Negative fixture: legacy-defence.stalemate:negative

### Analytical

- **The side to move has no legal move and isn't in check. That's a draw.**
  - `v5.1.defence.stalemate.analytical.ordinary.defence.stalemate` | adapter-needed | exchange | canonical lineage: v5.defence.stalemate.analytical.001
  - Guard: After the legal move the side to play has no legal move and is not in check. Allow the lens to be either player.
  - Negative fixture: legacy-defence.stalemate:negative

### Uninterested

- **Stalemate.**
  - `v5.1.defence.stalemate.uninterested.ordinary.defence.stalemate` | adapter-needed | exchange | canonical lineage: v5.defence.stalemate.uninterested.001
  - Guard: After the legal move the side to play has no legal move and is not in check. Allow the lens to be either player.
  - Negative fixture: legacy-defence.stalemate:negative

### Uninterested But Interested

- **No moves, no check. Well, that's a draw.**
  - `v5.1.defence.stalemate.uninterested-but-interested.ordinary.defence.stalemate` | adapter-needed | exchange | canonical lineage: v5.defence.stalemate.uninterested-but-interested.001
  - Guard: After the legal move the side to play has no legal move and is not in check. Allow the lens to be either player.
  - Negative fixture: legacy-defence.stalemate:negative

## delivery.alternative-line · comparison · explain-prose
**Scope:** conditional | **Claims:** legal-queen-exchange, legal-later-recapture | **Positive fixture:** comparative-23:positive

### Enthusiastic

- **Try taking the queens off first in this line, then taking the knight!**
  - `v5.1.delivery.alternative-line.enthusiastic.explain-prose.comparative-23` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Demonstrated legal queen-exchange branch followed by a knight capture. The recapture response in the exchange is one legal example, with no strength comparison claimed.
  - Negative fixture: comparative-23:negative

### Analytical

- **In this variation, the queens can be exchanged before the knight is taken.**
  - `v5.1.delivery.alternative-line.analytical.explain-prose.comparative-23` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Demonstrated legal queen-exchange branch followed by a knight capture. The recapture response in the exchange is one legal example, with no strength comparison claimed.
  - Negative fixture: comparative-23:negative

### Uninterested

- **Queens first, knight later in this line.**
  - `v5.1.delivery.alternative-line.uninterested.explain-prose.comparative-23` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Demonstrated legal queen-exchange branch followed by a knight capture. The recapture response in the exchange is one legal example, with no strength comparison claimed.
  - Negative fixture: comparative-23:negative

### Uninterested But Interested

- **The knight can wait here. The queens come off first in this line.**
  - `v5.1.delivery.alternative-line.uninterested-but-interested.explain-prose.comparative-23` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Demonstrated legal queen-exchange branch followed by a knight capture. The recapture response in the exchange is one legal example, with no strength comparison claimed.
  - Negative fixture: comparative-23:negative

## delivery.alternative-line · comparison · explain-prose
**Scope:** engine-supported | **Claims:** comparison | **Positive fixture:** legacy-delivery.alternative-line:positive

### Enthusiastic

- **Here's another idea: {alternative_action_clause}.**
  - `v5.1.delivery.alternative-line.enthusiastic.explain-prose.delivery.alternative-line` | adapter-needed | exchange | canonical lineage: v5.delivery.alternative-line.enthusiastic.001
  - Guard: The alternative is a distinct compatible same-root searched choice. Its modal clause must be meaningful in context, and any outcome tie requires separate proof.
  - Negative fixture: legacy-delivery.alternative-line:negative

### Analytical

- **The analysis offers this alternative: {alternative_action_clause}.**
  - `v5.1.delivery.alternative-line.analytical.explain-prose.delivery.alternative-line` | adapter-needed | exchange | canonical lineage: v5.delivery.alternative-line.analytical.002
  - Guard: The alternative is a distinct compatible same-root searched choice. Its modal clause must be meaningful in context, and any outcome tie requires separate proof.
  - Negative fixture: legacy-delivery.alternative-line:negative

### Uninterested

- **Alternative: {alternative_action_clause}.**
  - `v5.1.delivery.alternative-line.uninterested.explain-prose.delivery.alternative-line` | adapter-needed | exchange | canonical lineage: v5.delivery.alternative-line.uninterested.001
  - Guard: The alternative is a distinct compatible same-root searched choice. Its modal clause must be meaningful in context, and any outcome tie requires separate proof.
  - Negative fixture: legacy-delivery.alternative-line:negative

### Uninterested But Interested

- **There's another option worth a look: {alternative_action_clause}.**
  - `v5.1.delivery.alternative-line.uninterested-but-interested.explain-prose.delivery.alternative-line` | adapter-needed | exchange | canonical lineage: v5.delivery.alternative-line.uninterested-but-interested.001
  - Guard: The alternative is a distinct compatible same-root searched choice. Its modal clause must be meaningful in context, and any outcome tie requires separate proof.
  - Negative fixture: legacy-delivery.alternative-line:negative

## delivery.alternative-line · comparison · explain-prose
**Scope:** engine-supported | **Claims:** same-root-stronger-alternative, quiet-fork | **Positive fixture:** comparative-28:positive

### Enthusiastic

- **Ah, the queen had a stronger move that forks the knight and rook!**
  - `v5.1.delivery.alternative-line.enthusiastic.explain-prose.comparative-28` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Require exact rooted same-perspective engine support for a meaningful missed alternative and confirmed legal fork. The source fixtures prove geometry only pending paired comparison.
  - Negative fixture: comparative-28:negative

### Analytical

- **The analysis prefers a queen move that forks the knight and rook.**
  - `v5.1.delivery.alternative-line.analytical.explain-prose.comparative-28` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Require exact rooted same-perspective engine support for a meaningful missed alternative and confirmed legal fork. The source fixtures prove geometry only pending paired comparison.
  - Negative fixture: comparative-28:negative

### Uninterested

- **Better option: queen fork.**
  - `v5.1.delivery.alternative-line.uninterested.explain-prose.comparative-28` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Require exact rooted same-perspective engine support for a meaningful missed alternative and confirmed legal fork. The source fixtures prove geometry only pending paired comparison.
  - Negative fixture: comparative-28:negative

### Uninterested But Interested

- **The queen had a better move here. It forks the knight and rook.**
  - `v5.1.delivery.alternative-line.uninterested-but-interested.explain-prose.comparative-28` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Require exact rooted same-perspective engine support for a meaningful missed alternative and confirmed legal fork. The source fixtures prove geometry only pending paired comparison.
  - Negative fixture: comparative-28:negative

## delivery.first-move-purpose · primary · ordinary
**Scope:** legal | **Claims:** castling-observed | **Positive fixture:** comparative-25:positive

### Enthusiastic

- **Castled!**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-25` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified.
  - Negative fixture: comparative-25:negative
- **King tucked away from the centre, rook closer to it!**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-25.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-25:negative
- **There goes the castle: king and rook both move.**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-25.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-25:negative

### Analytical

- **Castling moves the king away from the centre and the rook toward it.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-25` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified.
  - Negative fixture: comparative-25:negative
- **Both the king and rook move when castling.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-25.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-25:negative
- **The king leaves the centre and the rook moves inward.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-25.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-25:negative

### Uninterested

- **Castled.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-25` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified.
  - Negative fixture: comparative-25:negative
- **King out, rook in.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-25.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-25:negative
- **Castling.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-25.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-25:negative

### Uninterested But Interested

- **King out of the middle, rook in. Fair enough.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-25` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified.
  - Negative fixture: comparative-25:negative
- **Castled. Two pieces in one move.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-25.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-25:negative
- **The king and rook have both moved now.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-25.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-25:negative

## delivery.first-move-purpose · primary · ordinary
**Scope:** legal | **Claims:** exchange-or-castle | **Positive fixture:** legacy-delivery.first-move-purpose:positive

### Enthusiastic

- **{verified_observation_clause}!**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.delivery.first-move-purpose` | adapter-needed | exchange | canonical lineage: v5.delivery.first-move-purpose.enthusiastic.001
  - Guard: State a concrete verified legal effect of the move. Describe an observed consequence rather than player intent. Exchange requires both actual captures or an explicit branch qualifier.
  - Negative fixture: legacy-delivery.first-move-purpose:negative

### Analytical

- **{verified_observation_clause}.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.delivery.first-move-purpose` | adapter-needed | exchange | canonical lineage: v5.delivery.first-move-purpose.analytical.003
  - Guard: State a concrete verified legal effect of the move. Describe an observed consequence rather than player intent. Exchange requires both actual captures or an explicit branch qualifier.
  - Negative fixture: legacy-delivery.first-move-purpose:negative

### Uninterested

- **{verified_observation_clause}.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.delivery.first-move-purpose` | adapter-needed | exchange | canonical lineage: v5.delivery.first-move-purpose.uninterested.002
  - Guard: State a concrete verified legal effect of the move. Describe an observed consequence rather than player intent. Exchange requires both actual captures or an explicit branch qualifier.
  - Negative fixture: legacy-delivery.first-move-purpose:negative

### Uninterested But Interested

- **Worth a look: {verified_observation_clause}.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.delivery.first-move-purpose` | adapter-needed | exchange | canonical lineage: v5.delivery.first-move-purpose.uninterested-but-interested.001
  - Guard: State a concrete verified legal effect of the move. Describe an observed consequence rather than player intent. Exchange requires both actual captures or an explicit branch qualifier.
  - Negative fixture: legacy-delivery.first-move-purpose:negative

## delivery.first-move-purpose · primary · ordinary
**Scope:** legal | **Claims:** recorded-queen-capture | **Positive fixture:** comparative-37:positive

### Enthusiastic

- **The queen goes to the knight!**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-37` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual queen capture by a knight. Do not imply the queen was free or the entire sequence gained a queen.
  - Negative fixture: comparative-37:negative
- **Knight takes queen!**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-37.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual queen capture by a knight. Do not imply the queen was free or the entire sequence gained a queen. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-37:negative

### Analytical

- **The knight captures the queen.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-37` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual queen capture by a knight. Do not imply the queen was free or the entire sequence gained a queen.
  - Negative fixture: comparative-37:negative
- **The queen is taken by the knight.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-37.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual queen capture by a knight. Do not imply the queen was free or the entire sequence gained a queen. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-37:negative

### Uninterested

- **Queen taken.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-37` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual queen capture by a knight. Do not imply the queen was free or the entire sequence gained a queen.
  - Negative fixture: comparative-37:negative
- **Knight takes queen.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-37.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual queen capture by a knight. Do not imply the queen was free or the entire sequence gained a queen. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-37:negative

### Uninterested But Interested

- **Well, there goes the queen.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-37` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual queen capture by a knight. Do not imply the queen was free or the entire sequence gained a queen.
  - Negative fixture: comparative-37:negative
- **The knight's taken the queen. Let's see what follows.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-37.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay actual queen capture by a knight. Do not imply the queen was free or the entire sequence gained a queen. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-37:negative

## delivery.first-move-purpose · primary · ordinary
**Scope:** legal | **Claims:** recorded-recapture | **Positive fixture:** comparative-22:positive

### Enthusiastic

- **Taken back!**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-22` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the capturing knight and pawn taken. No whole-exchange claim.
  - Negative fixture: comparative-22:negative
- **Back comes the knight to take the pawn.**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-22.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the capturing knight and pawn taken. No whole-exchange claim. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-22:negative

### Analytical

- **The knight recaptures the pawn.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-22` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the capturing knight and pawn taken. No whole-exchange claim.
  - Negative fixture: comparative-22:negative
- **An immediate pawn recapture by the knight.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-22.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the capturing knight and pawn taken. No whole-exchange claim. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-22:negative

### Uninterested

- **Recaptured.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-22` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the capturing knight and pawn taken. No whole-exchange claim.
  - Negative fixture: comparative-22:negative
- **Knight recaptures.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-22.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the capturing knight and pawn taken. No whole-exchange claim. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-22:negative

### Uninterested But Interested

- **And back comes the knight to recapture.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-22` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the capturing knight and pawn taken. No whole-exchange claim.
  - Negative fixture: comparative-22:negative
- **And there's the recapture.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-22.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the capturing knight and pawn taken. No whole-exchange claim. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-22:negative

## delivery.first-move-purpose · primary · ordinary
**Scope:** legal | **Claims:** recorded-recapture | **Positive fixture:** comparative-24:positive

### Enthusiastic

- **The knight recaptures!**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-24` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event.
  - Negative fixture: comparative-24:negative
- **That's the recapture!**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-24.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-24:negative
- **The knight takes that pawn back!**
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-24.c3-05` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-24:negative

### Analytical

- **The knight takes the pawn back on the same square.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-24` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event.
  - Negative fixture: comparative-24:negative
- **The pawn is taken back by the knight.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-24.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-24:negative
- **The knight answers the capture by taking the pawn.**
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-24.c3-05` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-24:negative

### Uninterested

- **Pawn taken back.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-24` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event.
  - Negative fixture: comparative-24:negative
- **Takes back.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-24.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-24:negative
- **Knight takes pawn back.**
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-24.c3-05` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-24:negative

### Uninterested But Interested

- **The knight takes it back. Straightforward.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-24` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event.
  - Negative fixture: comparative-24:negative
- **That pawn’s already been taken back.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-24.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-24:negative
- **The knight's taken the pawn back.**
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-24.c3-05` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-24:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** additional-friendly-geometric-guard | **Positive fixture:** c2-reinforce-piece:positive

### Enthusiastic

- **Extra protection! {attacker_np} now also guards {target_np}.**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.reinforce-piece.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **Look, {target_np} gets backup from {attacker_np}!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.reinforce-piece.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **{attacker_np} adds another defender for {target_np}!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.reinforce-piece.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **More support for {target_np}, this time from {attacker_np}.**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.reinforce-piece.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative

### Analytical

- **{attacker_np} gives {target_np} an extra defender.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.reinforce-piece.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **{target_np} was already defended. Now {attacker_np} guards it too.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.reinforce-piece.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **The earlier guard remains, and {attacker_np} adds support to {target_np}.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.reinforce-piece.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **{target_np} has another piece protecting it: {attacker_np}.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.reinforce-piece.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative

### Uninterested

- **Extra guard for {target_np}: {attacker_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.reinforce-piece.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **{attacker_np} adds support to {target_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.reinforce-piece.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **{target_np} gets backup from {attacker_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.reinforce-piece.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **Already guarded. Now {attacker_np} also guards {target_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.reinforce-piece.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative

### Uninterested But Interested

- **{target_np} has some company: {attacker_np} adds a guard.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.reinforce-piece.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **{attacker_np} is another guard for {target_np}. No emergency rescue needed.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.reinforce-piece.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **{target_np} wasn't on its own, and now {attacker_np} is there too.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.reinforce-piece.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative
- **One more piece keeping an eye on {target_np}: {attacker_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.reinforce-piece.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-reinforce-piece:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** contact | **Positive fixture:** legacy-delivery.quiet-evidence:positive

### Enthusiastic

- **Look here: {verified_observation_clause}.**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.delivery.quiet-evidence` | adapter-needed | exchange | canonical lineage: v5.delivery.quiet-evidence.enthusiastic.002
  - Guard: Select a relevant exact board change such as piece guard, bishop ray or meaningful mobility. No filler in lieu of a supported observation.
  - Negative fixture: legacy-delivery.quiet-evidence:negative

### Analytical

- **{verified_observation_clause}.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.delivery.quiet-evidence` | adapter-needed | exchange | canonical lineage: v5.delivery.quiet-evidence.analytical.001
  - Guard: Select a relevant exact board change such as piece guard, bishop ray or meaningful mobility. No filler in lieu of a supported observation.
  - Negative fixture: legacy-delivery.quiet-evidence:negative

### Uninterested

- **{verified_observation_clause}.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.delivery.quiet-evidence` | adapter-needed | exchange | canonical lineage: v5.delivery.quiet-evidence.uninterested.002
  - Guard: Select a relevant exact board change such as piece guard, bishop ray or meaningful mobility. No filler in lieu of a supported observation.
  - Negative fixture: legacy-delivery.quiet-evidence:negative

### Uninterested But Interested

- **One thing to notice: {verified_observation_clause}.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.delivery.quiet-evidence` | adapter-needed | exchange | canonical lineage: v5.delivery.quiet-evidence.uninterested-but-interested.002
  - Guard: Select a relevant exact board change such as piece guard, bishop ray or meaningful mobility. No filler in lieu of a supported observation.
  - Negative fixture: legacy-delivery.quiet-evidence:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** extra-friendly-pawn-guard | **Positive fixture:** comparative-17:positive

### Enthusiastic

- **Extra support for {target_np}!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-17` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn move adds a guard to the advanced friendly pawn, which already had another guard before the move.
  - Negative fixture: comparative-17:negative
- **Look, another pawn guards {target_np}!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-17.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn move adds a guard to the advanced friendly pawn, which already had another guard before the move. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-17:negative

### Analytical

- **{target_np} now has another pawn defending it.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-17` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn move adds a guard to the advanced friendly pawn, which already had another guard before the move.
  - Negative fixture: comparative-17:negative
- **The pawn adds another line of support to {target_np}.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-17.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn move adds a guard to the advanced friendly pawn, which already had another guard before the move. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-17:negative

### Uninterested

- **More pawn support for {target_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-17` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn move adds a guard to the advanced friendly pawn, which already had another guard before the move.
  - Negative fixture: comparative-17:negative
- **{target_np} gets another guard.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-17.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn move adds a guard to the advanced friendly pawn, which already had another guard before the move. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-17:negative

### Uninterested But Interested

- **{target_np} has some extra backup now.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-17` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn move adds a guard to the advanced friendly pawn, which already had another guard before the move.
  - Negative fixture: comparative-17:negative
- **{target_np} already had support. Now there's more.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-17.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn move adds a guard to the advanced friendly pawn, which already had another guard before the move. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-17:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** first-friendly-geometric-guard | **Positive fixture:** c2-first-guard:positive

### Enthusiastic

- **{target_np} was undefended. Now {attacker_np} guards it!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.first-guard.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same friendly target has no geometric guards before and exactly the newly established mover guard after; never guarantee legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-first-guard:negative
- **Look! {attacker_np} is the first guard for {target_np}.**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.first-guard.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same friendly target has no geometric guards before and exactly the newly established mover guard after; never guarantee legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-first-guard:negative

### Analytical

- **{attacker_np} now protects {target_np}, which had no defender before.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.first-guard.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same friendly target has no geometric guards before and exactly the newly established mover guard after; never guarantee legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-first-guard:negative
- **{target_np} gets its first defender from {attacker_np}.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.first-guard.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same friendly target has no geometric guards before and exactly the newly established mover guard after; never guarantee legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-first-guard:negative

### Uninterested

- **{attacker_np} now guards the formerly undefended {target_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.first-guard.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same friendly target has no geometric guards before and exactly the newly established mover guard after; never guarantee legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-first-guard:negative
- **First guard for {target_np}: {attacker_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.first-guard.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same friendly target has no geometric guards before and exactly the newly established mover guard after; never guarantee legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-first-guard:negative

### Uninterested But Interested

- **{target_np} was on its own until {attacker_np} moved.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.first-guard.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same friendly target has no geometric guards before and exactly the newly established mover guard after; never guarantee legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-first-guard:negative
- **Finally some support for {target_np}, from {attacker_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.first-guard.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same friendly target has no geometric guards before and exactly the newly established mover guard after; never guarantee legal recapture. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-first-guard:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** lost-guard, last-defender, legal-bishop-capture | **Positive fixture:** comparative-34:positive

### Enthusiastic

- **Oops! The queen’s move leaves the bishop unprotected!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-34` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact event proves prior queen geometric guard, its disappearance, no friendly geometric guards remaining, and a legal opposing knight capture on the bishop. Do not infer net gain.
  - Negative fixture: comparative-34:negative
- **The bishop has lost its last defender. The knight can take it!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-34.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact event proves prior queen geometric guard, its disappearance, no friendly geometric guards remaining, and a legal opposing knight capture on the bishop. Do not infer net gain. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-34:negative

### Analytical

- **Moving the queen leaves the bishop undefended and open to a knight capture.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-34` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact event proves prior queen geometric guard, its disappearance, no friendly geometric guards remaining, and a legal opposing knight capture on the bishop. Do not infer net gain.
  - Negative fixture: comparative-34:negative
- **The queen was guarding the bishop. Now the opposing knight can take it.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-34.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact event proves prior queen geometric guard, its disappearance, no friendly geometric guards remaining, and a legal opposing knight capture on the bishop. Do not infer net gain. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-34:negative

### Uninterested

- **Bishop's undefended.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-34` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact event proves prior queen geometric guard, its disappearance, no friendly geometric guards remaining, and a legal opposing knight capture on the bishop. Do not infer net gain.
  - Negative fixture: comparative-34:negative
- **Knight can take the bishop.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-34.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact event proves prior queen geometric guard, its disappearance, no friendly geometric guards remaining, and a legal opposing knight capture on the bishop. Do not infer net gain. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-34:negative

### Uninterested But Interested

- **The queen moved away. Now the bishop’s undefended.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-34` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact event proves prior queen geometric guard, its disappearance, no friendly geometric guards remaining, and a legal opposing knight capture on the bishop. Do not infer net gain.
  - Negative fixture: comparative-34:negative
- **The bishop's lost its guard and the knight can take it.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-34.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact event proves prior queen geometric guard, its disappearance, no friendly geometric guards remaining, and a legal opposing knight capture on the bishop. Do not infer net gain. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-34:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** new-central-pawn-attack | **Positive fixture:** comparative-14:positive

### Enthusiastic

- **The pawn's challenging the centre!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-14` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn advances and newly attacks an opposing central pawn. Do not mention any later observed or hypothetical recovery.
  - Negative fixture: comparative-14:negative

### Analytical

- **The pawn now attacks the opposing central pawn.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-14` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn advances and newly attacks an opposing central pawn. Do not mention any later observed or hypothetical recovery.
  - Negative fixture: comparative-14:negative

### Uninterested

- **Central pawn attacked.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-14` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn advances and newly attacks an opposing central pawn. Do not mention any later observed or hypothetical recovery.
  - Negative fixture: comparative-14:negative

### Uninterested But Interested

- **That pawn has found another pawn to attack in the centre.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-14` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pawn advances and newly attacks an opposing central pawn. Do not mention any later observed or hypothetical recovery.
  - Negative fixture: comparative-14:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** new-friendly-pawn-guard | **Positive fixture:** comparative-5:positive

### Enthusiastic

- **More support in the centre! {attacker_np} now guards {target_np}.**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-5` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The replay that develops the knight adds a guard to its own central pawn. A friendly pawn occupying an attacked square is defended in coaching prose.
  - Negative fixture: comparative-5:negative

### Analytical

- **{attacker_np} now guards {target_np} in the centre.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-5` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The replay that develops the knight adds a guard to its own central pawn. A friendly pawn occupying an attacked square is defended in coaching prose.
  - Negative fixture: comparative-5:negative

### Uninterested

- **{attacker_np} guards {target_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-5` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The replay that develops the knight adds a guard to its own central pawn. A friendly pawn occupying an attacked square is defended in coaching prose.
  - Negative fixture: comparative-5:negative

### Uninterested But Interested

- **{attacker_np} is giving {target_np} some backup.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-5` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The replay that develops the knight adds a guard to its own central pawn. A friendly pawn occupying an attacked square is defended in coaching prose.
  - Negative fixture: comparative-5:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** new-knight-attack | **Positive fixture:** comparative-29:positive

### Enthusiastic

- **Knight attacks bishop!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-29` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The knight move creates an attack on the opposing bishop. Neither the offensive outcome nor the knight’s overall safety is implied.
  - Negative fixture: comparative-29:negative

### Analytical

- **The knight now attacks the opposing bishop.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-29` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The knight move creates an attack on the opposing bishop. Neither the offensive outcome nor the knight’s overall safety is implied.
  - Negative fixture: comparative-29:negative

### Uninterested

- **Bishop attacked.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-29` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The knight move creates an attack on the opposing bishop. Neither the offensive outcome nor the knight’s overall safety is implied.
  - Negative fixture: comparative-29:negative

### Uninterested But Interested

- **The bishop has a new attacker. It's the knight.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-29` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The knight move creates an attack on the opposing bishop. Neither the offensive outcome nor the knight’s overall safety is implied.
  - Negative fixture: comparative-29:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** persistent-double-queen-attack, new-rook-attack | **Positive fixture:** comparative-36:positive

### Enthusiastic

- **The queen's still attacked twice, and now the bishop attacks the rook!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-36` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two queen attackers persist after the bishop move; the moved bishop now attacks the opposing rook. Do not imply either capture is legal unless checked separately.
  - Negative fixture: comparative-36:negative
- **Look at the rook too! The two queen attacks are still there.**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-36.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two queen attackers persist after the bishop move; the moved bishop now attacks the opposing rook. Do not imply either capture is legal unless checked separately. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-36:negative

### Analytical

- **The bishop attacks the rook, but both attacks on the queen remain.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-36` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two queen attackers persist after the bishop move; the moved bishop now attacks the opposing rook. Do not imply either capture is legal unless checked separately.
  - Negative fixture: comparative-36:negative
- **Two pieces still attack the queen. The bishop now attacks the rook as well.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-36.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two queen attackers persist after the bishop move; the moved bishop now attacks the opposing rook. Do not imply either capture is legal unless checked separately. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-36:negative

### Uninterested

- **Queen still attacked twice. Rook attacked too.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-36` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two queen attackers persist after the bishop move; the moved bishop now attacks the opposing rook. Do not imply either capture is legal unless checked separately.
  - Negative fixture: comparative-36:negative
- **Bishop attacks rook; queen still under two attacks.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-36.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two queen attackers persist after the bishop move; the moved bishop now attacks the opposing rook. Do not imply either capture is legal unless checked separately. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-36:negative

### Uninterested But Interested

- **The queen's still got two attackers. Now the rook's involved too.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-36` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two queen attackers persist after the bishop move; the moved bishop now attacks the opposing rook. Do not imply either capture is legal unless checked separately.
  - Negative fixture: comparative-36:negative
- **The bishop has found a target, but those queen attacks haven't gone away.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-36.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two queen attackers persist after the bishop move; the moved bishop now attacks the opposing rook. Do not imply either capture is legal unless checked separately. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-36:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** recorded-bishop-capture, new-double-queen-attack | **Positive fixture:** comparative-35:positive

### Enthusiastic

- **Bishop taken, AND two attacks on the queen!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-35` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Confirm the legal bishop capture and two new enemy-queen attacks created by that move, one direct and one uncovered. No final material gain.
  - Negative fixture: comparative-35:negative
- **Look! The knight takes the bishop and opens a second attack on the queen!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-35.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Confirm the legal bishop capture and two new enemy-queen attacks created by that move, one direct and one uncovered. No final material gain. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-35:negative

### Analytical

- **Taking the bishop opens a second attack on the queen.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-35` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Confirm the legal bishop capture and two new enemy-queen attacks created by that move, one direct and one uncovered. No final material gain.
  - Negative fixture: comparative-35:negative
- **The knight takes the bishop and attacks the queen, opening a second attack from its own queen.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-35.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Confirm the legal bishop capture and two new enemy-queen attacks created by that move, one direct and one uncovered. No final material gain. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-35:negative

### Uninterested

- **Bishop taken. Queen attacked twice.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-35` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Confirm the legal bishop capture and two new enemy-queen attacks created by that move, one direct and one uncovered. No final material gain.
  - Negative fixture: comparative-35:negative
- **Knight takes bishop and opens another queen attack.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-35.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Confirm the legal bishop capture and two new enemy-queen attacks created by that move, one direct and one uncovered. No final material gain. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-35:negative

### Uninterested But Interested

- **Okay, there's more than a bishop capture here. Two pieces attack the queen.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-35` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Confirm the legal bishop capture and two new enemy-queen attacks created by that move, one direct and one uncovered. No final material gain.
  - Negative fixture: comparative-35:negative
- **The knight gets the bishop and its own queen joins the attack. Interesting.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-35.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Confirm the legal bishop capture and two new enemy-queen attacks created by that move, one direct and one uncovered. No final material gain. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-35:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** geometric | **Claims:** recorded-pawn-capture, new-bishop-attack | **Positive fixture:** comparative-8:positive

### Enthusiastic

- **Pawn takes pawn and attacks the bishop!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-8` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay that the pawn takes a pawn and attacks the opposing bishop as a new board relationship. No legal future capture or net gain claim.
  - Negative fixture: comparative-8:negative

### Analytical

- **After taking the pawn, the pawn now attacks the bishop.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-8` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay that the pawn takes a pawn and attacks the opposing bishop as a new board relationship. No legal future capture or net gain claim.
  - Negative fixture: comparative-8:negative

### Uninterested

- **Pawn takes. Bishop attacked.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-8` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay that the pawn takes a pawn and attacks the opposing bishop as a new board relationship. No legal future capture or net gain claim.
  - Negative fixture: comparative-8:negative

### Uninterested But Interested

- **The bishop has a new problem after that pawn capture.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-8` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Replay that the pawn takes a pawn and attacks the opposing bishop as a new board relationship. No legal future capture or net gain claim.
  - Negative fixture: comparative-8:negative

## delivery.quiet-evidence · primary · ordinary
**Scope:** legal | **Claims:** last-guard-abandoned, legal-target-capture | **Positive fixture:** c2-last-guard-lost:positive

### Enthusiastic

- **Oops! {defender_np} leaves {target_np} hanging to {attacker_np}!**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.last-guard-lost.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Mover was last geometric guard of same friendly target; moves away; zero guards remain; named opponent attacker has immediate legal capture of that target from exact post-move board. No profitability claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-last-guard-lost:negative
- **{attacker_np} can now take {target_np}! Its last guard, {defender_np}, moved.**
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.last-guard-lost.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Mover was last geometric guard of same friendly target; moves away; zero guards remain; named opponent attacker has immediate legal capture of that target from exact post-move board. No profitability claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-last-guard-lost:negative

### Analytical

- **Moving {defender_np} leaves {target_np} undefended. {attacker_np} can take it.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.last-guard-lost.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Mover was last geometric guard of same friendly target; moves away; zero guards remain; named opponent attacker has immediate legal capture of that target from exact post-move board. No profitability claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-last-guard-lost:negative
- **{target_np} loses its last guard when {defender_np} moves, allowing {attacker_np} to take it.**
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.last-guard-lost.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Mover was last geometric guard of same friendly target; moves away; zero guards remain; named opponent attacker has immediate legal capture of that target from exact post-move board. No profitability claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-last-guard-lost:negative

### Uninterested

- **{defender_np} moves. {attacker_np} can take {target_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.last-guard-lost.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Mover was last geometric guard of same friendly target; moves away; zero guards remain; named opponent attacker has immediate legal capture of that target from exact post-move board. No profitability claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-last-guard-lost:negative
- **{target_np} loses {defender_np} as a guard; {attacker_np} can take it.**
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.last-guard-lost.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Mover was last geometric guard of same friendly target; moves away; zero guards remain; named opponent attacker has immediate legal capture of that target from exact post-move board. No profitability claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-last-guard-lost:negative

### Uninterested But Interested

- **{defender_np} had a job guarding {target_np}. Now {attacker_np} can take it.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.last-guard-lost.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Mover was last geometric guard of same friendly target; moves away; zero guards remain; named opponent attacker has immediate legal capture of that target from exact post-move board. No profitability claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-last-guard-lost:negative
- **Look at what {defender_np} left behind: {attacker_np} can take {target_np}.**
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.last-guard-lost.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Mover was last geometric guard of same friendly target; moves away; zero guards remain; named opponent attacker has immediate legal capture of that target from exact post-move board. No profitability claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-last-guard-lost:negative

## delivery.tactical-connection · primary · explain-prose
**Scope:** conditional | **Claims:** ray, acceptance, recovery | **Positive fixture:** legacy-zwischencheck:positive

### Enthusiastic

- **Watch what follows in this line: {conditional_payoff_clause}.**
  - `v5.1.delivery.tactical-connection.enthusiastic.explain-prose.zwischencheck` | adapter-needed | exchange | canonical lineage: v5.delivery.tactical-connection.enthusiastic.p4-001
  - Guard: One specific illustrated branch with legal causally connected action and consequence. A bare engine PV does not prove an unavoidable reply. Project exactly the supported relation.
  - Negative fixture: legacy-zwischencheck:negative

### Analytical

- **If {conditional_reply_clause}, {conditional_payoff_clause}.**
  - `v5.1.delivery.tactical-connection.analytical.explain-prose.zwischencheck` | adapter-needed | exchange | canonical lineage: v5.delivery.tactical-connection.analytical.p4-001
  - Guard: One specific illustrated branch with legal causally connected action and consequence. A bare engine PV does not prove an unavoidable reply. Project exactly the supported relation.
  - Negative fixture: legacy-zwischencheck:negative

### Uninterested

- **In this line, {conditional_payoff_clause}.**
  - `v5.1.delivery.tactical-connection.uninterested.explain-prose.zwischencheck` | adapter-needed | exchange | canonical lineage: v5.delivery.tactical-connection.uninterested.p4-002
  - Guard: One specific illustrated branch with legal causally connected action and consequence. A bare engine PV does not prove an unavoidable reply. Project exactly the supported relation.
  - Negative fixture: legacy-zwischencheck:negative

### Uninterested But Interested

- **Here's the catch in this line: {conditional_payoff_clause}.**
  - `v5.1.delivery.tactical-connection.uninterested-but-interested.explain-prose.zwischencheck` | adapter-needed | exchange | canonical lineage: v5.delivery.tactical-connection.uninterested-but-interested.004
  - Guard: One specific illustrated branch with legal causally connected action and consequence. A bare engine PV does not prove an unavoidable reply. Project exactly the supported relation.
  - Negative fixture: legacy-zwischencheck:negative

## delivery.tactical-connection · primary · ordinary
**Scope:** conditional | **Claims:** legal-pawn-push, conditional-knight-attack | **Positive fixture:** comparative-6:positive

### Enthusiastic

- **Watch out for a pawn push attacking the knight!**
  - `v5.1.delivery.tactical-connection.enthusiastic.ordinary.comparative-6` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The proposed reply advances an opposing central pawn and introduces a geometric attack on the just-developed knight. No better-move or best-reply claim.
  - Negative fixture: comparative-6:negative

### Analytical

- **The opposing central pawn can advance and attack the knight.**
  - `v5.1.delivery.tactical-connection.analytical.ordinary.comparative-6` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The proposed reply advances an opposing central pawn and introduces a geometric attack on the just-developed knight. No better-move or best-reply claim.
  - Negative fixture: comparative-6:negative

### Uninterested

- **A pawn push can attack the knight.**
  - `v5.1.delivery.tactical-connection.uninterested.ordinary.comparative-6` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The proposed reply advances an opposing central pawn and introduces a geometric attack on the just-developed knight. No better-move or best-reply claim.
  - Negative fixture: comparative-6:negative

### Uninterested But Interested

- **The central pawn could push up and attack the knight.**
  - `v5.1.delivery.tactical-connection.uninterested-but-interested.ordinary.comparative-6` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The proposed reply advances an opposing central pawn and introduces a geometric attack on the just-developed knight. No better-move or best-reply claim.
  - Negative fixture: comparative-6:negative

## delivery.tactical-connection · primary · ordinary
**Scope:** conditional | **Claims:** legal-quiet-fork, geometric-targets | **Positive fixture:** comparative-27:positive

### Enthusiastic

- **Watch the queen! It can fork the knight and rook!**
  - `v5.1.delivery.tactical-connection.enthusiastic.ordinary.comparative-27` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: From the board after the recorded knight move, a legal queen reply attacks the knight and rook. This is a branch example, not the actual reply or a material promise.
  - Negative fixture: comparative-27:negative

### Analytical

- **A legal queen move can attack the knight and rook at once.**
  - `v5.1.delivery.tactical-connection.analytical.ordinary.comparative-27` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: From the board after the recorded knight move, a legal queen reply attacks the knight and rook. This is a branch example, not the actual reply or a material promise.
  - Negative fixture: comparative-27:negative

### Uninterested

- **Queen fork available.**
  - `v5.1.delivery.tactical-connection.uninterested.ordinary.comparative-27` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: From the board after the recorded knight move, a legal queen reply attacks the knight and rook. This is a branch example, not the actual reply or a material promise.
  - Negative fixture: comparative-27:negative

### Uninterested But Interested

- **There's a queen move that gives the knight and rook a problem.**
  - `v5.1.delivery.tactical-connection.uninterested-but-interested.ordinary.comparative-27` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: From the board after the recorded knight move, a legal queen reply attacks the knight and rook. This is a branch example, not the actual reply or a material promise.
  - Negative fixture: comparative-27:negative

## endgame.king-support · primary · ordinary
**Scope:** geometric | **Claims:** king-new-friendly-pawn-guard, endgame-context | **Positive fixture:** c2-king-covers-pawn:positive

### Enthusiastic

- **The king joins in! It now guards {target_np}.**
  - `v5.1.endgame.king-support.enthusiastic.ordinary.king-covers-pawn.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact recorded king step in a verified endgame context adds geometric protection to the same friendly pawn; no promise of advance or promotion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-king-covers-pawn:negative
- **Look at the king helping out {target_np}!**
  - `v5.1.endgame.king-support.enthusiastic.ordinary.king-covers-pawn.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact recorded king step in a verified endgame context adds geometric protection to the same friendly pawn; no promise of advance or promotion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-king-covers-pawn:negative

### Analytical

- **The king now protects {target_np} in the endgame.**
  - `v5.1.endgame.king-support.analytical.ordinary.king-covers-pawn.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact recorded king step in a verified endgame context adds geometric protection to the same friendly pawn; no promise of advance or promotion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-king-covers-pawn:negative
- **Moving the king gives {target_np} an extra source of support.**
  - `v5.1.endgame.king-support.analytical.ordinary.king-covers-pawn.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact recorded king step in a verified endgame context adds geometric protection to the same friendly pawn; no promise of advance or promotion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-king-covers-pawn:negative

### Uninterested

- **King guards {target_np}.**
  - `v5.1.endgame.king-support.uninterested.ordinary.king-covers-pawn.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact recorded king step in a verified endgame context adds geometric protection to the same friendly pawn; no promise of advance or promotion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-king-covers-pawn:negative
- **King support for {target_np}.**
  - `v5.1.endgame.king-support.uninterested.ordinary.king-covers-pawn.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact recorded king step in a verified endgame context adds geometric protection to the same friendly pawn; no promise of advance or promotion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-king-covers-pawn:negative

### Uninterested But Interested

- **The king has something to do now: guard {target_np}.**
  - `v5.1.endgame.king-support.uninterested-but-interested.ordinary.king-covers-pawn.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact recorded king step in a verified endgame context adds geometric protection to the same friendly pawn; no promise of advance or promotion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-king-covers-pawn:negative
- **{target_np} has the king looking after it.**
  - `v5.1.endgame.king-support.uninterested-but-interested.ordinary.king-covers-pawn.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Exact recorded king step in a verified endgame context adds geometric protection to the same friendly pawn; no promise of advance or promotion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-king-covers-pawn:negative

## endgame.opposition · primary · ordinary
**Scope:** geometric | **Claims:** opposition | **Positive fixture:** legacy-endgame.opposition:positive

### Enthusiastic

- **Opposition! Just one square between the kings!**
  - `v5.1.endgame.opposition.enthusiastic.ordinary.endgame.opposition` | adapter-needed | exchange | canonical lineage: v5.endgame.opposition.enthusiastic.001
  - Guard: Use this wording only for direct opposition: kings face each other on a file or rank with exactly one square between them. No claim of zugzwang or victory without more evidence.
  - Negative fixture: legacy-endgame.opposition:negative

### Analytical

- **The kings face each other with one square between them. Neither can enter it.**
  - `v5.1.endgame.opposition.analytical.ordinary.endgame.opposition` | adapter-needed | exchange | canonical lineage: v5.endgame.opposition.analytical.001
  - Guard: Use this wording only for direct opposition: kings face each other on a file or rank with exactly one square between them. No claim of zugzwang or victory without more evidence.
  - Negative fixture: legacy-endgame.opposition:negative

### Uninterested

- **Opposition.**
  - `v5.1.endgame.opposition.uninterested.ordinary.endgame.opposition` | adapter-needed | exchange | canonical lineage: v5.endgame.opposition.uninterested.001
  - Guard: Use this wording only for direct opposition: kings face each other on a file or rank with exactly one square between them. No claim of zugzwang or victory without more evidence.
  - Negative fixture: legacy-endgame.opposition:negative

### Uninterested But Interested

- **Neither king gets that middle square.**
  - `v5.1.endgame.opposition.uninterested-but-interested.ordinary.endgame.opposition` | adapter-needed | exchange | canonical lineage: v5.endgame.opposition.uninterested-but-interested.001
  - Guard: Use this wording only for direct opposition: kings face each other on a file or rank with exactly one square between them. No claim of zugzwang or victory without more evidence.
  - Negative fixture: legacy-endgame.opposition:negative

## endgame.rook-behind-passer · primary · ordinary
**Scope:** geometric | **Claims:** rook-behind-passer | **Positive fixture:** legacy-endgame.rook-behind-passer:positive

### Enthusiastic

- **Rook behind the passer!**
  - `v5.1.endgame.rook-behind-passer.enthusiastic.ordinary.endgame.rook-behind-passer` | adapter-needed | exchange | canonical lineage: v5.endgame.rook-behind-passer.enthusiastic.001
  - Guard: Rook is behind the passer relative to the pawn’s advance and shares a clear line to it. Candidate covers own and enemy passer without equating attacker and defender.
  - Negative fixture: legacy-endgame.rook-behind-passer:negative

### Analytical

- **The rook has a clear line to the passed pawn from behind.**
  - `v5.1.endgame.rook-behind-passer.analytical.ordinary.endgame.rook-behind-passer` | adapter-needed | exchange | canonical lineage: v5.endgame.rook-behind-passer.analytical.001
  - Guard: Rook is behind the passer relative to the pawn’s advance and shares a clear line to it. Candidate covers own and enemy passer without equating attacker and defender.
  - Negative fixture: legacy-endgame.rook-behind-passer:negative

### Uninterested

- **Rook behind the passer.**
  - `v5.1.endgame.rook-behind-passer.uninterested.ordinary.endgame.rook-behind-passer` | adapter-needed | exchange | canonical lineage: v5.endgame.rook-behind-passer.uninterested.001
  - Guard: Rook is behind the passer relative to the pawn’s advance and shares a clear line to it. Candidate covers own and enemy passer without equating attacker and defender.
  - Negative fixture: legacy-endgame.rook-behind-passer:negative

### Uninterested But Interested

- **That rook has a good view of the passer from behind.**
  - `v5.1.endgame.rook-behind-passer.uninterested-but-interested.ordinary.endgame.rook-behind-passer` | adapter-needed | exchange | canonical lineage: v5.endgame.rook-behind-passer.uninterested-but-interested.001
  - Guard: Rook is behind the passer relative to the pawn’s advance and shares a clear line to it. Candidate covers own and enemy passer without equating attacker and defender.
  - Negative fixture: legacy-endgame.rook-behind-passer:negative

## grade.best · reaction · ordinary
**Scope:** verified | **Claims:** reaction | **Positive fixture:** legacy-grade.best:positive

### Enthusiastic

- **That's the top choice!**
  - `v5.1.grade.best.enthusiastic.ordinary.grade.best` | adapter-needed | exchange | canonical lineage: v5.grade.best.enthusiastic.001
  - Guard: Requires the final non-provisional Best label. Do not describe the engine result as mathematical proof or suggest other moves were bad.
  - Negative fixture: legacy-grade.best:negative
- **Best move!**
  - `v5.1.grade.best.enthusiastic.ordinary.grade.best.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Best label. Do not describe the engine result as mathematical proof or suggest other moves were bad.
  - Negative fixture: legacy-grade.best:negative

### Analytical

- **This matches the engine's top choice.**
  - `v5.1.grade.best.analytical.ordinary.grade.best` | adapter-needed | exchange | canonical lineage: v5.grade.best.analytical.001
  - Guard: Requires the final non-provisional Best label. Do not describe the engine result as mathematical proof or suggest other moves were bad.
  - Negative fixture: legacy-grade.best:negative
- **The analysis prefers this move.**
  - `v5.1.grade.best.analytical.ordinary.grade.best.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Best label. Do not describe the engine result as mathematical proof or suggest other moves were bad.
  - Negative fixture: legacy-grade.best:negative

### Uninterested

- **Best.**
  - `v5.1.grade.best.uninterested.ordinary.grade.best` | adapter-needed | exchange | canonical lineage: v5.grade.best.uninterested.001
  - Guard: Requires the final non-provisional Best label. Do not describe the engine result as mathematical proof or suggest other moves were bad.
  - Negative fixture: legacy-grade.best:negative
- **Top choice.**
  - `v5.1.grade.best.uninterested.ordinary.grade.best.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Best label. Do not describe the engine result as mathematical proof or suggest other moves were bad.
  - Negative fixture: legacy-grade.best:negative

### Uninterested But Interested

- **Can't argue with the top choice.**
  - `v5.1.grade.best.uninterested-but-interested.ordinary.grade.best` | adapter-needed | exchange | canonical lineage: v5.grade.best.uninterested-but-interested.001
  - Guard: Requires the final non-provisional Best label. Do not describe the engine result as mathematical proof or suggest other moves were bad.
  - Negative fixture: legacy-grade.best:negative
- **Well, the engine agrees.**
  - `v5.1.grade.best.uninterested-but-interested.ordinary.grade.best.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Best label. Do not describe the engine result as mathematical proof or suggest other moves were bad.
  - Negative fixture: legacy-grade.best:negative

## grade.blunder · reaction · ordinary
**Scope:** verified | **Claims:** reaction | **Positive fixture:** legacy-grade.blunder:positive

### Enthusiastic

- **Ouch! That's a big drop!**
  - `v5.1.grade.blunder.enthusiastic.ordinary.grade.blunder` | adapter-needed | exchange | canonical lineage: v5.grade.blunder.enthusiastic.001
  - Guard: Requires a final non-provisional Blunder label. Do not assume a won game was thrown away or that the move lost a specific piece.
  - Negative fixture: legacy-grade.blunder:negative

### Analytical

- **A blunder. Go back and check the alternatives.**
  - `v5.1.grade.blunder.analytical.ordinary.grade.blunder` | adapter-needed | exchange | canonical lineage: v5.grade.blunder.analytical.003
  - Guard: Requires a final non-provisional Blunder label. Do not assume a won game was thrown away or that the move lost a specific piece.
  - Negative fixture: legacy-grade.blunder:negative

### Uninterested

- **Blunder.**
  - `v5.1.grade.blunder.uninterested.ordinary.grade.blunder` | adapter-needed | exchange | canonical lineage: v5.grade.blunder.uninterested.001
  - Guard: Requires a final non-provisional Blunder label. Do not assume a won game was thrown away or that the move lost a specific piece.
  - Negative fixture: legacy-grade.blunder:negative

### Uninterested But Interested

- **Well, that went wrong.**
  - `v5.1.grade.blunder.uninterested-but-interested.ordinary.grade.blunder` | adapter-needed | exchange | canonical lineage: v5.grade.blunder.uninterested-but-interested.002
  - Guard: Requires a final non-provisional Blunder label. Do not assume a won game was thrown away or that the move lost a specific piece.
  - Negative fixture: legacy-grade.blunder:negative

## grade.book · reaction · ordinary
**Scope:** verified | **Claims:** final-book-label, verified-opening-prefix | **Positive fixture:** c2-book-confirmed:positive

### Enthusiastic

- **Still in the opening book!**
  - `v5.1.grade.book.enthusiastic.ordinary.book-confirmed.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Book classification and exact active-prefix match to versioned opening data; only reaction after separate supported lesson; not proof of best play. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-book-confirmed:negative
- **That's a known opening move.**
  - `v5.1.grade.book.enthusiastic.ordinary.book-confirmed.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Book classification and exact active-prefix match to versioned opening data; only reaction after separate supported lesson; not proof of best play. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-book-confirmed:negative

### Analytical

- **This follows a known opening line.**
  - `v5.1.grade.book.analytical.ordinary.book-confirmed.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Book classification and exact active-prefix match to versioned opening data; only reaction after separate supported lesson; not proof of best play. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-book-confirmed:negative
- **The move matches the opening book.**
  - `v5.1.grade.book.analytical.ordinary.book-confirmed.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Book classification and exact active-prefix match to versioned opening data; only reaction after separate supported lesson; not proof of best play. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-book-confirmed:negative

### Uninterested

- **Book.**
  - `v5.1.grade.book.uninterested.ordinary.book-confirmed.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Book classification and exact active-prefix match to versioned opening data; only reaction after separate supported lesson; not proof of best play. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-book-confirmed:negative
- **Known line.**
  - `v5.1.grade.book.uninterested.ordinary.book-confirmed.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Book classification and exact active-prefix match to versioned opening data; only reaction after separate supported lesson; not proof of best play. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-book-confirmed:negative

### Uninterested But Interested

- **The book has this one.**
  - `v5.1.grade.book.uninterested-but-interested.ordinary.book-confirmed.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Book classification and exact active-prefix match to versioned opening data; only reaction after separate supported lesson; not proof of best play. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-book-confirmed:negative
- **Nothing new in the opening yet.**
  - `v5.1.grade.book.uninterested-but-interested.ordinary.book-confirmed.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Book classification and exact active-prefix match to versioned opening data; only reaction after separate supported lesson; not proof of best play. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-book-confirmed:negative

## grade.brilliant · reaction · ordinary
**Scope:** verified | **Claims:** reaction | **Positive fixture:** legacy-grade.brilliant:positive

### Enthusiastic

- **WOW! Brilliant!**
  - `v5.1.grade.brilliant.enthusiastic.ordinary.grade.brilliant` | adapter-needed | exchange | canonical lineage: v5.grade.brilliant.enthusiastic.001
  - Guard: Requires the final non-provisional Brilliant label. Offer only a short reaction after the evidence, with no claims about the tactic, sacrifice or uniqueness.
  - Negative fixture: legacy-grade.brilliant:negative
- **What a move!**
  - `v5.1.grade.brilliant.enthusiastic.ordinary.grade.brilliant.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Brilliant label. Offer only a short reaction after the evidence, with no claims about the tactic, sacrifice or uniqueness.
  - Negative fixture: legacy-grade.brilliant:negative

### Analytical

- **Brilliant move.**
  - `v5.1.grade.brilliant.analytical.ordinary.grade.brilliant` | adapter-needed | exchange | canonical lineage: v5.grade.brilliant.analytical.001
  - Guard: Requires the final non-provisional Brilliant label. Offer only a short reaction after the evidence, with no claims about the tactic, sacrifice or uniqueness.
  - Negative fixture: legacy-grade.brilliant:negative
- **A brilliant find here.**
  - `v5.1.grade.brilliant.analytical.ordinary.grade.brilliant.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Brilliant label. Offer only a short reaction after the evidence, with no claims about the tactic, sacrifice or uniqueness.
  - Negative fixture: legacy-grade.brilliant:negative

### Uninterested

- **Brilliant.**
  - `v5.1.grade.brilliant.uninterested.ordinary.grade.brilliant` | adapter-needed | exchange | canonical lineage: v5.grade.brilliant.uninterested.001
  - Guard: Requires the final non-provisional Brilliant label. Offer only a short reaction after the evidence, with no claims about the tactic, sacrifice or uniqueness.
  - Negative fixture: legacy-grade.brilliant:negative
- **That's brilliant.**
  - `v5.1.grade.brilliant.uninterested.ordinary.grade.brilliant.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Brilliant label. Offer only a short reaction after the evidence, with no claims about the tactic, sacrifice or uniqueness.
  - Negative fixture: legacy-grade.brilliant:negative

### Uninterested But Interested

- **Okay, brilliant. I'll give it that.**
  - `v5.1.grade.brilliant.uninterested-but-interested.ordinary.grade.brilliant` | adapter-needed | exchange | canonical lineage: v5.grade.brilliant.uninterested-but-interested.001
  - Guard: Requires the final non-provisional Brilliant label. Offer only a short reaction after the evidence, with no claims about the tactic, sacrifice or uniqueness.
  - Negative fixture: legacy-grade.brilliant:negative
- **That one deserves the brilliant label.**
  - `v5.1.grade.brilliant.uninterested-but-interested.ordinary.grade.brilliant.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Brilliant label. Offer only a short reaction after the evidence, with no claims about the tactic, sacrifice or uniqueness.
  - Negative fixture: legacy-grade.brilliant:negative

## grade.catastrophe · reaction · ordinary
**Scope:** verified | **Claims:** reaction | **Positive fixture:** catastrophe:positive

### Enthusiastic

- **Oh no! That's a huge drop.**
  - `v5.1.grade.catastrophe.enthusiastic.ordinary.catastrophe` | blocked | exchange | canonical lineage: new editorial variant
  - Guard: Future only. Require a final independently approved versioned Catastrophe label and separate proof if the card mentions a mating consequence. No new classification implied.
  - Negative fixture: catastrophe:negative

### Analytical

- **A big drop. Check the position before the move.**
  - `v5.1.grade.catastrophe.analytical.ordinary.catastrophe` | blocked | exchange | canonical lineage: new editorial variant
  - Guard: Future only. Require a final independently approved versioned Catastrophe label and separate proof if the card mentions a mating consequence. No new classification implied.
  - Negative fixture: catastrophe:negative

### Uninterested

- **Catastrophe.**
  - `v5.1.grade.catastrophe.uninterested.ordinary.catastrophe` | blocked | exchange | canonical lineage: new editorial variant
  - Guard: Future only. Require a final independently approved versioned Catastrophe label and separate proof if the card mentions a mating consequence. No new classification implied.
  - Negative fixture: catastrophe:negative

### Uninterested But Interested

- **That went very wrong.**
  - `v5.1.grade.catastrophe.uninterested-but-interested.ordinary.catastrophe` | blocked | exchange | canonical lineage: new editorial variant
  - Guard: Future only. Require a final independently approved versioned Catastrophe label and separate proof if the card mentions a mating consequence. No new classification implied.
  - Negative fixture: catastrophe:negative

## grade.excellent · reaction · ordinary
**Scope:** verified | **Claims:** reaction | **Positive fixture:** legacy-grade.excellent:positive

### Enthusiastic

- **Excellent!**
  - `v5.1.grade.excellent.enthusiastic.ordinary.grade.excellent` | adapter-needed | exchange | canonical lineage: v5.grade.excellent.enthusiastic.001
  - Guard: Requires the final non-provisional Excellent label. No quantified comparison or tactical cause.
  - Negative fixture: legacy-grade.excellent:negative
- **Very nice move!**
  - `v5.1.grade.excellent.enthusiastic.ordinary.grade.excellent.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Excellent label. No quantified comparison or tactical cause.
  - Negative fixture: legacy-grade.excellent:negative

### Analytical

- **Excellent move.**
  - `v5.1.grade.excellent.analytical.ordinary.grade.excellent` | adapter-needed | exchange | canonical lineage: v5.grade.excellent.analytical.005
  - Guard: Requires the final non-provisional Excellent label. No quantified comparison or tactical cause.
  - Negative fixture: legacy-grade.excellent:negative
- **An excellent choice here.**
  - `v5.1.grade.excellent.analytical.ordinary.grade.excellent.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Excellent label. No quantified comparison or tactical cause.
  - Negative fixture: legacy-grade.excellent:negative

### Uninterested

- **Excellent.**
  - `v5.1.grade.excellent.uninterested.ordinary.grade.excellent` | adapter-needed | exchange | canonical lineage: v5.grade.excellent.uninterested.001
  - Guard: Requires the final non-provisional Excellent label. No quantified comparison or tactical cause.
  - Negative fixture: legacy-grade.excellent:negative
- **Fine move.**
  - `v5.1.grade.excellent.uninterested.ordinary.grade.excellent.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Excellent label. No quantified comparison or tactical cause.
  - Negative fixture: legacy-grade.excellent:negative

### Uninterested But Interested

- **Not bad at all.**
  - `v5.1.grade.excellent.uninterested-but-interested.ordinary.grade.excellent` | adapter-needed | exchange | canonical lineage: v5.grade.excellent.uninterested-but-interested.001
  - Guard: Requires the final non-provisional Excellent label. No quantified comparison or tactical cause.
  - Negative fixture: legacy-grade.excellent:negative
- **I'll give that one an excellent.**
  - `v5.1.grade.excellent.uninterested-but-interested.ordinary.grade.excellent.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Excellent label. No quantified comparison or tactical cause.
  - Negative fixture: legacy-grade.excellent:negative

## grade.forced · reaction · ordinary
**Scope:** legal | **Claims:** final-forced-label, one-legal-move | **Positive fixture:** c2-forced-only-legal:positive

### Enthusiastic

- **Only one legal move!**
  - `v5.1.grade.forced.enthusiastic.ordinary.forced-only-legal.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Forced classification and exactly one legal move before actual move, verified via complete legal enumeration; not all forced labels necessarily mean this. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-forced-only-legal:negative
- **No other move was legal here.**
  - `v5.1.grade.forced.enthusiastic.ordinary.forced-only-legal.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Forced classification and exactly one legal move before actual move, verified via complete legal enumeration; not all forced labels necessarily mean this. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-forced-only-legal:negative

### Analytical

- **There was only one legal move.**
  - `v5.1.grade.forced.analytical.ordinary.forced-only-legal.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Forced classification and exactly one legal move before actual move, verified via complete legal enumeration; not all forced labels necessarily mean this. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-forced-only-legal:negative
- **This was the only legal reply.**
  - `v5.1.grade.forced.analytical.ordinary.forced-only-legal.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Forced classification and exactly one legal move before actual move, verified via complete legal enumeration; not all forced labels necessarily mean this. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-forced-only-legal:negative

### Uninterested

- **Forced.**
  - `v5.1.grade.forced.uninterested.ordinary.forced-only-legal.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Forced classification and exactly one legal move before actual move, verified via complete legal enumeration; not all forced labels necessarily mean this. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-forced-only-legal:negative
- **Only move.**
  - `v5.1.grade.forced.uninterested.ordinary.forced-only-legal.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Forced classification and exactly one legal move before actual move, verified via complete legal enumeration; not all forced labels necessarily mean this. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-forced-only-legal:negative

### Uninterested But Interested

- **Not much choice there.**
  - `v5.1.grade.forced.uninterested-but-interested.ordinary.forced-only-legal.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Forced classification and exactly one legal move before actual move, verified via complete legal enumeration; not all forced labels necessarily mean this. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-forced-only-legal:negative
- **Well, nothing else was legal.**
  - `v5.1.grade.forced.uninterested-but-interested.ordinary.forced-only-legal.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final Forced classification and exactly one legal move before actual move, verified via complete legal enumeration; not all forced labels necessarily mean this. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-forced-only-legal:negative

## grade.good · reaction · ordinary
**Scope:** verified | **Claims:** reaction | **Positive fixture:** legacy-grade.good:positive

### Enthusiastic

- **Good move!**
  - `v5.1.grade.good.enthusiastic.ordinary.grade.good` | adapter-needed | exchange | canonical lineage: v5.grade.good.enthusiastic.001
  - Guard: Requires the final non-provisional Good label. No asserted plan, weakness or lost opportunity.
  - Negative fixture: legacy-grade.good:negative
- **Solid!**
  - `v5.1.grade.good.enthusiastic.ordinary.grade.good.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Good label. No asserted plan, weakness or lost opportunity.
  - Negative fixture: legacy-grade.good:negative

### Analytical

- **A good choice here.**
  - `v5.1.grade.good.analytical.ordinary.grade.good` | adapter-needed | exchange | canonical lineage: v5.grade.good.analytical.007
  - Guard: Requires the final non-provisional Good label. No asserted plan, weakness or lost opportunity.
  - Negative fixture: legacy-grade.good:negative
- **This is a good move.**
  - `v5.1.grade.good.analytical.ordinary.grade.good.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Good label. No asserted plan, weakness or lost opportunity.
  - Negative fixture: legacy-grade.good:negative

### Uninterested

- **Good.**
  - `v5.1.grade.good.uninterested.ordinary.grade.good` | adapter-needed | exchange | canonical lineage: v5.grade.good.uninterested.001
  - Guard: Requires the final non-provisional Good label. No asserted plan, weakness or lost opportunity.
  - Negative fixture: legacy-grade.good:negative
- **Fine.**
  - `v5.1.grade.good.uninterested.ordinary.grade.good.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Good label. No asserted plan, weakness or lost opportunity.
  - Negative fixture: legacy-grade.good:negative

### Uninterested But Interested

- **A good move. No fanfare needed.**
  - `v5.1.grade.good.uninterested-but-interested.ordinary.grade.good` | adapter-needed | exchange | canonical lineage: v5.grade.good.uninterested-but-interested.001
  - Guard: Requires the final non-provisional Good label. No asserted plan, weakness or lost opportunity.
  - Negative fixture: legacy-grade.good:negative
- **That's decent.**
  - `v5.1.grade.good.uninterested-but-interested.ordinary.grade.good.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Good label. No asserted plan, weakness or lost opportunity.
  - Negative fixture: legacy-grade.good:negative

## grade.great · reaction · ordinary
**Scope:** verified | **Claims:** reaction | **Positive fixture:** legacy-grade.great:positive

### Enthusiastic

- **Great find!**
  - `v5.1.grade.great.enthusiastic.ordinary.grade.great` | adapter-needed | exchange | canonical lineage: v5.grade.great.enthusiastic.007
  - Guard: Requires the final non-provisional Great label under the active classifier. No implication of uniqueness, defensive necessity or proof of a tactic.
  - Negative fixture: legacy-grade.great:negative
- **That's a great move!**
  - `v5.1.grade.great.enthusiastic.ordinary.grade.great.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Great label under the active classifier. No implication of uniqueness, defensive necessity or proof of a tactic.
  - Negative fixture: legacy-grade.great:negative

### Analytical

- **Great move.**
  - `v5.1.grade.great.analytical.ordinary.grade.great` | adapter-needed | exchange | canonical lineage: v5.grade.great.analytical.002
  - Guard: Requires the final non-provisional Great label under the active classifier. No implication of uniqueness, defensive necessity or proof of a tactic.
  - Negative fixture: legacy-grade.great:negative
- **A strong find here.**
  - `v5.1.grade.great.analytical.ordinary.grade.great.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Great label under the active classifier. No implication of uniqueness, defensive necessity or proof of a tactic.
  - Negative fixture: legacy-grade.great:negative

### Uninterested

- **Great.**
  - `v5.1.grade.great.uninterested.ordinary.grade.great` | adapter-needed | exchange | canonical lineage: v5.grade.great.uninterested.004
  - Guard: Requires the final non-provisional Great label under the active classifier. No implication of uniqueness, defensive necessity or proof of a tactic.
  - Negative fixture: legacy-grade.great:negative
- **Good one.**
  - `v5.1.grade.great.uninterested.ordinary.grade.great.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Great label under the active classifier. No implication of uniqueness, defensive necessity or proof of a tactic.
  - Negative fixture: legacy-grade.great:negative

### Uninterested But Interested

- **Okay, that was great.**
  - `v5.1.grade.great.uninterested-but-interested.ordinary.grade.great` | adapter-needed | exchange | canonical lineage: v5.grade.great.uninterested-but-interested.004
  - Guard: Requires the final non-provisional Great label under the active classifier. No implication of uniqueness, defensive necessity or proof of a tactic.
  - Negative fixture: legacy-grade.great:negative
- **I'll give that one credit.**
  - `v5.1.grade.great.uninterested-but-interested.ordinary.grade.great.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires the final non-provisional Great label under the active classifier. No implication of uniqueness, defensive necessity or proof of a tactic.
  - Negative fixture: legacy-grade.great:negative

## grade.inaccuracy · reaction · ordinary
**Scope:** engine-supported | **Claims:** final-inaccuracy-label, comparable-better-alternative | **Positive fixture:** c2-inaccuracy-comparison:positive

### Enthusiastic

- **There was a more accurate move here!**
  - `v5.1.grade.inaccuracy.enthusiastic.ordinary.inaccuracy-comparison.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final non-provisional Inaccuracy label plus distinct compatible same-root stronger alternative; reaction only after separately supported substantive lesson. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-inaccuracy-comparison:negative
- **The analysis prefers another move here!**
  - `v5.1.grade.inaccuracy.enthusiastic.ordinary.inaccuracy-comparison.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final non-provisional Inaccuracy label plus distinct compatible same-root stronger alternative; reaction only after separately supported substantive lesson. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-inaccuracy-comparison:negative

### Analytical

- **The analysis found a better move.**
  - `v5.1.grade.inaccuracy.analytical.ordinary.inaccuracy-comparison.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final non-provisional Inaccuracy label plus distinct compatible same-root stronger alternative; reaction only after separately supported substantive lesson. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-inaccuracy-comparison:negative
- **A more accurate option was available.**
  - `v5.1.grade.inaccuracy.analytical.ordinary.inaccuracy-comparison.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final non-provisional Inaccuracy label plus distinct compatible same-root stronger alternative; reaction only after separately supported substantive lesson. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-inaccuracy-comparison:negative

### Uninterested

- **Inaccuracy.**
  - `v5.1.grade.inaccuracy.uninterested.ordinary.inaccuracy-comparison.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final non-provisional Inaccuracy label plus distinct compatible same-root stronger alternative; reaction only after separately supported substantive lesson. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-inaccuracy-comparison:negative
- **Better option available.**
  - `v5.1.grade.inaccuracy.uninterested.ordinary.inaccuracy-comparison.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final non-provisional Inaccuracy label plus distinct compatible same-root stronger alternative; reaction only after separately supported substantive lesson. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-inaccuracy-comparison:negative

### Uninterested But Interested

- **Could've been better. The analysis has another option.**
  - `v5.1.grade.inaccuracy.uninterested-but-interested.ordinary.inaccuracy-comparison.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final non-provisional Inaccuracy label plus distinct compatible same-root stronger alternative; reaction only after separately supported substantive lesson. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-inaccuracy-comparison:negative
- **Not quite the most accurate choice.**
  - `v5.1.grade.inaccuracy.uninterested-but-interested.ordinary.inaccuracy-comparison.c3-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Final non-provisional Inaccuracy label plus distinct compatible same-root stronger alternative; reaction only after separately supported substantive lesson. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-inaccuracy-comparison:negative

## grade.miss · reaction · ordinary
**Scope:** verified | **Claims:** reaction | **Positive fixture:** legacy-grade.miss:positive

### Enthusiastic

- **Ah! There was a chance here!**
  - `v5.1.grade.miss.enthusiastic.ordinary.grade.miss` | adapter-needed | exchange | canonical lineage: v5.grade.miss.enthusiastic.002
  - Guard: Requires the final non-provisional Miss label and exact distinct better opportunity for coaching composition. Does not imply what the opportunity won.
  - Negative fixture: legacy-grade.miss:negative

### Analytical

- **A stronger opportunity was missed here.**
  - `v5.1.grade.miss.analytical.ordinary.grade.miss` | adapter-needed | exchange | canonical lineage: v5.grade.miss.analytical.002
  - Guard: Requires the final non-provisional Miss label and exact distinct better opportunity for coaching composition. Does not imply what the opportunity won.
  - Negative fixture: legacy-grade.miss:negative

### Uninterested

- **Missed opportunity.**
  - `v5.1.grade.miss.uninterested.ordinary.grade.miss` | adapter-needed | exchange | canonical lineage: v5.grade.miss.uninterested.001
  - Guard: Requires the final non-provisional Miss label and exact distinct better opportunity for coaching composition. Does not imply what the opportunity won.
  - Negative fixture: legacy-grade.miss:negative

### Uninterested But Interested

- **There was something better there, unfortunately.**
  - `v5.1.grade.miss.uninterested-but-interested.ordinary.grade.miss` | adapter-needed | exchange | canonical lineage: v5.grade.miss.uninterested-but-interested.001
  - Guard: Requires the final non-provisional Miss label and exact distinct better opportunity for coaching composition. Does not imply what the opportunity won.
  - Negative fixture: legacy-grade.miss:negative

## grade.mistake · reaction · ordinary
**Scope:** verified | **Claims:** reaction | **Positive fixture:** legacy-grade.mistake:positive

### Enthusiastic

- **Oops! Take another look.**
  - `v5.1.grade.mistake.enthusiastic.ordinary.grade.mistake` | adapter-needed | exchange | canonical lineage: v5.grade.mistake.enthusiastic.001
  - Guard: Requires a final non-provisional Mistake label. Place after a separately supported lesson. Do not assert a particular cause.
  - Negative fixture: legacy-grade.mistake:negative

### Analytical

- **That's a mistake. Revisit the position.**
  - `v5.1.grade.mistake.analytical.ordinary.grade.mistake` | adapter-needed | exchange | canonical lineage: v5.grade.mistake.analytical.004
  - Guard: Requires a final non-provisional Mistake label. Place after a separately supported lesson. Do not assert a particular cause.
  - Negative fixture: legacy-grade.mistake:negative

### Uninterested

- **Mistake.**
  - `v5.1.grade.mistake.uninterested.ordinary.grade.mistake` | adapter-needed | exchange | canonical lineage: v5.grade.mistake.uninterested.001
  - Guard: Requires a final non-provisional Mistake label. Place after a separately supported lesson. Do not assert a particular cause.
  - Negative fixture: legacy-grade.mistake:negative

### Uninterested But Interested

- **That could've gone better.**
  - `v5.1.grade.mistake.uninterested-but-interested.ordinary.grade.mistake` | adapter-needed | exchange | canonical lineage: v5.grade.mistake.uninterested-but-interested.001
  - Guard: Requires a final non-provisional Mistake label. Place after a separately supported lesson. Do not assert a particular cause.
  - Negative fixture: legacy-grade.mistake:negative

## lifecycle.continued · consequence · explain-prose
**Scope:** verified | **Claims:** recorded-exchange, material-interval | **Positive fixture:** comparative-40:positive

### Enthusiastic

- **Count all four captures! White gains four material points over that stretch.**
  - `v5.1.lifecycle.continued.enthusiastic.explain-prose.comparative-40` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires exact rooted recorded-only interval from the board before the queen capture to after the rook captures the knight. Include every capture in that window and conventional material accounting. Do not describe move 37 this way.
  - Negative fixture: comparative-40:negative
- **White gets a queen and bishop for a rook and knight. That's four points gained in this sequence!**
  - `v5.1.lifecycle.continued.enthusiastic.explain-prose.comparative-40.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires exact rooted recorded-only interval from the board before the queen capture to after the rook captures the knight. Include every capture in that window and conventional material accounting. Do not describe move 37 this way. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-40:negative

### Analytical

- **Across the four captures, White takes a queen and bishop and loses a rook and knight. That's a four-point gain.**
  - `v5.1.lifecycle.continued.analytical.explain-prose.comparative-40` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires exact rooted recorded-only interval from the board before the queen capture to after the rook captures the knight. Include every capture in that window and conventional material accounting. Do not describe move 37 this way.
  - Negative fixture: comparative-40:negative
- **White gains four material points in those four captures, not just from taking the queen.**
  - `v5.1.lifecycle.continued.analytical.explain-prose.comparative-40.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires exact rooted recorded-only interval from the board before the queen capture to after the rook captures the knight. Include every capture in that window and conventional material accounting. Do not describe move 37 this way. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-40:negative

### Uninterested

- **Four-point gain for White across those captures.**
  - `v5.1.lifecycle.continued.uninterested.explain-prose.comparative-40` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires exact rooted recorded-only interval from the board before the queen capture to after the rook captures the knight. Include every capture in that window and conventional material accounting. Do not describe move 37 this way.
  - Negative fixture: comparative-40:negative
- **Queen and bishop for rook and knight. White gains four points in that sequence.**
  - `v5.1.lifecycle.continued.uninterested.explain-prose.comparative-40.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires exact rooted recorded-only interval from the board before the queen capture to after the rook captures the knight. Include every capture in that window and conventional material accounting. Do not describe move 37 this way. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-40:negative

### Uninterested But Interested

- **Count all four captures. White gains four material points over that stretch.**
  - `v5.1.lifecycle.continued.uninterested-but-interested.explain-prose.comparative-40` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires exact rooted recorded-only interval from the board before the queen capture to after the rook captures the knight. Include every capture in that window and conventional material accounting. Do not describe move 37 this way.
  - Negative fixture: comparative-40:negative
- **The queen wasn’t the whole story. White gained four points across those four captures.**
  - `v5.1.lifecycle.continued.uninterested-but-interested.explain-prose.comparative-40.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Requires exact rooted recorded-only interval from the board before the queen capture to after the rook captures the knight. Include every capture in that window and conventional material accounting. Do not describe move 37 this way. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-40:negative

## lifecycle.continued · consequence · explain-prose
**Scope:** verified | **Claims:** same-episode-material-interval, explicit-bounded-payoff | **Positive fixture:** c2-historical-interval:positive

### Enthusiastic

- **Look at the whole sequence: {prior_event_clause}. {actual_payoff_clause}.**
  - `v5.1.lifecycle.continued.enthusiastic.explain-prose.historical-interval.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Both clauses refer to exact same actual ancestry, stable event linkage and closed measured interval with all captures, promotions and standard piece values; no promise of future material or causal sacrifice without extra evidence. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-historical-interval:negative

### Analytical

- **{prior_event_clause}. {actual_payoff_clause}.**
  - `v5.1.lifecycle.continued.analytical.explain-prose.historical-interval.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Both clauses refer to exact same actual ancestry, stable event linkage and closed measured interval with all captures, promotions and standard piece values; no promise of future material or causal sacrifice without extra evidence. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-historical-interval:negative

### Uninterested

- **{prior_event_clause}; {actual_payoff_clause}.**
  - `v5.1.lifecycle.continued.uninterested.explain-prose.historical-interval.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Both clauses refer to exact same actual ancestry, stable event linkage and closed measured interval with all captures, promotions and standard piece values; no promise of future material or causal sacrifice without extra evidence. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-historical-interval:negative

### Uninterested But Interested

- **The first move wasn't the whole story: {prior_event_clause}. {actual_payoff_clause}.**
  - `v5.1.lifecycle.continued.uninterested-but-interested.explain-prose.historical-interval.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Both clauses refer to exact same actual ancestry, stable event linkage and closed measured interval with all captures, promotions and standard piece values; no promise of future material or causal sacrifice without extra evidence. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-historical-interval:negative

## lifecycle.continued · consequence · ordinary
**Scope:** verified | **Claims:** earlier-attack, interrupted-interval, restored-relation | **Positive fixture:** c2-attack-restored:positive

### Enthusiastic

- **That attack is back! {attacker_np} attacks {target_np} again.**
  - `v5.1.lifecycle.continued.enthusiastic.ordinary.attack-restored.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same stable tracks on actual ancestry, earlier geometric attack ended, at least one intervening position lacked relation, current move restores it; no claim of capture or purpose. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-attack-restored:negative

### Analytical

- **{attacker_np} is attacking {target_np} again after the earlier attack was broken.**
  - `v5.1.lifecycle.continued.analytical.ordinary.attack-restored.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same stable tracks on actual ancestry, earlier geometric attack ended, at least one intervening position lacked relation, current move restores it; no claim of capture or purpose. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-attack-restored:negative

### Uninterested

- **{attacker_np} attacks {target_np} again.**
  - `v5.1.lifecycle.continued.uninterested.ordinary.attack-restored.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same stable tracks on actual ancestry, earlier geometric attack ended, at least one intervening position lacked relation, current move restores it; no claim of capture or purpose. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-attack-restored:negative

### Uninterested But Interested

- **That attack didn't stay gone. {attacker_np} attacks {target_np} again.**
  - `v5.1.lifecycle.continued.uninterested-but-interested.ordinary.attack-restored.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Same stable tracks on actual ancestry, earlier geometric attack ended, at least one intervening position lacked relation, current move restores it; no claim of capture or purpose. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-attack-restored:negative

## lifecycle.continued · consequence · ordinary
**Scope:** verified | **Claims:** prior, recovery | **Positive fixture:** legacy-payoff:positive

### Enthusiastic

- **There it is! {actual_payoff_clause}.**
  - `v5.1.lifecycle.continued.enthusiastic.ordinary.payoff` | evidence-needed | exchange | canonical lineage: v5.lifecycle.continued.enthusiastic.p4-006
  - Guard: Link the exact recorded earlier event to this recovery by shared piece tracks and transaction roles. Decline unrelated later captures and sibling variations.
  - Negative fixture: legacy-payoff:negative

### Analytical

- **The earlier move leads to this recovery: {actual_payoff_clause}.**
  - `v5.1.lifecycle.continued.analytical.ordinary.payoff` | evidence-needed | exchange | canonical lineage: v5.lifecycle.continued.analytical.p4-003
  - Guard: Link the exact recorded earlier event to this recovery by shared piece tracks and transaction roles. Decline unrelated later captures and sibling variations.
  - Negative fixture: legacy-payoff:negative

### Uninterested

- **Recovered: {actual_payoff_clause}.**
  - `v5.1.lifecycle.continued.uninterested.ordinary.payoff` | evidence-needed | exchange | canonical lineage: v5.lifecycle.continued.uninterested.p4-004
  - Guard: Link the exact recorded earlier event to this recovery by shared piece tracks and transaction roles. Decline unrelated later captures and sibling variations.
  - Negative fixture: legacy-payoff:negative

### Uninterested But Interested

- **That earlier move comes back into play: {actual_payoff_clause}.**
  - `v5.1.lifecycle.continued.uninterested-but-interested.ordinary.payoff` | evidence-needed | exchange | canonical lineage: v5.lifecycle.continued.uninterested-but-interested.p4-004
  - Guard: Link the exact recorded earlier event to this recovery by shared piece tracks and transaction roles. Decline unrelated later captures and sibling variations.
  - Negative fixture: legacy-payoff:negative

## lifecycle.executed · consequence · ordinary
**Scope:** verified | **Claims:** earlier-geometric-attack, persistent-relation, actual-linked-capture | **Positive fixture:** c2-persistent-attack-capture:positive

### Enthusiastic

- **There it is! {attacker_np} finally takes {target_np}!**
  - `v5.1.lifecycle.executed.enthusiastic.ordinary.persistent-attack-capture.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Earlier actual same-ancestry attack interval starts before current ply; same attacker and target track IDs; relation survives through every intervening position until legal capture now; no claim of intent or gain. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-persistent-attack-capture:negative
- **Remember that attack? {attacker_np} has now taken {target_np}.**
  - `v5.1.lifecycle.executed.enthusiastic.ordinary.persistent-attack-capture.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Earlier actual same-ancestry attack interval starts before current ply; same attacker and target track IDs; relation survives through every intervening position until legal capture now; no claim of intent or gain. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-persistent-attack-capture:negative

### Analytical

- **{attacker_np} has captured {target_np} after keeping up the earlier attack.**
  - `v5.1.lifecycle.executed.analytical.ordinary.persistent-attack-capture.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Earlier actual same-ancestry attack interval starts before current ply; same attacker and target track IDs; relation survives through every intervening position until legal capture now; no claim of intent or gain. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-persistent-attack-capture:negative
- **The attack on {target_np} stayed in place until {attacker_np} took it.**
  - `v5.1.lifecycle.executed.analytical.ordinary.persistent-attack-capture.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Earlier actual same-ancestry attack interval starts before current ply; same attacker and target track IDs; relation survives through every intervening position until legal capture now; no claim of intent or gain. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-persistent-attack-capture:negative

### Uninterested

- **Earlier attack: {attacker_np} takes {target_np}.**
  - `v5.1.lifecycle.executed.uninterested.ordinary.persistent-attack-capture.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Earlier actual same-ancestry attack interval starts before current ply; same attacker and target track IDs; relation survives through every intervening position until legal capture now; no claim of intent or gain. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-persistent-attack-capture:negative
- **{attacker_np} finally captures {target_np}.**
  - `v5.1.lifecycle.executed.uninterested.ordinary.persistent-attack-capture.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Earlier actual same-ancestry attack interval starts before current ply; same attacker and target track IDs; relation survives through every intervening position until legal capture now; no claim of intent or gain. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-persistent-attack-capture:negative

### Uninterested But Interested

- **That earlier attack stuck around. {attacker_np} has taken {target_np}.**
  - `v5.1.lifecycle.executed.uninterested-but-interested.ordinary.persistent-attack-capture.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Earlier actual same-ancestry attack interval starts before current ply; same attacker and target track IDs; relation survives through every intervening position until legal capture now; no claim of intent or gain. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-persistent-attack-capture:negative
- **Well, {attacker_np} finally got {target_np}.**
  - `v5.1.lifecycle.executed.uninterested-but-interested.ordinary.persistent-attack-capture.c2-02` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Earlier actual same-ancestry attack interval starts before current ply; same attacker and target track IDs; relation survives through every intervening position until legal capture now; no claim of intent or gain. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-persistent-attack-capture:negative

## lifecycle.refuted · consequence · explain-prose
**Scope:** conditional | **Claims:** capture-attacker | **Positive fixture:** legacy-refuted:positive

### Enthusiastic

- **There's an answer in this line: {conditional_reply_clause}!**
  - `v5.1.lifecycle.refuted.enthusiastic.explain-prose.refuted` | adapter-needed | exchange | canonical lineage: v5.lifecycle.refuted.enthusiastic.p4-002
  - Guard: Demonstrate a legal immediate capture of the threatening piece on this branch. Do not say the attack is refuted globally unless search supports it.
  - Negative fixture: legacy-refuted:negative

### Analytical

- **The attacking piece can legally be captured in this variation.**
  - `v5.1.lifecycle.refuted.analytical.explain-prose.refuted` | adapter-needed | exchange | canonical lineage: v5.lifecycle.refuted.analytical.p4-002
  - Guard: Demonstrate a legal immediate capture of the threatening piece on this branch. Do not say the attack is refuted globally unless search supports it.
  - Negative fixture: legacy-refuted:negative

### Uninterested

- **Attacker can be taken here.**
  - `v5.1.lifecycle.refuted.uninterested.explain-prose.refuted` | adapter-needed | exchange | canonical lineage: v5.lifecycle.refuted.uninterested.p4-005
  - Guard: Demonstrate a legal immediate capture of the threatening piece on this branch. Do not say the attack is refuted globally unless search supports it.
  - Negative fixture: legacy-refuted:negative

### Uninterested But Interested

- **There is a reply after all: {conditional_reply_clause}.**
  - `v5.1.lifecycle.refuted.uninterested-but-interested.explain-prose.refuted` | adapter-needed | exchange | canonical lineage: v5.lifecycle.refuted.uninterested-but-interested.p4-002
  - Guard: Demonstrate a legal immediate capture of the threatening piece on this branch. Do not say the attack is refuted globally unless search supports it.
  - Negative fixture: legacy-refuted:negative

## mate.anastasia-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.anastasia-mate:positive

### Enthusiastic

- **Anastasia's mate! The knight covers those two diagonal exits!**
  - `v5.1.mate.anastasia-mate.enthusiastic.ordinary.mate.anastasia-mate` | adapter-needed | exchange | canonical lineage: v5.mate.anastasia-mate.enthusiastic.001
  - Guard: Actual edge mate with rook check, knight guarding both diagonals and a friendly blocker straight in front of the checked king.
  - Negative fixture: legacy-mate.anastasia-mate:negative

### Analytical

- **The rook checks along the edge. The knight covers the diagonal exits, and a friendly piece fills the gap.**
  - `v5.1.mate.anastasia-mate.analytical.ordinary.mate.anastasia-mate` | adapter-needed | exchange | canonical lineage: v5.mate.anastasia-mate.analytical.001
  - Guard: Actual edge mate with rook check, knight guarding both diagonals and a friendly blocker straight in front of the checked king.
  - Negative fixture: legacy-mate.anastasia-mate:negative

### Uninterested

- **Anastasia's mate.**
  - `v5.1.mate.anastasia-mate.uninterested.ordinary.mate.anastasia-mate` | adapter-needed | exchange | canonical lineage: v5.mate.anastasia-mate.uninterested.001
  - Guard: Actual edge mate with rook check, knight guarding both diagonals and a friendly blocker straight in front of the checked king.
  - Negative fixture: legacy-mate.anastasia-mate:negative

### Uninterested But Interested

- **The knight covers both diagonal exits. The rook finishes it.**
  - `v5.1.mate.anastasia-mate.uninterested-but-interested.ordinary.mate.anastasia-mate` | adapter-needed | exchange | canonical lineage: v5.mate.anastasia-mate.uninterested-but-interested.001
  - Guard: Actual edge mate with rook check, knight guarding both diagonals and a friendly blocker straight in front of the checked king.
  - Negative fixture: legacy-mate.anastasia-mate:negative

## mate.arabian-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.arabian-mate:positive

### Enthusiastic

- **Arabian mate! Look at the knight guarding the rook AND the exit!**
  - `v5.1.mate.arabian-mate.enthusiastic.ordinary.mate.arabian-mate` | adapter-needed | exchange | canonical lineage: v5.mate.arabian-mate.enthusiastic.001
  - Guard: Actual corner mate. The knight protects the adjacent checking rook and guards the other escape.
  - Negative fixture: legacy-mate.arabian-mate:negative

### Analytical

- **The rook mates in the corner. The knight guards both the rook and the escape square.**
  - `v5.1.mate.arabian-mate.analytical.ordinary.mate.arabian-mate` | adapter-needed | exchange | canonical lineage: v5.mate.arabian-mate.analytical.001
  - Guard: Actual corner mate. The knight protects the adjacent checking rook and guards the other escape.
  - Negative fixture: legacy-mate.arabian-mate:negative

### Uninterested

- **Arabian mate.**
  - `v5.1.mate.arabian-mate.uninterested.ordinary.mate.arabian-mate` | adapter-needed | exchange | canonical lineage: v5.mate.arabian-mate.uninterested.001
  - Guard: Actual corner mate. The knight protects the adjacent checking rook and guards the other escape.
  - Negative fixture: legacy-mate.arabian-mate:negative

### Uninterested But Interested

- **The rook gets mate. The knight deserves some credit.**
  - `v5.1.mate.arabian-mate.uninterested-but-interested.ordinary.mate.arabian-mate` | adapter-needed | exchange | canonical lineage: v5.mate.arabian-mate.uninterested-but-interested.001
  - Guard: Actual corner mate. The knight protects the adjacent checking rook and guards the other escape.
  - Negative fixture: legacy-mate.arabian-mate:negative

## mate.back-rank-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.back-rank-mate:positive

### Enthusiastic

- **Back-rank mate! The king's own pieces block the exits!**
  - `v5.1.mate.back-rank-mate.enthusiastic.ordinary.mate.back-rank-mate` | adapter-needed | exchange | canonical lineage: v5.mate.back-rank-mate.enthusiastic.001
  - Guard: A rook or queen gives actual line mate along the king’s back rank, with the king’s own pieces blocking escape forward.
  - Negative fixture: legacy-mate.back-rank-mate:negative

### Analytical

- **The back-rank check is mate because the king can't get past its own pieces.**
  - `v5.1.mate.back-rank-mate.analytical.ordinary.mate.back-rank-mate` | adapter-needed | exchange | canonical lineage: v5.mate.back-rank-mate.analytical.001
  - Guard: A rook or queen gives actual line mate along the king’s back rank, with the king’s own pieces blocking escape forward.
  - Negative fixture: legacy-mate.back-rank-mate:negative

### Uninterested

- **Back-rank mate.**
  - `v5.1.mate.back-rank-mate.uninterested.ordinary.mate.back-rank-mate` | adapter-needed | exchange | canonical lineage: v5.mate.back-rank-mate.uninterested.001
  - Guard: A rook or queen gives actual line mate along the king’s back rank, with the king’s own pieces blocking escape forward.
  - Negative fixture: legacy-mate.back-rank-mate:negative

### Uninterested But Interested

- **The king's own pieces got in the way. Back-rank mate.**
  - `v5.1.mate.back-rank-mate.uninterested-but-interested.ordinary.mate.back-rank-mate` | adapter-needed | exchange | canonical lineage: v5.mate.back-rank-mate.uninterested-but-interested.001
  - Guard: A rook or queen gives actual line mate along the king’s back rank, with the king’s own pieces blocking escape forward.
  - Negative fixture: legacy-mate.back-rank-mate:negative

## mate.bishop-knight-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.bishop-knight-mate:positive

### Enthusiastic

- **Bishop and knight mate!**
  - `v5.1.mate.bishop-knight-mate.enthusiastic.ordinary.mate.bishop-knight-mate` | adapter-needed | exchange | canonical lineage: v5.mate.bishop-knight-mate.enthusiastic.p4-001
  - Guard: Actual bishop-and-knight endgame mate with verified assistance from the other minor piece and its king. Do not hard-code the checker.
  - Negative fixture: legacy-mate.bishop-knight-mate:negative

### Analytical

- **The bishop, knight and their king trap the opposing king along the edge.**
  - `v5.1.mate.bishop-knight-mate.analytical.ordinary.mate.bishop-knight-mate` | adapter-needed | exchange | canonical lineage: v5.mate.bishop-knight-mate.analytical.p4-001
  - Guard: Actual bishop-and-knight endgame mate with verified assistance from the other minor piece and its king. Do not hard-code the checker.
  - Negative fixture: legacy-mate.bishop-knight-mate:negative

### Uninterested

- **Bishop and knight mate.**
  - `v5.1.mate.bishop-knight-mate.uninterested.ordinary.mate.bishop-knight-mate` | adapter-needed | exchange | canonical lineage: v5.mate.bishop-knight-mate.uninterested.p4-001
  - Guard: Actual bishop-and-knight endgame mate with verified assistance from the other minor piece and its king. Do not hard-code the checker.
  - Negative fixture: legacy-mate.bishop-knight-mate:negative

### Uninterested But Interested

- **Bishop and knight mate. The king did its part.**
  - `v5.1.mate.bishop-knight-mate.uninterested-but-interested.ordinary.mate.bishop-knight-mate` | adapter-needed | exchange | canonical lineage: v5.mate.bishop-knight-mate.uninterested-but-interested.p4-001
  - Guard: Actual bishop-and-knight endgame mate with verified assistance from the other minor piece and its king. Do not hard-code the checker.
  - Negative fixture: legacy-mate.bishop-knight-mate:negative

## mate.boden-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.boden-mate:positive

### Enthusiastic

- **Boden's mate! Two bishops working together!**
  - `v5.1.mate.boden-mate.enthusiastic.ordinary.mate.boden-mate` | adapter-needed | exchange | canonical lineage: v5.mate.boden-mate.enthusiastic.001
  - Guard: Actual mating cage with opposite-coloured bishops, one checking and one covering an otherwise open exit, with at least two friendly blockers.
  - Negative fixture: legacy-mate.boden-mate:negative

### Analytical

- **One bishop checks and the other covers an escape. The king's own pieces block at least two more.**
  - `v5.1.mate.boden-mate.analytical.ordinary.mate.boden-mate` | adapter-needed | exchange | canonical lineage: v5.mate.boden-mate.analytical.001
  - Guard: Actual mating cage with opposite-coloured bishops, one checking and one covering an otherwise open exit, with at least two friendly blockers.
  - Negative fixture: legacy-mate.boden-mate:negative

### Uninterested

- **Boden's mate.**
  - `v5.1.mate.boden-mate.uninterested.ordinary.mate.boden-mate` | adapter-needed | exchange | canonical lineage: v5.mate.boden-mate.uninterested.001
  - Guard: Actual mating cage with opposite-coloured bishops, one checking and one covering an otherwise open exit, with at least two friendly blockers.
  - Negative fixture: legacy-mate.boden-mate:negative

### Uninterested But Interested

- **Those bishops work rather well together. The king's own pieces help box it in.**
  - `v5.1.mate.boden-mate.uninterested-but-interested.ordinary.mate.boden-mate` | adapter-needed | exchange | canonical lineage: v5.mate.boden-mate.uninterested-but-interested.001
  - Guard: Actual mating cage with opposite-coloured bishops, one checking and one covering an otherwise open exit, with at least two friendly blockers.
  - Negative fixture: legacy-mate.boden-mate:negative

## mate.checkmate · primary · experimental
**Scope:** verified | **Claims:** checkmate-on-board | **Positive fixture:** mate-experimental:positive

### Enthusiastic

- **{current_event_clause} in this line!**
  - `v5.1.mate.checkmate.enthusiastic.experimental.mate-experimental` | compatible | exchange | canonical lineage: v5.mate.checkmate.enthusiastic.002
  - Guard: Completed mate on the experimental board only. Preserve the recorded result and celebration semantics.
  - Negative fixture: mate-experimental:negative
- **That's mate in this variation: {current_event_clause}!**
  - `v5.1.mate.checkmate.enthusiastic.experimental.mate-experimental.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: Completed mate on the experimental board only. Preserve the recorded result and celebration semantics.
  - Negative fixture: mate-experimental:negative

### Analytical

- **{current_event_clause} here. There is no legal reply.**
  - `v5.1.mate.checkmate.analytical.experimental.mate-experimental` | compatible | exchange | canonical lineage: v5.mate.checkmate.analytical.001
  - Guard: Completed mate on the experimental board only. Preserve the recorded result and celebration semantics.
  - Negative fixture: mate-experimental:negative
- **{current_event_clause}. No legal reply in this line.**
  - `v5.1.mate.checkmate.analytical.experimental.mate-experimental.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: Completed mate on the experimental board only. Preserve the recorded result and celebration semantics.
  - Negative fixture: mate-experimental:negative

### Uninterested

- **{current_event_clause} here.**
  - `v5.1.mate.checkmate.uninterested.experimental.mate-experimental` | compatible | exchange | canonical lineage: v5.mate.checkmate.uninterested.001
  - Guard: Completed mate on the experimental board only. Preserve the recorded result and celebration semantics.
  - Negative fixture: mate-experimental:negative
- **In this line, {current_event_clause}.**
  - `v5.1.mate.checkmate.uninterested.experimental.mate-experimental.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: Completed mate on the experimental board only. Preserve the recorded result and celebration semantics.
  - Negative fixture: mate-experimental:negative

### Uninterested But Interested

- **{current_event_clause} here. That's the end of this line.**
  - `v5.1.mate.checkmate.uninterested-but-interested.experimental.mate-experimental` | compatible | exchange | canonical lineage: v5.mate.checkmate.uninterested-but-interested.001
  - Guard: Completed mate on the experimental board only. Preserve the recorded result and celebration semantics.
  - Negative fixture: mate-experimental:negative
- **Well, {current_event_clause} in this variation.**
  - `v5.1.mate.checkmate.uninterested-but-interested.experimental.mate-experimental.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: Completed mate on the experimental board only. Preserve the recorded result and celebration semantics.
  - Negative fixture: mate-experimental:negative

## mate.checkmate · primary · ordinary
**Scope:** verified | **Claims:** checkmate-on-board | **Positive fixture:** mate-ordinary:positive

### Enthusiastic

- **{current_event_clause}! That's it!**
  - `v5.1.mate.checkmate.enthusiastic.ordinary.mate-ordinary` | compatible | exchange | canonical lineage: v5.mate.checkmate.enthusiastic.002
  - Guard: The checked side has zero legal responses on the replayed board. Voices must work when the viewer lost.
  - Negative fixture: mate-ordinary:negative
- **And that's the finish: {current_event_clause}!**
  - `v5.1.mate.checkmate.enthusiastic.ordinary.mate-ordinary.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The checked side has zero legal responses on the replayed board. Voices must work when the viewer lost.
  - Negative fixture: mate-ordinary:negative

### Analytical

- **{current_event_clause}. No legal reply remains.**
  - `v5.1.mate.checkmate.analytical.ordinary.mate-ordinary` | compatible | exchange | canonical lineage: v5.mate.checkmate.analytical.001
  - Guard: The checked side has zero legal responses on the replayed board. Voices must work when the viewer lost.
  - Negative fixture: mate-ordinary:negative
- **{current_event_clause}. The king can't get out of check.**
  - `v5.1.mate.checkmate.analytical.ordinary.mate-ordinary.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The checked side has zero legal responses on the replayed board. Voices must work when the viewer lost.
  - Negative fixture: mate-ordinary:negative

### Uninterested

- **{current_event_clause}.**
  - `v5.1.mate.checkmate.uninterested.ordinary.mate-ordinary` | compatible | exchange | canonical lineage: v5.mate.checkmate.uninterested.001
  - Guard: The checked side has zero legal responses on the replayed board. Voices must work when the viewer lost.
  - Negative fixture: mate-ordinary:negative
- **Game over. {current_event_clause}.**
  - `v5.1.mate.checkmate.uninterested.ordinary.mate-ordinary.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The checked side has zero legal responses on the replayed board. Voices must work when the viewer lost.
  - Negative fixture: mate-ordinary:negative

### Uninterested But Interested

- **{current_event_clause}. No way out this time.**
  - `v5.1.mate.checkmate.uninterested-but-interested.ordinary.mate-ordinary` | compatible | exchange | canonical lineage: v5.mate.checkmate.uninterested-but-interested.001
  - Guard: The checked side has zero legal responses on the replayed board. Voices must work when the viewer lost.
  - Negative fixture: mate-ordinary:negative
- **Well, {current_event_clause}.**
  - `v5.1.mate.checkmate.uninterested-but-interested.ordinary.mate-ordinary.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The checked side has zero legal responses on the replayed board. Voices must work when the viewer lost.
  - Negative fixture: mate-ordinary:negative

## mate.damiano-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.damiano-mate:positive

### Enthusiastic

- **Damiano's mate! The pawn backs up the queen!**
  - `v5.1.mate.damiano-mate.enthusiastic.ordinary.mate.damiano-mate` | adapter-needed | exchange | canonical lineage: v5.mate.damiano-mate.enthusiastic.p4-001
  - Guard: Actual queen mate from the adjacent rank against a corner king. A friendly pawn directly guards the queen’s square.
  - Negative fixture: legacy-mate.damiano-mate:negative

### Analytical

- **A pawn protects the queen as it delivers mate next to the corner king.**
  - `v5.1.mate.damiano-mate.analytical.ordinary.mate.damiano-mate` | adapter-needed | exchange | canonical lineage: v5.mate.damiano-mate.analytical.p4-001
  - Guard: Actual queen mate from the adjacent rank against a corner king. A friendly pawn directly guards the queen’s square.
  - Negative fixture: legacy-mate.damiano-mate:negative

### Uninterested

- **Damiano's mate.**
  - `v5.1.mate.damiano-mate.uninterested.ordinary.mate.damiano-mate` | adapter-needed | exchange | canonical lineage: v5.mate.damiano-mate.uninterested.p4-001
  - Guard: Actual queen mate from the adjacent rank against a corner king. A friendly pawn directly guards the queen’s square.
  - Negative fixture: legacy-mate.damiano-mate:negative

### Uninterested But Interested

- **The queen finishes it, with a pawn guarding it.**
  - `v5.1.mate.damiano-mate.uninterested-but-interested.ordinary.mate.damiano-mate` | adapter-needed | exchange | canonical lineage: v5.mate.damiano-mate.uninterested-but-interested.p4-001
  - Guard: Actual queen mate from the adjacent rank against a corner king. A friendly pawn directly guards the queen’s square.
  - Negative fixture: legacy-mate.damiano-mate:negative

## mate.dovetail-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.dovetail-mate:positive

### Enthusiastic

- **Dovetail mate! The queen checks diagonally and both retreats are blocked!**
  - `v5.1.mate.dovetail-mate.enthusiastic.ordinary.mate.dovetail-mate` | adapter-needed | exchange | canonical lineage: v5.mate.dovetail-mate.enthusiastic.002
  - Guard: A protected queen mates from the adjacent diagonal, with friendly blockers on the two orthogonal retreats away from the queen.
  - Negative fixture: legacy-mate.dovetail-mate:negative

### Analytical

- **A protected queen checks from one diagonal square away. Friendly pieces block the king's retreats.**
  - `v5.1.mate.dovetail-mate.analytical.ordinary.mate.dovetail-mate` | adapter-needed | exchange | canonical lineage: v5.mate.dovetail-mate.analytical.001
  - Guard: A protected queen mates from the adjacent diagonal, with friendly blockers on the two orthogonal retreats away from the queen.
  - Negative fixture: legacy-mate.dovetail-mate:negative

### Uninterested

- **Dovetail mate.**
  - `v5.1.mate.dovetail-mate.uninterested.ordinary.mate.dovetail-mate` | adapter-needed | exchange | canonical lineage: v5.mate.dovetail-mate.uninterested.001
  - Guard: A protected queen mates from the adjacent diagonal, with friendly blockers on the two orthogonal retreats away from the queen.
  - Negative fixture: legacy-mate.dovetail-mate:negative

### Uninterested But Interested

- **The queen is protected. The king's retreats are blocked. That's mate.**
  - `v5.1.mate.dovetail-mate.uninterested-but-interested.ordinary.mate.dovetail-mate` | adapter-needed | exchange | canonical lineage: v5.mate.dovetail-mate.uninterested-but-interested.001
  - Guard: A protected queen mates from the adjacent diagonal, with friendly blockers on the two orthogonal retreats away from the queen.
  - Negative fixture: legacy-mate.dovetail-mate:negative

## mate.epaulette-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.epaulette-mate:positive

### Enthusiastic

- **Epaulette mate! Both sides of the king are blocked!**
  - `v5.1.mate.epaulette-mate.enthusiastic.ordinary.mate.epaulette-mate` | adapter-needed | exchange | canonical lineage: v5.mate.epaulette-mate.enthusiastic.001
  - Guard: Actual queen check along an orthogonal line, with a friendly piece on each of the king’s two perpendicular neighbouring squares.
  - Negative fixture: legacy-mate.epaulette-mate:negative

### Analytical

- **The queen checks straight in while the king's pieces block the side exits.**
  - `v5.1.mate.epaulette-mate.analytical.ordinary.mate.epaulette-mate` | adapter-needed | exchange | canonical lineage: v5.mate.epaulette-mate.analytical.001
  - Guard: Actual queen check along an orthogonal line, with a friendly piece on each of the king’s two perpendicular neighbouring squares.
  - Negative fixture: legacy-mate.epaulette-mate:negative

### Uninterested

- **Epaulette mate.**
  - `v5.1.mate.epaulette-mate.uninterested.ordinary.mate.epaulette-mate` | adapter-needed | exchange | canonical lineage: v5.mate.epaulette-mate.uninterested.001
  - Guard: Actual queen check along an orthogonal line, with a friendly piece on each of the king’s two perpendicular neighbouring squares.
  - Negative fixture: legacy-mate.epaulette-mate:negative

### Uninterested But Interested

- **The king has company on both sides. Unfortunately, those pieces block its exits.**
  - `v5.1.mate.epaulette-mate.uninterested-but-interested.ordinary.mate.epaulette-mate` | adapter-needed | exchange | canonical lineage: v5.mate.epaulette-mate.uninterested-but-interested.001
  - Guard: Actual queen check along an orthogonal line, with a friendly piece on each of the king’s two perpendicular neighbouring squares.
  - Negative fixture: legacy-mate.epaulette-mate:negative

## mate.greco-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.greco-mate:positive

### Enthusiastic

- **Greco's mate! The bishop covers the diagonal escape!**
  - `v5.1.mate.greco-mate.enthusiastic.ordinary.mate.greco-mate` | adapter-needed | exchange | canonical lineage: v5.mate.greco-mate.enthusiastic.p4-001
  - Guard: Actual corner mate. A rook gives line check along the edge; a bishop guards the open diagonal escape; a friendly piece blocks the other exit.
  - Negative fixture: legacy-mate.greco-mate:negative

### Analytical

- **The rook checks along the edge while the bishop covers the diagonal exit. A friendly piece blocks the other.**
  - `v5.1.mate.greco-mate.analytical.ordinary.mate.greco-mate` | adapter-needed | exchange | canonical lineage: v5.mate.greco-mate.analytical.p4-001
  - Guard: Actual corner mate. A rook gives line check along the edge; a bishop guards the open diagonal escape; a friendly piece blocks the other exit.
  - Negative fixture: legacy-mate.greco-mate:negative

### Uninterested

- **Greco's mate.**
  - `v5.1.mate.greco-mate.uninterested.ordinary.mate.greco-mate` | adapter-needed | exchange | canonical lineage: v5.mate.greco-mate.uninterested.p4-001
  - Guard: Actual corner mate. A rook gives line check along the edge; a bishop guards the open diagonal escape; a friendly piece blocks the other exit.
  - Negative fixture: legacy-mate.greco-mate:negative

### Uninterested But Interested

- **The rook gives mate, with help from the bishop and the king's own piece.**
  - `v5.1.mate.greco-mate.uninterested-but-interested.ordinary.mate.greco-mate` | adapter-needed | exchange | canonical lineage: v5.mate.greco-mate.uninterested-but-interested.p4-001
  - Guard: Actual corner mate. A rook gives line check along the edge; a bishop guards the open diagonal escape; a friendly piece blocks the other exit.
  - Negative fixture: legacy-mate.greco-mate:negative

## mate.hook-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.hook-mate:positive

### Enthusiastic

- **Hook mate! Pawn guards knight, knight guards rook!**
  - `v5.1.mate.hook-mate.enthusiastic.ordinary.mate.hook-mate` | adapter-needed | exchange | canonical lineage: v5.mate.hook-mate.enthusiastic.p4-001
  - Guard: Actual rook mate with a knight guarding the adjacent rook, a pawn guarding the knight and a friendly pawn blocking a flight square.
  - Negative fixture: legacy-mate.hook-mate:negative

### Analytical

- **A pawn guards the knight, which protects the rook giving mate. A friendly pawn blocks an escape.**
  - `v5.1.mate.hook-mate.analytical.ordinary.mate.hook-mate` | adapter-needed | exchange | canonical lineage: v5.mate.hook-mate.analytical.p4-001
  - Guard: Actual rook mate with a knight guarding the adjacent rook, a pawn guarding the knight and a friendly pawn blocking a flight square.
  - Negative fixture: legacy-mate.hook-mate:negative

### Uninterested

- **Hook mate.**
  - `v5.1.mate.hook-mate.uninterested.ordinary.mate.hook-mate` | adapter-needed | exchange | canonical lineage: v5.mate.hook-mate.uninterested.p4-001
  - Guard: Actual rook mate with a knight guarding the adjacent rook, a pawn guarding the knight and a friendly pawn blocking a flight square.
  - Negative fixture: legacy-mate.hook-mate:negative

### Uninterested But Interested

- **The rook, knight and pawn have done their bit. That's mate.**
  - `v5.1.mate.hook-mate.uninterested-but-interested.ordinary.mate.hook-mate` | adapter-needed | exchange | canonical lineage: v5.mate.hook-mate.uninterested-but-interested.p4-001
  - Guard: Actual rook mate with a knight guarding the adjacent rook, a pawn guarding the knight and a friendly pawn blocking a flight square.
  - Negative fixture: legacy-mate.hook-mate:negative

## mate.ladder-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.ladder-mate:positive

### Enthusiastic

- **Ladder mate! The two pieces work together!**
  - `v5.1.mate.ladder-mate.enthusiastic.ordinary.mate.ladder-mate` | adapter-needed | exchange | canonical lineage: v5.mate.ladder-mate.enthusiastic.001
  - Guard: An actual checkmate with two heavy pieces on parallel lines, one checking along an edge and the other controlling the inward route.
  - Negative fixture: legacy-mate.ladder-mate:negative

### Analytical

- **One piece checks along the edge while the other cuts off the next row or file.**
  - `v5.1.mate.ladder-mate.analytical.ordinary.mate.ladder-mate` | adapter-needed | exchange | canonical lineage: v5.mate.ladder-mate.analytical.001
  - Guard: An actual checkmate with two heavy pieces on parallel lines, one checking along an edge and the other controlling the inward route.
  - Negative fixture: legacy-mate.ladder-mate:negative

### Uninterested

- **Ladder mate.**
  - `v5.1.mate.ladder-mate.uninterested.ordinary.mate.ladder-mate` | adapter-needed | exchange | canonical lineage: v5.mate.ladder-mate.uninterested.001
  - Guard: An actual checkmate with two heavy pieces on parallel lines, one checking along an edge and the other controlling the inward route.
  - Negative fixture: legacy-mate.ladder-mate:negative

### Uninterested But Interested

- **One gives check, the other blocks the way back.**
  - `v5.1.mate.ladder-mate.uninterested-but-interested.ordinary.mate.ladder-mate` | adapter-needed | exchange | canonical lineage: v5.mate.ladder-mate.uninterested-but-interested.001
  - Guard: An actual checkmate with two heavy pieces on parallel lines, one checking along an edge and the other controlling the inward route.
  - Negative fixture: legacy-mate.ladder-mate:negative

## mate.lolli-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.lolli-mate:positive

### Enthusiastic

- **Lolli mate! The advanced pawn protects the queen!**
  - `v5.1.mate.lolli-mate.enthusiastic.ordinary.mate.lolli-mate` | adapter-needed | exchange | canonical lineage: v5.mate.lolli-mate.enthusiastic.p4-001
  - Guard: Actual queen mate from the rank in front of the edge king, with an advanced pawn directly guarding the queen and multiple friendly blockers.
  - Negative fixture: legacy-mate.lolli-mate:negative

### Analytical

- **The queen mates with support from an advanced pawn and the king's own pieces blocking exits.**
  - `v5.1.mate.lolli-mate.analytical.ordinary.mate.lolli-mate` | adapter-needed | exchange | canonical lineage: v5.mate.lolli-mate.analytical.p4-001
  - Guard: Actual queen mate from the rank in front of the edge king, with an advanced pawn directly guarding the queen and multiple friendly blockers.
  - Negative fixture: legacy-mate.lolli-mate:negative

### Uninterested

- **Lolli mate.**
  - `v5.1.mate.lolli-mate.uninterested.ordinary.mate.lolli-mate` | adapter-needed | exchange | canonical lineage: v5.mate.lolli-mate.uninterested.p4-001
  - Guard: Actual queen mate from the rank in front of the edge king, with an advanced pawn directly guarding the queen and multiple friendly blockers.
  - Negative fixture: legacy-mate.lolli-mate:negative

### Uninterested But Interested

- **The queen gets mate. The advanced pawn helps.**
  - `v5.1.mate.lolli-mate.uninterested-but-interested.ordinary.mate.lolli-mate` | adapter-needed | exchange | canonical lineage: v5.mate.lolli-mate.uninterested-but-interested.p4-001
  - Guard: Actual queen mate from the rank in front of the edge king, with an advanced pawn directly guarding the queen and multiple friendly blockers.
  - Negative fixture: legacy-mate.lolli-mate:negative

## mate.morphy-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.morphy-mate:positive

### Enthusiastic

- **Morphy's mate! The rook cuts off the escape!**
  - `v5.1.mate.morphy-mate.enthusiastic.ordinary.mate.morphy-mate` | adapter-needed | exchange | canonical lineage: v5.mate.morphy-mate.enthusiastic.p4-001
  - Guard: Actual corner mate. The bishop gives diagonal check, a rook covers one orthogonal escape and a friendly piece occupies the other.
  - Negative fixture: legacy-mate.morphy-mate:negative

### Analytical

- **The bishop gives mate in the corner. The rook covers an exit and a friendly piece blocks another.**
  - `v5.1.mate.morphy-mate.analytical.ordinary.mate.morphy-mate` | adapter-needed | exchange | canonical lineage: v5.mate.morphy-mate.analytical.p4-001
  - Guard: Actual corner mate. The bishop gives diagonal check, a rook covers one orthogonal escape and a friendly piece occupies the other.
  - Negative fixture: legacy-mate.morphy-mate:negative

### Uninterested

- **Morphy's mate.**
  - `v5.1.mate.morphy-mate.uninterested.ordinary.mate.morphy-mate` | adapter-needed | exchange | canonical lineage: v5.mate.morphy-mate.uninterested.p4-001
  - Guard: Actual corner mate. The bishop gives diagonal check, a rook covers one orthogonal escape and a friendly piece occupies the other.
  - Negative fixture: legacy-mate.morphy-mate:negative

### Uninterested But Interested

- **The bishop finishes it. The rook and the king's own piece have the exits covered.**
  - `v5.1.mate.morphy-mate.uninterested-but-interested.ordinary.mate.morphy-mate` | adapter-needed | exchange | canonical lineage: v5.mate.morphy-mate.uninterested-but-interested.p4-001
  - Guard: Actual corner mate. The bishop gives diagonal check, a rook covers one orthogonal escape and a friendly piece occupies the other.
  - Negative fixture: legacy-mate.morphy-mate:negative

## mate.pawn-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.pawn-mate:positive

### Enthusiastic

- **A pawn gives checkmate!**
  - `v5.1.mate.pawn-mate.enthusiastic.ordinary.mate.pawn-mate` | adapter-needed | exchange | canonical lineage: v5.mate.pawn-mate.enthusiastic.p4-001
  - Guard: An actual unpromoted pawn gives the final check with no legal response. No suggestion it mates unaided.
  - Negative fixture: legacy-mate.pawn-mate:negative

### Analytical

- **The pawn gives the final check and the king has no legal reply.**
  - `v5.1.mate.pawn-mate.analytical.ordinary.mate.pawn-mate` | adapter-needed | exchange | canonical lineage: v5.mate.pawn-mate.analytical.p4-001
  - Guard: An actual unpromoted pawn gives the final check with no legal response. No suggestion it mates unaided.
  - Negative fixture: legacy-mate.pawn-mate:negative

### Uninterested

- **Pawn mate.**
  - `v5.1.mate.pawn-mate.uninterested.ordinary.mate.pawn-mate` | adapter-needed | exchange | canonical lineage: v5.mate.pawn-mate.uninterested.p4-001
  - Guard: An actual unpromoted pawn gives the final check with no legal response. No suggestion it mates unaided.
  - Negative fixture: legacy-mate.pawn-mate:negative

### Uninterested But Interested

- **Of all the pieces, a pawn gives mate.**
  - `v5.1.mate.pawn-mate.uninterested-but-interested.ordinary.mate.pawn-mate` | adapter-needed | exchange | canonical lineage: v5.mate.pawn-mate.uninterested-but-interested.p4-001
  - Guard: An actual unpromoted pawn gives the final check with no legal response. No suggestion it mates unaided.
  - Negative fixture: legacy-mate.pawn-mate:negative

## mate.queen-bishop-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.queen-bishop-mate:positive

### Enthusiastic

- **Queen and bishop mate!**
  - `v5.1.mate.queen-bishop-mate.enthusiastic.ordinary.mate.queen-bishop-mate` | adapter-needed | exchange | canonical lineage: v5.mate.queen-bishop-mate.enthusiastic.p4-001
  - Guard: Actual queen mate. The bishop guards an escape or protects the queen. Specific distinction requires a narrower typed projection.
  - Negative fixture: legacy-mate.queen-bishop-mate:negative

### Analytical

- **The queen delivers mate with help from the bishop.**
  - `v5.1.mate.queen-bishop-mate.analytical.ordinary.mate.queen-bishop-mate` | adapter-needed | exchange | canonical lineage: v5.mate.queen-bishop-mate.analytical.p4-001
  - Guard: Actual queen mate. The bishop guards an escape or protects the queen. Specific distinction requires a narrower typed projection.
  - Negative fixture: legacy-mate.queen-bishop-mate:negative

### Uninterested

- **Queen and bishop mate.**
  - `v5.1.mate.queen-bishop-mate.uninterested.ordinary.mate.queen-bishop-mate` | adapter-needed | exchange | canonical lineage: v5.mate.queen-bishop-mate.uninterested.p4-001
  - Guard: Actual queen mate. The bishop guards an escape or protects the queen. Specific distinction requires a narrower typed projection.
  - Negative fixture: legacy-mate.queen-bishop-mate:negative

### Uninterested But Interested

- **The queen gives mate. The bishop helps make it work.**
  - `v5.1.mate.queen-bishop-mate.uninterested-but-interested.ordinary.mate.queen-bishop-mate` | adapter-needed | exchange | canonical lineage: v5.mate.queen-bishop-mate.uninterested-but-interested.p4-001
  - Guard: Actual queen mate. The bishop guards an escape or protects the queen. Specific distinction requires a narrower typed projection.
  - Negative fixture: legacy-mate.queen-bishop-mate:negative

## mate.queen-knight-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.queen-knight-mate:positive

### Enthusiastic

- **Queen and knight mate!**
  - `v5.1.mate.queen-knight-mate.enthusiastic.ordinary.mate.queen-knight-mate` | adapter-needed | exchange | canonical lineage: v5.mate.queen-knight-mate.enthusiastic.p4-001
  - Guard: Actual queen mate. The knight guards an escape or protects the queen. Specific distinction requires a narrower typed projection.
  - Negative fixture: legacy-mate.queen-knight-mate:negative

### Analytical

- **The queen delivers mate with help from the knight.**
  - `v5.1.mate.queen-knight-mate.analytical.ordinary.mate.queen-knight-mate` | adapter-needed | exchange | canonical lineage: v5.mate.queen-knight-mate.analytical.p4-001
  - Guard: Actual queen mate. The knight guards an escape or protects the queen. Specific distinction requires a narrower typed projection.
  - Negative fixture: legacy-mate.queen-knight-mate:negative

### Uninterested

- **Queen and knight mate.**
  - `v5.1.mate.queen-knight-mate.uninterested.ordinary.mate.queen-knight-mate` | adapter-needed | exchange | canonical lineage: v5.mate.queen-knight-mate.uninterested.p4-001
  - Guard: Actual queen mate. The knight guards an escape or protects the queen. Specific distinction requires a narrower typed projection.
  - Negative fixture: legacy-mate.queen-knight-mate:negative

### Uninterested But Interested

- **The queen finishes it. Give the knight some credit.**
  - `v5.1.mate.queen-knight-mate.uninterested-but-interested.ordinary.mate.queen-knight-mate` | adapter-needed | exchange | canonical lineage: v5.mate.queen-knight-mate.uninterested-but-interested.p4-001
  - Guard: Actual queen mate. The knight guards an escape or protects the queen. Specific distinction requires a narrower typed projection.
  - Negative fixture: legacy-mate.queen-knight-mate:negative

## mate.smothered-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.smothered-mate:positive

### Enthusiastic

- **Smothered mate! A knight finishes it!**
  - `v5.1.mate.smothered-mate.enthusiastic.ordinary.mate.smothered-mate` | adapter-needed | exchange | canonical lineage: v5.mate.smothered-mate.enthusiastic.001
  - Guard: Actual knight mate with the king’s own pieces occupying the adjacent squares. Exclude loose knight mates with external assistance on open flights.
  - Negative fixture: legacy-mate.smothered-mate:negative

### Analytical

- **The knight gives mate while the king's own pieces fill its exits.**
  - `v5.1.mate.smothered-mate.analytical.ordinary.mate.smothered-mate` | adapter-needed | exchange | canonical lineage: v5.mate.smothered-mate.analytical.001
  - Guard: Actual knight mate with the king’s own pieces occupying the adjacent squares. Exclude loose knight mates with external assistance on open flights.
  - Negative fixture: legacy-mate.smothered-mate:negative

### Uninterested

- **Smothered mate.**
  - `v5.1.mate.smothered-mate.uninterested.ordinary.mate.smothered-mate` | adapter-needed | exchange | canonical lineage: v5.mate.smothered-mate.uninterested.001
  - Guard: Actual knight mate with the king’s own pieces occupying the adjacent squares. Exclude loose knight mates with external assistance on open flights.
  - Negative fixture: legacy-mate.smothered-mate:negative

### Uninterested But Interested

- **The king's surrounded by its own pieces. In comes the knight.**
  - `v5.1.mate.smothered-mate.uninterested-but-interested.ordinary.mate.smothered-mate` | adapter-needed | exchange | canonical lineage: v5.mate.smothered-mate.uninterested-but-interested.001
  - Guard: Actual knight mate with the king’s own pieces occupying the adjacent squares. Exclude loose knight mates with external assistance on open flights.
  - Negative fixture: legacy-mate.smothered-mate:negative

## mate.suffocation-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.suffocation-mate:positive

### Enthusiastic

- **Suffocation mate! The bishop covers the open exits!**
  - `v5.1.mate.suffocation-mate.enthusiastic.ordinary.mate.suffocation-mate` | adapter-needed | exchange | canonical lineage: v5.mate.suffocation-mate.enthusiastic.p4-001
  - Guard: Actual knight mate and a bishop controlling otherwise open flight squares, with the king’s own pieces occupying the other exits.
  - Negative fixture: legacy-mate.suffocation-mate:negative

### Analytical

- **The knight gives mate while the bishop covers open exits and friendly pieces block the others.**
  - `v5.1.mate.suffocation-mate.analytical.ordinary.mate.suffocation-mate` | adapter-needed | exchange | canonical lineage: v5.mate.suffocation-mate.analytical.p4-001
  - Guard: Actual knight mate and a bishop controlling otherwise open flight squares, with the king’s own pieces occupying the other exits.
  - Negative fixture: legacy-mate.suffocation-mate:negative

### Uninterested

- **Suffocation mate.**
  - `v5.1.mate.suffocation-mate.uninterested.ordinary.mate.suffocation-mate` | adapter-needed | exchange | canonical lineage: v5.mate.suffocation-mate.uninterested.p4-001
  - Guard: Actual knight mate and a bishop controlling otherwise open flight squares, with the king’s own pieces occupying the other exits.
  - Negative fixture: legacy-mate.suffocation-mate:negative

### Uninterested But Interested

- **The knight checks. The bishop and the king's own pieces do the rest.**
  - `v5.1.mate.suffocation-mate.uninterested-but-interested.ordinary.mate.suffocation-mate` | adapter-needed | exchange | canonical lineage: v5.mate.suffocation-mate.uninterested-but-interested.p4-001
  - Guard: Actual knight mate and a bishop controlling otherwise open flight squares, with the king’s own pieces occupying the other exits.
  - Negative fixture: legacy-mate.suffocation-mate:negative

## mate.swallows-tail-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.swallows-tail-mate:positive

### Enthusiastic

- **Swallow's tail mate! The queen is right next to the king!**
  - `v5.1.mate.swallows-tail-mate.enthusiastic.ordinary.mate.swallows-tail-mate` | adapter-needed | exchange | canonical lineage: v5.mate.swallows-tail-mate.enthusiastic.p4-001
  - Guard: A guarded queen gives mate from an adjacent orthogonal square and friendly blockers occupy both diagonal retreats away from it.
  - Negative fixture: legacy-mate.swallows-tail-mate:negative

### Analytical

- **The protected queen checks up close while friendly pieces block both diagonal retreats.**
  - `v5.1.mate.swallows-tail-mate.analytical.ordinary.mate.swallows-tail-mate` | adapter-needed | exchange | canonical lineage: v5.mate.swallows-tail-mate.analytical.p4-001
  - Guard: A guarded queen gives mate from an adjacent orthogonal square and friendly blockers occupy both diagonal retreats away from it.
  - Negative fixture: legacy-mate.swallows-tail-mate:negative

### Uninterested

- **Swallow's tail mate.**
  - `v5.1.mate.swallows-tail-mate.uninterested.ordinary.mate.swallows-tail-mate` | adapter-needed | exchange | canonical lineage: v5.mate.swallows-tail-mate.uninterested.p4-001
  - Guard: A guarded queen gives mate from an adjacent orthogonal square and friendly blockers occupy both diagonal retreats away from it.
  - Negative fixture: legacy-mate.swallows-tail-mate:negative

### Uninterested But Interested

- **The queen checks next to the king. Its own pieces block both retreats.**
  - `v5.1.mate.swallows-tail-mate.uninterested-but-interested.ordinary.mate.swallows-tail-mate` | adapter-needed | exchange | canonical lineage: v5.mate.swallows-tail-mate.uninterested-but-interested.p4-001
  - Guard: A guarded queen gives mate from an adjacent orthogonal square and friendly blockers occupy both diagonal retreats away from it.
  - Negative fixture: legacy-mate.swallows-tail-mate:negative

## mate.two-bishop-mate · primary · ordinary
**Scope:** verified | **Claims:** mate | **Positive fixture:** legacy-mate.two-bishop-mate:positive

### Enthusiastic

- **Two bishops and a king working together!**
  - `v5.1.mate.two-bishop-mate.enthusiastic.ordinary.mate.two-bishop-mate` | adapter-needed | exchange | canonical lineage: v5.mate.two-bishop-mate.enthusiastic.p4-001
  - Guard: Actual two-bishop endgame mate. One bishop gives diagonal check and the second controls open flight geometry with their king helping control the remaining exits.
  - Negative fixture: legacy-mate.two-bishop-mate:negative

### Analytical

- **One bishop checks in the corner while the other bishop and king cover the escapes.**
  - `v5.1.mate.two-bishop-mate.analytical.ordinary.mate.two-bishop-mate` | adapter-needed | exchange | canonical lineage: v5.mate.two-bishop-mate.analytical.p4-001
  - Guard: Actual two-bishop endgame mate. One bishop gives diagonal check and the second controls open flight geometry with their king helping control the remaining exits.
  - Negative fixture: legacy-mate.two-bishop-mate:negative

### Uninterested

- **Two-bishop mate.**
  - `v5.1.mate.two-bishop-mate.uninterested.ordinary.mate.two-bishop-mate` | adapter-needed | exchange | canonical lineage: v5.mate.two-bishop-mate.uninterested.p4-001
  - Guard: Actual two-bishop endgame mate. One bishop gives diagonal check and the second controls open flight geometry with their king helping control the remaining exits.
  - Negative fixture: legacy-mate.two-bishop-mate:negative

### Uninterested But Interested

- **The bishops get mate. Their king helped too.**
  - `v5.1.mate.two-bishop-mate.uninterested-but-interested.ordinary.mate.two-bishop-mate` | adapter-needed | exchange | canonical lineage: v5.mate.two-bishop-mate.uninterested-but-interested.p4-001
  - Guard: Actual two-bishop endgame mate. One bishop gives diagonal check and the second controls open flight geometry with their king helping control the remaining exits.
  - Negative fixture: legacy-mate.two-bishop-mate:negative

## narrative.advantage · turning-point · summary
**Scope:** engine-supported | **Claims:** turn | **Positive fixture:** legacy-narrative.advantage:positive

### Enthusiastic

- **Here’s where an advantage appears: {current_event_clause}.**
  - `v5.1.narrative.advantage.enthusiastic.summary.narrative.advantage` | adapter-needed | exchange | canonical lineage: v5.narrative.advantage.enthusiastic.001
  - Guard: Require comparable chronological evaluations that confirm acquisition of an advantage. Actor direction belongs inside the named stage clause. Do not imply final victory.
  - Negative fixture: legacy-narrative.advantage:negative

### Analytical

- **This is where an advantage develops: {current_event_clause}.**
  - `v5.1.narrative.advantage.analytical.summary.narrative.advantage` | adapter-needed | exchange | canonical lineage: v5.narrative.advantage.analytical.001
  - Guard: Require comparable chronological evaluations that confirm acquisition of an advantage. Actor direction belongs inside the named stage clause. Do not imply final victory.
  - Negative fixture: legacy-narrative.advantage:negative

### Uninterested

- **Turning point: {current_event_clause}.**
  - `v5.1.narrative.advantage.uninterested.summary.narrative.advantage` | adapter-needed | exchange | canonical lineage: v5.narrative.advantage.uninterested.001
  - Guard: Require comparable chronological evaluations that confirm acquisition of an advantage. Actor direction belongs inside the named stage clause. Do not imply final victory.
  - Negative fixture: legacy-narrative.advantage:negative

### Uninterested But Interested

- **This is where it starts to change: {current_event_clause}.**
  - `v5.1.narrative.advantage.uninterested-but-interested.summary.narrative.advantage` | adapter-needed | exchange | canonical lineage: v5.narrative.advantage.uninterested-but-interested.001
  - Guard: Require comparable chronological evaluations that confirm acquisition of an advantage. Actor direction belongs inside the named stage clause. Do not imply final victory.
  - Negative fixture: legacy-narrative.advantage:negative

## narrative.balanced · character · summary
**Scope:** engine-supported | **Claims:** character | **Positive fixture:** legacy-narrative.balanced:positive

### Enthusiastic

- **A close game for much of the way!**
  - `v5.1.narrative.balanced.enthusiastic.summary.narrative.balanced` | adapter-needed | exchange | canonical lineage: v5.narrative.balanced.enthusiastic.001
  - Guard: Adequate comparable search coverage supports sustained balance. No assertion of an unplayed draw or perfect moves.
  - Negative fixture: legacy-narrative.balanced:negative

### Analytical

- **Neither side had a clear lead for much of the game.**
  - `v5.1.narrative.balanced.analytical.summary.narrative.balanced` | adapter-needed | exchange | canonical lineage: v5.narrative.balanced.analytical.001
  - Guard: Adequate comparable search coverage supports sustained balance. No assertion of an unplayed draw or perfect moves.
  - Negative fixture: legacy-narrative.balanced:negative

### Uninterested

- **Mostly close.**
  - `v5.1.narrative.balanced.uninterested.summary.narrative.balanced` | adapter-needed | exchange | canonical lineage: v5.narrative.balanced.uninterested.002
  - Guard: Adequate comparable search coverage supports sustained balance. No assertion of an unplayed draw or perfect moves.
  - Negative fixture: legacy-narrative.balanced:negative

### Uninterested But Interested

- **Neither side got far ahead for much of that one.**
  - `v5.1.narrative.balanced.uninterested-but-interested.summary.narrative.balanced` | adapter-needed | exchange | canonical lineage: v5.narrative.balanced.uninterested-but-interested.001
  - Guard: Adequate comparable search coverage supports sustained balance. No assertion of an unplayed draw or perfect moves.
  - Negative fixture: legacy-narrative.balanced:negative

## narrative.comeback · character · summary
**Scope:** engine-supported | **Claims:** character | **Positive fixture:** legacy-narrative.comeback:positive

### Enthusiastic

- **What a comeback from the eventual winner!**
  - `v5.1.narrative.comeback.enthusiastic.summary.narrative.comeback` | adapter-needed | exchange | canonical lineage: v5.narrative.comeback.enthusiastic.001
  - Guard: Earlier verified disadvantage, later significant reversal, and a verified result consistent with the comeback. Do not infer the player’s emotional state.
  - Negative fixture: legacy-narrative.comeback:negative

### Analytical

- **The eventual winner recovered from an earlier disadvantage.**
  - `v5.1.narrative.comeback.analytical.summary.narrative.comeback` | adapter-needed | exchange | canonical lineage: v5.narrative.comeback.analytical.001
  - Guard: Earlier verified disadvantage, later significant reversal, and a verified result consistent with the comeback. Do not infer the player’s emotional state.
  - Negative fixture: legacy-narrative.comeback:negative

### Uninterested

- **Comeback win.**
  - `v5.1.narrative.comeback.uninterested.summary.narrative.comeback` | adapter-needed | exchange | canonical lineage: v5.narrative.comeback.uninterested.001
  - Guard: Earlier verified disadvantage, later significant reversal, and a verified result consistent with the comeback. Do not infer the player’s emotional state.
  - Negative fixture: legacy-narrative.comeback:negative

### Uninterested But Interested

- **The eventual winner was behind earlier. Didn't end that way.**
  - `v5.1.narrative.comeback.uninterested-but-interested.summary.narrative.comeback` | adapter-needed | exchange | canonical lineage: v5.narrative.comeback.uninterested-but-interested.001
  - Guard: Earlier verified disadvantage, later significant reversal, and a verified result consistent with the comeback. Do not infer the player’s emotional state.
  - Negative fixture: legacy-narrative.comeback:negative

## narrative.conversion · character · summary
**Scope:** verified | **Claims:** sustained-advantage, verified-win, chronological-conversion | **Positive fixture:** c2-conversion-summary:positive

### Enthusiastic

- **The eventual winner held onto that lead all the way!**
  - `v5.1.narrative.conversion.enthusiastic.summary.conversion-summary.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Sustained meaningful advantage for eventual winner under comparable chronological evaluation, no material reversal during claimed conversion, verified result and adequate coverage; no inference of intent or forced win. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-conversion-summary:negative

### Analytical

- **The eventual winner maintained the advantage through to the recorded win.**
  - `v5.1.narrative.conversion.analytical.summary.conversion-summary.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Sustained meaningful advantage for eventual winner under comparable chronological evaluation, no material reversal during claimed conversion, verified result and adequate coverage; no inference of intent or forced win. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-conversion-summary:negative

### Uninterested

- **Lead held through to the win.**
  - `v5.1.narrative.conversion.uninterested.summary.conversion-summary.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Sustained meaningful advantage for eventual winner under comparable chronological evaluation, no material reversal during claimed conversion, verified result and adequate coverage; no inference of intent or forced win. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-conversion-summary:negative

### Uninterested But Interested

- **The advantage stuck around until the end this time.**
  - `v5.1.narrative.conversion.uninterested-but-interested.summary.conversion-summary.c2-01` | evidence-needed | exchange | canonical lineage: new editorial variant
  - Guard: Sustained meaningful advantage for eventual winner under comparable chronological evaluation, no material reversal during claimed conversion, verified result and adequate coverage; no inference of intent or forced win. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-conversion-summary:negative

## narrative.endgame-transition · character · summary
**Scope:** verified | **Claims:** character | **Positive fixture:** legacy-narrative.endgame-transition:positive

### Enthusiastic

- **Onto the endgame! The pieces have come off.**
  - `v5.1.narrative.endgame-transition.enthusiastic.summary.narrative.endgame-transition` | adapter-needed | exchange | canonical lineage: v5.narrative.endgame-transition.enthusiastic.005
  - Guard: Require a concrete verified material transition with exact chronology. State that the board simplified, without inferring exchange intent.
  - Negative fixture: legacy-narrative.endgame-transition:negative

### Analytical

- **After the exchanges, the game moved into the endgame.**
  - `v5.1.narrative.endgame-transition.analytical.summary.narrative.endgame-transition` | adapter-needed | exchange | canonical lineage: v5.narrative.endgame-transition.analytical.005
  - Guard: Require a concrete verified material transition with exact chronology. State that the board simplified, without inferring exchange intent.
  - Negative fixture: legacy-narrative.endgame-transition:negative

### Uninterested

- **Into the endgame.**
  - `v5.1.narrative.endgame-transition.uninterested.summary.narrative.endgame-transition` | adapter-needed | exchange | canonical lineage: v5.narrative.endgame-transition.uninterested.005
  - Guard: Require a concrete verified material transition with exact chronology. State that the board simplified, without inferring exchange intent.
  - Negative fixture: legacy-narrative.endgame-transition:negative

### Uninterested But Interested

- **Quite a few pieces came off. Endgame time.**
  - `v5.1.narrative.endgame-transition.uninterested-but-interested.summary.narrative.endgame-transition` | adapter-needed | exchange | canonical lineage: v5.narrative.endgame-transition.uninterested-but-interested.005
  - Guard: Require a concrete verified material transition with exact chronology. State that the board simplified, without inferring exchange intent.
  - Negative fixture: legacy-narrative.endgame-transition:negative

## narrative.equaliser · turning-point · summary
**Scope:** engine-supported | **Claims:** turn | **Positive fixture:** legacy-narrative.equaliser:positive

### Enthusiastic

- **Back to even! {current_event_clause}.**
  - `v5.1.narrative.equaliser.enthusiastic.summary.narrative.equaliser` | adapter-needed | exchange | canonical lineage: v5.narrative.equaliser.enthusiastic.001
  - Guard: Comparable assessments show the formerly worse side moving into the equal band. Keep outcome, causation and timeframe separate.
  - Negative fixture: legacy-narrative.equaliser:negative

### Analytical

- **The game returns to an even position: {current_event_clause}.**
  - `v5.1.narrative.equaliser.analytical.summary.narrative.equaliser` | adapter-needed | exchange | canonical lineage: v5.narrative.equaliser.analytical.001
  - Guard: Comparable assessments show the formerly worse side moving into the equal band. Keep outcome, causation and timeframe separate.
  - Negative fixture: legacy-narrative.equaliser:negative

### Uninterested

- **Even again: {current_event_clause}.**
  - `v5.1.narrative.equaliser.uninterested.summary.narrative.equaliser` | adapter-needed | exchange | canonical lineage: v5.narrative.equaliser.uninterested.002
  - Guard: Comparable assessments show the formerly worse side moving into the equal band. Keep outcome, causation and timeframe separate.
  - Negative fixture: legacy-narrative.equaliser:negative

### Uninterested But Interested

- **Back to even after all: {current_event_clause}.**
  - `v5.1.narrative.equaliser.uninterested-but-interested.summary.narrative.equaliser` | adapter-needed | exchange | canonical lineage: v5.narrative.equaliser.uninterested-but-interested.002
  - Guard: Comparable assessments show the formerly worse side moving into the equal band. Keep outcome, causation and timeframe separate.
  - Negative fixture: legacy-narrative.equaliser:negative

## narrative.failed-conversion · character · summary
**Scope:** engine-supported | **Claims:** character | **Positive fixture:** legacy-narrative.failed-conversion:positive

### Enthusiastic

- **That earlier advantage slipped away.**
  - `v5.1.narrative.failed-conversion.enthusiastic.summary.narrative.failed-conversion` | adapter-needed | exchange | canonical lineage: v5.narrative.failed-conversion.enthusiastic.001
  - Guard: Verified sustained meaningful lead and recorded final draw or verified loss for the leader. Do not equate an engine advantage with forced win.
  - Negative fixture: legacy-narrative.failed-conversion:negative

### Analytical

- **A clear advantage was lost later in the game.**
  - `v5.1.narrative.failed-conversion.analytical.summary.narrative.failed-conversion` | adapter-needed | exchange | canonical lineage: v5.narrative.failed-conversion.analytical.001
  - Guard: Verified sustained meaningful lead and recorded final draw or verified loss for the leader. Do not equate an engine advantage with forced win.
  - Negative fixture: legacy-narrative.failed-conversion:negative

### Uninterested

- **Advantage lost.**
  - `v5.1.narrative.failed-conversion.uninterested.summary.narrative.failed-conversion` | adapter-needed | exchange | canonical lineage: v5.narrative.failed-conversion.uninterested.001
  - Guard: Verified sustained meaningful lead and recorded final draw or verified loss for the leader. Do not equate an engine advantage with forced win.
  - Negative fixture: legacy-narrative.failed-conversion:negative

### Uninterested But Interested

- **The lead was there. It didn't last.**
  - `v5.1.narrative.failed-conversion.uninterested-but-interested.summary.narrative.failed-conversion` | adapter-needed | exchange | canonical lineage: v5.narrative.failed-conversion.uninterested-but-interested.001
  - Guard: Verified sustained meaningful lead and recorded final draw or verified loss for the leader. Do not equate an engine advantage with forced win.
  - Negative fixture: legacy-narrative.failed-conversion:negative

## narrative.reversal · turning-point · summary
**Scope:** engine-supported | **Claims:** turn | **Positive fixture:** legacy-narrative.reversal:positive

### Enthusiastic

- **What a turnaround! {current_event_clause}.**
  - `v5.1.narrative.reversal.enthusiastic.summary.narrative.reversal` | adapter-needed | exchange | canonical lineage: v5.narrative.reversal.enthusiastic.001
  - Guard: Matched consecutive evidence shows a significant change in which side is favoured. The clause specifies direction without leading chronology.
  - Negative fixture: legacy-narrative.reversal:negative

### Analytical

- **The lead changes hands here: {current_event_clause}.**
  - `v5.1.narrative.reversal.analytical.summary.narrative.reversal` | adapter-needed | exchange | canonical lineage: v5.narrative.reversal.analytical.001
  - Guard: Matched consecutive evidence shows a significant change in which side is favoured. The clause specifies direction without leading chronology.
  - Negative fixture: legacy-narrative.reversal:negative

### Uninterested

- **Lead reversed: {current_event_clause}.**
  - `v5.1.narrative.reversal.uninterested.summary.narrative.reversal` | adapter-needed | exchange | canonical lineage: v5.narrative.reversal.uninterested.001
  - Guard: Matched consecutive evidence shows a significant change in which side is favoured. The clause specifies direction without leading chronology.
  - Negative fixture: legacy-narrative.reversal:negative

### Uninterested But Interested

- **Well, the lead didn't last: {current_event_clause}.**
  - `v5.1.narrative.reversal.uninterested-but-interested.summary.narrative.reversal` | adapter-needed | exchange | canonical lineage: v5.narrative.reversal.uninterested-but-interested.001
  - Guard: Matched consecutive evidence shows a significant change in which side is favoured. The clause specifies direction without leading chronology.
  - Negative fixture: legacy-narrative.reversal:negative

## narrative.reversals · character · summary
**Scope:** engine-supported | **Claims:** character | **Positive fixture:** legacy-narrative.reversals:positive

### Enthusiastic

- **The lead kept changing hands!**
  - `v5.1.narrative.reversals.enthusiastic.summary.narrative.reversals` | adapter-needed | exchange | canonical lineage: v5.narrative.reversals.enthusiastic.001
  - Guard: At least two materially meaningful changes of lead in the recorded chronology. Do not identify pivotal SAN or imply anyone won.
  - Negative fixture: legacy-narrative.reversals:negative

### Analytical

- **Both sides held the advantage at different points.**
  - `v5.1.narrative.reversals.analytical.summary.narrative.reversals` | adapter-needed | exchange | canonical lineage: v5.narrative.reversals.analytical.001
  - Guard: At least two materially meaningful changes of lead in the recorded chronology. Do not identify pivotal SAN or imply anyone won.
  - Negative fixture: legacy-narrative.reversals:negative

### Uninterested

- **Several lead changes.**
  - `v5.1.narrative.reversals.uninterested.summary.narrative.reversals` | adapter-needed | exchange | canonical lineage: v5.narrative.reversals.uninterested.001
  - Guard: At least two materially meaningful changes of lead in the recorded chronology. Do not identify pivotal SAN or imply anyone won.
  - Negative fixture: legacy-narrative.reversals:negative

### Uninterested But Interested

- **The lead changed hands more than once.**
  - `v5.1.narrative.reversals.uninterested-but-interested.summary.narrative.reversals` | adapter-needed | exchange | canonical lineage: v5.narrative.reversals.uninterested-but-interested.001
  - Guard: At least two materially meaningful changes of lead in the recorded chronology. Do not identify pivotal SAN or imply anyone won.
  - Negative fixture: legacy-narrative.reversals:negative

## narrative.short-mate · closing · summary
**Scope:** verified | **Claims:** finish | **Positive fixture:** legacy-narrative.short-mate:positive

### Enthusiastic

- **A quick game ending in checkmate!**
  - `v5.1.narrative.short-mate.enthusiastic.summary.narrative.short-mate` | adapter-needed | exchange | canonical lineage: v5.narrative.short-mate.enthusiastic.001
  - Guard: The recorded game ends in verified on-board checkmate with a verified short length. Earlier missed mating forecasts are a different claim.
  - Negative fixture: legacy-narrative.short-mate:negative

### Analytical

- **This short game ends in checkmate.**
  - `v5.1.narrative.short-mate.analytical.summary.narrative.short-mate` | adapter-needed | exchange | canonical lineage: v5.narrative.short-mate.analytical.004
  - Guard: The recorded game ends in verified on-board checkmate with a verified short length. Earlier missed mating forecasts are a different claim.
  - Negative fixture: legacy-narrative.short-mate:negative

### Uninterested

- **Short game. Mate.**
  - `v5.1.narrative.short-mate.uninterested.summary.narrative.short-mate` | adapter-needed | exchange | canonical lineage: v5.narrative.short-mate.uninterested.004
  - Guard: The recorded game ends in verified on-board checkmate with a verified short length. Earlier missed mating forecasts are a different claim.
  - Negative fixture: legacy-narrative.short-mate:negative

### Uninterested But Interested

- **Well, that didn't take long to end in mate.**
  - `v5.1.narrative.short-mate.uninterested-but-interested.summary.narrative.short-mate` | adapter-needed | exchange | canonical lineage: v5.narrative.short-mate.uninterested-but-interested.003
  - Guard: The recorded game ends in verified on-board checkmate with a verified short length. Earlier missed mating forecasts are a different claim.
  - Negative fixture: legacy-narrative.short-mate:negative

## opening.identified · opening · ordinary
**Scope:** verified | **Claims:** name | **Positive fixture:** legacy-opening.identified:positive

### Enthusiastic

- **Here's the opening: {verified_observation_clause}.**
  - `v5.1.opening.identified.enthusiastic.ordinary.opening.identified` | adapter-needed | exchange | canonical lineage: v5.opening.identified.enthusiastic.001
  - Guard: Opening identification must be confirmed by known history or supported transposition. Project a concrete independently verified board feature for prose. Keep the name in the opening label.
  - Negative fixture: legacy-opening.identified:negative

### Analytical

- **{verified_observation_clause}.**
  - `v5.1.opening.identified.analytical.ordinary.opening.identified` | adapter-needed | exchange | canonical lineage: v5.opening.identified.analytical.001
  - Guard: Opening identification must be confirmed by known history or supported transposition. Project a concrete independently verified board feature for prose. Keep the name in the opening label.
  - Negative fixture: legacy-opening.identified:negative

### Uninterested

- **{verified_observation_clause}.**
  - `v5.1.opening.identified.uninterested.ordinary.opening.identified` | adapter-needed | exchange | canonical lineage: v5.opening.identified.uninterested.001
  - Guard: Opening identification must be confirmed by known history or supported transposition. Project a concrete independently verified board feature for prose. Keep the name in the opening label.
  - Negative fixture: legacy-opening.identified:negative

### Uninterested But Interested

- **Opening note: {verified_observation_clause}.**
  - `v5.1.opening.identified.uninterested-but-interested.ordinary.opening.identified` | adapter-needed | exchange | canonical lineage: v5.opening.identified.uninterested-but-interested.001
  - Guard: Opening identification must be confirmed by known history or supported transposition. Project a concrete independently verified board feature for prose. Keep the name in the opening label.
  - Negative fixture: legacy-opening.identified:negative

## opening.variation · opening · ordinary
**Scope:** verified | **Claims:** name | **Positive fixture:** legacy-opening.variation:positive

### Enthusiastic

- **Look at this opening line: {verified_observation_clause}.**
  - `v5.1.opening.variation.enthusiastic.ordinary.opening.variation` | adapter-needed | exchange | canonical lineage: v5.opening.variation.enthusiastic.001
  - Guard: Confirmed more specific opening branch, separate label. Coaching clause requires additionally verified position geometry and may not imply that the observed feature is exclusive to this branch.
  - Negative fixture: legacy-opening.variation:negative

### Analytical

- **In this opening line, {verified_observation_clause}.**
  - `v5.1.opening.variation.analytical.ordinary.opening.variation` | adapter-needed | exchange | canonical lineage: v5.opening.variation.analytical.001
  - Guard: Confirmed more specific opening branch, separate label. Coaching clause requires additionally verified position geometry and may not imply that the observed feature is exclusive to this branch.
  - Negative fixture: legacy-opening.variation:negative

### Uninterested

- **{verified_observation_clause}.**
  - `v5.1.opening.variation.uninterested.ordinary.opening.variation` | adapter-needed | exchange | canonical lineage: v5.opening.variation.uninterested.001
  - Guard: Confirmed more specific opening branch, separate label. Coaching clause requires additionally verified position geometry and may not imply that the observed feature is exclusive to this branch.
  - Negative fixture: legacy-opening.variation:negative

### Uninterested But Interested

- **One thing about this line: {verified_observation_clause}.**
  - `v5.1.opening.variation.uninterested-but-interested.ordinary.opening.variation` | adapter-needed | exchange | canonical lineage: v5.opening.variation.uninterested-but-interested.001
  - Guard: Confirmed more specific opening branch, separate label. Coaching clause requires additionally verified position geometry and may not imply that the observed feature is exclusive to this branch.
  - Negative fixture: legacy-opening.variation:negative

## position.central-control · primary · ordinary
**Scope:** geometric | **Claims:** new-central-coverage-or-occupation | **Positive fixture:** centre-ordinary:positive

### Enthusiastic

- **Centre: {verified_observation_clause}!**
  - `v5.1.position.central-control.enthusiastic.ordinary.position.central-control` | compatible | exchange | canonical lineage: v5.position.central-control.enthusiastic.001
  - Guard: The move changes verified central control. Phrase explains influence or protection and does not recast a friendly occupant as an enemy target.
  - Negative fixture: centre-ordinary:negative
- **Look at the middle of the board: {verified_observation_clause}.**
  - `v5.1.position.central-control.enthusiastic.ordinary.position.central-control.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The move changes verified central control. Phrase explains influence or protection and does not recast a friendly occupant as an enemy target.
  - Negative fixture: centre-ordinary:negative

### Analytical

- **{verified_observation_clause}.**
  - `v5.1.position.central-control.analytical.ordinary.position.central-control` | compatible | exchange | canonical lineage: v5.position.central-control.analytical.001
  - Guard: The move changes verified central control. Phrase explains influence or protection and does not recast a friendly occupant as an enemy target.
  - Negative fixture: centre-ordinary:negative
- **Notice the change in the centre: {verified_observation_clause}.**
  - `v5.1.position.central-control.analytical.ordinary.position.central-control.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The move changes verified central control. Phrase explains influence or protection and does not recast a friendly occupant as an enemy target.
  - Negative fixture: centre-ordinary:negative

### Uninterested

- **{verified_observation_clause}.**
  - `v5.1.position.central-control.uninterested.ordinary.position.central-control` | compatible | exchange | canonical lineage: v5.position.central-control.uninterested.001
  - Guard: The move changes verified central control. Phrase explains influence or protection and does not recast a friendly occupant as an enemy target.
  - Negative fixture: centre-ordinary:negative

### Uninterested But Interested

- **{verified_observation_clause}. Worth a look.**
  - `v5.1.position.central-control.uninterested-but-interested.ordinary.position.central-control` | compatible | exchange | canonical lineage: v5.position.central-control.uninterested-but-interested.001
  - Guard: The move changes verified central control. Phrase explains influence or protection and does not recast a friendly occupant as an enemy target.
  - Negative fixture: centre-ordinary:negative

## position.central-control · primary · ordinary
**Scope:** geometric | **Claims:** pawn-gains-central-attack | **Positive fixture:** c2-central-pawn-advance:positive

### Enthusiastic

- **{piece_np} now attacks a new central square!**
  - `v5.1.position.central-control.enthusiastic.ordinary.central-pawn-advance.c2-01` | adapter-needed | pending narrower route; do not import | canonical lineage: new editorial variant
  - Guard: Moved pawn newly attacks at least one of the four central squares; no promise of secure occupation, net control or positive grade. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-central-pawn-advance:negative
- **Look at {piece_np} reaching into the centre.**
  - `v5.1.position.central-control.enthusiastic.ordinary.central-pawn-advance.c2-02` | adapter-needed | pending narrower route; do not import | canonical lineage: new editorial variant
  - Guard: Moved pawn newly attacks at least one of the four central squares; no promise of secure occupation, net control or positive grade. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-central-pawn-advance:negative

### Analytical

- **{piece_np} gains an attack on a central square.**
  - `v5.1.position.central-control.analytical.ordinary.central-pawn-advance.c2-01` | adapter-needed | pending narrower route; do not import | canonical lineage: new editorial variant
  - Guard: Moved pawn newly attacks at least one of the four central squares; no promise of secure occupation, net control or positive grade. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-central-pawn-advance:negative
- **Moving {piece_np} adds a new central attack.**
  - `v5.1.position.central-control.analytical.ordinary.central-pawn-advance.c2-02` | adapter-needed | pending narrower route; do not import | canonical lineage: new editorial variant
  - Guard: Moved pawn newly attacks at least one of the four central squares; no promise of secure occupation, net control or positive grade. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-central-pawn-advance:negative

### Uninterested

- **{piece_np} covers a new central square.**
  - `v5.1.position.central-control.uninterested.ordinary.central-pawn-advance.c2-01` | adapter-needed | pending narrower route; do not import | canonical lineage: new editorial variant
  - Guard: Moved pawn newly attacks at least one of the four central squares; no promise of secure occupation, net control or positive grade. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-central-pawn-advance:negative
- **New central attack from {piece_np}.**
  - `v5.1.position.central-control.uninterested.ordinary.central-pawn-advance.c2-02` | adapter-needed | pending narrower route; do not import | canonical lineage: new editorial variant
  - Guard: Moved pawn newly attacks at least one of the four central squares; no promise of secure occupation, net control or positive grade. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-central-pawn-advance:negative

### Uninterested But Interested

- **{piece_np} has found something new to attack in the middle.**
  - `v5.1.position.central-control.uninterested-but-interested.ordinary.central-pawn-advance.c2-01` | adapter-needed | pending narrower route; do not import | canonical lineage: new editorial variant
  - Guard: Moved pawn newly attacks at least one of the four central squares; no promise of secure occupation, net control or positive grade. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-central-pawn-advance:negative
- **{piece_np} is doing a bit more in the centre now.**
  - `v5.1.position.central-control.uninterested-but-interested.ordinary.central-pawn-advance.c2-02` | adapter-needed | pending narrower route; do not import | canonical lineage: new editorial variant
  - Guard: Moved pawn newly attacks at least one of the four central squares; no promise of secure occupation, net control or positive grade. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-central-pawn-advance:negative

## position.development · primary · ordinary
**Scope:** geometric | **Claims:** friendly-pawn-clears-bishop-ray, new-bishop-access | **Positive fixture:** c2-bishop-ray-cleared:positive

### Enthusiastic

- **More room for {piece_np}!**
  - `v5.1.position.development.enthusiastic.ordinary.bishop-ray-cleared.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **Look! The pawn opens a diagonal for {piece_np}.**
  - `v5.1.position.development.enthusiastic.ordinary.bishop-ray-cleared.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **{piece_np} has more space along its diagonal now!**
  - `v5.1.position.development.enthusiastic.ordinary.bishop-ray-cleared.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **The pawn's out of the way for {piece_np}!**
  - `v5.1.position.development.enthusiastic.ordinary.bishop-ray-cleared.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative

### Analytical

- **The pawn move opens up {piece_np}.**
  - `v5.1.position.development.analytical.ordinary.bishop-ray-cleared.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **{piece_np} gains room on a diagonal when the pawn moves.**
  - `v5.1.position.development.analytical.ordinary.bishop-ray-cleared.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **Moving the pawn lets {piece_np} reach more squares.**
  - `v5.1.position.development.analytical.ordinary.bishop-ray-cleared.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **The pawn clears the way for {piece_np} along a diagonal.**
  - `v5.1.position.development.analytical.ordinary.bishop-ray-cleared.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative

### Uninterested

- **More room for {piece_np}.**
  - `v5.1.position.development.uninterested.ordinary.bishop-ray-cleared.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **Diagonal opened for {piece_np}.**
  - `v5.1.position.development.uninterested.ordinary.bishop-ray-cleared.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **Pawn clears the way for {piece_np}.**
  - `v5.1.position.development.uninterested.ordinary.bishop-ray-cleared.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **{piece_np} has more reach.**
  - `v5.1.position.development.uninterested.ordinary.bishop-ray-cleared.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative

### Uninterested But Interested

- **{piece_np} has a bit of breathing room now.**
  - `v5.1.position.development.uninterested-but-interested.ordinary.bishop-ray-cleared.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **The pawn's moved out of the way of {piece_np}.**
  - `v5.1.position.development.uninterested-but-interested.ordinary.bishop-ray-cleared.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **At least {piece_np} has more space along the diagonal.**
  - `v5.1.position.development.uninterested-but-interested.ordinary.bishop-ray-cleared.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative
- **{piece_np} finally has some room in that direction.**
  - `v5.1.position.development.uninterested-but-interested.ordinary.bishop-ray-cleared.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-bishop-ray-cleared:negative

## position.development · primary · ordinary
**Scope:** geometric | **Claims:** home-knight-developed, new-central-control | **Positive fixture:** c2-develop-knight:positive

### Enthusiastic

- **{piece_np} comes out with a new attack in the centre!**
  - `v5.1.position.development.enthusiastic.ordinary.develop-knight.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **Look at {piece_np} covering more of the centre!**
  - `v5.1.position.development.enthusiastic.ordinary.develop-knight.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **{piece_np} develops with a new central attack!**
  - `v5.1.position.development.enthusiastic.ordinary.develop-knight.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **{piece_np} is off its starting square and hitting the centre!**
  - `v5.1.position.development.enthusiastic.ordinary.develop-knight.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative

### Analytical

- **{piece_np} develops and attacks a new central square.**
  - `v5.1.position.development.analytical.ordinary.develop-knight.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **Bringing out {piece_np} adds a central attack.**
  - `v5.1.position.development.analytical.ordinary.develop-knight.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **{piece_np} leaves home and gains a new attack in the centre.**
  - `v5.1.position.development.analytical.ordinary.develop-knight.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **A new central square is covered by {piece_np} after development.**
  - `v5.1.position.development.analytical.ordinary.develop-knight.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative

### Uninterested

- **{piece_np} develops.**
  - `v5.1.position.development.uninterested.ordinary.develop-knight.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **{piece_np} now covers more of the centre.**
  - `v5.1.position.development.uninterested.ordinary.develop-knight.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **New central attack from {piece_np}.**
  - `v5.1.position.development.uninterested.ordinary.develop-knight.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **{piece_np} is out and attacking the centre.**
  - `v5.1.position.development.uninterested.ordinary.develop-knight.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative

### Uninterested But Interested

- **{piece_np} has left home and found something to attack in the centre.**
  - `v5.1.position.development.uninterested-but-interested.ordinary.develop-knight.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **At least {piece_np} has something new to do in the middle now.**
  - `v5.1.position.development.uninterested-but-interested.ordinary.develop-knight.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **{piece_np} is out, with a new central square to cover.**
  - `v5.1.position.development.uninterested-but-interested.ordinary.develop-knight.c2-03` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative
- **More influence in the centre from {piece_np}. That's useful to notice.**
  - `v5.1.position.development.uninterested-but-interested.ordinary.develop-knight.c3-04` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-develop-knight:negative

## position.development · primary · ordinary
**Scope:** geometric | **Claims:** new-bishop-diagonal | **Positive fixture:** comparative-12:positive

### Enthusiastic

- **The bishop has more room now!**
  - `v5.1.position.development.enthusiastic.ordinary.comparative-12` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Show the pawn move vacating a blocker on a friendly bishop's ray. Do not infer legal bishop moves or claim it was developed already.
  - Negative fixture: comparative-12:negative
- **That pawn move opens a diagonal for the bishop!**
  - `v5.1.position.development.enthusiastic.ordinary.comparative-12.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Show the pawn move vacating a blocker on a friendly bishop's ray. Do not infer legal bishop moves or claim it was developed already. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-12:negative

### Analytical

- **The pawn move opens the bishop's diagonal.**
  - `v5.1.position.development.analytical.ordinary.comparative-12` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Show the pawn move vacating a blocker on a friendly bishop's ray. Do not infer legal bishop moves or claim it was developed already.
  - Negative fixture: comparative-12:negative
- **Moving the pawn gives the bishop more space along its diagonal.**
  - `v5.1.position.development.analytical.ordinary.comparative-12.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Show the pawn move vacating a blocker on a friendly bishop's ray. Do not infer legal bishop moves or claim it was developed already. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-12:negative

### Uninterested

- **Bishop diagonal opened.**
  - `v5.1.position.development.uninterested.ordinary.comparative-12` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Show the pawn move vacating a blocker on a friendly bishop's ray. Do not infer legal bishop moves or claim it was developed already.
  - Negative fixture: comparative-12:negative
- **More room for the bishop.**
  - `v5.1.position.development.uninterested.ordinary.comparative-12.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Show the pawn move vacating a blocker on a friendly bishop's ray. Do not infer legal bishop moves or claim it was developed already. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-12:negative

### Uninterested But Interested

- **The pawn's out of the bishop's way now.**
  - `v5.1.position.development.uninterested-but-interested.ordinary.comparative-12` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Show the pawn move vacating a blocker on a friendly bishop's ray. Do not infer legal bishop moves or claim it was developed already.
  - Negative fixture: comparative-12:negative
- **The bishop has a bit more room to work with.**
  - `v5.1.position.development.uninterested-but-interested.ordinary.comparative-12.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Show the pawn move vacating a blocker on a friendly bishop's ray. Do not infer legal bishop moves or claim it was developed already. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: comparative-12:negative

## position.doubled-pawns · primary · ordinary
**Scope:** geometric | **Claims:** doubled-pawns | **Positive fixture:** legacy-position.doubled-pawns:positive

### Enthusiastic

- **Doubled pawns! They can't defend each other.**
  - `v5.1.position.doubled-pawns.enthusiastic.ordinary.position.doubled-pawns` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.enthusiastic.001
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help.
  - Negative fixture: legacy-position.doubled-pawns:negative
- **Look at the file. Both pawns are on it!**
  - `v5.1.position.doubled-pawns.enthusiastic.ordinary.position.doubled-pawns.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.enthusiastic.004
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-pawns:negative
- **Two pawns in a row, with no direct support between them.**
  - `v5.1.position.doubled-pawns.enthusiastic.ordinary.position.doubled-pawns.c2-02` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.enthusiastic.002, v5.position.doubled-pawns.enthusiastic.003
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-pawns:negative

### Analytical

- **The doubled pawns can't protect each other.**
  - `v5.1.position.doubled-pawns.analytical.ordinary.position.doubled-pawns` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.analytical.001
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help.
  - Negative fixture: legacy-position.doubled-pawns:negative
- **Two friendly pawns share a file, so neither can guard the other.**
  - `v5.1.position.doubled-pawns.analytical.ordinary.position.doubled-pawns.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.analytical.002, v5.position.doubled-pawns.analytical.004
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-pawns:negative
- **Doubled pawns aren't always weak, but they don't guard each other.**
  - `v5.1.position.doubled-pawns.analytical.ordinary.position.doubled-pawns.c2-02` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.analytical.003
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-pawns:negative

### Uninterested

- **Doubled pawns.**
  - `v5.1.position.doubled-pawns.uninterested.ordinary.position.doubled-pawns` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.uninterested.001
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help.
  - Negative fixture: legacy-position.doubled-pawns:negative
- **Same file, no mutual support.**
  - `v5.1.position.doubled-pawns.uninterested.ordinary.position.doubled-pawns.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.uninterested.002
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-pawns:negative
- **Two pawns, one file.**
  - `v5.1.position.doubled-pawns.uninterested.ordinary.position.doubled-pawns.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-pawns:negative

### Uninterested But Interested

- **Those pawns are in a queue, not guarding each other.**
  - `v5.1.position.doubled-pawns.uninterested-but-interested.ordinary.position.doubled-pawns` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.uninterested-but-interested.001
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help.
  - Negative fixture: legacy-position.doubled-pawns:negative
- **Not the usual pawn setup. Neither guards the other.**
  - `v5.1.position.doubled-pawns.uninterested-but-interested.ordinary.position.doubled-pawns.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.uninterested-but-interested.002, v5.position.doubled-pawns.uninterested-but-interested.004
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-pawns:negative
- **Doubled pawns. Doesn't mean they're doomed.**
  - `v5.1.position.doubled-pawns.uninterested-but-interested.ordinary.position.doubled-pawns.c2-02` | adapter-needed | exchange | canonical lineage: v5.position.doubled-pawns.uninterested-but-interested.003
  - Guard: Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-pawns:negative

## position.doubled-rooks · primary · ordinary
**Scope:** geometric | **Claims:** doubled-rooks | **Positive fixture:** legacy-position.doubled-rooks:positive

### Enthusiastic

- **Two rooks lined up! The rear one supports the front!**
  - `v5.1.position.doubled-rooks.enthusiastic.ordinary.position.doubled-rooks` | adapter-needed | exchange | canonical lineage: v5.position.doubled-rooks.enthusiastic.001
  - Guard: Two friendly rooks share the same usable file, and the rear rook geometrically supports the front. No promised invasion.
  - Negative fixture: legacy-position.doubled-rooks:negative
- **Look at the rook behind! It's guarding the front one.**
  - `v5.1.position.doubled-rooks.enthusiastic.ordinary.position.doubled-rooks.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two friendly rooks share the same usable file, and the rear rook geometrically supports the front. No promised invasion. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-rooks:negative

### Analytical

- **The rear rook supports the front rook on the same file.**
  - `v5.1.position.doubled-rooks.analytical.ordinary.position.doubled-rooks` | adapter-needed | exchange | canonical lineage: v5.position.doubled-rooks.analytical.001
  - Guard: Two friendly rooks share the same usable file, and the rear rook geometrically supports the front. No promised invasion.
  - Negative fixture: legacy-position.doubled-rooks:negative
- **The rooks are doubled on a clear line, with the rear one guarding the other.**
  - `v5.1.position.doubled-rooks.analytical.ordinary.position.doubled-rooks.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two friendly rooks share the same usable file, and the rear rook geometrically supports the front. No promised invasion. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-rooks:negative

### Uninterested

- **Doubled rooks.**
  - `v5.1.position.doubled-rooks.uninterested.ordinary.position.doubled-rooks` | adapter-needed | exchange | canonical lineage: v5.position.doubled-rooks.uninterested.001
  - Guard: Two friendly rooks share the same usable file, and the rear rook geometrically supports the front. No promised invasion.
  - Negative fixture: legacy-position.doubled-rooks:negative
- **Rear rook guards the front one.**
  - `v5.1.position.doubled-rooks.uninterested.ordinary.position.doubled-rooks.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two friendly rooks share the same usable file, and the rear rook geometrically supports the front. No promised invasion. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-rooks:negative

### Uninterested But Interested

- **The rooks have teamed up on one file.**
  - `v5.1.position.doubled-rooks.uninterested-but-interested.ordinary.position.doubled-rooks` | adapter-needed | exchange | canonical lineage: v5.position.doubled-rooks.uninterested-but-interested.001
  - Guard: Two friendly rooks share the same usable file, and the rear rook geometrically supports the front. No promised invasion.
  - Negative fixture: legacy-position.doubled-rooks:negative
- **At least the rook up front has backup.**
  - `v5.1.position.doubled-rooks.uninterested-but-interested.ordinary.position.doubled-rooks.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Two friendly rooks share the same usable file, and the rear rook geometrically supports the front. No promised invasion. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.doubled-rooks:negative

## position.hanging-pawns · primary · ordinary
**Scope:** geometric | **Claims:** hanging-pawns | **Positive fixture:** legacy-position.hanging-pawns:positive

### Enthusiastic

- **Those pawns have no friendly pawns on either outside file!**
  - `v5.1.position.hanging-pawns.enthusiastic.ordinary.position.hanging-pawns` | adapter-needed | exchange | canonical lineage: v5.position.hanging-pawns.enthusiastic.001
  - Guard: Two adjacent friendly pawns lack support from outside neighbouring files. Avoid assuming legal captures or imminent weakness.
  - Negative fixture: legacy-position.hanging-pawns:negative

### Analytical

- **The two adjacent pawns have no pawn support from outside their pair.**
  - `v5.1.position.hanging-pawns.analytical.ordinary.position.hanging-pawns` | adapter-needed | exchange | canonical lineage: v5.position.hanging-pawns.analytical.001
  - Guard: Two adjacent friendly pawns lack support from outside neighbouring files. Avoid assuming legal captures or imminent weakness.
  - Negative fixture: legacy-position.hanging-pawns:negative

### Uninterested

- **Two hanging pawns.**
  - `v5.1.position.hanging-pawns.uninterested.ordinary.position.hanging-pawns` | adapter-needed | exchange | canonical lineage: v5.position.hanging-pawns.uninterested.001
  - Guard: Two adjacent friendly pawns lack support from outside neighbouring files. Avoid assuming legal captures or imminent weakness.
  - Negative fixture: legacy-position.hanging-pawns:negative

### Uninterested But Interested

- **The pawns have each other nearby, but no outside pawn support.**
  - `v5.1.position.hanging-pawns.uninterested-but-interested.ordinary.position.hanging-pawns` | adapter-needed | exchange | canonical lineage: v5.position.hanging-pawns.uninterested-but-interested.001
  - Guard: Two adjacent friendly pawns lack support from outside neighbouring files. Avoid assuming legal captures or imminent weakness.
  - Negative fixture: legacy-position.hanging-pawns:negative

## position.isolated-pawn · primary · ordinary
**Scope:** geometric | **Claims:** isolated-pawn | **Positive fixture:** legacy-position.isolated-pawn:positive

### Enthusiastic

- **That's an isolated pawn: {piece_np} has no friendly pawns on either side!**
  - `v5.1.position.isolated-pawn.enthusiastic.ordinary.position.isolated-pawn` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.enthusiastic.001
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it.
  - Negative fixture: legacy-position.isolated-pawn:negative
- **Look for piece support for {piece_np}. There are no friendly pawns on the next files.**
  - `v5.1.position.isolated-pawn.enthusiastic.ordinary.position.isolated-pawn.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.enthusiastic.004
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.isolated-pawn:negative
- **No friendly pawn on either neighbouring file can help {piece_np}!**
  - `v5.1.position.isolated-pawn.enthusiastic.ordinary.position.isolated-pawn.c2-02` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.enthusiastic.002
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.isolated-pawn:negative

### Analytical

- **{piece_np} is isolated. No friendly pawns occupy either neighbouring file.**
  - `v5.1.position.isolated-pawn.analytical.ordinary.position.isolated-pawn` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.analytical.001
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it.
  - Negative fixture: legacy-position.isolated-pawn:negative
- **No neighbouring friendly pawns can defend {piece_np}.**
  - `v5.1.position.isolated-pawn.analytical.ordinary.position.isolated-pawn.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.analytical.004
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.isolated-pawn:negative
- **{piece_np} is an isolated pawn. Pieces can still guard it.**
  - `v5.1.position.isolated-pawn.analytical.ordinary.position.isolated-pawn.c2-02` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.analytical.002
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.isolated-pawn:negative

### Uninterested

- **Isolated pawn: {piece_np}.**
  - `v5.1.position.isolated-pawn.uninterested.ordinary.position.isolated-pawn` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.uninterested.001
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it.
  - Negative fixture: legacy-position.isolated-pawn:negative
- **{piece_np} has no friendly pawns on adjacent files.**
  - `v5.1.position.isolated-pawn.uninterested.ordinary.position.isolated-pawn.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.uninterested.002
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.isolated-pawn:negative
- **No neighbouring pawn support for {piece_np}.**
  - `v5.1.position.isolated-pawn.uninterested.ordinary.position.isolated-pawn.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.isolated-pawn:negative

### Uninterested But Interested

- **{piece_np} is on its own as far as pawn support goes.**
  - `v5.1.position.isolated-pawn.uninterested-but-interested.ordinary.position.isolated-pawn` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.uninterested-but-interested.001
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it.
  - Negative fixture: legacy-position.isolated-pawn:negative
- **No friendly pawns on either side of {piece_np}. It'll need pieces if it needs a guard.**
  - `v5.1.position.isolated-pawn.uninterested-but-interested.ordinary.position.isolated-pawn.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.uninterested-but-interested.004
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.isolated-pawn:negative
- **{piece_np} is isolated, not necessarily lost.**
  - `v5.1.position.isolated-pawn.uninterested-but-interested.ordinary.position.isolated-pawn.c2-02` | adapter-needed | exchange | canonical lineage: v5.position.isolated-pawn.uninterested-but-interested.002
  - Guard: No friendly pawn anywhere on either adjacent file. Other pieces may defend it. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.isolated-pawn:negative

## position.king-safety · primary · ordinary
**Scope:** geometric | **Claims:** king-safety | **Positive fixture:** legacy-position.king-safety:positive

### Enthusiastic

- **Look at the king: {verified_observation_clause}.**
  - `v5.1.position.king-safety.enthusiastic.ordinary.position.king-safety` | adapter-needed | exchange | canonical lineage: v5.position.king-safety.enthusiastic.001
  - Guard: Project a tested specific change in pawn cover, exposed ray, or king shelter. Never claim that the king is now safe, or that an attack will follow.
  - Negative fixture: legacy-position.king-safety:negative

### Analytical

- **{verified_observation_clause}.**
  - `v5.1.position.king-safety.analytical.ordinary.position.king-safety` | adapter-needed | exchange | canonical lineage: v5.position.king-safety.analytical.001
  - Guard: Project a tested specific change in pawn cover, exposed ray, or king shelter. Never claim that the king is now safe, or that an attack will follow.
  - Negative fixture: legacy-position.king-safety:negative

### Uninterested

- **{verified_observation_clause}.**
  - `v5.1.position.king-safety.uninterested.ordinary.position.king-safety` | adapter-needed | exchange | canonical lineage: v5.position.king-safety.uninterested.001
  - Guard: Project a tested specific change in pawn cover, exposed ray, or king shelter. Never claim that the king is now safe, or that an attack will follow.
  - Negative fixture: legacy-position.king-safety:negative

### Uninterested But Interested

- **Around the king, {verified_observation_clause}.**
  - `v5.1.position.king-safety.uninterested-but-interested.ordinary.position.king-safety` | adapter-needed | exchange | canonical lineage: v5.position.king-safety.uninterested-but-interested.001
  - Guard: Project a tested specific change in pawn cover, exposed ray, or king shelter. Never claim that the king is now safe, or that an attack will follow.
  - Negative fixture: legacy-position.king-safety:negative

## position.open-file · primary · ordinary
**Scope:** geometric | **Claims:** open-file | **Positive fixture:** legacy-position.open-file:positive

### Enthusiastic

- **An open file! No pawns in the way.**
  - `v5.1.position.open-file.enthusiastic.ordinary.position.open-file` | adapter-needed | exchange | canonical lineage: v5.position.open-file.enthusiastic.001
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional.
  - Negative fixture: legacy-position.open-file:negative
- **Look at that pawn-free file!**
  - `v5.1.position.open-file.enthusiastic.ordinary.position.open-file.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.open-file.enthusiastic.002, v5.position.open-file.enthusiastic.004
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.open-file:negative
- **That's an open file. See if a rook can use it.**
  - `v5.1.position.open-file.enthusiastic.ordinary.position.open-file.c2-02` | adapter-needed | exchange | canonical lineage: v5.position.open-file.enthusiastic.003
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.open-file:negative

### Analytical

- **No pawns occupy the file, so it's open.**
  - `v5.1.position.open-file.analytical.ordinary.position.open-file` | adapter-needed | exchange | canonical lineage: v5.position.open-file.analytical.001
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional.
  - Negative fixture: legacy-position.open-file:negative
- **An open file is one with no pawns from either side.**
  - `v5.1.position.open-file.analytical.ordinary.position.open-file.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.open-file.analytical.002, v5.position.open-file.analytical.004
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.open-file:negative
- **Look for a way to use this open file with a rook.**
  - `v5.1.position.open-file.analytical.ordinary.position.open-file.c2-02` | adapter-needed | exchange | canonical lineage: v5.position.open-file.analytical.003
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.open-file:negative

### Uninterested

- **Open file.**
  - `v5.1.position.open-file.uninterested.ordinary.position.open-file` | adapter-needed | exchange | canonical lineage: v5.position.open-file.uninterested.001
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional.
  - Negative fixture: legacy-position.open-file:negative
- **No pawns on that file.**
  - `v5.1.position.open-file.uninterested.ordinary.position.open-file.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.open-file.uninterested.002
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.open-file:negative
- **Pawn-free file.**
  - `v5.1.position.open-file.uninterested.ordinary.position.open-file.c2-02` | adapter-needed | exchange | canonical lineage: v5.position.open-file.uninterested.003
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.open-file:negative

### Uninterested But Interested

- **No pawns on that file. For once there's some room.**
  - `v5.1.position.open-file.uninterested-but-interested.ordinary.position.open-file` | adapter-needed | exchange | canonical lineage: v5.position.open-file.uninterested-but-interested.001
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional.
  - Negative fixture: legacy-position.open-file:negative
- **That's an open file. Worth checking what the rooks can do.**
  - `v5.1.position.open-file.uninterested-but-interested.ordinary.position.open-file.c2-01` | adapter-needed | exchange | canonical lineage: v5.position.open-file.uninterested-but-interested.003, v5.position.open-file.uninterested-but-interested.004
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.open-file:negative
- **The file's empty of pawns. Not much mystery there.**
  - `v5.1.position.open-file.uninterested-but-interested.ordinary.position.open-file.c2-02` | adapter-needed | exchange | canonical lineage: v5.position.open-file.uninterested-but-interested.002
  - Guard: No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.open-file:negative

## position.open-file · primary · ordinary
**Scope:** geometric | **Claims:** rook-enters-open-file, new-rook-access | **Positive fixture:** c2-rook-open-entry:positive

### Enthusiastic

- **Look at {piece_np} on the open file!**
  - `v5.1.position.open-file.enthusiastic.ordinary.rook-open-entry.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Rook moves onto a pawn-free file from another file and newly attacks at least one empty square along it; no safe invasion or strength assertion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-rook-open-entry:negative
- **More reach for {piece_np} on that open file!**
  - `v5.1.position.open-file.enthusiastic.ordinary.rook-open-entry.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Rook moves onto a pawn-free file from another file and newly attacks at least one empty square along it; no safe invasion or strength assertion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-rook-open-entry:negative

### Analytical

- **{piece_np} moves onto an open file and gains reach.**
  - `v5.1.position.open-file.analytical.ordinary.rook-open-entry.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Rook moves onto a pawn-free file from another file and newly attacks at least one empty square along it; no safe invasion or strength assertion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-rook-open-entry:negative
- **The open file gives {piece_np} more squares to work with.**
  - `v5.1.position.open-file.analytical.ordinary.rook-open-entry.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Rook moves onto a pawn-free file from another file and newly attacks at least one empty square along it; no safe invasion or strength assertion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-rook-open-entry:negative

### Uninterested

- **Open file for {piece_np}.**
  - `v5.1.position.open-file.uninterested.ordinary.rook-open-entry.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Rook moves onto a pawn-free file from another file and newly attacks at least one empty square along it; no safe invasion or strength assertion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-rook-open-entry:negative
- **{piece_np} gains room on the open file.**
  - `v5.1.position.open-file.uninterested.ordinary.rook-open-entry.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Rook moves onto a pawn-free file from another file and newly attacks at least one empty square along it; no safe invasion or strength assertion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-rook-open-entry:negative

### Uninterested But Interested

- **{piece_np} has found a file with fewer things in the way.**
  - `v5.1.position.open-file.uninterested-but-interested.ordinary.rook-open-entry.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Rook moves onto a pawn-free file from another file and newly attacks at least one empty square along it; no safe invasion or strength assertion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-rook-open-entry:negative
- **The open file actually gives {piece_np} more room here.**
  - `v5.1.position.open-file.uninterested-but-interested.ordinary.rook-open-entry.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Rook moves onto a pawn-free file from another file and newly attacks at least one empty square along it; no safe invasion or strength assertion. Candidate.2 new guarded route; do not activate.
  - Negative fixture: c2-rook-open-entry:negative

## position.outpost · primary · ordinary
**Scope:** geometric | **Claims:** outpost | **Positive fixture:** legacy-position.outpost:positive

### Enthusiastic

- **That's an outpost for {piece_np}! A pawn guards it and enemy pawns can't chase it off.**
  - `v5.1.position.outpost.enthusiastic.ordinary.position.outpost` | adapter-needed | exchange | canonical lineage: v5.position.outpost.enthusiastic.001
  - Guard: The exact piece occupies a pawn-supported square that cannot be challenged by a forward enemy pawn from a neighbouring file. Other pieces may trade it off.
  - Negative fixture: legacy-position.outpost:negative
- **Look at {piece_np} on that square! It's guarded and can't be chased by a pawn.**
  - `v5.1.position.outpost.enthusiastic.ordinary.position.outpost.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The exact piece occupies a pawn-supported square that cannot be challenged by a forward enemy pawn from a neighbouring file. Other pieces may trade it off. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.outpost:negative

### Analytical

- **{piece_np} sits on a pawn-supported square that enemy pawns can't challenge.**
  - `v5.1.position.outpost.analytical.ordinary.position.outpost` | adapter-needed | exchange | canonical lineage: v5.position.outpost.analytical.001
  - Guard: The exact piece occupies a pawn-supported square that cannot be challenged by a forward enemy pawn from a neighbouring file. Other pieces may trade it off.
  - Negative fixture: legacy-position.outpost:negative
- **A friendly pawn guards {piece_np} on its outpost. Enemy pieces can still challenge it.**
  - `v5.1.position.outpost.analytical.ordinary.position.outpost.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The exact piece occupies a pawn-supported square that cannot be challenged by a forward enemy pawn from a neighbouring file. Other pieces may trade it off. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.outpost:negative

### Uninterested

- **Outpost for {piece_np}.**
  - `v5.1.position.outpost.uninterested.ordinary.position.outpost` | adapter-needed | exchange | canonical lineage: v5.position.outpost.uninterested.001
  - Guard: The exact piece occupies a pawn-supported square that cannot be challenged by a forward enemy pawn from a neighbouring file. Other pieces may trade it off.
  - Negative fixture: legacy-position.outpost:negative
- **Enemy pawns can't chase {piece_np} from its supported square.**
  - `v5.1.position.outpost.uninterested.ordinary.position.outpost.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The exact piece occupies a pawn-supported square that cannot be challenged by a forward enemy pawn from a neighbouring file. Other pieces may trade it off. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.outpost:negative

### Uninterested But Interested

- **{piece_np} has found a spot enemy pawns can't chase it off.**
  - `v5.1.position.outpost.uninterested-but-interested.ordinary.position.outpost` | adapter-needed | exchange | canonical lineage: v5.position.outpost.uninterested-but-interested.001
  - Guard: The exact piece occupies a pawn-supported square that cannot be challenged by a forward enemy pawn from a neighbouring file. Other pieces may trade it off.
  - Negative fixture: legacy-position.outpost:negative
- **{piece_np} looks settled on that outpost. Pieces can still challenge it.**
  - `v5.1.position.outpost.uninterested-but-interested.ordinary.position.outpost.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The exact piece occupies a pawn-supported square that cannot be challenged by a forward enemy pawn from a neighbouring file. Other pieces may trade it off. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.outpost:negative

## position.pawn-chain · primary · ordinary
**Scope:** geometric | **Claims:** pawn-chain | **Positive fixture:** legacy-position.pawn-chain:positive

### Enthusiastic

- **Look at those pawns working together!**
  - `v5.1.position.pawn-chain.enthusiastic.ordinary.position.pawn-chain` | adapter-needed | exchange | canonical lineage: v5.position.pawn-chain.enthusiastic.001
  - Guard: Friendly pawns form a real diagonal chain. Say guard rather than guarantee a legal recapture.
  - Negative fixture: legacy-position.pawn-chain:negative
- **Pawn chain! One supports the next.**
  - `v5.1.position.pawn-chain.enthusiastic.ordinary.position.pawn-chain.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Friendly pawns form a real diagonal chain. Say guard rather than guarantee a legal recapture. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.pawn-chain:negative

### Analytical

- **The pawns support one another from behind along the diagonal.**
  - `v5.1.position.pawn-chain.analytical.ordinary.position.pawn-chain` | adapter-needed | exchange | canonical lineage: v5.position.pawn-chain.analytical.001
  - Guard: Friendly pawns form a real diagonal chain. Say guard rather than guarantee a legal recapture.
  - Negative fixture: legacy-position.pawn-chain:negative
- **The pawn chain gets its support from behind. Check the base.**
  - `v5.1.position.pawn-chain.analytical.ordinary.position.pawn-chain.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Friendly pawns form a real diagonal chain. Say guard rather than guarantee a legal recapture. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.pawn-chain:negative

### Uninterested

- **Pawn chain.**
  - `v5.1.position.pawn-chain.uninterested.ordinary.position.pawn-chain` | adapter-needed | exchange | canonical lineage: v5.position.pawn-chain.uninterested.001
  - Guard: Friendly pawns form a real diagonal chain. Say guard rather than guarantee a legal recapture.
  - Negative fixture: legacy-position.pawn-chain:negative
- **Diagonal pawn support.**
  - `v5.1.position.pawn-chain.uninterested.ordinary.position.pawn-chain.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Friendly pawns form a real diagonal chain. Say guard rather than guarantee a legal recapture. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.pawn-chain:negative

### Uninterested But Interested

- **The pawns are actually helping each other.**
  - `v5.1.position.pawn-chain.uninterested-but-interested.ordinary.position.pawn-chain` | adapter-needed | exchange | canonical lineage: v5.position.pawn-chain.uninterested-but-interested.001
  - Guard: Friendly pawns form a real diagonal chain. Say guard rather than guarantee a legal recapture.
  - Negative fixture: legacy-position.pawn-chain:negative
- **Follow that chain. The pawn at the base is worth checking.**
  - `v5.1.position.pawn-chain.uninterested-but-interested.ordinary.position.pawn-chain.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Friendly pawns form a real diagonal chain. Say guard rather than guarantee a legal recapture. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-position.pawn-chain:negative

## position.semi-open-file · primary · ordinary
**Scope:** geometric | **Claims:** semi-open-file | **Positive fixture:** legacy-position.semi-open-file:positive

### Enthusiastic

- **Half-open file! Only the other side's pawns are on it.**
  - `v5.1.position.semi-open-file.enthusiastic.ordinary.position.semi-open-file` | adapter-needed | exchange | canonical lineage: v5.position.semi-open-file.enthusiastic.001
  - Guard: Only opposing pawns are present on the relevant mover-relative file. Typed observation must identify the relevant side where necessary. No unobstructed route promise.
  - Negative fixture: legacy-position.semi-open-file:negative

### Analytical

- **The file has opposing pawns but no friendly pawns.**
  - `v5.1.position.semi-open-file.analytical.ordinary.position.semi-open-file` | adapter-needed | exchange | canonical lineage: v5.position.semi-open-file.analytical.001
  - Guard: Only opposing pawns are present on the relevant mover-relative file. Typed observation must identify the relevant side where necessary. No unobstructed route promise.
  - Negative fixture: legacy-position.semi-open-file:negative

### Uninterested

- **Half-open file.**
  - `v5.1.position.semi-open-file.uninterested.ordinary.position.semi-open-file` | adapter-needed | exchange | canonical lineage: v5.position.semi-open-file.uninterested.001
  - Guard: Only opposing pawns are present on the relevant mover-relative file. Typed observation must identify the relevant side where necessary. No unobstructed route promise.
  - Negative fixture: legacy-position.semi-open-file:negative

### Uninterested But Interested

- **One side's pawns are gone from that file. The other's aren't.**
  - `v5.1.position.semi-open-file.uninterested-but-interested.ordinary.position.semi-open-file` | adapter-needed | exchange | canonical lineage: v5.position.semi-open-file.uninterested-but-interested.001
  - Guard: Only opposing pawns are present on the relevant mover-relative file. Typed observation must identify the relevant side where necessary. No unobstructed route promise.
  - Negative fixture: legacy-position.semi-open-file:negative

## position.seventh-rank · primary · ordinary
**Scope:** geometric | **Claims:** seventh-rank | **Positive fixture:** legacy-position.seventh-rank:positive

### Enthusiastic

- **A rook on the seventh rank! Look for targets!**
  - `v5.1.position.seventh-rank.enthusiastic.ordinary.position.seventh-rank` | adapter-needed | exchange | canonical lineage: v5.position.seventh-rank.enthusiastic.001
  - Guard: The rook is verified on the penultimate rank relative to its colour. No attack on any particular pawn without proof.
  - Negative fixture: legacy-position.seventh-rank:negative

### Analytical

- **The rook is on the seventh rank, one row from the far edge.**
  - `v5.1.position.seventh-rank.analytical.ordinary.position.seventh-rank` | adapter-needed | exchange | canonical lineage: v5.position.seventh-rank.analytical.001
  - Guard: The rook is verified on the penultimate rank relative to its colour. No attack on any particular pawn without proof.
  - Negative fixture: legacy-position.seventh-rank:negative

### Uninterested

- **Rook on the seventh.**
  - `v5.1.position.seventh-rank.uninterested.ordinary.position.seventh-rank` | adapter-needed | exchange | canonical lineage: v5.position.seventh-rank.uninterested.001
  - Guard: The rook is verified on the penultimate rank relative to its colour. No attack on any particular pawn without proof.
  - Negative fixture: legacy-position.seventh-rank:negative

### Uninterested But Interested

- **That rook's a long way from home.**
  - `v5.1.position.seventh-rank.uninterested-but-interested.ordinary.position.seventh-rank` | adapter-needed | exchange | canonical lineage: v5.position.seventh-rank.uninterested-but-interested.001
  - Guard: The rook is verified on the penultimate rank relative to its colour. No attack on any particular pawn without proof.
  - Negative fixture: legacy-position.seventh-rank:negative

## promotion.connected-passers · primary · ordinary
**Scope:** geometric | **Claims:** connected-passers | **Positive fixture:** legacy-promotion.connected-passers:positive

### Enthusiastic

- **Two passed pawns next to each other!**
  - `v5.1.promotion.connected-passers.enthusiastic.ordinary.promotion.connected-passers` | adapter-needed | exchange | canonical lineage: v5.promotion.connected-passers.enthusiastic.001
  - Guard: Two friendly pawns are each passed and occupy adjacent files. Avoid claiming they currently defend each other or can both legally advance.
  - Negative fixture: legacy-promotion.connected-passers:negative

### Analytical

- **Both pawns are passed, on neighbouring files.**
  - `v5.1.promotion.connected-passers.analytical.ordinary.promotion.connected-passers` | adapter-needed | exchange | canonical lineage: v5.promotion.connected-passers.analytical.001
  - Guard: Two friendly pawns are each passed and occupy adjacent files. Avoid claiming they currently defend each other or can both legally advance.
  - Negative fixture: legacy-promotion.connected-passers:negative

### Uninterested

- **Connected passers.**
  - `v5.1.promotion.connected-passers.uninterested.ordinary.promotion.connected-passers` | adapter-needed | exchange | canonical lineage: v5.promotion.connected-passers.uninterested.001
  - Guard: Two friendly pawns are each passed and occupy adjacent files. Avoid claiming they currently defend each other or can both legally advance.
  - Negative fixture: legacy-promotion.connected-passers:negative

### Uninterested But Interested

- **Two passers. They're neighbours as well.**
  - `v5.1.promotion.connected-passers.uninterested-but-interested.ordinary.promotion.connected-passers` | adapter-needed | exchange | canonical lineage: v5.promotion.connected-passers.uninterested-but-interested.001
  - Guard: Two friendly pawns are each passed and occupy adjacent files. Avoid claiming they currently defend each other or can both legally advance.
  - Negative fixture: legacy-promotion.connected-passers:negative

## promotion.en-passant · primary · ordinary
**Scope:** legal | **Claims:** en-passant | **Positive fixture:** legacy-promotion.en-passant:positive

### Enthusiastic

- **En passant! Look where the pawn lands!**
  - `v5.1.promotion.en-passant.enthusiastic.ordinary.promotion.en-passant` | adapter-needed | exchange | canonical lineage: v5.promotion.en-passant.enthusiastic.001
  - Guard: The selected legal capture is en passant, confirmed by flags and replay. The removed pawn is adjacent to the capturer before the move and was the latest double-push.
  - Negative fixture: legacy-promotion.en-passant:negative

### Analytical

- **En passant: the pawn captures as if the opposing pawn had moved just one square.**
  - `v5.1.promotion.en-passant.analytical.ordinary.promotion.en-passant` | adapter-needed | exchange | canonical lineage: v5.promotion.en-passant.analytical.001
  - Guard: The selected legal capture is en passant, confirmed by flags and replay. The removed pawn is adjacent to the capturer before the move and was the latest double-push.
  - Negative fixture: legacy-promotion.en-passant:negative

### Uninterested

- **En passant.**
  - `v5.1.promotion.en-passant.uninterested.ordinary.promotion.en-passant` | adapter-needed | exchange | canonical lineage: v5.promotion.en-passant.uninterested.001
  - Guard: The selected legal capture is en passant, confirmed by flags and replay. The removed pawn is adjacent to the capturer before the move and was the latest double-push.
  - Negative fixture: legacy-promotion.en-passant:negative

### Uninterested But Interested

- **Two squares forward didn't save that pawn from en passant.**
  - `v5.1.promotion.en-passant.uninterested-but-interested.ordinary.promotion.en-passant` | adapter-needed | exchange | canonical lineage: v5.promotion.en-passant.uninterested-but-interested.001
  - Guard: The selected legal capture is en passant, confirmed by flags and replay. The removed pawn is adjacent to the capturer before the move and was the latest double-push.
  - Negative fixture: legacy-promotion.en-passant:negative

## promotion.passed-pawn · primary · ordinary
**Scope:** geometric | **Claims:** passed-pawn-on-board | **Positive fixture:** passer-ordinary:positive

### Enthusiastic

- **{verified_observation_clause}!**
  - `v5.1.promotion.passed-pawn.enthusiastic.ordinary.promotion.passed-pawn` | compatible | exchange | canonical lineage: v5.promotion.passed-pawn.enthusiastic.001
  - Guard: The pawn has no opposing pawn ahead on its own or either adjacent file. Other defending pieces may still stop it.
  - Negative fixture: passer-ordinary:negative
- **Look ahead: {verified_observation_clause}.**
  - `v5.1.promotion.passed-pawn.enthusiastic.ordinary.promotion.passed-pawn.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The pawn has no opposing pawn ahead on its own or either adjacent file. Other defending pieces may still stop it.
  - Negative fixture: passer-ordinary:negative

### Analytical

- **{verified_observation_clause}. Pieces can still stop it.**
  - `v5.1.promotion.passed-pawn.analytical.ordinary.promotion.passed-pawn` | compatible | exchange | canonical lineage: v5.promotion.passed-pawn.analytical.001
  - Guard: The pawn has no opposing pawn ahead on its own or either adjacent file. Other defending pieces may still stop it.
  - Negative fixture: passer-ordinary:negative
- **{verified_observation_clause}. Check what can block it.**
  - `v5.1.promotion.passed-pawn.analytical.ordinary.promotion.passed-pawn.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The pawn has no opposing pawn ahead on its own or either adjacent file. Other defending pieces may still stop it.
  - Negative fixture: passer-ordinary:negative

### Uninterested

- **{verified_observation_clause}.**
  - `v5.1.promotion.passed-pawn.uninterested.ordinary.promotion.passed-pawn` | compatible | exchange | canonical lineage: v5.promotion.passed-pawn.uninterested.001
  - Guard: The pawn has no opposing pawn ahead on its own or either adjacent file. Other defending pieces may still stop it.
  - Negative fixture: passer-ordinary:negative
- **Passer update: {verified_observation_clause}.**
  - `v5.1.promotion.passed-pawn.uninterested.ordinary.promotion.passed-pawn.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The pawn has no opposing pawn ahead on its own or either adjacent file. Other defending pieces may still stop it.
  - Negative fixture: passer-ordinary:negative

### Uninterested But Interested

- **{verified_observation_clause}. Keep an eye on that one.**
  - `v5.1.promotion.passed-pawn.uninterested-but-interested.ordinary.promotion.passed-pawn` | compatible | exchange | canonical lineage: v5.promotion.passed-pawn.uninterested-but-interested.001
  - Guard: The pawn has no opposing pawn ahead on its own or either adjacent file. Other defending pieces may still stop it.
  - Negative fixture: passer-ordinary:negative
- **{verified_observation_clause}. The pieces still get a say.**
  - `v5.1.promotion.passed-pawn.uninterested-but-interested.ordinary.promotion.passed-pawn.c3-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The pawn has no opposing pawn ahead on its own or either adjacent file. Other defending pieces may still stop it.
  - Negative fixture: passer-ordinary:negative

## promotion.promotion · primary · ordinary
**Scope:** legal | **Claims:** promotion | **Positive fixture:** legacy-promotion.promotion:positive

### Enthusiastic

- **Promotion!**
  - `v5.1.promotion.promotion.enthusiastic.ordinary.promotion.promotion` | adapter-needed | exchange | canonical lineage: v5.promotion.promotion.enthusiastic.001
  - Guard: Actual legal promotion. Prepared for any chosen role, including a capture on the promotion square. No claim the promotion won the game.
  - Negative fixture: legacy-promotion.promotion:negative
- **The pawn made it!**
  - `v5.1.promotion.promotion.enthusiastic.ordinary.promotion.promotion.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual legal promotion. Prepared for any chosen role, including a capture on the promotion square. No claim the promotion won the game.
  - Negative fixture: legacy-promotion.promotion:negative

### Analytical

- **The pawn reaches the last rank and promotes.**
  - `v5.1.promotion.promotion.analytical.ordinary.promotion.promotion` | adapter-needed | exchange | canonical lineage: v5.promotion.promotion.analytical.001
  - Guard: Actual legal promotion. Prepared for any chosen role, including a capture on the promotion square. No claim the promotion won the game.
  - Negative fixture: legacy-promotion.promotion:negative
- **The pawn changes into another piece on the last rank.**
  - `v5.1.promotion.promotion.analytical.ordinary.promotion.promotion.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual legal promotion. Prepared for any chosen role, including a capture on the promotion square. No claim the promotion won the game.
  - Negative fixture: legacy-promotion.promotion:negative

### Uninterested

- **Promoted.**
  - `v5.1.promotion.promotion.uninterested.ordinary.promotion.promotion` | adapter-needed | exchange | canonical lineage: v5.promotion.promotion.uninterested.001
  - Guard: Actual legal promotion. Prepared for any chosen role, including a capture on the promotion square. No claim the promotion won the game.
  - Negative fixture: legacy-promotion.promotion:negative
- **Pawn through.**
  - `v5.1.promotion.promotion.uninterested.ordinary.promotion.promotion.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual legal promotion. Prepared for any chosen role, including a capture on the promotion square. No claim the promotion won the game.
  - Negative fixture: legacy-promotion.promotion:negative

### Uninterested But Interested

- **Well, that pawn made it all the way.**
  - `v5.1.promotion.promotion.uninterested-but-interested.ordinary.promotion.promotion` | adapter-needed | exchange | canonical lineage: v5.promotion.promotion.uninterested-but-interested.001
  - Guard: Actual legal promotion. Prepared for any chosen role, including a capture on the promotion square. No claim the promotion won the game.
  - Negative fixture: legacy-promotion.promotion:negative
- **No longer a pawn.**
  - `v5.1.promotion.promotion.uninterested-but-interested.ordinary.promotion.promotion.c3-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Actual legal promotion. Prepared for any chosen role, including a capture on the promotion square. No claim the promotion won the game.
  - Negative fixture: legacy-promotion.promotion:negative

## promotion.protected-passer · primary · ordinary
**Scope:** geometric | **Claims:** protected-passer | **Positive fixture:** legacy-promotion.protected-passer:positive

### Enthusiastic

- **Passed and protected! {piece_np} has a pawn guarding it.**
  - `v5.1.promotion.protected-passer.enthusiastic.ordinary.promotion.protected-passer` | adapter-needed | exchange | canonical lineage: v5.promotion.protected-passer.enthusiastic.001
  - Guard: Exact passer geometry and friendly pawn guard on the current board. Do not imply a legal recapture by a pinned pawn.
  - Negative fixture: legacy-promotion.protected-passer:negative

### Analytical

- **{piece_np} is a passed pawn with support from another pawn.**
  - `v5.1.promotion.protected-passer.analytical.ordinary.promotion.protected-passer` | adapter-needed | exchange | canonical lineage: v5.promotion.protected-passer.analytical.001
  - Guard: Exact passer geometry and friendly pawn guard on the current board. Do not imply a legal recapture by a pinned pawn.
  - Negative fixture: legacy-promotion.protected-passer:negative

### Uninterested

- **Protected passer: {piece_np}.**
  - `v5.1.promotion.protected-passer.uninterested.ordinary.promotion.protected-passer` | adapter-needed | exchange | canonical lineage: v5.promotion.protected-passer.uninterested.001
  - Guard: Exact passer geometry and friendly pawn guard on the current board. Do not imply a legal recapture by a pinned pawn.
  - Negative fixture: legacy-promotion.protected-passer:negative

### Uninterested But Interested

- **{piece_np} has got a pawn watching its back.**
  - `v5.1.promotion.protected-passer.uninterested-but-interested.ordinary.promotion.protected-passer` | adapter-needed | exchange | canonical lineage: v5.promotion.protected-passer.uninterested-but-interested.001
  - Guard: Exact passer geometry and friendly pawn guard on the current board. Do not imply a legal recapture by a pinned pawn.
  - Negative fixture: legacy-promotion.protected-passer:negative

## promotion.underpromotion · primary · ordinary
**Scope:** legal | **Claims:** underpromotion | **Positive fixture:** legacy-promotion.underpromotion:positive

### Enthusiastic

- **Not a queen this time!**
  - `v5.1.promotion.underpromotion.enthusiastic.ordinary.promotion.underpromotion` | adapter-needed | exchange | canonical lineage: v5.promotion.underpromotion.enthusiastic.001
  - Guard: Actual legal promotion to rook, bishop or knight. Do not claim the choice necessary or superior without separate evidence.
  - Negative fixture: legacy-promotion.underpromotion:negative

### Analytical

- **The pawn promotes to {piece_np} instead of a queen.**
  - `v5.1.promotion.underpromotion.analytical.ordinary.promotion.underpromotion` | adapter-needed | exchange | canonical lineage: v5.promotion.underpromotion.analytical.001
  - Guard: Actual legal promotion to rook, bishop or knight. Do not claim the choice necessary or superior without separate evidence.
  - Negative fixture: legacy-promotion.underpromotion:negative

### Uninterested

- **Promoted to {piece_np}.**
  - `v5.1.promotion.underpromotion.uninterested.ordinary.promotion.underpromotion` | adapter-needed | exchange | canonical lineage: v5.promotion.underpromotion.uninterested.001
  - Guard: Actual legal promotion to rook, bishop or knight. Do not claim the choice necessary or superior without separate evidence.
  - Negative fixture: legacy-promotion.underpromotion:negative

### Uninterested But Interested

- **{piece_np} it is. No queen this time.**
  - `v5.1.promotion.underpromotion.uninterested-but-interested.ordinary.promotion.underpromotion` | adapter-needed | exchange | canonical lineage: v5.promotion.underpromotion.uninterested-but-interested.001
  - Guard: Actual legal promotion to rook, bishop or knight. Do not claim the choice necessary or superior without separate evidence.
  - Negative fixture: legacy-promotion.underpromotion:negative

## tactical.absolute-pin · primary · ordinary
**Scope:** legal | **Claims:** absolute-pin | **Positive fixture:** legacy-tactical.absolute-pin:positive

### Enthusiastic

- **Look at that pin! {piece_np} can't leave the line.**
  - `v5.1.tactical.absolute-pin.enthusiastic.ordinary.tactical.absolute-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.absolute-pin.enthusiastic.001, v5.tactical.absolute-pin.enthusiastic.003
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal.
  - Negative fixture: legacy-tactical.absolute-pin:negative
- **The king is right behind {piece_np}. That's a serious pin!**
  - `v5.1.tactical.absolute-pin.enthusiastic.ordinary.tactical.absolute-pin.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.absolute-pin:negative
- **{piece_np} has to stay on that line to shield the king!**
  - `v5.1.tactical.absolute-pin.enthusiastic.ordinary.tactical.absolute-pin.c2-02` | adapter-needed | exchange | canonical lineage: v5.tactical.absolute-pin.enthusiastic.002, v5.tactical.absolute-pin.enthusiastic.005
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.absolute-pin:negative

### Analytical

- **{piece_np} is pinned to its king.**
  - `v5.1.tactical.absolute-pin.analytical.ordinary.tactical.absolute-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.absolute-pin.analytical.001, v5.tactical.absolute-pin.analytical.005
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal.
  - Negative fixture: legacy-tactical.absolute-pin:negative
- **Moving {piece_np} off the line would put its king in check.**
  - `v5.1.tactical.absolute-pin.analytical.ordinary.tactical.absolute-pin.c2-01` | adapter-needed | exchange | canonical lineage: v5.tactical.absolute-pin.analytical.002, v5.tactical.absolute-pin.analytical.003
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.absolute-pin:negative
- **The king behind {piece_np} makes it illegal to move off the line.**
  - `v5.1.tactical.absolute-pin.analytical.ordinary.tactical.absolute-pin.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.absolute-pin:negative

### Uninterested

- **{piece_np} is pinned to its king.**
  - `v5.1.tactical.absolute-pin.uninterested.ordinary.tactical.absolute-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.absolute-pin.uninterested.001, v5.tactical.absolute-pin.uninterested.002, v5.tactical.absolute-pin.uninterested.003
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal.
  - Negative fixture: legacy-tactical.absolute-pin:negative
- **{piece_np} can't leave the line.**
  - `v5.1.tactical.absolute-pin.uninterested.ordinary.tactical.absolute-pin.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.absolute-pin:negative
- **Moving {piece_np} off the line exposes check.**
  - `v5.1.tactical.absolute-pin.uninterested.ordinary.tactical.absolute-pin.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.absolute-pin:negative

### Uninterested But Interested

- **{piece_np} isn't going anywhere off that line. The king's behind it.**
  - `v5.1.tactical.absolute-pin.uninterested-but-interested.ordinary.tactical.absolute-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.absolute-pin.uninterested-but-interested.001, v5.tactical.absolute-pin.uninterested-but-interested.002, v5.tactical.absolute-pin.uninterested-but-interested.003, v5.tactical.absolute-pin.uninterested-but-interested.005
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal.
  - Negative fixture: legacy-tactical.absolute-pin:negative
- **{piece_np} has a king to worry about.**
  - `v5.1.tactical.absolute-pin.uninterested-but-interested.ordinary.tactical.absolute-pin.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.absolute-pin:negative
- **That's a pin with no option to leave the line for {piece_np}.**
  - `v5.1.tactical.absolute-pin.uninterested-but-interested.ordinary.tactical.absolute-pin.c2-02` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.absolute-pin:negative

## tactical.battery · primary · ordinary
**Scope:** geometric | **Claims:** battery | **Positive fixture:** legacy-tactical.battery:positive

### Enthusiastic

- **Two pieces lined up to attack along the same line!**
  - `v5.1.tactical.battery.enthusiastic.ordinary.tactical.battery` | adapter-needed | exchange | canonical lineage: v5.tactical.battery.enthusiastic.001
  - Guard: Two compatible friendly sliders line up along a shared usable ray. No assertion that a particular capture or doubling of attack is legal.
  - Negative fixture: legacy-tactical.battery:negative

### Analytical

- **The two long-range pieces share an attacking line. Moving the front piece may open the way for the other.**
  - `v5.1.tactical.battery.analytical.ordinary.tactical.battery` | adapter-needed | exchange | canonical lineage: v5.tactical.battery.analytical.001
  - Guard: Two compatible friendly sliders line up along a shared usable ray. No assertion that a particular capture or doubling of attack is legal.
  - Negative fixture: legacy-tactical.battery:negative

### Uninterested

- **Two pieces lined up.**
  - `v5.1.tactical.battery.uninterested.ordinary.tactical.battery` | adapter-needed | exchange | canonical lineage: v5.tactical.battery.uninterested.001
  - Guard: Two compatible friendly sliders line up along a shared usable ray. No assertion that a particular capture or doubling of attack is legal.
  - Negative fixture: legacy-tactical.battery:negative

### Uninterested But Interested

- **Keep an eye on the piece behind. It's lined up too.**
  - `v5.1.tactical.battery.uninterested-but-interested.ordinary.tactical.battery` | adapter-needed | exchange | canonical lineage: v5.tactical.battery.uninterested-but-interested.001
  - Guard: Two compatible friendly sliders line up along a shared usable ray. No assertion that a particular capture or doubling of attack is legal.
  - Negative fixture: legacy-tactical.battery:negative

## tactical.break-pin · primary · ordinary
**Scope:** legal | **Claims:** pin-break | **Positive fixture:** legacy-tactical.break-pin:positive

### Enthusiastic

- **The pin on {piece_np} is gone!**
  - `v5.1.tactical.break-pin.enthusiastic.ordinary.tactical.break-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.break-pin.enthusiastic.p4-001
  - Guard: The formerly pinned piece remains on the board and could now legally leave the original line without exposing its own king. Verify the change on the exact board.
  - Negative fixture: legacy-tactical.break-pin:negative

### Analytical

- **{piece_np} can now leave the old line without exposing its king.**
  - `v5.1.tactical.break-pin.analytical.ordinary.tactical.break-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.break-pin.analytical.p4-001
  - Guard: The formerly pinned piece remains on the board and could now legally leave the original line without exposing its own king. Verify the change on the exact board.
  - Negative fixture: legacy-tactical.break-pin:negative

### Uninterested

- **{piece_np} is no longer pinned.**
  - `v5.1.tactical.break-pin.uninterested.ordinary.tactical.break-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.break-pin.uninterested.p4-001
  - Guard: The formerly pinned piece remains on the board and could now legally leave the original line without exposing its own king. Verify the change on the exact board.
  - Negative fixture: legacy-tactical.break-pin:negative

### Uninterested But Interested

- **{piece_np} can finally leave that line.**
  - `v5.1.tactical.break-pin.uninterested-but-interested.ordinary.tactical.break-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.break-pin.uninterested-but-interested.p4-001
  - Guard: The formerly pinned piece remains on the board and could now legally leave the original line without exposing its own king. Verify the change on the exact board.
  - Negative fixture: legacy-tactical.break-pin:negative

## tactical.countercheck · primary · ordinary
**Scope:** legal | **Claims:** countercheck | **Positive fixture:** legacy-tactical.countercheck:positive

### Enthusiastic

- **Check for check!**
  - `v5.1.tactical.countercheck.enthusiastic.ordinary.tactical.countercheck` | adapter-needed | exchange | canonical lineage: v5.tactical.countercheck.enthusiastic.001
  - Guard: The mover was in check, legally answers it, and gives check to the other side by the same move.
  - Negative fixture: legacy-tactical.countercheck:negative

### Analytical

- **The move gets out of check and gives check in return.**
  - `v5.1.tactical.countercheck.analytical.ordinary.tactical.countercheck` | adapter-needed | exchange | canonical lineage: v5.tactical.countercheck.analytical.002
  - Guard: The mover was in check, legally answers it, and gives check to the other side by the same move.
  - Negative fixture: legacy-tactical.countercheck:negative

### Uninterested

- **Countercheck.**
  - `v5.1.tactical.countercheck.uninterested.ordinary.tactical.countercheck` | adapter-needed | exchange | canonical lineage: v5.tactical.countercheck.uninterested.001
  - Guard: The mover was in check, legally answers it, and gives check to the other side by the same move.
  - Negative fixture: legacy-tactical.countercheck:negative

### Uninterested But Interested

- **That's one way to answer a check: give one back.**
  - `v5.1.tactical.countercheck.uninterested-but-interested.ordinary.tactical.countercheck` | adapter-needed | exchange | canonical lineage: v5.tactical.countercheck.uninterested-but-interested.001
  - Guard: The mover was in check, legally answers it, and gives check to the other side by the same move.
  - Negative fixture: legacy-tactical.countercheck:negative

## tactical.decoy · primary · explain-prose
**Scope:** conditional | **Claims:** decoy | **Positive fixture:** legacy-review-decoy:positive

### Enthusiastic

- **If the defender takes, look what opens up: {conditional_payoff_clause}.**
  - `v5.1.tactical.decoy.enthusiastic.explain-prose.review-decoy` | adapter-needed | exchange | canonical lineage: v5.tactical.decoy.enthusiastic.p4-001
  - Guard: The demonstrated capture or response pulls a piece away from its verified role. The branch must establish what becomes possible; do not imply it has to take.
  - Negative fixture: legacy-review-decoy:negative

### Analytical

- **In this line, taking pulls the defender away. {conditional_payoff_clause}.**
  - `v5.1.tactical.decoy.analytical.explain-prose.review-decoy` | adapter-needed | exchange | canonical lineage: v5.tactical.decoy.analytical.p4-001
  - Guard: The demonstrated capture or response pulls a piece away from its verified role. The branch must establish what becomes possible; do not imply it has to take.
  - Negative fixture: legacy-review-decoy:negative

### Uninterested

- **If it takes, {conditional_payoff_clause}.**
  - `v5.1.tactical.decoy.uninterested.explain-prose.review-decoy` | adapter-needed | exchange | canonical lineage: v5.tactical.decoy.uninterested.p4-001
  - Guard: The demonstrated capture or response pulls a piece away from its verified role. The branch must establish what becomes possible; do not imply it has to take.
  - Negative fixture: legacy-review-decoy:negative

### Uninterested But Interested

- **There's a catch to taking in this line: {conditional_payoff_clause}.**
  - `v5.1.tactical.decoy.uninterested-but-interested.explain-prose.review-decoy` | adapter-needed | exchange | canonical lineage: v5.tactical.decoy.uninterested-but-interested.p4-006
  - Guard: The demonstrated capture or response pulls a piece away from its verified role. The branch must establish what becomes possible; do not imply it has to take.
  - Negative fixture: legacy-review-decoy:negative

## tactical.deflection · primary · explain-prose
**Scope:** conditional | **Claims:** deflection | **Positive fixture:** legacy-deflection:positive

### Enthusiastic

- **Look what happens if the defender moves: {conditional_payoff_clause}.**
  - `v5.1.tactical.deflection.enthusiastic.explain-prose.deflection` | adapter-needed | exchange | canonical lineage: v5.tactical.deflection.enthusiastic.001
  - Guard: An illustrated legal reply moves a piece away from a verified defensive duty. Verify the named consequence on that same branch.
  - Negative fixture: legacy-deflection:negative

### Analytical

- **If the defender leaves in this line, {conditional_payoff_clause}.**
  - `v5.1.tactical.deflection.analytical.explain-prose.deflection` | adapter-needed | exchange | canonical lineage: v5.tactical.deflection.analytical.001
  - Guard: An illustrated legal reply moves a piece away from a verified defensive duty. Verify the named consequence on that same branch.
  - Negative fixture: legacy-deflection:negative

### Uninterested

- **If it moves, {conditional_payoff_clause}.**
  - `v5.1.tactical.deflection.uninterested.explain-prose.deflection` | adapter-needed | exchange | canonical lineage: v5.tactical.deflection.uninterested.001
  - Guard: An illustrated legal reply moves a piece away from a verified defensive duty. Verify the named consequence on that same branch.
  - Negative fixture: legacy-deflection:negative

### Uninterested But Interested

- **The defender has somewhere else to be. In that case, {conditional_payoff_clause}.**
  - `v5.1.tactical.deflection.uninterested-but-interested.explain-prose.deflection` | adapter-needed | exchange | canonical lineage: v5.tactical.deflection.uninterested-but-interested.001
  - Guard: An illustrated legal reply moves a piece away from a verified defensive duty. Verify the named consequence on that same branch.
  - Negative fixture: legacy-deflection:negative

## tactical.discovered-attack · primary · ordinary
**Scope:** geometric | **Claims:** ray | **Positive fixture:** legacy-recorded:positive

### Enthusiastic

- **There's a new attack on {target_np}! The blocker moved!**
  - `v5.1.tactical.discovered-attack.enthusiastic.ordinary.recorded` | adapter-needed | exchange | canonical lineage: v5.tactical.discovered-attack.enthusiastic.006
  - Guard: The mover vacates an actual blocker square and exposes a previously blocked attack by a distinct friendly piece against the named enemy target.
  - Negative fixture: legacy-recorded:negative

### Analytical

- **Moving the blocker lets {attacker_np} attack {target_np}.**
  - `v5.1.tactical.discovered-attack.analytical.ordinary.recorded` | adapter-needed | exchange | canonical lineage: v5.tactical.discovered-attack.analytical.003
  - Guard: The mover vacates an actual blocker square and exposes a previously blocked attack by a distinct friendly piece against the named enemy target.
  - Negative fixture: legacy-recorded:negative

### Uninterested

- **New attack on {target_np}.**
  - `v5.1.tactical.discovered-attack.uninterested.ordinary.recorded` | adapter-needed | exchange | canonical lineage: v5.tactical.discovered-attack.uninterested.001
  - Guard: The mover vacates an actual blocker square and exposes a previously blocked attack by a distinct friendly piece against the named enemy target.
  - Negative fixture: legacy-recorded:negative

### Uninterested But Interested

- **Look behind the move: {attacker_np} now attacks {target_np}.**
  - `v5.1.tactical.discovered-attack.uninterested-but-interested.ordinary.recorded` | adapter-needed | exchange | canonical lineage: v5.tactical.discovered-attack.uninterested-but-interested.001
  - Guard: The mover vacates an actual blocker square and exposes a previously blocked attack by a distinct friendly piece against the named enemy target.
  - Negative fixture: legacy-recorded:negative

## tactical.discovered-check · primary · ordinary
**Scope:** legal | **Claims:** discovered-check | **Positive fixture:** legacy-tactical.discovered-check:positive

### Enthusiastic

- **Discovered check! {attacker_np} gives check through the gap!**
  - `v5.1.tactical.discovered-check.enthusiastic.ordinary.tactical.discovered-check` | adapter-needed | exchange | canonical lineage: v5.tactical.discovered-check.enthusiastic.001, v5.tactical.discovered-check.enthusiastic.002, v5.tactical.discovered-check.enthusiastic.003, v5.tactical.discovered-check.enthusiastic.005
  - Guard: The moved piece leaves the checking ray and a different friendly piece gives check. State the checking piece only if it is identified.
  - Negative fixture: legacy-tactical.discovered-check:negative

### Analytical

- **The moved piece opens the line for {attacker_np} to give check.**
  - `v5.1.tactical.discovered-check.analytical.ordinary.tactical.discovered-check` | adapter-needed | exchange | canonical lineage: v5.tactical.discovered-check.analytical.001, v5.tactical.discovered-check.analytical.002, v5.tactical.discovered-check.analytical.003, v5.tactical.discovered-check.analytical.005
  - Guard: The moved piece leaves the checking ray and a different friendly piece gives check. State the checking piece only if it is identified.
  - Negative fixture: legacy-tactical.discovered-check:negative

### Uninterested

- **Check from {attacker_np}.**
  - `v5.1.tactical.discovered-check.uninterested.ordinary.tactical.discovered-check` | adapter-needed | exchange | canonical lineage: v5.tactical.discovered-check.uninterested.001, v5.tactical.discovered-check.uninterested.002, v5.tactical.discovered-check.uninterested.003
  - Guard: The moved piece leaves the checking ray and a different friendly piece gives check. State the checking piece only if it is identified.
  - Negative fixture: legacy-tactical.discovered-check:negative

### Uninterested But Interested

- **{attacker_np} gets to give check now the other piece is out of the way.**
  - `v5.1.tactical.discovered-check.uninterested-but-interested.ordinary.tactical.discovered-check` | adapter-needed | exchange | canonical lineage: v5.tactical.discovered-check.uninterested-but-interested.001, v5.tactical.discovered-check.uninterested-but-interested.003, v5.tactical.discovered-check.uninterested-but-interested.005
  - Guard: The moved piece leaves the checking ray and a different friendly piece gives check. State the checking piece only if it is identified.
  - Negative fixture: legacy-tactical.discovered-check:negative

## tactical.double-check · primary · ordinary
**Scope:** legal | **Claims:** double-check | **Positive fixture:** legacy-tactical.double-check:positive

### Enthusiastic

- **Double check! The king has to move if it can!**
  - `v5.1.tactical.double-check.enthusiastic.ordinary.tactical.double-check` | adapter-needed | exchange | canonical lineage: v5.tactical.double-check.enthusiastic.001
  - Guard: Two different pieces give simultaneous legal check, limiting legal responses to king moves, including a king capture if available.
  - Negative fixture: legacy-tactical.double-check:negative

### Analytical

- **Two pieces give check at once. Only a king move can answer them.**
  - `v5.1.tactical.double-check.analytical.ordinary.tactical.double-check` | adapter-needed | exchange | canonical lineage: v5.tactical.double-check.analytical.001
  - Guard: Two different pieces give simultaneous legal check, limiting legal responses to king moves, including a king capture if available.
  - Negative fixture: legacy-tactical.double-check:negative

### Uninterested

- **Double check.**
  - `v5.1.tactical.double-check.uninterested.ordinary.tactical.double-check` | adapter-needed | exchange | canonical lineage: v5.tactical.double-check.uninterested.001
  - Guard: Two different pieces give simultaneous legal check, limiting legal responses to king moves, including a king capture if available.
  - Negative fixture: legacy-tactical.double-check:negative

### Uninterested But Interested

- **Two checks at once. Only the king can answer.**
  - `v5.1.tactical.double-check.uninterested-but-interested.ordinary.tactical.double-check` | adapter-needed | exchange | canonical lineage: v5.tactical.double-check.uninterested-but-interested.001
  - Guard: Two different pieces give simultaneous legal check, limiting legal responses to king moves, including a king capture if available.
  - Negative fixture: legacy-tactical.double-check:negative

## tactical.fork · primary · experimental
**Scope:** geometric | **Claims:** fork-geometry | **Positive fixture:** fork-experimental:positive

### Enthusiastic

- **There's a fork in this line! {attacker_np} attacks {targets_np}.**
  - `v5.1.tactical.fork.enthusiastic.experimental.fork-experimental` | compatible | exchange | canonical lineage: v5.tactical.fork.enthusiastic.001
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored.
  - Negative fixture: fork-experimental:negative
- **Look what happens here: {attacker_np} forks {targets_np}!**
  - `v5.1.tactical.fork.enthusiastic.experimental.fork-experimental.c2-01` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-experimental:negative
- **{attacker_np} attacks {targets_np} in this variation!**
  - `v5.1.tactical.fork.enthusiastic.experimental.fork-experimental.c2-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-experimental:negative

### Analytical

- **Here, {attacker_np} attacks {targets_np} at once.**
  - `v5.1.tactical.fork.analytical.experimental.fork-experimental` | compatible | exchange | canonical lineage: v5.tactical.fork.analytical.001
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored.
  - Negative fixture: fork-experimental:negative
- **In this line, {attacker_np} forks {targets_np}. Check the replies.**
  - `v5.1.tactical.fork.analytical.experimental.fork-experimental.c2-01` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-experimental:negative
- **This variation puts {targets_np} under attack from {attacker_np}.**
  - `v5.1.tactical.fork.analytical.experimental.fork-experimental.c2-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-experimental:negative

### Uninterested

- **Here, {attacker_np} forks {targets_np}.**
  - `v5.1.tactical.fork.uninterested.experimental.fork-experimental` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested.001
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored.
  - Negative fixture: fork-experimental:negative
- **In this line, {attacker_np} attacks {targets_np}.**
  - `v5.1.tactical.fork.uninterested.experimental.fork-experimental.c2-01` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-experimental:negative
- **{targets_np} are attacked by {attacker_np} here.**
  - `v5.1.tactical.fork.uninterested.experimental.fork-experimental.c2-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-experimental:negative

### Uninterested But Interested

- **Okay, this line has a fork: {attacker_np} attacks {targets_np}.**
  - `v5.1.tactical.fork.uninterested-but-interested.experimental.fork-experimental` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested-but-interested.001
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored.
  - Negative fixture: fork-experimental:negative
- **In this variation, {attacker_np} has plenty to do against {targets_np}.**
  - `v5.1.tactical.fork.uninterested-but-interested.experimental.fork-experimental.c2-01` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-experimental:negative
- **Look at {targets_np} here. Same attacker: {attacker_np}.**
  - `v5.1.tactical.fork.uninterested-but-interested.experimental.fork-experimental.c2-02` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: The active branch shows the same geometric fork. Keep this fact local to the board being explored. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-experimental:negative

## tactical.fork · primary · ordinary
**Scope:** geometric | **Claims:** fork-geometry | **Positive fixture:** fork-ordinary:positive

### Enthusiastic

- **Fork! {attacker_np} attacks {targets_np}!**
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary` | compatible | exchange | canonical lineage: v5.tactical.fork.enthusiastic.001
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out.
  - Negative fixture: fork-ordinary:negative
- **Look at that: {attacker_np} attacks {targets_np} in one move!**
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary.c2-01` | compatible | exchange | canonical lineage: v5.tactical.fork.enthusiastic.002, v5.tactical.fork.enthusiastic.006
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **{attacker_np} is doing a lot of work against {targets_np}!**
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary.c2-02` | compatible | exchange | canonical lineage: v5.tactical.fork.enthusiastic.005, v5.tactical.fork.enthusiastic.p4-002
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **Several targets, one move! {attacker_np} attacks {targets_np}.**
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary.c2-03` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **Watch {attacker_np} fork {targets_np}!**
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary.c2-04` | compatible | exchange | canonical lineage: v5.tactical.fork.enthusiastic.003, v5.tactical.fork.enthusiastic.007
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **That's a fork on {targets_np} by {attacker_np}!**
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary.c2-05` | compatible | exchange | canonical lineage: v5.tactical.fork.enthusiastic.004
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative

### Analytical

- **{attacker_np} attacks {targets_np} at once.**
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary` | compatible | exchange | canonical lineage: v5.tactical.fork.analytical.001
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out.
  - Negative fixture: fork-ordinary:negative
- **How can the other side deal with {attacker_np} attacking {targets_np}?**
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary.c2-01` | compatible | exchange | canonical lineage: v5.tactical.fork.analytical.002, v5.tactical.fork.analytical.004
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **{attacker_np} forks {targets_np}. Can the attacking piece be taken?**
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary.c2-02` | compatible | exchange | canonical lineage: v5.tactical.fork.analytical.p4-002
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **Check the replies to the fork: {attacker_np} attacks {targets_np}.**
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary.c2-03` | compatible | exchange | canonical lineage: v5.tactical.fork.analytical.003, v5.tactical.fork.analytical.006
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **The same piece attacks several targets: {attacker_np} forks {targets_np}.**
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary.c2-04` | compatible | exchange | canonical lineage: v5.tactical.fork.analytical.007
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **With {targets_np} under attack from {attacker_np}, look for a reply that covers all the targets.**
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary.c2-05` | compatible | exchange | canonical lineage: v5.tactical.fork.analytical.005
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative

### Uninterested

- **{attacker_np} forks {targets_np}.**
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested.001
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out.
  - Negative fixture: fork-ordinary:negative
- **Under attack: {targets_np}. Attacker: {attacker_np}.**
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary.c2-01` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested.002, v5.tactical.fork.uninterested.006
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **Fork on {targets_np} by {attacker_np}.**
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary.c2-02` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested.p4-002
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **{targets_np} under attack from {attacker_np}.**
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary.c2-03` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **One piece: {attacker_np}. Targets: {targets_np}.**
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary.c2-04` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested.003, v5.tactical.fork.uninterested.005
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **Can {attacker_np} be taken? It attacks {targets_np}.**
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary.c2-05` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested.004
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative

### Uninterested But Interested

- **{attacker_np} has a few things going on: attacks on {targets_np}.**
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested-but-interested.001
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out.
  - Negative fixture: fork-ordinary:negative
- **Okay, that's a fork: {attacker_np} attacks {targets_np}.**
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary.c2-01` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested-but-interested.002, v5.tactical.fork.uninterested-but-interested.003
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **Before getting excited about {targets_np}, check if {attacker_np} can be taken.**
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary.c2-02` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested-but-interested.p4-002
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **{attacker_np} isn't short of targets. Look at {targets_np}.**
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary.c2-03` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested-but-interested.004, v5.tactical.fork.uninterested-but-interested.005
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **Apparently {attacker_np} has time to attack {targets_np}.**
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary.c2-04` | compatible | exchange | canonical lineage: v5.tactical.fork.uninterested-but-interested.006
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative
- **One piece was enough to attack {targets_np}: {attacker_np}.**
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary.c2-05` | compatible | exchange | canonical lineage: new editorial variant
  - Guard: One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: fork-ordinary:negative

## tactical.interference · primary · explain-prose
**Scope:** conditional | **Claims:** interference | **Positive fixture:** legacy-interference:positive

### Enthusiastic

- **Look at that block! The defender loses its line to the target.**
  - `v5.1.tactical.interference.enthusiastic.explain-prose.interference` | adapter-needed | exchange | canonical lineage: v5.tactical.interference.enthusiastic.001
  - Guard: In the demonstrated branch an intervening piece blocks a defensive ray and the supported next move exploits the named change. No general claim of helplessness.
  - Negative fixture: legacy-interference:negative

### Analytical

- **In this variation, a piece gets between the defender and the piece it guards.**
  - `v5.1.tactical.interference.analytical.explain-prose.interference` | adapter-needed | exchange | canonical lineage: v5.tactical.interference.analytical.001
  - Guard: In the demonstrated branch an intervening piece blocks a defensive ray and the supported next move exploits the named change. No general claim of helplessness.
  - Negative fixture: legacy-interference:negative

### Uninterested

- **The defence is blocked in this line.**
  - `v5.1.tactical.interference.uninterested.explain-prose.interference` | adapter-needed | exchange | canonical lineage: v5.tactical.interference.uninterested.001
  - Guard: In the demonstrated branch an intervening piece blocks a defensive ray and the supported next move exploits the named change. No general claim of helplessness.
  - Negative fixture: legacy-interference:negative

### Uninterested But Interested

- **In this line, the defender’s still there. Its route isn’t.**
  - `v5.1.tactical.interference.uninterested-but-interested.explain-prose.interference` | adapter-needed | exchange | canonical lineage: v5.tactical.interference.uninterested-but-interested.001
  - Guard: In the demonstrated branch an intervening piece blocks a defensive ray and the supported next move exploits the named change. No general claim of helplessness.
  - Negative fixture: legacy-interference:negative

## tactical.interposition · primary · ordinary
**Scope:** legal | **Claims:** interposition | **Positive fixture:** legacy-tactical.interposition:positive

### Enthusiastic

- **Check blocked!**
  - `v5.1.tactical.interposition.enthusiastic.ordinary.tactical.interposition` | adapter-needed | exchange | canonical lineage: v5.tactical.interposition.enthusiastic.p4-001
  - Guard: The moved piece blocks an active line check. Its destination is between the checking slider and checked king. No suggestion the interposer is safe.
  - Negative fixture: legacy-tactical.interposition:negative

### Analytical

- **{piece_np} blocks the line of check.**
  - `v5.1.tactical.interposition.analytical.ordinary.tactical.interposition` | adapter-needed | exchange | canonical lineage: v5.tactical.interposition.analytical.p4-001
  - Guard: The moved piece blocks an active line check. Its destination is between the checking slider and checked king. No suggestion the interposer is safe.
  - Negative fixture: legacy-tactical.interposition:negative

### Uninterested

- **{piece_np} blocks check.**
  - `v5.1.tactical.interposition.uninterested.ordinary.tactical.interposition` | adapter-needed | exchange | canonical lineage: v5.tactical.interposition.uninterested.p4-001
  - Guard: The moved piece blocks an active line check. Its destination is between the checking slider and checked king. No suggestion the interposer is safe.
  - Negative fixture: legacy-tactical.interposition:negative

### Uninterested But Interested

- **{piece_np} gets in the way. Check dealt with.**
  - `v5.1.tactical.interposition.uninterested-but-interested.ordinary.tactical.interposition` | adapter-needed | exchange | canonical lineage: v5.tactical.interposition.uninterested-but-interested.p4-001
  - Guard: The moved piece blocks an active line check. Its destination is between the checking slider and checked king. No suggestion the interposer is safe.
  - Negative fixture: legacy-tactical.interposition:negative

## tactical.overloading · primary · explain-prose
**Scope:** conditional | **Claims:** overloading | **Positive fixture:** legacy-tactical.overloading:positive

### Enthusiastic

- **One piece has two jobs! In this line it can only cover one of them.**
  - `v5.1.tactical.overloading.enthusiastic.explain-prose.tactical.overloading` | adapter-needed | exchange | canonical lineage: v5.tactical.overloading.enthusiastic.001
  - Guard: The same piece has two defensive duties and the replay shows a choice where performing one leaves the other unmet. Do not universalize.
  - Negative fixture: legacy-tactical.overloading:negative

### Analytical

- **The defender is overloaded. This reply protects one target but leaves the other exposed.**
  - `v5.1.tactical.overloading.analytical.explain-prose.tactical.overloading` | adapter-needed | exchange | canonical lineage: v5.tactical.overloading.analytical.001
  - Guard: The same piece has two defensive duties and the replay shows a choice where performing one leaves the other unmet. Do not universalize.
  - Negative fixture: legacy-tactical.overloading:negative

### Uninterested

- **One defender, two jobs. One gets left behind in this line.**
  - `v5.1.tactical.overloading.uninterested.explain-prose.tactical.overloading` | adapter-needed | exchange | canonical lineage: v5.tactical.overloading.uninterested.001
  - Guard: The same piece has two defensive duties and the replay shows a choice where performing one leaves the other unmet. Do not universalize.
  - Negative fixture: legacy-tactical.overloading:negative

### Uninterested But Interested

- **Two jobs for one defender. In this line, one doesn't get done.**
  - `v5.1.tactical.overloading.uninterested-but-interested.explain-prose.tactical.overloading` | adapter-needed | exchange | canonical lineage: v5.tactical.overloading.uninterested-but-interested.001
  - Guard: The same piece has two defensive duties and the replay shows a choice where performing one leaves the other unmet. Do not universalize.
  - Negative fixture: legacy-tactical.overloading:negative

## tactical.relative-pin · primary · ordinary
**Scope:** geometric | **Claims:** relative-pin | **Positive fixture:** legacy-tactical.relative-pin:positive

### Enthusiastic

- **Watch out! Moving {piece_np} away exposes {target_np}!**
  - `v5.1.tactical.relative-pin.enthusiastic.ordinary.tactical.relative-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.relative-pin.enthusiastic.001, v5.tactical.relative-pin.enthusiastic.002, v5.tactical.relative-pin.enthusiastic.003, v5.tactical.relative-pin.enthusiastic.005
  - Guard: Identify the front piece and the more valuable rear target. Removing the front piece reveals the attack in the same direction. Do not claim outright immobilisation.
  - Negative fixture: legacy-tactical.relative-pin:negative
- **Look behind {piece_np}: there's {target_np} on the same attacking line.**
  - `v5.1.tactical.relative-pin.enthusiastic.ordinary.tactical.relative-pin.c2-01` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Identify the front piece and the more valuable rear target. Removing the front piece reveals the attack in the same direction. Do not claim outright immobilisation. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.relative-pin:negative

### Analytical

- **{piece_np} is pinned to {target_np}. Moving off the line exposes it.**
  - `v5.1.tactical.relative-pin.analytical.ordinary.tactical.relative-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.relative-pin.analytical.001
  - Guard: Identify the front piece and the more valuable rear target. Removing the front piece reveals the attack in the same direction. Do not claim outright immobilisation.
  - Negative fixture: legacy-tactical.relative-pin:negative
- **If {piece_np} moves off the line, {target_np} comes under attack.**
  - `v5.1.tactical.relative-pin.analytical.ordinary.tactical.relative-pin.c2-01` | adapter-needed | exchange | canonical lineage: v5.tactical.relative-pin.analytical.002, v5.tactical.relative-pin.analytical.003, v5.tactical.relative-pin.analytical.005
  - Guard: Identify the front piece and the more valuable rear target. Removing the front piece reveals the attack in the same direction. Do not claim outright immobilisation. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.relative-pin:negative

### Uninterested

- **{piece_np} shields {target_np}.**
  - `v5.1.tactical.relative-pin.uninterested.ordinary.tactical.relative-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.relative-pin.uninterested.001, v5.tactical.relative-pin.uninterested.003
  - Guard: Identify the front piece and the more valuable rear target. Removing the front piece reveals the attack in the same direction. Do not claim outright immobilisation.
  - Negative fixture: legacy-tactical.relative-pin:negative
- **Move {piece_np} off the line, expose {target_np}.**
  - `v5.1.tactical.relative-pin.uninterested.ordinary.tactical.relative-pin.c2-01` | adapter-needed | exchange | canonical lineage: v5.tactical.relative-pin.uninterested.002
  - Guard: Identify the front piece and the more valuable rear target. Removing the front piece reveals the attack in the same direction. Do not claim outright immobilisation. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.relative-pin:negative

### Uninterested But Interested

- **If {piece_np} leaves that line, {target_np} won’t like it.**
  - `v5.1.tactical.relative-pin.uninterested-but-interested.ordinary.tactical.relative-pin` | adapter-needed | exchange | canonical lineage: v5.tactical.relative-pin.uninterested-but-interested.001
  - Guard: Identify the front piece and the more valuable rear target. Removing the front piece reveals the attack in the same direction. Do not claim outright immobilisation.
  - Negative fixture: legacy-tactical.relative-pin:negative
- **{target_np} is the reason moving {piece_np} off the line is awkward.**
  - `v5.1.tactical.relative-pin.uninterested-but-interested.ordinary.tactical.relative-pin.c2-01` | adapter-needed | exchange | canonical lineage: v5.tactical.relative-pin.uninterested-but-interested.002, v5.tactical.relative-pin.uninterested-but-interested.003, v5.tactical.relative-pin.uninterested-but-interested.005
  - Guard: Identify the front piece and the more valuable rear target. Removing the front piece reveals the attack in the same direction. Do not claim outright immobilisation. Candidate.2 authored diversity variant; same evidence gate.
  - Negative fixture: legacy-tactical.relative-pin:negative

## tactical.remove-defender · primary · explain-prose
**Scope:** conditional | **Claims:** remove-defender | **Positive fixture:** legacy-remove-defender:positive

### Enthusiastic

- **Take away the defender and look what becomes possible: {conditional_reply_clause}.**
  - `v5.1.tactical.remove-defender.enthusiastic.explain-prose.remove-defender` | adapter-needed | exchange | canonical lineage: v5.tactical.remove-defender.enthusiastic.001
  - Guard: Name the defender removed on the recorded board and the subordinate legal chance in the illustrated branch. State it via typed board phrases or a bounded conditional clause. It may still be defended elsewhere.
  - Negative fixture: legacy-remove-defender:negative

### Analytical

- **Removing {defender_np} changes the defence. {conditional_reply_clause}.**
  - `v5.1.tactical.remove-defender.analytical.explain-prose.remove-defender` | adapter-needed | exchange | canonical lineage: v5.tactical.remove-defender.analytical.001
  - Guard: Name the defender removed on the recorded board and the subordinate legal chance in the illustrated branch. State it via typed board phrases or a bounded conditional clause. It may still be defended elsewhere.
  - Negative fixture: legacy-remove-defender:negative

### Uninterested

- **One defender gone: {conditional_reply_clause}.**
  - `v5.1.tactical.remove-defender.uninterested.explain-prose.remove-defender` | adapter-needed | exchange | canonical lineage: v5.tactical.remove-defender.uninterested.001
  - Guard: Name the defender removed on the recorded board and the subordinate legal chance in the illustrated branch. State it via typed board phrases or a bounded conditional clause. It may still be defended elsewhere.
  - Negative fixture: legacy-remove-defender:negative

### Uninterested But Interested

- **That's one less defender. {conditional_reply_clause}.**
  - `v5.1.tactical.remove-defender.uninterested-but-interested.explain-prose.remove-defender` | adapter-needed | exchange | canonical lineage: v5.tactical.remove-defender.uninterested-but-interested.001
  - Guard: Name the defender removed on the recorded board and the subordinate legal chance in the illustrated branch. State it via typed board phrases or a bounded conditional clause. It may still be defended elsewhere.
  - Negative fixture: legacy-remove-defender:negative

## tactical.skewer · primary · ordinary
**Scope:** geometric | **Claims:** skewer | **Positive fixture:** legacy-tactical.skewer:positive

### Enthusiastic

- **Skewer! Look at {target_np} behind the more valuable piece!**
  - `v5.1.tactical.skewer.enthusiastic.ordinary.tactical.skewer` | adapter-needed | exchange | canonical lineage: v5.tactical.skewer.enthusiastic.001, v5.tactical.skewer.enthusiastic.002, v5.tactical.skewer.enthusiastic.003, v5.tactical.skewer.enthusiastic.005
  - Guard: The ray attacks a more valuable front piece with a lower-valued enemy piece immediately behind it. Adapt to actual piece names and do not assume the front piece must move.
  - Negative fixture: legacy-tactical.skewer:negative

### Analytical

- **{attacker_np} attacks a more valuable piece with {target_np} behind it.**
  - `v5.1.tactical.skewer.analytical.ordinary.tactical.skewer` | adapter-needed | exchange | canonical lineage: v5.tactical.skewer.analytical.001, v5.tactical.skewer.analytical.002, v5.tactical.skewer.analytical.003, v5.tactical.skewer.analytical.005
  - Guard: The ray attacks a more valuable front piece with a lower-valued enemy piece immediately behind it. Adapt to actual piece names and do not assume the front piece must move.
  - Negative fixture: legacy-tactical.skewer:negative

### Uninterested

- **{target_np} is behind the first target.**
  - `v5.1.tactical.skewer.uninterested.ordinary.tactical.skewer` | adapter-needed | exchange | canonical lineage: v5.tactical.skewer.uninterested.001, v5.tactical.skewer.uninterested.002, v5.tactical.skewer.uninterested.003
  - Guard: The ray attacks a more valuable front piece with a lower-valued enemy piece immediately behind it. Adapt to actual piece names and do not assume the front piece must move.
  - Negative fixture: legacy-tactical.skewer:negative

### Uninterested But Interested

- **The first target is valuable. And there's {target_np} right behind it.**
  - `v5.1.tactical.skewer.uninterested-but-interested.ordinary.tactical.skewer` | adapter-needed | exchange | canonical lineage: v5.tactical.skewer.uninterested-but-interested.001, v5.tactical.skewer.uninterested-but-interested.002, v5.tactical.skewer.uninterested-but-interested.003, v5.tactical.skewer.uninterested-but-interested.005
  - Guard: The ray attacks a more valuable front piece with a lower-valued enemy piece immediately behind it. Adapt to actual piece names and do not assume the front piece must move.
  - Negative fixture: legacy-tactical.skewer:negative

## tactical.square-clearance · primary · explain-prose
**Scope:** conditional | **Claims:** square-clearance | **Positive fixture:** legacy-square-clearance:positive

### Enthusiastic

- **One piece moves out and another uses the space in this line!**
  - `v5.1.tactical.square-clearance.enthusiastic.explain-prose.square-clearance` | adapter-needed | exchange | canonical lineage: v5.tactical.square-clearance.enthusiastic.001
  - Guard: The first move vacates a square that a friendly piece uses later in the same legal line. The intervening reply is only illustrative.
  - Negative fixture: legacy-square-clearance:negative

### Analytical

- **The first move clears a square that a teammate uses later in this variation.**
  - `v5.1.tactical.square-clearance.analytical.explain-prose.square-clearance` | adapter-needed | exchange | canonical lineage: v5.tactical.square-clearance.analytical.001
  - Guard: The first move vacates a square that a friendly piece uses later in the same legal line. The intervening reply is only illustrative.
  - Negative fixture: legacy-square-clearance:negative

### Uninterested

- **Square cleared, then used in this line.**
  - `v5.1.tactical.square-clearance.uninterested.explain-prose.square-clearance` | adapter-needed | exchange | canonical lineage: v5.tactical.square-clearance.uninterested.001
  - Guard: The first move vacates a square that a friendly piece uses later in the same legal line. The intervening reply is only illustrative.
  - Negative fixture: legacy-square-clearance:negative

### Uninterested But Interested

- **One piece moves out. Another moves in, in this line.**
  - `v5.1.tactical.square-clearance.uninterested-but-interested.explain-prose.square-clearance` | adapter-needed | exchange | canonical lineage: v5.tactical.square-clearance.uninterested-but-interested.001
  - Guard: The first move vacates a square that a friendly piece uses later in the same legal line. The intervening reply is only illustrative.
  - Negative fixture: legacy-square-clearance:negative

## tactical.temporary-sacrifice · continuation · ordinary
**Scope:** verified | **Claims:** acceptance, recovery | **Positive fixture:** legacy-recorded:positive

### Enthusiastic

- **And there's the material recovery: {actual_payoff_clause}!**
  - `v5.1.tactical.temporary-sacrifice.enthusiastic.ordinary.recorded` | evidence-needed | exchange | canonical lineage: v5.tactical.temporary-sacrifice.enthusiastic.003
  - Guard: Require an accepted offer and demonstrated recovery on the recorded prefix, with transaction closure if prose states a net accounting result. Do not infer intent.
  - Negative fixture: legacy-recorded:negative

### Analytical

- **The earlier offer was accepted. Now comes the recovery: {actual_payoff_clause}.**
  - `v5.1.tactical.temporary-sacrifice.analytical.ordinary.recorded` | evidence-needed | exchange | canonical lineage: v5.tactical.temporary-sacrifice.analytical.001
  - Guard: Require an accepted offer and demonstrated recovery on the recorded prefix, with transaction closure if prose states a net accounting result. Do not infer intent.
  - Negative fixture: legacy-recorded:negative

### Uninterested

- **Material back: {actual_payoff_clause}.**
  - `v5.1.tactical.temporary-sacrifice.uninterested.ordinary.recorded` | evidence-needed | exchange | canonical lineage: v5.tactical.temporary-sacrifice.uninterested.001
  - Guard: Require an accepted offer and demonstrated recovery on the recorded prefix, with transaction closure if prose states a net accounting result. Do not infer intent.
  - Negative fixture: legacy-recorded:negative

### Uninterested But Interested

- **So that's how the material came back: {actual_payoff_clause}.**
  - `v5.1.tactical.temporary-sacrifice.uninterested-but-interested.ordinary.recorded` | evidence-needed | exchange | canonical lineage: v5.tactical.temporary-sacrifice.uninterested-but-interested.002
  - Guard: Require an accepted offer and demonstrated recovery on the recorded prefix, with transaction closure if prose states a net accounting result. Do not infer intent.
  - Negative fixture: legacy-recorded:negative

## tactical.x-ray · primary · explain-prose
**Scope:** conditional | **Claims:** x-ray | **Positive fixture:** legacy-x-ray:positive

### Enthusiastic

- **Look behind that piece! Moving it in this line opens another attack.**
  - `v5.1.tactical.x-ray.enthusiastic.explain-prose.x-ray` | adapter-needed | exchange | canonical lineage: v5.tactical.x-ray.enthusiastic.001
  - Guard: Prove the initial ray is blocked and opens in the particular illustrated branch. Distinguish an x-ray from an attack on the piece behind before any blocker moves.
  - Negative fixture: legacy-x-ray:negative

### Analytical

- **The first piece blocks the attack. In this variation, it moves and exposes the target behind it.**
  - `v5.1.tactical.x-ray.analytical.explain-prose.x-ray` | adapter-needed | exchange | canonical lineage: v5.tactical.x-ray.analytical.002
  - Guard: Prove the initial ray is blocked and opens in the particular illustrated branch. Distinguish an x-ray from an attack on the piece behind before any blocker moves.
  - Negative fixture: legacy-x-ray:negative

### Uninterested

- **Blocker moves in this line. New target exposed.**
  - `v5.1.tactical.x-ray.uninterested.explain-prose.x-ray` | adapter-needed | exchange | canonical lineage: v5.tactical.x-ray.uninterested.001
  - Guard: Prove the initial ray is blocked and opens in the particular illustrated branch. Distinguish an x-ray from an attack on the piece behind before any blocker moves.
  - Negative fixture: legacy-x-ray:negative

### Uninterested But Interested

- **The piece behind it has a problem once the blocker moves in this line.**
  - `v5.1.tactical.x-ray.uninterested-but-interested.explain-prose.x-ray` | adapter-needed | exchange | canonical lineage: v5.tactical.x-ray.uninterested-but-interested.001
  - Guard: Prove the initial ray is blocked and opens in the particular illustrated branch. Distinguish an x-ray from an attack on the piece behind before any blocker moves.
  - Negative fixture: legacy-x-ray:negative

## tactical.zwischencheck · primary · explain-prose
**Scope:** conditional | **Claims:** zwischencheck | **Positive fixture:** legacy-zwischencheck:positive

### Enthusiastic

- **Check first, take back later! That's the idea in this line.**
  - `v5.1.tactical.zwischencheck.enthusiastic.explain-prose.zwischencheck` | adapter-needed | exchange | canonical lineage: v5.tactical.zwischencheck.enthusiastic.002
  - Guard: In the demonstrated branch a legal check is played before the expected recapture, which subsequently occurs. No claim the best reply or a gain is forced.
  - Negative fixture: legacy-zwischencheck:negative

### Analytical

- **This variation gives check before the recapture. The opponent has to deal with the check first.**
  - `v5.1.tactical.zwischencheck.analytical.explain-prose.zwischencheck` | adapter-needed | exchange | canonical lineage: v5.tactical.zwischencheck.analytical.001
  - Guard: In the demonstrated branch a legal check is played before the expected recapture, which subsequently occurs. No claim the best reply or a gain is forced.
  - Negative fixture: legacy-zwischencheck:negative

### Uninterested

- **Check, then recapture in this line.**
  - `v5.1.tactical.zwischencheck.uninterested.explain-prose.zwischencheck` | adapter-needed | exchange | canonical lineage: v5.tactical.zwischencheck.uninterested.001
  - Guard: In the demonstrated branch a legal check is played before the expected recapture, which subsequently occurs. No claim the best reply or a gain is forced.
  - Negative fixture: legacy-zwischencheck:negative

### Uninterested But Interested

- **The recapture can wait here. There's a check to play first.**
  - `v5.1.tactical.zwischencheck.uninterested-but-interested.explain-prose.zwischencheck` | adapter-needed | exchange | canonical lineage: v5.tactical.zwischencheck.uninterested-but-interested.003
  - Guard: In the demonstrated branch a legal check is played before the expected recapture, which subsequently occurs. No claim the best reply or a gain is forced.
  - Negative fixture: legacy-zwischencheck:negative

## tactical.zwischenzug · primary · explain-prose
**Scope:** conditional | **Claims:** zwischenzug | **Positive fixture:** legacy-zwischenzug:positive

### Enthusiastic

- **Hold on to that recapture! This line has a move in between.**
  - `v5.1.tactical.zwischenzug.enthusiastic.explain-prose.zwischenzug` | adapter-needed | exchange | canonical lineage: v5.tactical.zwischenzug.enthusiastic.001
  - Guard: The demonstrated in-between move precedes a legal return to the earlier exchange. Keep outcome and priority claims limited to the illustrated branch.
  - Negative fixture: legacy-zwischenzug:negative

### Analytical

- **An in-between move comes before the exchange resumes in this variation.**
  - `v5.1.tactical.zwischenzug.analytical.explain-prose.zwischenzug` | adapter-needed | exchange | canonical lineage: v5.tactical.zwischenzug.analytical.001
  - Guard: The demonstrated in-between move precedes a legal return to the earlier exchange. Keep outcome and priority claims limited to the illustrated branch.
  - Negative fixture: legacy-zwischenzug:negative

### Uninterested

- **One move in between, then back to the trade.**
  - `v5.1.tactical.zwischenzug.uninterested.explain-prose.zwischenzug` | adapter-needed | exchange | canonical lineage: v5.tactical.zwischenzug.uninterested.001
  - Guard: The demonstrated in-between move precedes a legal return to the earlier exchange. Keep outcome and priority claims limited to the illustrated branch.
  - Negative fixture: legacy-zwischenzug:negative

### Uninterested But Interested

- **A slight detour before the trade resumes in this line.**
  - `v5.1.tactical.zwischenzug.uninterested-but-interested.explain-prose.zwischenzug` | adapter-needed | exchange | canonical lineage: v5.tactical.zwischenzug.uninterested-but-interested.002
  - Guard: The demonstrated in-between move precedes a legal return to the earlier exchange. Keep outcome and priority claims limited to the illustrated branch.
  - Negative fixture: legacy-zwischenzug:negative

## variation.find-preferred · comparison · experimental
**Scope:** engine-supported | **Claims:** comparison | **Positive fixture:** legacy-variation.find-preferred:positive

### Enthusiastic

- **Found it! The engine's top choice!**
  - `v5.1.variation.find-preferred.enthusiastic.experimental.variation.find-preferred` | adapter-needed | exchange | canonical lineage: v5.variation.find-preferred.enthusiastic.p4-002
  - Guard: The experimental move matches the current analysis’s preferred move at the exact shared root. No absolute claim of uniqueness.
  - Negative fixture: legacy-variation.find-preferred:negative

### Analytical

- **This is the preferred move in the analysis.**
  - `v5.1.variation.find-preferred.analytical.experimental.variation.find-preferred` | adapter-needed | exchange | canonical lineage: v5.variation.find-preferred.analytical.p4-005
  - Guard: The experimental move matches the current analysis’s preferred move at the exact shared root. No absolute claim of uniqueness.
  - Negative fixture: legacy-variation.find-preferred:negative

### Uninterested

- **Top choice found.**
  - `v5.1.variation.find-preferred.uninterested.experimental.variation.find-preferred` | adapter-needed | exchange | canonical lineage: v5.variation.find-preferred.uninterested.p4-002
  - Guard: The experimental move matches the current analysis’s preferred move at the exact shared root. No absolute claim of uniqueness.
  - Negative fixture: legacy-variation.find-preferred:negative

### Uninterested But Interested

- **There it is. The engine likes this one best.**
  - `v5.1.variation.find-preferred.uninterested-but-interested.experimental.variation.find-preferred` | adapter-needed | exchange | canonical lineage: v5.variation.find-preferred.uninterested-but-interested.p4-002
  - Guard: The experimental move matches the current analysis’s preferred move at the exact shared root. No absolute claim of uniqueness.
  - Negative fixture: legacy-variation.find-preferred:negative

## variation.improve-on-blunder · comparison · experimental
**Scope:** engine-supported | **Claims:** comparison | **Positive fixture:** legacy-variation.improve-on-blunder:positive

### Enthusiastic

- **Much better than the blunder in the game!**
  - `v5.1.variation.improve-on-blunder.enthusiastic.experimental.variation.improve-on-blunder` | adapter-needed | exchange | canonical lineage: v5.variation.improve-on-blunder.enthusiastic.p4-002
  - Guard: Require a final verified adverse stored classification and a comparable improving branch. Do not infer the game is saved.
  - Negative fixture: legacy-variation.improve-on-blunder:negative

### Analytical

- **This variation improves on the recorded blunder.**
  - `v5.1.variation.improve-on-blunder.analytical.experimental.variation.improve-on-blunder` | adapter-needed | exchange | canonical lineage: v5.variation.improve-on-blunder.analytical.p4-002
  - Guard: Require a final verified adverse stored classification and a comparable improving branch. Do not infer the game is saved.
  - Negative fixture: legacy-variation.improve-on-blunder:negative

### Uninterested

- **Better than the blunder.**
  - `v5.1.variation.improve-on-blunder.uninterested.experimental.variation.improve-on-blunder` | adapter-needed | exchange | canonical lineage: v5.variation.improve-on-blunder.uninterested.p4-002
  - Guard: Require a final verified adverse stored classification and a comparable improving branch. Do not infer the game is saved.
  - Negative fixture: legacy-variation.improve-on-blunder:negative

### Uninterested But Interested

- **That's an improvement, at least.**
  - `v5.1.variation.improve-on-blunder.uninterested-but-interested.experimental.variation.improve-on-blunder` | adapter-needed | exchange | canonical lineage: v5.variation.improve-on-blunder.uninterested-but-interested.p4-002
  - Guard: Require a final verified adverse stored classification and a comparable improving branch. Do not infer the game is saved.
  - Negative fixture: legacy-variation.improve-on-blunder:negative

## variation.insufficient-evidence · comparison · experimental
**Scope:** unresolved | **Claims:** incomparable-search | **Positive fixture:** variation-unknown:positive

### Enthusiastic

- **Let's check a bit more before comparing those.**
  - `v5.1.variation.insufficient-evidence.enthusiastic.experimental.variation-unknown` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Use only when a comparison was requested but same-root or search comparability fails. Any separately verified chess observation should take priority.
  - Negative fixture: variation-unknown:negative

### Analytical

- **There isn't enough comparable analysis yet.**
  - `v5.1.variation.insufficient-evidence.analytical.experimental.variation-unknown` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Use only when a comparison was requested but same-root or search comparability fails. Any separately verified chess observation should take priority.
  - Negative fixture: variation-unknown:negative

### Uninterested

- **Can't compare yet.**
  - `v5.1.variation.insufficient-evidence.uninterested.experimental.variation-unknown` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Use only when a comparison was requested but same-root or search comparability fails. Any separately verified chess observation should take priority.
  - Negative fixture: variation-unknown:negative

### Uninterested But Interested

- **Too early to call that one better.**
  - `v5.1.variation.insufficient-evidence.uninterested-but-interested.experimental.variation-unknown` | adapter-needed | exchange | canonical lineage: new editorial variant
  - Guard: Use only when a comparison was requested but same-root or search comparability fails. Any separately verified chess observation should take priority.
  - Negative fixture: variation-unknown:negative

## variation.near-equivalent · comparison · experimental
**Scope:** engine-supported | **Claims:** comparison | **Positive fixture:** legacy-variation.near-equivalent:positive

### Enthusiastic

- **This works about as well as the game move!**
  - `v5.1.variation.near-equivalent.enthusiastic.experimental.variation.near-equivalent` | adapter-needed | exchange | canonical lineage: v5.variation.near-equivalent.enthusiastic.001
  - Guard: Same-root comparison is inside the supported near-equivalence band. Do not imply moves lead to the same positions or share risks.
  - Negative fixture: legacy-variation.near-equivalent:negative

### Analytical

- **The analysis rates the two moves about equally.**
  - `v5.1.variation.near-equivalent.analytical.experimental.variation.near-equivalent` | adapter-needed | exchange | canonical lineage: v5.variation.near-equivalent.analytical.001
  - Guard: Same-root comparison is inside the supported near-equivalence band. Do not imply moves lead to the same positions or share risks.
  - Negative fixture: legacy-variation.near-equivalent:negative

### Uninterested

- **About the same.**
  - `v5.1.variation.near-equivalent.uninterested.experimental.variation.near-equivalent` | adapter-needed | exchange | canonical lineage: v5.variation.near-equivalent.uninterested.001
  - Guard: Same-root comparison is inside the supported near-equivalence band. Do not imply moves lead to the same positions or share risks.
  - Negative fixture: legacy-variation.near-equivalent:negative

### Uninterested But Interested

- **Different move, much the same evaluation.**
  - `v5.1.variation.near-equivalent.uninterested-but-interested.experimental.variation.near-equivalent` | adapter-needed | exchange | canonical lineage: v5.variation.near-equivalent.uninterested-but-interested.001
  - Guard: Same-root comparison is inside the supported near-equivalence band. Do not imply moves lead to the same positions or share risks.
  - Negative fixture: legacy-variation.near-equivalent:negative

## variation.repeat-original-error · comparison · experimental
**Scope:** engine-supported | **Claims:** comparison | **Positive fixture:** legacy-variation.repeat-original-error:positive

### Enthusiastic

- **Careful! The same problem is still there.**
  - `v5.1.variation.repeat-original-error.enthusiastic.experimental.variation.repeat-original-error` | adapter-needed | exchange | canonical lineage: v5.variation.repeat-original-error.enthusiastic.p4-002
  - Guard: The same verified missed resource or error is present in branch and original. Similar loss alone cannot support same-cause wording.
  - Negative fixture: legacy-variation.repeat-original-error:negative

### Analytical

- **This line still runs into the problem from the game.**
  - `v5.1.variation.repeat-original-error.analytical.experimental.variation.repeat-original-error` | adapter-needed | exchange | canonical lineage: v5.variation.repeat-original-error.analytical.p4-002
  - Guard: The same verified missed resource or error is present in branch and original. Similar loss alone cannot support same-cause wording.
  - Negative fixture: legacy-variation.repeat-original-error:negative

### Uninterested

- **Same problem.**
  - `v5.1.variation.repeat-original-error.uninterested.experimental.variation.repeat-original-error` | adapter-needed | exchange | canonical lineage: v5.variation.repeat-original-error.uninterested.p4-002
  - Guard: The same verified missed resource or error is present in branch and original. Similar loss alone cannot support same-cause wording.
  - Negative fixture: legacy-variation.repeat-original-error:negative

### Uninterested But Interested

- **Different try. Same problem.**
  - `v5.1.variation.repeat-original-error.uninterested-but-interested.experimental.variation.repeat-original-error` | adapter-needed | exchange | canonical lineage: v5.variation.repeat-original-error.uninterested-but-interested.p4-002
  - Guard: The same verified missed resource or error is present in branch and original. Similar loss alone cannot support same-cause wording.
  - Negative fixture: legacy-variation.repeat-original-error:negative

## variation.stronger · comparison · experimental
**Scope:** engine-supported | **Claims:** comparison | **Positive fixture:** legacy-variation.stronger:positive

### Enthusiastic

- **Nice! This line is stronger than the game move!**
  - `v5.1.variation.stronger.enthusiastic.experimental.variation.stronger` | adapter-needed | exchange | canonical lineage: v5.variation.stronger.enthusiastic.001
  - Guard: Compare distinct moves from exactly the same root and perspective with comparable search inputs and a meaningful improvement. Do not claim uniqueness or proof.
  - Negative fixture: legacy-variation.stronger:negative

### Analytical

- **The analysis prefers this move to the recorded one.**
  - `v5.1.variation.stronger.analytical.experimental.variation.stronger` | adapter-needed | exchange | canonical lineage: v5.variation.stronger.analytical.001
  - Guard: Compare distinct moves from exactly the same root and perspective with comparable search inputs and a meaningful improvement. Do not claim uniqueness or proof.
  - Negative fixture: legacy-variation.stronger:negative

### Uninterested

- **Better than the game move.**
  - `v5.1.variation.stronger.uninterested.experimental.variation.stronger` | adapter-needed | exchange | canonical lineage: v5.variation.stronger.uninterested.001
  - Guard: Compare distinct moves from exactly the same root and perspective with comparable search inputs and a meaningful improvement. Do not claim uniqueness or proof.
  - Negative fixture: legacy-variation.stronger:negative

### Uninterested But Interested

- **Okay, this line is better.**
  - `v5.1.variation.stronger.uninterested-but-interested.experimental.variation.stronger` | adapter-needed | exchange | canonical lineage: v5.variation.stronger.uninterested-but-interested.001
  - Guard: Compare distinct moves from exactly the same root and perspective with comparable search inputs and a meaningful improvement. Do not claim uniqueness or proof.
  - Negative fixture: legacy-variation.stronger:negative

