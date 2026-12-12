const severity = { 'mating-route': 12, 'abandoned-defence': 10, 'capture-attacker': 10, 'unsound-offer': 9,
  'discovered-recovery': 9, 'remove-defender': 8, deflection: 8, overloading: 8, decoy: 8, interference: 8,
  'x-ray': 8, zwischencheck: 8, zwischenzug: 7, 'temporary-sacrifice': 7, 'promotion-recovery': 8, 'stalemate-sacrifice': 10, desperado: 7, 'pin-break': 7, interposition: 6, 'square-clearance': 6 };
const decisive = new Set(['Mistake', 'Blunder', 'Miss', 'Catastrophe', 'Inaccuracy']);

function salience(event, adverse) {
  if (!event.detail) return -Infinity;
  if (event.lifecycle === 'continued') return adverse ? -Infinity : 20;
  if (event.lifecycle === 'prevented') return !adverse && event.avoidedMove ? 22 : -Infinity;
  if (adverse) {
    if (event.lifecycle === 'refuted') return 22 + (severity[event.mechanism] ?? 0);
    if (event.lifecycle === 'allowed') return (event.mating ? 34 : 16) + (severity[event.mechanism] ?? 0);
    if (event.lifecycle === 'missed') return (event.mating ? 34 : 14) + (severity[event.mechanism] ?? 0);
    return -Infinity;
  }
  if (!['executed', 'created'].includes(event.lifecycle)) return -Infinity;
  if (event.mating && (event.mechanism === 'mating-route' || event.move?.endsWith('#'))) return 24;
  return (event.status === 'verified' ? 10 : 8) + (severity[event.mechanism] ?? (event.material ? 3 : -12));
}

export const episodeKey = event => [event.lifecycle, event.beneficiary, event.endKey, event.mechanism].join('/');

export function rankTactics(events = [], grade, recent = []) {
  const adverse = decisive.has(grade);
  return events.map(event => {
    const repeated = recent.some(previous => previous.tacticalKey === episodeKey(event));
    const base = salience(event, adverse);
    const score = Number.isFinite(base) ? base + (event.contrast ? 3 : 0) +
      (event.links?.length ? 2 : 0) + (event.status === 'verified' ? 1 : 0) - (repeated ? 32 : 0) : null;
    return { event, score, repeated };
  }).sort((a, b) => (b.score ?? -100) - (a.score ?? -100));
}

export function coachingTactic(events, grade, recent) {
  return rankTactics(events, grade, recent).find(item => item.score > 0 && !item.repeated)?.event;
}

export function tacticalDelivery(event, voice) {
  if (!event) return null;
  const short = voice === 'uninterested';
  let detail = voice === 'uninterested-but-interested' && event.spectator ? event.spectator : short ? event.brief : voice === 'enthusiastic' && event.warm ? event.warm : event.detail;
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
  if (event.mechanism === 'abandoned-defence' && event.contrast && voice === 'enthusiastic')
    detail = event.brief + ' Compare that with ' + event.contrast.move + '. After ' + event.contrast.reply +
      ', ' + event.contrast.recapture + ' takes back.';
  if (event.mechanism === 'abandoned-defence' && voice === 'uninterested-but-interested')
    detail = 'I’d keep an eye on ' + event.target + '. ' + event.brief +
      (event.contrast ? ' I prefer ' + event.contrast.move + ' here. At least there’s a recapture.' : '');
  if (event.lifecycle === 'refuted' && voice === 'uninterested-but-interested' && event.mechanism === 'capture-attacker')
    detail = 'I liked the look of that attack. Then I spotted ' + event.reply + '. There goes the attacker.';
  if (event.lifecycle === 'refuted' && voice === 'enthusiastic' && event.mechanism === 'capture-attacker')
    detail = 'Check the defender’s reply first. ' + event.brief;
  if (event.lifecycle === 'continued' && !short && event.priorMove && event.mechanism === 'discovered-recovery')
    detail = event.move + ' recovers the material offered with ' + event.priorMove +
      (voice === 'analytical' ? ' along the line opened by that move.' : '.');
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
      beneficiary: event.beneficiary === 'w' ? 'White' : event.beneficiary === 'b' ? 'Black' : undefined,
    },
    key: episodeKey(event),
  };
}
