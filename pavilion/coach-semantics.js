import { captureSquare } from './coach-board.js';
import { Chess } from 'chess.js';
import { investment, decisionProof, escapeContrast, legalLine, reliable } from './decision-proof.js';
import { positionalWitness } from './coach-positional-evidence.js';
import { inspectMove } from './chess-evidence.js';
import { tileWorth } from './seats-bar.js';

const roles = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const names = { w: 'White', b: 'Black' };
const adverse = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);
const other = color => color === 'w' ? 'b' : 'w';
const named = (role, color) => ({ role, color });
const localWitnesses = new WeakMap();
const matingWitnesses = new WeakMap();
const decisionWitnesses = new WeakMap();

function replay(fen, code) {
  if (!fen || !code) return null;
  try {
    const board = new Chess(fen);
    return { board, played: board.move(code) };
  } catch {
    return null;
  }
}

function attacked(before, after, move) {
  return after.board().flat().filter(piece => piece && piece.color !== move.color &&
    'nbrq'.includes(piece.type) && after.attackers(piece.square, move.color).includes(move.to) &&
    !before.attackers(piece.square, move.color).includes(move.from));
}

// Exact post-move queen geometry, with the mover's identity carried from
// its old square. This proves attacks, not profitable or forced captures.
function newQueenPressure(before, after, move) {
  const candidates = after.board().flat().filter(piece => piece?.color === other(move.color) && piece.type === 'q')
    .map(target => {
      const prior = before.get(target.square);
      if (prior?.color !== target.color || prior.type !== 'q') return null;
      const previous = new Set(before.attackers(target.square, move.color)
        .map(square => square === move.from ? move.to : square));
      const attackers = after.attackers(target.square, move.color)
        .filter(square => !previous.has(square))
        .map(square => ({ square, role: after.get(square).type, color: move.color,
          relation: square === move.to ? 'direct' : 'discovered' }));
      return { scope: 'geometric', target: { square: target.square, role: 'q', color: target.color }, attackers };
    }).filter(pressure => pressure?.attackers.length);
  // Without a uniquely identified target the square-free phrase is ambiguous.
  return candidates.length === 1 ? candidates[0] : null;
}

function abandonedDefender(before, after, move) {
  const enemy = other(move.color);
  const capturedValue = tileWorth[move.captured] ?? 0;
  const targets = after.board().flat().filter(piece => piece?.color === move.color && 'nbrq'.includes(piece.type) &&
    piece.square !== move.to && tileWorth[piece.type] > capturedValue);
  for (const target of targets.sort((a, b) => tileWorth[b.type] - tileWorth[a.type])) {
    const previousGuards = before.attackers(target.square, move.color);
    if (previousGuards.length !== 1 || previousGuards[0] !== move.from || after.isAttacked(target.square, move.color))
      continue;
    const capture = after.attackers(target.square, enemy).map(square =>
      after.moves({ square, verbose: true }).find(reply => reply.to === target.square && reply.captured === target.type)).find(Boolean);
    if (capture) return { target: named(target.type, move.color), capturer: named(capture.piece, enemy),
      defender: named(move.piece, move.color), targetSquare: target.square, reply: capture.lan };
  }
  return null;
}

function newlyExposedPiece(before, after, move) {
  if (move.captured || move.promotion || after.isCheck() || !['n', 'b', 'r', 'q'].includes(move.piece)) return null;
  const enemy = other(move.color);
  if (before.isAttacked(move.from, enemy)) return null;
  for (const from of after.attackers(move.to, enemy)) {
    const capture = after.moves({ square: from, verbose: true }).find(reply =>
      reply.to === move.to && reply.captured === move.piece && !reply.promotion);
    if (!capture) continue;
    const result = new Chess(capture.after);
    const immediateRecapture = result.attackers(capture.to, move.color).some(square =>
      result.moves({ square, verbose: true }).some(reply => reply.to === capture.to && reply.captured));
    if (!immediateRecapture) return { target: named(move.piece, move.color), taker: named(capture.piece, enemy), reply: capture.lan };
  }
  return null;
}

function persistentQueenAttacks(before, after, move) {
  if (move.piece !== 'b' || move.captured) return null;
  const enemy = other(move.color);
  const queens = after.findPiece({ type: 'q', color: move.color });
  if (queens.length !== 1) return null;
  const queen = queens[0], prior = before.attackers(queen, enemy), current = after.attackers(queen, enemy);
  if (prior.length !== 2 || current.length !== 2 || current.some(square => !prior.includes(square))) return null;
  const rook = after.findPiece({ type: 'r', color: enemy }).find(square =>
    after.attackers(square, move.color).includes(move.to) && !before.attackers(square, move.color).includes(move.from));
  return rook && { queen, attackers: current, rook };
}

