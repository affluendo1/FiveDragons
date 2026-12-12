const sideName = side => side === 'w' ? 'White' : 'Black';
const distance = (a, b) => Math.max(Math.abs(a.charCodeAt(0) - b.charCodeAt(0)), Math.abs(a[1] - b[1]));
const files = 'abcdefgh';
const centre = ['d4', 'e4', 'd5', 'e5'];

export function positionFeatures(hand) {
  const pieces = hand.board().flat().filter(Boolean);
  const pawns = pieces.filter(piece => piece.type === 'p');
  return ['w', 'b'].flatMap(color => {
    const own = pieces.filter(piece => piece.color === color);
    const friendly = pawns.filter(piece => piece.color === color);
    const enemy = pawns.filter(piece => piece.color !== color);
    const king = own.find(piece => piece.type === 'k');
    const rivals = pieces.filter(piece => piece.color !== color);
    const enemyKing = rivals.find(piece => piece.type === 'k');
    const occupied = new Set(friendly.map(piece => piece.square[0]));
    const features = [];
    const step = color === 'w' ? 1 : -1;
    const home = color === 'w' ? '1' : '8';
    const seventh = color === 'w' ? '7' : '2';
    const add = (id, title, text, squares, status = 'feature') => features.push({ id, color, title, text, squares, status });
    const names = sideName(color);
    const bishops = own.filter(piece => piece.type === 'b');
    const bishopColors = bishops.map(piece => (piece.square.charCodeAt(0) + Number(piece.square[1])) % 2);
    if (new Set(bishopColors).size === 2) add('bishop-pair', 'Bishop pair',
      names + ' has a bishop on each colour. They can cover both sets of diagonals.', bishops.map(piece => piece.square));
    const islands = [...occupied].filter(file => !occupied.has(files[files.indexOf(file) - 1])).length;
    if (islands > 1) add('pawn-islands', 'Separated pawn groups',
      names + ' has ' + islands + ' disconnected groups of pawns.', friendly.map(piece => piece.square));
    const fileCounts = Object.fromEntries([...files].map(file => [file, friendly.filter(pawn => pawn.square[0] === file)]));
    for (const [file, doubled] of Object.entries(fileCounts)) {
      if (doubled.length > 1) add('doubled-pawns', 'Doubled pawns on the ' + file + '-file',
        names + ' has multiple pawns on one file. The rear pawn cannot advance past the front one.', doubled.map(piece => piece.square));
    }
    const passers = friendly.filter(pawn => !enemy.some(rival =>
      Math.abs(rival.square.charCodeAt(0) - pawn.square.charCodeAt(0)) <= 1 && (rival.square[1] - pawn.square[1]) * step > 0));
    for (const pawn of friendly) {
      const square = pawn.square;
      const file = files.indexOf(square[0]);
      const neighbors = [files[file - 1], files[file + 1]];
      const support = friendly.find(other => neighbors.includes(other.square[0]) && Number(other.square[1]) + step === Number(square[1]));
      if (!neighbors.some(letter => occupied.has(letter))) add('isolated-pawn', 'Isolated pawn on ' + square,
        'No friendly pawn on an adjacent file can support the pawn on ' + square + '.', [square]);
      if (support) add('pawn-chain', 'Pawn chain',
        'The pawn on ' + support.square + ' protects the pawn on ' + square + '.', [support.square, square]);
      if (!passers.includes(pawn)) continue;
      const neighbor = passers.find(other => other !== pawn && neighbors.includes(other.square[0]));
      const type = support ? 'protected-passer' : neighbor ? 'connected-passers' : 'passed-pawn';
      const text = 'No opposing pawn can stop ' + square + ' from its file or an adjacent file.';
      add(type, support ? 'Protected passed pawn' : neighbor ? 'Connected passed pawns' : 'Passed pawn',
        text + (support ? ' The pawn on ' + support.square + ' guards it.' :
          neighbor ? ' There is another passed pawn on ' + neighbor.square + '.' : ''), [square, support?.square ?? neighbor?.square].filter(Boolean));
      const behind = own.find(piece => piece.type === 'r' && piece.square[0] === square[0] &&
        (square[1] - piece.square[1]) * step > 0 && hand.attackers(square, color).includes(piece.square));
      if (behind) add('rook-behind-passer', 'Rook behind the passed pawn',
        'The rook on ' + behind.square + ' supports the pawn on ' + square + ' along the file.', [behind.square, square]);
      if (pieces.length === 3 && enemyKing && !hand.get(square[0] + (Number(square[1]) + step))) {
        const promotion = square[0] + (color === 'w' ? '8' : '1');
        const fromStart = Number(square[1]) === (color === 'w' ? 2 : 7) && !hand.get(square[0] + (Number(square[1]) + 2 * step));
        const tempi = Math.abs(promotion[1] - square[1]) - Number(fromStart);
        const opposingTempi = tempi - Number(hand.turn() === color);
        if (distance(enemyKing.square, promotion) > opposingTempi + 1) add('pawn-race', 'Outside the promotion square',
          'The opposing king is far from the promotion square. Check the pawn’s advance against the king’s individual replies.',
          [square, promotion, enemyKing.square], 'conditional');
      }
    }
    const central = centre.filter(square => hand.isAttacked(square, color));
    if (central.length >= 2) add('central-control', 'Central control',
      names + ' attacks ' + central.join(', ') + '.', central, 'geometric');
    const rooks = own.filter(piece => piece.type === 'r');
    for (const rook of rooks) {
      const file = rook.square[0];
      if (!occupied.has(file)) {
        const open = !enemy.some(pawn => pawn.square[0] === file);
        add(open ? 'open-file' : 'semi-open-file', 'Rook on the ' + (open ? 'open ' : 'semi-open ') + file + '-file',
          'There is ' + (open ? 'no pawn' : 'no friendly pawn') + ' on the ' + file + '-file.', [rook.square]);
      }
      if (rook.square[1] === seventh) add('seventh-rank', 'Rook on the seventh rank',
        'The rook on ' + rook.square + ' has reached the opposing pawn rank.', [rook.square]);
    }
    if (rooks.length === 2 && rooks[0].square[0] === rooks[1].square[0] &&
        hand.attackers(rooks[0].square, color).includes(rooks[1].square)) {
      add('doubled-rooks', 'Doubled rooks', 'Both rooks occupy the same file and directly support one another.',
        rooks.map(piece => piece.square));
    }
    if (pieces.length <= 7 && king && enemyKing &&
        ((king.square[0] === enemyKing.square[0] && Math.abs(king.square[1] - enemyKing.square[1]) === 2) ||
          (king.square[1] === enemyKing.square[1] && Math.abs(king.square.charCodeAt(0) - enemyKing.square.charCodeAt(0)) === 2))) {
      add('opposition', 'Direct opposition',
        'The kings face each other with one square between them. Useful pawn moves may change who has to yield.', [king.square, enemyKing.square]);
    }
    if (bishops.length === 1 && rivals.filter(piece => piece.type === 'b').length === 1 && pieces.every(piece => 'kbp'.includes(piece.type))) {
      const other = rivals.find(piece => piece.type === 'b');
      if ((other.square.charCodeAt(0) + Number(other.square[1])) % 2 !== bishopColors[0]) {
        add('opposite-bishops', 'Opposite-coloured bishops', 'The bishops cover different colours. A pawn advantage alone may not be enough.',
          [bishops[0].square, other.square]);
      }
    }
    return features;
  });
}
