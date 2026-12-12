const severity = { 'mating-route': 12, 'abandoned-defence': 10, 'capture-attacker': 10, 'unsound-offer': 9,
  'discovered-recovery': 9, 'remove-defender': 8, deflection: 8, overloading: 8, decoy: 8, interference: 8,
  zwischencheck: 8, zwischenzug: 7, 'temporary-sacrifice': 7, 'promotion-recovery': 8, 'stalemate-sacrifice': 10, desperado: 7, 'pin-break': 7, interposition: 6, 'square-clearance': 6 };
const decisive = new Set(['Mistake', 'Blunder', 'Miss', 'Catastrophe', 'Inaccuracy']);

function salience(event, adverse) {
  if (!event.detail) return -Infinity;
  if (event.lifecycle === 'continued') return adverse ? -Infinity : 8;
  if (event.lifecycle === 'prevented') return !adverse && event.avoidedMove ? 22 : -Infinity;
  if (adverse) {
    if (event.lifecycle === 'refuted') return 22 + (severity[event.mechanism] ?? 0);
    if (event.lifecycle === 'allowed') return (event.mating ? 34 : 16) + (severity[event.mechanism] ?? 0);
    if (event.lifecycle === 'missed') return (event.mating ? 34 : 14) + (severity[event.mechanism] ?? 0);
    return -Infinity;
  }
  if (!['executed', 'created'].includes(event.lifecycle)) return -Infinity;
  if (event.mating) return 24;
  return (event.status === 'verified' ? 10 : 8) + (severity[event.mechanism] ?? (event.material ? 3 : -12));
}

export function coachingTactic(events = [], grade) {
  const adverse = decisive.has(grade);
  let priority = 0;
  let selected;
  for (const event of events) {
    const score = salience(event, adverse);
    if (score > priority) { selected = event; priority = score; }
  }
  return selected;
}

export function tacticalDelivery(event, voice, earlier) {
  if (!event) return null;
  const short = voice === 'uninterested';
  let detail = short ? event.brief : voice === 'enthusiastic' && event.warm ? event.warm : event.detail;
  // Preserve the actual chess reason across voices. Only add framing when the branch requires it.
  if (event.lifecycle === 'prevented') {
    detail = 'This avoids the mating attack that starts with ' + event.avoidedMove + ' in the other line.';
  } else if (event.lifecycle === 'missed') {
    detail = event.mating
      ? event.move + ' gave a mating continuation.' + (short ? '' : ' ' + detail)
      : 'The stronger option was ' + event.move + '.' + (short ? ' ' + event.brief : ' ' + detail);
  } else if (event.lifecycle === 'allowed' && event.mechanism !== 'abandoned-defence') {
    detail = 'The opponent can answer with ' + event.move + '.' +
      (short && !event.mating ? '' : ' ' + detail);
  }
  if (event.lifecycle === 'continued' && earlier?.mechanism === event.mechanism && short) {
    detail = event.brief;
  }
  return {
    id: 'tactical-connection', fields: {
      tacticalDetail: detail,
      tacticStatus: event.status,
      mechanism: event.mechanism,
      payoffMove: event.payoff,
      payoffSquare: event.payoffSquare,
      priorMove: event.priorMove,
      reply: event.reply,
      attacker: event.attacker, targets: event.targets, defender: event.defender,
      beneficiary: event.beneficiary === 'w' ? 'White' : 'Black',
    },
    key: [event.lifecycle, event.beneficiary, event.endKey, event.mechanism].join('/'),
  };
}
