import { matingGeometry } from './mating-geometry.js';
import { Chess } from 'chess.js';
import { readTile, tileCode } from './hand.js';
import { captureValue, exposedTile } from './tile-ledger.js';

const value = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 20 };
const names = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const slide = 'brq';
const opposite = side => side === 'w' ? 'b' : 'w';
const boardPieces = hand => hand.board().flat().filter(Boolean);
const takenOn = move => move.isEnPassant() ? move.to[0] + move.from[1] : move.to;
const grouped = new Intl.ListFormat('en', { type: 'conjunction' });
export const describePiece = piece => 'the ' + names[piece.type] + ' on ' + piece.square;

function ray(from, through, hand) {
  const dx = Math.sign(through.charCodeAt(0) - from.charCodeAt(0));
  const dy = Math.sign(through[1] - from[1]);
  for (let x = through.charCodeAt(0) + dx, y = Number(through[1]) + dy;
    x >= 97 && x <= 104 && y >= 1 && y <= 8; x += dx, y += dy) {
    const square = String.fromCharCode(x) + y;
    const piece = hand.get(square);
    if (piece) return { ...piece, square };
  }
  return null;
}

function between(from, to, point) {
  const dx = to.charCodeAt(0) - from.charCodeAt(0);
  const dy = Number(to[1]) - Number(from[1]);
  const x = point.charCodeAt(0) - from.charCodeAt(0);
  const y = Number(point[1]) - Number(from[1]);
  return dx * y === dy * x && x * dx + y * dy > 0 && x * dx + y * dy < dx * dx + dy * dy;
}

const pieceAt = (hand, square) => {
  const piece = hand.get(square);
  return piece && { ...piece, square };
};

function linePiece(piece, from, to) {
  if (!piece || !slide.includes(piece.type)) return false;
  const dx = Math.abs(from.charCodeAt(0) - to.charCodeAt(0));
  const dy = Math.abs(from[1] - to[1]);
  return dx === dy ? piece.type !== 'r' : (!dx || !dy) && piece.type !== 'b';
}

const rawScore = score => score?.type === 'cp' ? score.value : score?.type === 'mate' ?
  Math.sign(score.value || -1) * (10000 - Math.abs(score.value)) : null;

function forkReplyCheck(move, targets, defences) {
  if (!defences.length || defences.length > 8) return { checked: 0, outcomes: [] };
  const squares = new Set(targets.filter(target => target.type !== 'k').map(target => target.square));
  const outcomes = [];
  for (const defence of defences) {
    const position = new Chess(defence.after);
    const captures = position.moves({ square: move.to, verbose: true })
      .filter(capture => capture.captured && squares.has(takenOn(capture)));
    const profitable = captures.find(capture => {
      const recapture = new Chess(capture.after).moves({ verbose: true })
        .some(reply => reply.captured && takenOn(reply) === capture.to);
      return captureValue(capture) - (recapture ? value[capture.promotion ?? capture.piece] : 0) - captureValue(defence) > 0;
    });
    outcomes.push({ defence: defence.san, capture: profitable?.san, code: tileCode(defence) });
  }
  return { checked: defences.length, outcomes };
}

