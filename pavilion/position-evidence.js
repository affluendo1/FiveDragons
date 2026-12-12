const sideName = side => side === 'w' ? 'White' : 'Black';
const distance = (a, b) => Math.max(Math.abs(a.charCodeAt(0) - b.charCodeAt(0)), Math.abs(a[1] - b[1]));
const files = 'abcdefgh';
const centre = ['d4', 'e4', 'd5', 'e5'];
const squareColour = square => (square.charCodeAt(0) + Number(square[1])) % 2;

function pawnRun(hand, pawn, king, rival) {
  const forward = pawn.color === 'w' ? 1 : -1;
  const finish = pawn.color === 'w' ? 8 : 1;
  const start = Number(pawn.square[1]);
  const file = pawn.square[0];
  const path = Array.from({ length: Math.abs(finish - start) }, (_, i) => file + (start + forward * (i + 1)));
  if (!path.length || path.includes(king.square) || path.includes(rival.square)) return null;
  if (start === (forward === 1 ? 2 : 7)) path.shift();
  const outside = path.every((square, i) => distance(rival.square, square) > i + Number(hand.turn() === rival.color) + 1);
  return outside ? { promotion: path.at(-1) } : null;
}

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
    for (const piece of own.filter(piece => piece.type === 'n')) {
      const square = piece.square;
      const advanced = color === 'w' ? Number(square[1]) >= 5 : Number(square[1]) <= 4;
      const support = friendly.find(pawn => hand.attackers(square, color).includes(pawn.square));
      const chase = enemy.some(pawn => Math.abs(pawn.square.charCodeAt(0) - square.charCodeAt(0)) === 1 &&
        (pawn.square[1] - square[1]) * step >= 1);
      if (advanced && support && !chase) add('outpost', 'Protected knight outpost',
        'The pawn on ' + support.square + ' supports the knight on ' + square +
          '. No opposing pawn on a neighbouring file can challenge that square by advancing.', [square, support.square]);
    }
    const duo = friendly.flatMap(pawn => {
      if (!'cd'.includes(pawn.square[0])) return [];
      const file = files.indexOf(pawn.square[0]);
      const adjacent = friendly.find(piece => piece.square === files[file + 1] + pawn.square[1]);
      if (!adjacent || occupied.has(files[file - 1]) || occupied.has(files[file + 2]) ||
          enemy.some(piece => [pawn.square[0], adjacent.square[0]].includes(piece.square[0]))) return [];
      return [[pawn, adjacent]];
    }).at(0);
    if (duo) add('hanging-pawns', 'Hanging central pawns',
      'The pawns on ' + duo[0].square + ' and ' + duo[1].square +
        ' are side by side without neighbouring friendly pawns to support them.', duo.map(piece => piece.square));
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
      const forward = square[0] + (Number(square[1]) + step);
      const attacking = hand.attackers(forward, color === 'w' ? 'b' : 'w');
      const enemyHold = enemy.find(piece => attacking.includes(piece.square));
      const neighborsPawns = friendly.filter(other => neighbors.includes(other.square[0]));
      if (enemyHold && !hand.get(forward) && neighborsPawns.length &&
          neighborsPawns.every(other => (other.square[1] - square[1]) * step > 0)) {
        add('backward-pawn', 'Backward pawn on ' + square,
          'The neighbouring friendly pawns are farther forward, and the pawn on ' + enemyHold.square +
            ' controls its advance square ' + forward + '.', [square, forward, enemyHold.square], 'conditional');
      }
      if (!passers.includes(pawn)) continue;
      const blocker = rivals.find(piece => piece.square === forward);
      if (blocker) add('blockade-passer', 'Passed pawn blockaded',
        'The piece on ' + forward + ' stands directly in front of the passed pawn on ' + square + '.', [square, forward]);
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
      if (pieces.length === 3 && enemyKing && king) {
        const race = pawnRun(hand, pawn, king, enemyKing);
        if (race) add('pawn-race', 'King too far from the pawn’s route',
          'If ' + square + ' advances without delay, the king on ' + enemyKing.square +
            ' is too far away to reach any square on its route in time to capture it.',
          [square, race.promotion, enemyKing.square], 'conditional');
      }
    }

    const central = centre.filter(square => hand.isAttacked(square, color));
    if (central.length >= 2) add('central-control', 'Central control',
      names + ' attacks ' + central.join(', ') + '.', central, 'geometric');
    if (king && rivals.some(piece => 'rq'.includes(piece.type))) {
      const forwardRank = Number(king.square[1]) + step;
      const shield = friendly.filter(pawn => Number(pawn.square[1]) === forwardRank &&
        Math.abs(pawn.square.charCodeAt(0) - king.square.charCodeAt(0)) <= 1);
      if (shield.length <= 1 && Number(king.square[1]) === (color === 'w' ? 1 : 8)) {
        add('king-safety', 'Thin pawn cover',
          names + ' has ' + shield.length + ' pawn' + (shield.length === 1 ? '' : 's') +
            ' on the three squares immediately in front of the king. Check which open lines the opposing heavy pieces can use.',
          [king.square, ...shield.map(pawn => pawn.square)], 'geometric');
      }
    }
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
    if (pieces.length <= 7 && enemyKing) {
      for (const rook of rooks) {
        const sameFile = rook.square[0] === enemyKing.square[0];
        const sameRank = rook.square[1] === enemyKing.square[1];
        if (sameFile || sameRank) continue;
        const axis = rook.square[0] + enemyKing.square[1];
        const row = enemyKing.square[0] + rook.square[1];
        const cut = [axis, row].find(square => hand.attackers(square, color).includes(rook.square) && !hand.get(square));
        if (cut && distance(cut, enemyKing.square) === 1) add('rook-cutoff',
          'Rook cuts off a king approach', 'The rook on ' + rook.square + ' controls ' + cut +
            ' next to the opposing king. A later move can change the cutoff.', [rook.square, cut, enemyKing.square], 'geometric');
      }
    }
    if (pieces.length <= 7 && king && enemyKing &&
        ((king.square[0] === enemyKing.square[0] && Math.abs(king.square[1] - enemyKing.square[1]) === 2) ||
          (king.square[1] === enemyKing.square[1] && Math.abs(king.square.charCodeAt(0) - enemyKing.square.charCodeAt(0)) === 2))) {
      add('opposition', 'Direct opposition',
        'The kings face each other with one square between them. Useful pawn moves may change who has to yield.', [king.square, enemyKing.square]);
    }
    if (pieces.length <= 5 && king && enemyKing) {
      const dx = Math.abs(king.square.charCodeAt(0) - enemyKing.square.charCodeAt(0));
      const dy = Math.abs(king.square[1] - enemyKing.square[1]);
      if ((!dx && dy >= 4 && dy % 2 === 0) || (!dy && dx >= 4 && dx % 2 === 0)) {
        const file = files.indexOf(king.square[0]), rank = Number(king.square[1]);
        const df = Math.sign(files.indexOf(enemyKing.square[0]) - file);
        const dr = Math.sign(Number(enemyKing.square[1]) - rank);
        const middle = Array.from({ length: Math.max(dx, dy) - 1 }, (_, i) => files[file + df * (i + 1)] + (rank + dr * (i + 1)));
        if (middle.every(square => !hand.get(square))) add('distant-opposition', 'Distant opposition geometry',
          'The kings face each other with ' + middle.length + ' empty squares between them. Pawn moves can change who has to yield.',
          [king.square, enemyKing.square], 'geometric');
      }
    }
    if (pieces.length === 4 && bishops.length === 1 && friendly.length === 1 && rivals.length === 1) {
      const pawn = friendly[0];
      const corner = pawn.square[0] + (color === 'w' ? '8' : '1');
      if ('ah'.includes(pawn.square[0]) && enemyKing?.square === corner && bishopColors[0] !== squareColour(corner)) {
        add('wrong-bishop-rook-pawn', 'Wrong-coloured bishop and rook pawn',
          'The defending king already occupies the promotion corner, which the bishop can never attack.',
          [enemyKing.square, pawn.square, bishops[0].square]);
      }
    }
    if (friendly.length >= 3) {
      for (const bishop of bishops) {
        const blocked = friendly.filter(pawn => squareColour(pawn.square) === squareColour(bishop.square) &&
          centre.includes(pawn.square) && hand.get(pawn.square[0] + (Number(pawn.square[1]) + step)));
        const near = friendly.find(pawn => squareColour(pawn.square) === squareColour(bishop.square) &&
          Math.abs(pawn.square.charCodeAt(0) - bishop.square.charCodeAt(0)) === 1 &&
          Number(pawn.square[1]) - Number(bishop.square[1]) === step);
        if (near && blocked.length) add('weak-bishop', 'Bishop restricted by its pawns',
          'The pawn on ' + near.square + ' blocks one of the bishop’s forward diagonals, and the pawn on ' +
            blocked[0].square + ' is fixed for now on the same colour.',
          [bishop.square, near.square, blocked[0].square], 'geometric');
      }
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
