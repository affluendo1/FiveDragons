import { Chess } from 'chess.js';
import { comparisonForMove } from './review-variation.js';
import { tileCode } from './hand.js';
import { positionFeatures } from './position-evidence.js';
import { rankTactics, tacticalDelivery } from './coach-tactical.js';
import { mateRoutes, routes } from './coach-routes.js';
import { inspectMove, describePiece } from './chess-evidence.js';
import { currentOpenings } from './openings.js';

export const rendererVersion = '4.2/plan-1';
const side = color => ({ w: 'White', b: 'Black' })[color];
const article = /^the (?:knight|bishop|rook|queen|king|pawn) on [a-h][1-8]$/;
const sentence = value => typeof value === 'string' && value.trim() && !/[{}<>]/.test(value);
const origins = { missed: 'preferred', allowed: 'opponent', prevented: 'avoided', refuted: 'response' };

// The exact rooted path (not the short diagnostic hash) is used for equality.
// Each proposition owns its fields. No environment-wide substitution dictionary.
export function addClaim(plan, route, scope, fields, atoms, step = 0, options = {}) {
  const rule = routes[route];
  const reject = reason => plan.rejected.push({ route, reason });
  if (!rule?.consumers.includes(plan.consumer)) return reject('incompatible route');
  if (!rule.scopes.includes(scope)) return reject('unsupported proof');
  const values = Object.fromEntries(rule.fields.filter(key => sentence(fields[key])).map(key => [key, fields[key]]));
  const source = options.source ?? plan.origin;
  const branch = options.branch ?? plan.branch;
  const provenance = Object.fromEntries(Object.keys(values).map(field => [field,
    options.provenance?.[field] ?? source]));
  plan.claims.push({ route, scope, fields: values, provenance, atoms, step, source, branch,
    root: plan.root, ply: plan.ply, actor: plan.actor, beneficiary: plan.beneficiary, episode: plan.episode,
    mechanism: plan.mechanism, lifecycle: plan.lifecycle, tense: options.tense ?? plan.tense });
}

export function claimSource(plan, route) {
  if (route.startsWith('variation.')) return 'comparison';
  if (route === 'delivery.alternative-line') return 'preferred';
  if (route === 'tactical.discovered-attack' || !/^(tactical|lifecycle|delivery)\./.test(route)) return plan.origin;
  return origins[plan.lifecycle] ?? (plan.tense === 'conditional' ? 'illustration' : plan.origin);
}

function validEvent(event, move, moves, index, consumer) {
  if (!event?.detail || event.rootFen !== move.before || !event.continuation?.length) return false;
  const path = event.continuation;
  if (event.lifecycle === 'continued') {
    const start = event.continuedFrom - 1;
    const prior = moves[start];
    if (!prior || event.priorMove !== (consumer === 'review' ?
      prior.before.split(' ')[5] + (prior.color === 'w' ? '. ' : '… ') + prior.san : prior.san)) return false;
    return Number.isInteger(start) && start >= 0 && start < index && start + path.length === index + 1 &&
      path.every((code, offset) => code === moves[start + offset]?.lan) && event.payoff === move.san;
  }
  if (event.source === 'game' && event.lifecycle === 'executed') {
    if (consumer !== 'review' || !path.every((code, offset) => code === moves[index + offset]?.lan)) return false;
  }
  if (!['missed', 'prevented'].includes(event.lifecycle) && path[0] !== tileCode(move)) return false;
  if (event.lifecycle === 'missed' && path[0] === tileCode(move)) return false;
  // Compact legacy plans still verify every SAN which the explanation cites.
  if (event.reply || event.payoff) {
    const hand = new Chess(move.before);
    const upto = Math.max(event.payoffIndex ?? 0, event.reply ? (event.trigger ?? 0) + 1 : 1);
    const actual = [];
    try {
      for (const lan of path.slice(0,upto + 1)) actual.push(hand.move(lan));
    } catch { return false; }
    if (event.reply && ![actual[1],actual[(event.trigger ?? 0)+1]].some(m => m?.san === event.reply)) return false;
    if (event.payoff && actual[event.payoffIndex ?? 1]?.san !== event.payoff) return false;
  }
  if (event.mechanism?.endsWith('mate') && !move.san.endsWith('#') &&
      !['missed','allowed','prevented'].includes(event.lifecycle)) return false;
  return true;
}

// Validate SAN and square roles against the selected branch, never against
// whichever board the user happens to be viewing when the message is drawn.
function verifiedRoles(event, first, move) {
  const same = (phrase, fen, color) => {
    if (!phrase || !article.test(phrase)) return false;
    const piece = new Chess(fen).get(phrase.slice(-2));
    return piece?.color === color && phrase.split(' ')[1] === ({n:'knight',p:'pawn',b:'bishop',r:'rook',k:'king',q:'queen'})[piece.type];
  };
  const defending = first.color === 'w' ? 'b' : 'w';
  const abandoned = event.mechanism === 'abandoned-defence';
  if (event.defender && !same(event.defender, abandoned ? move.before : first.before, abandoned ? move.color : defending)) return false;
  if (event.mechanism === 'discovered-recovery' && event.lifecycle !== 'continued')
    return same(event.targets, first.after, defending) && same(event.attacker, first.after, first.color);
  return true;
}

