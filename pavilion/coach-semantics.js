import { Chess } from 'chess.js';

const roles = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const names = { w: 'White', b: 'Black' };
const adverse = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);
const other = color => color === 'w' ? 'b' : 'w';
const named = (role, color) => ({ role, color });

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

function fork(before, continuation) {
  if (!continuation || continuation.played.captured) return null;
  const { board, played } = continuation;
  const hits = attacked(before, board, played);
  // A square-free description must distinguish the targets without guessing.
  if (new Set(hits.map(piece => piece.type)).size < 2) return null;
  return { attacker: named(played.promotion ?? played.piece, played.color), targets: hits.map(piece => named(piece.type, piece.color)) };
}

function fact(kind, scope, actor, branch, basis, fields = {}) {
  return { kind, scope, actor, branch, basis, ...fields };
}

export function coachProposition(move, { entry, previous, branch = 'recorded' } = {}) {
  const actual = replay(move?.before, move?.lan);
  if (!actual || actual.played.after !== move.after) return null;
  const { board: after, played } = actual;
  const { color: actor } = played, opponent = other(actor);
  const basis = { before: played.before, move: played.lan };
  const create = (kind, scope, fields) => fact(kind, scope, actor, branch, basis, fields);

  if (after.isCheckmate()) return create('checkmate', 'verified');
  const boundPlayed = entry?.played?.pv?.[0] === played.lan;
  const mate = boundPlayed && replay(played.after, entry.immediateMate);
  if (mate?.board?.isCheckmate()) return create('allows-mate', 'legal', { reply: mate.played.lan });

  const before = new Chess(played.before);
  const isAdverse = adverse.has(entry?.label);
  const reply = isAdverse && boundPlayed ? replay(played.after, entry.played.pv[1]) : null;
  if (reply?.played.captured) {
    const target = reply.played.to;
    const queenTrade = reply.played.captured === 'q' && reply.played.piece === 'q' &&
      reply.board.moves({ verbose: true }).some(response => response.to === target && response.captured === 'q');
    if (!queenTrade) {
      if (target !== played.to && before.attackers(target, actor).includes(played.from) &&
          !after.attackers(target, actor).length) {
        return create('lost-defence', 'geometric', {
          target: named(reply.played.captured, actor), reply: reply.played.lan,
        });
      }
      if (reply.played.captured === 'q') return create('queen-capture-reply', 'conditional', { reply: reply.played.lan });
    }
  }

  if (played.promotion) return create('promotion', 'legal', {
    piece: named(played.promotion, actor), captured: played.captured && named(played.captured, opponent),
  });

  if (played.captured === 'q') return create('capture', 'legal', { captured: named('q', opponent) });

  const replyFork = fork(after, reply);
  if (replyFork) return create('possible-fork', 'conditional', { ...replyFork, reply: reply.played.lan });
  if (isAdverse && entry.matched && !entry.provisional && entry.best?.pv?.[0] !== played.lan) {
    const alternative = replay(played.before, entry.best?.pv?.[0]);
    const alternativeFork = fork(before, alternative);
    if (alternativeFork) return create('alternative-fork', 'conditional', { ...alternativeFork, alternative: alternative.played.lan });
  }

  if (played.captured) {
    const prior = replay(previous?.before, previous?.lan)?.played;
    const recapture = prior?.captured && prior.after === played.before && prior.to === played.to && prior.color === opponent;
    const queenPressure = newQueenPressure(before, after, played);
    return create(recapture ? 'recapture' : 'capture', 'legal', {
      captured: named(played.captured, opponent),
      queenAttacked: Boolean(queenPressure) || attacked(before, after, played).some(piece => piece.type === 'q'),
      ...(queenPressure && { queenPressure }),
    });
  }
  const actualFork = fork(before, actual);
  if (actualFork) return create('fork', 'geometric', actualFork);
  if (played.isKingsideCastle() || played.isQueensideCastle()) return create('castle', 'legal');
  if (after.isCheck()) return create('check', 'legal');
  return null;
}

