import { Chess } from 'chess.js';
import { handStatus, readTile, tileCode } from './hand.js';

const faces = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const worth = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const ranks = color => color === 'w' ? [1, 2, 1] : [8, 7, -1];
const other = color => color === 'w' ? 'b' : 'w';
export const windName = color => color === 'w' ? 'White' : 'Black';

const describe = piece => faces[piece.type] + ' on ' + piece.square;
const fileGap = (a, b) => Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
const passedPawn = (pawn, pawns) => !pawns.some(enemy => enemy.color !== pawn.color &&
  fileGap(pawn.square, enemy.square) <= 1 && (enemy.square[1] - pawn.square[1]) * ranks(pawn.color)[2] > 0);
const openFile = (square, pawns) => !pawns.some(pawn => pawn.square[0] === square[0]);

export function windPlans(hand) {
  const pieces = hand.board().flat().filter(Boolean);
  const pawns = pieces.filter(piece => piece.type === 'p');
  return ['w', 'b'].map(color => {
    const own = pieces.filter(piece => piece.color === color);
    const enemy = pieces.filter(piece => piece.color !== color);
    const plans = [];
    const [home, pawnHome, step] = ranks(color);
    const king = own.find(piece => piece.type === 'k');
    if (hand.turn() === color && hand.inCheck()) plans.push({ title: 'Get out of check',
      text: 'Compare the legal king moves, captures and blocks in Lines. Look at the opponent’s next check before committing.',
      counter: 'Keep the initiative only where your next check or capture is safe.' });
    const loose = enemy.filter(piece => worth[piece.type] >= 3 && hand.isAttacked(piece.square, color) &&
      !hand.isAttacked(piece.square, piece.color)).sort((a, b) => worth[b.type] - worth[a.type])[0];
    if (loose) plans.push({ title: 'Pressure the ' + describe(loose),
      text: 'This piece is attacked and has no defender on the board. Check the legal capture and look for a pin or countercheck first.',
      counter: 'Move or defend the ' + describe(loose) + ' if you have time, or look for a stronger forcing reply.' });
    const passer = own.filter(piece => piece.type === 'p' && passedPawn(piece, pawns))
      .sort((a, b) => (b.square[1] - a.square[1]) * step)[0];
    if (passer) {
      const advance = passer.square[0] + (+passer.square[1] + step);
      plans.push({ title: 'Support the ' + describe(passer),
        text: 'No opposing pawn can challenge it from its file or an adjacent file. Prepare ' + advance + ' with a piece behind it.',
        counter: 'Control ' + advance + ' or blockade the pawn before it reaches the promotion rank.' });
    }
    const rook = own.find(piece => piece.type === 'r' && openFile(piece.square, pawns));
    if (rook) {
      const entry = rook.square[0] + (color === 'w' ? 7 : 2);
      plans.push({ title: 'Use the open ' + rook.square[0] + '-file',
        text: 'The ' + describe(rook) + ' has a pawn-free file. Look for an entry on ' + entry + ' or double rooks if it is safe.',
        counter: 'Contest the file with a rook or cover the entry square ' + entry + '.' });
    }
    const reachable = hand.turn() === color ? new Set(hand.moves({ verbose: true }).map(move => move.from)) : null;
    const resting = own.filter(piece => 'nb'.includes(piece.type) && piece.square[1] === String(home) &&
      (reachable ? reachable.has(piece.square) : piece.type === 'n'));
    if (resting.length && pawns.length >= 8) plans.push({ title: 'Develop the ' + describe(resting[0]),
      text: 'Bring it off the back rank to a square that helps control the centre, while checking for loose pawns and pieces.',
      counter: 'Contest its central destination and look for a tempo against it if it develops undefended.' });
    const scattered = !king ? false : enemy.some(piece => piece.type === 'q') && own.filter(piece => piece.type === 'p' &&
      fileGap(king.square, piece.square) <= 1 && (piece.square[1] - king.square[1]) * step === 1).length <= 1;
    if (scattered) plans.push({ title: 'Cover the king on ' + king.square,
      text: 'The king has limited pawn cover and the opposing queen is still on the board. Watch the nearby files and diagonals.',
      counter: 'Look for a queen or rook entry into the exposed squares, and check that your own king is safe first.' });
    if (!plans.length) {
      const target = enemy.find(piece => piece.type === 'p' && !hand.isAttacked(piece.square, piece.color));
      if (target) plans.push({ title: 'Test the ' + describe(target),
        text: 'It currently has no defender. Improve a piece toward its file or an attacking square without forcing the capture.',
        counter: 'Defend ' + target.square + ' with an active piece or advance the pawn if its next square is safe.' });
      else if (pawns.length < 7 && !own.some(piece => piece.type === 'q')) plans.push({ title: 'Activate the king from ' + king.square,
        text: 'Use the king to support a pawn or restrict the opposing king. Check the opposition before advancing.',
        counter: 'Keep key entry squares covered and use opposition to keep the king out.' });
      else plans.push({ title: 'Contest the central squares',
        text: 'Look at d' + (pawnHome + 2 * step) + ' and e' + (pawnHome + 2 * step) + ' first. Improve the piece that can add control without weakening your position.',
        counter: 'Keep one piece or pawn controlling those squares before changing the pawn structure.' });
    }
    return { color, plans: plans.slice(0, 2) };
  });
}