function projectTactic(plan, move, event) {
  const { mechanism, status, lifecycle, reply, payoff, payoffSquare, payoffIndex, continuation } = event;
  if (status === 'verified' && lifecycle !== 'continued' &&
      (lifecycle !== 'executed' || event.source !== 'game' || plan.consumer !== 'review')) {
    plan.rejected.push({ reason: 'unverified history' }); return;
  }
  const path = new Chess(move.before);
  const steps = [];
  if (lifecycle !== 'continued') {
    try { for (const code of continuation) steps.push(path.move(code)); }
    catch { plan.rejected.push({ reason: 'illegal continuation' }); return; }
  }
  const first = steps[event.trigger ?? 0] ?? move;
  if (lifecycle !== 'prevented' && event.move !== first.san) {
    plan.rejected.push({ reason: 'stale initiating move' }); return;
  }
  const targetMove = steps[payoffIndex] ?? (lifecycle === 'continued' ? move : steps[1]);
  if (payoff && (targetMove?.san !== payoff || payoffSquare && targetMove.to !== payoffSquare && !targetMove.isEnPassant()) ||
      reply && ![steps[1], steps[(event.trigger ?? 0) + 1]].some(step => step?.san === reply)) {
    plan.rejected.push({ reason: 'stale reply or payoff' }); return;
  }
  const recovery = event.links?.some(link => link.relation === 'recovers-material');
  const prose = recovery && payoff && payoffSquare && targetMove?.captured ? payoff + (status === 'verified' ? ' recovered the offered material' :
    ' can recover the offered material in this line') : payoff && payoffSquare && targetMove?.captured ?
    payoff + (status === 'verified' ? ' took' : ' can take') + ' the ' +
      ({ p:'pawn', n:'knight', b:'bishop', r:'rook', q:'queen' })[targetMove.captured] + ' on ' + payoffSquare : undefined;
  const values = {
    move: move.san, beneficiary: side(event.beneficiary), tacticStatus: status, mechanism,
    tacticalDetail: plan.delivery.fields.tacticalDetail, reply,
    attacker: article.test(event.attacker) ? event.attacker : undefined,
    targets: event.targets, defender: article.test(event.defender) ? event.defender : undefined,
    payoff: prose, payoffMove: payoff, payoffSquare, priorMove: lifecycle === 'continued' ? event.priorMove : undefined,
  };
  const source = claimSource(plan, 'delivery.tactical-connection');
  const options = { source, provenance: { move: plan.origin, priorMove: plan.origin, reply: source, payoffMove: source } };
  const adverse = Boolean(origins[lifecycle]);
  const atoms = mechanism === 'discovered-recovery' ? ['ray', 'acceptance', 'recovery'] : [mechanism];
  if (!verifiedRoles(event, first, move)) {
    plan.rejected.push({ reason: 'unverified role or stale field' }); return;
  }
  if (adverse || lifecycle === 'continued') {
    addClaim(plan, 'lifecycle.' + lifecycle, status, values, atoms, 0, options);
  } else if (mechanism === 'discovered-recovery' && first.san === move.san && recovery) {
    const ray = inspectMove(move).find(item => item.id === 'discovered-attack' &&
      item.targets[0]?.square === payoffSquare && item.attackers[0]?.square === targetMove?.from);
    if (!ray || event.attacker.slice(-2) !== ray.attackers[0].square ||
        event.targets.slice(-2) !== ray.targets[0].square) return;
    addClaim(plan, 'tactical.material-offer', status, values, ['offer'], 0, options);
    addClaim(plan, 'tactical.discovered-attack', 'geometric', values, ['ray']);
    addClaim(plan, 'tactical.temporary-sacrifice', status, values, ['acceptance', 'recovery'], payoffIndex, options);
  } else if (routes['tactical.' + mechanism] || mechanism === 'pin-break') {
    if (mechanism === 'interference') values.targets = 'the piece on ' + event.target;
    addClaim(plan, 'tactical.' + (mechanism === 'pin-break' ? 'break-pin' : mechanism), status, values, atoms, 0, options);
  }
  if (lifecycle !== 'continued' && lifecycle !== 'refuted') {
    addClaim(plan, 'delivery.tactical-connection', status, values,
      event.contrast ? [...atoms, 'comparison'] : atoms, 0, options);
  }
  if (event.contrast) addClaim(plan, 'delivery.alternative-line', 'engine-supported',
    { best: event.contrast.move }, ['comparison'], 1, { source: 'preferred' });
}

