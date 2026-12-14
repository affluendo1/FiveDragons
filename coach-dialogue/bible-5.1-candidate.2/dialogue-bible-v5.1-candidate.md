# BestMove Bible 5.1: The Art of Explanation

Editorial Candidate.2. All wording is unapproved; no runtime activation.

## defence.blockade-passer / ordinary / primary

**Scope:** geometric · **Claims:** blockade-passer · **Fixture:** legacy-defence.blockade-passer:positive

A defending piece actually occupies the square immediately in front of an opposing passed pawn. No promise of a permanent blockade.

- **analytical** (adapter-needed): {defender_np} sits directly in front of the passed pawn and stops it advancing straight ahead.
  - `v5.1.defence.blockade-passer.analytical.ordinary.defence.blockade-passer`
- **analytical** (adapter-needed): The passed pawn cannot advance straight ahead while {defender_np} occupies the square in front of it.
  - `v5.1.defence.blockade-passer.analytical.ordinary.defence.blockade-passer.c2-01`
- **enthusiastic** (adapter-needed): That puts a piece right in the passed pawn’s way!
  - `v5.1.defence.blockade-passer.enthusiastic.ordinary.defence.blockade-passer`
- **enthusiastic** (adapter-needed): A passed pawn still needs room to advance, and that blockader is stopping its direct advance!
  - `v5.1.defence.blockade-passer.enthusiastic.ordinary.defence.blockade-passer.c2-01`
- **uninterested** (adapter-needed): {defender_np} blocks the passed pawn.
  - `v5.1.defence.blockade-passer.uninterested.ordinary.defence.blockade-passer`
- **uninterested** (adapter-needed): {defender_np} stops the pawn's direct advance.
  - `v5.1.defence.blockade-passer.uninterested.ordinary.defence.blockade-passer.c2-01`
- **uninterested-but-interested** (adapter-needed): The passed pawn has a problem on its next square: {defender_np} is in the way.
  - `v5.1.defence.blockade-passer.uninterested-but-interested.ordinary.defence.blockade-passer`
- **uninterested-but-interested** (adapter-needed): The passed pawn may have escaped the enemy pawns, but {defender_np} has taken the next square.
  - `v5.1.defence.blockade-passer.uninterested-but-interested.ordinary.defence.blockade-passer.c2-01`

## defence.insufficient-material / ordinary / primary

**Scope:** verified · **Claims:** draw · **Fixture:** legacy-defence.insufficient-material:positive

Final board meets the verified no-mating-possibility predicate. Keep resignations, time and other draw causes separate.

- **analytical** (adapter-needed): The game ends drawn because checkmate is impossible with the remaining material.
  - `v5.1.defence.insufficient-material.analytical.ordinary.defence.insufficient-material`
- **enthusiastic** (adapter-needed): That’s a draw. Neither side has the pieces to deliver checkmate from here!
  - `v5.1.defence.insufficient-material.enthusiastic.ordinary.defence.insufficient-material`
- **uninterested** (adapter-needed): No possible checkmate. Draw.
  - `v5.1.defence.insufficient-material.uninterested.ordinary.defence.insufficient-material`
- **uninterested-but-interested** (adapter-needed): The remaining pieces can’t produce a checkmate. We’re done here.
  - `v5.1.defence.insufficient-material.uninterested-but-interested.ordinary.defence.insufficient-material`

## defence.luft / ordinary / primary

**Scope:** legal · **Claims:** pawn-move-creates-legal-flight-square · **Fixture:** c2-new-legal-king-flight:positive

Actual pawn move creates an adjacent king square currently empty and not enemy-attacked; legal king step must be established on a counterfactual same-side-to-move view consistent with check and pins; no guaranteed later mate prevention. Candidate.2 new guarded route; do not activate.

- **analytical** (evidence-needed): Moving the pawn gives the king an extra escape square that was not available before.
  - `v5.1.defence.luft.analytical.ordinary.new-legal-king-flight.c2-01`
- **analytical** (evidence-needed): The useful change is behind the pawn: the king has another available step if it needs to move.
  - `v5.1.defence.luft.analytical.ordinary.new-legal-king-flight.c2-02`
- **enthusiastic** (evidence-needed): That little pawn move creates breathing room for the king: there is now an extra square it could use!
  - `v5.1.defence.luft.enthusiastic.ordinary.new-legal-king-flight.c2-01`
- **enthusiastic** (evidence-needed): It's worth noticing the square the pawn leaves behind, because the king could now use it.
  - `v5.1.defence.luft.enthusiastic.ordinary.new-legal-king-flight.c2-02`
- **uninterested** (evidence-needed): An extra escape square for the king.
  - `v5.1.defence.luft.uninterested.ordinary.new-legal-king-flight.c2-01`
- **uninterested** (evidence-needed): The king gains a possible step.
  - `v5.1.defence.luft.uninterested.ordinary.new-legal-king-flight.c2-02`
- **uninterested-but-interested** (evidence-needed): A bit more room for the king. The pawn has opened an escape square.
  - `v5.1.defence.luft.uninterested-but-interested.ordinary.new-legal-king-flight.c2-01`
- **uninterested-but-interested** (evidence-needed): The king has one more exit, which is a fairly practical use of a pawn move.
  - `v5.1.defence.luft.uninterested-but-interested.ordinary.new-legal-king-flight.c2-02`

## defence.quiet-prophylaxis / ordinary / primary

**Scope:** legal · **Claims:** specific-capture-prevented, stable-target · **Fixture:** c2-prevent-legal-capture:positive

Exact counterfactual before move opponent could legally capture stable target; after actual move same tracked attacker cannot legally capture same tracked target, both survive; distinguish prevented capture from prevented threat or all captures. Candidate.2 new guarded route; do not activate.

- **analytical** (evidence-needed): The move prevents the immediate capture of {target_np} by {attacker_np}. It does not have to create an attack to be useful.
  - `v5.1.defence.quiet-prophylaxis.analytical.ordinary.prevent-legal-capture.c2-01`
- **analytical** (evidence-needed): Compare the two positions: the earlier capture of {target_np} by {attacker_np} is no longer legal.
  - `v5.1.defence.quiet-prophylaxis.analytical.ordinary.prevent-legal-capture.c2-02`
- **enthusiastic** (evidence-needed): A useful defensive detail: {attacker_np} could take {target_np} before, but that capture is no longer available!
  - `v5.1.defence.quiet-prophylaxis.enthusiastic.ordinary.prevent-legal-capture.c2-01`
- **enthusiastic** (evidence-needed): Look at what has been prevented rather than what has been attacked: {attacker_np} no longer has that capture of {target_np}.
  - `v5.1.defence.quiet-prophylaxis.enthusiastic.ordinary.prevent-legal-capture.c2-02`
- **uninterested** (evidence-needed): {attacker_np} can no longer take {target_np} immediately.
  - `v5.1.defence.quiet-prophylaxis.uninterested.ordinary.prevent-legal-capture.c2-01`
- **uninterested** (evidence-needed): One capture prevented: {attacker_np} taking {target_np}.
  - `v5.1.defence.quiet-prophylaxis.uninterested.ordinary.prevent-legal-capture.c2-02`
- **uninterested-but-interested** (evidence-needed): Nothing spectacular needed here. The move removes the immediate capture of {target_np} by {attacker_np}.
  - `v5.1.defence.quiet-prophylaxis.uninterested-but-interested.ordinary.prevent-legal-capture.c2-01`
- **uninterested-but-interested** (evidence-needed): The move is more interesting for the capture that doesn't happen: {attacker_np} can no longer take {target_np} immediately.
  - `v5.1.defence.quiet-prophylaxis.uninterested-but-interested.ordinary.prevent-legal-capture.c2-02`

## defence.stalemate / ordinary / primary

**Scope:** verified · **Claims:** draw · **Fixture:** legacy-defence.stalemate:positive

After the legal move the side to play has no legal move and is not in check. Allow the lens to be either player.

- **analytical** (adapter-needed): The side to move has no legal move and isn’t in check, so the game ends in a draw.
  - `v5.1.defence.stalemate.analytical.ordinary.defence.stalemate`
- **enthusiastic** (adapter-needed): That’s stalemate. The side to move has no legal move and the king isn’t in check.
  - `v5.1.defence.stalemate.enthusiastic.ordinary.defence.stalemate`
- **uninterested** (adapter-needed): No legal moves, no check. Stalemate.
  - `v5.1.defence.stalemate.uninterested.ordinary.defence.stalemate`
- **uninterested-but-interested** (adapter-needed): Nobody can move on the side to play, and the king isn’t in check. That makes it a draw.
  - `v5.1.defence.stalemate.uninterested-but-interested.ordinary.defence.stalemate`

## delivery.alternative-line / explain-prose / comparison

**Scope:** conditional · **Claims:** legal-queen-exchange, legal-later-recapture · **Fixture:** comparative-23:positive

Demonstrated legal queen-exchange branch followed by a knight capture. The recapture response in the exchange is one legal example, with no strength comparison claimed.

- **analytical** (adapter-needed): The line illustrates a queen exchange before the knight is taken.
  - `v5.1.delivery.alternative-line.analytical.explain-prose.comparative-23`
- **enthusiastic** (adapter-needed): Try exchanging queens first in this line. The knight can still be taken afterward!
  - `v5.1.delivery.alternative-line.enthusiastic.explain-prose.comparative-23`
- **uninterested** (adapter-needed): Queens can come off before the knight is taken in this line.
  - `v5.1.delivery.alternative-line.uninterested.explain-prose.comparative-23`
- **uninterested-but-interested** (adapter-needed): The knight can wait in this line. The queens come off first.
  - `v5.1.delivery.alternative-line.uninterested-but-interested.explain-prose.comparative-23`

## delivery.alternative-line / explain-prose / comparison

**Scope:** engine-supported · **Claims:** comparison · **Fixture:** legacy-delivery.alternative-line:positive

The alternative is a distinct compatible same-root searched choice. Its modal clause must be meaningful in context, and any outcome tie requires separate proof.

- **analytical** (adapter-needed): {alternative_action_clause}. Use the comparison line to see what changes.
  - `v5.1.delivery.alternative-line.analytical.explain-prose.delivery.alternative-line`
- **enthusiastic** (adapter-needed): Here’s another choice to explore. {alternative_action_clause}.
  - `v5.1.delivery.alternative-line.enthusiastic.explain-prose.delivery.alternative-line`
- **uninterested** (adapter-needed): Another option. {alternative_action_clause}.
  - `v5.1.delivery.alternative-line.uninterested.explain-prose.delivery.alternative-line`
- **uninterested-but-interested** (adapter-needed): The move from the game had company. {alternative_action_clause}.
  - `v5.1.delivery.alternative-line.uninterested-but-interested.explain-prose.delivery.alternative-line`

## delivery.alternative-line / explain-prose / comparison

**Scope:** engine-supported · **Claims:** same-root-stronger-alternative, quiet-fork · **Fixture:** comparative-28:positive

Require exact rooted same-perspective engine support for a meaningful missed alternative and confirmed legal fork. The source fixtures prove geometry only pending paired comparison.

- **analytical** (evidence-needed): The analysis prefers a queen move that attacks the knight and rook at the same time.
  - `v5.1.delivery.alternative-line.analytical.explain-prose.comparative-28`
- **enthusiastic** (evidence-needed): There was a stronger queen move here. It could attack the knight and rook together!
  - `v5.1.delivery.alternative-line.enthusiastic.explain-prose.comparative-28`
- **uninterested** (evidence-needed): Stronger queen move here. It forks the knight and rook.
  - `v5.1.delivery.alternative-line.uninterested.explain-prose.comparative-28`
- **uninterested-but-interested** (evidence-needed): The queen had a better option in the analysis, putting both the knight and rook under attack.
  - `v5.1.delivery.alternative-line.uninterested-but-interested.explain-prose.comparative-28`

## delivery.first-move-purpose / ordinary / primary

**Scope:** legal · **Claims:** castling-observed · **Fixture:** comparative-25:positive

Replay actual castling, moving the king away from the centre and the rook toward the middle on the same rank. Do not imply safety or rook mobility until verified.

- **analytical** (adapter-needed): The king moves toward the edge and the rook comes toward the centre in the same move.
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-25`
- **analytical** (adapter-needed): Castling shifts the king away from the central files while bringing the rook toward them.
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-25.c2-01`
- **analytical** (adapter-needed): The king and rook shift in opposite directions, leaving the rook nearer the central files.
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-25.c2-02`
- **enthusiastic** (adapter-needed): Castling moves the king away from the centre and puts the rook closer to it!
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-25`
- **enthusiastic** (adapter-needed): Both the king and rook change position in this one move: the king heads outward while the rook comes toward the middle!
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-25.c2-01`
- **enthusiastic** (adapter-needed): One advantage to notice about the mechanics of castling is how it brings the rook closer to the centre as the king moves away.
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-25.c2-02`
- **uninterested** (adapter-needed): King toward the side, rook toward the middle.
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-25`
- **uninterested** (adapter-needed): Castling. King outward, rook inward.
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-25.c2-01`
- **uninterested** (adapter-needed): Rook closer to the middle after castling.
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-25.c2-02`
- **uninterested-but-interested** (adapter-needed): Two pieces move in one turn. The king heads toward the edge and the rook toward the centre.
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-25`
- **uninterested-but-interested** (adapter-needed): For once two pieces get to move in the same turn: the king moves outward, the rook inward.
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-25.c2-01`
- **uninterested-but-interested** (adapter-needed): The king heads away from the centre and the rook takes a step toward it. A rather tidy arrangement.
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-25.c2-02`

## delivery.first-move-purpose / ordinary / primary

**Scope:** legal · **Claims:** exchange-or-castle · **Fixture:** legacy-delivery.first-move-purpose:positive

State a concrete verified legal effect of the move. Describe an observed consequence rather than player intent. Exchange requires both actual captures or an explicit branch qualifier.

- **analytical** (adapter-needed): {verified_observation_clause}. That’s the immediate effect of the move.
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.delivery.first-move-purpose`
- **enthusiastic** (adapter-needed): Here’s what the move changes. {verified_observation_clause}.
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.delivery.first-move-purpose`
- **uninterested** (adapter-needed): {verified_observation_clause}.
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.delivery.first-move-purpose`
- **uninterested-but-interested** (adapter-needed): {verified_observation_clause}. That’s the change worth watching.
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.delivery.first-move-purpose`

## delivery.first-move-purpose / ordinary / primary

**Scope:** legal · **Claims:** recorded-queen-capture · **Fixture:** comparative-37:positive

Replay actual queen capture by a knight. Do not imply the queen was free or the entire sequence gained a queen.

- **analytical** (adapter-needed): The knight takes the queen, but the material balance of the exchange depends on the other captures.
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-37`
- **analytical** (adapter-needed): The knight captures the queen. That is one capture, not yet the balance of the whole exchange.
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-37.c2-01`
- **enthusiastic** (adapter-needed): The knight takes the queen!
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-37`
- **enthusiastic** (adapter-needed): The queen has been captured by the knight! Follow the other captures before adding up the material.
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-37.c2-01`
- **uninterested** (adapter-needed): Knight takes queen.
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-37`
- **uninterested** (adapter-needed): Knight takes queen. Count the sequence, not just this capture.
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-37.c2-01`
- **uninterested-but-interested** (adapter-needed): The queen is off the board, taken by the knight.
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-37`
- **uninterested-but-interested** (adapter-needed): A queen has gone, but I'm not closing the material ledger on a single capture.
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-37.c2-01`

## delivery.first-move-purpose / ordinary / primary

**Scope:** legal · **Claims:** recorded-recapture · **Fixture:** comparative-22:positive

Replay the immediate legal recapture. Correctly identify the capturing knight and pawn taken. No whole-exchange claim.

- **analytical** (adapter-needed): The knight recaptures a pawn on the same spot.
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-22`
- **analytical** (adapter-needed): The knight recaptures the pawn that just captured on that square.
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-22.c2-01`
- **enthusiastic** (adapter-needed): The knight takes a pawn back!
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-22`
- **enthusiastic** (adapter-needed): The knight takes back the pawn on the same square, restoring that part of the exchange.
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-22.c2-01`
- **uninterested** (adapter-needed): Knight takes back the pawn.
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-22`
- **uninterested** (adapter-needed): Pawn recaptured by the knight.
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-22.c2-01`
- **uninterested-but-interested** (adapter-needed): The knight takes its turn in the exchange, capturing the pawn.
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-22`
- **uninterested-but-interested** (adapter-needed): The knight takes back the pawn. No final tally yet.
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-22.c2-01`

## delivery.first-move-purpose / ordinary / primary

**Scope:** legal · **Claims:** recorded-recapture · **Fixture:** comparative-24:positive

Replay the immediate legal recapture. Correctly identify the bishop and knight taken. No net piece gain from this single event.

- **analytical** (adapter-needed): The bishop recaptures on the spot where the knight just took.
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-24`
- **analytical** (adapter-needed): The bishop takes back on the same square where the opposing knight captured.
  - `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-24.c2-01`
- **enthusiastic** (adapter-needed): The bishop takes the knight back!
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-24`
- **enthusiastic** (adapter-needed): The bishop answers the knight's capture by taking the knight back!
  - `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-24.c2-01`
- **uninterested** (adapter-needed): Bishop takes back the knight.
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-24`
- **uninterested** (adapter-needed): Bishop recaptures the knight.
  - `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-24.c2-01`
- **uninterested-but-interested** (adapter-needed): The exchange comes back around to the bishop, which takes the knight.
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-24`
- **uninterested-but-interested** (adapter-needed): The knight's visit is brief: the bishop takes it back.
  - `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-24.c2-01`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** additional-friendly-geometric-guard · **Fixture:** c2-reinforce-piece:positive

Stable friendly target was geometrically defended before and remains defended by a surviving prior guard; new distinct mover guard is present afterward; do not imply legal recapture. Candidate.2 new guarded route; do not activate.

- **analytical** (adapter-needed): {attacker_np} gives {target_np} an extra defender, rather than creating the first one.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.reinforce-piece.c2-01`
- **analytical** (adapter-needed): Instead of relying on the original defender alone, {target_np} now also has support from {attacker_np}.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.reinforce-piece.c2-02`
- **analytical** (adapter-needed): The defensive relationship is new even though the target was already protected: {attacker_np} now guards {target_np}.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.reinforce-piece.c2-03`
- **enthusiastic** (adapter-needed): There was already support for {target_np}, and {attacker_np} adds another layer of protection!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.reinforce-piece.c2-01`
- **enthusiastic** (adapter-needed): Look at how the pieces are working together: {attacker_np} is now another guard for {target_np}.
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.reinforce-piece.c2-02`
- **enthusiastic** (adapter-needed): This is reinforcement, not a rescue from being undefended: {attacker_np} adds support to {target_np}.
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.reinforce-piece.c2-03`
- **uninterested** (adapter-needed): Extra support for {target_np} from {attacker_np}.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.reinforce-piece.c2-01`
- **uninterested** (adapter-needed): {attacker_np} adds to the existing defence of {target_np}.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.reinforce-piece.c2-02`
- **uninterested** (adapter-needed): Already defended; {attacker_np} now also guards {target_np}.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.reinforce-piece.c2-03`
- **uninterested-but-interested** (adapter-needed): {target_np} already had a guard; {attacker_np} has joined the detail.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.reinforce-piece.c2-01`
- **uninterested-but-interested** (adapter-needed): One more guard for {target_np}, courtesy of {attacker_np}.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.reinforce-piece.c2-02`
- **uninterested-but-interested** (adapter-needed): No emergency rescue here, just {attacker_np} adding another guard to {target_np}.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.reinforce-piece.c2-03`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** contact · **Fixture:** legacy-delivery.quiet-evidence:positive

Select a relevant exact board change such as piece guard, bishop ray or meaningful mobility. No filler in lieu of a supported observation.

- **analytical** (adapter-needed): {verified_observation_clause}. That’s the useful change on the board.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.delivery.quiet-evidence`
- **enthusiastic** (adapter-needed): Here’s a detail worth spotting. {verified_observation_clause}.
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.delivery.quiet-evidence`
- **uninterested** (adapter-needed): {verified_observation_clause}.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.delivery.quiet-evidence`
- **uninterested-but-interested** (adapter-needed): {verified_observation_clause}. A quiet move can still change the work a piece is doing.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.delivery.quiet-evidence`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** extra-friendly-pawn-guard · **Fixture:** comparative-17:positive

