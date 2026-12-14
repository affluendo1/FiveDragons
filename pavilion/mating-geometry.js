// Named finishes are restricted to complete checkmates with the defining cage.
const files = 'abcdefgh';
function squareAt(square, dx, dy) {
  const file = files.indexOf(square[0]) + dx, rank = Number(square[1]) + dy;
  return file >= 0 && file < 8 && rank >= 1 && rank <= 8 ? files[file] + rank : null;
}
const offset = (from, to) => [files.indexOf(to[0]) - files.indexOf(from[0]), Number(to[1]) - Number(from[1])];
const unit = value => Math.sign(value);

export function matingGeometry(hand, king, checkers, pieces) {
  if (!hand.isCheckmate() || checkers.length !== 1) return null;
  const [checker] = checkers;
  const [x, y] = offset(king.square, checker.square);
  const attackers = pieces.filter(piece => piece.color === checker.color && piece.square !== checker.square);
  const fileEdge = king.square[0] === 'a' ? [1, 0] : king.square[0] === 'h' ? [-1, 0] : null;
  const rankEdge = king.square[1] === '1' ? [0, 1] : king.square[1] === '8' ? [0, -1] : null;
  const edge = y === 0 ? rankEdge ?? fileEdge : fileEdge ?? rankEdge;
  const corner = 'ah'.includes(king.square[0]) && '18'.includes(king.square[1]);
  const guarded = (piece, square) => Boolean(square && hand.attackers(square, checker.color).includes(piece.square));
  const blocked = square => Boolean(square && hand.get(square)?.color === king.color);
  const outcome = (id, name, text, support, squares) => ({ id, name, text, support: Array.isArray(support) ? support : support ? [support] : [], squares: squares.filter(Boolean) });
  const linear = 'rq'.includes(checker.type);
  const neighbors = [-1, 0, 1].flatMap(dx => [-1, 0, 1].filter(dy => dx || dy)
    .map(dy => squareAt(king.square, dx, dy))).filter(Boolean);
  // An unblocked flight is part of a piece's job only if the checker does not already cover it.
  const flight = piece => neighbors.filter(square => !blocked(square) && !guarded(checker, square) && guarded(piece, square));
  const adjacent = Math.abs(x) + Math.abs(y) === 1;
  if (checker.type === 'r' && adjacent) {
    // On the live board the king obscures the rook's attack one square
    // beyond it. As soon as the king tries that flight the ray is clear.
    const behind = squareAt(king.square, -x, -y);
    for (const knight of attackers.filter(piece => piece.type === 'n' && guarded(piece, checker.square))) {
      const pawn = attackers.find(piece => piece.type === 'p' && guarded(piece, knight.square));
      if (pawn && flight(knight).some(square => square !== behind) &&
          neighbors.some(square => hand.get(square)?.type === 'p' && blocked(square)) &&
          neighbors.every(square => square === checker.square || square === behind || blocked(square) ||
            [checker, knight, pawn].some(piece => guarded(piece, square)))) {
        return outcome('hook-mate', 'Hook mate',
          'The knight protects the checking rook, and a pawn protects the knight. The king’s own pawn blocks a flight square.',
          [knight, pawn], [...flight(knight).filter(square => square !== behind), ...neighbors.filter(blocked)]);
      }
    }
  }
  if (corner && checker.type === 'b') {
    const openSide = neighbors.filter(square => square[0] === king.square[0] || square[1] === king.square[1]);
    const rook = attackers.find(piece => piece.type === 'r' && openSide.some(square => !blocked(square) && guarded(piece, square)) &&
      openSide.every(square => blocked(square) || guarded(piece, square)));
    if (rook && openSide.some(blocked)) return outcome('morphy-mate', 'Morphy’s mate',
      'The bishop checks the corner king on the diagonal. The rook cuts off a flight square and the king’s own piece blocks the other.',
      rook, openSide);
  }
  if (corner && checker.type === 'r' && (x === 0 || y === 0)) {
    const lateral = x === 0 ? neighbors.find(square => square[1] === king.square[1])
      : neighbors.find(square => square[0] === king.square[0]);
    const diagonal = neighbors.find(square => square[0] !== king.square[0] && square[1] !== king.square[1]);
    const bishop = attackers.find(piece => piece.type === 'b' && guarded(piece, diagonal));
    if (bishop && blocked(lateral) && !blocked(diagonal)) return outcome('greco-mate', 'Greco’s mate',
      'The rook checks along the edge. The bishop covers the diagonal escape and the king’s own piece blocks the remaining exit.',
      bishop, [lateral, diagonal]);
  }
  if (checker.type === 'q' && adjacent) {
    const retreat = [-1, 1].map(delta => squareAt(king.square, -x + y * delta, -y + x * delta));
    const guard = attackers.find(piece => guarded(piece, checker.square));
    if (guard && retreat.every(blocked)) return outcome('swallows-tail-mate', 'Swallow’s tail mate',
      'A protected queen checks from next to the king. The king’s own pieces block both diagonal retreats away from the queen.',
      guard, retreat);
    const pawn = attackers.find(piece => piece.type === 'p' && guarded(piece, checker.square));
    if (pawn && fileEdge && x === 0 && Number(checker.square[1]) === (checker.color === 'w' ? 7 : 2) &&
        Number(king.square[1]) === (checker.color === 'w' ? 8 : 1)) {
      return outcome('damiano-mate', 'Damiano’s mate',
        'A pawn protects the queen as it checks the corner king from the adjacent rank.',
        pawn, neighbors);
    }
    if (pawn && rankEdge && !x && 'bg'.includes(king.square[0]) && neighbors.filter(blocked).length >= 2 &&
        neighbors.every(square => square === checker.square || blocked(square) || guarded(checker, square) || guarded(pawn, square))) {
      return outcome('lolli-mate', 'Lolli’s mate',
        'The queen checks from the pawn rank, where the advanced pawn protects it. The king’s own pieces close the gaps.',
        pawn, neighbors);
    }
  }
  if (corner && checker.type === 'r' && Math.abs(x) + Math.abs(y) === 1) {
    const freeSide = squareAt(king.square, y ? (king.square[0] === 'a' ? 1 : -1) : 0,
      x ? (king.square[1] === '1' ? 1 : -1) : 0);
    const knight = attackers.find(piece => piece.type === 'n' && guarded(piece, checker.square) &&
      guarded(piece, freeSide) && !blocked(freeSide));
    if (knight) return outcome('arabian-mate', 'Arabian mate',
      'The rook checks in the corner. The knight protects the rook and covers the king’s other escape.', knight, [freeSide]);
  }
  if ('ah'.includes(king.square[0]) && !corner && checker.type === 'r' && !x) {
    const dx = king.square[0] === 'a' ? 1 : -1;
    const direct = squareAt(king.square, dx, 0);
    const escape = [-1, 1].map(dy => squareAt(king.square, dx, dy));
    const knight = attackers.find(piece => piece.type === 'n' && escape.every(square => guarded(piece, square)));
    if (knight && blocked(direct)) return outcome('anastasia-mate', 'Anastasia’s mate',
      'The rook checks along the edge. The knight covers both diagonal escapes and the king’s own piece blocks the square between them.',
      knight, [direct, ...escape]);
  }
  if (edge) {
    const [dx, dy] = edge;
    const inward = [-1, 0, 1].map(delta => squareAt(king.square, dx + dy * delta, dy + dx * delta)).filter(Boolean);
    const shoulders = [-1, 1].map(delta => squareAt(king.square, dy * delta, dx * delta));
    if (checker.type === 'q' && (dx ? !y && unit(x) === dx : !x && unit(y) === dy) &&
        shoulders.every(blocked)) return outcome('epaulette-mate', 'Epaulette mate',
      'Two friendly pieces flank the king. The queen checks straight in from the other rank or file.', null, shoulders);
    if (linear && (dx ? !x : !y)) {
      const partner = attackers.find(piece => 'rq'.includes(piece.type) &&
        (dx ? files.indexOf(piece.square[0]) - files.indexOf(king.square[0]) === dx :
          Number(piece.square[1]) - Number(king.square[1]) === dy) &&
        inward.every(square => piece.square === square ? guarded(checker, square) : guarded(piece, square)));
      if (partner) return outcome('ladder-mate', 'Ladder mate',
        'One heavy piece checks along the edge. The other controls the parallel line the king would have to cross to escape.',
        partner, inward);
    }
  }
  if (checker.type === 'q' && Math.abs(x) === 1 && Math.abs(y) === 1) {
    const flanks = [squareAt(king.square, -x, 0), squareAt(king.square, 0, -y)];
    const guard = attackers.find(piece => guarded(piece, checker.square));
    if (guard && flanks.every(blocked)) return outcome('dovetail-mate', 'Dovetail mate',
      'A protected queen checks from the diagonal. Two of the king’s own pieces block the squares opposite the queen.', guard, flanks);
  }
  if (checker.type === 'b') {
    const cages = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (const [dx, dy] of cages) {
      const flank = [-1, 0, 1].map(d => squareAt(king.square, dx + dy * d, dy + dx * d)).filter(Boolean);
      const other = [-1, 0, 1].map(d => squareAt(king.square, -dx + dy * d, -dy + dx * d)).filter(Boolean);
      if (flank.filter(blocked).length < 2) continue;
      const bishop = attackers.find(piece => piece.type === 'b' &&
        (files.indexOf(piece.square[0]) + Number(piece.square[1])) % 2 !==
          (files.indexOf(checker.square[0]) + Number(checker.square[1])) % 2 &&
        other.some(square => guarded(piece, square) && !guarded(checker, square) && !blocked(square)));
      if (bishop) return outcome('boden-mate', 'Boden’s mate',
        'One bishop checks and the other covers a way out. The king’s own pieces block at least two nearby squares.', bishop, flank.filter(blocked));
    }
  }
  if (checker.type === 'n' && neighbors.filter(blocked).length >= 2) {
    const bishop = attackers.find(piece => piece.type === 'b' && flight(piece).length &&
      neighbors.every(square => blocked(square) || guarded(checker, square) || guarded(piece, square)));
    if (bishop) return outcome('suffocation-mate', 'Suffocation mate',
      'The knight delivers check. The bishop covers the open exits and the king’s own pieces block the rest.',
      bishop, [...flight(bishop), ...neighbors.filter(blocked)]);
  }
  const minorEndgame = pieces.length === 4 && pieces.filter(piece => piece.color === king.color).length === 1;
  if (minorEndgame && corner && checker.type === 'b') {
    const bishop = attackers.find(piece => piece.type === 'b' && flight(piece).length);
    if (bishop) return outcome('two-bishop-mate', 'Two-bishop checkmate',
      'One bishop checks in the corner, the other covers an escape, and their king helps close the cage.', bishop, neighbors);
  }
  if (minorEndgame && (fileEdge || rankEdge) && 'bn'.includes(checker.type)) {
    const partner = attackers.find(piece => piece.type === (checker.type === 'b' ? 'n' : 'b') &&
      (flight(piece).length || adjacent && guarded(piece, checker.square)));
    if (partner) return outcome('bishop-knight-mate', 'Bishop-and-knight checkmate',
      'The bishop and knight work with their king to close the cage along the edge of the board.', partner, neighbors);
  }
  if (checker.type === 'q') {
    for (const type of ['n', 'b']) {
      const partner = attackers.find(piece => piece.type === type &&
        (flight(piece).length || Math.max(Math.abs(x), Math.abs(y)) === 1 && guarded(piece, checker.square)) &&
        neighbors.every(square => square === checker.square && guarded(piece, square) ||
          blocked(square) || guarded(checker, square) || guarded(piece, square)));
      if (partner) {
        const name = type === 'n' ? 'knight' : 'bishop';
        const escapes = flight(partner).filter(square => square !== checker.square);
        return outcome('queen-' + name + '-mate', 'Queen-and-' + name + ' checkmate',
          'The queen gives check while the ' + name + ' ' +
          (escapes.length ? 'covers an escape square.' : 'protects the checking queen.'), partner, escapes);
      }
    }
  }
  if (checker.type === 'p') return outcome('pawn-mate', 'Pawn checkmate',
    'The pawn gives the final check. Every king move, capture and other reply fails to get out of check.', null, neighbors);
  return null;
}
