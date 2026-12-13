# Bible 5.1 candidate dialogue

All wording in this catalogue is proposed. Exact chess notation belongs in labelled technical evidence.


## defence.blockade-passer · ordinary · primary

- **enthusiastic** — That puts a piece right in the passed pawn’s way!\
  `v5.1.defence.blockade-passer.enthusiastic.ordinary.defence.blockade-passer` • geometric • adapter-needed
- **analytical** — {defender_np} sits directly in front of the passed pawn and stops it advancing straight ahead.\
  `v5.1.defence.blockade-passer.analytical.ordinary.defence.blockade-passer` • geometric • adapter-needed
- **uninterested** — {defender_np} blocks the passed pawn.\
  `v5.1.defence.blockade-passer.uninterested.ordinary.defence.blockade-passer` • geometric • adapter-needed
- **uninterested-but-interested** — The passed pawn’s route is occupied. {defender_np} is in the way.\
  `v5.1.defence.blockade-passer.uninterested-but-interested.ordinary.defence.blockade-passer` • geometric • adapter-needed

## defence.insufficient-material · ordinary · primary

- **enthusiastic** — That’s a draw. Neither side has the pieces to deliver checkmate from here!\
  `v5.1.defence.insufficient-material.enthusiastic.ordinary.defence.insufficient-material` • verified • adapter-needed
- **analytical** — The game ends drawn because checkmate is impossible with the remaining material.\
  `v5.1.defence.insufficient-material.analytical.ordinary.defence.insufficient-material` • verified • adapter-needed
- **uninterested** — No possible checkmate. Draw.\
  `v5.1.defence.insufficient-material.uninterested.ordinary.defence.insufficient-material` • verified • adapter-needed
- **uninterested-but-interested** — The remaining pieces can’t produce a checkmate. We’re done here.\
  `v5.1.defence.insufficient-material.uninterested-but-interested.ordinary.defence.insufficient-material` • verified • adapter-needed

## defence.stalemate · ordinary · primary

- **enthusiastic** — That’s stalemate. The side to move has no legal move and the king isn’t in check.\
  `v5.1.defence.stalemate.enthusiastic.ordinary.defence.stalemate` • verified • adapter-needed
- **analytical** — The side to move has no legal move and isn’t in check, so the game ends in a draw.\
  `v5.1.defence.stalemate.analytical.ordinary.defence.stalemate` • verified • adapter-needed
- **uninterested** — No legal moves, no check. Stalemate.\
  `v5.1.defence.stalemate.uninterested.ordinary.defence.stalemate` • verified • adapter-needed
- **uninterested-but-interested** — Nobody can move on the side to play, and the king isn’t in check. That makes it a draw.\
  `v5.1.defence.stalemate.uninterested-but-interested.ordinary.defence.stalemate` • verified • adapter-needed

## delivery.alternative-line · explain-prose · comparison

- **enthusiastic** — Try exchanging queens first in this line. The knight can still be taken afterward!\
  `v5.1.delivery.alternative-line.enthusiastic.explain-prose.comparative-23` • conditional • adapter-needed
- **enthusiastic** — There was a stronger queen move here. It could attack the knight and rook together!\
  `v5.1.delivery.alternative-line.enthusiastic.explain-prose.comparative-28` • engine-supported • evidence-needed
- **enthusiastic** — Here’s another choice to explore. {alternative_action_clause}.\
  `v5.1.delivery.alternative-line.enthusiastic.explain-prose.delivery.alternative-line` • engine-supported • adapter-needed
- **analytical** — The line illustrates a queen exchange before the knight is taken.\
  `v5.1.delivery.alternative-line.analytical.explain-prose.comparative-23` • conditional • adapter-needed
- **analytical** — The analysis prefers a queen move that attacks the knight and rook at the same time.\
  `v5.1.delivery.alternative-line.analytical.explain-prose.comparative-28` • engine-supported • evidence-needed
- **analytical** — {alternative_action_clause}. Use the comparison line to see what changes.\
  `v5.1.delivery.alternative-line.analytical.explain-prose.delivery.alternative-line` • engine-supported • adapter-needed
- **uninterested** — Queens can come off before the knight is taken in this line.\
  `v5.1.delivery.alternative-line.uninterested.explain-prose.comparative-23` • conditional • adapter-needed
- **uninterested** — Stronger queen move here. It forks the knight and rook.\
  `v5.1.delivery.alternative-line.uninterested.explain-prose.comparative-28` • engine-supported • evidence-needed
- **uninterested** — Another option. {alternative_action_clause}.\
  `v5.1.delivery.alternative-line.uninterested.explain-prose.delivery.alternative-line` • engine-supported • adapter-needed
- **uninterested-but-interested** — The knight can wait in this line. The queens come off first.\
  `v5.1.delivery.alternative-line.uninterested-but-interested.explain-prose.comparative-23` • conditional • adapter-needed
- **uninterested-but-interested** — The queen had a better option in the analysis, putting both the knight and rook under attack.\
  `v5.1.delivery.alternative-line.uninterested-but-interested.explain-prose.comparative-28` • engine-supported • evidence-needed
- **uninterested-but-interested** — The move from the game had company. {alternative_action_clause}.\
  `v5.1.delivery.alternative-line.uninterested-but-interested.explain-prose.delivery.alternative-line` • engine-supported • adapter-needed

## delivery.first-move-purpose · ordinary · primary

- **enthusiastic** — The knight takes a pawn back!\
  `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-22` • legal • adapter-needed
- **enthusiastic** — The bishop takes the knight back!\
  `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-24` • legal • adapter-needed
- **enthusiastic** — Castling moves the king away from the centre and puts the rook closer to it!\
  `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-25` • legal • adapter-needed
- **enthusiastic** — The knight takes the queen!\
  `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.comparative-37` • legal • adapter-needed
- **enthusiastic** — Here’s what the move changes. {verified_observation_clause}.\
  `v5.1.delivery.first-move-purpose.enthusiastic.ordinary.delivery.first-move-purpose` • legal • adapter-needed
- **analytical** — The knight recaptures a pawn on the same spot.\
  `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-22` • legal • adapter-needed
- **analytical** — The bishop recaptures on the spot where the knight just took.\
  `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-24` • legal • adapter-needed
- **analytical** — The king moves toward the edge and the rook comes toward the centre in the same move.\
  `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-25` • legal • adapter-needed
- **analytical** — The knight captures the queen. Keep track of the other pieces still under attack.\
  `v5.1.delivery.first-move-purpose.analytical.ordinary.comparative-37` • legal • adapter-needed
- **analytical** — {verified_observation_clause}. That’s the immediate effect of the move.\
  `v5.1.delivery.first-move-purpose.analytical.ordinary.delivery.first-move-purpose` • legal • adapter-needed
- **uninterested** — Knight takes back the pawn.\
  `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-22` • legal • adapter-needed
- **uninterested** — Bishop takes back the knight.\
  `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-24` • legal • adapter-needed
- **uninterested** — King toward the side, rook toward the middle.\
  `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-25` • legal • adapter-needed
- **uninterested** — Knight takes queen.\
  `v5.1.delivery.first-move-purpose.uninterested.ordinary.comparative-37` • legal • adapter-needed
- **uninterested** — {verified_observation_clause}.\
  `v5.1.delivery.first-move-purpose.uninterested.ordinary.delivery.first-move-purpose` • legal • adapter-needed
- **uninterested-but-interested** — The knight takes its turn in the exchange, capturing the pawn.\
  `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-22` • legal • adapter-needed
- **uninterested-but-interested** — The exchange comes back around to the bishop, which takes the knight.\
  `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-24` • legal • adapter-needed
- **uninterested-but-interested** — Two pieces move in one turn. The king heads toward the edge and the rook toward the centre.\
  `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-25` • legal • adapter-needed
- **uninterested-but-interested** — The queen is off the board, taken by the knight.\
  `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.comparative-37` • legal • adapter-needed
- **uninterested-but-interested** — {verified_observation_clause}. That’s the change worth watching.\
  `v5.1.delivery.first-move-purpose.uninterested-but-interested.ordinary.delivery.first-move-purpose` • legal • adapter-needed

## delivery.quiet-evidence · ordinary · primary

- **enthusiastic** — The pawn pushes up to challenge the opposing pawn in the centre!\
  `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-14` • geometric • adapter-needed
- **enthusiastic** — That pawn gives {target_np} another layer of protection!\
  `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-17` • geometric • adapter-needed
- **enthusiastic** — The knight now attacks the bishop!\
  `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-29` • geometric • adapter-needed
- **enthusiastic** — The queen moves away and leaves the bishop undefended!\
  `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-34` • geometric • adapter-needed
- **enthusiastic** — The knight takes the bishop, and now two pieces attack the queen!\
  `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-35` • geometric • adapter-needed
- **enthusiastic** — The bishop attacks the rook, but the queen is still under attack from two pieces!\
  `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-36` • geometric • adapter-needed
- **enthusiastic** — Nice development. {attacker_np} gives {target_np} some cover!\
  `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-5` • geometric • adapter-needed
- **enthusiastic** — That pawn takes another pawn and attacks the bishop in the same move!\
  `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.comparative-8` • geometric • adapter-needed
- **enthusiastic** — Here’s a detail worth spotting. {verified_observation_clause}.\
  `v5.1.delivery.quiet-evidence.enthusiastic.ordinary.delivery.quiet-evidence` • geometric • adapter-needed
- **analytical** — That advance gives the pawn an attack on the other side’s central pawn.\
  `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-14` • geometric • adapter-needed
- **analytical** — The move adds a defender to {target_np}, which already had support.\
  `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-17` • geometric • adapter-needed
- **analytical** — The knight’s new position puts the opposing bishop under attack.\
  `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-29` • geometric • adapter-needed
- **analytical** — Moving the queen removes the bishop’s last defender. The opposing knight can legally take it.\
  `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-34` • geometric • adapter-needed
- **analytical** — The knight captures the bishop and attacks the queen. Moving the knight also opens the other queen’s attack.\
  `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-35` • geometric • adapter-needed
- **analytical** — The bishop creates a new attack on the rook. Both attacks on the bishop’s own queen remain.\
  `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-36` • geometric • adapter-needed
- **analytical** — {attacker_np} adds protection to {target_np} in the centre.\
  `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-5` • geometric • adapter-needed
- **analytical** — After the capture, the pawn also attacks the opposing bishop.\
  `v5.1.delivery.quiet-evidence.analytical.ordinary.comparative-8` • geometric • adapter-needed
- **analytical** — {verified_observation_clause}. That’s the useful change on the board.\
  `v5.1.delivery.quiet-evidence.analytical.ordinary.delivery.quiet-evidence` • geometric • adapter-needed
- **uninterested** — The pawn now attacks the opposing central pawn.\
  `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-14` • geometric • adapter-needed
- **uninterested** — Extra pawn support for {target_np}.\
  `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-17` • geometric • adapter-needed
- **uninterested** — Knight attacks bishop.\
  `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-29` • geometric • adapter-needed
- **uninterested** — Bishop left undefended.\
  `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-34` • geometric • adapter-needed
- **uninterested** — Bishop taken. Two pieces now attack the queen.\
  `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-35` • geometric • adapter-needed
- **uninterested** — Rook attacked. So is the bishop’s queen.\
  `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-36` • geometric • adapter-needed
- **uninterested** — {attacker_np} now guards {target_np}.\
  `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-5` • geometric • adapter-needed
- **uninterested** — Pawn takes pawn. Bishop attacked.\
  `v5.1.delivery.quiet-evidence.uninterested.ordinary.comparative-8` • geometric • adapter-needed