const observed = new WeakMap();
function changedFeature(move) {
  if (!observed.has(move)) {
    const before = positionFeatures(new Chess(move.before));
    observed.set(move, positionFeatures(new Chess(move.after)).find(item =>
      item.color === move.color && item.squares.includes(move.to) &&
      (routes['position.' + item.id] || routes['endgame.' + item.id]) &&
      !before.some(other => other.id === item.id && other.color === item.color && other.text === item.text)));
  }
  return observed.get(move);
}

export function planMove({ moves, index, entry, grade, voice, viewer = 'both', recent = [], opening,
  terminal, quiet, consumer = 'review', origin = 'recorded', start = 0, comparison, continued, expanded = true }) {
  const move = moves[index];
  const stale = entry && (entry.move && entry.move !== move.san || entry.color && entry.color !== move.color ||
    entry.played?.pv?.length && entry.played.pv[0] !== move.lan);
  const ranked = rankTactics([...(entry?.tactical ?? []), ...(continued ? [continued] : [])], grade, recent);
  const rejected = [];
  const event = ranked.find(row => {
    const reason = stale ? 'stale entry' : row.repeated ? 'repetition' : !validEvent(row.event, move, moves, index, consumer) ? 'stale or missing route' :
      terminal ? !mateRoutes.includes(row.event.mechanism) || !move.san.endsWith('#') ? 'terminal boundary' : null :
        grade === 'Catastrophe' || !(row.score > 0) ? 'lower significance' : null;
    if (reason) rejected.push({ mechanism: row.event.mechanism, reason });
    return !reason;
  })?.event;
  const delivery = tacticalDelivery(event, voice);
  const base = { consumer, origin, actor: move.color, viewer, voice, grade, ply: index + 1,
    event, delivery, ranked, rejected, claims: [] };
  if (!expanded) return base;
  const root = [moves[0].before, ...moves.slice(0, index).map(tileCode)].join(' ');
  const mechanism = event?.mechanism ?? (terminal ? 'ending' : opening ? 'opening' : 'move');
  const branch = [origin, start, move.lan, ...(event?.continuation ?? [])].join('/');
  const plan = { ...base, root, branch, mechanism, lifecycle: event?.lifecycle,
    episode: [root, branch, mechanism].join('|'), beneficiary: event?.beneficiary,
    tense: event?.status === 'conditional' || origins[event?.lifecycle] || consumer === 'preview' ? 'conditional' : 'actual',
    legal: { move: move.san, before: move.before, after: move.after, path: event?.continuation } };
  if (moves.slice(1,index + 1).some((item, offset) => moves[offset].after !== item.before)) {
    plan.rejected.push({ reason: 'invalid branch prefix' }); return plan;
  }
  if (stale) { plan.rejected.push({ reason: 'stale entry' }); return plan; }
  if (terminal) {
    const finish = inspectMove(move).find(item => item.status === 'verified' &&
      (mateRoutes.includes(item.id) || ['stalemate','insufficient-material'].includes(item.id)));
    if (finish && mateRoutes.includes(finish.id)) {
      plan.beneficiary = move.color;
      addClaim(plan, 'mate.' + finish.id, 'verified', { move: move.san, beneficiary: side(move.color),
        attacker: finish.attackers?.length && describePiece(finish.attackers[0]),
        targets: finish.targets?.length === 1 ? describePiece(finish.targets[0]) : undefined }, ['mate']);
    } else if (finish) addClaim(plan, 'defence.' + finish.id, 'verified', { move: move.san }, ['draw']);
  } else if (delivery) projectTactic(plan, move, event);
  else if (opening) {
    const identity = currentOpenings()?.identify(moves[0].before, moves, index + 1);
    if (identity?.ply === index + 1 && identity.name === opening.fields.openingName)
      addClaim(plan, 'opening.' + opening.id.slice(8), 'verified', { openingName: identity.name, eco: identity.eco }, ['name']);
  } else if (quiet) {
    const feature = changedFeature(move);
    if (feature) addClaim(plan, (routes['position.' + feature.id] ? 'position.' : 'endgame.') + feature.id,
      'geometric', { observation: feature.text }, [feature.id]);
  }
  if (!terminal && !opening && !entry?.provisional && routes['grade.' + grade.toLowerCase()])
    addClaim(plan, 'grade.' + grade.toLowerCase(), 'verified', {}, ['reaction'], 20);
  if (consumer === 'experiment' && comparisonForMove(comparison, move)) {
    const route = 'variation.' + (comparison.context ?? comparison.relation);
    if (routes[route]) addClaim(plan, route, 'engine-supported', comparison, ['comparison'], 18,
      { source: 'comparison', provenance: { originalMove: 'recorded', variantMove: 'experiment' } });
  }
  if (!event && opening) plan.requiredAtoms = ['name'];
  if (event) plan.requiredAtoms = mechanism === 'discovered-recovery' && ['created', 'executed'].includes(event.lifecycle)
    ? ['ray', 'acceptance', 'recovery'] : [mechanism];
  if (terminal) plan.requiredAtoms = [move.san.endsWith('#') ? 'mate' : 'draw'];
  return plan;
}