The pawn move adds a guard to the advanced friendly pawn, which already had another guard before the move.

- **analytical** (adapter-needed): The pawn reinforces {target_np}, which was already defended.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-17`
- **analytical** (adapter-needed): Rather than defending an exposed pawn for the first time, this move gives {target_np} a second source of support.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-17.c2-01`
- **enthusiastic** (adapter-needed): That pawn gives {target_np} another layer of protection!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-17`
- **enthusiastic** (adapter-needed): The pawn was already defended, and now {target_np} has an extra guard!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-17.c2-01`
- **uninterested** (adapter-needed): Extra pawn support for {target_np}.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-17`
- **uninterested** (adapter-needed): Another defender for {target_np}, not the first.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-17.c2-01`
- **uninterested-but-interested** (adapter-needed): Already defended, {target_np} gets another guard.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-17`
- **uninterested-but-interested** (adapter-needed): {target_np} was already looked after; the move adds to the security detail.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-17.c2-01`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** first-friendly-geometric-guard · **Fixture:** c2-first-guard:positive

Same friendly target has no geometric guards before and exactly the newly established mover guard after; never guarantee legal recapture. Candidate.2 new guarded route; do not activate.

- **analytical** (adapter-needed): {target_np} was unprotected before this move, but {attacker_np} now guards it.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.first-guard.c2-01`
- **analytical** (adapter-needed): The important change is the new protection of {target_np}, which had no defender before {attacker_np} moved.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.first-guard.c2-02`
- **enthusiastic** (adapter-needed): Look at the new partnership: {attacker_np} has given {target_np} its first defender.
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.first-guard.c2-01`
- **enthusiastic** (adapter-needed): Notice what was missing before: {attacker_np} now guards {target_np}, which had no defender.
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.first-guard.c2-02`
- **uninterested** (adapter-needed): {target_np} was undefended; {attacker_np} now guards it.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.first-guard.c2-01`
- **uninterested** (adapter-needed): First guard for {target_np}: {attacker_np}.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.first-guard.c2-02`
- **uninterested-but-interested** (adapter-needed): {target_np} was on its own; {attacker_np} is now providing support.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.first-guard.c2-01`
- **uninterested-but-interested** (adapter-needed): The defence of {target_np} was rather empty until {attacker_np} joined in.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.first-guard.c2-02`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** lost-guard, last-defender, legal-bishop-capture · **Fixture:** comparative-34:positive

Exact event proves prior queen geometric guard, its disappearance, no friendly geometric guards remaining, and a legal opposing knight capture on the bishop. Do not infer net gain.

- **analytical** (adapter-needed): Moving the queen left the bishop unprotected, allowing the opposing knight to capture it.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-34`
- **analytical** (adapter-needed): The bishop depended on the queen for its last line of defence. With the queen gone from that duty, the knight can capture the bishop.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-34.c2-01`
- **enthusiastic** (adapter-needed): The queen moves away and leaves the bishop undefended!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-34`
- **enthusiastic** (adapter-needed): Look at what the queen was doing before it moved: it was the bishop's only defender, and now the knight can take the bishop!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-34.c2-01`
- **uninterested** (adapter-needed): Bishop left undefended.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-34`
- **uninterested** (adapter-needed): The queen stopped guarding the bishop. The knight can take it.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-34.c2-01`
- **uninterested-but-interested** (adapter-needed): The queen leaves the bishop to fend for itself. The opposing knight can take it.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-34`
- **uninterested-but-interested** (adapter-needed): The queen had another job before it moved: defending the bishop. Now the knight can take the bishop.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-34.c2-01`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** new-central-pawn-attack · **Fixture:** comparative-14:positive

The pawn advances and newly attacks an opposing central pawn. Do not mention any later observed or hypothetical recovery.

- **analytical** (adapter-needed): That advance gives the pawn an attack on the other side’s central pawn.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-14`
- **enthusiastic** (adapter-needed): The pawn pushes up to challenge the opposing pawn in the centre!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-14`
- **uninterested** (adapter-needed): The pawn now attacks the opposing central pawn.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-14`
- **uninterested-but-interested** (adapter-needed): Another pawn joins the contest for the centre. It attacks the opposing pawn there.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-14`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** new-friendly-pawn-guard · **Fixture:** comparative-5:positive

The replay that develops the knight adds a guard to its own central pawn. A friendly pawn occupying an attacked square is defended in coaching prose.

- **analytical** (adapter-needed): {attacker_np} adds protection to {target_np} in the centre.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-5`
- **enthusiastic** (adapter-needed): Notice the extra support in the centre: {attacker_np} now guards {target_np}!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-5`
- **uninterested** (adapter-needed): {attacker_np} now guards {target_np}.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-5`
- **uninterested-but-interested** (adapter-needed): There is more support for {target_np} now that {attacker_np} guards it.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-5`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** new-knight-attack · **Fixture:** comparative-29:positive

The knight move creates an attack on the opposing bishop. Neither the offensive outcome nor the knight’s overall safety is implied.

- **analytical** (adapter-needed): The knight’s new position puts the opposing bishop under attack.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-29`
- **enthusiastic** (adapter-needed): The knight now attacks the bishop!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-29`
- **uninterested** (adapter-needed): Knight attacks bishop.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-29`
- **uninterested-but-interested** (adapter-needed): The knight changes its target. The bishop is now under attack.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-29`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** persistent-double-queen-attack, new-rook-attack · **Fixture:** comparative-36:positive

Two queen attackers persist after the bishop move; the moved bishop now attacks the opposing rook. Do not imply either capture is legal unless checked separately.

- **analytical** (adapter-needed): The bishop now attacks the rook, but neither of the two attacks on its own queen has been removed.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-36`
- **analytical** (adapter-needed): The new attack on the rook does not remove either of the two attacks on the queen.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-36.c2-01`
- **enthusiastic** (adapter-needed): The bishop attacks the rook, but the queen is still under attack from two pieces!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-36`
- **enthusiastic** (adapter-needed): Watch both sides of the board: the bishop now attacks the rook, but the two attacks on its own queen are still there!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-36.c2-01`
- **uninterested** (adapter-needed): Rook attacked. So is the bishop’s queen.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-36`
- **uninterested** (adapter-needed): Rook newly attacked. Queen still attacked twice.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-36.c2-01`
- **uninterested-but-interested** (adapter-needed): The bishop gives the rook something to think about. Its own queen still has two attackers.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-36`
- **uninterested-but-interested** (adapter-needed): The bishop has found a new target, but the queen's two attackers haven't gone anywhere.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-36.c2-01`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** recorded-bishop-capture, new-double-queen-attack · **Fixture:** comparative-35:positive

Confirm the legal bishop capture and two new enemy-queen attacks created by that move, one direct and one uncovered. No final material gain.

- **analytical** (adapter-needed): Taking the bishop also opens an attacking line for the knight’s own queen, so both pieces now attack the opposing queen.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-35`
- **analytical** (adapter-needed): The important detail is not just the bishop capture. The knight attacks the enemy queen from its new square and uncovers a second attack by its own queen.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-35.c2-01`
- **enthusiastic** (adapter-needed): The knight takes the bishop, and now two pieces attack the queen!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-35`
- **enthusiastic** (adapter-needed): Two attacks on the queen from one capture! The knight takes the bishop while opening a line for its own queen.
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-35.c2-01`
- **uninterested** (adapter-needed): Bishop taken. Two pieces now attack the queen.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-35`
- **uninterested** (adapter-needed): Bishop taken; knight and queen now attack the other queen.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-35.c2-01`
- **uninterested-but-interested** (adapter-needed): The bishop is gone and the queen has two new attackers. The knight took the bishop and opened a line for its own queen.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-35`
- **uninterested-but-interested** (adapter-needed): The knight has taken a bishop and opened a line for its queen. Two attacks on the opposing queen, which is actually rather interesting.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-35.c2-01`

## delivery.quiet-evidence / ordinary / primary

**Scope:** geometric · **Claims:** recorded-pawn-capture, new-bishop-attack · **Fixture:** comparative-8:positive

Replay that the pawn takes a pawn and attacks the opposing bishop as a new board relationship. No legal future capture or net gain claim.

- **analytical** (adapter-needed): After the capture, the pawn also attacks the opposing bishop.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-8`
- **enthusiastic** (adapter-needed): That pawn takes another pawn and attacks the bishop in the same move!
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-8`
- **uninterested** (adapter-needed): Pawn takes pawn. Bishop attacked.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-8`
- **uninterested-but-interested** (adapter-needed): The pawn has taken a pawn and put the bishop under pressure.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-8`

## delivery.quiet-evidence / ordinary / primary

**Scope:** legal · **Claims:** last-guard-abandoned, legal-target-capture · **Fixture:** c2-last-guard-lost:positive

Mover was last geometric guard of same friendly target; moves away; zero guards remain; named opponent attacker has immediate legal capture of that target from exact post-move board. No profitability claim. Candidate.2 new guarded route; do not activate.

- **analytical** (adapter-needed): Moving {defender_np} leaves {target_np} without a defender, and {attacker_np} can now capture it.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.last-guard-lost.c2-01`
- **analytical** (adapter-needed): The move removes the last protection of {target_np}. Its former defender was {defender_np}, and {attacker_np} has a legal capture.
  - `v5.1.delivery.quiet-evidence.analytical.ordinary.last-guard-lost.c2-02`
- **enthusiastic** (adapter-needed): Watch the piece left behind: {defender_np} was the last guard of {target_np}, and now {attacker_np} can take it.
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.last-guard-lost.c2-01`
- **enthusiastic** (adapter-needed): The danger is not just where {defender_np} goes, but what it leaves exposed: {target_np} can be captured by {attacker_np}.
  - `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.last-guard-lost.c2-02`
- **uninterested** (adapter-needed): {defender_np} abandons {target_np}; {attacker_np} can take it.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.last-guard-lost.c2-01`
- **uninterested** (adapter-needed): Last guard gone: {defender_np}; now {attacker_np} can take {target_np}.
  - `v5.1.delivery.quiet-evidence.uninterested.ordinary.last-guard-lost.c2-02`
- **uninterested-but-interested** (adapter-needed): {defender_np} has left its defensive job, and {attacker_np} can now take {target_np}.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.last-guard-lost.c2-01`
- **uninterested-but-interested** (adapter-needed): The important piece here is the one left behind. Without {defender_np}, {target_np} can be taken by {attacker_np}.
  - `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.last-guard-lost.c2-02`

## delivery.tactical-connection / explain-prose / primary

**Scope:** conditional · **Claims:** ray, acceptance, recovery · **Fixture:** legacy-zwischencheck:positive

One specific illustrated branch with legal causally connected action and consequence. A bare engine PV does not prove an unavoidable reply. Project exactly the supported relation.

- **analytical** (adapter-needed): {conditional_reply_clause}. In that case, {conditional_payoff_clause}.
  - `v5.1.delivery.tactical-connection.analytical.explain-prose.zwischencheck`
- **enthusiastic** (adapter-needed): Watch how that reply changes the next move. {conditional_payoff_clause}.
  - `v5.1.delivery.tactical-connection.enthusiastic.explain-prose.zwischencheck`
- **uninterested** (adapter-needed): In this line, {conditional_payoff_clause}.
  - `v5.1.delivery.tactical-connection.uninterested.explain-prose.zwischencheck`
- **uninterested-but-interested** (adapter-needed): That reply changes what happens next. {conditional_payoff_clause}.
  - `v5.1.delivery.tactical-connection.uninterested-but-interested.explain-prose.zwischencheck`

## delivery.tactical-connection / ordinary / primary

**Scope:** conditional · **Claims:** legal-pawn-push, conditional-knight-attack · **Fixture:** comparative-6:positive

The proposed reply advances an opposing central pawn and introduces a geometric attack on the just-developed knight. No better-move or best-reply claim.

- **analytical** (adapter-needed): The opposing central pawn can legally advance and attack the knight.
  - `v5.1.delivery.tactical-connection.analytical.ordinary.comparative-6`
- **enthusiastic** (adapter-needed): There’s a pawn push to watch. If that pawn advances, it attacks the knight!
  - `v5.1.delivery.tactical-connection.enthusiastic.ordinary.comparative-6`
- **uninterested** (adapter-needed): The central pawn can advance with an attack on the knight.
  - `v5.1.delivery.tactical-connection.uninterested.ordinary.comparative-6`
- **uninterested-but-interested** (adapter-needed): The knight might have to move again. The opposing pawn can advance and attack it.
  - `v5.1.delivery.tactical-connection.uninterested-but-interested.ordinary.comparative-6`

## delivery.tactical-connection / ordinary / primary

**Scope:** conditional · **Claims:** legal-quiet-fork, geometric-targets · **Fixture:** comparative-27:positive

From the board after the recorded knight move, a legal queen reply attacks the knight and rook. This is a branch example, not the actual reply or a material promise.

- **analytical** (adapter-needed): There’s a legal queen move that attacks the knight and rook at the same time.
  - `v5.1.delivery.tactical-connection.analytical.ordinary.comparative-27`
- **enthusiastic** (adapter-needed): Watch the queen here. It can attack the knight and rook together!
  - `v5.1.delivery.tactical-connection.enthusiastic.ordinary.comparative-27`
- **uninterested** (adapter-needed): The queen can fork the knight and rook.
  - `v5.1.delivery.tactical-connection.uninterested.ordinary.comparative-27`
- **uninterested-but-interested** (adapter-needed): The queen has one move that gives both the knight and rook a problem.
  - `v5.1.delivery.tactical-connection.uninterested-but-interested.ordinary.comparative-27`

## endgame.king-support / ordinary / primary

**Scope:** geometric · **Claims:** king-new-friendly-pawn-guard, endgame-context · **Fixture:** c2-king-covers-pawn:positive

Exact recorded king step in a verified endgame context adds geometric protection to the same friendly pawn; no promise of advance or promotion. Candidate.2 new guarded route; do not activate.

- **analytical** (adapter-needed): The king has moved close enough to support {target_np}, taking on an active role in the endgame.
  - `v5.1.endgame.king-support.analytical.ordinary.king-covers-pawn.c2-01`
- **analytical** (adapter-needed): The king itself now guards {target_np}, adding a defensive role to its move.
  - `v5.1.endgame.king-support.analytical.ordinary.king-covers-pawn.c2-02`
- **enthusiastic** (adapter-needed): The king can help in the endgame too, and this move puts it in a position to guard {target_np}!
  - `v5.1.endgame.king-support.enthusiastic.ordinary.king-covers-pawn.c2-01`
- **enthusiastic** (adapter-needed): Notice the king becoming a supporting piece here: it now guards {target_np}.
  - `v5.1.endgame.king-support.enthusiastic.ordinary.king-covers-pawn.c2-02`
- **uninterested** (adapter-needed): King now guards {target_np}.
  - `v5.1.endgame.king-support.uninterested.ordinary.king-covers-pawn.c2-01`
- **uninterested** (adapter-needed): New king support for {target_np}.
  - `v5.1.endgame.king-support.uninterested.ordinary.king-covers-pawn.c2-02`
- **uninterested-but-interested** (adapter-needed): The king is doing a little more than staying out of trouble; it now guards {target_np}.
  - `v5.1.endgame.king-support.uninterested-but-interested.ordinary.king-covers-pawn.c2-01`
- **uninterested-but-interested** (adapter-needed): An active king has its uses. This one now supports {target_np}.
  - `v5.1.endgame.king-support.uninterested-but-interested.ordinary.king-covers-pawn.c2-02`

## endgame.opposition / ordinary / primary

**Scope:** geometric · **Claims:** opposition · **Fixture:** legacy-endgame.opposition:positive

Use this wording only for direct opposition: kings face each other on a file or rank with exactly one square between them. No claim of zugzwang or victory without more evidence.

- **analytical** (adapter-needed): The kings face each other with one square between them. Neither king can step into that gap.
  - `v5.1.endgame.opposition.analytical.ordinary.endgame.opposition`
- **enthusiastic** (adapter-needed): Look at the space between the kings. There’s just one square between them!
  - `v5.1.endgame.opposition.enthusiastic.ordinary.endgame.opposition`
- **uninterested** (adapter-needed): One square between the kings. Neither can enter it.
  - `v5.1.endgame.opposition.uninterested.ordinary.endgame.opposition`
- **uninterested-but-interested** (adapter-needed): The kings are facing off. That middle square is off limits to both.
  - `v5.1.endgame.opposition.uninterested-but-interested.ordinary.endgame.opposition`

## endgame.rook-behind-passer / ordinary / primary

**Scope:** geometric · **Claims:** rook-behind-passer · **Fixture:** legacy-endgame.rook-behind-passer:positive

Rook is behind the passer relative to the pawn’s advance and shares a clear line to it. Candidate covers own and enemy passer without equating attacker and defender.

- **analytical** (adapter-needed): The rook has a clear line to the passed pawn from behind it. It can keep that line as the pawn advances along the file if nothing intervenes.
  - `v5.1.endgame.rook-behind-passer.analytical.ordinary.endgame.rook-behind-passer`
- **enthusiastic** (adapter-needed): Notice where the rook sits. It’s right behind the passed pawn on the same file!
  - `v5.1.endgame.rook-behind-passer.enthusiastic.ordinary.endgame.rook-behind-passer`
- **uninterested** (adapter-needed): Rook behind the passed pawn.
  - `v5.1.endgame.rook-behind-passer.uninterested.ordinary.endgame.rook-behind-passer`
- **uninterested-but-interested** (adapter-needed): The rook has a view of the passed pawn from behind. Keep an eye on that file.
  - `v5.1.endgame.rook-behind-passer.uninterested-but-interested.ordinary.endgame.rook-behind-passer`

## grade.best / ordinary / reaction

**Scope:** verified · **Claims:** reaction · **Fixture:** legacy-grade.best:positive

Requires the final non-provisional Best label. Do not describe the engine result as mathematical proof or suggest other moves were bad.

- **analytical** (adapter-needed): This was the top choice in the analysis.
  - `v5.1.grade.best.analytical.ordinary.grade.best`
- **enthusiastic** (adapter-needed): That matches the engine’s top choice. Nice!
  - `v5.1.grade.best.enthusiastic.ordinary.grade.best`
- **uninterested** (adapter-needed): Top engine choice.
  - `v5.1.grade.best.uninterested.ordinary.grade.best`
- **uninterested-but-interested** (adapter-needed): The engine would make the same choice here, too.
  - `v5.1.grade.best.uninterested-but-interested.ordinary.grade.best`

## grade.blunder / ordinary / reaction

**Scope:** verified · **Claims:** reaction · **Fixture:** legacy-grade.blunder:positive

Requires a final non-provisional Blunder label. Do not assume a won game was thrown away or that the move lost a specific piece.

- **analytical** (adapter-needed): The move led to a much worse evaluation. Compare from the original position.
  - `v5.1.grade.blunder.analytical.ordinary.grade.blunder`
- **enthusiastic** (adapter-needed): A big drop here. Take another look from before the move.
  - `v5.1.grade.blunder.enthusiastic.ordinary.grade.blunder`
- **uninterested** (adapter-needed): Big drop.
  - `v5.1.grade.blunder.uninterested.ordinary.grade.blunder`
- **uninterested-but-interested** (adapter-needed): That’s a sharp turn downhill. Rewind one move and have another look.
  - `v5.1.grade.blunder.uninterested-but-interested.ordinary.grade.blunder`

## grade.book / ordinary / reaction

**Scope:** verified · **Claims:** final-book-label, verified-opening-prefix · **Fixture:** c2-book-confirmed:positive

Final Book classification and exact active-prefix match to versioned opening data; only reaction after separate supported lesson; not proof of best play. Candidate.2 new guarded route; do not activate.

- **analytical** (evidence-needed): This move follows a known opening line.
  - `v5.1.grade.book.analytical.ordinary.book-confirmed.c2-01`
- **enthusiastic** (evidence-needed): That's a recognised opening move!
  - `v5.1.grade.book.enthusiastic.ordinary.book-confirmed.c2-01`