export function readWind(fen, codes, limit = 7) {
  const hand = new Chess(fen);
  const mover = hand.turn();
  let material = 0;
  const moves = [];
  const captures = [];
  for (const code of codes.slice(0, limit)) {
    let move;
    try { move = hand.move(readTile(code)); } catch { break; }
    moves.push(move);
    const gain = (worth[move.captured] ?? 0) + (move.promotion ? worth[move.promotion] - 1 : 0);
    material += (move.color === mover ? 1 : -1) * gain;
    if (move.captured) captures.push(move);
  }
  return { material, moves, captures, hand };
}

export function tilePurpose(move) {
  if (move.promotion) return 'The pawn reaches ' + move.to + ' and promotes to a ' + faces[move.promotion] + '.';
  if (move.isKingsideCastle() || move.isQueensideCastle()) return 'Castling moves the king away from the centre and brings the rook toward it.';
  const before = new Chess(move.before);
  const after = new Chess(move.after);
  const fork = windFork(move, after);
  if (fork) return 'The ' + faces[move.piece] + ' checks the king while attacking the ' + describe(fork) + '.';
  const [home, pawnHome] = ranks(move.color);
  if ('nb'.includes(move.piece) && move.from[1] === String(home) && move.to[1] !== String(home) &&
      before.board().flat().filter(piece => piece?.type === 'p').length >= 10) {
    const centre = ['d4', 'e4', 'd5', 'e5'].filter(square => after.attackers(square, move.color).includes(move.to));
    if (centre.length) return 'Develops the ' + faces[move.piece] + ' to ' + move.to + ' and adds control of ' + centre.join(' and ') + '.';
  }
  if (move.piece === 'p' && move.from[1] === String(pawnHome) && ['d', 'e'].includes(move.to[0])) {
    const centre = ['d4', 'e4', 'd5', 'e5'].filter(square => square === move.to || after.attackers(square, move.color).includes(move.to));
    if (centre.length) return 'The pawn stakes a claim in the centre and controls ' + centre.join(' and ') + '.';
  }
  const pawns = after.board().flat().filter(piece => piece?.type === 'p');
  if (move.piece === 'p' && passedPawn({ square: move.to, color: move.color }, pawns)) {
    return 'Advances a passed pawn to ' + move.to + ', one step closer to promotion.';
  }
  if (move.piece === 'r' && move.from[0] !== move.to[0] && openFile(move.to, pawns)) {
    return 'Puts the rook on the open ' + move.to[0] + '-file, where it can reach deeper into the position.';
  }
  if (before.isAttacked(move.from, other(move.color)) && !after.isAttacked(move.to, other(move.color)) && worth[move.piece] >= 3) {
    return 'Moves the attacked ' + faces[move.piece] + ' from ' + move.from + ' to safety on ' + move.to + '.';
  }
  if (move.captured) return 'Captures the ' + faces[move.captured] + ' on ' + move.to + '.';
  return '';
}