function fork(before, continuation) {
  if (!continuation || continuation.played.captured) return null;
  const { board, played } = continuation;
  const hits = attacked(before, board, played);
  // A square-free description must distinguish the targets without guessing.
  if (new Set(hits.map(piece => piece.type)).size < 2) return null;
  return { attacker: named(played.promotion ?? played.piece, played.color), targets: hits.map(piece => ({ ...named(piece.type, piece.color), square: piece.square })) };
}

function fact(kind, scope, actor, branch, basis, fields = {}) {
  return { kind, scope, actor, branch, basis, ...fields };
}

function sampledMate(move, entry) {
  const line = entry?.played;
  if (entry?.provisional || !reliable(line) || line.pv[0] !== move.lan || line.score.type !== 'mate' || !line.score.value) return null;
  const winner = line.score.value > 0 ? move.color : other(move.color);
  const length = Math.abs(line.score.value) * 2 - Number(winner === move.color);
  if (length > 24 || line.pv.length !== length) return null;
  const stamp = [move.before, line.score.value, ...line.pv].join('|');
  const cached = matingWitnesses.get(line);
  if (cached?.stamp === stamp) return cached.witness;
  const board = new Chess(move.before), steps = [];
  try {
    for (const code of line.pv) {
      const played = board.move(code);
      if (played.lan !== code) return null;
      steps.push(played);
    }
  } catch { return null; }
  if (steps[0].after !== move.after || !board.isCheckmate() || winner === board.turn()) return null;
  const start = steps.find(step => step.color === winner && (step.promotion || step.captured || step.san.endsWith('+'))) ?? steps.at(-1);
  const witness = { winner, piece: named(start.promotion ?? start.piece, winner),
    action: start.san.endsWith('#') ? 'mate' : start.promotion ? 'promotion' : start.san.endsWith('+') ? 'check' : 'capture',
    taken: start.captured && named(start.captured, other(winner)), ply: steps.indexOf(start) + 1 };
  matingWitnesses.set(line, { stamp, witness });
  return witness;
}

function pinWitness(root, continuation) {
  const check = inspectMove(continuation.played, root, continuation.board).find(item => item.id === 'pin');
  if (!check) return null;
  return { piece: named(check.attackers[0].type, continuation.played.color),
    target: named(check.targets[0].type, other(continuation.played.color)),
    behind: named(check.targets[1].type, other(continuation.played.color)), absolute: check.subtype === 'absolute' };
}

function comparisonWitness(move, entry, reply) {
  if (!entry?.matched || entry.provisional || entry.move !== move.san || entry.color !== move.color ||
      entry.played?.pv?.[0] !== move.lan || !reliable(entry.best, 10) || !reliable(entry.played, 10) ||
      entry.best.depth !== entry.played.depth || entry.best.rank > 1 ||
      entry.best.pv[0] === move.lan) return null;
  const alternative = replay(move.before, entry.best.pv[0]);
  if (!alternative) return null;
  if (alternative.board.isCheckmate()) return { kind: 'missed-immediate-mate', scope: 'legal', alternative: alternative.played.lan };
  if (adverse.has(entry.label) && entry.playedSource === 'root-search') {
    const { transaction } = decisionProof(move, entry.best, entry.played);
    if (transaction) return {
      kind: 'missed-material', scope: 'conditional', target: named(transaction.target, other(move.color)),
      piece: named(alternative.played.piece, move.color), steps: transaction.steps,
      alternative: alternative.played.lan,
    };
  }
  const contrast = escapeContrast(move, entry.best, entry.played);
  if (contrast && !alternative.board.isAttacked(contrast.alternative.to, contrast.reply.color)) return {
    kind: 'escape-contrast', scope: 'conditional', target: named(contrast.target.type, contrast.reply.color),
    piece: named(contrast.alternative.piece, move.color), alternative: contrast.alternative.lan, reply: contrast.reply.lan,
  };

  const bestScore = entry.best.score, actualScore = entry.played.score;
  if (bestScore.type === 'mate' && actualScore.type === 'mate' &&
      Math.sign(bestScore.value) === Math.sign(actualScore.value) && bestScore.value && actualScore.value &&
      Math.abs(bestScore.value) !== Math.abs(actualScore.value) &&
      legalLine(move.before, entry.best) && legalLine(move.before, entry.played)) return {
    kind: 'mate-distance', scope: 'engine-supported', best: bestScore.value, actual: actualScore.value,
    alternative: alternative.played.lan,
  };

  if (!reply?.played.captured || bestScore.type !== 'cp' || actualScore.type !== 'cp' ||
      bestScore.value - actualScore.value < 35 ||
      tileWorth[reply.played.captured] <= (tileWorth[move.captured] ?? 0) ||
      reply.board.moves({ verbose: true }).some(response => response.to === reply.played.to && response.captured))
    return null;
  const alternativeReply = replay(alternative.played.after, entry.best.pv[1]);
  const bestNet = (tileWorth[alternative.played.captured] ?? 0) - (tileWorth[alternativeReply?.played.captured] ?? 0);
  const playedNet = (tileWorth[move.captured] ?? 0) - tileWorth[reply.played.captured];
  if (!alternativeReply || bestNet <= playedNet || [move, reply.played, alternative.played, alternativeReply.played].some(step => step.promotion))
    return null;
  const victimOrigin = reply.played.to === move.to ? move.from : reply.played.to;
  const savesTarget = alternative.played.from === victimOrigin &&
    !alternative.board.isAttacked(alternative.played.to, reply.played.color);
  return { kind: 'exposed-capture', scope: 'conditional', target: named(reply.played.captured, move.color),
    taker: named(reply.played.piece, reply.played.color), reply: reply.played.lan, alternative: alternative.played.lan,
    savesTarget };
}

