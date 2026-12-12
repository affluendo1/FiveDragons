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
  const outcome = (id, name, text, support, squares) => ({ id, name, text, support: support ? [support] : [], squares: squares.filter(Boolean) });
  const linear = 'rq'.includes(checker.type);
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
        'Two bishops cut across the king’s position. The king’s own pieces block the opposite side.', bishop, flank.filter(blocked));
    }
  }
  return null;
}