- **uninterested** (evidence-needed): Known opening line.
  - `v5.1.grade.book.uninterested.ordinary.book-confirmed.c2-01`
- **uninterested-but-interested** (evidence-needed): The opening book has seen this one before.
  - `v5.1.grade.book.uninterested-but-interested.ordinary.book-confirmed.c2-01`

## grade.brilliant / ordinary / reaction

**Scope:** verified · **Claims:** reaction · **Fixture:** legacy-grade.brilliant:positive

Requires the final non-provisional Brilliant label. Offer only a short reaction after the evidence, with no claims about the tactic, sacrifice or uniqueness.

- **analytical** (adapter-needed): Brilliant. The explanation above shows what makes this stand out.
  - `v5.1.grade.brilliant.analytical.ordinary.grade.brilliant`
- **enthusiastic** (adapter-needed): That’s a brilliant move!
  - `v5.1.grade.brilliant.enthusiastic.ordinary.grade.brilliant`
- **uninterested** (adapter-needed): Brilliant.
  - `v5.1.grade.brilliant.uninterested.ordinary.grade.brilliant`
- **uninterested-but-interested** (adapter-needed): Brilliant. That one deserves a closer look.
  - `v5.1.grade.brilliant.uninterested-but-interested.ordinary.grade.brilliant`

## grade.catastrophe / ordinary / reaction

**Scope:** verified · **Claims:** reaction · **Fixture:** catastrophe:positive

Future only. Require a final independently approved versioned Catastrophe label and separate proof if the card mentions a mating consequence. No new classification implied.

- **analytical** (blocked): The analysis grades this as an exceptionally severe error.
  - `v5.1.grade.catastrophe.analytical.ordinary.catastrophe`
- **enthusiastic** (blocked): A severe drop here. Rewind and look at the last position.
  - `v5.1.grade.catastrophe.enthusiastic.ordinary.catastrophe`
- **uninterested** (blocked): Severe error.
  - `v5.1.grade.catastrophe.uninterested.ordinary.catastrophe`
- **uninterested-but-interested** (blocked): That’s a steep drop. This is the position I’d go back to.
  - `v5.1.grade.catastrophe.uninterested-but-interested.ordinary.catastrophe`

## grade.excellent / ordinary / reaction

**Scope:** verified · **Claims:** reaction · **Fixture:** legacy-grade.excellent:positive

Requires the final non-provisional Excellent label. No quantified comparison or tactical cause.

- **analytical** (adapter-needed): The review grades this as excellent.
  - `v5.1.grade.excellent.analytical.ordinary.grade.excellent`
- **enthusiastic** (adapter-needed): Excellent move!
  - `v5.1.grade.excellent.enthusiastic.ordinary.grade.excellent`
- **uninterested** (adapter-needed): Excellent.
  - `v5.1.grade.excellent.uninterested.ordinary.grade.excellent`
- **uninterested-but-interested** (adapter-needed): Excellent. I’d be happy with that move.
  - `v5.1.grade.excellent.uninterested-but-interested.ordinary.grade.excellent`

## grade.forced / ordinary / reaction

**Scope:** legal · **Claims:** final-forced-label, one-legal-move · **Fixture:** c2-forced-only-legal:positive

Final Forced classification and exactly one legal move before actual move, verified via complete legal enumeration; not all forced labels necessarily mean this. Candidate.2 new guarded route; do not activate.

- **analytical** (evidence-needed): There was no other legal move in this position.
  - `v5.1.grade.forced.analytical.ordinary.forced-only-legal.c2-01`
- **enthusiastic** (evidence-needed): Only one legal move was available here.
  - `v5.1.grade.forced.enthusiastic.ordinary.forced-only-legal.c2-01`
- **uninterested** (evidence-needed): Only legal move.
  - `v5.1.grade.forced.uninterested.ordinary.forced-only-legal.c2-01`
- **uninterested-but-interested** (evidence-needed): Not much of a decision: there was only one legal move.
  - `v5.1.grade.forced.uninterested-but-interested.ordinary.forced-only-legal.c2-01`

## grade.good / ordinary / reaction

**Scope:** verified · **Claims:** reaction · **Fixture:** legacy-grade.good:positive

Requires the final non-provisional Good label. No asserted plan, weakness or lost opportunity.

- **analytical** (adapter-needed): The review grades this as a good choice.
  - `v5.1.grade.good.analytical.ordinary.grade.good`
- **enthusiastic** (adapter-needed): A good move here.
  - `v5.1.grade.good.enthusiastic.ordinary.grade.good`
- **uninterested** (adapter-needed): Good.
  - `v5.1.grade.good.uninterested.ordinary.grade.good`
- **uninterested-but-interested** (adapter-needed): Good. I’d keep that option in mind.
  - `v5.1.grade.good.uninterested-but-interested.ordinary.grade.good`

## grade.great / ordinary / reaction

**Scope:** verified · **Claims:** reaction · **Fixture:** legacy-grade.great:positive

Requires the final non-provisional Great label under the active classifier. No implication of uniqueness, defensive necessity or proof of a tactic.

- **analytical** (adapter-needed): Great move. This is a useful position to revisit.
  - `v5.1.grade.great.analytical.ordinary.grade.great`
- **enthusiastic** (adapter-needed): Great move. That’s one to remember!
  - `v5.1.grade.great.enthusiastic.ordinary.grade.great`
- **uninterested** (adapter-needed): Great move.
  - `v5.1.grade.great.uninterested.ordinary.grade.great`
- **uninterested-but-interested** (adapter-needed): Great. That one earns a second look.
  - `v5.1.grade.great.uninterested-but-interested.ordinary.grade.great`

## grade.inaccuracy / ordinary / reaction

**Scope:** engine-supported · **Claims:** final-inaccuracy-label, comparable-better-alternative · **Fixture:** c2-inaccuracy-comparison:positive

Final non-provisional Inaccuracy label plus distinct compatible same-root stronger alternative; reaction only after separately supported substantive lesson. Candidate.2 new guarded route; do not activate.

- **analytical** (evidence-needed): The analysis found a better option from this position.
  - `v5.1.grade.inaccuracy.analytical.ordinary.inaccuracy-comparison.c2-01`
- **enthusiastic** (evidence-needed): There was a more accurate choice available here.
  - `v5.1.grade.inaccuracy.enthusiastic.ordinary.inaccuracy-comparison.c2-01`
- **uninterested** (evidence-needed): A better choice was available.
  - `v5.1.grade.inaccuracy.uninterested.ordinary.inaccuracy-comparison.c2-01`
- **uninterested-but-interested** (evidence-needed): Not the worst move, but the analysis found a better option.
  - `v5.1.grade.inaccuracy.uninterested-but-interested.ordinary.inaccuracy-comparison.c2-01`

## grade.miss / ordinary / reaction

**Scope:** verified · **Claims:** reaction · **Fixture:** legacy-grade.miss:positive

Requires the final non-provisional Miss label and exact distinct better opportunity for coaching composition. Does not imply what the opportunity won.

- **analytical** (adapter-needed): The review identified a missed opportunity. Compare the choices from the same position.
  - `v5.1.grade.miss.analytical.ordinary.grade.miss`
- **enthusiastic** (adapter-needed): There was a stronger opportunity here. Try the position again!
  - `v5.1.grade.miss.enthusiastic.ordinary.grade.miss`
- **uninterested** (adapter-needed): Opportunity missed.
  - `v5.1.grade.miss.uninterested.ordinary.grade.miss`
- **uninterested-but-interested** (adapter-needed): The stronger option was on the board. This is where I’d go back to look for it.
  - `v5.1.grade.miss.uninterested-but-interested.ordinary.grade.miss`

## grade.mistake / ordinary / reaction

**Scope:** verified · **Claims:** reaction · **Fixture:** legacy-grade.mistake:positive

Requires a final non-provisional Mistake label. Place after a separately supported lesson. Do not assert a particular cause.

- **analytical** (adapter-needed): The review marks this as a mistake. Revisit the position before the move.
  - `v5.1.grade.mistake.analytical.ordinary.grade.mistake`
- **enthusiastic** (adapter-needed): This one’s worth a second try.
  - `v5.1.grade.mistake.enthusiastic.ordinary.grade.mistake`
- **uninterested** (adapter-needed): A mistake here.
  - `v5.1.grade.mistake.uninterested.ordinary.grade.mistake`
- **uninterested-but-interested** (adapter-needed): That’s the decision I’d rewind to.
  - `v5.1.grade.mistake.uninterested-but-interested.ordinary.grade.mistake`

## lifecycle.continued / explain-prose / consequence

**Scope:** verified · **Claims:** recorded-exchange, material-interval · **Fixture:** comparative-40:positive

Requires exact rooted recorded-only interval from the board before the queen capture to after the rook captures the knight. Include every capture in that window and conventional material accounting. Do not describe move 37 this way.

- **analytical** (evidence-needed): Across these four captures, White took a queen and bishop while Black took a rook and knight. That is a net gain of four points for White over this interval.
  - `v5.1.lifecycle.continued.analytical.explain-prose.comparative-40`
- **analytical** (evidence-needed): Over these four captures, White gained a queen and bishop at the cost of a rook and knight, a net four points by standard piece values.
  - `v5.1.lifecycle.continued.analytical.explain-prose.comparative-40.c2-01`
- **enthusiastic** (evidence-needed): Count all four captures: White takes a queen and bishop for a rook and knight, gaining four material points over this interval!
  - `v5.1.lifecycle.continued.enthusiastic.explain-prose.comparative-40`
- **enthusiastic** (evidence-needed): Now the full four-capture interval makes sense: White took a queen and bishop, gave up a rook and knight, and gained four points of material!
  - `v5.1.lifecycle.continued.enthusiastic.explain-prose.comparative-40.c2-01`
- **uninterested** (evidence-needed): Queen and bishop for rook and knight. Four points gained by White over this interval.
  - `v5.1.lifecycle.continued.uninterested.explain-prose.comparative-40`
- **uninterested** (evidence-needed): Four captures: White gained four material points over this interval.
  - `v5.1.lifecycle.continued.uninterested.explain-prose.comparative-40.c2-01`
- **uninterested-but-interested** (evidence-needed): The queen capture was only one entry in the ledger. Across all four captures, White gained four material points.
  - `v5.1.lifecycle.continued.uninterested-but-interested.explain-prose.comparative-40`
- **uninterested-but-interested** (evidence-needed): The ledger for these four captures is finally clearer: queen and bishop for rook and knight, four points in White's favour.
  - `v5.1.lifecycle.continued.uninterested-but-interested.explain-prose.comparative-40.c2-01`

## lifecycle.continued / explain-prose / consequence

**Scope:** verified · **Claims:** same-episode-material-interval, explicit-bounded-payoff · **Fixture:** c2-historical-interval:positive

Both clauses refer to exact same actual ancestry, stable event linkage and closed measured interval with all captures, promotions and standard piece values; no promise of future material or causal sacrifice without extra evidence. Candidate.2 new guarded route; do not activate.

- **analytical** (evidence-needed): {prior_event_clause}. {actual_payoff_clause}.
  - `v5.1.lifecycle.continued.analytical.explain-prose.historical-interval.c2-01`
- **enthusiastic** (evidence-needed): Follow the material across the moves: {prior_event_clause}. {actual_payoff_clause}.
  - `v5.1.lifecycle.continued.enthusiastic.explain-prose.historical-interval.c2-01`
- **uninterested** (evidence-needed): {prior_event_clause}; {actual_payoff_clause}.
  - `v5.1.lifecycle.continued.uninterested.explain-prose.historical-interval.c2-01`
- **uninterested-but-interested** (evidence-needed): The first entry isn't the whole ledger: {prior_event_clause}. {actual_payoff_clause}.
  - `v5.1.lifecycle.continued.uninterested-but-interested.explain-prose.historical-interval.c2-01`

## lifecycle.continued / ordinary / consequence

**Scope:** verified · **Claims:** earlier-attack, interrupted-interval, restored-relation · **Fixture:** c2-attack-restored:positive

Same stable tracks on actual ancestry, earlier geometric attack ended, at least one intervening position lacked relation, current move restores it; no claim of capture or purpose. Candidate.2 new guarded route; do not activate.

- **analytical** (evidence-needed): The earlier attack by {attacker_np} on {target_np} has returned after being interrupted.
  - `v5.1.lifecycle.continued.analytical.ordinary.attack-restored.c2-01`
- **enthusiastic** (evidence-needed): Look, the same attacking idea is back! {attacker_np} once again attacks {target_np}.
  - `v5.1.lifecycle.continued.enthusiastic.ordinary.attack-restored.c2-01`
- **uninterested** (evidence-needed): Attack restored: {attacker_np} against {target_np}.
  - `v5.1.lifecycle.continued.uninterested.ordinary.attack-restored.c2-01`
- **uninterested-but-interested** (evidence-needed): I thought that attack was out of the picture. {attacker_np} is attacking {target_np} again.
  - `v5.1.lifecycle.continued.uninterested-but-interested.ordinary.attack-restored.c2-01`

## lifecycle.continued / ordinary / consequence

**Scope:** verified · **Claims:** prior, recovery · **Fixture:** legacy-payoff:positive

Link the exact recorded earlier event to this recovery by shared piece tracks and transaction roles. Decline unrelated later captures and sibling variations.

- **analytical** (evidence-needed): The recorded sequence links the earlier move to this recovery. {actual_payoff_clause}.
  - `v5.1.lifecycle.continued.analytical.ordinary.payoff`
- **enthusiastic** (evidence-needed): Now the earlier play pays off. {actual_payoff_clause}.
  - `v5.1.lifecycle.continued.enthusiastic.ordinary.payoff`
- **uninterested** (evidence-needed): Here’s the recovery. {actual_payoff_clause}.
  - `v5.1.lifecycle.continued.uninterested.ordinary.payoff`
- **uninterested-but-interested** (evidence-needed): That earlier move has its follow-through now. {actual_payoff_clause}.
  - `v5.1.lifecycle.continued.uninterested-but-interested.ordinary.payoff`

## lifecycle.executed / ordinary / consequence

**Scope:** verified · **Claims:** earlier-geometric-attack, persistent-relation, actual-linked-capture · **Fixture:** c2-persistent-attack-capture:positive

Earlier actual same-ancestry attack interval starts before current ply; same attacker and target track IDs; relation survives through every intervening position until legal capture now; no claim of intent or gain. Candidate.2 new guarded route; do not activate.

- **analytical** (evidence-needed): {attacker_np} has now captured {target_np}, carrying through the attack that was already in place earlier.
  - `v5.1.lifecycle.executed.analytical.ordinary.persistent-attack-capture.c2-01`
- **analytical** (evidence-needed): The capture is connected to the earlier position: {attacker_np} had kept attacking {target_np} until taking it now.
  - `v5.1.lifecycle.executed.analytical.ordinary.persistent-attack-capture.c2-02`
- **enthusiastic** (evidence-needed): That earlier attack has finally turned into a capture: {attacker_np} takes {target_np}!
  - `v5.1.lifecycle.executed.enthusiastic.ordinary.persistent-attack-capture.c2-01`
- **enthusiastic** (evidence-needed): Remember the earlier attack? {attacker_np} kept its attack on {target_np} and has now made the capture.
  - `v5.1.lifecycle.executed.enthusiastic.ordinary.persistent-attack-capture.c2-02`
- **uninterested** (evidence-needed): Earlier attack carried through: {attacker_np} captures {target_np}.
  - `v5.1.lifecycle.executed.uninterested.ordinary.persistent-attack-capture.c2-01`
- **uninterested** (evidence-needed): Earlier attack completed: {attacker_np} takes {target_np}.
  - `v5.1.lifecycle.executed.uninterested.ordinary.persistent-attack-capture.c2-02`
- **uninterested-but-interested** (evidence-needed): The attack by {attacker_np} wasn't a passing detail after all; it has now captured {target_np}.
  - `v5.1.lifecycle.executed.uninterested-but-interested.ordinary.persistent-attack-capture.c2-01`
- **uninterested-but-interested** (evidence-needed): That earlier attack on {target_np} stayed relevant. {attacker_np} has finally taken it.
  - `v5.1.lifecycle.executed.uninterested-but-interested.ordinary.persistent-attack-capture.c2-02`

## lifecycle.refuted / explain-prose / consequence

**Scope:** conditional · **Claims:** capture-attacker · **Fixture:** legacy-refuted:positive

Demonstrate a legal immediate capture of the threatening piece on this branch. Do not say the attack is refuted globally unless search supports it.

- **analytical** (adapter-needed): Capturing the attacking piece is a legal reply in this line.
  - `v5.1.lifecycle.refuted.analytical.explain-prose.refuted`
- **enthusiastic** (adapter-needed): There’s a direct answer in this line! {conditional_reply_clause}.
  - `v5.1.lifecycle.refuted.enthusiastic.explain-prose.refuted`
- **uninterested** (adapter-needed): The attacker can be taken in this line.
  - `v5.1.lifecycle.refuted.uninterested.explain-prose.refuted`
- **uninterested-but-interested** (adapter-needed): There’s a direct reply available. {conditional_reply_clause}.
  - `v5.1.lifecycle.refuted.uninterested-but-interested.explain-prose.refuted`

## mate.anastasia-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.anastasia-mate:positive

Actual edge mate with rook check, knight guarding both diagonals and a friendly blocker straight in front of the checked king.

- **analytical** (adapter-needed): The rook checks along the edge and the knight covers the two diagonal escapes. The king’s own piece blocks the way between them.
  - `v5.1.mate.anastasia-mate.analytical.ordinary.mate.anastasia-mate`
- **enthusiastic** (adapter-needed): The rook checks along the edge. Look at both escapes the knight covers!
  - `v5.1.mate.anastasia-mate.enthusiastic.ordinary.mate.anastasia-mate`
- **uninterested** (adapter-needed): Rook check. The knight covers both diagonals and a friendly piece fills the gap.
  - `v5.1.mate.anastasia-mate.uninterested.ordinary.mate.anastasia-mate`
- **uninterested-but-interested** (adapter-needed): The knight covers both diagonal exits. The king’s own piece is in the middle, and the rook gives mate.
  - `v5.1.mate.anastasia-mate.uninterested-but-interested.ordinary.mate.anastasia-mate`

## mate.arabian-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.arabian-mate:positive

Actual corner mate. The knight protects the adjacent checking rook and guards the other escape.

- **analytical** (adapter-needed): The rook checks in the corner. The knight protects it and guards the other way out.
  - `v5.1.mate.arabian-mate.analytical.ordinary.mate.arabian-mate`
- **enthusiastic** (adapter-needed): See how much the knight does! It guards the rook and covers the king’s escape.
  - `v5.1.mate.arabian-mate.enthusiastic.ordinary.mate.arabian-mate`
- **uninterested** (adapter-needed): Rook gives mate. Knight guards the rook and the exit.
  - `v5.1.mate.arabian-mate.uninterested.ordinary.mate.arabian-mate`
- **uninterested-but-interested** (adapter-needed): The rook gets the finish. The knight does two jobs to make it work.
  - `v5.1.mate.arabian-mate.uninterested-but-interested.ordinary.mate.arabian-mate`

## mate.back-rank-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.back-rank-mate:positive

A rook or queen gives actual line mate along the king’s back rank, with the king’s own pieces blocking escape forward.

- **analytical** (adapter-needed): The check runs along the back row, and friendly pieces block the king from stepping forward.
  - `v5.1.mate.back-rank-mate.analytical.ordinary.mate.back-rank-mate`
- **enthusiastic** (adapter-needed): Look at the row in front of the king. Its own pieces cut off the escape!
  - `v5.1.mate.back-rank-mate.enthusiastic.ordinary.mate.back-rank-mate`
- **uninterested** (adapter-needed): Back-row mate. No way forward.
  - `v5.1.mate.back-rank-mate.uninterested.ordinary.mate.back-rank-mate`
- **uninterested-but-interested** (adapter-needed): The king’s own pieces fill the exits. The check comes straight down the back row.
  - `v5.1.mate.back-rank-mate.uninterested-but-interested.ordinary.mate.back-rank-mate`

## mate.bishop-knight-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.bishop-knight-mate:positive

