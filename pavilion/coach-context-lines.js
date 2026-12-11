// Each pair has a conversational version and a direct version with the same chess evidence.
// Keep conditional engine lines phrased as candidates. The game may have continued differently.
export const positionLines = {
  'near-tie': [
    'There’s very little between {move} and {best}. After {move}, look at {reply}. With {best}, the engine instead looks at {bestReply}.',
    '{move} and {best} are close. Compare {move} {reply} with {best} {bestReply}.',
  ],
  'position-close-lines': [
    'Both ideas hold up in the search. Try playing through {playedLine}, then compare it with {bestLine}.',
    'The lines {playedLine} and {bestLine} evaluate at {playedScore} and {bestScore} for White.',
  ],
  'position-close': [
    'The gap here is small. Stockfish gives {move} {playedScore} and {best} {bestScore}, from White’s side of the board.',
    'From White’s perspective, {move} scores {playedScore} and {best} scores {bestScore}.',
  ],
  'close-alternative': [
    '{best} is another way to play it. Stockfish gives it almost the same evaluation as {move}.',
    'Stockfish rates {move} and {best} similarly.',
  ],
  'position-weaker-lines': [
    'Play out {playedLine} and compare it with {bestLine}. Stockfish scores the two choices at {playedScore} and {bestScore} for White.',
    'Compare {playedLine} ({playedScore}) with {bestLine} ({bestScore}). Both scores are from White’s perspective.',
  ],
  'position-weaker': [
    'Stockfish prefers {best}. The evaluation for White is {bestScore} with {best} and {playedScore} with {move}.',
    'Stockfish ranks {best} ({bestScore}) ahead of {move} ({playedScore}). Scores are from White’s perspective.',
  ],
  'great-alternative-mate': [
    '{move} keeps the position alive. Try {runner} and the reason becomes immediate: {reply} is checkmate.',
    '{move} avoids the immediate mate {reply} that follows {runner}.',
  ],
  'great-alternative-capture': [
    'Here’s why the choice matters. After {runner}, {reply} takes the {victim} on {victimSquare}. Stockfish gives {runner} {runnerScore} and {move} {playedScore} for White.',
    '{runner} permits {reply}, capturing the {victim} on {victimSquare}. White’s evaluation is {runnerScore} after {runner} and {playedScore} after {move}.',
  ],
  'great-compare-line': [
    'Here’s why the choice matters. Stockfish gives {playedLine} {playedScore} for White. The next choice leads to {runnerLine}, scored {runnerScore}.',
    '{move} separates itself from the next engine choice. Compare {playedLine} ({playedScore}) with {runnerLine} ({runnerScore}), from White’s perspective.',
  ],
  'great-compare': [
    '{move} stands out here. Stockfish rates it {playedScore} for White, compared with {runnerScore} for its next choice, {runner}.',
    '{move} scores {playedScore} for White. The next engine choice, {runner}, scores {runnerScore}.',
  ],
  'great-separation': [
    '{move} is the standout in the search. To see what it keeps available, start with {reply} and look at {followup}.',
    'The next-ranked move scored substantially worse. After {move}, the engine line continues {reply} {followup}.',
  ],
  'great-gap': [
    'The engine gives {move} {playedScore} for White. Its next choice, {runner}, scores {runnerScore}.',
    '{move} ({playedScore}) outranks {runner} ({runnerScore}), from White’s perspective.',
  ],
  'review-alternative': [
    'Stockfish prefers {best}. It gives White {bestScore} after {best}, compared with {playedScore} after {move}.',
    '{best} scores {bestScore} for White, compared with {playedScore} after {move}.',
  ],
  'position-next-capture': [
    'Follow this one move further. If {enemy} answers {move} with {reply}, {followup} takes the {victim} on {victimSquare}.',
    'After {move} {reply}, {followup} captures the {victim} on {victimSquare} in the engine line.',
  ],
  'position-continuation': [
    'To see what {move} sets up, play out {reply} {followup}. That’s the continuation Stockfish is looking at.',
    'The engine continues {reply} {followup} after {move}.',
  ],
  'position-reply': [
    'After {move}, look at {reply} as the first test of the move.',
    'Stockfish’s reply to {move} is {reply}.',
  ],
  'position-reply-mate': [
    'After {move}, there’s an immediate finish on the board. {enemy} can play {reply}.',
    '{move} allows checkmate with {reply}.',
  ],
  'position-alternative-defends': [
    'That’s where {best} helps. If {enemy} still tries {captureReply}, {recovery} takes back.',
    '{best} defends the {victim} on {victimSquare}. If {captureReply}, then {recovery}.',
  ],
  'position-reply-capture': [
    'The reply to look at is {reply}. After {move}, it takes the {victim} on {victimSquare}.',
    'After {move}, {reply} can capture the {victim} on {victimSquare}.',
  ],
  'position-reply-exchange': [
    'Look at the exchange {move} permits. {reply} takes the {victim} on {victimSquare}, then {response} takes back.',
    'After {move}, {reply} captures the {victim} on {victimSquare}. The engine line recaptures with {response}.',
  ],
  'position-reply-check': [
    'After {move}, look at {reply}. It checks the king on {kingSquare} and forces {side} to answer.',
    'After {move}, {reply} checks the king on {kingSquare}.',
  ],
  'position-reply-fork': [
    'Look for {reply} after {move}. It hits the {target1} and the {target2} at the same time.',
    '{reply} can fork the {target1} and the {target2} after {move}.',
  ],
  catastrophe: [
    '{move} gives {enemy} mate in {distance}. They started with {reply} and finished it in the game.',
    'After {move}, {enemy} converted mate in {distance}, starting with {reply}.',
  ],
  'mate-allowed': [
    'The danger after {move} is immediate. {enemy} has mate in {distance}, beginning with {reply}.',
    '{move} allows a forced mate in {distance}. The engine starts with {reply}.',
  ],
  'missed-mate': [
    'There was a finish on the board. {best} starts a forced mate in {distance}, and {move} lets that chance go.',
    '{best} forces mate in {distance}. {move} misses that mate.',
  ],
  'mate-delivered': [
    'That’s the finish. The king on {kingSquare} has no answer to the {checkers}.',
    '{move} checkmates the king on {kingSquare} with the {checkers}.',
  ],
  'fools-mate': [
    'Look down the diagonal from h4 to e1. The queen reaches the king before White can cover that diagonal.',
    '{move} is Fool’s Mate. The queen checks the king on e1 along the h4–e1 diagonal.',
  ],
  'back-rank': [
    'The {checkers} has the king on {kingSquare} trapped on the back rank. Its own pawns help seal the escape.',
    '{move} mates on the back rank. The king on {kingSquare} is boxed in by its own pawns.',
  ],
  'forced-evasion': [
    'The {checkers} gives check here. {move} is the only legal way out.',
    '{move} is the only legal reply to the check from the {checkers}.',
  ],
  forced: [
    'The {moverPiece} has to go to {to}. {move} is the only legal move in this position.',
    '{move} is the sole legal move.',
  ],
  book: [
    '{move} follows the {opening}.',
    '{move} is a book move in the {opening}.',
  ],
  development: [
    '{move} brings the {moverPiece} into play on {to}, where it contests {squares}.',
    'The {moverPiece} develops to {to} and contests {squares}.',
  ],
  'pawn-centre': [
    '{move} stakes a claim in the centre. The pawn controls {squares} from {to}.',
    'The pawn move to {to} gives {side} control of {squares}.',
  ],
  'position-central-control': [
    'Notice what the {moverPiece} picks up on {to}. It now attacks {squares} from there.',
    '{move} adds pressure on {squares} with the {moverPiece}.',
  ],
  'position-pawn-contact': [
    '{move} challenges the {target}. The pawns now have the option to exchange.',
    'The pawn on {to} attacks the {target}.',
  ],
  'position-pawn-support': [
    'The pawn on {to} helps hold the {defended}.',
    '{move} adds support to the {defended}.',
  ],
  'position-reinforces': [
    'Look at the {defended}. It’s under attack, and {move} gives it another defender.',
    'The {moverPiece} on {to} adds a defender to the attacked {defended}.',
  ],
  'position-rooks-connect': [
    '{move} puts the rooks in touch. The rooks on {to} and {joinedSquare} now defend each other.',
    '{move} connects the rooks on {to} and {joinedSquare}.',
  ],
  'position-king-support': [
    'The king is a useful piece here. On {to}, it steps toward the centre and backs up the {defended}.',
    '{move} centralises the king and adds support to the {defended}.',
  ],
  'position-king-centre': [
    '{move} brings the king closer to the centre, from {from} to {to}.',
    'The king steps closer to the centre on {to}.',
  ],
  fork: [
    'The {moverPiece} on {to} is doing double duty. It attacks the {target1} and the {target2}.',
    '{move} forks the {target1} and the {target2}.',
  ],
  'check-fork': [
    '{move} gives check to the king on {kingSquare} while attacking the {target2}.',
    '{move} checks on {kingSquare} and attacks the {target2}.',
  ],
  pin: [
    'Look along the line from {to} to {kingSquare}. The {piece} on {square} can’t leave it without exposing the king.',
    'The {moverPiece} on {to} pins the {piece} on {square} to the king on {kingSquare}.',
  ],
  'discovered-attack': [
    'Moving the {moverPiece} off {from} opens the line from the {attackerAt} to the {target}.',
    '{move} uncovers an attack by the {attackerAt} on the {target}.',
  ],
  'discovered-check': [
    'Watch the {attackerAt}. Once the {moverPiece} leaves {from}, that piece gives check to the {target}.',
    '{move} uncovers a check from the {attackerAt} to the {target}.',
  ],
  'double-check': [
    'Two pieces are checking the king on {kingSquare}: the {checkers}. The king has to move.',
    '{move} double-checks the king on {kingSquare} with the {checkers}.',
  ],
  'check-only': [
    '{move} gives check to the king on {kingSquare} with the {checkers}.',
    'Check on {kingSquare} from the {checkers}.',
  ],
  'check-evasion': [
    '{move} gets the king out of check from the {checkers}. The king is now on {kingSquare}.',
    '{move} answers the check from the {checkers}. The king is no longer in check on {kingSquare}.',
  ],
  castling: [
    '{move} tucks the king onto {kingSquare} and brings the rook across to {rookSquare}.',
    'Castling puts the king on {kingSquare} and the rook on {rookSquare}.',
  ],
  tempo: [
    'The {moverPiece} lands on {to} with a threat against the {target}.',
    '{move} attacks the {target} with the {moverPiece}.',
  ],
  'open-file': [
    'The rook gets a clear lane on the {file}-file, where there are no pawns.',
    '{move} puts the rook on the open {file}-file.',
  ],
  'semi-open-file': [
    'The rook takes up the {file}-file and puts pressure on the {target}.',
    '{move} attacks the {target} along the semi-open {file}-file.',
  ],
  'protected-passer': [
    'That pawn has backup. On {square}, it’s passed and defended by another pawn.',
    '{move} advances a protected passed pawn to {square}.',
  ],
  'passed-pawn': [
    'Keep an eye on the pawn on {square}. No enemy pawn on its file or a neighbouring file can stop it from ahead.',
    '{move} brings a passed pawn to {square}.',
  ],
  retreat: [
    'The {moverPiece} was under attack on {from}. On {to}, it’s out of immediate reach.',
    '{move} removes the {moverPiece} from attack on {from}.',
  ],
  'equivalent-trade': [
    '{move} starts the exchange on {to}. If {enemy} recaptures with {reply}, the engine line comes out even in material.',
    'The line {move} {reply} starts an exchange on {to} with no net material gain in the compared line.',
  ],
  'material-gain': [
    'Follow the position through to {followup}, which takes the {victim} on {victimSquare}. The full line gains {material} material points.',
    '{followup} takes the {victim} on {victimSquare}. The compared continuation gains {material} material points.',
  ],
  'miss-tactical': [
    '{best} starts a line that wins material. Look at what happens to the {piece} on {square}.',
    '{best} leads to a net material gain in the engine line, including the {piece} on {square}.',
  ],
  'simple-capture': [
    '{move} takes the {piece} on {square}.',
    'The {moverPiece} captures the {piece} on {square}.',
  ],
  'preview-line': [
    'Start with {move}, then try {reply} {followup} to see where Stockfish is going with it.',
    'Preferred line: {move} {reply} {followup}.',
  ],
  'preview-reply': [
    'The line starts {move} and the engine answers with {reply}.',
    'Preferred line: {move} {reply}.',
  ],
  'preview-move': [
    'The engine wants the {moverPiece} on {to} with {move}.',
    'Stockfish chooses {move}, moving the {moverPiece} to {to}.',
  ],
  'board-fallback': [
    '{move} puts the {moverPiece} on {to}. There’s no verified continuation to explain the choice in more detail.',
    '{move} moves the {moverPiece} from {from} to {to}. No reliable continuation is available.',
  ],
};