export function coachProposition(move, { entry, previous, branch = 'recorded' } = {}) {
  if (!move || typeof move !== 'object') return null;
  const stamp = JSON.stringify([move.before, move.lan, move.after, previous?.before, previous?.lan, branch,
    entry?.move, entry?.color, entry?.label, entry?.investment, entry?.terminal, entry?.matched, entry?.provisional,
    entry?.immediateMate, entry?.opportunity, entry?.playedSource, entry?.constrained, entry?.best, entry?.played]);
  const cached = decisionWitnesses.get(move);
  if (cached?.stamp === stamp) return cached.witness;
  const witness = deriveProposition(move, { entry, previous, branch });
  decisionWitnesses.set(move, { stamp, witness });
  return witness;
}

function deriveProposition(move, { entry, previous, branch }) {
  const actual = replay(move?.before, move?.lan);
  if (!actual || actual.played.after !== move.after) return null;
  const { board: after, played } = actual;
  const { color: actor } = played, opponent = other(actor);
  const basis = { before: played.before, move: played.lan };
  const create = (kind, scope, fields) => fact(kind, scope, actor, branch, basis, fields);

  if (after.isCheckmate()) return create('checkmate', 'verified');
  if ((!entry || entry.terminal === 'stalemate') && after.isStalemate()) return create('stalemate', 'verified');
  if ((played.captured || entry?.terminal === 'insufficient material') && after.isInsufficientMaterial())
    return create('dead-material', 'verified');
  const boundPlayed = entry?.played?.pv?.[0] === played.lan;
  if (boundPlayed && entry.investment === 'forced-king-decoy' && entry.matched && !entry.provisional &&
      investment(move.before, entry.played) === 'forced-king-decoy') {
    const board = new Chess(played.after);
    board.move(entry.played.pv[1]);
    const finish = board.move(entry.played.pv[2]);
    return create('king-decoy', 'verified', { mover: named(played.piece, actor), finish: named(finish.piece, actor) });
  }
  const mate = boundPlayed && replay(played.after, entry.immediateMate);
  if (mate?.board?.isCheckmate()) return create('allows-mate', 'legal', { reply: mate.played.lan });

  const before = new Chess(played.before);
  const isAdverse = adverse.has(entry?.label);
  const reply = isAdverse && boundPlayed ? replay(played.after, entry.played.pv[1]) : null;
  const comparison = (isAdverse || entry?.best?.score?.type === 'mate') && comparisonWitness(played, entry, reply);
  if (comparison && !['exposed-capture', 'mate-distance'].includes(comparison.kind))
    return create(comparison.kind, comparison.scope, comparison);
  const abandoned = abandonedDefender(before, after, played);
  if (abandoned && (!reply?.played.captured || reply.played.lan === abandoned.reply))
    return create('lost-defence', 'geometric', abandoned);
  const persistent = persistentQueenAttacks(before, after, played);
  if (reply?.played.captured) {
    const target = reply.played.to;
    const queenTrade = reply.played.captured === 'q' && reply.played.piece === 'q' &&
      reply.board.moves({ verbose: true }).some(response => response.to === target && response.captured === 'q');
    if (!queenTrade) {
      if (!reply.played.isEnPassant() && target !== played.to && before.attackers(target, actor).includes(played.from) &&
          !after.attackers(target, actor).length) {
        return create('lost-defence', 'geometric', {
          target: named(reply.played.captured, actor), reply: reply.played.lan,
        });
      }
      if (reply.played.captured === 'q') return persistent && target === persistent.queen
        ? create('persistent-queen-attacks', 'geometric', persistent)
        : create('queen-capture-reply', 'conditional', { reply: reply.played.lan });
    }
  }

  if (played.promotion) return create('promotion', 'legal', {
    piece: named(played.promotion, actor), captured: played.captured && named(played.captured, opponent),
    check: after.isCheck(), target: attacked(before, after, played).find(piece => piece.type === 'q') &&
      named('q', opponent),
  });

  if (played.captured === 'q') return create('capture', 'legal', { captured: named('q', opponent) });

  const replyFork = fork(after, reply);
  if (replyFork) return create('possible-fork', 'conditional', { ...replyFork, reply: reply.played.lan });
  if (isAdverse && entry.matched && !entry.provisional && entry.best?.pv?.[0] !== played.lan) {
    const alternative = replay(played.before, entry.best?.pv?.[0]);
    const alternativeFork = fork(before, alternative);
    if (alternativeFork) {
      const preferred = entry.move === played.san && entry.color === actor && entry.constrained === false &&
        entry.playedSource === 'root-search' && reliable(entry.best, 10) && reliable(entry.played, 10) && entry.best.rank === 1 &&
        boundPlayed && entry.best.depth === entry.played.depth && entry.best.score.type === 'cp' &&
        entry.played.score.type === 'cp' && entry.best.score.value - entry.played.score.value >= 50 &&
        legalLine(played.before, entry.best) && legalLine(played.before, entry.played);
      return create('alternative-fork', preferred ? 'engine-supported' : 'conditional',
        { ...alternativeFork, alternative: alternative.played.lan });
    }
    const replyPin = reply && pinWitness(after, reply);
    if (replyPin) return create('reply-pin', 'conditional', { ...replyPin, reply: reply.played.lan });
    const alternativePin = alternative && pinWitness(before, alternative);
    if (alternativePin && reliable(entry.best, 10) && reliable(entry.played, 10) &&
        entry.played.depth === entry.best.depth && boundPlayed)
      return create('alternative-pin', 'conditional', { ...alternativePin, alternative: alternative.played.lan });
  }
  if (comparison) return create(comparison.kind, comparison.scope, comparison);
  if (persistent) return create('persistent-queen-attacks', 'geometric', persistent);
  const matingLine = sampledMate(played, entry);
  if (matingLine) return create('sampled-mate', 'conditional', matingLine);
  const exposed = isAdverse && newlyExposedPiece(before, after, played);
  if (exposed) return create('exposed-capture', 'conditional', exposed);

  if (played.captured) {
    const prior = replay(previous?.before, previous?.lan)?.played;
    const recapture = prior?.captured && prior.after === played.before && prior.to === captureSquare(played) && prior.color === opponent;
    const queenPressure = newQueenPressure(before, after, played);
    const mover = named(played.piece, actor);
    const newTarget = attacked(before, after, played).find(piece => tileWorth[piece.type] > tileWorth[mover.role]);
    return create(recapture ? 'recapture' : 'capture', 'legal', {
      captured: named(played.captured, opponent), mover, check: after.isCheck(),
      ...(newTarget && { target: named(newTarget.type, opponent) }),
      ...(recapture && { priorCapture: named(prior.captured, actor) }),
      queenAttacked: Boolean(queenPressure) || attacked(before, after, played).some(piece => piece.type === 'q'),
      ...(queenPressure && { queenPressure }),
    });
  }
  const actualFork = fork(before, actual);
  if (actualFork) return create('fork', 'geometric', actualFork);
  const only = entry?.label === 'Forced' && before.moves().length === 1;
  if (only && !before.isCheck()) return create('only-move', 'legal', { inCheck: false });
  if (!isAdverse && before.isCheck() && after.isCheck()) return create('countercheck', 'legal', { only });
  if (after.isCheck() && !isAdverse) return create('check', 'legal', { replies: after.moves().length });
  if (isAdverse && !before.isCheck()) return null;
  const stamp = [played.before, played.lan, isAdverse].join('|');
  let cached = localWitnesses.get(move);
  if (cached?.stamp !== stamp) {
    cached = { stamp, positional: positionalWitness(before, after, played, { tacticalOnly: isAdverse }) };
    localWitnesses.set(move, cached);
  }
  const { positional } = cached;
  if (positional && (!isAdverse || before.isCheck() && positional.scope === 'legal'))
    return create(positional.kind, positional.scope, { ...positional, ...(only && { only: true }) });
  if (only) return create('only-move', 'legal', { inCheck: true });
  return null;
}