Actual bishop-and-knight endgame mate with verified assistance from the other minor piece and its king. Do not hard-code the checker.

- **analytical** (adapter-needed): The bishop, knight and their king work together to contain the opposing king along the edge.
  - `v5.1.mate.bishop-knight-mate.analytical.ordinary.mate.bishop-knight-mate`
- **enthusiastic** (adapter-needed): The bishop and knight finish together, with help from their king!
  - `v5.1.mate.bishop-knight-mate.enthusiastic.ordinary.mate.bishop-knight-mate`
- **uninterested** (adapter-needed): Bishop and knight finish with help from their king.
  - `v5.1.mate.bishop-knight-mate.uninterested.ordinary.mate.bishop-knight-mate`
- **uninterested-but-interested** (adapter-needed): The bishop and knight get the credit. Their king did part of the work.
  - `v5.1.mate.bishop-knight-mate.uninterested-but-interested.ordinary.mate.bishop-knight-mate`

## mate.boden-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.boden-mate:positive

Actual mating cage with opposite-coloured bishops, one checking and one covering an otherwise open exit, with at least two friendly blockers.

- **analytical** (adapter-needed): One bishop gives check and the other guards an escape. The king’s own pieces close at least two more exits.
  - `v5.1.mate.boden-mate.analytical.ordinary.mate.boden-mate`
- **enthusiastic** (adapter-needed): The two bishops work across different diagonals. One checks and the other closes an escape!
  - `v5.1.mate.boden-mate.enthusiastic.ordinary.mate.boden-mate`
- **uninterested** (adapter-needed): Bishops work together. One checks, one guards an exit.
  - `v5.1.mate.boden-mate.uninterested.ordinary.mate.boden-mate`
- **uninterested-but-interested** (adapter-needed): The bishops split the diagonals. The checked king’s own pieces help close the exits.
  - `v5.1.mate.boden-mate.uninterested-but-interested.ordinary.mate.boden-mate`

## mate.checkmate / experimental / primary

**Scope:** verified · **Claims:** checkmate-on-board · **Fixture:** mate-experimental:positive

Completed mate on the experimental board only. Preserve the recorded result and celebration semantics.

- **analytical** (compatible): {current_event_clause} in this line. The checked side has no legal reply.
  - `v5.1.mate.checkmate.analytical.experimental.mate-experimental`
- **enthusiastic** (compatible): {current_event_clause}. That’s where this line ends!
  - `v5.1.mate.checkmate.enthusiastic.experimental.mate-experimental`
- **uninterested** (compatible): {current_event_clause} here.
  - `v5.1.mate.checkmate.uninterested.experimental.mate-experimental`
- **uninterested-but-interested** (compatible): {current_event_clause} in this line. That settles this branch.
  - `v5.1.mate.checkmate.uninterested-but-interested.experimental.mate-experimental`

## mate.checkmate / ordinary / primary

**Scope:** verified · **Claims:** checkmate-on-board · **Fixture:** mate-ordinary:positive

The checked side has zero legal responses on the replayed board. Voices must work when the viewer lost.

- **analytical** (compatible): {current_event_clause}. There’s no legal way out of check.
  - `v5.1.mate.checkmate.analytical.ordinary.mate-ordinary`
- **enthusiastic** (compatible): {current_event_clause}. That’s the finish.
  - `v5.1.mate.checkmate.enthusiastic.ordinary.mate-ordinary`
- **uninterested** (compatible): {current_event_clause}. Game over.
  - `v5.1.mate.checkmate.uninterested.ordinary.mate-ordinary`
- **uninterested-but-interested** (compatible): {current_event_clause}. The king is out of options.
  - `v5.1.mate.checkmate.uninterested-but-interested.ordinary.mate-ordinary`

## mate.damiano-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.damiano-mate:positive

Actual queen mate from the adjacent rank against a corner king. A friendly pawn directly guards the queen’s square.

- **analytical** (adapter-needed): The queen gives mate next to the corner king, and a pawn protects the queen.
  - `v5.1.mate.damiano-mate.analytical.ordinary.mate.damiano-mate`
- **enthusiastic** (adapter-needed): That pawn makes the close-up queen check work!
  - `v5.1.mate.damiano-mate.enthusiastic.ordinary.mate.damiano-mate`
- **uninterested** (adapter-needed): Queen gives mate. Pawn protects it.
  - `v5.1.mate.damiano-mate.uninterested.ordinary.mate.damiano-mate`
- **uninterested-but-interested** (adapter-needed): The queen finishes in the corner with a pawn looking after it.
  - `v5.1.mate.damiano-mate.uninterested-but-interested.ordinary.mate.damiano-mate`

## mate.dovetail-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.dovetail-mate:positive

A protected queen mates from the adjacent diagonal, with friendly blockers on the two orthogonal retreats away from the queen.

- **analytical** (adapter-needed): The protected queen checks from one step away on the diagonal. Two of the king’s pieces block the retreats.
  - `v5.1.mate.dovetail-mate.analytical.ordinary.mate.dovetail-mate`
- **enthusiastic** (adapter-needed): The queen checks from a diagonal and the king’s own pieces block the two ways back!
  - `v5.1.mate.dovetail-mate.enthusiastic.ordinary.mate.dovetail-mate`
- **uninterested** (adapter-needed): Queen checks on the diagonal. Both retreats are blocked by friendly pieces.
  - `v5.1.mate.dovetail-mate.uninterested.ordinary.mate.dovetail-mate`
- **uninterested-but-interested** (adapter-needed): A protected queen in front, friendly pieces in the way behind. The king is boxed in.
  - `v5.1.mate.dovetail-mate.uninterested-but-interested.ordinary.mate.dovetail-mate`

## mate.epaulette-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.epaulette-mate:positive

Actual queen check along an orthogonal line, with a friendly piece on each of the king’s two perpendicular neighbouring squares.

- **analytical** (adapter-needed): Two of the king’s pieces flank it and block the side exits while the queen checks straight in.
  - `v5.1.mate.epaulette-mate.analytical.ordinary.mate.epaulette-mate`
- **enthusiastic** (adapter-needed): The queen checks straight in. Look at the king’s own pieces on either side!
  - `v5.1.mate.epaulette-mate.enthusiastic.ordinary.mate.epaulette-mate`
- **uninterested** (adapter-needed): Queen checks. Both sides of the king are blocked.
  - `v5.1.mate.epaulette-mate.uninterested.ordinary.mate.epaulette-mate`
- **uninterested-but-interested** (adapter-needed): The queen comes straight in. The king’s neighbours leave it no room on either side.
  - `v5.1.mate.epaulette-mate.uninterested-but-interested.ordinary.mate.epaulette-mate`

## mate.greco-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.greco-mate:positive

Actual corner mate. A rook gives line check along the edge; a bishop guards the open diagonal escape; a friendly piece blocks the other exit.

- **analytical** (adapter-needed): In the corner, the rook’s check and the bishop’s control work together. The king’s own piece blocks the other exit.
  - `v5.1.mate.greco-mate.analytical.ordinary.mate.greco-mate`
- **enthusiastic** (adapter-needed): The rook checks along the edge. The bishop takes away the diagonal escape!
  - `v5.1.mate.greco-mate.enthusiastic.ordinary.mate.greco-mate`
- **uninterested** (adapter-needed): Rook checks. Bishop guards the diagonal out.
  - `v5.1.mate.greco-mate.uninterested.ordinary.mate.greco-mate`
- **uninterested-but-interested** (adapter-needed): The bishop covers the diagonal, the rook gives mate and the king’s own piece fills the remaining exit.
  - `v5.1.mate.greco-mate.uninterested-but-interested.ordinary.mate.greco-mate`

## mate.hook-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.hook-mate:positive

Actual rook mate with a knight guarding the adjacent rook, a pawn guarding the knight and a friendly pawn blocking a flight square.

- **analytical** (adapter-needed): A pawn protects the knight, which in turn protects the checking rook. One of the checked king’s pawns blocks an escape.
  - `v5.1.mate.hook-mate.analytical.ordinary.mate.hook-mate`
- **enthusiastic** (adapter-needed): Follow the chain of support. The pawn guards the knight, and the knight guards the rook giving mate!
  - `v5.1.mate.hook-mate.enthusiastic.ordinary.mate.hook-mate`
- **uninterested** (adapter-needed): The pawn guards the knight. The knight guards the rook that gives mate.
  - `v5.1.mate.hook-mate.uninterested.ordinary.mate.hook-mate`
- **uninterested-but-interested** (adapter-needed): The rook has a knight behind it and the knight has a pawn behind it. The defending king runs out of room.
  - `v5.1.mate.hook-mate.uninterested-but-interested.ordinary.mate.hook-mate`

## mate.ladder-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.ladder-mate:positive

An actual checkmate with two heavy pieces on parallel lines, one checking along an edge and the other controlling the inward route.

- **analytical** (adapter-needed): The checking piece controls the edge. Its partner guards the next line toward the centre.
  - `v5.1.mate.ladder-mate.analytical.ordinary.mate.ladder-mate`
- **enthusiastic** (adapter-needed): One piece gives check along the edge and the other closes the way back in!
  - `v5.1.mate.ladder-mate.enthusiastic.ordinary.mate.ladder-mate`
- **uninterested** (adapter-needed): One gives check. The other cuts off the next line.
  - `v5.1.mate.ladder-mate.uninterested.ordinary.mate.ladder-mate`
- **uninterested-but-interested** (adapter-needed): The two pieces split the work. One checks, and one shuts the door toward the centre.
  - `v5.1.mate.ladder-mate.uninterested-but-interested.ordinary.mate.ladder-mate`

## mate.lolli-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.lolli-mate:positive

Actual queen mate from the rank in front of the edge king, with an advanced pawn directly guarding the queen and multiple friendly blockers.

- **analytical** (adapter-needed): The advanced pawn protects the checking queen. The king’s own pieces help close off its exits.
  - `v5.1.mate.lolli-mate.analytical.ordinary.mate.lolli-mate`
- **enthusiastic** (adapter-needed): The advanced pawn backs up the queen, right next to the king!
  - `v5.1.mate.lolli-mate.enthusiastic.ordinary.mate.lolli-mate`
- **uninterested** (adapter-needed): Queen gives mate with an advanced pawn guarding it.
  - `v5.1.mate.lolli-mate.uninterested.ordinary.mate.lolli-mate`
- **uninterested-but-interested** (adapter-needed): The queen finishes from up close. The advanced pawn keeps it protected and the king’s own pieces block the gaps.
  - `v5.1.mate.lolli-mate.uninterested-but-interested.ordinary.mate.lolli-mate`

## mate.morphy-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.morphy-mate:positive

Actual corner mate. The bishop gives diagonal check, a rook covers one orthogonal escape and a friendly piece occupies the other.

- **analytical** (adapter-needed): The bishop gives the check and the rook guards an escape. The king’s own piece blocks the other one.
  - `v5.1.mate.morphy-mate.analytical.ordinary.mate.morphy-mate`
- **enthusiastic** (adapter-needed): The bishop checks into the corner. The rook cuts off the way out!
  - `v5.1.mate.morphy-mate.enthusiastic.ordinary.mate.morphy-mate`
- **uninterested** (adapter-needed): Bishop check. The rook covers an exit.
  - `v5.1.mate.morphy-mate.uninterested.ordinary.mate.morphy-mate`
- **uninterested-but-interested** (adapter-needed): The bishop gives mate. Between the rook and the king’s own piece, both other exits are covered.
  - `v5.1.mate.morphy-mate.uninterested-but-interested.ordinary.mate.morphy-mate`

## mate.pawn-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.pawn-mate:positive

An actual unpromoted pawn gives the final check with no legal response. No suggestion it mates unaided.

- **analytical** (adapter-needed): The pawn gives check, and the king has no legal way out.
  - `v5.1.mate.pawn-mate.analytical.ordinary.mate.pawn-mate`
- **enthusiastic** (adapter-needed): A pawn gives the final checkmate!
  - `v5.1.mate.pawn-mate.enthusiastic.ordinary.mate.pawn-mate`
- **uninterested** (adapter-needed): The pawn gives mate.
  - `v5.1.mate.pawn-mate.uninterested.ordinary.mate.pawn-mate`
- **uninterested-but-interested** (adapter-needed): The final check comes from a pawn. The king has nowhere to go.
  - `v5.1.mate.pawn-mate.uninterested-but-interested.ordinary.mate.pawn-mate`

## mate.queen-bishop-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.queen-bishop-mate:positive

Actual queen mate. The bishop guards an escape or protects the queen. Specific distinction requires a narrower typed projection.

- **analytical** (adapter-needed): The queen delivers mate with help from the bishop.
  - `v5.1.mate.queen-bishop-mate.analytical.ordinary.mate.queen-bishop-mate`
- **enthusiastic** (adapter-needed): The queen and bishop team up for checkmate!
  - `v5.1.mate.queen-bishop-mate.enthusiastic.ordinary.mate.queen-bishop-mate`
- **uninterested** (adapter-needed): Queen gives mate with bishop support.
  - `v5.1.mate.queen-bishop-mate.uninterested.ordinary.mate.queen-bishop-mate`
- **uninterested-but-interested** (adapter-needed): The queen gives the check. The bishop helps make it the last one.
  - `v5.1.mate.queen-bishop-mate.uninterested-but-interested.ordinary.mate.queen-bishop-mate`

## mate.queen-knight-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.queen-knight-mate:positive

Actual queen mate. The knight guards an escape or protects the queen. Specific distinction requires a narrower typed projection.

- **analytical** (adapter-needed): The queen gives checkmate with help from the knight.
  - `v5.1.mate.queen-knight-mate.analytical.ordinary.mate.queen-knight-mate`
- **enthusiastic** (adapter-needed): The queen gives mate, and the knight plays a part in the finish!
  - `v5.1.mate.queen-knight-mate.enthusiastic.ordinary.mate.queen-knight-mate`
- **uninterested** (adapter-needed): Queen checks. Knight helps close the cage.
  - `v5.1.mate.queen-knight-mate.uninterested.ordinary.mate.queen-knight-mate`
- **uninterested-but-interested** (adapter-needed): The queen gets the final move. Give the knight some credit for it.
  - `v5.1.mate.queen-knight-mate.uninterested-but-interested.ordinary.mate.queen-knight-mate`

## mate.smothered-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.smothered-mate:positive

Actual knight mate with the king’s own pieces occupying the adjacent squares. Exclude loose knight mates with external assistance on open flights.

- **analytical** (adapter-needed): The knight gives check, and friendly pieces occupy all the king’s exits.
  - `v5.1.mate.smothered-mate.analytical.ordinary.mate.smothered-mate`
- **enthusiastic** (adapter-needed): A knight gives mate while the king’s own pieces box it in!
  - `v5.1.mate.smothered-mate.enthusiastic.ordinary.mate.smothered-mate`
- **uninterested** (adapter-needed): Knight mate. The king is boxed in.
  - `v5.1.mate.smothered-mate.uninterested.ordinary.mate.smothered-mate`
- **uninterested-but-interested** (adapter-needed): The king’s own pieces take up every exit. The knight jumps in to finish.
  - `v5.1.mate.smothered-mate.uninterested-but-interested.ordinary.mate.smothered-mate`

## mate.suffocation-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.suffocation-mate:positive

Actual knight mate and a bishop controlling otherwise open flight squares, with the king’s own pieces occupying the other exits.

- **analytical** (adapter-needed): The knight gives mate. The bishop covers the open exits and the king’s own pieces block the rest.
  - `v5.1.mate.suffocation-mate.analytical.ordinary.mate.suffocation-mate`
- **enthusiastic** (adapter-needed): The knight gives check while the bishop closes the exits left open!
  - `v5.1.mate.suffocation-mate.enthusiastic.ordinary.mate.suffocation-mate`
- **uninterested** (adapter-needed): Knight checks. The bishop covers the open exits.
  - `v5.1.mate.suffocation-mate.uninterested.ordinary.mate.suffocation-mate`
- **uninterested-but-interested** (adapter-needed): The knight brings the check. The bishop and the king’s own pieces take care of the exits.
  - `v5.1.mate.suffocation-mate.uninterested-but-interested.ordinary.mate.suffocation-mate`

## mate.swallows-tail-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.swallows-tail-mate:positive

A guarded queen gives mate from an adjacent orthogonal square and friendly blockers occupy both diagonal retreats away from it.

- **analytical** (adapter-needed): The protected queen gives check up close. The king’s own pieces block both diagonal retreats.
  - `v5.1.mate.swallows-tail-mate.analytical.ordinary.mate.swallows-tail-mate`
- **enthusiastic** (adapter-needed): The queen checks from right beside the king. Both retreats are blocked!
  - `v5.1.mate.swallows-tail-mate.enthusiastic.ordinary.mate.swallows-tail-mate`
- **uninterested** (adapter-needed): Queen close in. Both retreats blocked by friendly pieces.
  - `v5.1.mate.swallows-tail-mate.uninterested.ordinary.mate.swallows-tail-mate`
- **uninterested-but-interested** (adapter-needed): The queen checks next to the king. Its own pieces have filled the two places it could retreat toward.
  - `v5.1.mate.swallows-tail-mate.uninterested-but-interested.ordinary.mate.swallows-tail-mate`

## mate.two-bishop-mate / ordinary / primary

**Scope:** verified · **Claims:** mate · **Fixture:** legacy-mate.two-bishop-mate:positive

Actual two-bishop endgame mate. One bishop gives diagonal check and the second controls open flight geometry with their king helping control the remaining exits.

- **analytical** (adapter-needed): One bishop checks the king in the corner. The second bishop and its king help cut off the escape.
  - `v5.1.mate.two-bishop-mate.analytical.ordinary.mate.two-bishop-mate`
- **enthusiastic** (adapter-needed): The bishops and their king finish the job together!
  - `v5.1.mate.two-bishop-mate.enthusiastic.ordinary.mate.two-bishop-mate`
- **uninterested** (adapter-needed): Two bishops and a king close the cage.
  - `v5.1.mate.two-bishop-mate.uninterested.ordinary.mate.two-bishop-mate`
- **uninterested-but-interested** (adapter-needed): One bishop gives the final check. The other bishop and its king have the exits covered.
  - `v5.1.mate.two-bishop-mate.uninterested-but-interested.ordinary.mate.two-bishop-mate`

## narrative.advantage / summary / turning-point

**Scope:** engine-supported · **Claims:** turn · **Fixture:** legacy-narrative.advantage:positive

Require comparable chronological evaluations that confirm acquisition of an advantage. Actor direction belongs inside the named stage clause. Do not imply final victory.

- **analytical** (adapter-needed): {current_event_clause}. The analysis shows this as a point where the advantage opened up.
  - `v5.1.narrative.advantage.analytical.summary.narrative.advantage`
- **enthusiastic** (adapter-needed): Here’s where the game shifted. {current_event_clause}.
  - `v5.1.narrative.advantage.enthusiastic.summary.narrative.advantage`
- **uninterested** (adapter-needed): The game shifted here. {current_event_clause}.
  - `v5.1.narrative.advantage.uninterested.summary.narrative.advantage`
- **uninterested-but-interested** (adapter-needed): This is where the position tipped in one side’s favour. {current_event_clause}.
  - `v5.1.narrative.advantage.uninterested-but-interested.summary.narrative.advantage`

## narrative.balanced / summary / character

**Scope:** engine-supported · **Claims:** character · **Fixture:** legacy-narrative.balanced:positive

Adequate comparable search coverage supports sustained balance. No assertion of an unplayed draw or perfect moves.

- **analytical** (adapter-needed): The analysis stayed close to equal for much of the game.
  - `v5.1.narrative.balanced.analytical.summary.narrative.balanced`
- **enthusiastic** (adapter-needed): Neither side pulled clearly ahead for much of this game. It stayed close!
  - `v5.1.narrative.balanced.enthusiastic.summary.narrative.balanced`
- **uninterested** (adapter-needed): Mostly level.
  - `v5.1.narrative.balanced.uninterested.summary.narrative.balanced`
- **uninterested-but-interested** (adapter-needed): This stayed close for a long stretch. Neither side got much distance.
  - `v5.1.narrative.balanced.uninterested-but-interested.summary.narrative.balanced`