- **uninterested** — {verified_observation_clause}.\
  `v5.1.delivery.quiet-evidence.uninterested.ordinary.delivery.quiet-evidence` • geometric • adapter-needed
- **uninterested-but-interested** — Another pawn joins the contest for the centre. It attacks the opposing pawn there.\
  `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-14` • geometric • adapter-needed
- **uninterested-but-interested** — {target_np} already had company. There’s one more guard now.\
  `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-17` • geometric • adapter-needed
- **uninterested-but-interested** — The knight changes its target. The bishop is now under attack.\
  `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-29` • geometric • adapter-needed
- **uninterested-but-interested** — The queen leaves the bishop to fend for itself. The opposing knight can take it.\
  `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-34` • geometric • adapter-needed
- **uninterested-but-interested** — The bishop is gone and the queen has two new attackers. The knight took the bishop and opened a line for its own queen.\
  `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-35` • geometric • adapter-needed
- **uninterested-but-interested** — The bishop gives the rook something to think about. Its own queen still has two attackers.\
  `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-36` • geometric • adapter-needed
- **uninterested-but-interested** — {target_np} has another guard. {attacker_np} joins in.\
  `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-5` • geometric • adapter-needed
- **uninterested-but-interested** — The pawn has taken a pawn and put the bishop under pressure.\
  `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.comparative-8` • geometric • adapter-needed
- **uninterested-but-interested** — {verified_observation_clause}. A quiet move can still change the work a piece is doing.\
  `v5.1.delivery.quiet-evidence.uninterested-but-interested.ordinary.delivery.quiet-evidence` • geometric • adapter-needed

## delivery.tactical-connection · explain-prose · primary

- **enthusiastic** — Watch how that reply changes the next move. {conditional_payoff_clause}.\
  `v5.1.delivery.tactical-connection.enthusiastic.explain-prose.zwischencheck` • conditional • adapter-needed
- **analytical** — {conditional_reply_clause}. In that case, {conditional_payoff_clause}.\
  `v5.1.delivery.tactical-connection.analytical.explain-prose.zwischencheck` • conditional • adapter-needed
- **uninterested** — In this line, {conditional_payoff_clause}.\
  `v5.1.delivery.tactical-connection.uninterested.explain-prose.zwischencheck` • conditional • adapter-needed
- **uninterested-but-interested** — That reply changes what happens next. {conditional_payoff_clause}.\
  `v5.1.delivery.tactical-connection.uninterested-but-interested.explain-prose.zwischencheck` • conditional • adapter-needed

## delivery.tactical-connection · ordinary · primary

- **enthusiastic** — Watch the queen here. It can attack the knight and rook together!\
  `v5.1.delivery.tactical-connection.enthusiastic.ordinary.comparative-27` • conditional • adapter-needed
- **enthusiastic** — There’s a pawn push to watch. If that pawn advances, it attacks the knight!\
  `v5.1.delivery.tactical-connection.enthusiastic.ordinary.comparative-6` • conditional • adapter-needed
- **analytical** — There’s a legal queen move that attacks the knight and rook at the same time.\
  `v5.1.delivery.tactical-connection.analytical.ordinary.comparative-27` • conditional • adapter-needed
- **analytical** — The opposing central pawn can legally advance and attack the knight.\
  `v5.1.delivery.tactical-connection.analytical.ordinary.comparative-6` • conditional • adapter-needed
- **uninterested** — The queen can fork the knight and rook.\
  `v5.1.delivery.tactical-connection.uninterested.ordinary.comparative-27` • conditional • adapter-needed
- **uninterested** — The central pawn can advance with an attack on the knight.\
  `v5.1.delivery.tactical-connection.uninterested.ordinary.comparative-6` • conditional • adapter-needed
- **uninterested-but-interested** — The queen has one move that gives both the knight and rook a problem.\
  `v5.1.delivery.tactical-connection.uninterested-but-interested.ordinary.comparative-27` • conditional • adapter-needed
- **uninterested-but-interested** — The knight might have to move again. The opposing pawn can advance and attack it.\
  `v5.1.delivery.tactical-connection.uninterested-but-interested.ordinary.comparative-6` • conditional • adapter-needed

## endgame.opposition · ordinary · primary

- **enthusiastic** — Look at the space between the kings. There’s just one square between them!\
  `v5.1.endgame.opposition.enthusiastic.ordinary.endgame.opposition` • geometric • adapter-needed
- **analytical** — The kings face each other with one square between them. Neither king can step into that gap.\
  `v5.1.endgame.opposition.analytical.ordinary.endgame.opposition` • geometric • adapter-needed
- **uninterested** — One square between the kings. Neither can enter it.\
  `v5.1.endgame.opposition.uninterested.ordinary.endgame.opposition` • geometric • adapter-needed
- **uninterested-but-interested** — The kings are facing off. That middle square is off limits to both.\
  `v5.1.endgame.opposition.uninterested-but-interested.ordinary.endgame.opposition` • geometric • adapter-needed

## endgame.rook-behind-passer · ordinary · primary

- **enthusiastic** — Notice where the rook sits. It’s right behind the passed pawn on the same file!\
  `v5.1.endgame.rook-behind-passer.enthusiastic.ordinary.endgame.rook-behind-passer` • geometric • adapter-needed
- **analytical** — The rook has a clear line to the passed pawn from behind it. It can keep that line as the pawn advances along the file if nothing intervenes.\
  `v5.1.endgame.rook-behind-passer.analytical.ordinary.endgame.rook-behind-passer` • geometric • adapter-needed
- **uninterested** — Rook behind the passed pawn.\
  `v5.1.endgame.rook-behind-passer.uninterested.ordinary.endgame.rook-behind-passer` • geometric • adapter-needed
- **uninterested-but-interested** — The rook has a view of the passed pawn from behind. Keep an eye on that file.\
  `v5.1.endgame.rook-behind-passer.uninterested-but-interested.ordinary.endgame.rook-behind-passer` • geometric • adapter-needed

## grade.best · ordinary · reaction

- **enthusiastic** — That matches the engine’s top choice. Nice!\
  `v5.1.grade.best.enthusiastic.ordinary.grade.best` • verified • adapter-needed
- **analytical** — This was the top choice in the analysis.\
  `v5.1.grade.best.analytical.ordinary.grade.best` • verified • adapter-needed
- **uninterested** — Top engine choice.\
  `v5.1.grade.best.uninterested.ordinary.grade.best` • verified • adapter-needed
- **uninterested-but-interested** — The engine would make the same choice here, too.\
  `v5.1.grade.best.uninterested-but-interested.ordinary.grade.best` • verified • adapter-needed

## grade.blunder · ordinary · reaction

- **enthusiastic** — A big drop here. Take another look from before the move.\
  `v5.1.grade.blunder.enthusiastic.ordinary.grade.blunder` • verified • adapter-needed
- **analytical** — The move led to a much worse evaluation. Compare from the original position.\
  `v5.1.grade.blunder.analytical.ordinary.grade.blunder` • verified • adapter-needed
- **uninterested** — Big drop.\
  `v5.1.grade.blunder.uninterested.ordinary.grade.blunder` • verified • adapter-needed
- **uninterested-but-interested** — That’s a sharp turn downhill. Rewind one move and have another look.\
  `v5.1.grade.blunder.uninterested-but-interested.ordinary.grade.blunder` • verified • adapter-needed

## grade.brilliant · ordinary · reaction

- **enthusiastic** — That’s a brilliant move!\
  `v5.1.grade.brilliant.enthusiastic.ordinary.grade.brilliant` • verified • adapter-needed
- **analytical** — Brilliant. The explanation above shows what makes this stand out.\
  `v5.1.grade.brilliant.analytical.ordinary.grade.brilliant` • verified • adapter-needed
- **uninterested** — Brilliant.\
  `v5.1.grade.brilliant.uninterested.ordinary.grade.brilliant` • verified • adapter-needed
- **uninterested-but-interested** — Brilliant. That one deserves a closer look.\
  `v5.1.grade.brilliant.uninterested-but-interested.ordinary.grade.brilliant` • verified • adapter-needed

## grade.catastrophe · ordinary · reaction

- **enthusiastic** — A severe drop here. Rewind and look at the last position.\
  `v5.1.grade.catastrophe.enthusiastic.ordinary.catastrophe` • verified • blocked
- **analytical** — The analysis grades this as an exceptionally severe error.\
  `v5.1.grade.catastrophe.analytical.ordinary.catastrophe` • verified • blocked
- **uninterested** — Severe error.\
  `v5.1.grade.catastrophe.uninterested.ordinary.catastrophe` • verified • blocked
- **uninterested-but-interested** — That’s a steep drop. This is the position I’d go back to.\
  `v5.1.grade.catastrophe.uninterested-but-interested.ordinary.catastrophe` • verified • blocked

## grade.excellent · ordinary · reaction

- **enthusiastic** — Excellent move!\
  `v5.1.grade.excellent.enthusiastic.ordinary.grade.excellent` • verified • adapter-needed
- **analytical** — The review grades this as excellent.\
  `v5.1.grade.excellent.analytical.ordinary.grade.excellent` • verified • adapter-needed
- **uninterested** — Excellent.\
  `v5.1.grade.excellent.uninterested.ordinary.grade.excellent` • verified • adapter-needed
- **uninterested-but-interested** — Excellent. I’d be happy with that move.\
  `v5.1.grade.excellent.uninterested-but-interested.ordinary.grade.excellent` • verified • adapter-needed

## grade.good · ordinary · reaction

- **enthusiastic** — A good move here.\
  `v5.1.grade.good.enthusiastic.ordinary.grade.good` • verified • adapter-needed
- **analytical** — The review grades this as a good choice.\
  `v5.1.grade.good.analytical.ordinary.grade.good` • verified • adapter-needed
- **uninterested** — Good.\
  `v5.1.grade.good.uninterested.ordinary.grade.good` • verified • adapter-needed
- **uninterested-but-interested** — Good. I’d keep that option in mind.\
  `v5.1.grade.good.uninterested-but-interested.ordinary.grade.good` • verified • adapter-needed

## grade.great · ordinary · reaction

- **enthusiastic** — Great move. That’s one to remember!\
  `v5.1.grade.great.enthusiastic.ordinary.grade.great` • verified • adapter-needed
- **analytical** — Great move. This is a useful position to revisit.\
  `v5.1.grade.great.analytical.ordinary.grade.great` • verified • adapter-needed
- **uninterested** — Great move.\
  `v5.1.grade.great.uninterested.ordinary.grade.great` • verified • adapter-needed
- **uninterested-but-interested** — Great. That one earns a second look.\
  `v5.1.grade.great.uninterested-but-interested.ordinary.grade.great` • verified • adapter-needed

## grade.miss · ordinary · reaction

- **enthusiastic** — There was a stronger opportunity here. Try the position again!\
  `v5.1.grade.miss.enthusiastic.ordinary.grade.miss` • verified • adapter-needed
- **analytical** — The review identified a missed opportunity. Compare the choices from the same position.\
  `v5.1.grade.miss.analytical.ordinary.grade.miss` • verified • adapter-needed
- **uninterested** — Opportunity missed.\
  `v5.1.grade.miss.uninterested.ordinary.grade.miss` • verified • adapter-needed
- **uninterested-but-interested** — The stronger option was on the board. This is where I’d go back to look for it.\
  `v5.1.grade.miss.uninterested-but-interested.ordinary.grade.miss` • verified • adapter-needed

## grade.mistake · ordinary · reaction

- **enthusiastic** — This one’s worth a second try.\
  `v5.1.grade.mistake.enthusiastic.ordinary.grade.mistake` • verified • adapter-needed