function subject(color, viewer) {
  return viewer === color ? 'You' : viewer === other(color) ? 'Your opponent' : names[color];
}
const theirSubject = (actor, viewer) => viewer === other(actor) ? 'you' :
  viewer === actor ? 'your opponent' : names[other(actor)];

function ownership(color, viewer, actor) {
  return viewer === color ? 'your' : viewer === other(color) ? 'your opponent’s' :
    actor === color ? 'the' : names[color] + '’s';
}

function noun(piece, viewer, actor) {
  return ownership(piece.color, viewer, actor) + ' ' + roles[piece.role];
}

export const coachPiecePhrase = noun;

function capitalise(phrase) {
  return phrase[0].toUpperCase() + phrase.slice(1);
}

function targets(proposition, viewer) {
  const counts = new Map();
  for (const piece of proposition.targets) counts.set(piece.role, (counts.get(piece.role) ?? 0) + 1);
  const phrases = [...counts].map(([role, count]) => count === 1 ? roles[role] : count + ' ' + roles[role] + 's');
  const list = phrases.length === 2 ? phrases.join(' and ') : phrases.slice(0, -1).join(', ') + ' and ' + phrases.at(-1);
  return ownership(proposition.targets[0].color, viewer, proposition.attacker.color) + ' ' + list;
}