function subject(color, viewer) {
  return viewer === color ? 'You' : viewer === other(color) ? 'Your opponent' : names[color];
}

function ownership(color, viewer, actor) {
  return viewer === color ? 'your' : viewer === other(color) ? 'your opponent’s' :
    actor === color ? 'the' : names[color] + '’s';
}

function noun(piece, viewer, actor) {
  return ownership(piece.color, viewer, actor) + ' ' + roles[piece.role];
}

function capitalise(phrase) {
  return phrase[0].toUpperCase() + phrase.slice(1);
}

function targets(proposition, viewer) {
  const counts = new Map();
  for (const piece of proposition.targets) counts.set(piece.role, (counts.get(piece.role) ?? 0) + 1);
  const phrases = [...counts].map(([role, count]) => count === 1 ? roles[role] : count + ' ' + roles[role] + 's');
  const list = phrases.length === 2 ? phrases.join(' and ') : phrases.slice(0, -1).join(', ') + ' and ' + phrases.at(-1);
  return ownership(proposition.targets[0].color, viewer, proposition.actor) + ' ' + list;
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
  return null;
}

export function realiseCoachProposition(proposition, viewer, voice) {
  const { kind, actor, captured, queenAttacked, queenPressure, piece } = proposition;
  const person = subject(actor, viewer), you = actor === viewer;
  const say = (second, third) => person + ' ' + (you ? second : third);
  const own = role => noun(named(role, actor), viewer, actor);
  const their = role => noun(named(role, other(actor)), viewer, actor);
  switch (kind) {
    case 'checkmate': {
      const args = naturalCoachArguments(proposition, viewer);
      return args ? args.current_event_clause + '.' : null;
    }
    case 'allows-mate': return (voice === 'enthusiastic' && you ? 'Oops! ' : '') +
      say('left ', 'leaves ') + own('k') + ' open to immediate checkmate.';
    case 'lost-defence': return say('left ', 'leaves ') + noun(proposition.target, viewer, actor) + ' undefended.';
    case 'queen-capture-reply': return subject(other(actor), viewer) + ' could take ' + own('q') + ' here.';
    case 'possible-fork':
    case 'alternative-fork': {
      const color = proposition.attacker.color;
      return subject(color, viewer) + (kind === 'alternative-fork' ? ' could have used ' : ' could use ') +
        noun(proposition.attacker, viewer, color) + ' to attack ' + targets(proposition, viewer) + ' at once.';
    }
    case 'fork': {
      const args = naturalCoachArguments(proposition, viewer);
      if (!args) return null;
      const { attacker_np, targets_np } = args;
      const lead = { enthusiastic: 'Nice fork! ', 'uninterested-but-interested': 'Two problems at once. ' }[voice] ?? '';
      return lead + capitalise(attacker_np) + ' attacks ' + targets_np + '.';
    }
    case 'promotion': return say('promoted ', 'promotes ') + own('p') + ' to a ' + roles[piece.role] +
      (captured ? ', capturing a ' + roles[captured.role] + ' along the way.' : '.');
    case 'capture':
    case 'recapture': {
      const recapture = kind === 'recapture';
      const capture = say(recapture ? 'recaptured ' : 'captured ', recapture ? 'recaptures ' : 'captures ') +
        'the ' + roles[captured.role];
      if (voice === 'uninterested') return capture + '.';
      const count = queenPressure?.scope === 'geometric' ? queenPressure.attackers.length : 0;
      if (count >= 2) {
        const attacks = (count === 2 ? 'two' : 'several') + ' new attacks on ' + their('q');
        if (voice === 'uninterested-but-interested') return capture + '. ' + capitalise(attacks) + ', too.';
        return (voice === 'enthusiastic' ? 'Nice! ' : '') + capture +
          (you ? ' and created ' : ' and creates ') + attacks + '.';
      }
      return capture + (queenAttacked
        ? (you ? ' and put ' : ' and puts ') + their('q') + ' under pressure.' : '.');
    }
    case 'castle': return say('castled and brought ', 'castles and brings ') + own('r') + ' closer to the centre.';
    case 'check': return say('gave check.', 'gives check.');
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