- **analytical** — The review marks this as a mistake. Revisit the position before the move.\
  `v5.1.grade.mistake.analytical.ordinary.grade.mistake` • verified • adapter-needed
- **uninterested** — A mistake here.\
  `v5.1.grade.mistake.uninterested.ordinary.grade.mistake` • verified • adapter-needed
- **uninterested-but-interested** — That’s the decision I’d rewind to.\
  `v5.1.grade.mistake.uninterested-but-interested.ordinary.grade.mistake` • verified • adapter-needed

## lifecycle.continued · explain-prose · consequence

- **enthusiastic** — Count the whole sequence. White gained material, with a rook and a knight both taken along the way.\
  `v5.1.lifecycle.continued.enthusiastic.explain-prose.comparative-40` • verified • evidence-needed
- **analytical** — Across the sequence, White took a queen and bishop and Black took a rook and knight. White came out ahead on material in that exchange.\
  `v5.1.lifecycle.continued.analytical.explain-prose.comparative-40` • verified • evidence-needed
- **uninterested** — Queen and bishop for rook and knight across the sequence.\
  `v5.1.lifecycle.continued.uninterested.explain-prose.comparative-40` • verified • evidence-needed
- **uninterested-but-interested** — The queen capture was only the start. After all four captures, White still came out ahead on material.\
  `v5.1.lifecycle.continued.uninterested-but-interested.explain-prose.comparative-40` • verified • evidence-needed

## lifecycle.continued · ordinary · consequence

- **enthusiastic** — Now the earlier play pays off. {actual_payoff_clause}.\
  `v5.1.lifecycle.continued.enthusiastic.ordinary.payoff` • verified • evidence-needed
- **analytical** — The recorded sequence links the earlier move to this recovery. {actual_payoff_clause}.\
  `v5.1.lifecycle.continued.analytical.ordinary.payoff` • verified • evidence-needed
- **uninterested** — Here’s the recovery. {actual_payoff_clause}.\
  `v5.1.lifecycle.continued.uninterested.ordinary.payoff` • verified • evidence-needed
- **uninterested-but-interested** — That earlier move has its follow-through now. {actual_payoff_clause}.\
  `v5.1.lifecycle.continued.uninterested-but-interested.ordinary.payoff` • verified • evidence-needed

## lifecycle.refuted · explain-prose · consequence

- **enthusiastic** — There’s a direct answer in this line! {conditional_reply_clause}.\
  `v5.1.lifecycle.refuted.enthusiastic.explain-prose.refuted` • conditional • adapter-needed
- **analytical** — Capturing the attacking piece is a legal reply in this line.\
  `v5.1.lifecycle.refuted.analytical.explain-prose.refuted` • conditional • adapter-needed
- **uninterested** — The attacker can be taken in this line.\
  `v5.1.lifecycle.refuted.uninterested.explain-prose.refuted` • conditional • adapter-needed
- **uninterested-but-interested** — There’s a direct reply available. {conditional_reply_clause}.\
  `v5.1.lifecycle.refuted.uninterested-but-interested.explain-prose.refuted` • conditional • adapter-needed

## mate.anastasia-mate · ordinary · primary

- **enthusiastic** — The rook checks along the edge. Look at both escapes the knight covers!\
  `v5.1.mate.anastasia-mate.enthusiastic.ordinary.mate.anastasia-mate` • verified • adapter-needed
- **analytical** — The rook checks along the edge and the knight covers the two diagonal escapes. The king’s own piece blocks the way between them.\
  `v5.1.mate.anastasia-mate.analytical.ordinary.mate.anastasia-mate` • verified • adapter-needed
- **uninterested** — Rook check. The knight covers both diagonals and a friendly piece fills the gap.\
  `v5.1.mate.anastasia-mate.uninterested.ordinary.mate.anastasia-mate` • verified • adapter-needed
- **uninterested-but-interested** — The knight covers both diagonal exits. The king’s own piece is in the middle, and the rook gives mate.\
  `v5.1.mate.anastasia-mate.uninterested-but-interested.ordinary.mate.anastasia-mate` • verified • adapter-needed

## mate.arabian-mate · ordinary · primary

- **enthusiastic** — See how much the knight does! It guards the rook and covers the king’s escape.\
  `v5.1.mate.arabian-mate.enthusiastic.ordinary.mate.arabian-mate` • verified • adapter-needed
- **analytical** — The rook checks in the corner. The knight protects it and guards the other way out.\
  `v5.1.mate.arabian-mate.analytical.ordinary.mate.arabian-mate` • verified • adapter-needed
- **uninterested** — Rook gives mate. Knight guards the rook and the exit.\
  `v5.1.mate.arabian-mate.uninterested.ordinary.mate.arabian-mate` • verified • adapter-needed
- **uninterested-but-interested** — The rook gets the finish. The knight does two jobs to make it work.\
  `v5.1.mate.arabian-mate.uninterested-but-interested.ordinary.mate.arabian-mate` • verified • adapter-needed

## mate.back-rank-mate · ordinary · primary

- **enthusiastic** — Look at the row in front of the king. Its own pieces cut off the escape!\
  `v5.1.mate.back-rank-mate.enthusiastic.ordinary.mate.back-rank-mate` • verified • adapter-needed
- **analytical** — The check runs along the back row, and friendly pieces block the king from stepping forward.\
  `v5.1.mate.back-rank-mate.analytical.ordinary.mate.back-rank-mate` • verified • adapter-needed
- **uninterested** — Back-row mate. No way forward.\
  `v5.1.mate.back-rank-mate.uninterested.ordinary.mate.back-rank-mate` • verified • adapter-needed
- **uninterested-but-interested** — The king’s own pieces fill the exits. The check comes straight down the back row.\
  `v5.1.mate.back-rank-mate.uninterested-but-interested.ordinary.mate.back-rank-mate` • verified • adapter-needed

## mate.bishop-knight-mate · ordinary · primary

- **enthusiastic** — The bishop and knight finish together, with help from their king!\
  `v5.1.mate.bishop-knight-mate.enthusiastic.ordinary.mate.bishop-knight-mate` • verified • adapter-needed
- **analytical** — The bishop, knight and their king work together to contain the opposing king along the edge.\
  `v5.1.mate.bishop-knight-mate.analytical.ordinary.mate.bishop-knight-mate` • verified • adapter-needed
- **uninterested** — Bishop and knight finish with help from their king.\
  `v5.1.mate.bishop-knight-mate.uninterested.ordinary.mate.bishop-knight-mate` • verified • adapter-needed
- **uninterested-but-interested** — The bishop and knight get the credit. Their king did part of the work.\
  `v5.1.mate.bishop-knight-mate.uninterested-but-interested.ordinary.mate.bishop-knight-mate` • verified • adapter-needed

## mate.boden-mate · ordinary · primary

- **enthusiastic** — The two bishops work across different diagonals. One checks and the other closes an escape!\
  `v5.1.mate.boden-mate.enthusiastic.ordinary.mate.boden-mate` • verified • adapter-needed
- **analytical** — One bishop gives check and the other guards an escape. The king’s own pieces close at least two more exits.\
  `v5.1.mate.boden-mate.analytical.ordinary.mate.boden-mate` • verified • adapter-needed
- **uninterested** — Bishops work together. One checks, one guards an exit.\
  `v5.1.mate.boden-mate.uninterested.ordinary.mate.boden-mate` • verified • adapter-needed
- **uninterested-but-interested** — The bishops split the diagonals. The checked king’s own pieces help close the exits.\
  `v5.1.mate.boden-mate.uninterested-but-interested.ordinary.mate.boden-mate` • verified • adapter-needed

## mate.checkmate · experimental · primary

- **enthusiastic** — {current_event_clause}. That’s where this line ends!\
  `v5.1.mate.checkmate.enthusiastic.experimental.mate-experimental` • verified • compatible
- **analytical** — {current_event_clause} in this line. The checked side has no legal reply.\
  `v5.1.mate.checkmate.analytical.experimental.mate-experimental` • verified • compatible
- **uninterested** — {current_event_clause} here.\
  `v5.1.mate.checkmate.uninterested.experimental.mate-experimental` • verified • compatible
- **uninterested-but-interested** — {current_event_clause} in this line. That settles this branch.\
  `v5.1.mate.checkmate.uninterested-but-interested.experimental.mate-experimental` • verified • compatible

## mate.checkmate · ordinary · primary

- **enthusiastic** — {current_event_clause}. That’s the finish.\
  `v5.1.mate.checkmate.enthusiastic.ordinary.mate-ordinary` • verified • compatible
- **analytical** — {current_event_clause}. There’s no legal way out of check.\
  `v5.1.mate.checkmate.analytical.ordinary.mate-ordinary` • verified • compatible
- **uninterested** — {current_event_clause}. Game over.\
  `v5.1.mate.checkmate.uninterested.ordinary.mate-ordinary` • verified • compatible
- **uninterested-but-interested** — {current_event_clause}. The king is out of options.\
  `v5.1.mate.checkmate.uninterested-but-interested.ordinary.mate-ordinary` • verified • compatible

## mate.damiano-mate · ordinary · primary

- **enthusiastic** — That pawn makes the close-up queen check work!\
  `v5.1.mate.damiano-mate.enthusiastic.ordinary.mate.damiano-mate` • verified • adapter-needed
- **analytical** — The queen gives mate next to the corner king, and a pawn protects the queen.\
  `v5.1.mate.damiano-mate.analytical.ordinary.mate.damiano-mate` • verified • adapter-needed
- **uninterested** — Queen gives mate. Pawn protects it.\
  `v5.1.mate.damiano-mate.uninterested.ordinary.mate.damiano-mate` • verified • adapter-needed
- **uninterested-but-interested** — The queen finishes in the corner with a pawn looking after it.\
  `v5.1.mate.damiano-mate.uninterested-but-interested.ordinary.mate.damiano-mate` • verified • adapter-needed

## mate.dovetail-mate · ordinary · primary

- **enthusiastic** — The queen checks from a diagonal and the king’s own pieces block the two ways back!\
  `v5.1.mate.dovetail-mate.enthusiastic.ordinary.mate.dovetail-mate` • verified • adapter-needed
- **analytical** — The protected queen checks from one step away on the diagonal. Two of the king’s pieces block the retreats.\
  `v5.1.mate.dovetail-mate.analytical.ordinary.mate.dovetail-mate` • verified • adapter-needed
- **uninterested** — Queen checks on the diagonal. Both retreats are blocked by friendly pieces.\
  `v5.1.mate.dovetail-mate.uninterested.ordinary.mate.dovetail-mate` • verified • adapter-needed
- **uninterested-but-interested** — A protected queen in front, friendly pieces in the way behind. The king is boxed in.\
  `v5.1.mate.dovetail-mate.uninterested-but-interested.ordinary.mate.dovetail-mate` • verified • adapter-needed

## mate.epaulette-mate · ordinary · primary

- **enthusiastic** — The queen checks straight in. Look at the king’s own pieces on either side!\
  `v5.1.mate.epaulette-mate.enthusiastic.ordinary.mate.epaulette-mate` • verified • adapter-needed
- **analytical** — Two of the king’s pieces flank it and block the side exits while the queen checks straight in.\
  `v5.1.mate.epaulette-mate.analytical.ordinary.mate.epaulette-mate` • verified • adapter-needed
- **uninterested** — Queen checks. Both sides of the king are blocked.\
  `v5.1.mate.epaulette-mate.uninterested.ordinary.mate.epaulette-mate` • verified • adapter-needed
- **uninterested-but-interested** — The queen comes straight in. The king’s neighbours leave it no room on either side.\
  `v5.1.mate.epaulette-mate.uninterested-but-interested.ordinary.mate.epaulette-mate` • verified • adapter-needed