function windFork(move, hand) {
  if (!move.san.endsWith('+') || !'np'.includes(move.piece)) return null;
  return hand.board().flat().filter(piece => piece && piece.color !== move.color && worth[piece.type] >= 5 &&
    hand.attackers(piece.square, move.color).includes(move.to)).sort((a, b) => worth[b.type] - worth[a.type])[0];
}

function drawKind(hand) {
  if (hand.isThreefoldRepetition()) return 'repetition';
  if (hand.isStalemate()) return 'stalemate';
  return null;
}

export function drawDoors(hand) {
  const current = drawKind(hand);
  if (current || handStatus(hand).ended) return { current, routes: [] };
  const routes = [];
  for (const move of hand.moves({ verbose: true })) {
    hand.move(readTile(tileCode(move)));
    const kind = drawKind(hand);
    hand.undo();
    if (kind) routes.push({ kind, pv: [tileCode(move)], forced: true });
  }
  return { current, routes };
}

function proveDraw(hand, side, remaining, budget, preferred) {
  if (--budget.nodes < 0) return null;
  const kind = drawKind(hand);
  if (kind) return { kind, pv: [] };
  if (!remaining || hand.isInsufficientMaterial()) return null;
  const ownTurn = hand.turn() === side;
  const moves = hand.moves({ verbose: true }).map(tileCode);
  if (!moves.length) return null;
  if (moves.includes(preferred[0])) moves.unshift(...moves.splice(moves.indexOf(preferred[0]), 1));
  let longest;
  const kinds = new Set();
  for (const code of moves) {
    hand.move(readTile(code));
    const branch = proveDraw(hand, side, remaining - 1, budget, code === preferred[0] ? preferred.slice(1) : []);
    hand.undo();
    if (!branch && !ownTurn) return null;
    if (branch) {
      const route = { kind: branch.kind, pv: [code, ...branch.pv] };
      if (ownTurn) return route;
      kinds.add(route.kind);
      if (!longest || route.pv.length > longest.pv.length) longest = route;
    }
    if (budget.nodes < 0) return null;
  }
  return longest ? { ...longest, kind: kinds.size === 1 ? longest.kind : 'mixed' } : null;
}

export function drawWind(hand, lines) {
  const side = hand.turn();
  const routes = [];
  const budget = { nodes: 180 };
  for (const { pv } of lines.slice(0, 5)) {
    const played = [];
    let kind;
    for (const code of pv.slice(0, 10)) {
      try { hand.move(readTile(code)); } catch { break; }
      played.push(code);
      kind = drawKind(hand);
      if (kind) break;
    }
    for (const code of played) hand.undo();
    if (!kind || played.length < 2) continue;
    hand.move(readTile(played[0]));
    const proof = played.length <= 5 && proveDraw(hand, side, played.length - 1, budget, played.slice(1));
    hand.undo();
    routes.push(proof ? { kind: proof.kind, pv: [played[0], ...proof.pv], forced: true }
      : { kind, pv: played, forced: false });
  }
  return routes;
}

export function materialWind(fen, line) {
  if (!line || line.depth < 8) return null;
  const evidence = readWind(fen, line.pv, Math.min(6, line.pv.length - line.pv.length % 2 || 1));
  const color = evidence.moves[0]?.color;
  const capture = evidence.captures.find(move => move.color === color && worth[move.captured] >= 3);
  if (!capture || evidence.material < 2 || evidence.moves.indexOf(capture) > 2) return null;
  return { capture, material: evidence.material, pv: line.pv, purpose: tilePurpose(evidence.moves[0]) };
}