## narrative.comeback / summary / character

**Scope:** engine-supported · **Claims:** character · **Fixture:** legacy-narrative.comeback:positive

Earlier verified disadvantage, later significant reversal, and a verified result consistent with the comeback. Do not infer the player’s emotional state.

- **analytical** (adapter-needed): The eventual winner recovered from a substantially worse position.
  - `v5.1.narrative.comeback.analytical.summary.narrative.comeback`
- **enthusiastic** (adapter-needed): That was a turnaround. The eventual winner had been on the back foot earlier!
  - `v5.1.narrative.comeback.enthusiastic.summary.narrative.comeback`
- **uninterested** (adapter-needed): Behind earlier, ahead at the finish.
  - `v5.1.narrative.comeback.uninterested.summary.narrative.comeback`
- **uninterested-but-interested** (adapter-needed): The final result hides how much trouble the winner was in earlier.
  - `v5.1.narrative.comeback.uninterested-but-interested.summary.narrative.comeback`

## narrative.conversion / summary / character

**Scope:** verified · **Claims:** sustained-advantage, verified-win, chronological-conversion · **Fixture:** c2-conversion-summary:positive

Sustained meaningful advantage for eventual winner under comparable chronological evaluation, no material reversal during claimed conversion, verified result and adequate coverage; no inference of intent or forced win. Candidate.2 new guarded route; do not activate.

- **analytical** (evidence-needed): The side that built the advantage kept it through to the recorded win.
  - `v5.1.narrative.conversion.analytical.summary.conversion-summary.c2-01`
- **enthusiastic** (evidence-needed): The earlier advantage carried through to the result, rather than disappearing along the way.
  - `v5.1.narrative.conversion.enthusiastic.summary.conversion-summary.c2-01`
- **uninterested** (evidence-needed): The earlier advantage was carried through to a win.
  - `v5.1.narrative.conversion.uninterested.summary.conversion-summary.c2-01`
- **uninterested-but-interested** (evidence-needed): The lead lasted all the way to the result. Not every advantage does.
  - `v5.1.narrative.conversion.uninterested-but-interested.summary.conversion-summary.c2-01`

## narrative.endgame-transition / summary / character

**Scope:** verified · **Claims:** character · **Fixture:** legacy-narrative.endgame-transition:positive

Require a concrete verified material transition with exact chronology. State that the board simplified, without inferring exchange intent.

- **analytical** (adapter-needed): After the exchanges there were fewer pieces left, and the game entered the endgame.
  - `v5.1.narrative.endgame-transition.analytical.summary.narrative.endgame-transition`
- **enthusiastic** (adapter-needed): The board opened up as the pieces came off. We’re in the endgame now.
  - `v5.1.narrative.endgame-transition.enthusiastic.summary.narrative.endgame-transition`
- **uninterested** (adapter-needed): Fewer pieces left. Endgame.
  - `v5.1.narrative.endgame-transition.uninterested.summary.narrative.endgame-transition`
- **uninterested-but-interested** (adapter-needed): The exchanges cleared much of the board. This is where the endgame begins.
  - `v5.1.narrative.endgame-transition.uninterested-but-interested.summary.narrative.endgame-transition`

## narrative.equaliser / summary / turning-point

**Scope:** engine-supported · **Claims:** turn · **Fixture:** legacy-narrative.equaliser:positive

Comparable assessments show the formerly worse side moving into the equal band. Keep outcome, causation and timeframe separate.

- **analytical** (adapter-needed): {current_event_clause}. At this point the analysis puts the players back on even terms.
  - `v5.1.narrative.equaliser.analytical.summary.narrative.equaliser`
- **enthusiastic** (adapter-needed): Back to an even game here! {current_event_clause}.
  - `v5.1.narrative.equaliser.enthusiastic.summary.narrative.equaliser`
- **uninterested** (adapter-needed): Back to even. {current_event_clause}.
  - `v5.1.narrative.equaliser.uninterested.summary.narrative.equaliser`
- **uninterested-but-interested** (adapter-needed): The advantage lasted until this point. {current_event_clause}.
  - `v5.1.narrative.equaliser.uninterested-but-interested.summary.narrative.equaliser`

## narrative.failed-conversion / summary / character

**Scope:** engine-supported · **Claims:** character · **Fixture:** legacy-narrative.failed-conversion:positive

Verified sustained meaningful lead and recorded final draw or verified loss for the leader. Do not equate an engine advantage with forced win.

- **analytical** (adapter-needed): The side that led earlier did not carry that advantage through to a win.
  - `v5.1.narrative.failed-conversion.analytical.summary.narrative.failed-conversion`
- **enthusiastic** (adapter-needed): There was a clear advantage earlier, and then it slipped away.
  - `v5.1.narrative.failed-conversion.enthusiastic.summary.narrative.failed-conversion`
- **uninterested** (adapter-needed): The earlier lead slipped away.
  - `v5.1.narrative.failed-conversion.uninterested.summary.narrative.failed-conversion`
- **uninterested-but-interested** (adapter-needed): The lead looked good while it lasted. It never became a win.
  - `v5.1.narrative.failed-conversion.uninterested-but-interested.summary.narrative.failed-conversion`

## narrative.reversal / summary / turning-point

**Scope:** engine-supported · **Claims:** turn · **Fixture:** legacy-narrative.reversal:positive

Matched consecutive evidence shows a significant change in which side is favoured. The clause specifies direction without leading chronology.

- **analytical** (adapter-needed): {current_event_clause}. The evaluation moved decisively in the other side’s favour here.
  - `v5.1.narrative.reversal.analytical.summary.narrative.reversal`
- **enthusiastic** (adapter-needed): That turned the game around. {current_event_clause}.
  - `v5.1.narrative.reversal.enthusiastic.summary.narrative.reversal`
- **uninterested** (adapter-needed): Lead changed hands. {current_event_clause}.
  - `v5.1.narrative.reversal.uninterested.summary.narrative.reversal`
- **uninterested-but-interested** (adapter-needed): The advantage changed sides here. {current_event_clause}.
  - `v5.1.narrative.reversal.uninterested-but-interested.summary.narrative.reversal`

## narrative.reversals / summary / character

**Scope:** engine-supported · **Claims:** character · **Fixture:** legacy-narrative.reversals:positive

At least two materially meaningful changes of lead in the recorded chronology. Do not identify pivotal SAN or imply anyone won.

- **analytical** (adapter-needed): The evaluation gave each side a substantial lead at different points.
  - `v5.1.narrative.reversals.analytical.summary.narrative.reversals`
- **enthusiastic** (adapter-needed): The lead changed hands more than once. There were chances on both sides!
  - `v5.1.narrative.reversals.enthusiastic.summary.narrative.reversals`
- **uninterested** (adapter-needed): Several changes of lead.
  - `v5.1.narrative.reversals.uninterested.summary.narrative.reversals`
- **uninterested-but-interested** (adapter-needed): The lead kept changing hands. Picking a winner early would have been premature.
  - `v5.1.narrative.reversals.uninterested-but-interested.summary.narrative.reversals`

## narrative.short-mate / summary / closing

**Scope:** verified · **Claims:** finish · **Fixture:** legacy-narrative.short-mate:positive

The recorded game ends in verified on-board checkmate with a verified short length. Earlier missed mating forecasts are a different claim.

- **analytical** (adapter-needed): The game reached checkmate early.
  - `v5.1.narrative.short-mate.analytical.summary.narrative.short-mate`
- **enthusiastic** (adapter-needed): A short game, and it ends in checkmate!
  - `v5.1.narrative.short-mate.enthusiastic.summary.narrative.short-mate`
- **uninterested** (adapter-needed): Early checkmate.
  - `v5.1.narrative.short-mate.uninterested.summary.narrative.short-mate`
- **uninterested-but-interested** (adapter-needed): That was a short game. It was settled by checkmate.
  - `v5.1.narrative.short-mate.uninterested-but-interested.summary.narrative.short-mate`

## opening.identified / ordinary / opening

**Scope:** verified · **Claims:** name · **Fixture:** legacy-opening.identified:positive

Opening identification must be confirmed by known history or supported transposition. Project a concrete independently verified board feature for prose. Keep the name in the opening label.

- **analytical** (adapter-needed): {verified_observation_clause}. That feature is visible in the opening position.
  - `v5.1.opening.identified.analytical.ordinary.opening.identified`
- **enthusiastic** (adapter-needed): See what the opening has put in place. {verified_observation_clause}.
  - `v5.1.opening.identified.enthusiastic.ordinary.opening.identified`
- **uninterested** (adapter-needed): {verified_observation_clause}.
  - `v5.1.opening.identified.uninterested.ordinary.opening.identified`
- **uninterested-but-interested** (adapter-needed): {verified_observation_clause}. That’s worth noticing as the opening takes shape.
  - `v5.1.opening.identified.uninterested-but-interested.ordinary.opening.identified`

## opening.variation / ordinary / opening

**Scope:** verified · **Claims:** name · **Fixture:** legacy-opening.variation:positive

Confirmed more specific opening branch, separate label. Coaching clause requires additionally verified position geometry and may not imply that the observed feature is exclusive to this branch.

- **analytical** (adapter-needed): {verified_observation_clause}. That’s an observable feature of the current opening position.
  - `v5.1.opening.variation.analytical.ordinary.opening.variation`
- **enthusiastic** (adapter-needed): Here’s one thing to watch in this opening line. {verified_observation_clause}.
  - `v5.1.opening.variation.enthusiastic.ordinary.opening.variation`
- **uninterested** (adapter-needed): In this opening line, {verified_observation_clause}.
  - `v5.1.opening.variation.uninterested.ordinary.opening.variation`
- **uninterested-but-interested** (adapter-needed): {verified_observation_clause}. The board shows what this opening line has left in place.
  - `v5.1.opening.variation.uninterested-but-interested.ordinary.opening.variation`

## position.central-control / ordinary / primary

**Scope:** geometric · **Claims:** new-central-coverage-or-occupation · **Fixture:** legacy-position.central-control:positive

The move changes verified central control. Phrase explains influence or protection and does not recast a friendly occupant as an enemy target.

- **analytical** (adapter-needed): {verified_observation_clause}. That changes which central moves the other side has to consider.
  - `v5.1.position.central-control.analytical.ordinary.position.central-control`
- **enthusiastic** (adapter-needed): Look what changes in the centre. {verified_observation_clause}.
  - `v5.1.position.central-control.enthusiastic.ordinary.position.central-control`
- **uninterested** (adapter-needed): {verified_observation_clause}.
  - `v5.1.position.central-control.uninterested.ordinary.position.central-control`
- **uninterested-but-interested** (adapter-needed): {verified_observation_clause}. The middle of the board is worth a look.
  - `v5.1.position.central-control.uninterested-but-interested.ordinary.position.central-control`

## position.central-control / ordinary / primary

**Scope:** geometric · **Claims:** pawn-gains-central-attack · **Fixture:** c2-central-pawn-advance:positive

Moved pawn newly attacks at least one of the four central squares; no promise of secure occupation, net control or positive grade. Candidate.2 new guarded route; do not activate.

- **analytical** (adapter-needed): Advancing {piece_np} gives it control of a new central square.
  - `v5.1.position.central-control.analytical.ordinary.central-pawn-advance.c2-01`
- **analytical** (adapter-needed): The new attack by {piece_np} reaches into the centre, even though it does not have to stand on the square it attacks.
  - `v5.1.position.central-control.analytical.ordinary.central-pawn-advance.c2-02`
- **enthusiastic** (adapter-needed): Notice the space this pawn influences from its new position: {piece_np} gains a central attack.
  - `v5.1.position.central-control.enthusiastic.ordinary.central-pawn-advance.c2-01`
- **enthusiastic** (adapter-needed): That's a useful central idea: {piece_np} can influence a square without occupying it.
  - `v5.1.position.central-control.enthusiastic.ordinary.central-pawn-advance.c2-02`
- **uninterested** (adapter-needed): {piece_np} now covers a new central square.
  - `v5.1.position.central-control.uninterested.ordinary.central-pawn-advance.c2-01`
- **uninterested** (adapter-needed): New central coverage from {piece_np}.
  - `v5.1.position.central-control.uninterested.ordinary.central-pawn-advance.c2-02`
- **uninterested-but-interested** (adapter-needed): The pawn isn't just occupying space; {piece_np} has gained a central attack.
  - `v5.1.position.central-control.uninterested-but-interested.ordinary.central-pawn-advance.c2-01`
- **uninterested-but-interested** (adapter-needed): {piece_np} has extended its area of influence into the centre. Worth noticing.
  - `v5.1.position.central-control.uninterested-but-interested.ordinary.central-pawn-advance.c2-02`

## position.development / ordinary / primary

**Scope:** geometric · **Claims:** friendly-pawn-clears-bishop-ray, new-bishop-access · **Fixture:** c2-bishop-ray-cleared:positive

Actual friendly pawn vacates a blocking square and the same bishop gains at least one empty accessible square along that diagonal; distinguish geometric reach from legal/safe moves. Candidate.2 new guarded route; do not activate.

- **analytical** (adapter-needed): Moving the pawn gives {piece_np} more room along a diagonal.
  - `v5.1.position.development.analytical.ordinary.bishop-ray-cleared.c2-01`
- **analytical** (adapter-needed): The bishop can see farther along the diagonal now that the pawn has moved; {piece_np} has gained space.
  - `v5.1.position.development.analytical.ordinary.bishop-ray-cleared.c2-02`
- **analytical** (adapter-needed): {piece_np} was restricted by that pawn. Moving it has opened some squares on the diagonal.
  - `v5.1.position.development.analytical.ordinary.bishop-ray-cleared.c2-03`
- **enthusiastic** (adapter-needed): The pawn has done something useful for {piece_np}: it has opened more space along a diagonal!
  - `v5.1.position.development.enthusiastic.ordinary.bishop-ray-cleared.c2-01`
- **enthusiastic** (adapter-needed): Look past the pawn itself and notice the extra space now available along the diagonal to {piece_np}.
  - `v5.1.position.development.enthusiastic.ordinary.bishop-ray-cleared.c2-02`
- **enthusiastic** (adapter-needed): Opening lines is part of development too: the pawn gives {piece_np} additional diagonal squares.
  - `v5.1.position.development.enthusiastic.ordinary.bishop-ray-cleared.c2-03`
- **uninterested** (adapter-needed): More room for {piece_np} along the diagonal.
  - `v5.1.position.development.uninterested.ordinary.bishop-ray-cleared.c2-01`
- **uninterested** (adapter-needed): Pawn clears a diagonal for {piece_np}.
  - `v5.1.position.development.uninterested.ordinary.bishop-ray-cleared.c2-02`
- **uninterested** (adapter-needed): {piece_np} is less blocked by its own pawn.
  - `v5.1.position.development.uninterested.ordinary.bishop-ray-cleared.c2-03`
- **uninterested-but-interested** (adapter-needed): {piece_np} gets some extra room without having to move. Efficient, that.
  - `v5.1.position.development.uninterested-but-interested.ordinary.bishop-ray-cleared.c2-01`
- **uninterested-but-interested** (adapter-needed): The pawn did the moving, but {piece_np} got the extra space.
  - `v5.1.position.development.uninterested-but-interested.ordinary.bishop-ray-cleared.c2-02`
- **uninterested-but-interested** (adapter-needed): A little less congestion for {piece_np} now that the pawn is out of the way.
  - `v5.1.position.development.uninterested-but-interested.ordinary.bishop-ray-cleared.c2-03`

## position.development / ordinary / primary

**Scope:** geometric · **Claims:** home-knight-developed, new-central-control · **Fixture:** c2-develop-knight:positive

A knight leaves its original square for the first time in the opening and gains a geometric attack on at least one previously unattacked central square; no net central-control or safety claim. Candidate.2 new guarded route; do not activate.

- **analytical** (adapter-needed): {piece_np} is now off its starting square and has gained control of a central square.
  - `v5.1.position.development.analytical.ordinary.develop-knight.c2-01`
- **analytical** (adapter-needed): The move develops {piece_np} and gives it a new way to influence the centre.
  - `v5.1.position.development.analytical.ordinary.develop-knight.c2-02`
- **analytical** (adapter-needed): A knight need not occupy a central square to influence it. Developing {piece_np} has added a central attack.
  - `v5.1.position.development.analytical.ordinary.develop-knight.c2-03`
- **enthusiastic** (adapter-needed): Good to see {piece_np} entering the game with a new attack toward the centre!
  - `v5.1.position.development.enthusiastic.ordinary.develop-knight.c2-01`
- **enthusiastic** (adapter-needed): Notice the new central influence: {piece_np} leaves its starting square and reaches into the centre.
  - `v5.1.position.development.enthusiastic.ordinary.develop-knight.c2-02`
- **enthusiastic** (adapter-needed): Look beyond where {piece_np} lands: it now attacks a central square it couldn't reach before.
  - `v5.1.position.development.enthusiastic.ordinary.develop-knight.c2-03`
- **uninterested** (adapter-needed): {piece_np} develops and gains central control.
  - `v5.1.position.development.uninterested.ordinary.develop-knight.c2-01`
- **uninterested** (adapter-needed): New central influence from {piece_np} as it develops.
  - `v5.1.position.development.uninterested.ordinary.develop-knight.c2-02`
- **uninterested** (adapter-needed): {piece_np} gains a central attack from its new position.
  - `v5.1.position.development.uninterested.ordinary.develop-knight.c2-03`
- **uninterested-but-interested** (adapter-needed): {piece_np} has left home and found something useful to do in the centre.
  - `v5.1.position.development.uninterested-but-interested.ordinary.develop-knight.c2-01`
- **uninterested-but-interested** (adapter-needed): Development with central influence: {piece_np} now covers part of the centre it didn't before.
  - `v5.1.position.development.uninterested-but-interested.ordinary.develop-knight.c2-02`
- **uninterested-but-interested** (adapter-needed): The starting square was not doing {piece_np} many favours for this particular central square.
  - `v5.1.position.development.uninterested-but-interested.ordinary.develop-knight.c2-03`

## position.development / ordinary / primary

**Scope:** geometric · **Claims:** new-bishop-diagonal · **Fixture:** comparative-12:positive

Show the pawn move vacating a blocker on a friendly bishop's ray. Do not infer legal bishop moves or claim it was developed already.

- **analytical** (adapter-needed): Moving the pawn opens a diagonal for the bishop, giving it more room along that line.
  - `v5.1.position.development.analytical.ordinary.comparative-12`
- **analytical** (adapter-needed): The bishop gains a new line of sight because the pawn is no longer blocking its diagonal.
  - `v5.1.position.development.analytical.ordinary.comparative-12.c2-01`
- **enthusiastic** (adapter-needed): That pawn move opens a diagonal for the bishop!
  - `v5.1.position.development.enthusiastic.ordinary.comparative-12`
- **enthusiastic** (adapter-needed): This pawn move does more than shift a pawn: it opens a diagonal for the bishop!
  - `v5.1.position.development.enthusiastic.ordinary.comparative-12.c2-01`
- **uninterested** (adapter-needed): The pawn opens more of the bishop’s diagonal.
  - `v5.1.position.development.uninterested.ordinary.comparative-12`
- **uninterested** (adapter-needed): Pawn moves, bishop gains a diagonal.
  - `v5.1.position.development.uninterested.ordinary.comparative-12.c2-01`
- **uninterested-but-interested** (adapter-needed): The pawn moves out of the way and the bishop gets a new line.
  - `v5.1.position.development.uninterested-but-interested.ordinary.comparative-12`
- **uninterested-but-interested** (adapter-needed): The bishop didn't need to move to gain a new diagonal; the pawn did that work.
  - `v5.1.position.development.uninterested-but-interested.ordinary.comparative-12.c2-01`

## position.doubled-pawns / ordinary / primary

**Scope:** geometric · **Claims:** doubled-pawns · **Fixture:** legacy-position.doubled-pawns:positive

Two same-colour pawns occupy a file. Do not claim inherent weakness or that neighbouring pawns cannot help.

- **analytical** (adapter-needed): Two friendly pawns occupy the same file. They cannot guard one another from that alignment.
  - `v5.1.position.doubled-pawns.analytical.ordinary.position.doubled-pawns`