## mate.greco-mate · ordinary · primary

- **enthusiastic** — The rook checks along the edge. The bishop takes away the diagonal escape!\
  `v5.1.mate.greco-mate.enthusiastic.ordinary.mate.greco-mate` • verified • adapter-needed
- **analytical** — In the corner, the rook’s check and the bishop’s control work together. The king’s own piece blocks the other exit.\
  `v5.1.mate.greco-mate.analytical.ordinary.mate.greco-mate` • verified • adapter-needed
- **uninterested** — Rook checks. Bishop guards the diagonal out.\
  `v5.1.mate.greco-mate.uninterested.ordinary.mate.greco-mate` • verified • adapter-needed
- **uninterested-but-interested** — The bishop covers the diagonal, the rook gives mate and the king’s own piece fills the remaining exit.\
  `v5.1.mate.greco-mate.uninterested-but-interested.ordinary.mate.greco-mate` • verified • adapter-needed

## mate.hook-mate · ordinary · primary

- **enthusiastic** — Follow the chain of support. The pawn guards the knight, and the knight guards the rook giving mate!\
  `v5.1.mate.hook-mate.enthusiastic.ordinary.mate.hook-mate` • verified • adapter-needed
- **analytical** — A pawn protects the knight, which in turn protects the checking rook. One of the checked king’s pawns blocks an escape.\
  `v5.1.mate.hook-mate.analytical.ordinary.mate.hook-mate` • verified • adapter-needed
- **uninterested** — The pawn guards the knight. The knight guards the rook that gives mate.\
  `v5.1.mate.hook-mate.uninterested.ordinary.mate.hook-mate` • verified • adapter-needed
- **uninterested-but-interested** — The rook has a knight behind it and the knight has a pawn behind it. The defending king runs out of room.\
  `v5.1.mate.hook-mate.uninterested-but-interested.ordinary.mate.hook-mate` • verified • adapter-needed

## mate.ladder-mate · ordinary · primary

- **enthusiastic** — One piece gives check along the edge and the other closes the way back in!\
  `v5.1.mate.ladder-mate.enthusiastic.ordinary.mate.ladder-mate` • verified • adapter-needed
- **analytical** — The checking piece controls the edge. Its partner guards the next line toward the centre.\
  `v5.1.mate.ladder-mate.analytical.ordinary.mate.ladder-mate` • verified • adapter-needed
- **uninterested** — One gives check. The other cuts off the next line.\
  `v5.1.mate.ladder-mate.uninterested.ordinary.mate.ladder-mate` • verified • adapter-needed
- **uninterested-but-interested** — The two pieces split the work. One checks, and one shuts the door toward the centre.\
  `v5.1.mate.ladder-mate.uninterested-but-interested.ordinary.mate.ladder-mate` • verified • adapter-needed

## mate.lolli-mate · ordinary · primary

- **enthusiastic** — The advanced pawn backs up the queen, right next to the king!\
  `v5.1.mate.lolli-mate.enthusiastic.ordinary.mate.lolli-mate` • verified • adapter-needed
- **analytical** — The advanced pawn protects the checking queen. The king’s own pieces help close off its exits.\
  `v5.1.mate.lolli-mate.analytical.ordinary.mate.lolli-mate` • verified • adapter-needed
- **uninterested** — Queen gives mate with an advanced pawn guarding it.\
  `v5.1.mate.lolli-mate.uninterested.ordinary.mate.lolli-mate` • verified • adapter-needed
- **uninterested-but-interested** — The queen finishes from up close. The advanced pawn keeps it protected and the king’s own pieces block the gaps.\
  `v5.1.mate.lolli-mate.uninterested-but-interested.ordinary.mate.lolli-mate` • verified • adapter-needed

## mate.morphy-mate · ordinary · primary

- **enthusiastic** — The bishop checks into the corner. The rook cuts off the way out!\
  `v5.1.mate.morphy-mate.enthusiastic.ordinary.mate.morphy-mate` • verified • adapter-needed
- **analytical** — The bishop gives the check and the rook guards an escape. The king’s own piece blocks the other one.\
  `v5.1.mate.morphy-mate.analytical.ordinary.mate.morphy-mate` • verified • adapter-needed
- **uninterested** — Bishop check. The rook covers an exit.\
  `v5.1.mate.morphy-mate.uninterested.ordinary.mate.morphy-mate` • verified • adapter-needed
- **uninterested-but-interested** — The bishop gives mate. Between the rook and the king’s own piece, both other exits are covered.\
  `v5.1.mate.morphy-mate.uninterested-but-interested.ordinary.mate.morphy-mate` • verified • adapter-needed

## mate.pawn-mate · ordinary · primary

- **enthusiastic** — A pawn gives the final checkmate!\
  `v5.1.mate.pawn-mate.enthusiastic.ordinary.mate.pawn-mate` • verified • adapter-needed
- **analytical** — The pawn gives check, and the king has no legal way out.\
  `v5.1.mate.pawn-mate.analytical.ordinary.mate.pawn-mate` • verified • adapter-needed
- **uninterested** — The pawn gives mate.\
  `v5.1.mate.pawn-mate.uninterested.ordinary.mate.pawn-mate` • verified • adapter-needed
- **uninterested-but-interested** — The final check comes from a pawn. The king has nowhere to go.\
  `v5.1.mate.pawn-mate.uninterested-but-interested.ordinary.mate.pawn-mate` • verified • adapter-needed

## mate.queen-bishop-mate · ordinary · primary

- **enthusiastic** — The queen and bishop team up for checkmate!\
  `v5.1.mate.queen-bishop-mate.enthusiastic.ordinary.mate.queen-bishop-mate` • verified • adapter-needed
- **analytical** — The queen delivers mate with help from the bishop.\
  `v5.1.mate.queen-bishop-mate.analytical.ordinary.mate.queen-bishop-mate` • verified • adapter-needed
- **uninterested** — Queen gives mate with bishop support.\
  `v5.1.mate.queen-bishop-mate.uninterested.ordinary.mate.queen-bishop-mate` • verified • adapter-needed
- **uninterested-but-interested** — The queen gives the check. The bishop helps make it the last one.\
  `v5.1.mate.queen-bishop-mate.uninterested-but-interested.ordinary.mate.queen-bishop-mate` • verified • adapter-needed

## mate.queen-knight-mate · ordinary · primary

- **enthusiastic** — The queen gives mate, and the knight plays a part in the finish!\
  `v5.1.mate.queen-knight-mate.enthusiastic.ordinary.mate.queen-knight-mate` • verified • adapter-needed
- **analytical** — The queen gives checkmate with help from the knight.\
  `v5.1.mate.queen-knight-mate.analytical.ordinary.mate.queen-knight-mate` • verified • adapter-needed
- **uninterested** — Queen checks. Knight helps close the cage.\
  `v5.1.mate.queen-knight-mate.uninterested.ordinary.mate.queen-knight-mate` • verified • adapter-needed
- **uninterested-but-interested** — The queen gets the final move. Give the knight some credit for it.\
  `v5.1.mate.queen-knight-mate.uninterested-but-interested.ordinary.mate.queen-knight-mate` • verified • adapter-needed

## mate.smothered-mate · ordinary · primary

- **enthusiastic** — A knight gives mate while the king’s own pieces box it in!\
  `v5.1.mate.smothered-mate.enthusiastic.ordinary.mate.smothered-mate` • verified • adapter-needed
- **analytical** — The knight gives check, and friendly pieces occupy all the king’s exits.\
  `v5.1.mate.smothered-mate.analytical.ordinary.mate.smothered-mate` • verified • adapter-needed
- **uninterested** — Knight mate. The king is boxed in.\
  `v5.1.mate.smothered-mate.uninterested.ordinary.mate.smothered-mate` • verified • adapter-needed
- **uninterested-but-interested** — The king’s own pieces take up every exit. The knight jumps in to finish.\
  `v5.1.mate.smothered-mate.uninterested-but-interested.ordinary.mate.smothered-mate` • verified • adapter-needed

## mate.suffocation-mate · ordinary · primary

- **enthusiastic** — The knight gives check while the bishop closes the exits left open!\
  `v5.1.mate.suffocation-mate.enthusiastic.ordinary.mate.suffocation-mate` • verified • adapter-needed
- **analytical** — The knight gives mate. The bishop covers the open exits and the king’s own pieces block the rest.\
  `v5.1.mate.suffocation-mate.analytical.ordinary.mate.suffocation-mate` • verified • adapter-needed
- **uninterested** — Knight checks. The bishop covers the open exits.\
  `v5.1.mate.suffocation-mate.uninterested.ordinary.mate.suffocation-mate` • verified • adapter-needed
- **uninterested-but-interested** — The knight brings the check. The bishop and the king’s own pieces take care of the exits.\
  `v5.1.mate.suffocation-mate.uninterested-but-interested.ordinary.mate.suffocation-mate` • verified • adapter-needed

## mate.swallows-tail-mate · ordinary · primary

- **enthusiastic** — The queen checks from right beside the king. Both retreats are blocked!\
  `v5.1.mate.swallows-tail-mate.enthusiastic.ordinary.mate.swallows-tail-mate` • verified • adapter-needed
- **analytical** — The protected queen gives check up close. The king’s own pieces block both diagonal retreats.\
  `v5.1.mate.swallows-tail-mate.analytical.ordinary.mate.swallows-tail-mate` • verified • adapter-needed
- **uninterested** — Queen close in. Both retreats blocked by friendly pieces.\
  `v5.1.mate.swallows-tail-mate.uninterested.ordinary.mate.swallows-tail-mate` • verified • adapter-needed
- **uninterested-but-interested** — The queen checks next to the king. Its own pieces have filled the two places it could retreat toward.\
  `v5.1.mate.swallows-tail-mate.uninterested-but-interested.ordinary.mate.swallows-tail-mate` • verified • adapter-needed

## mate.two-bishop-mate · ordinary · primary

- **enthusiastic** — The bishops and their king finish the job together!\
  `v5.1.mate.two-bishop-mate.enthusiastic.ordinary.mate.two-bishop-mate` • verified • adapter-needed
- **analytical** — One bishop checks the king in the corner. The second bishop and its king help cut off the escape.\
  `v5.1.mate.two-bishop-mate.analytical.ordinary.mate.two-bishop-mate` • verified • adapter-needed
- **uninterested** — Two bishops and a king close the cage.\
  `v5.1.mate.two-bishop-mate.uninterested.ordinary.mate.two-bishop-mate` • verified • adapter-needed
- **uninterested-but-interested** — One bishop gives the final check. The other bishop and its king have the exits covered.\
  `v5.1.mate.two-bishop-mate.uninterested-but-interested.ordinary.mate.two-bishop-mate` • verified • adapter-needed

## narrative.advantage · summary · turning-point

- **enthusiastic** — Here’s where the game shifted. {current_event_clause}.\
  `v5.1.narrative.advantage.enthusiastic.summary.narrative.advantage` • engine-supported • adapter-needed
- **analytical** — {current_event_clause}. The analysis shows this as a point where the advantage opened up.\
  `v5.1.narrative.advantage.analytical.summary.narrative.advantage` • engine-supported • adapter-needed
- **uninterested** — The game shifted here. {current_event_clause}.\
  `v5.1.narrative.advantage.uninterested.summary.narrative.advantage` • engine-supported • adapter-needed
- **uninterested-but-interested** — This is where the position tipped in one side’s favour. {current_event_clause}.\
  `v5.1.narrative.advantage.uninterested-but-interested.summary.narrative.advantage` • engine-supported • adapter-needed

## narrative.balanced · summary · character