export function inspectMove(move, before = new Chess(move.before), after = new Chess(move.after)) {
  const findings = [];
  const own = move.color;
  const enemy = opposite(own);
  const pieces = boardPieces(after);
  const attackers = pieces.filter(piece => piece.color === own);
  const targets = pieces.filter(piece => piece.color === enemy);
  const king = targets.find(piece => piece.type === 'k');
  const moved = attackers.find(piece => piece.square === move.to);
  const castle = move.isKingsideCastle() || move.isQueensideCastle();
  const add = (id, headline, explanation, attack = [], target = [], extra = {}) => findings.push({
    id, headline, explanation, attackers: attack, targets: target,
    squares: [...new Set([...attack, ...target].map(piece => piece.square))], status: 'geometric', ...extra,
  });
  const checks = after.attackers(king.square, own).map(square => attackers.find(piece => piece.square === square));
  if (after.inCheck()) {
    const double = checks.length > 1;
    const mate = after.isCheckmate();
    const home = king.color === 'w' ? '1' : '8';
    const behind = king.color === 'w' ? 2 : 7;
    const nearby = [-1, 0, 1].map(delta => king.square.charCodeAt(0) + delta)
      .filter(file => file >= 97 && file <= 104).map(file => String.fromCharCode(file) + behind);
    const backRank = mate && king.square[1] === home && checks.some(piece => 'rq'.includes(piece.type) &&
      piece.square[1] === home) && nearby.every(square => after.get(square)?.color === king.color);
    const neighbors = pieces.filter(piece => piece.square !== king.square &&
      Math.max(Math.abs(piece.square.charCodeAt(0) - king.square.charCodeAt(0)), Math.abs(piece.square[1] - king.square[1])) === 1);
    const availableNeighbors = (king.square[0] === 'a' || king.square[0] === 'h' ? 2 : 3) *
      (king.square[1] === '1' || king.square[1] === '8' ? 2 : 3) - 1;
    const smothered = mate && checks.length === 1 && checks[0].type === 'n' &&
      neighbors.length === availableNeighbors && neighbors.every(piece => piece.color === king.color);
    const named = mate && matingGeometry(after, king, checks, pieces);
    if (named) add(named.id, named.name, named.text, [...checks, ...named.support], [king], {
      status: 'verified', squares: [king.square, ...checks.map(piece => piece.square),
        ...named.support.map(piece => piece.square), ...named.squares],
    });
    else if (mate) add(backRank ? 'back-rank-mate' : smothered ? 'smothered-mate' : 'checkmate',
      backRank ? 'Back-rank checkmate' : smothered ? 'Smothered checkmate' : 'Checkmate',
      backRank ? 'The king’s own pieces block its escape off the back rank.' :
        smothered ? 'The king is surrounded by its own pieces and cannot escape the knight’s check.' :
          'The king has no legal way out of check.', checks, [king], { status: 'verified' });
    if (mate && move.promotion && move.promotion !== 'q') add('underpromotion-mate', 'Underpromotion mate',
      'Promoting to a ' + names[move.promotion] + ' delivers checkmate.', [moved], [king], { status: 'verified' });
    if (double || !mate) add(double ? 'double-check' : 'check', double ? 'Double check' : 'Check',
      double ? 'Two pieces check the king at once, so it has to move.' :
        'The reply has to get the king out of check.', checks, [king], { status: 'legal' });
  }
  const threats = targets.filter(piece => after.attackers(piece.square, own).includes(move.to));
  const fork = threats.filter(piece => piece.type === 'k' ||
    value[piece.type] >= (moved.type === 'k' ? 1 : value[moved.type]) ||
    (piece.type !== 'p' && !after.isAttacked(piece.square, enemy)));
  if (fork.length >= 2 && fork.some(piece => !before.attackers(piece.square, own).includes(move.from))) {
    const royal = fork.some(piece => piece.type === 'k') && fork.some(piece => piece.type === 'q');
    add('fork', royal ? 'Royal fork' : names[moved.type][0].toUpperCase() + names[moved.type].slice(1) + ' fork',
      'The ' + names[moved.type] + ' on ' + moved.square + ' attacks ' + grouped.format(fork.map(describePiece)) + '.',
      [moved], fork, { subtype: royal && fork.length > 2 ? 'family' : royal ? 'royal' : fork.length > 2 ? 'multiple' : moved.type });
  }
  for (const target of targets) {
    const active = after.attackers(target.square, own);
    const prior = before.attackers(target.square, own);
    for (const square of active) {
      const attacker = after.get(square);
      if (!slide.includes(attacker.type) || prior.includes(square) || square === move.to ||
          (castle && before.get(square)?.type !== 'r') || (target.type !== 'k' && value[target.type] < 3)) continue;
      add(target.type === 'k' ? 'discovered-check' : 'discovered-attack',
        target.type === 'k' ? 'Discovered check' : 'Discovered attack',
        'The move opens the ' + names[attacker.type] + '’s line from ' + square + ' to ' + describePiece(target) + '.',
        [{ ...attacker, square }], [target], { subtype: move.isEnPassant() ? 'en-passant' : undefined });
    }
  }
  if (slide.includes(moved.type)) {
    for (const front of threats) {
      const back = ray(move.to, front.square, after);
      if (!back || back.color !== enemy || front.type === 'k' && value[back.type] < 3) continue;
      if (back.type === 'k' || value[back.type] > value[front.type]) {
        const absolute = back.type === 'k';
        add('pin', absolute ? 'Pin to the king' : 'Relative pin',
          describePiece(front).replace(/^the /, 'The ') + ' is in front of ' + describePiece(back) +
            (absolute ? ' and cannot move off that line without exposing its king.' : '. Moving it could expose the piece behind it.'),
          [moved], [front, back], { subtype: absolute ? 'absolute' : 'relative', status: absolute ? 'legal' : 'geometric' });
      } else if (value[front.type] > value[back.type] && value[back.type] >= 3) {
        add('skewer', 'Skewer', describePiece(front).replace(/^the /, 'The ') + ' is attacked in front of ' +
          describePiece(back) + '. If it moves away, the piece behind it is exposed.', [moved], [front, back]);
      }
    }
  }
  if (slide.includes(moved.type)) {
    const allies = attackers.filter(piece => piece.square !== move.to &&
      after.attackers(piece.square, own).includes(move.to) &&
      linePiece(piece, piece.square, move.to) && linePiece(moved, move.to, piece.square));
    const battery = allies.find(piece => {
      const target = ray(piece.square, move.to, after);
      return target?.color === enemy && value[target.type] >= 3;
    });
    if (battery) {
      const target = ray(battery.square, move.to, after);
      add('battery', 'Pieces lined up', describePiece(battery).replace(/^the /, 'The ') + ' backs up ' +
        describePiece(moved) + ' on the line towards ' + describePiece(target) + '.', [battery, moved], [target]);
    }
    for (const front of threats) {
      const back = ray(move.to, front.square, after);
      if (!back || back.color !== enemy || back.type === 'k' || value[back.type] < 3) continue;
      if (!findings.some(item => ['pin', 'skewer'].includes(item.id) && item.targets.includes(front))) {
        add('x-ray', 'Pressure through a piece', describePiece(front).replace(/^the /, 'The ') +
          ' sits between ' + describePiece(moved) + ' and ' + describePiece(back) + '.', [moved], [front, back]);
      }
    }
  }
  for (const pin of findings.filter(item => item.id === 'pin')) {
    const [target, back] = pin.targets;
    const second = after.attackers(target.square, own).find(square => {
      if (square === move.to || !linePiece(after.get(square), square, target.square)) return false;
      const rear = ray(square, target.square, after);
      return rear?.color === enemy && value[rear.type] > value[target.type] &&
        !between(move.to, back.square, square) && !between(square, target.square, move.to);
    });
    if (second) add('cross-pin', 'Two pins on one piece',
      describePiece(target).replace(/^the /, 'The ') + ' shields threats on two crossing lines.',
      [moved, pieceAt(after, second)], [target, back]);
  }
  const doubleThreats = findings.filter(item => item.id === 'discovered-attack');
  const otherTarget = threats.find(target => value[target.type] >= 3 && !before.attackers(target.square, own).includes(move.from) &&
    !doubleThreats.some(item => item.targets[0].square === target.square));
  if (doubleThreats.length && otherTarget) {
    const discovery = doubleThreats[0];
    add('two-piece-double-threat', 'Two pieces, two threats',
      describePiece(moved).replace(/^the /, 'The ') + ' attacks ' + describePiece(otherTarget) +
      ', while ' + describePiece(discovery.attackers[0]) + ' attacks ' + describePiece(discovery.targets[0]) + '.',
      [moved, discovery.attackers[0]], [otherTarget, ...discovery.targets]);
  }
  if (move.promotion) add('promotion', move.promotion === 'q' ? 'Promotion' : 'Underpromotion',
    'The pawn becomes a ' + names[move.promotion] + '.', [moved], [], { status: 'legal', subtype: move.promotion });
  if (move.isEnPassant()) add('en-passant', 'En passant', 'The capture clears the pawn from ' + takenOn(move) +
    ' while the capturing pawn goes to ' + move.to + '.', [moved], [], { status: 'legal' });
  if (!after.inCheck() && (after.isStalemate() || after.isInsufficientMaterial())) {
    const stalemate = after.isStalemate();
    add(stalemate ? 'stalemate' : 'insufficient-material', stalemate ? 'Stalemate' : 'Insufficient material',
      stalemate ? 'The side to move has no legal moves and is outside check.' : 'Neither side has enough material to give checkmate.',
      [], [], { status: 'verified' });
  }
  return findings;
}