- **analytical** (adapter-needed): The pawns stand one behind the other, so neither can protect the other as pawns normally do from neighbouring files.
  - `v5.1.position.doubled-pawns.analytical.ordinary.position.doubled-pawns.c2-01`
- **analytical** (adapter-needed): Doubled pawns cannot give each other direct support. Whether that matters depends on what the surrounding pieces and pawns can do.
  - `v5.1.position.doubled-pawns.analytical.ordinary.position.doubled-pawns.c2-02`
- **enthusiastic** (adapter-needed): Spot the two pawns sharing one file. A pawn beside them could help where they can’t help each other!
  - `v5.1.position.doubled-pawns.enthusiastic.ordinary.position.doubled-pawns`
- **enthusiastic** (adapter-needed): The key detail is the direction of pawn defence: these pawns share a file, but pawns defend diagonally.
  - `v5.1.position.doubled-pawns.enthusiastic.ordinary.position.doubled-pawns.c2-01`
- **enthusiastic** (adapter-needed): Don't judge these pawns just by their appearance! Their alignment prevents mutual pawn defence, but the rest of the position matters.
  - `v5.1.position.doubled-pawns.enthusiastic.ordinary.position.doubled-pawns.c2-02`
- **uninterested** (adapter-needed): Two pawns in one file. No direct pawn support between them.
  - `v5.1.position.doubled-pawns.uninterested.ordinary.position.doubled-pawns`
- **uninterested** (adapter-needed): Same file. Neither pawn guards the other.
  - `v5.1.position.doubled-pawns.uninterested.ordinary.position.doubled-pawns.c2-01`
- **uninterested** (adapter-needed): Doubled pawns. Not automatically weak.
  - `v5.1.position.doubled-pawns.uninterested.ordinary.position.doubled-pawns.c2-02`
- **uninterested-but-interested** (adapter-needed): Two pawns, one lane. Direct support has to come from the side.
  - `v5.1.position.doubled-pawns.uninterested-but-interested.ordinary.position.doubled-pawns`
- **uninterested-but-interested** (adapter-needed): The pawns have formed a queue, not a support network.
  - `v5.1.position.doubled-pawns.uninterested-but-interested.ordinary.position.doubled-pawns.c2-01`
- **uninterested-but-interested** (adapter-needed): It looks untidy, but the only thing established here is that the pawns cannot guard one another.
  - `v5.1.position.doubled-pawns.uninterested-but-interested.ordinary.position.doubled-pawns.c2-02`

## position.doubled-rooks / ordinary / primary

**Scope:** geometric · **Claims:** doubled-rooks · **Fixture:** legacy-position.doubled-rooks:positive

Two friendly rooks share the same usable file, and the rear rook geometrically supports the front. No promised invasion.

- **analytical** (adapter-needed): The rooks are doubled on the same file, with the rear rook supporting the front one.
  - `v5.1.position.doubled-rooks.analytical.ordinary.position.doubled-rooks`
- **analytical** (adapter-needed): Both rooks share the file, allowing the rear rook to protect the one in front.
  - `v5.1.position.doubled-rooks.analytical.ordinary.position.doubled-rooks.c2-01`
- **enthusiastic** (adapter-needed): One rook has brought another along behind it!
  - `v5.1.position.doubled-rooks.enthusiastic.ordinary.position.doubled-rooks`
- **enthusiastic** (adapter-needed): The rooks are working together! The rear rook supports the front rook along the file.
  - `v5.1.position.doubled-rooks.enthusiastic.ordinary.position.doubled-rooks.c2-01`
- **uninterested** (adapter-needed): Rooks doubled. The rear one backs up the front.
  - `v5.1.position.doubled-rooks.uninterested.ordinary.position.doubled-rooks`
- **uninterested** (adapter-needed): Rear rook supports front rook.
  - `v5.1.position.doubled-rooks.uninterested.ordinary.position.doubled-rooks.c2-01`
- **uninterested-but-interested** (adapter-needed): The front rook has company on the same file. That’s useful backup.
  - `v5.1.position.doubled-rooks.uninterested-but-interested.ordinary.position.doubled-rooks`
- **uninterested-but-interested** (adapter-needed): The rooks have arranged themselves rather efficiently, with one behind the other for support.
  - `v5.1.position.doubled-rooks.uninterested-but-interested.ordinary.position.doubled-rooks.c2-01`

## position.hanging-pawns / ordinary / primary

**Scope:** geometric · **Claims:** hanging-pawns · **Fixture:** legacy-position.hanging-pawns:positive

Two adjacent friendly pawns lack support from outside neighbouring files. Avoid assuming legal captures or imminent weakness.

- **analytical** (adapter-needed): These neighbouring pawns have no outside pawn support. Pieces may still defend them.
  - `v5.1.position.hanging-pawns.analytical.ordinary.position.hanging-pawns`
- **enthusiastic** (adapter-needed): See how the two pawns stand together, without another pawn beside them to help?
  - `v5.1.position.hanging-pawns.enthusiastic.ordinary.position.hanging-pawns`
- **uninterested** (adapter-needed): Two neighbouring pawns. No pawn support from outside the pair.
  - `v5.1.position.hanging-pawns.uninterested.ordinary.position.hanging-pawns`
- **uninterested-but-interested** (adapter-needed): The two pawns have each other nearby. They can’t call in another pawn from the side.
  - `v5.1.position.hanging-pawns.uninterested-but-interested.ordinary.position.hanging-pawns`

## position.isolated-pawn / ordinary / primary

**Scope:** geometric · **Claims:** isolated-pawn · **Fixture:** legacy-position.isolated-pawn:positive

No friendly pawn anywhere on either adjacent file. Other pieces may defend it.

- **analytical** (adapter-needed): {piece_np} is isolated. There are no friendly pawns on the neighbouring files.
  - `v5.1.position.isolated-pawn.analytical.ordinary.position.isolated-pawn`
- **analytical** (adapter-needed): With no friendly pawns on the adjacent files, {piece_np} cannot receive support from another pawn.
  - `v5.1.position.isolated-pawn.analytical.ordinary.position.isolated-pawn.c2-01`
- **analytical** (adapter-needed): The absence of friendly pawns beside {piece_np} makes it isolated, but it may still be defended by pieces.
  - `v5.1.position.isolated-pawn.analytical.ordinary.position.isolated-pawn.c2-02`
- **enthusiastic** (adapter-needed): Notice why {piece_np} needs different support. There’s no friendly pawn on either side that could back it up.
  - `v5.1.position.isolated-pawn.enthusiastic.ordinary.position.isolated-pawn`
- **enthusiastic** (adapter-needed): Look for piece support for {piece_np}: there are no friendly pawns on the neighbouring files.
  - `v5.1.position.isolated-pawn.enthusiastic.ordinary.position.isolated-pawn.c2-01`
- **enthusiastic** (adapter-needed): An isolated pawn isn't automatically a lost pawn. The important detail is the lack of neighbouring pawn support for {piece_np}.
  - `v5.1.position.isolated-pawn.enthusiastic.ordinary.position.isolated-pawn.c2-02`
- **uninterested** (adapter-needed): {piece_np} has no neighbouring friendly pawns.
  - `v5.1.position.isolated-pawn.uninterested.ordinary.position.isolated-pawn`
- **uninterested** (adapter-needed): No neighbouring pawn can guard {piece_np}.
  - `v5.1.position.isolated-pawn.uninterested.ordinary.position.isolated-pawn.c2-01`
- **uninterested** (adapter-needed): {piece_np} is isolated, not necessarily weak.
  - `v5.1.position.isolated-pawn.uninterested.ordinary.position.isolated-pawn.c2-02`
- **uninterested-but-interested** (adapter-needed): {piece_np} will have to look beyond the pawn department for support.
  - `v5.1.position.isolated-pawn.uninterested-but-interested.ordinary.position.isolated-pawn`
- **uninterested-but-interested** (adapter-needed): The other pawns can't help {piece_np} directly; the pieces may have to do the work.
  - `v5.1.position.isolated-pawn.uninterested-but-interested.ordinary.position.isolated-pawn.c2-01`
- **uninterested-but-interested** (adapter-needed): {piece_np} has no pawn neighbours; that doesn't mean it has no friends at all.
  - `v5.1.position.isolated-pawn.uninterested-but-interested.ordinary.position.isolated-pawn.c2-02`

## position.king-safety / ordinary / primary

**Scope:** geometric · **Claims:** king-safety · **Fixture:** legacy-position.king-safety:positive

Project a tested specific change in pawn cover, exposed ray, or king shelter. Never claim that the king is now safe, or that an attack will follow.

- **analytical** (adapter-needed): {verified_observation_clause}. That’s the immediate change in king cover.
  - `v5.1.position.king-safety.analytical.ordinary.position.king-safety`
- **enthusiastic** (adapter-needed): Here’s the change around the king. {verified_observation_clause}.
  - `v5.1.position.king-safety.enthusiastic.ordinary.position.king-safety`
- **uninterested** (adapter-needed): {verified_observation_clause}.
  - `v5.1.position.king-safety.uninterested.ordinary.position.king-safety`
- **uninterested-but-interested** (adapter-needed): {verified_observation_clause}. That’s where I’d look around the king.
  - `v5.1.position.king-safety.uninterested-but-interested.ordinary.position.king-safety`

## position.open-file / ordinary / primary

**Scope:** geometric · **Claims:** open-file · **Fixture:** legacy-position.open-file:positive

No pawn of either colour stands on the relevant file. State what is established about the route and leave potential legal moves conditional.

- **analytical** (adapter-needed): Neither side has a pawn on this file. That makes it a potential line for a rook or queen.
  - `v5.1.position.open-file.analytical.ordinary.position.open-file`
- **analytical** (adapter-needed): An open file contains no pawns from either side. Rooks and queens can use that kind of line if the other pieces leave a path.
  - `v5.1.position.open-file.analytical.ordinary.position.open-file.c2-01`
- **analytical** (adapter-needed): The absence of pawns makes this an open file, but access to a useful square is a separate question.
  - `v5.1.position.open-file.analytical.ordinary.position.open-file.c2-02`
- **enthusiastic** (adapter-needed): That file has no pawns in it. It’s a route worth checking for the rooks!
  - `v5.1.position.open-file.enthusiastic.ordinary.position.open-file`
- **enthusiastic** (adapter-needed): This pawn-free file is worth a closer look: rooks and queens can often use it to reach deeper into the board.
  - `v5.1.position.open-file.enthusiastic.ordinary.position.open-file.c2-01`
- **enthusiastic** (adapter-needed): A useful distinction: a pawn-free file gives a potential route, not necessarily a safe destination for a rook.
  - `v5.1.position.open-file.enthusiastic.ordinary.position.open-file.c2-02`
- **uninterested** (adapter-needed): No pawns on that file.
  - `v5.1.position.open-file.uninterested.ordinary.position.open-file`
- **uninterested** (adapter-needed): Open file. Check whether a rook can use it.
  - `v5.1.position.open-file.uninterested.ordinary.position.open-file.c2-01`
- **uninterested** (adapter-needed): No pawns on the file; entry isn't guaranteed.
  - `v5.1.position.open-file.uninterested.ordinary.position.open-file.c2-02`
- **uninterested-but-interested** (adapter-needed): The pawns have cleared this file. A rook might make something of it.
  - `v5.1.position.open-file.uninterested-but-interested.ordinary.position.open-file`
- **uninterested-but-interested** (adapter-needed): The pawns have left a corridor, though the other pieces might still be in the way.
  - `v5.1.position.open-file.uninterested-but-interested.ordinary.position.open-file.c2-01`
- **uninterested-but-interested** (adapter-needed): The road is free of pawns. That doesn't mean the traffic has cleared.
  - `v5.1.position.open-file.uninterested-but-interested.ordinary.position.open-file.c2-02`

## position.open-file / ordinary / primary

**Scope:** geometric · **Claims:** rook-enters-open-file, new-rook-access · **Fixture:** c2-rook-open-entry:positive

Rook moves onto a pawn-free file from another file and newly attacks at least one empty square along it; no safe invasion or strength assertion. Candidate.2 new guarded route; do not activate.

- **analytical** (adapter-needed): {piece_np} has moved onto an open file, gaining room to operate along it.
  - `v5.1.position.open-file.analytical.ordinary.rook-open-entry.c2-01`
- **analytical** (adapter-needed): With no pawns on the file, {piece_np} has gained new squares along that line.
  - `v5.1.position.open-file.analytical.ordinary.rook-open-entry.c2-02`
- **enthusiastic** (adapter-needed): This is how an open file can be put to use: {piece_np} moves onto it and gains a new line along the board!
  - `v5.1.position.open-file.enthusiastic.ordinary.rook-open-entry.c2-01`
- **enthusiastic** (adapter-needed): Notice the connection between pawn structure and activity: the pawn-free file gives {piece_np} extra reach.
  - `v5.1.position.open-file.enthusiastic.ordinary.rook-open-entry.c2-02`
- **uninterested** (adapter-needed): {piece_np} takes up an open file and gains space.
  - `v5.1.position.open-file.uninterested.ordinary.rook-open-entry.c2-01`
- **uninterested** (adapter-needed): New room along the open file for {piece_np}.
  - `v5.1.position.open-file.uninterested.ordinary.rook-open-entry.c2-02`
- **uninterested-but-interested** (adapter-needed): An open file, and {piece_np} has actually found room to use it.
  - `v5.1.position.open-file.uninterested-but-interested.ordinary.rook-open-entry.c2-01`
- **uninterested-but-interested** (adapter-needed): {piece_np} has found a less crowded file. The newly reachable squares are the interesting bit.
  - `v5.1.position.open-file.uninterested-but-interested.ordinary.rook-open-entry.c2-02`

## position.outpost / ordinary / primary

**Scope:** geometric · **Claims:** outpost · **Fixture:** legacy-position.outpost:positive

The exact piece occupies a pawn-supported square that cannot be challenged by a forward enemy pawn from a neighbouring file. Other pieces may trade it off.

- **analytical** (adapter-needed): {piece_np} occupies a pawn-supported outpost. Opposing pieces may still challenge it.
  - `v5.1.position.outpost.analytical.ordinary.position.outpost`
- **analytical** (adapter-needed): A friendly pawn supports {piece_np} on a square that enemy pawns cannot challenge from adjacent files. Enemy pieces can still contest it.
  - `v5.1.position.outpost.analytical.ordinary.position.outpost.c2-01`
- **enthusiastic** (adapter-needed): Good spot for {piece_np}! A friendly pawn supports it and an enemy pawn can’t chase it away.
  - `v5.1.position.outpost.enthusiastic.ordinary.position.outpost`
- **enthusiastic** (adapter-needed): This is a useful kind of square for {piece_np}: pawn support without a neighbouring enemy pawn that can drive it away.
  - `v5.1.position.outpost.enthusiastic.ordinary.position.outpost.c2-01`
- **uninterested** (adapter-needed): {piece_np} has pawn support and can’t be chased away by a pawn.
  - `v5.1.position.outpost.uninterested.ordinary.position.outpost`
- **uninterested** (adapter-needed): Pawn-supported outpost for {piece_np}. Pieces can still challenge it.
  - `v5.1.position.outpost.uninterested.ordinary.position.outpost.c2-01`
- **uninterested-but-interested** (adapter-needed): A useful perch for {piece_np}. A pawn isn’t going to evict it.
  - `v5.1.position.outpost.uninterested-but-interested.ordinary.position.outpost`
- **uninterested-but-interested** (adapter-needed): {piece_np} has a comfortable address as far as enemy pawns are concerned; enemy pieces may disagree.
  - `v5.1.position.outpost.uninterested-but-interested.ordinary.position.outpost.c2-01`

## position.pawn-chain / ordinary / primary

**Scope:** geometric · **Claims:** pawn-chain · **Fixture:** legacy-position.pawn-chain:positive

Friendly pawns form a real diagonal chain. Say guard rather than guarantee a legal recapture.

- **analytical** (adapter-needed): The pawns form a chain, with each link guarded by the one directly behind it.
  - `v5.1.position.pawn-chain.analytical.ordinary.position.pawn-chain`
- **analytical** (adapter-needed): The pawns support one another diagonally along the chain. The pawn at the base may need a different defender.
  - `v5.1.position.pawn-chain.analytical.ordinary.position.pawn-chain.c2-01`
- **enthusiastic** (adapter-needed): See the diagonal? The pawns support one another along it.
  - `v5.1.position.pawn-chain.enthusiastic.ordinary.position.pawn-chain`
- **enthusiastic** (adapter-needed): Notice the teamwork: each pawn in the chain gets support from the pawn behind it, apart from the base.
  - `v5.1.position.pawn-chain.enthusiastic.ordinary.position.pawn-chain.c2-01`
- **uninterested** (adapter-needed): A pawn chain. Follow the diagonal support.
  - `v5.1.position.pawn-chain.uninterested.ordinary.position.pawn-chain`
- **uninterested** (adapter-needed): Diagonal pawn support. Check the base.
  - `v5.1.position.pawn-chain.uninterested.ordinary.position.pawn-chain.c2-01`
- **uninterested-but-interested** (adapter-needed): These pawns brought backup. You can follow the support down the diagonal.
  - `v5.1.position.pawn-chain.uninterested-but-interested.ordinary.position.pawn-chain`
- **uninterested-but-interested** (adapter-needed): The pawns are cooperating, for once; the base is where that chain begins.
  - `v5.1.position.pawn-chain.uninterested-but-interested.ordinary.position.pawn-chain.c2-01`

## position.semi-open-file / ordinary / primary

**Scope:** geometric · **Claims:** semi-open-file · **Fixture:** legacy-position.semi-open-file:positive

Only opposing pawns are present on the relevant mover-relative file. Typed observation must identify the relevant side where necessary. No unobstructed route promise.

- **analytical** (adapter-needed): This file is half-open from the mover’s side. Only opposing pawns occupy it.
  - `v5.1.position.semi-open-file.analytical.ordinary.position.semi-open-file`
- **enthusiastic** (adapter-needed): There’s a file with no friendly pawn in the way. See where the opposing pawn sits!
  - `v5.1.position.semi-open-file.enthusiastic.ordinary.position.semi-open-file`
- **uninterested** (adapter-needed): No friendly pawn on that file. There’s an opposing one.
  - `v5.1.position.semi-open-file.uninterested.ordinary.position.semi-open-file`
- **uninterested-but-interested** (adapter-needed): One side’s pawns are out of the file. The other side’s are still on the guest list.
  - `v5.1.position.semi-open-file.uninterested-but-interested.ordinary.position.semi-open-file`

## position.seventh-rank / ordinary / primary

**Scope:** geometric · **Claims:** seventh-rank · **Fixture:** legacy-position.seventh-rank:positive

The rook is verified on the penultimate rank relative to its colour. No attack on any particular pawn without proof.

- **analytical** (adapter-needed): The rook is deep on the opposing side, one row short of the far edge. From there it can work along the row.
  - `v5.1.position.seventh-rank.analytical.ordinary.position.seventh-rank`
- **enthusiastic** (adapter-needed): The rook has reached the next-to-last row from its side. Look for targets along it!
  - `v5.1.position.seventh-rank.enthusiastic.ordinary.position.seventh-rank`
- **uninterested** (adapter-needed): The rook is one row from the far edge.
  - `v5.1.position.seventh-rank.uninterested.ordinary.position.seventh-rank`
- **uninterested-but-interested** (adapter-needed): The rook has made itself at home near the far edge. Check what it can reach along that row.
  - `v5.1.position.seventh-rank.uninterested-but-interested.ordinary.position.seventh-rank`

## promotion.connected-passers / ordinary / primary

**Scope:** geometric · **Claims:** connected-passers · **Fixture:** legacy-promotion.connected-passers:positive

Two friendly pawns are each passed and occupy adjacent files. Avoid claiming they currently defend each other or can both legally advance.

- **analytical** (adapter-needed): Both pawns are passed and their files are next to each other. Check whether advancing one lets it support the other.
  - `v5.1.promotion.connected-passers.analytical.ordinary.promotion.connected-passers`
- **enthusiastic** (adapter-needed): Two passed pawns side by side in neighbouring files. That’s a pair to watch!
  - `v5.1.promotion.connected-passers.enthusiastic.ordinary.promotion.connected-passers`