- **enthusiastic** — Neither side pulled clearly ahead for much of this game. It stayed close!\
  `v5.1.narrative.balanced.enthusiastic.summary.narrative.balanced` • engine-supported • adapter-needed
- **analytical** — The analysis stayed close to equal for much of the game.\
  `v5.1.narrative.balanced.analytical.summary.narrative.balanced` • engine-supported • adapter-needed
- **uninterested** — Mostly level.\
  `v5.1.narrative.balanced.uninterested.summary.narrative.balanced` • engine-supported • adapter-needed
- **uninterested-but-interested** — This stayed close for a long stretch. Neither side got much distance.\
  `v5.1.narrative.balanced.uninterested-but-interested.summary.narrative.balanced` • engine-supported • adapter-needed

## narrative.comeback · summary · character

- **enthusiastic** — That was a turnaround. The eventual winner had been on the back foot earlier!\
  `v5.1.narrative.comeback.enthusiastic.summary.narrative.comeback` • engine-supported • adapter-needed
- **analytical** — The eventual winner recovered from a substantially worse position.\
  `v5.1.narrative.comeback.analytical.summary.narrative.comeback` • engine-supported • adapter-needed
- **uninterested** — Behind earlier, ahead at the finish.\
  `v5.1.narrative.comeback.uninterested.summary.narrative.comeback` • engine-supported • adapter-needed
- **uninterested-but-interested** — The final result hides how much trouble the winner was in earlier.\
  `v5.1.narrative.comeback.uninterested-but-interested.summary.narrative.comeback` • engine-supported • adapter-needed

## narrative.endgame-transition · summary · character

- **enthusiastic** — The board opened up as the pieces came off. We’re in the endgame now.\
  `v5.1.narrative.endgame-transition.enthusiastic.summary.narrative.endgame-transition` • verified • adapter-needed
- **analytical** — After the exchanges there were fewer pieces left, and the game entered the endgame.\
  `v5.1.narrative.endgame-transition.analytical.summary.narrative.endgame-transition` • verified • adapter-needed
- **uninterested** — Fewer pieces left. Endgame.\
  `v5.1.narrative.endgame-transition.uninterested.summary.narrative.endgame-transition` • verified • adapter-needed
- **uninterested-but-interested** — The exchanges cleared much of the board. This is where the endgame begins.\
  `v5.1.narrative.endgame-transition.uninterested-but-interested.summary.narrative.endgame-transition` • verified • adapter-needed

## narrative.equaliser · summary · turning-point

- **enthusiastic** — Back to an even game here! {current_event_clause}.\
  `v5.1.narrative.equaliser.enthusiastic.summary.narrative.equaliser` • engine-supported • adapter-needed
- **analytical** — {current_event_clause}. At this point the analysis puts the players back on even terms.\
  `v5.1.narrative.equaliser.analytical.summary.narrative.equaliser` • engine-supported • adapter-needed
- **uninterested** — Back to even. {current_event_clause}.\
  `v5.1.narrative.equaliser.uninterested.summary.narrative.equaliser` • engine-supported • adapter-needed
- **uninterested-but-interested** — The advantage lasted until this point. {current_event_clause}.\
  `v5.1.narrative.equaliser.uninterested-but-interested.summary.narrative.equaliser` • engine-supported • adapter-needed

## narrative.failed-conversion · summary · character

- **enthusiastic** — There was a clear advantage earlier, and then it slipped away.\
  `v5.1.narrative.failed-conversion.enthusiastic.summary.narrative.failed-conversion` • engine-supported • adapter-needed
- **analytical** — The side that led earlier did not carry that advantage through to a win.\
  `v5.1.narrative.failed-conversion.analytical.summary.narrative.failed-conversion` • engine-supported • adapter-needed
- **uninterested** — The earlier lead slipped away.\
  `v5.1.narrative.failed-conversion.uninterested.summary.narrative.failed-conversion` • engine-supported • adapter-needed
- **uninterested-but-interested** — The lead looked good while it lasted. It never became a win.\
  `v5.1.narrative.failed-conversion.uninterested-but-interested.summary.narrative.failed-conversion` • engine-supported • adapter-needed

## narrative.reversal · summary · turning-point

- **enthusiastic** — That turned the game around. {current_event_clause}.\
  `v5.1.narrative.reversal.enthusiastic.summary.narrative.reversal` • engine-supported • adapter-needed
- **analytical** — {current_event_clause}. The evaluation moved decisively in the other side’s favour here.\
  `v5.1.narrative.reversal.analytical.summary.narrative.reversal` • engine-supported • adapter-needed
- **uninterested** — Lead changed hands. {current_event_clause}.\
  `v5.1.narrative.reversal.uninterested.summary.narrative.reversal` • engine-supported • adapter-needed
- **uninterested-but-interested** — The advantage changed sides here. {current_event_clause}.\
  `v5.1.narrative.reversal.uninterested-but-interested.summary.narrative.reversal` • engine-supported • adapter-needed

## narrative.reversals · summary · character

- **enthusiastic** — The lead changed hands more than once. There were chances on both sides!\
  `v5.1.narrative.reversals.enthusiastic.summary.narrative.reversals` • engine-supported • adapter-needed
- **analytical** — The evaluation gave each side a substantial lead at different points.\
  `v5.1.narrative.reversals.analytical.summary.narrative.reversals` • engine-supported • adapter-needed
- **uninterested** — Several changes of lead.\
  `v5.1.narrative.reversals.uninterested.summary.narrative.reversals` • engine-supported • adapter-needed
- **uninterested-but-interested** — The lead kept changing hands. Picking a winner early would have been premature.\
  `v5.1.narrative.reversals.uninterested-but-interested.summary.narrative.reversals` • engine-supported • adapter-needed

## narrative.short-mate · summary · closing

- **enthusiastic** — A short game, and it ends in checkmate!\
  `v5.1.narrative.short-mate.enthusiastic.summary.narrative.short-mate` • verified • adapter-needed
- **analytical** — The game reached checkmate early.\
  `v5.1.narrative.short-mate.analytical.summary.narrative.short-mate` • verified • adapter-needed
- **uninterested** — Early checkmate.\
  `v5.1.narrative.short-mate.uninterested.summary.narrative.short-mate` • verified • adapter-needed
- **uninterested-but-interested** — That was a short game. It was settled by checkmate.\
  `v5.1.narrative.short-mate.uninterested-but-interested.summary.narrative.short-mate` • verified • adapter-needed

## opening.identified · ordinary · opening

- **enthusiastic** — See what the opening has put in place. {verified_observation_clause}.\
  `v5.1.opening.identified.enthusiastic.ordinary.opening.identified` • verified • adapter-needed
- **analytical** — {verified_observation_clause}. That feature is visible in the opening position.\
  `v5.1.opening.identified.analytical.ordinary.opening.identified` • verified • adapter-needed
- **uninterested** — {verified_observation_clause}.\
  `v5.1.opening.identified.uninterested.ordinary.opening.identified` • verified • adapter-needed
- **uninterested-but-interested** — {verified_observation_clause}. That’s worth noticing as the opening takes shape.\
  `v5.1.opening.identified.uninterested-but-interested.ordinary.opening.identified` • verified • adapter-needed

## opening.variation · ordinary · opening

- **enthusiastic** — Here’s one thing to watch in this opening line. {verified_observation_clause}.\
  `v5.1.opening.variation.enthusiastic.ordinary.opening.variation` • verified • adapter-needed
- **analytical** — {verified_observation_clause}. That’s an observable feature of the current opening position.\
  `v5.1.opening.variation.analytical.ordinary.opening.variation` • verified • adapter-needed
- **uninterested** — In this opening line, {verified_observation_clause}.\
  `v5.1.opening.variation.uninterested.ordinary.opening.variation` • verified • adapter-needed
- **uninterested-but-interested** — {verified_observation_clause}. The board shows what this opening line has left in place.\
  `v5.1.opening.variation.uninterested-but-interested.ordinary.opening.variation` • verified • adapter-needed

## position.central-control · ordinary · primary

- **enthusiastic** — Look what changes in the centre. {verified_observation_clause}.\
  `v5.1.position.central-control.enthusiastic.ordinary.position.central-control` • geometric • adapter-needed
- **analytical** — {verified_observation_clause}. That changes which central moves the other side has to consider.\
  `v5.1.position.central-control.analytical.ordinary.position.central-control` • geometric • adapter-needed
- **uninterested** — {verified_observation_clause}.\
  `v5.1.position.central-control.uninterested.ordinary.position.central-control` • geometric • adapter-needed
- **uninterested-but-interested** — {verified_observation_clause}. The middle of the board is worth a look.\
  `v5.1.position.central-control.uninterested-but-interested.ordinary.position.central-control` • geometric • adapter-needed

## position.development · ordinary · primary

- **enthusiastic** — That pawn move opens a diagonal for the bishop!\
  `v5.1.position.development.enthusiastic.ordinary.comparative-12` • geometric • adapter-needed
- **analytical** — Moving the pawn clears a diagonal that the bishop couldn’t see along before.\
  `v5.1.position.development.analytical.ordinary.comparative-12` • geometric • adapter-needed
- **uninterested** — The bishop has an open diagonal now.\
  `v5.1.position.development.uninterested.ordinary.comparative-12` • geometric • adapter-needed
- **uninterested-but-interested** — The pawn moves out of the way and the bishop gets a new line.\
  `v5.1.position.development.uninterested-but-interested.ordinary.comparative-12` • geometric • adapter-needed

## position.doubled-pawns · ordinary · primary

- **enthusiastic** — Spot the two pawns sharing one file. A pawn beside them could help where they can’t help each other!\
  `v5.1.position.doubled-pawns.enthusiastic.ordinary.position.doubled-pawns` • geometric • adapter-needed
- **analytical** — Two friendly pawns occupy the same file. They cannot guard one another from that alignment.\
  `v5.1.position.doubled-pawns.analytical.ordinary.position.doubled-pawns` • geometric • adapter-needed
- **uninterested** — Two pawns in one file. No direct pawn support between them.\
  `v5.1.position.doubled-pawns.uninterested.ordinary.position.doubled-pawns` • geometric • adapter-needed
- **uninterested-but-interested** — Two pawns, one lane. Direct support has to come from the side.\
  `v5.1.position.doubled-pawns.uninterested-but-interested.ordinary.position.doubled-pawns` • geometric • adapter-needed

## position.doubled-rooks · ordinary · primary

- **enthusiastic** — One rook has brought another along behind it!\
  `v5.1.position.doubled-rooks.enthusiastic.ordinary.position.doubled-rooks` • geometric • adapter-needed
- **analytical** — The rooks are doubled on the same file, with the rear rook supporting the front one.\
  `v5.1.position.doubled-rooks.analytical.ordinary.position.doubled-rooks` • geometric • adapter-needed
- **uninterested** — Rooks doubled. The rear one backs up the front.\
  `v5.1.position.doubled-rooks.uninterested.ordinary.position.doubled-rooks` • geometric • adapter-needed
- **uninterested-but-interested** — The front rook has company on the same file. That’s useful backup.\
  `v5.1.position.doubled-rooks.uninterested-but-interested.ordinary.position.doubled-rooks` • geometric • adapter-needed

## position.hanging-pawns · ordinary · primary

- **enthusiastic** — See how the two pawns stand together, without another pawn beside them to help?\
  `v5.1.position.hanging-pawns.enthusiastic.ordinary.position.hanging-pawns` • geometric • adapter-needed
- **analytical** — These neighbouring pawns have no outside pawn support. Pieces may still defend them.\
  `v5.1.position.hanging-pawns.analytical.ordinary.position.hanging-pawns` • geometric • adapter-needed