function pvLimit(codes, root) {
  let tactical = 0;
  let complete = false;
  for (const code of codes.slice(0, 16)) {
    let move;
    try { move = root.move(readTile(code)); } catch { break; }
    if (move.captured || /[+#]$/.test(move.san) || move.promotion) tactical++;
    else tactical = Math.max(0, tactical - 1);
    if (move.san.endsWith('#')) complete = true;
  }
  return complete || tactical >= 5 ? 16 : tactical >= 2 ? 10 : 6;
}

function linkSteps(steps, start) {
  for (const [index, step] of steps.entries()) {
    if (index < start) continue;
    const { move } = step;
    const prior = steps[index - 1];
    const reply = steps[index + 1];
    const next = steps[index + 2];
    const add = (id, headline, explanation, squares) => step.findings.push({
      id, headline, explanation, squares, attackers: [], targets: [], status: 'conditional',
    });
    if (prior?.move.captured && next?.move.captured && next.capturedSquare === prior.move.to &&
        move.to !== prior.move.to && (move.captured || move.san.endsWith('+'))) {
      const before = new Chess(move.before);
      if (before.moves({ verbose: true }).some(candidate => candidate.captured && takenOn(candidate) === prior.move.to)) {
        const check = move.san.endsWith('+');
        add(check ? 'zwischencheck' : 'zwischenzug', check ? 'Intermediate check' : 'Intermediate capture',
          'A recapture was available. ' + move.san + (check ? ' gives check' : ' captures elsewhere') +
          ' first, then ' + next.move.san + ' makes the delayed recapture after ' + reply.move.san + '.',
          [move.to, next.capturedSquare]);
      }
    }
    if (prior?.move.san.endsWith('+') && move.san.endsWith('+')) {
      add('countercheck', 'Countercheck', move.san + ' gets out of check and gives check in return.', [move.to]);
    }
    if (next && next.move.to === move.from && !move.captured && !reply.move.captured && index >= start) {
      const before = new Chess(move.before);
      const after = new Chess(move.after);
      const same = before.get(next.move.from);
      if (same?.type === next.move.piece && same.color === move.color && !after.get(move.from)) {
        add('square-clearance', 'Square cleared', move.san + ' frees ' + move.from + ' for ' + next.move.san +
          ' in this continuation.', [move.from, next.move.from]);
      }
    }
    if (next?.move.captured && reply) {
      const before = new Chess(move.before);
      const afterReply = new Chess(reply.move.after);
      const target = next.capturedSquare;
      const guard = reply.move.from;
      const opponent = reply.move.color;
      const stillThere = before.get(target)?.color === opponent && new Chess(move.after).get(guard)?.color === opponent;
      if (stillThere && guard !== target && target !== reply.move.to && (reply.move.captured || move.san.endsWith('+')) &&
          before.attackers(target, opponent).includes(guard) && !afterReply.attackers(target, opponent).includes(reply.move.to)) {
        const overloaded = reply.move.captured && reply.move.to === move.to && move.captured &&
          before.attackers(move.to, opponent).length === 1 && before.attackers(target, opponent).length === 1;
        add(overloaded ? 'overloading' : 'deflection', overloaded ? 'Defender pulled between two captures' : 'Defender drawn away',
          reply.move.san + ' moves the defender away from ' + target + ', and ' + next.move.san +
          ' captures there in the shown line.', [guard, reply.move.to, target]);
      }
      if (!move.captured && !reply.move.captured && target !== move.to && before.get(target)?.color === opponent) {
        const interposed = before.attackers(target, opponent).find(square =>
          linePiece(before.get(square), square, target) && between(square, target, move.to) &&
          !afterReply.attackers(target, opponent).includes(square) && afterReply.get(move.to)?.color === move.color);
        if (interposed) add('interference', 'Defensive line blocked', move.san + ' cuts off the defender on ' +
          interposed + ' from ' + target + '. ' + next.move.san + ' takes on that square in the illustrated line.',
          [interposed, move.to, target]);
      }
    }
    if (move.captured && next?.move.captured && next.capturedSquare !== step.capturedSquare) {
      const before = new Chess(move.before);
      const after = new Chess(move.after);
      const victim = next.capturedSquare;
      const removed = before.get(step.capturedSquare);
      if (removed && before.attackers(victim, opposite(move.color)).includes(step.capturedSquare) &&
          !after.attackers(victim, opposite(move.color)).includes(step.capturedSquare)) {
        add('remove-defender', 'Remove a defender', move.san + ' takes a ' + names[removed.type] + ' that guarded ' + victim +
          '. After ' + reply.move.san + ', ' + next.move.san + ' captures on that square in the shown line.', [step.capturedSquare, victim]);
      }
    }
  }
}

export function inspectLine(fen, line, { trigger = 0, source = 'engine' } = {}) {
  const pv = line?.pv;
  if (!pv?.length) return null;
  const hand = new Chess(fen);
  const limit = pvLimit(pv, new Chess(fen));
  const steps = [];
  const side = trigger % 2 ? opposite(hand.turn()) : hand.turn();
  let balance = 0;
  for (const code of pv.slice(0, limit)) {
    let move;
    try { move = hand.move(readTile(code)); } catch { break; }
    const findings = steps.length < trigger ? [] : inspectMove(move, new Chess(move.before), hand);
    balance += (move.color === side ? 1 : -1) * captureValue(move);
    steps.push({ move, code: tileCode(move), findings, balance, capturedSquare: move.captured ? takenOn(move) : null });
    if (move.san.endsWith('#')) break;
  }
  linkSteps(steps, trigger);
  const start = steps[trigger];
  if (!start) return null;
  const initial = start.move;
  const startBalance = steps[trigger - 1]?.balance ?? 0;
  const moves = steps.slice(trigger);
  const [first, reply, response] = moves;
  const final = moves.at(-1);
  const opponent = new Chess(initial.after);
  const defences = opponent.moves({ verbose: true });
  const accepting = reply?.move;
  const recovery = moves.slice(2).find(step => step.move.color === side && (step.move.captured || step.move.promotion) &&
    (step.capturedSquare !== reply?.capturedSquare || step !== response) && step.balance >= first.balance);
  const captured = accepting?.captured && takenOn(accepting);
  const newlyOffered = captured && exposedTile(new Chess(initial.before), opponent, initial, captured);
  const sacrifice = newlyOffered && captureValue(accepting) > captureValue(initial) &&
    !(response?.move.captured && response.capturedSquare === takenOn(accepting) &&
      captureValue(response.move) >= captureValue(accepting) - captureValue(initial));
  if (sacrifice) first.findings.unshift({
    id: 'sacrifice', headline: recovery ? 'Temporary ' + names[accepting.captured] + ' offer' : 'Material offer',
    explanation: 'If ' + accepting.san + ' takes the ' + names[accepting.captured] +
      (recovery ? ', ' + recovery.move.san + ' restores the material balance on ' + (recovery.capturedSquare ?? recovery.move.to) + '.'
        : ', the ' + names[accepting.captured] + ' is given up in this line.'),
    subtype: recovery ? 'temporary' : accepting.captured === 'r' ? 'rook' : names[accepting.captured],
    status: source === 'game' ? 'verified' : 'conditional', attackers: [],
    targets: [{ type: accepting.captured, square: captured, color: side }],
    squares: [captured, ...(recovery ? [recovery.capturedSquare ?? recovery.move.to] : [])],
  });
  const stage = move => move.findings.filter(finding => finding.id !== 'check');
  const playedPin = first.findings.find(item => item.id === 'pin' && item.subtype === 'absolute');
  if (playedPin && accepting?.color !== side && response?.move.captured &&
      playedPin.targets[0].square && new Chess(response.move.after).get(playedPin.targets[0].square)) {
    const pinned = playedPin.targets[0];
    const capturedOn = response.capturedSquare;
    const afterCapture = new Chess(response.move.after);
    if (afterCapture.attackers(capturedOn, opposite(side)).includes(pinned.square) &&
        !afterCapture.moves({ square: pinned.square, verbose: true }).some(move => move.to === capturedOn)) {
      response.findings.push({ id: 'pinned-defender', headline: 'The pinned piece cannot recapture',
        explanation: describePiece(pinned).replace(/^the /, 'The ') +
          ' attacks ' + capturedOn + ' geometrically but cannot legally recapture there in this position.',
        status: 'legal', targets: [pinned], attackers: [], squares: [pinned.square, capturedOn] });
    }
  }
  const motifs = moves.flatMap((step, index) => step.move.color === side ?
    stage(step).map(finding => ({ ...finding, step: index + trigger })) : []);
  const relevance = { sacrifice: 12, 'checkmate': 11, 'smothered-mate': 11, 'back-rank-mate': 11, 'double-check': 10,
    'discovered-check': 9, 'discovered-attack': 8, 'remove-defender': 7, 'zwischencheck': 7, 'promotion': 7, fork: 6 };
  const rank = motif => relevance[motif.id] ?? (motif.status === 'verified' && motif.id.endsWith('-mate') ? 11 : 2);
  const rootMotifs = motifs.filter(finding => finding.step === trigger).sort((a, b) => rank(b) - rank(a));
  const mate = final.move.color === side && final.move.san.endsWith('#');
  const gain = final.balance - startBalance;
  const unbounded = !line.bound && !line.score?.bound;
  const engineMate = unbounded && line.score?.type === 'mate' && (trigger ? line.score.value < 0 : line.score.value > 0);
  const conditional = source !== 'game' && (trigger > 0 || moves.length > 1 && !engineMate);
  const fork = rootMotifs.find(motif => motif.id === 'fork');
  const forkProof = fork && line.depth >= 10 && forkReplyCheck(initial, fork.targets, defences);
  if (forkProof?.checked) {
    const escapes = forkProof.outcomes.filter(outcome => !outcome.capture);
    const all = !escapes.length;
    const original = first.findings.find(motif => motif.id === 'fork');
    const explanation = all ? ' Every legal reply allows a profitable immediate capture of a fork target, even after an immediate recapture.' :
      ' After ' + escapes[0].defence + ', there is no immediate profitable capture of those targets.';
    for (const motif of [fork, original]) {
      motif.status = all ? 'forced' : 'conditional';
      motif.explanation += explanation;
    }
  }
  const status = source === 'game' || initial.san.endsWith('#') ? 'verified' :
    engineMate && line.depth >= 10 ? (trigger ? 'conditional' : 'engine-supported') :
      conditional ? 'conditional' : unbounded && line.depth >= 8 ? 'engine-supported' : 'unresolved';
  return {
    id: steps.slice(0, trigger + 1).map(step => step.code).join(' '),
    source, trigger, position: initial.before, result: final.move.after, move: initial,
    beneficiary: side, disadvantaged: opposite(side), motifs, rootMotifs, steps,
    continuation: steps.map(step => step.code), status, lifecycle: source === 'game' ? 'executed' : trigger ? 'allowed' : 'available',
    engine: { depth: line.depth ?? 0, score: line.score ?? null },
    forkProof, defenceCount: defences.length, defences: defences.map(move => ({ code: tileCode(move), san: move.san })),
    material: { balance: gain, commitment: sacrifice ? captureValue(accepting) - captureValue(initial) : 0,
      recovery: recovery?.move.san, recoverySquare: recovery && (recovery.capturedSquare ?? recovery.move.to), delayed: recovery && recovery !== response },
    gainsMaterial: gain >= 2, mate, engineMate, refuted: rawScore(line.score) < -100 && !trigger,
  };
}

export function tacticalEpisodes(fen, lines, replies = [], branches = []) {
  const best = rawScore(lines[0]?.score);
  const candidates = [...lines.slice(0, 4).filter(line => line.depth >= 6 &&
    (best === null || best - rawScore(line.score) <= 140)).map(line => [line, 0]),
    ...branches.slice(0, 2).map(line => [line, 0]),
    ...replies.slice(0, 3).map(({ code, entry }) => [{ ...entry,
      score: { ...entry.score, value: -entry.score.value }, pv: [code, ...entry.pv] }, 1])];
  const episodes = new Map();
  for (const [line, trigger] of candidates) {
    const episode = inspectLine(fen, line, { trigger });
    if (!episode || !(episode.engineMate || episode.mate || episode.gainsMaterial ||
      episode.rootMotifs.some(motif => ['fork', 'pin', 'skewer', 'discovered-attack', 'discovered-check', 'sacrifice', 'promotion', 'stalemate', 'double-check', 'zwischencheck', 'zwischenzug', 'remove-defender', 'overloading',
        'deflection', 'interference', 'square-clearance', 'cross-pin'].includes(motif.id)))) continue;
    if (episode.refuted) continue;
    const rank = 12 * Number(episode.engineMate || episode.mate) + 5 * Number(episode.gainsMaterial) +
      4 * Number(episode.material.commitment > 0) + 2 * Number(trigger) + Math.min(4, episode.rootMotifs.length);
    const previous = episodes.get(episode.id);
    if (previous?.continuation.join() === episode.continuation.join()) continue;
    if (!previous || previous.rank < rank) {
      const { alternatives = [], ...prior } = previous ?? {};
      episodes.set(episode.id, { ...episode, rank, alternatives: previous ? [prior, ...alternatives].slice(0, 3) : [] });
    } else if (!previous.alternatives.some(item => item.continuation.join() === episode.continuation.join())) {
      previous.alternatives = [...previous.alternatives, { ...episode, rank }].slice(0, 3);
    }
  }
  return [...episodes.values()].sort((a, b) => b.rank - a.rank);
}

export function reviewEpisodes(entry, move, playedMoves = []) {
  if (!move) return [];
  const code = tileCode(move);
  const actual = [code, ...playedMoves.slice(0, 5).map(tileCode)];
  const candidate = entry?.played;
  const evidence = [];
  if (!(entry?.played?.depth >= 10) && !move.san.endsWith('#')) return [];
  const played = inspectLine(move.before, candidate?.pv[0] === code ? candidate : { pv: [code] });
  const isConcrete = episode => episode && (episode.engineMate || episode.material.commitment ||
    episode.gainsMaterial && episode.rootMotifs.length);
  if (isConcrete(played) && (played.engine.depth >= 10 || played.mate) && !played.refuted &&
      (entry?.pointLoss ?? 0) <= .07) evidence.push({ ...played, lifecycle: 'created' });
  if (actual.length >= 3 && played?.rootMotifs.length) {
    const confirmed = inspectLine(move.before, { pv: actual }, { source: 'game' });
    if (confirmed?.material.commitment && confirmed.material.recovery) evidence.push(confirmed);
  }
  const runner = entry?.runnerUp;
  if (played && entry.label === 'Great' && runner?.depth >= 12 && runner.score?.type === 'mate' &&
      runner.score.value < 0 && !(entry.played?.score?.type === 'mate' && entry.played.score.value < 0)) {
    const danger = inspectLine(move.before, runner, { trigger: 1 });
    if (danger?.engineMate) evidence.push({ ...danger, avoidedMove: danger.move.san, move, beneficiary: move.color, disadvantaged: opposite(move.color), lifecycle: 'prevented' });
  }
  if (entry?.played?.depth >= 10 && entry.best?.depth >= 10 && entry.best.pv[0] !== code &&
      (entry.pointLoss ?? 0) >= .12) {
    const best = inspectLine(move.before, entry.best);
    if (isConcrete(best)) evidence.push({ ...best, lifecycle: 'missed' });
    const allowed = inspectLine(move.before, entry.played, { trigger: 1 });
    const newMate = allowed?.engineMate && !(entry.best.score.type === 'mate' && entry.best.score.value < 0);
    const material = allowed?.gainsMaterial && allowed.rootMotifs.length &&
      allowed.material.balance + (best?.material.balance ?? 0) >= 2;
    if (newMate || material) evidence.push(allowed);
    if (material && played?.rootMotifs.some(item => ['fork', 'sacrifice', 'skewer', 'discovered-attack'].includes(item.id))) {
      evidence.push({ ...played, lifecycle: 'refuted' });
    }
  }
  return evidence;
}