// The editorial exchange may use these fields only on their declared route.
// Technical provenance stays on the proposition, outside the phrase arguments.
export function naturalCoachArguments(proposition, viewer) {
  if (proposition?.kind === 'fork' && proposition.scope === 'geometric' &&
      ['w', 'b'].includes(proposition.actor) && ['w', 'b', 'both'].includes(viewer) &&
      proposition.attacker?.color === proposition.actor && Object.hasOwn(roles, proposition.attacker.role) &&
      Array.isArray(proposition.targets) && proposition.targets.every(piece =>
        piece?.color === other(proposition.actor) && 'nbrq'.includes(piece.role) && typeof piece.role === 'string' && piece.role.length === 1) &&
      new Set(proposition.targets.map(piece => piece.role)).size >= 2) return {
    attacker_np: noun(proposition.attacker, viewer, proposition.actor),
    targets_np: targets(proposition, viewer),
  };
  if (proposition?.kind === 'checkmate' && proposition.scope === 'verified' &&
      ['w', 'b'].includes(proposition.actor) && ['w', 'b', 'both'].includes(viewer)) return {
    current_event_clause: subject(proposition.actor, viewer) +
      (viewer === proposition.actor ? ' delivered checkmate' : ' delivers checkmate'),
  };
  if (['central-control', 'passed-pawn'].includes(proposition?.kind) && proposition.scope === 'geometric' &&
      ['w', 'b'].includes(proposition.actor) && ['w', 'b', 'both'].includes(viewer) &&
      proposition.mover?.color === proposition.actor && Object.hasOwn(roles, proposition.mover.role)) {
    if (proposition.kind === 'central-control' && (!Array.isArray(proposition.squares) ||
        !proposition.occupies && !proposition.squares.length)) return null;
    const text = realiseCoachProposition(proposition, viewer, 'uninterested');
    return { verified_observation_clause: text.slice(0, -1) };
  }
  return null;
}