- **uninterested** — Two neighbouring pawns. No pawn support from outside the pair.\
  `v5.1.position.hanging-pawns.uninterested.ordinary.position.hanging-pawns` • geometric • adapter-needed
- **uninterested-but-interested** — The two pawns have each other nearby. They can’t call in another pawn from the side.\
  `v5.1.position.hanging-pawns.uninterested-but-interested.ordinary.position.hanging-pawns` • geometric • adapter-needed

## position.isolated-pawn · ordinary · primary

- **enthusiastic** — Notice why {piece_np} needs different support. There’s no friendly pawn on either side that could back it up.\
  `v5.1.position.isolated-pawn.enthusiastic.ordinary.position.isolated-pawn` • geometric • adapter-needed
- **analytical** — {piece_np} is isolated. There are no friendly pawns on the neighbouring files.\
  `v5.1.position.isolated-pawn.analytical.ordinary.position.isolated-pawn` • geometric • adapter-needed
- **uninterested** — {piece_np} has no neighbouring friendly pawns.\
  `v5.1.position.isolated-pawn.uninterested.ordinary.position.isolated-pawn` • geometric • adapter-needed
- **uninterested-but-interested** — {piece_np} will have to look beyond the pawn department for support.\
  `v5.1.position.isolated-pawn.uninterested-but-interested.ordinary.position.isolated-pawn` • geometric • adapter-needed

## position.king-safety · ordinary · primary

- **enthusiastic** — Here’s the change around the king. {verified_observation_clause}.\
  `v5.1.position.king-safety.enthusiastic.ordinary.position.king-safety` • geometric • adapter-needed
- **analytical** — {verified_observation_clause}. That’s the immediate change in king cover.\
  `v5.1.position.king-safety.analytical.ordinary.position.king-safety` • geometric • adapter-needed
- **uninterested** — {verified_observation_clause}.\
  `v5.1.position.king-safety.uninterested.ordinary.position.king-safety` • geometric • adapter-needed
- **uninterested-but-interested** — {verified_observation_clause}. That’s where I’d look around the king.\
  `v5.1.position.king-safety.uninterested-but-interested.ordinary.position.king-safety` • geometric • adapter-needed

## position.open-file · ordinary · primary

- **enthusiastic** — That file has no pawns in it. It’s a route worth checking for the rooks!\
  `v5.1.position.open-file.enthusiastic.ordinary.position.open-file` • geometric • adapter-needed
- **analytical** — Neither side has a pawn on this file. That makes it a potential line for a rook or queen.\
  `v5.1.position.open-file.analytical.ordinary.position.open-file` • geometric • adapter-needed
- **uninterested** — No pawns on that file.\
  `v5.1.position.open-file.uninterested.ordinary.position.open-file` • geometric • adapter-needed
- **uninterested-but-interested** — The pawns have cleared this file. A rook might make something of it.\
  `v5.1.position.open-file.uninterested-but-interested.ordinary.position.open-file` • geometric • adapter-needed

## position.outpost · ordinary · primary

- **enthusiastic** — Good spot for {piece_np}! A friendly pawn supports it and an enemy pawn can’t chase it away.\
  `v5.1.position.outpost.enthusiastic.ordinary.position.outpost` • geometric • adapter-needed
- **analytical** — {piece_np} occupies a pawn-supported outpost. Opposing pieces may still challenge it.\
  `v5.1.position.outpost.analytical.ordinary.position.outpost` • geometric • adapter-needed
- **uninterested** — {piece_np} has pawn support and can’t be chased away by a pawn.\
  `v5.1.position.outpost.uninterested.ordinary.position.outpost` • geometric • adapter-needed
- **uninterested-but-interested** — A useful perch for {piece_np}. A pawn isn’t going to evict it.\
  `v5.1.position.outpost.uninterested-but-interested.ordinary.position.outpost` • geometric • adapter-needed

## position.pawn-chain · ordinary · primary

- **enthusiastic** — See the diagonal? The pawns support one another along it.\
  `v5.1.position.pawn-chain.enthusiastic.ordinary.position.pawn-chain` • geometric • adapter-needed
- **analytical** — The pawns form a chain, with each link guarded by the one directly behind it.\
  `v5.1.position.pawn-chain.analytical.ordinary.position.pawn-chain` • geometric • adapter-needed
- **uninterested** — A pawn chain. Follow the diagonal support.\
  `v5.1.position.pawn-chain.uninterested.ordinary.position.pawn-chain` • geometric • adapter-needed
- **uninterested-but-interested** — These pawns brought backup. You can follow the support down the diagonal.\
  `v5.1.position.pawn-chain.uninterested-but-interested.ordinary.position.pawn-chain` • geometric • adapter-needed

## position.semi-open-file · ordinary · primary

- **enthusiastic** — There’s a file with no friendly pawn in the way. See where the opposing pawn sits!\
  `v5.1.position.semi-open-file.enthusiastic.ordinary.position.semi-open-file` • geometric • adapter-needed
- **analytical** — This file is half-open from the mover’s side. Only opposing pawns occupy it.\
  `v5.1.position.semi-open-file.analytical.ordinary.position.semi-open-file` • geometric • adapter-needed
- **uninterested** — No friendly pawn on that file. There’s an opposing one.\
  `v5.1.position.semi-open-file.uninterested.ordinary.position.semi-open-file` • geometric • adapter-needed
- **uninterested-but-interested** — One side’s pawns are out of the file. The other side’s are still on the guest list.\
  `v5.1.position.semi-open-file.uninterested-but-interested.ordinary.position.semi-open-file` • geometric • adapter-needed

## position.seventh-rank · ordinary · primary

- **enthusiastic** — The rook has reached the next-to-last row from its side. Look for targets along it!\
  `v5.1.position.seventh-rank.enthusiastic.ordinary.position.seventh-rank` • geometric • adapter-needed
- **analytical** — The rook is deep on the opposing side, one row short of the far edge. From there it can work along the row.\
  `v5.1.position.seventh-rank.analytical.ordinary.position.seventh-rank` • geometric • adapter-needed
- **uninterested** — The rook is one row from the far edge.\
  `v5.1.position.seventh-rank.uninterested.ordinary.position.seventh-rank` • geometric • adapter-needed
- **uninterested-but-interested** — The rook has made itself at home near the far edge. Check what it can reach along that row.\
  `v5.1.position.seventh-rank.uninterested-but-interested.ordinary.position.seventh-rank` • geometric • adapter-needed

## promotion.connected-passers · ordinary · primary

- **enthusiastic** — Two passed pawns side by side in neighbouring files. That’s a pair to watch!\
  `v5.1.promotion.connected-passers.enthusiastic.ordinary.promotion.connected-passers` • geometric • adapter-needed
- **analytical** — Both pawns are passed and their files are next to each other. Check whether advancing one lets it support the other.\
  `v5.1.promotion.connected-passers.analytical.ordinary.promotion.connected-passers` • geometric • adapter-needed
- **uninterested** — Two passed pawns. Neighbouring files.\
  `v5.1.promotion.connected-passers.uninterested.ordinary.promotion.connected-passers` • geometric • adapter-needed
- **uninterested-but-interested** — The two passed pawns have ended up as neighbours. Together they give the other side two advances to watch.\
  `v5.1.promotion.connected-passers.uninterested-but-interested.ordinary.promotion.connected-passers` • geometric • adapter-needed

## promotion.en-passant · ordinary · primary

- **enthusiastic** — Spot the unusual capture. The pawn takes the neighbouring pawn as though it had advanced just one square!\
  `v5.1.promotion.en-passant.enthusiastic.ordinary.promotion.en-passant` • legal • adapter-needed
- **analytical** — The pawn captures an adjacent pawn that has just advanced two squares. It lands on the square the other pawn passed over.\
  `v5.1.promotion.en-passant.analytical.ordinary.promotion.en-passant` • legal • adapter-needed
- **uninterested** — The pawn takes the one that just passed it.\
  `v5.1.promotion.en-passant.uninterested.ordinary.promotion.en-passant` • legal • adapter-needed
- **uninterested-but-interested** — That advance of two squares came with a catch. The neighbouring pawn could take it as though it had moved one.\
  `v5.1.promotion.en-passant.uninterested-but-interested.ordinary.promotion.en-passant` • legal • adapter-needed

## promotion.passed-pawn · ordinary · primary

- **enthusiastic** — Look at the route ahead. {verified_observation_clause}.\
  `v5.1.promotion.passed-pawn.enthusiastic.ordinary.promotion.passed-pawn` • geometric • adapter-needed
- **analytical** — {verified_observation_clause}. Other pieces can still block its advance.\
  `v5.1.promotion.passed-pawn.analytical.ordinary.promotion.passed-pawn` • geometric • adapter-needed
- **uninterested** — {verified_observation_clause}. Passed pawn.\
  `v5.1.promotion.passed-pawn.uninterested.ordinary.promotion.passed-pawn` • geometric • adapter-needed
- **uninterested-but-interested** — {verified_observation_clause}. The other pieces still get a say.\
  `v5.1.promotion.passed-pawn.uninterested-but-interested.ordinary.promotion.passed-pawn` • geometric • adapter-needed

## promotion.promotion · ordinary · primary

- **enthusiastic** — The pawn made it all the way and promoted!\
  `v5.1.promotion.promotion.enthusiastic.ordinary.promotion.promotion` • legal • adapter-needed
- **analytical** — The pawn reached the far side of the board, where it could change into another piece.\
  `v5.1.promotion.promotion.analytical.ordinary.promotion.promotion` • legal • adapter-needed
- **uninterested** — Pawn through. Promotion.\
  `v5.1.promotion.promotion.uninterested.ordinary.promotion.promotion` • legal • adapter-needed
- **uninterested-but-interested** — The pawn reached the far side and got a new job.\
  `v5.1.promotion.promotion.uninterested-but-interested.ordinary.promotion.promotion` • legal • adapter-needed

## promotion.protected-passer · ordinary · primary

- **enthusiastic** — {piece_np} is passed and has a friendly pawn backing it up!\
  `v5.1.promotion.protected-passer.enthusiastic.ordinary.promotion.protected-passer` • geometric • adapter-needed
- **analytical** — A friendly pawn guards {piece_np}, which has no opposing pawn ahead on its file or neighbouring files.\
  `v5.1.promotion.protected-passer.analytical.ordinary.promotion.protected-passer` • geometric • adapter-needed
- **uninterested** — {piece_np} is passed, with pawn support.\
  `v5.1.promotion.protected-passer.uninterested.ordinary.promotion.protected-passer` • geometric • adapter-needed
- **uninterested-but-interested** — {piece_np} has a clear run past the opposing pawns and a teammate guarding it.\
  `v5.1.promotion.protected-passer.uninterested-but-interested.ordinary.promotion.protected-passer` • geometric • adapter-needed

## promotion.underpromotion · ordinary · primary

- **enthusiastic** — Something different here! The pawn promoted to a piece other than a queen.\
  `v5.1.promotion.underpromotion.enthusiastic.ordinary.promotion.underpromotion` • legal • adapter-needed
- **analytical** — The pawn promoted to {piece_np}. A queen was also an available promotion choice.\
  `v5.1.promotion.underpromotion.analytical.ordinary.promotion.underpromotion` • legal • adapter-needed
- **uninterested** — The pawn became {piece_np}.\
  `v5.1.promotion.underpromotion.uninterested.ordinary.promotion.underpromotion` • legal • adapter-needed
- **uninterested-but-interested** — {piece_np} comes into play. The queen option was left on the shelf.\
  `v5.1.promotion.underpromotion.uninterested-but-interested.ordinary.promotion.underpromotion` • legal • adapter-needed

