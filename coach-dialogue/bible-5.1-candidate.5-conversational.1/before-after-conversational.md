# Conversational revision: before and after

Braces denote unchanged semantic arguments. Technical terms that carry meaning remain.

## position.isolated-pawn / analytical / ordinary
ID: `v5.1.position.isolated-pawn.analytical.ordinary.position.isolated-pawn`
- Before: {piece_np} is isolated. No friendly pawns occupy either neighbouring file.
- After: {piece_np} is isolated. There are no friendly pawns on either side of its file.

## tactical.fork / analytical / explain-prose
ID: `v5.1.tactical.fork.analytical.explain-prose.c4-pair-000`
- Before: {attacker_np} attacks {targets_np} at the same time. A fork puts several targets under pressure with one piece, but whether it wins material depends on the reply.
- After: {attacker_np} attacks {targets_np} at the same time. That's a fork. Whether it wins material depends on the reply.

## position.open-file / analytical / explain-prose
ID: `v5.1.position.open-file.analytical.explain-prose.c4-pair-042`
- Before: An open file contains no pawns of either colour. Long-range pieces can use it for activity, but other pieces may still obstruct their path.
- After: An open file has no pawns on it. Rooks and queens may find it useful, though other pieces can still get in the way.

## delivery.first-move-purpose / analytical / explain-prose
ID: `v5.1.delivery.first-move-purpose.analytical.explain-prose.c4-pair-110`
- Before: The bishop captures the knight that made the preceding capture, on the same square. That is an immediate recapture; it does not by itself establish a net material gain.
- After: The bishop takes the knight that just captured, on the same square. That's a recapture, but it doesn't tell us on its own who gained material.

## delivery.quiet-evidence / analytical / explain-prose
ID: `v5.1.delivery.quiet-evidence.analytical.explain-prose.c4-pair-112`
- Before: The knight's bishop capture creates a direct attack on the opposing queen. Vacating the knight's old square also uncovers a second attack by its own queen. Neither attack alone proves a material win.
- After: The knight takes the bishop and attacks the queen. Moving off its old square also opens an attack from its own queen. Look at the replies before counting any material gain.

## position.open-file / analytical / explain-prose
ID: `v5.1.position.open-file.analytical.explain-prose.c4-pair-130`
- Before: {piece_np} changes files and reaches at least one new empty square along the open file. Open means pawn-free, not necessarily unobstructed or safe to enter farther.
- After: {piece_np} changes files and can reach at least one new empty square along the open file. Open means no pawns, not that the whole file is clear or safe.

## tactical.discovered-attack / analytical / explain-prose
ID: `v5.1.tactical.discovered-attack.analytical.explain-prose.c4-pair-009-02`
- Before: The newly opened ray connects {attacker_np} to {target_np}. The move removed the intervening blocker rather than moving the attacker itself.
- After: Moving the piece out of the way opens the line from {attacker_np} to {target_np}. The attacker itself didn't move.

## position.development / analytical / explain-prose
ID: `v5.1.position.development.analytical.explain-prose.c4-pair-125-02`
- Before: The pawn was blocking the diagonal of {piece_np}. After it moves, the bishop's ray reaches a new empty square; actual legal mobility is a separate check.
- After: The pawn was blocking the diagonal of {piece_np}. Now the bishop can reach a new empty square. Check which moves are actually legal from there.

## position.isolated-pawn / analytical / ordinary
ID: `v5.1.position.isolated-pawn.analytical.ordinary.c4-variant-041-01`
- Before: {piece_np} lacks friendly pawns on the neighbouring files.
- After: {piece_np} has no friendly pawns on either neighbouring file.

## delivery.first-move-purpose / analytical / explain-prose
ID: `v5.1.delivery.first-move-purpose.analytical.explain-prose.c4-recapture`
- Before: The current capture removes the piece that made the preceding capture. This is a recapture, not proof that the exchange was even.
- After: The piece that made the previous capture is taken straight back. That doesn't necessarily make the exchange even.