export function realiseCoachProposition(proposition, viewer, voice) {
  const { kind, actor, captured, queenAttacked, queenPressure, piece, mover, target } = proposition;
  const person = subject(actor, viewer), you = actor === viewer;
  const say = (second, third) => person + ' ' + (you ? second : third);
  const pieceOf = (color, role) => viewer === other(color) ? 'their ' + roles[role] : noun(named(role, color), viewer, color);
  const own = role => pieceOf(actor, role);
  const their = role => noun(named(role, other(actor)), viewer, actor);
  const reference = piece => noun(piece, viewer, actor);
  const short = voice === 'uninterested';
  const dry = voice === 'uninterested-but-interested';
  const warm = voice === 'enthusiastic';
  switch (kind) {
    case 'checkmate': {
      const args = naturalCoachArguments(proposition, viewer);
      return args ? args.current_event_clause + '.' : null;
    }
    case 'king-decoy': return capitalise(own(mover.role)) + ' draws the king into a mating net.';
    case 'allows-mate': return (voice === 'enthusiastic' && you ? 'Oops! ' : '') +
      say('left ', 'leaves ') + own('k') + ' open to immediate checkmate.';
    case 'stalemate': return 'It’s stalemate. The side to move has no legal move, and its king is outside check.';
    case 'dead-material': return 'Neither side has enough material left to give checkmate.';
    case 'missed-immediate-mate': return short ? person + ' missed checkmate in one.' :
      person + ' could have ended the game with checkmate immediately.';
    case 'escape-contrast': return capitalise(reference(proposition.piece)) +
      ' could be taken here. ' + person + ' could have moved it out of danger while attacking ' + reference(target) + '.';
    case 'exposed-capture': return subject(other(actor), viewer) + ' could take ' + reference(target) +
      ' with ' + pieceOf(other(actor), proposition.taker.role) + ' without an immediate recapture.' +
      (!short && proposition.savesTarget ? ' The engine’s preferred move takes that ' + roles[target.role] + ' out of attack.' : '');
    case 'missed-material': {
      const gain = 'a ' + roles[target.role];
      if (proposition.steps === 2) return person + ' could have taken ' + gain + ' without an immediate recapture.';
      if (proposition.steps === 4 && !short) return person + ' could have given check and attacked ' + gain +
        ' with ' + reference(piece) + ' at the same time. In the engine’s line, that piece takes the material.';
      return person + ' could have won ' + gain + ' in the engine’s alternative line.';
    }
    case 'mate-distance': {
      const winning = proposition.best > 0;
      const faster = Math.abs(proposition.best) < Math.abs(proposition.actual);
      const winner = subject(winning ? actor : other(actor), viewer);
      const length = Math.abs(proposition.actual), alternative = Math.abs(proposition.best);
      return winner + (winning && you || !winning && viewer === other(actor) ? ' have' : ' has') +
        ' a mating line in ' + length + (length === 1 ? ' move' : ' moves') + ' here, according to the engine. ' +
        'The alternative ' + (faster ? 'shortens' : 'lengthens') + ' that line to ' + alternative + (alternative === 1 ? ' move.' : ' moves.');
    }
    case 'sampled-mate': {
      if (proposition.action === 'mate') return 'In the engine’s line, ' + reference(piece) + ' delivers checkmate.';
      const action = proposition.action === 'promotion' ? 'promoting to a ' + roles[piece.role] :
        proposition.action === 'check' ? 'giving check with ' + pieceOf(proposition.winner, piece.role) :
          'taking ' + reference(proposition.taken) + ' with ' + pieceOf(proposition.winner, piece.role);
      return subject(proposition.winner, viewer) + (viewer === proposition.winner ? ' deliver' : ' delivers') +
        ' checkmate in the engine’s line after ' + action + '.';
    }
    case 'lost-defence': {
      const action = proposition.defender
        ? say('moved ', 'moves ') + own(proposition.defender.role) + ' away, leaving ' + reference(target) + ' undefended'
        : say('left ', 'leaves ') + reference(target) + ' undefended';
      return action + (short ? '.' : ', so ' + theirSubject(actor, viewer) + ' could take it' +
        (proposition.capturer ? ' with ' + pieceOf(other(actor), proposition.capturer.role) : '') + '.');
    }
    case 'queen-capture-reply': return subject(other(actor), viewer) + ' could take ' + own('q') + ' here.';
    case 'possible-fork':
    case 'alternative-fork': {
      const color = proposition.attacker.color;
      const consequence = ' to attack ' + targets(proposition, viewer) + ' at once.';
      return proposition.scope === 'engine-supported' && !short
        ? 'The engine preferred a ' + roles[proposition.attacker.role] + ' move' + consequence
        : subject(color, viewer) + (kind === 'alternative-fork' ? ' could have used ' : ' could use ') +
          pieceOf(color, proposition.attacker.role) + consequence;
    }
    case 'reply-pin':
    case 'alternative-pin': {
      const action = kind === 'reply-pin' ? ' could reply with ' : ' could have used ';
      if (proposition.absolute) return subject(piece.color, viewer) + action + pieceOf(piece.color, piece.role) +
        ' to pin ' + reference(target) + ' to ' + reference(proposition.behind) + '.';
      return subject(piece.color, viewer) + action + pieceOf(piece.color, piece.role) + ' to line up ' +
        reference(target) + ' in front of ' + reference(proposition.behind) +
        '. Moving the ' + roles[target.role] + ' off the line would expose the piece behind it.';
    }
    case 'fork': {
      const args = naturalCoachArguments(proposition, viewer);
      if (!args) return null;
      const { attacker_np, targets_np } = args;
      const lead = { enthusiastic: 'Nice fork! ', 'uninterested-but-interested': 'Two problems at once. ' }[voice] ?? '';
      return lead + capitalise(attacker_np) + ' attacks ' + targets_np + '.';
    }
    case 'promotion': {
      const action = say('promoted ', 'promotes ') + own('p') + ' to a ' + roles[piece.role];
      if (captured) return action + ', taking ' + reference(captured) + '.' +
        (proposition.check && !short ? ' The new piece gives check.' : '');
      if (proposition.check) return action + ' with check' +
        (target && !short ? ' and an attack on ' + reference(target) + '.' : '.');
      return action + (target && !short ? ' and ' + (you ? 'attacked ' : 'attacks ') + reference(target) : '') + '.';
    }
    case 'capture':
    case 'recapture': {
      const recapture = kind === 'recapture';
      const capture = say(recapture ? 'recaptured ' : 'captured ', recapture ? 'recaptures ' : 'captures ') +
        (recapture && captured.role !== 'p' ? reference(captured) + ' with ' + own(mover.role) :
          'the ' + roles[captured.role]);
      if (voice === 'uninterested') return capture + '.';
      const count = queenPressure?.scope === 'geometric' ? queenPressure.attackers.length : 0;
      if (count >= 2) {
        const attacks = (count === 2 ? 'two' : 'several') + ' new attacks on ' + their('q');
        if (voice === 'uninterested-but-interested') return capture + '. ' + capitalise(attacks) + ', too.';
        return (voice === 'enthusiastic' && (viewer === actor || viewer === 'both') ? 'Nice! ' : '') + capture +
          (you ? ' and created ' : ' and creates ') + attacks + '.';
      }
      if (queenAttacked) return capture + (you ? ' and put ' : ' and puts ') + their('q') + ' under pressure.';
      if (target) return capture + ' and now ' + (you ? 'attack ' : 'attacks ') + reference(target) + ' with ' + own(mover.role) + '.';
      if (proposition.check) return capture + (you ? ' and gave check.' : ' and gives check.');
      return capture + '.';
    }
    case 'only-move': return proposition.inCheck ? 'This was the only legal way out of check.' : 'This was the only legal move.';
    case 'block-check': return say('blocked the check ', 'blocks the check ') + 'from ' + reference(proposition.checker) +
      ' with ' + own(mover.role) + '.' + (proposition.only && !short ? ' It was the only legal reply.' : '');
    case 'king-evades-check': return say('moved ', 'moves ') + own('k') + ' out of check' +
      (proposition.checker && !short ? ' from ' + reference(proposition.checker) : '') + '.' +
      (proposition.only && !short ? ' It was the only legal reply.' : '');
    case 'takes-checker': return say('ended ', 'ends ') + 'the check by capturing ' + reference(captured) + '.';
    case 'countercheck': return say('answered ', 'answers ') + 'the check with a check in return.' +
      (proposition.only && !short ? ' It was the only legal move.' : '');
    case 'retreat-with-attack': return say('pulled ', 'pulls ') + own(mover.role) + ' out of attack and now ' +
      (you ? 'attack ' : 'attacks ') + reference(target) + '.';
    case 'retreat-from-attack': return say('moved ', 'moves ') + own(mover.role) + ' out of attack.';
    case 'new-attack': return dry ? capitalise(reference(target)) + ' has a new problem. ' +
      capitalise(reference(mover)) + ' attacks it.' : capitalise(reference(mover)) + ' now attacks ' + reference(target) + '.';
    case 'discovered-pressure': return capitalise(reference(mover)) + ' moves out of the way, opening an attack from ' +
      reference(proposition.slider) + ' onto ' + reference(target) + '.';
    case 'pin-to-king': return capitalise(reference(mover)) + ' pins ' + reference(target) + ' to ' + their('k') + '.' +
      (short ? '' : ' Moving that piece off the line would expose its king.');
    case 'new-defender': {
      const attacker = reference(named(proposition.taker, other(actor)));
      if (proposition.central) return say('developed ', 'develops ') + own(mover.role) + ' and ' +
        (you ? 'added' : 'adds') + ' protection to ' +
        reference(target) + ' in the centre.' +
        (short ? '' : ' If ' + attacker + ' takes it, ' + reference(mover) + ' can take back.');
      if (proposition.advanced) return capitalise(reference(target)) + ' now has ' +
        (proposition.previousGuards.length ? 'another defender.' : 'a defender.') +
        (short ? '' : ' If ' + attacker + ' takes it, ' +
          (you ? 'the pawn you just moved' : 'the pawn that just advanced') + ' can take back.');
      return short ? capitalise(reference(mover)) + ' can recapture if ' + attacker + ' takes ' + reference(target) + '.' :
        capitalise(reference(target)) + (warm ? ' has backup! ' : ' is under attack. ') +
        'If ' + attacker + ' takes it, ' + reference(mover) + ' can take back.';
    }
    case 'central-control': {
      const count = proposition.squares.length;
      if (proposition.occupies) return say('put ', 'puts ') + own(mover.role) + ' in the centre' +
        (count && !short ? ', where it also covers ' + (count === 1 ? 'another central square.' : 'other central squares.') : '.');
      if (proposition.developing && !short) return warm
        ? capitalise(reference(mover)) + ' joins the game and covers ' + (count === 1 ? 'a central square.' : 'more of the centre.')
        : dry ? 'Off the back rank and into the game. ' + capitalise(reference(mover)) + ' now covers part of the centre.'
          : say('brought ', 'brings ') + own(mover.role) + ' off the back rank, adding coverage of the centre.';
      return capitalise(reference(mover)) + ' now covers ' +
        (count === 1 ? 'a central square it didn’t cover before.' : 'new squares in the centre.');
    }
    case 'opens-bishop': return capitalise(reference(mover)) + ' moves out of the way so ' + reference(proposition.bishop) +
      (proposition.central ? ' can cover part of the centre.' : ' has a clear line to ' + reference(target) + '.');
    case 'pawn-chain': return capitalise(reference(mover)) + ' now supports ' +
      (viewer === actor ? 'another of your pawns.' : viewer === other(actor) ? 'another of your opponent’s pawns.' : 'a friendly pawn.');
    case 'adds-pawn-guard': return capitalise(reference(mover)) + ' now covers ' + reference(target) +
      (proposition.central ? ' in the centre.' : '.') +
      (!short && proposition.previousGuards.length ? ' That pawn already had another defender.' : '');
    case 'persistent-queen-attacks': return say('attacked ', 'attacks ') + their('r') + ' with ' + own('b') +
      ', while ' + own('q') + ' remains under attack from two pieces.';
    case 'passed-pawn': {
      const advance = say(proposition.alreadyPassed ? 'advanced ' : 'created ', proposition.alreadyPassed ? 'advances ' : 'creates ');
      const passer = proposition.alreadyPassed ? (viewer === actor ? 'your' : viewer === other(actor) ? 'their' : 'the') : 'a';
      return advance + passer + ' passed pawn.' + (short ? '' : dry
        ? ' The opposing pawns are all out of its path.'
        : ' No opposing pawn stands ahead on its file or either neighbouring file.');
    }
    case 'rook-file': return say('put ', 'puts ') + own(mover.role) + ' on ' +
      (proposition.open ? 'an open file.' : 'a file with no friendly pawns.') +
      (target && !short ? ' It has a clear line to ' + reference(target) + '.' : '');
    case 'rook-backs-pawn': return capitalise(reference(mover)) + ' now backs up ' +
      own('p') + ' along the same file.';
    case 'frees-bishop-development': return capitalise(reference(mover)) + ' clears a square ' +
      own('b') + ' can move to.';
    case 'develops-with-cover': return capitalise(reference(mover)) + ' comes off the back rank and now covers ' +
      own(target.role) + '.';
    case 'makes-room-for-rook': return capitalise(reference(mover)) + ' leaves a square the rook can now reach along the back rank.';
    case 'covers-attacked-piece': return capitalise(reference(mover)) + ' now covers ' +
      own(target.role) + ', which is under attack.';
    case 'rook-pawn-rank': return capitalise(reference(mover)) + ' reaches the opposing pawn rank and attacks ' +
      (proposition.targets.length === 1 ? 'a pawn from the side.' : 'several pawns from the side.');
    case 'opposition': return dry ? 'Neither king can step straight ahead. Just one square separates them.'
      : 'The kings now face each other with one square between them.' +
      (short ? '' : ' Neither king can step straight toward the other.');
    case 'king-toward-passer-path': return capitalise(reference(mover)) + ' gets closer to where ' +
      reference(target) + ' would advance.' + (short ? '' : ' That puts the king nearer the pawn’s path to promotion.');
    case 'cuts-king-steps': return capitalise(reference(mover)) + ' takes away ' +
      (proposition.squares.length === 1 ? 'one square ' : 'some squares ') + their('k') + ' could step to.';
    case 'opens-king-steps': return capitalise(reference(mover)) + ' moves away, giving ' +
      their('k') + (proposition.squares.length === 1 ? ' another square to step to.' : ' more room to move.');
    case 'flank-passer-can-advance': return capitalise(reference(mover)) + ' steps back. ' +
      capitalise(reference(target)) + ' can still advance without being taken immediately.';
    case 'king-keeps-pawn-cover': return capitalise(reference(mover)) + ' moves but keeps covering ' + own('p') + '.';
    case 'king-near-passer': return say('brought ', 'brings ') + own('k') + ' next to ' +
      (target.color === actor ? 'a friendly passed pawn.' : 'an opposing passed pawn.');
    case 'blocks-passer': return capitalise(reference(mover)) + ' blocks the straight advance of ' +
      reference(target) + ', which is passed.';
    case 'clears-passer': return capitalise(reference(mover)) + ' clears the square directly ahead of ' +
      reference(target) + ', a passed pawn.';
    case 'connected-rooks': return say('connected ', 'connects ') +
      (you ? 'your rooks.' : viewer === other(actor) ? 'your opponent’s rooks.' : 'the rooks.') +
      (short ? '' : ' They now cover each other along the same line.');
    case 'clears-castling': return capitalise(reference(mover)) + ' clears the last space between ' +
      own('k') + ' and ' + own('r') + ' for ' + (proposition.side === 'king' ? 'kingside' : 'queenside') + ' castling.';
    case 'piece-mobility': return capitalise(reference(mover)) + ' gains ' + proposition.gained +
      ' more squares it can move to without capturing.';
    case 'castle': return say('castled ', 'castles ') + (proposition.side === 'queen' ? 'queenside' : 'kingside') +
      (short ? '.' : ' and ' + (you ? 'brought ' : 'brings ') + own('r') + ' closer to the centre.');
    case 'check': return proposition.replies === 1 ? say('gave check and left only one legal reply.', 'gives check and leaves only one legal reply.')
      : say('gave check.', 'gives check.');
    default: return null;
  }
}

export function explainQueenPressure(proposition, viewer) {
  const { actor, queenPressure } = proposition ?? {};
  if (queenPressure?.scope !== 'geometric' || queenPressure.attackers.length !== 2) return null;
  const direct = queenPressure.attackers.find(piece => piece.relation === 'direct');
  const discovered = queenPressure.attackers.find(piece => piece.relation === 'discovered');
  if (!direct || !discovered || direct.role === discovered.role) return null;
  const queen = noun(queenPressure.target, viewer, actor);
  return 'Moving ' + noun(direct, viewer, actor) + ' opens a line from ' + noun(discovered, viewer, actor) +
    ' to ' + queen + '. ' + capitalise(noun(direct, viewer, actor)) + ' also attacks that queen.';
}