## tactical.absolute-pin · ordinary · primary

- **enthusiastic** — See what’s holding {piece_np} in place? Moving off that line would expose its king to check.\
  `v5.1.tactical.absolute-pin.enthusiastic.ordinary.tactical.absolute-pin` • legal • adapter-needed
- **analytical** — {piece_np} is pinned to its king. Any move off the line would expose a check.\
  `v5.1.tactical.absolute-pin.analytical.ordinary.tactical.absolute-pin` • legal • adapter-needed
- **uninterested** — {piece_np} is pinned. It has to stay on that line.\
  `v5.1.tactical.absolute-pin.uninterested.ordinary.tactical.absolute-pin` • legal • adapter-needed
- **uninterested-but-interested** — {piece_np} has one strict instruction from its king. Stay on the line.\
  `v5.1.tactical.absolute-pin.uninterested-but-interested.ordinary.tactical.absolute-pin` • legal • adapter-needed

## tactical.battery · ordinary · primary

- **enthusiastic** — Those two pieces are lined up to work down the same line!\
  `v5.1.tactical.battery.enthusiastic.ordinary.tactical.battery` • geometric • adapter-needed
- **analytical** — Two long-range pieces are aligned, so clearing the front of the line can bring the rear piece into play.\
  `v5.1.tactical.battery.analytical.ordinary.tactical.battery` • geometric • adapter-needed
- **uninterested** — Two pieces lined up. Watch the piece behind.\
  `v5.1.tactical.battery.uninterested.ordinary.tactical.battery` • geometric • adapter-needed
- **uninterested-but-interested** — The front piece has company behind it. Keep an eye on their shared line.\
  `v5.1.tactical.battery.uninterested-but-interested.ordinary.tactical.battery` • geometric • adapter-needed

## tactical.break-pin · ordinary · primary

- **enthusiastic** — That releases {piece_np} from the pin!\
  `v5.1.tactical.break-pin.enthusiastic.ordinary.tactical.break-pin` • legal • adapter-needed
- **analytical** — {piece_np} can move off the old line now without exposing its king to check.\
  `v5.1.tactical.break-pin.analytical.ordinary.tactical.break-pin` • legal • adapter-needed
- **uninterested** — The pin on {piece_np} is gone.\
  `v5.1.tactical.break-pin.uninterested.ordinary.tactical.break-pin` • legal • adapter-needed
- **uninterested-but-interested** — {piece_np} can leave the line. Its king no longer needs it there.\
  `v5.1.tactical.break-pin.uninterested-but-interested.ordinary.tactical.break-pin` • legal • adapter-needed

## tactical.countercheck · ordinary · primary

- **enthusiastic** — Nice countercheck! One move answers the check and gives one back.\
  `v5.1.tactical.countercheck.enthusiastic.ordinary.tactical.countercheck` • legal • adapter-needed
- **analytical** — The move gets the king out of check while checking the opposing king.\
  `v5.1.tactical.countercheck.analytical.ordinary.tactical.countercheck` • legal • adapter-needed
- **uninterested** — Check answered with check.\
  `v5.1.tactical.countercheck.uninterested.ordinary.tactical.countercheck` • legal • adapter-needed
- **uninterested-but-interested** — The reply sends the check back the other way.\
  `v5.1.tactical.countercheck.uninterested-but-interested.ordinary.tactical.countercheck` • legal • adapter-needed

## tactical.decoy · explain-prose · primary

- **enthusiastic** — Look what opens up if the defending piece takes! {conditional_payoff_clause}.\
  `v5.1.tactical.decoy.enthusiastic.explain-prose.review-decoy` • conditional • adapter-needed
- **analytical** — In this line, accepting the offer pulls the defending piece away. {conditional_payoff_clause}.\
  `v5.1.tactical.decoy.analytical.explain-prose.review-decoy` • conditional • adapter-needed
- **uninterested** — If the piece takes, it leaves its post. {conditional_payoff_clause}.\
  `v5.1.tactical.decoy.uninterested.explain-prose.review-decoy` • conditional • adapter-needed
- **uninterested-but-interested** — The offer comes with a catch for the defender. {conditional_payoff_clause}.\
  `v5.1.tactical.decoy.uninterested-but-interested.explain-prose.review-decoy` • conditional • adapter-needed

## tactical.deflection · explain-prose · primary

- **enthusiastic** — See what the defender leaves behind if it moves! {conditional_payoff_clause}.\
  `v5.1.tactical.deflection.enthusiastic.explain-prose.deflection` • conditional • adapter-needed
- **analytical** — If the defender leaves its post in this line, {conditional_payoff_clause}.\
  `v5.1.tactical.deflection.analytical.explain-prose.deflection` • conditional • adapter-needed
- **uninterested** — Move the defender and the situation changes. {conditional_payoff_clause}.\
  `v5.1.tactical.deflection.uninterested.explain-prose.deflection` • conditional • adapter-needed
- **uninterested-but-interested** — The defender can go elsewhere. {conditional_payoff_clause}.\
  `v5.1.tactical.deflection.uninterested-but-interested.explain-prose.deflection` • conditional • adapter-needed

## tactical.discovered-attack · ordinary · primary

- **enthusiastic** — Moving that piece uncovered an attack on {target_np}!\
  `v5.1.tactical.discovered-attack.enthusiastic.ordinary.recorded` • geometric • adapter-needed
- **analytical** — {attacker_np} now attacks {target_np} through the line the last move cleared.\
  `v5.1.tactical.discovered-attack.analytical.ordinary.recorded` • geometric • adapter-needed
- **uninterested** — Line opened. {target_np} is under attack.\
  `v5.1.tactical.discovered-attack.uninterested.ordinary.recorded` • geometric • adapter-needed
- **uninterested-but-interested** — The piece that moved made room for {attacker_np} to attack {target_np}.\
  `v5.1.tactical.discovered-attack.uninterested-but-interested.ordinary.recorded` • geometric • adapter-needed

## tactical.discovered-check · ordinary · primary

- **enthusiastic** — Look behind the piece that moved. {attacker_np} gives the check!\
  `v5.1.tactical.discovered-check.enthusiastic.ordinary.tactical.discovered-check` • legal • adapter-needed
- **analytical** — Moving the blocker out of the way lets {attacker_np} give check down the open line.\
  `v5.1.tactical.discovered-check.analytical.ordinary.tactical.discovered-check` • legal • adapter-needed
- **uninterested** — {attacker_np} gives check through the gap.\
  `v5.1.tactical.discovered-check.uninterested.ordinary.tactical.discovered-check` • legal • adapter-needed
- **uninterested-but-interested** — The piece that moved cleared the way. {attacker_np} supplies the check.\
  `v5.1.tactical.discovered-check.uninterested-but-interested.ordinary.tactical.discovered-check` • legal • adapter-needed

## tactical.double-check · ordinary · primary

- **enthusiastic** — Double check! Only a king move can answer both checks.\
  `v5.1.tactical.double-check.enthusiastic.ordinary.tactical.double-check` • legal • adapter-needed
- **analytical** — Two pieces are checking the king at once. Any legal reply has to move the king.\
  `v5.1.tactical.double-check.analytical.ordinary.tactical.double-check` • legal • adapter-needed
- **uninterested** — Double check. The king has to move if there’s a reply.\
  `v5.1.tactical.double-check.uninterested.ordinary.tactical.double-check` • legal • adapter-needed
- **uninterested-but-interested** — Two checks, one piece that can answer them. It’s the king’s turn to move.\
  `v5.1.tactical.double-check.uninterested-but-interested.ordinary.tactical.double-check` • legal • adapter-needed

## tactical.fork · experimental · primary

- **enthusiastic** — There’s a fork in this line! {attacker_np} attacks {targets_np}.\
  `v5.1.tactical.fork.enthusiastic.experimental.fork-experimental` • geometric • compatible
- **analytical** — In this line, {attacker_np} attacks {targets_np} simultaneously.\
  `v5.1.tactical.fork.analytical.experimental.fork-experimental` • geometric • compatible
- **uninterested** — Here, {attacker_np} attacks {targets_np}.\
  `v5.1.tactical.fork.uninterested.experimental.fork-experimental` • geometric • compatible
- **uninterested-but-interested** — In this line, {attacker_np} gives {targets_np} a shared problem.\
  `v5.1.tactical.fork.uninterested-but-interested.experimental.fork-experimental` • geometric • compatible

## tactical.fork · ordinary · primary

- **enthusiastic** — Nice fork! {attacker_np} attacks {targets_np} at the same time.\
  `v5.1.tactical.fork.enthusiastic.ordinary.fork-ordinary` • geometric • compatible
- **analytical** — {attacker_np} attacks {targets_np} in one move. Check how the other side can answer all those threats.\
  `v5.1.tactical.fork.analytical.ordinary.fork-ordinary` • geometric • compatible
- **uninterested** — {attacker_np} attacks {targets_np}. Same piece.\
  `v5.1.tactical.fork.uninterested.ordinary.fork-ordinary` • geometric • compatible
- **uninterested-but-interested** — One piece does plenty here. {attacker_np} attacks {targets_np}.\
  `v5.1.tactical.fork.uninterested-but-interested.ordinary.fork-ordinary` • geometric • compatible

## tactical.interference · explain-prose · primary

- **enthusiastic** — That piece gets right between the defender and what it was guarding!\
  `v5.1.tactical.interference.enthusiastic.explain-prose.interference` • conditional • adapter-needed
- **analytical** — This line cuts a piece off from its defender by putting another piece between them.\
  `v5.1.tactical.interference.analytical.explain-prose.interference` • conditional • adapter-needed
- **uninterested** — A piece gets in the way. The defence along that line stops.\
  `v5.1.tactical.interference.uninterested.explain-prose.interference` • conditional • adapter-needed
- **uninterested-but-interested** — The defender still has the job. In this line, it loses the route.\
  `v5.1.tactical.interference.uninterested-but-interested.explain-prose.interference` • conditional • adapter-needed

## tactical.interposition · ordinary · primary

- **enthusiastic** — That block gets the king out of check!\
  `v5.1.tactical.interposition.enthusiastic.ordinary.tactical.interposition` • legal • adapter-needed
- **analytical** — {piece_np} steps into the line between the checking piece and the king.\
  `v5.1.tactical.interposition.analytical.ordinary.tactical.interposition` • legal • adapter-needed
- **uninterested** — {piece_np} blocks the check.\
  `v5.1.tactical.interposition.uninterested.ordinary.tactical.interposition` • legal • adapter-needed
- **uninterested-but-interested** — The check had a clear path. {piece_np} is in it now.\
  `v5.1.tactical.interposition.uninterested-but-interested.ordinary.tactical.interposition` • legal • adapter-needed

## tactical.overloading · explain-prose · primary

- **enthusiastic** — Watch the defender’s two jobs. Covering one here can leave the other exposed!\
  `v5.1.tactical.overloading.enthusiastic.explain-prose.tactical.overloading` • conditional • adapter-needed
- **analytical** — The same piece is defending two things. In this line it can cover one only by giving up the other.\
  `v5.1.tactical.overloading.analytical.explain-prose.tactical.overloading` • conditional • adapter-needed
- **uninterested** — One defender, two jobs. This reply leaves one undone.\
  `v5.1.tactical.overloading.uninterested.explain-prose.tactical.overloading` • conditional • adapter-needed
- **uninterested-but-interested** — The defender has two jobs here. This reply handles just one.\
  `v5.1.tactical.overloading.uninterested-but-interested.explain-prose.tactical.overloading` • conditional • adapter-needed

## tactical.relative-pin · ordinary · primary