## lifecycle.missed / analytical / explain-prose
ID: `v5.1.lifecycle.missed.analytical.explain-prose.c4-mate-lost`
- Before: {alternative_action_clause}. The actual move changes the position: {verified_observation_clause}. The earlier mating sequence no longer works against every reply.
- After: {alternative_action_clause}. Instead, {verified_observation_clause}. The earlier mating sequence no longer works against every reply.

## grade.mistake / analytical / explain-prose
ID: `v5.1.grade.mistake.analytical.explain-prose.c4-mistake-defence`
- Before: {defender_np} abandons its last defensive relationship to {target_np}. The resulting board allows {attacker_np} to capture that target legally. That is the concrete mistake.
- After: {defender_np} was the only piece protecting {target_np}. Moving it away lets {attacker_np} take that undefended piece. That's the mistake.

## mate.mate-allowed / analytical / explain-prose
ID: `v5.1.mate.mate-allowed.analytical.explain-prose.c5-mate-in-one-allowed`
- Before: The resulting position contains a legal mating reply. The king would be in check with no legal way to remove it.
- After: The opponent now has a legal move that gives checkmate. The king would be in check with no legal way out.

## tactical.pinned-defender / analytical / explain-prose
ID: `v5.1.tactical.pinned-defender.analytical.explain-prose.c5-pinned-defender`
- Before: The defender's apparent protection is limited by an absolute pin. The specific recapture would expose its king and therefore is not a legal reply.
- After: The defender looks as though it can take back, but it's pinned to its king. That recapture would put its king in check, so it's illegal.

## endgame.opposite-bishops / analytical / explain-prose
ID: `v5.1.endgame.opposite-bishops.analytical.explain-prose.c5-opposite-bishops`
- Before: The remaining bishops control different colour complexes. They cannot directly capture each other, but kings and pawns can still create winning chances.
- After: The two bishops stay on opposite colours. They can't take each other directly, though kings and pawns can still create winning chances.

## defence.defensive-prevention / analytical / explain-prose
ID: `v5.1.defence.defensive-prevention.analytical.explain-prose.c5-legal-check-block`
- Before: The move interposes on the checking ray. Sliding pieces cannot attack through an occupied square, which is why this reply is legal.
- After: A piece gets in the way of the check. Bishops, rooks and queens can't attack through another piece, which is how the move gets the king out of check.

## grade.forced / analytical / explain-prose
ID: `v5.1.grade.forced.analytical.explain-prose.c5-forced-single-reply`
- Before: Complete legal move enumeration leaves just this move. The classification reflects necessity under the rules, rather than a choice between several playable moves.
- After: This is the only legal move. It's forced by the rules rather than being the best choice out of several playable moves.

## variation.stronger / analytical / explain-prose
ID: `v5.1.variation.stronger.analytical.explain-prose.c5-stronger-mechanism`
- Before: The stronger assessment is supported by a concrete difference: {verified_observation_clause}. {alternative_action_clause}. Both moves are compared from the same root.
- After: Here's why the engine prefers this move: {verified_observation_clause}. Compare it with the other option: {alternative_action_clause}. Both are being compared from the same position.

## delivery.first-move-purpose / analytical / explain-prose
ID: `v5.1.delivery.first-move-purpose.analytical.explain-prose.c5-pair-294`
- Before: The experimental reply removes the same piece that made the preceding capture. That links the two moves as a recapture in this branch.
- After: The reply in this line takes the same piece that made the previous capture. That's why it's a recapture in this variation.

## delivery.quiet-evidence / analytical / explain-prose
ID: `v5.1.delivery.quiet-evidence.analytical.explain-prose.c5-variant-192-01`
- Before: The move establishes the first friendly attack on the square of {target_np}, from {attacker_np}. That gives the target a potential recapturer.
- After: {target_np} had no defender before. Now {attacker_np} covers its square and may be able to take back if it's captured.