- **uninterested** (adapter-needed): Two passed pawns. Neighbouring files.
  - `v5.1.promotion.connected-passers.uninterested.ordinary.promotion.connected-passers`
- **uninterested-but-interested** (adapter-needed): The two passed pawns have ended up as neighbours. Together they give the other side two advances to watch.
  - `v5.1.promotion.connected-passers.uninterested-but-interested.ordinary.promotion.connected-passers`

## promotion.en-passant / ordinary / primary

**Scope:** legal · **Claims:** en-passant · **Fixture:** legacy-promotion.en-passant:positive

The selected legal capture is en passant, confirmed by flags and replay. The removed pawn is adjacent to the capturer before the move and was the latest double-push.

- **analytical** (adapter-needed): The pawn captures an adjacent pawn that has just advanced two squares. It lands on the square the other pawn passed over.
  - `v5.1.promotion.en-passant.analytical.ordinary.promotion.en-passant`
- **enthusiastic** (adapter-needed): Spot the unusual capture. The pawn takes the neighbouring pawn as though it had advanced just one square!
  - `v5.1.promotion.en-passant.enthusiastic.ordinary.promotion.en-passant`
- **uninterested** (adapter-needed): The pawn takes the one that just passed it.
  - `v5.1.promotion.en-passant.uninterested.ordinary.promotion.en-passant`
- **uninterested-but-interested** (adapter-needed): That advance of two squares came with a catch. The neighbouring pawn could take it as though it had moved one.
  - `v5.1.promotion.en-passant.uninterested-but-interested.ordinary.promotion.en-passant`

## promotion.passed-pawn / ordinary / primary

**Scope:** geometric · **Claims:** passed-pawn-on-board · **Fixture:** legacy-promotion.passed-pawn:positive

The pawn has no opposing pawn ahead on its own or either adjacent file. Other defending pieces may still stop it.

- **analytical** (adapter-needed): {verified_observation_clause}. Other pieces can still block its advance.
  - `v5.1.promotion.passed-pawn.analytical.ordinary.promotion.passed-pawn`
- **enthusiastic** (adapter-needed): Look at the route ahead. {verified_observation_clause}.
  - `v5.1.promotion.passed-pawn.enthusiastic.ordinary.promotion.passed-pawn`
- **uninterested** (adapter-needed): {verified_observation_clause}. Passed pawn.
  - `v5.1.promotion.passed-pawn.uninterested.ordinary.promotion.passed-pawn`
- **uninterested-but-interested** (adapter-needed): {verified_observation_clause}. The other pieces still get a say.
  - `v5.1.promotion.passed-pawn.uninterested-but-interested.ordinary.promotion.passed-pawn`

## promotion.promotion / ordinary / primary

**Scope:** legal · **Claims:** promotion · **Fixture:** legacy-promotion.promotion:positive

Actual legal promotion. Prepared for any chosen role, including a capture on the promotion square. No claim the promotion won the game.

- **analytical** (adapter-needed): The pawn reached the far side of the board, where it could change into another piece.
  - `v5.1.promotion.promotion.analytical.ordinary.promotion.promotion`
- **enthusiastic** (adapter-needed): The pawn made it all the way and promoted!
  - `v5.1.promotion.promotion.enthusiastic.ordinary.promotion.promotion`
- **uninterested** (adapter-needed): Pawn through. Promotion.
  - `v5.1.promotion.promotion.uninterested.ordinary.promotion.promotion`
- **uninterested-but-interested** (adapter-needed): The pawn reached the far side and got a new job.
  - `v5.1.promotion.promotion.uninterested-but-interested.ordinary.promotion.promotion`

## promotion.protected-passer / ordinary / primary

**Scope:** geometric · **Claims:** protected-passer · **Fixture:** legacy-promotion.protected-passer:positive

Exact passer geometry and friendly pawn guard on the current board. Do not imply a legal recapture by a pinned pawn.

- **analytical** (adapter-needed): A friendly pawn guards {piece_np}, which has no opposing pawn ahead on its file or neighbouring files.
  - `v5.1.promotion.protected-passer.analytical.ordinary.promotion.protected-passer`
- **enthusiastic** (adapter-needed): {piece_np} is passed and has a friendly pawn backing it up!
  - `v5.1.promotion.protected-passer.enthusiastic.ordinary.promotion.protected-passer`
- **uninterested** (adapter-needed): {piece_np} is passed, with pawn support.
  - `v5.1.promotion.protected-passer.uninterested.ordinary.promotion.protected-passer`
- **uninterested-but-interested** (adapter-needed): {piece_np} has a clear run past the opposing pawns and a teammate guarding it.
  - `v5.1.promotion.protected-passer.uninterested-but-interested.ordinary.promotion.protected-passer`

## promotion.underpromotion / ordinary / primary

**Scope:** legal · **Claims:** underpromotion · **Fixture:** legacy-promotion.underpromotion:positive

Actual legal promotion to rook, bishop or knight. Do not claim the choice necessary or superior without separate evidence.

- **analytical** (adapter-needed): The pawn promoted to {piece_np}. A queen was also an available promotion choice.
  - `v5.1.promotion.underpromotion.analytical.ordinary.promotion.underpromotion`
- **enthusiastic** (adapter-needed): Something different here! The pawn promoted to a piece other than a queen.
  - `v5.1.promotion.underpromotion.enthusiastic.ordinary.promotion.underpromotion`
- **uninterested** (adapter-needed): The pawn became {piece_np}.
  - `v5.1.promotion.underpromotion.uninterested.ordinary.promotion.underpromotion`
- **uninterested-but-interested** (adapter-needed): {piece_np} comes into play. The queen option was left on the shelf.
  - `v5.1.promotion.underpromotion.uninterested-but-interested.ordinary.promotion.underpromotion`

## tactical.absolute-pin / ordinary / primary

**Scope:** legal · **Claims:** absolute-pin · **Fixture:** legacy-tactical.absolute-pin:positive

The pinned defender is between its king and the verified slider. Leaving that line would expose its king. Movement along the line may still be legal.

- **analytical** (adapter-needed): {piece_np} is pinned to its king. Any move off the line would expose a check.
  - `v5.1.tactical.absolute-pin.analytical.ordinary.tactical.absolute-pin`
- **analytical** (adapter-needed): {piece_np} shields its king from an attack, so leaving the line would be illegal.
  - `v5.1.tactical.absolute-pin.analytical.ordinary.tactical.absolute-pin.c2-01`
- **analytical** (adapter-needed): The restriction on {piece_np} comes from the king behind it, not simply the value of a piece.
  - `v5.1.tactical.absolute-pin.analytical.ordinary.tactical.absolute-pin.c2-02`
- **enthusiastic** (adapter-needed): See what’s holding {piece_np} in place? Moving off that line would expose its king to check.
  - `v5.1.tactical.absolute-pin.enthusiastic.ordinary.tactical.absolute-pin`
- **enthusiastic** (adapter-needed): Notice the connection to the king: {piece_np} cannot leave that line without exposing check.
  - `v5.1.tactical.absolute-pin.enthusiastic.ordinary.tactical.absolute-pin.c2-01`
- **enthusiastic** (adapter-needed): This pin is especially restrictive because moving {piece_np} off the line would expose its king!
  - `v5.1.tactical.absolute-pin.enthusiastic.ordinary.tactical.absolute-pin.c2-02`
- **uninterested** (adapter-needed): {piece_np} is pinned. It has to stay on that line.
  - `v5.1.tactical.absolute-pin.uninterested.ordinary.tactical.absolute-pin`
- **uninterested** (adapter-needed): {piece_np} must stay on the line if it moves.
  - `v5.1.tactical.absolute-pin.uninterested.ordinary.tactical.absolute-pin.c2-01`
- **uninterested** (adapter-needed): Moving {piece_np} off the line would expose check.
  - `v5.1.tactical.absolute-pin.uninterested.ordinary.tactical.absolute-pin.c2-02`
- **uninterested-but-interested** (adapter-needed): {piece_np} has one strict instruction from its king. Stay on the line.
  - `v5.1.tactical.absolute-pin.uninterested-but-interested.ordinary.tactical.absolute-pin`
- **uninterested-but-interested** (adapter-needed): {piece_np} has a rather important reason to stay in line: its king.
  - `v5.1.tactical.absolute-pin.uninterested-but-interested.ordinary.tactical.absolute-pin.c2-01`
- **uninterested-but-interested** (adapter-needed): The king makes this more than an inconvenient alignment for {piece_np}.
  - `v5.1.tactical.absolute-pin.uninterested-but-interested.ordinary.tactical.absolute-pin.c2-02`

## tactical.battery / ordinary / primary

**Scope:** geometric · **Claims:** battery · **Fixture:** legacy-tactical.battery:positive

Two compatible friendly sliders line up along a shared usable ray. No assertion that a particular capture or doubling of attack is legal.

- **analytical** (adapter-needed): Two long-range pieces are aligned, so clearing the front of the line can bring the rear piece into play.
  - `v5.1.tactical.battery.analytical.ordinary.tactical.battery`
- **enthusiastic** (adapter-needed): Those two pieces are lined up to work down the same line!
  - `v5.1.tactical.battery.enthusiastic.ordinary.tactical.battery`
- **uninterested** (adapter-needed): Two pieces lined up. Watch the piece behind.
  - `v5.1.tactical.battery.uninterested.ordinary.tactical.battery`
- **uninterested-but-interested** (adapter-needed): The front piece has company behind it. Keep an eye on their shared line.
  - `v5.1.tactical.battery.uninterested-but-interested.ordinary.tactical.battery`

## tactical.break-pin / ordinary / primary

**Scope:** legal · **Claims:** pin-break · **Fixture:** legacy-tactical.break-pin:positive

The formerly pinned piece remains on the board and could now legally leave the original line without exposing its own king. Verify the change on the exact board.

- **analytical** (adapter-needed): {piece_np} can move off the old line now without exposing its king to check.
  - `v5.1.tactical.break-pin.analytical.ordinary.tactical.break-pin`
- **enthusiastic** (adapter-needed): That releases {piece_np} from the pin!
  - `v5.1.tactical.break-pin.enthusiastic.ordinary.tactical.break-pin`
- **uninterested** (adapter-needed): The pin on {piece_np} is gone.
  - `v5.1.tactical.break-pin.uninterested.ordinary.tactical.break-pin`
- **uninterested-but-interested** (adapter-needed): {piece_np} can leave the line. Its king no longer needs it there.
  - `v5.1.tactical.break-pin.uninterested-but-interested.ordinary.tactical.break-pin`

## tactical.countercheck / ordinary / primary

**Scope:** legal · **Claims:** countercheck · **Fixture:** legacy-tactical.countercheck:positive

The mover was in check, legally answers it, and gives check to the other side by the same move.

- **analytical** (adapter-needed): The move gets the king out of check while checking the opposing king.
  - `v5.1.tactical.countercheck.analytical.ordinary.tactical.countercheck`
- **enthusiastic** (adapter-needed): Nice countercheck! One move answers the check and gives one back.
  - `v5.1.tactical.countercheck.enthusiastic.ordinary.tactical.countercheck`
- **uninterested** (adapter-needed): Check answered with check.
  - `v5.1.tactical.countercheck.uninterested.ordinary.tactical.countercheck`
- **uninterested-but-interested** (adapter-needed): The reply sends the check back the other way.
  - `v5.1.tactical.countercheck.uninterested-but-interested.ordinary.tactical.countercheck`

## tactical.decoy / explain-prose / primary

**Scope:** conditional · **Claims:** decoy · **Fixture:** legacy-review-decoy:positive

The demonstrated capture or response pulls a piece away from its verified role. The branch must establish what becomes possible; do not imply it has to take.

- **analytical** (adapter-needed): In this line, accepting the offer pulls the defending piece away. {conditional_payoff_clause}.
  - `v5.1.tactical.decoy.analytical.explain-prose.review-decoy`
- **enthusiastic** (adapter-needed): Look what opens up if the defending piece takes! {conditional_payoff_clause}.
  - `v5.1.tactical.decoy.enthusiastic.explain-prose.review-decoy`
- **uninterested** (adapter-needed): If the piece takes, it leaves its post. {conditional_payoff_clause}.
  - `v5.1.tactical.decoy.uninterested.explain-prose.review-decoy`
- **uninterested-but-interested** (adapter-needed): The offer comes with a catch for the defender. {conditional_payoff_clause}.
  - `v5.1.tactical.decoy.uninterested-but-interested.explain-prose.review-decoy`

## tactical.deflection / explain-prose / primary

**Scope:** conditional · **Claims:** deflection · **Fixture:** legacy-deflection:positive

An illustrated legal reply moves a piece away from a verified defensive duty. Verify the named consequence on that same branch.

- **analytical** (adapter-needed): If the defender leaves its post in this line, {conditional_payoff_clause}.
  - `v5.1.tactical.deflection.analytical.explain-prose.deflection`
- **enthusiastic** (adapter-needed): See what the defender leaves behind if it moves! {conditional_payoff_clause}.
  - `v5.1.tactical.deflection.enthusiastic.explain-prose.deflection`
- **uninterested** (adapter-needed): Move the defender and the situation changes. {conditional_payoff_clause}.
  - `v5.1.tactical.deflection.uninterested.explain-prose.deflection`
- **uninterested-but-interested** (adapter-needed): The defender can go elsewhere. {conditional_payoff_clause}.
  - `v5.1.tactical.deflection.uninterested-but-interested.explain-prose.deflection`

## tactical.discovered-attack / ordinary / primary

**Scope:** geometric · **Claims:** ray · **Fixture:** legacy-recorded:positive

The mover vacates an actual blocker square and exposes a previously blocked attack by a distinct friendly piece against the named enemy target.

- **analytical** (adapter-needed): {attacker_np} now attacks {target_np} through the line the last move cleared.
  - `v5.1.tactical.discovered-attack.analytical.ordinary.recorded`
- **enthusiastic** (adapter-needed): Moving that piece uncovered an attack on {target_np}!
  - `v5.1.tactical.discovered-attack.enthusiastic.ordinary.recorded`
- **uninterested** (adapter-needed): Newly opened attack on {target_np}.
  - `v5.1.tactical.discovered-attack.uninterested.ordinary.recorded`
- **uninterested-but-interested** (adapter-needed): The piece that moved made room for {attacker_np} to attack {target_np}.
  - `v5.1.tactical.discovered-attack.uninterested-but-interested.ordinary.recorded`

## tactical.discovered-check / ordinary / primary

**Scope:** legal · **Claims:** discovered-check · **Fixture:** legacy-tactical.discovered-check:positive

The moved piece leaves the checking ray and a different friendly piece gives check. State the checking piece only if it is identified.

- **analytical** (adapter-needed): Moving the blocker out of the way lets {attacker_np} give check down the open line.
  - `v5.1.tactical.discovered-check.analytical.ordinary.tactical.discovered-check`
- **enthusiastic** (adapter-needed): Look behind the piece that moved: {attacker_np} gives the check!
  - `v5.1.tactical.discovered-check.enthusiastic.ordinary.tactical.discovered-check`
- **uninterested** (adapter-needed): {attacker_np} gives check through the gap.
  - `v5.1.tactical.discovered-check.uninterested.ordinary.tactical.discovered-check`
- **uninterested-but-interested** (adapter-needed): The moving piece cleared the way for {attacker_np} to give check.
  - `v5.1.tactical.discovered-check.uninterested-but-interested.ordinary.tactical.discovered-check`

## tactical.double-check / ordinary / primary

**Scope:** legal · **Claims:** double-check · **Fixture:** legacy-tactical.double-check:positive

Two different pieces give simultaneous legal check, limiting legal responses to king moves, including a king capture if available.

- **analytical** (adapter-needed): Two pieces are checking the king at once. Any legal reply has to move the king.
  - `v5.1.tactical.double-check.analytical.ordinary.tactical.double-check`
- **enthusiastic** (adapter-needed): Double check! Only a king move can answer both checks.
  - `v5.1.tactical.double-check.enthusiastic.ordinary.tactical.double-check`
- **uninterested** (adapter-needed): Double check. The king has to move if there’s a reply.
  - `v5.1.tactical.double-check.uninterested.ordinary.tactical.double-check`
- **uninterested-but-interested** (adapter-needed): Two checks, one piece that can answer them. It’s the king’s turn to move.
  - `v5.1.tactical.double-check.uninterested-but-interested.ordinary.tactical.double-check`

## tactical.fork / experimental / primary

**Scope:** geometric · **Claims:** fork-geometry · **Fixture:** fork-experimental:positive

The active branch shows the same geometric fork. Keep this fact local to the board being explored.

- **analytical** (compatible): In this line, {attacker_np} attacks {targets_np} simultaneously.
  - `v5.1.tactical.fork.analytical.experimental.fork-experimental`
- **analytical** (compatible): In the position you are exploring, {attacker_np} attacks {targets_np}. The potential gain depends on what happens next.
  - `v5.1.tactical.fork.analytical.experimental.fork-experimental.c2-01`
- **analytical** (compatible): The fork in this variation is created by {attacker_np}, with attacks on {targets_np}.
  - `v5.1.tactical.fork.analytical.experimental.fork-experimental.c2-02`
- **enthusiastic** (compatible): Look at the fork in this line: {attacker_np} attacks {targets_np} at once!
  - `v5.1.tactical.fork.enthusiastic.experimental.fork-experimental`
- **enthusiastic** (compatible): Look what this line produces: {attacker_np} attacks {targets_np} together!
  - `v5.1.tactical.fork.enthusiastic.experimental.fork-experimental.c2-01`
- **enthusiastic** (compatible): In this variation, the attacks on {targets_np} come from the same piece, {attacker_np}.
  - `v5.1.tactical.fork.enthusiastic.experimental.fork-experimental.c2-02`
- **uninterested** (compatible): Here, {attacker_np} attacks {targets_np}.
  - `v5.1.tactical.fork.uninterested.experimental.fork-experimental`
- **uninterested** (compatible): In this position, {attacker_np} forks {targets_np}.
  - `v5.1.tactical.fork.uninterested.experimental.fork-experimental.c2-01`
- **uninterested** (compatible): The same piece, {attacker_np}, attacks {targets_np} in this line.
  - `v5.1.tactical.fork.uninterested.experimental.fork-experimental.c2-02`
- **uninterested-but-interested** (compatible): In this line, {attacker_np} gives {targets_np} a shared problem.
  - `v5.1.tactical.fork.uninterested-but-interested.experimental.fork-experimental`
- **uninterested-but-interested** (compatible): This line has got my attention: {attacker_np} attacks {targets_np}.
  - `v5.1.tactical.fork.uninterested-but-interested.experimental.fork-experimental.c2-01`
- **uninterested-but-interested** (compatible): The pieces in this variation have a common problem: {attacker_np} attacks {targets_np}.
  - `v5.1.tactical.fork.uninterested-but-interested.experimental.fork-experimental.c2-02`

## tactical.fork / ordinary / primary

**Scope:** geometric · **Claims:** fork-geometry · **Fixture:** fork-ordinary:positive

One mover has made at least two new attacks on distinct enemy targets. State the attacks and leave the likely exchange out.

- **analytical** (compatible): {attacker_np} attacks {targets_np} in one move. Check how the other side can answer all those threats.
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary`
- **analytical** (compatible): A single piece now attacks {targets_np}: {attacker_np}. Look for a reply that deals with them all.
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary.c2-01`
- **analytical** (compatible): The attacks share an attacker: {attacker_np} attacks {targets_np}. Can the attacking piece be captured?
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary.c2-02`
- **analytical** (compatible): {attacker_np} attacks {targets_np} together. Whether the fork wins material depends on the available replies.
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary.c2-03`
- **analytical** (compatible): Instead of looking at the targets separately, consider how to answer the attacks on {targets_np} by {attacker_np}.
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary.c2-04`
- **analytical** (compatible): The fork comes from {attacker_np}, which attacks {targets_np}. Check the safety of the targets before calculating the exchange.
  - `v5.1.tactical.fork.analytical.ordinary.fork-ordinary.c2-05`
- **enthusiastic** (compatible): Nice fork: {attacker_np} attacks {targets_np} at the same time!
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary`
- **enthusiastic** (compatible): What makes this fork interesting is that {attacker_np} attacks {targets_np} with one move!
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary.c2-01`
- **enthusiastic** (compatible): Look at {attacker_np}: it attacks {targets_np}, so there is more than one target to consider.
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary.c2-02`
- **enthusiastic** (compatible): There is a lot to calculate here: {attacker_np} has attacks on {targets_np} at once.
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary.c2-03`
- **enthusiastic** (compatible): Spot the connection between those targets: {attacker_np} attacks {targets_np}.
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary.c2-04`
- **enthusiastic** (compatible): One move creates several attacks! The common source is {attacker_np}, attacking {targets_np}.
  - `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary.c2-05`