- **enthusiastic** — {piece_np} can move, but getting out of the way would expose {target_np}!\
  `v5.1.tactical.relative-pin.enthusiastic.ordinary.tactical.relative-pin` • geometric • adapter-needed
- **analytical** — {piece_np} screens {target_np} from an attack along the same line.\
  `v5.1.tactical.relative-pin.analytical.ordinary.tactical.relative-pin` • geometric • adapter-needed
- **uninterested** — Move {piece_np} and {target_np} may come under attack.\
  `v5.1.tactical.relative-pin.uninterested.ordinary.tactical.relative-pin` • geometric • adapter-needed
- **uninterested-but-interested** — {piece_np} can leave. {target_np} might object.\
  `v5.1.tactical.relative-pin.uninterested-but-interested.ordinary.tactical.relative-pin` • geometric • adapter-needed

## tactical.remove-defender · explain-prose · primary

- **enthusiastic** — See what the capture changes? {conditional_reply_clause}.\
  `v5.1.tactical.remove-defender.enthusiastic.explain-prose.remove-defender` • conditional • adapter-needed
- **analytical** — Removing {defender_np} changes how the target can be defended. {conditional_reply_clause}.\
  `v5.1.tactical.remove-defender.analytical.explain-prose.remove-defender` • conditional • adapter-needed
- **uninterested** — Defender taken. {conditional_reply_clause}.\
  `v5.1.tactical.remove-defender.uninterested.explain-prose.remove-defender` • conditional • adapter-needed
- **uninterested-but-interested** — One defender is off the board. {conditional_reply_clause}.\
  `v5.1.tactical.remove-defender.uninterested-but-interested.explain-prose.remove-defender` • conditional • adapter-needed

## tactical.skewer · ordinary · primary

- **enthusiastic** — See the second target? {target_np} is right behind the piece under attack.\
  `v5.1.tactical.skewer.enthusiastic.ordinary.tactical.skewer` • geometric • adapter-needed
- **analytical** — {attacker_np} attacks the more valuable piece first, with {target_np} behind it on the same line.\
  `v5.1.tactical.skewer.analytical.ordinary.tactical.skewer` • geometric • adapter-needed
- **uninterested** — {target_np} is behind the first target.\
  `v5.1.tactical.skewer.uninterested.ordinary.tactical.skewer` • geometric • adapter-needed
- **uninterested-but-interested** — The first piece gets the attention. {target_np} is next in line.\
  `v5.1.tactical.skewer.uninterested-but-interested.ordinary.tactical.skewer` • geometric • adapter-needed

## tactical.square-clearance · explain-prose · primary

- **enthusiastic** — Watch the space the first piece leaves. Another piece uses it later in this line!\
  `v5.1.tactical.square-clearance.enthusiastic.explain-prose.square-clearance` • conditional • adapter-needed
- **analytical** — The first move makes room for a friendly piece to use the same spot in this variation.\
  `v5.1.tactical.square-clearance.analytical.explain-prose.square-clearance` • conditional • adapter-needed
- **uninterested** — One piece leaves. Another uses that space in this line.\
  `v5.1.tactical.square-clearance.uninterested.explain-prose.square-clearance` • conditional • adapter-needed
- **uninterested-but-interested** — The first piece moves out. In this line, its teammate moves in.\
  `v5.1.tactical.square-clearance.uninterested-but-interested.explain-prose.square-clearance` • conditional • adapter-needed

## tactical.temporary-sacrifice · ordinary · continuation

- **enthusiastic** — There’s the recovery! {actual_payoff_clause}.\
  `v5.1.tactical.temporary-sacrifice.enthusiastic.ordinary.recorded` • verified • evidence-needed
- **analytical** — The earlier material offer was accepted and the recorded sequence now shows the recovery. {actual_payoff_clause}.\
  `v5.1.tactical.temporary-sacrifice.analytical.ordinary.recorded` • verified • evidence-needed
- **uninterested** — Material was given up and taken back. {actual_payoff_clause}.\
  `v5.1.tactical.temporary-sacrifice.uninterested.ordinary.recorded` • verified • evidence-needed
- **uninterested-but-interested** — The material account closes here. {actual_payoff_clause}.\
  `v5.1.tactical.temporary-sacrifice.uninterested-but-interested.ordinary.recorded` • verified • evidence-needed

## tactical.x-ray · explain-prose · primary

- **enthusiastic** — Look behind the first piece. This line shows how the attack can reach farther!\
  `v5.1.tactical.x-ray.enthusiastic.explain-prose.x-ray` • conditional • adapter-needed
- **analytical** — The front piece blocks the ray for now. In this line it moves away and exposes the piece behind it.\
  `v5.1.tactical.x-ray.analytical.explain-prose.x-ray` • conditional • adapter-needed
- **uninterested** — This line removes the blocker. The piece behind it comes under attack.\
  `v5.1.tactical.x-ray.uninterested.explain-prose.x-ray` • conditional • adapter-needed
- **uninterested-but-interested** — The front piece was doing two jobs. Moving it in this line reveals another target.\
  `v5.1.tactical.x-ray.uninterested-but-interested.explain-prose.x-ray` • conditional • adapter-needed

## tactical.zwischencheck · explain-prose · primary

- **enthusiastic** — There’s time to give check first and take back afterward in this line!\
  `v5.1.tactical.zwischencheck.enthusiastic.explain-prose.zwischencheck` • conditional • adapter-needed
- **analytical** — This line inserts a check before the recapture, so the opponent has to answer the check first.\
  `v5.1.tactical.zwischencheck.analytical.explain-prose.zwischencheck` • conditional • adapter-needed
- **uninterested** — Check first, recapture later in this line.\
  `v5.1.tactical.zwischencheck.uninterested.explain-prose.zwischencheck` • conditional • adapter-needed
- **uninterested-but-interested** — The recapture can wait in this line. The check gets answered first.\
  `v5.1.tactical.zwischencheck.uninterested-but-interested.explain-prose.zwischencheck` • conditional • adapter-needed

## tactical.zwischenzug · explain-prose · primary

- **enthusiastic** — The exchange can wait in this line. Watch what happens first!\
  `v5.1.tactical.zwischenzug.enthusiastic.explain-prose.zwischenzug` • conditional • adapter-needed
- **analytical** — The first move makes an intermediate play before returning to the exchange in this variation.\
  `v5.1.tactical.zwischenzug.analytical.explain-prose.zwischenzug` • conditional • adapter-needed
- **uninterested** — In this line, the exchange pauses for another move.\
  `v5.1.tactical.zwischenzug.uninterested.explain-prose.zwischenzug` • conditional • adapter-needed
- **uninterested-but-interested** — A brief detour in this line, then back to the exchange.\
  `v5.1.tactical.zwischenzug.uninterested-but-interested.explain-prose.zwischenzug` • conditional • adapter-needed

## variation.find-preferred · experimental · comparison

- **enthusiastic** — You found the move the engine prefers here!\
  `v5.1.variation.find-preferred.enthusiastic.experimental.variation.find-preferred` • engine-supported • adapter-needed
- **analytical** — This matches the engine’s preferred move from the original position.\
  `v5.1.variation.find-preferred.analytical.experimental.variation.find-preferred` • engine-supported • adapter-needed
- **uninterested** — Engine’s top choice.\
  `v5.1.variation.find-preferred.uninterested.experimental.variation.find-preferred` • engine-supported • adapter-needed
- **uninterested-but-interested** — The engine would make the same choice here.\
  `v5.1.variation.find-preferred.uninterested-but-interested.experimental.variation.find-preferred` • engine-supported • adapter-needed

## variation.improve-on-blunder · experimental · comparison

- **enthusiastic** — That’s an improvement on the move from the game. See how the position plays out from here!\
  `v5.1.variation.improve-on-blunder.enthusiastic.experimental.variation.improve-on-blunder` • engine-supported • adapter-needed
- **analytical** — The analysis rates this higher than the recorded blunder. The position still has to be played.\
  `v5.1.variation.improve-on-blunder.analytical.experimental.variation.improve-on-blunder` • engine-supported • adapter-needed
- **uninterested** — Better than the blunder.\
  `v5.1.variation.improve-on-blunder.uninterested.experimental.variation.improve-on-blunder` • engine-supported • adapter-needed
- **uninterested-but-interested** — Better than the original. Keep playing before celebrating.\
  `v5.1.variation.improve-on-blunder.uninterested-but-interested.experimental.variation.improve-on-blunder` • engine-supported • adapter-needed

## variation.insufficient-evidence · experimental · comparison

- **enthusiastic** — There’s more to check before I can compare these moves.\
  `v5.1.variation.insufficient-evidence.enthusiastic.experimental.variation-unknown` • unresolved • adapter-needed
- **analytical** — I don’t have comparable analysis for the two moves yet.\
  `v5.1.variation.insufficient-evidence.analytical.experimental.variation-unknown` • unresolved • adapter-needed
- **uninterested** — No comparison yet.\
  `v5.1.variation.insufficient-evidence.uninterested.experimental.variation-unknown` • unresolved • adapter-needed
- **uninterested-but-interested** — I’ll hold the verdict until there’s a fair comparison.\
  `v5.1.variation.insufficient-evidence.uninterested-but-interested.experimental.variation-unknown` • unresolved • adapter-needed

## variation.near-equivalent · experimental · comparison

- **enthusiastic** — This is another reasonable option. The engine rates the two moves about the same.\
  `v5.1.variation.near-equivalent.enthusiastic.experimental.variation.near-equivalent` • engine-supported • adapter-needed
- **analytical** — The current analysis finds little difference between this move and the recorded choice.\
  `v5.1.variation.near-equivalent.analytical.experimental.variation.near-equivalent` • engine-supported • adapter-needed
- **uninterested** — About the same evaluation.\
  `v5.1.variation.near-equivalent.uninterested.experimental.variation.near-equivalent` • engine-supported • adapter-needed
- **uninterested-but-interested** — The engine has little to choose between these two. The boards can still turn out quite differently.\
  `v5.1.variation.near-equivalent.uninterested-but-interested.experimental.variation.near-equivalent` • engine-supported • adapter-needed

## variation.repeat-original-error · experimental · comparison

- **enthusiastic** — This try still runs into the same problem as the game. Look at how the opponent can answer.\
  `v5.1.variation.repeat-original-error.enthusiastic.experimental.variation.repeat-original-error` • engine-supported • adapter-needed
- **analytical** — The response that caused trouble in the game still works in this line.\
  `v5.1.variation.repeat-original-error.analytical.experimental.variation.repeat-original-error` • engine-supported • adapter-needed
- **uninterested** — Same problem here.\
  `v5.1.variation.repeat-original-error.uninterested.experimental.variation.repeat-original-error` • engine-supported • adapter-needed
- **uninterested-but-interested** — The same problem survives this try. Check the opponent’s reply.\
  `v5.1.variation.repeat-original-error.uninterested-but-interested.experimental.variation.repeat-original-error` • engine-supported • adapter-needed

## variation.stronger · experimental · comparison

- **enthusiastic** — Nice find! The analysis prefers this line to the move from the game.\
  `v5.1.variation.stronger.enthusiastic.experimental.variation.stronger` • engine-supported • adapter-needed
- **analytical** — The current analysis favours this move over the recorded one from the same position.\
  `v5.1.variation.stronger.analytical.experimental.variation.stronger` • engine-supported • adapter-needed
- **uninterested** — This move rates higher than the recorded one.\
  `v5.1.variation.stronger.uninterested.experimental.variation.stronger` • engine-supported • adapter-needed
- **uninterested-but-interested** — This try gets the engine’s vote over the move from the game.\
  `v5.1.variation.stronger.uninterested-but-interested.experimental.variation.stronger` • engine-supported • adapter-needed