## delivery.first-move-purpose / analytical / explain-prose
ID: `v5.1.delivery.first-move-purpose.analytical.explain-prose.c5-variant-233-01`
- Before: This capture removes the piece responsible for the previous capture. The two losses can have different values, so recapturing need not restore the material balance.
- After: The piece that made the previous capture is taken in return. The two pieces lost may be worth different amounts, so the recapture doesn't necessarily make the trade even.

## promotion.protected-passer / analytical / explain-prose
ID: `v5.1.promotion.protected-passer.analytical.explain-prose.c5-variant-153-01`
- Before: The passed pawn status of {piece_np} comes from the enemy pawn structure. A friendly pawn's diagonal support makes it a protected passed pawn.
- After: {piece_np} is passed because there are no enemy pawns ahead on its own or neighbouring files. A friendly pawn also guards it, so it's a protected passer.

## position.exchange-decision / analytical / explain-prose
ID: `v5.1.position.exchange-decision.analytical.explain-prose.c5-exchange-decision-02`
- Before: The recapture removes the piece that made the preceding capture. Both losses have equal value, so this two-capture interval leaves the material balance unchanged.
- After: The piece that made the previous capture is taken back. Both sides lose the same value, so the material balance stays the same over those two moves.

## Fixed-session excerpts (White viewer, Analytical)

- Ply 3 (ordinary): The advance of your pawn changes its central reach. → Moving your pawn forward changes which central squares it can attack.
- Ply 3 (explain): Advancing your pawn shifts its two possible forward diagonals. At least one new central square comes into its reach. → Advancing your pawn changes its two forward diagonals. It now attacks at least one new central square.
- Ply 5 (ordinary): Developing your knight adds a central attack from its new square. → Developing your knight adds a central attack from its new square.
- Ply 5 (explain): Your knight leaves its starting square and reaches a central square it could not attack before. This brings the knight into play. → Your knight leaves its starting square and attacks a central square it couldn't reach before. That's how the knight gets involved in the game.
- Ply 24 (ordinary): The bishop removes the knight that made the preceding capture. → The bishop takes the knight that just captured.
- Ply 24 (explain): The bishop captures the knight that made the preceding capture, on the same square. That is an immediate recapture; it does not by itself establish a net material gain. → The bishop takes the knight that just captured, on the same square. That's a recapture, but it doesn't tell us on its own who gained material.
- Ply 34 (ordinary): The queen's departure removes the bishop's only defender, leaving a legal knight capture. → The queen moves away from the bishop it was protecting. The opposing knight can now take the undefended bishop.
- Ply 34 (explain): The queen was the only piece covering the bishop. After it moves away, the opposing knight can legally take the bishop. → The queen was the only piece covering the bishop. After it moves away, the opposing knight can legally take the bishop.
- Ply 35 (ordinary): The knight's capture opens a queen attack as well as creating its own. → The knight's capture opens a queen attack as well as creating its own.
- Ply 35 (explain): The knight's bishop capture creates a direct attack on the opposing queen. Vacating the knight's old square also uncovers a second attack by its own queen. Neither attack alone proves a material win. → The knight takes the bishop and attacks the queen. Moving off its old square also opens an attack from its own queen. Look at the replies before counting any material gain.
- Ply 37 (ordinary): The queen comes off the board after the knight capture. → The queen comes off the board after the knight capture.
- Ply 37 (explain): The knight legally takes the queen on the recorded board. That removes a nine-point piece, but the net material change over an exchange includes all other captures in its interval. → The knight takes the queen in the game. That's nine points of material off the board, but count the other captures in the exchange before deciding the overall gain.
- Ply 40 (ordinary): White gains four material points across those four captures. → White gains four material points across those four captures.
- Ply 40 (explain): The queen and bishop taken by White are worth twelve points together. The rook and knight taken by Black are worth eight. The difference is four points in White's favour over this sequence. → The queen and bishop taken by White are worth twelve points together. The rook and knight taken by Black are worth eight. The difference is four points in White's favour over this sequence.