- **uninterested** (compatible): {attacker_np} attacks {targets_np}. Same piece.
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary`
- **uninterested** (compatible): One fork: {attacker_np} attacks {targets_np}.
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary.c2-01`
- **uninterested** (compatible): Check whether {attacker_np} can be taken; it attacks {targets_np}.
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary.c2-02`
- **uninterested** (compatible): {attacker_np} forks {targets_np}; material gain is not settled.
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary.c2-03`
- **uninterested** (compatible): {targets_np} are under attack from {attacker_np}.
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary.c2-04`
- **uninterested** (compatible): {attacker_np} attacks {targets_np}; look at the replies.
  - `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary.c2-05`
- **uninterested-but-interested** (compatible): For one piece, {attacker_np} is rather busy attacking {targets_np}.
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary`
- **uninterested-but-interested** (compatible): Several problems, one source: {attacker_np} attacks {targets_np}.
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary.c2-01`
- **uninterested-but-interested** (compatible): Before celebrating the fork on {targets_np}, check whether {attacker_np} can be taken.
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary.c2-02`
- **uninterested-but-interested** (compatible): {attacker_np} has {targets_np} in sight. Interesting, but the fork itself proves no material gain.
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary.c2-03`
- **uninterested-but-interested** (compatible): The defender's schedule has become busier: {attacker_np} attacks {targets_np}.
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary.c2-04`
- **uninterested-but-interested** (compatible): I would normally look at one attack at a time, but {attacker_np} has attacks on {targets_np}.
  - `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary.c2-05`

## tactical.interference / explain-prose / primary

**Scope:** conditional · **Claims:** interference · **Fixture:** legacy-interference:positive

In the demonstrated branch an intervening piece blocks a defensive ray and the supported next move exploits the named change. No general claim of helplessness.

- **analytical** (adapter-needed): This line cuts a piece off from its defender by putting another piece between them.
  - `v5.1.tactical.interference.analytical.explain-prose.interference`
- **enthusiastic** (adapter-needed): That piece gets right between the defender and what it was guarding!
  - `v5.1.tactical.interference.enthusiastic.explain-prose.interference`
- **uninterested** (adapter-needed): A piece gets in the way. The defence along that line stops.
  - `v5.1.tactical.interference.uninterested.explain-prose.interference`
- **uninterested-but-interested** (adapter-needed): The defender still has the job. In this line, it loses the route.
  - `v5.1.tactical.interference.uninterested-but-interested.explain-prose.interference`

## tactical.interposition / ordinary / primary

**Scope:** legal · **Claims:** interposition · **Fixture:** legacy-tactical.interposition:positive

The moved piece blocks an active line check. Its destination is between the checking slider and checked king. No suggestion the interposer is safe.

- **analytical** (adapter-needed): {piece_np} steps into the line between the checking piece and the king.
  - `v5.1.tactical.interposition.analytical.ordinary.tactical.interposition`
- **enthusiastic** (adapter-needed): That block gets the king out of check!
  - `v5.1.tactical.interposition.enthusiastic.ordinary.tactical.interposition`
- **uninterested** (adapter-needed): {piece_np} blocks the check.
  - `v5.1.tactical.interposition.uninterested.ordinary.tactical.interposition`
- **uninterested-but-interested** (adapter-needed): The check had a clear path until {piece_np} got in the way.
  - `v5.1.tactical.interposition.uninterested-but-interested.ordinary.tactical.interposition`

## tactical.overloading / explain-prose / primary

**Scope:** conditional · **Claims:** overloading · **Fixture:** legacy-tactical.overloading:positive

The same piece has two defensive duties and the replay shows a choice where performing one leaves the other unmet. Do not universalize.

- **analytical** (adapter-needed): The same piece is defending two things. In this line it can cover one only by giving up the other.
  - `v5.1.tactical.overloading.analytical.explain-prose.tactical.overloading`
- **enthusiastic** (adapter-needed): Watch the defender’s two jobs. Covering one here can leave the other exposed!
  - `v5.1.tactical.overloading.enthusiastic.explain-prose.tactical.overloading`
- **uninterested** (adapter-needed): One defender, two jobs. This reply leaves one undone.
  - `v5.1.tactical.overloading.uninterested.explain-prose.tactical.overloading`
- **uninterested-but-interested** (adapter-needed): The defender has two jobs here. This reply handles just one.
  - `v5.1.tactical.overloading.uninterested-but-interested.explain-prose.tactical.overloading`

## tactical.relative-pin / ordinary / primary

**Scope:** geometric · **Claims:** relative-pin · **Fixture:** legacy-tactical.relative-pin:positive

Identify the front piece and the more valuable rear target. Removing the front piece reveals the attack in the same direction. Do not claim outright immobilisation.

- **analytical** (adapter-needed): {piece_np} screens {target_np} from an attack along the same line.
  - `v5.1.tactical.relative-pin.analytical.ordinary.tactical.relative-pin`
- **analytical** (adapter-needed): If {piece_np} leaves the line, the attack can reach {target_np}. Unlike a pin to the king, that fact alone does not make moving illegal.
  - `v5.1.tactical.relative-pin.analytical.ordinary.tactical.relative-pin.c2-01`
- **enthusiastic** (adapter-needed): {piece_np} can move, but getting out of the way would expose {target_np}!
  - `v5.1.tactical.relative-pin.enthusiastic.ordinary.tactical.relative-pin`
- **enthusiastic** (adapter-needed): See why moving {piece_np} deserves care? It would expose {target_np} to the attack.
  - `v5.1.tactical.relative-pin.enthusiastic.ordinary.tactical.relative-pin.c2-01`
- **uninterested** (adapter-needed): Move {piece_np} and {target_np} may come under attack.
  - `v5.1.tactical.relative-pin.uninterested.ordinary.tactical.relative-pin`
- **uninterested** (adapter-needed): {piece_np} shields {target_np}; moving away exposes it.
  - `v5.1.tactical.relative-pin.uninterested.ordinary.tactical.relative-pin.c2-01`
- **uninterested-but-interested** (adapter-needed): Leaving the line with {piece_np} would be rather inconvenient for {target_np}.
  - `v5.1.tactical.relative-pin.uninterested-but-interested.ordinary.tactical.relative-pin`
- **uninterested-but-interested** (adapter-needed): {piece_np} can be awkward to move when {target_np} is waiting behind it.
  - `v5.1.tactical.relative-pin.uninterested-but-interested.ordinary.tactical.relative-pin.c2-01`

## tactical.remove-defender / explain-prose / primary

**Scope:** conditional · **Claims:** remove-defender · **Fixture:** legacy-remove-defender:positive

Name the defender removed on the recorded board and the subordinate legal chance in the illustrated branch. State it via typed board phrases or a bounded conditional clause. It may still be defended elsewhere.

- **analytical** (adapter-needed): Removing {defender_np} changes how the target can be defended. {conditional_reply_clause}.
  - `v5.1.tactical.remove-defender.analytical.explain-prose.remove-defender`
- **enthusiastic** (adapter-needed): See what the capture changes? {conditional_reply_clause}.
  - `v5.1.tactical.remove-defender.enthusiastic.explain-prose.remove-defender`
- **uninterested** (adapter-needed): Defender taken. {conditional_reply_clause}.
  - `v5.1.tactical.remove-defender.uninterested.explain-prose.remove-defender`
- **uninterested-but-interested** (adapter-needed): One defender is off the board. {conditional_reply_clause}.
  - `v5.1.tactical.remove-defender.uninterested-but-interested.explain-prose.remove-defender`

## tactical.skewer / ordinary / primary

**Scope:** geometric · **Claims:** skewer · **Fixture:** legacy-tactical.skewer:positive

The ray attacks a more valuable front piece with a lower-valued enemy piece immediately behind it. Adapt to actual piece names and do not assume the front piece must move.

- **analytical** (adapter-needed): {attacker_np} attacks the more valuable piece first, with {target_np} behind it on the same line.
  - `v5.1.tactical.skewer.analytical.ordinary.tactical.skewer`
- **enthusiastic** (adapter-needed): Look along the attacking line: {target_np} is behind the more valuable piece under attack!
  - `v5.1.tactical.skewer.enthusiastic.ordinary.tactical.skewer`
- **uninterested** (adapter-needed): {target_np} is behind the first target.
  - `v5.1.tactical.skewer.uninterested.ordinary.tactical.skewer`
- **uninterested-but-interested** (adapter-needed): The more valuable piece gets the attention, with {target_np} waiting behind it.
  - `v5.1.tactical.skewer.uninterested-but-interested.ordinary.tactical.skewer`

## tactical.square-clearance / explain-prose / primary

**Scope:** conditional · **Claims:** square-clearance · **Fixture:** legacy-square-clearance:positive

The first move vacates a square that a friendly piece uses later in the same legal line. The intervening reply is only illustrative.

- **analytical** (adapter-needed): The first move makes room for a friendly piece to use the same spot in this variation.
  - `v5.1.tactical.square-clearance.analytical.explain-prose.square-clearance`
- **enthusiastic** (adapter-needed): Watch the space the first piece leaves. Another piece uses it later in this line!
  - `v5.1.tactical.square-clearance.enthusiastic.explain-prose.square-clearance`
- **uninterested** (adapter-needed): One piece leaves. Another uses that space in this line.
  - `v5.1.tactical.square-clearance.uninterested.explain-prose.square-clearance`
- **uninterested-but-interested** (adapter-needed): The first piece moves out. In this line, its teammate moves in.
  - `v5.1.tactical.square-clearance.uninterested-but-interested.explain-prose.square-clearance`

## tactical.temporary-sacrifice / ordinary / continuation

**Scope:** verified · **Claims:** acceptance, recovery · **Fixture:** legacy-recorded:positive

Require an accepted offer and demonstrated recovery on the recorded prefix, with transaction closure if prose states a net accounting result. Do not infer intent.

- **analytical** (evidence-needed): The earlier material offer was accepted and the recorded sequence now shows the recovery. {actual_payoff_clause}.
  - `v5.1.tactical.temporary-sacrifice.analytical.ordinary.recorded`
- **enthusiastic** (evidence-needed): There’s the recovery! {actual_payoff_clause}.
  - `v5.1.tactical.temporary-sacrifice.enthusiastic.ordinary.recorded`
- **uninterested** (evidence-needed): Material was given up and taken back. {actual_payoff_clause}.
  - `v5.1.tactical.temporary-sacrifice.uninterested.ordinary.recorded`
- **uninterested-but-interested** (evidence-needed): The material account closes here. {actual_payoff_clause}.
  - `v5.1.tactical.temporary-sacrifice.uninterested-but-interested.ordinary.recorded`

## tactical.x-ray / explain-prose / primary

**Scope:** conditional · **Claims:** x-ray · **Fixture:** legacy-x-ray:positive

Prove the initial ray is blocked and opens in the particular illustrated branch. Distinguish an x-ray from an attack on the piece behind before any blocker moves.

- **analytical** (adapter-needed): The front piece blocks the ray for now. In this line it moves away and exposes the piece behind it.
  - `v5.1.tactical.x-ray.analytical.explain-prose.x-ray`
- **enthusiastic** (adapter-needed): Look behind the first piece. This line shows how the attack can reach farther!
  - `v5.1.tactical.x-ray.enthusiastic.explain-prose.x-ray`
- **uninterested** (adapter-needed): This line removes the blocker. The piece behind it comes under attack.
  - `v5.1.tactical.x-ray.uninterested.explain-prose.x-ray`
- **uninterested-but-interested** (adapter-needed): The front piece was doing two jobs. Moving it in this line reveals another target.
  - `v5.1.tactical.x-ray.uninterested-but-interested.explain-prose.x-ray`

## tactical.zwischencheck / explain-prose / primary

**Scope:** conditional · **Claims:** zwischencheck · **Fixture:** legacy-zwischencheck:positive

In the demonstrated branch a legal check is played before the expected recapture, which subsequently occurs. No claim the best reply or a gain is forced.

- **analytical** (adapter-needed): This line inserts a check before the recapture, so the opponent has to answer the check first.
  - `v5.1.tactical.zwischencheck.analytical.explain-prose.zwischencheck`
- **enthusiastic** (adapter-needed): There’s time to give check first and take back afterward in this line!
  - `v5.1.tactical.zwischencheck.enthusiastic.explain-prose.zwischencheck`
- **uninterested** (adapter-needed): Check first, recapture later in this line.
  - `v5.1.tactical.zwischencheck.uninterested.explain-prose.zwischencheck`
- **uninterested-but-interested** (adapter-needed): The recapture can wait in this line. The check gets answered first.
  - `v5.1.tactical.zwischencheck.uninterested-but-interested.explain-prose.zwischencheck`

## tactical.zwischenzug / explain-prose / primary

**Scope:** conditional · **Claims:** zwischenzug · **Fixture:** legacy-zwischenzug:positive

The demonstrated in-between move precedes a legal return to the earlier exchange. Keep outcome and priority claims limited to the illustrated branch.

- **analytical** (adapter-needed): The first move makes an intermediate play before returning to the exchange in this variation.
  - `v5.1.tactical.zwischenzug.analytical.explain-prose.zwischenzug`
- **enthusiastic** (adapter-needed): The exchange can wait in this line. Watch what happens first!
  - `v5.1.tactical.zwischenzug.enthusiastic.explain-prose.zwischenzug`
- **uninterested** (adapter-needed): In this line, the exchange pauses for another move.
  - `v5.1.tactical.zwischenzug.uninterested.explain-prose.zwischenzug`
- **uninterested-but-interested** (adapter-needed): A brief detour in this line, then back to the exchange.
  - `v5.1.tactical.zwischenzug.uninterested-but-interested.explain-prose.zwischenzug`

## variation.find-preferred / experimental / comparison

**Scope:** engine-supported · **Claims:** comparison · **Fixture:** legacy-variation.find-preferred:positive

The experimental move matches the current analysis’s preferred move at the exact shared root. No absolute claim of uniqueness.

- **analytical** (adapter-needed): This matches the engine’s preferred move from the original position.
  - `v5.1.variation.find-preferred.analytical.experimental.variation.find-preferred`
- **enthusiastic** (adapter-needed): You found the move the engine prefers here!
  - `v5.1.variation.find-preferred.enthusiastic.experimental.variation.find-preferred`
- **uninterested** (adapter-needed): Engine’s top choice.
  - `v5.1.variation.find-preferred.uninterested.experimental.variation.find-preferred`
- **uninterested-but-interested** (adapter-needed): The engine would make the same choice here.
  - `v5.1.variation.find-preferred.uninterested-but-interested.experimental.variation.find-preferred`

## variation.improve-on-blunder / experimental / comparison

**Scope:** engine-supported · **Claims:** comparison · **Fixture:** legacy-variation.improve-on-blunder:positive

Require a final verified adverse stored classification and a comparable improving branch. Do not infer the game is saved.

- **analytical** (adapter-needed): The analysis rates this higher than the recorded blunder. The position still has to be played.
  - `v5.1.variation.improve-on-blunder.analytical.experimental.variation.improve-on-blunder`
- **enthusiastic** (adapter-needed): That’s an improvement on the move from the game. See how the position plays out from here!
  - `v5.1.variation.improve-on-blunder.enthusiastic.experimental.variation.improve-on-blunder`
- **uninterested** (adapter-needed): Better than the blunder.
  - `v5.1.variation.improve-on-blunder.uninterested.experimental.variation.improve-on-blunder`
- **uninterested-but-interested** (adapter-needed): Better than the original. Keep playing before celebrating.
  - `v5.1.variation.improve-on-blunder.uninterested-but-interested.experimental.variation.improve-on-blunder`

## variation.insufficient-evidence / experimental / comparison

**Scope:** unresolved · **Claims:** incomparable-search · **Fixture:** variation-unknown:positive

Use only when a comparison was requested but same-root or search comparability fails. Any separately verified chess observation should take priority.

- **analytical** (adapter-needed): I don’t have comparable analysis for the two moves yet.
  - `v5.1.variation.insufficient-evidence.analytical.experimental.variation-unknown`
- **enthusiastic** (adapter-needed): There’s more to check before I can compare these moves.
  - `v5.1.variation.insufficient-evidence.enthusiastic.experimental.variation-unknown`
- **uninterested** (adapter-needed): No comparison yet.
  - `v5.1.variation.insufficient-evidence.uninterested.experimental.variation-unknown`
- **uninterested-but-interested** (adapter-needed): I’ll hold the verdict until there’s a fair comparison.
  - `v5.1.variation.insufficient-evidence.uninterested-but-interested.experimental.variation-unknown`

## variation.near-equivalent / experimental / comparison

**Scope:** engine-supported · **Claims:** comparison · **Fixture:** legacy-variation.near-equivalent:positive

Same-root comparison is inside the supported near-equivalence band. Do not imply moves lead to the same positions or share risks.

- **analytical** (adapter-needed): The current analysis finds little difference between this move and the recorded choice.
  - `v5.1.variation.near-equivalent.analytical.experimental.variation.near-equivalent`
- **enthusiastic** (adapter-needed): This is another reasonable option. The engine rates the two moves about the same.
  - `v5.1.variation.near-equivalent.enthusiastic.experimental.variation.near-equivalent`
- **uninterested** (adapter-needed): About the same evaluation.
  - `v5.1.variation.near-equivalent.uninterested.experimental.variation.near-equivalent`
- **uninterested-but-interested** (adapter-needed): The engine has little to choose between these two. The boards can still turn out quite differently.
  - `v5.1.variation.near-equivalent.uninterested-but-interested.experimental.variation.near-equivalent`

## variation.repeat-original-error / experimental / comparison

**Scope:** engine-supported · **Claims:** comparison · **Fixture:** legacy-variation.repeat-original-error:positive

The same verified missed resource or error is present in branch and original. Similar loss alone cannot support same-cause wording.

- **analytical** (adapter-needed): The response that caused trouble in the game still works in this line.
  - `v5.1.variation.repeat-original-error.analytical.experimental.variation.repeat-original-error`
- **enthusiastic** (adapter-needed): This try still runs into the same problem as the game. Look at how the opponent can answer.
  - `v5.1.variation.repeat-original-error.enthusiastic.experimental.variation.repeat-original-error`
- **uninterested** (adapter-needed): Same problem here.
  - `v5.1.variation.repeat-original-error.uninterested.experimental.variation.repeat-original-error`
- **uninterested-but-interested** (adapter-needed): The same problem survives this try. Check the opponent’s reply.
  - `v5.1.variation.repeat-original-error.uninterested-but-interested.experimental.variation.repeat-original-error`

## variation.stronger / experimental / comparison

**Scope:** engine-supported · **Claims:** comparison · **Fixture:** legacy-variation.stronger:positive

Compare distinct moves from exactly the same root and perspective with comparable search inputs and a meaningful improvement. Do not claim uniqueness or proof.

- **analytical** (adapter-needed): The current analysis favours this move over the recorded one from the same position.
  - `v5.1.variation.stronger.analytical.experimental.variation.stronger`
- **enthusiastic** (adapter-needed): Nice find! The analysis prefers this line to the move from the game.
  - `v5.1.variation.stronger.enthusiastic.experimental.variation.stronger`
- **uninterested** (adapter-needed): This move rates higher than the recorded one.
  - `v5.1.variation.stronger.uninterested.experimental.variation.stronger`
- **uninterested-but-interested** (adapter-needed): This try gets the engine’s vote over the move from the game.
  - `v5.1.variation.stronger.uninterested-but-interested.experimental.variation.stronger`

