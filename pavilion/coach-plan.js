import { Chess } from 'chess.js';
import { entryTactics } from './review-results.js';
import { comparisonForMove } from './review-variation.js';
import { tileCode } from './hand.js';
import { positionFeatures } from './position-evidence.js';
import { rankTactics, tacticalDelivery } from './coach-tactical.js';
import { mateRoutes, routes } from './coach-routes.js';
import { inspectLine, inspectMove, describePiece } from './chess-evidence.js';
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
  plan.claims.push({ route, slot:options.slot, scope, fields: values, provenance, atoms, step, source, branch,
    root: plan.root, ply: plan.ply, actor: plan.actor, viewer: plan.viewer, beneficiary: plan.beneficiary, episode: plan.episode,
    mechanism: plan.mechanism, lifecycle: plan.lifecycle, tense: options.tense ?? plan.tense });
}

export function claimSource(plan, route) {
  if (route.startsWith('variation.')) return 'comparison';
  if (route === 'delivery.alternative-line') return 'preferred';
  if (route === 'tactical.discovered-attack' || !/^(tactical|lifecycle|delivery)\./.test(route)) return plan.origin;
  return origins[plan.lifecycle] ?? (plan.tense === 'conditional' ? 'illustration' : plan.origin);
}

const recoveries = new WeakMap();
function validEvent(event, move, moves, index, consumer) {
  if (!event?.detail || event.rootFen !== move.before || !event.continuation?.length) return false;
  const path = event.continuation;
  if (event.lifecycle === 'continued') {
    const start = event.continuedFrom - 1;
    const prior = moves[start];
    if (!prior || event.priorMove !== (consumer === 'review' ?
      prior.before.split(' ')[5] + (prior.color === 'w' ? '. ' : '… ') + prior.san : prior.san)) return false;
    if (!Number.isInteger(start) || start < 0 || start >= index || start + path.length !== index + 1 ||
        !path.every((code, offset) => code === moves[start + offset]?.lan) || event.payoff !== move.san) return false;
    if (!lifecycleIsPayoff(event)) return true;
    // Matching notation alone does not prove a knight was offered, accepted
    // and recovered. Replay the linked captures from the actual earlier root.
    const key = JSON.stringify([prior.before,prior.color,path,event.payoff,event.payoffSquare,event.beneficiary]);
    if (recoveries.get(event) === key) return true;
    const proof = inspectLine(prior.before, {pv:path}, {source:'game'})?.connection;
    const valid = proof?.mechanism === event.mechanism && proof.payoff === event.payoff &&
      proof.payoffSquare === event.payoffSquare && event.beneficiary === prior.color;
    if (valid) recoveries.set(event,key);
    return valid;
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
  const clearance = mechanism === 'square-clearance' && payoffIndex === 2 &&
    targetMove?.to === move.from && !targetMove.captured;
  const prose = clearance ? payoff + ' can use the vacated square on ' + move.from :
    recovery && payoff && payoffSquare && targetMove?.captured ? payoff + (status === 'verified' ? ' recovered the offered material' :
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
  if (lifecycleIsPayoff(event)) values.payoff = 'the offered material was recovered';
  const atoms = lifecycleIsPayoff(event) ? ['prior','recovery'] : mechanism === 'discovered-recovery' ? ['ray', 'acceptance', 'recovery'] : [mechanism];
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
    // The interposition templates introduce the SAN themselves. Keep the
    // actual checker and king squares in the second sentence, without an echo.
    if (mechanism === 'interposition' && values.tacticalDetail?.startsWith(move.san + ' blocks the ')) {
      addClaim(plan, 'tactical.interposition', status, { ...values,
        tacticalDetail: 'It' + values.tacticalDetail.slice(move.san.length) }, atoms, 0, options);
    } else {
      if (mechanism === 'interference') values.targets = 'the piece on ' + event.target;
      addClaim(plan, 'tactical.' + (mechanism === 'pin-break' ? 'break-pin' : mechanism), status, values, atoms, 0, options);
    }
  }
  if (lifecycle !== 'continued' && lifecycle !== 'refuted') {
    addClaim(plan, 'delivery.tactical-connection', status, values,
      event.contrast && plan.voice !== 'uninterested' ? [...atoms, 'comparison'] : atoms, 0, options);
  }
  if (event.contrast) addClaim(plan, 'delivery.alternative-line', 'engine-supported',
    { best: event.contrast.move }, ['comparison'], 1, { source: 'preferred' });
}

// Do not substitute an incidental motif for an explanation of an error,
// a recorded special event or a demonstrated continuation.
const boardFacts = new WeakMap();
function boardClaim(plan, move) {
  if (plan.consumer !== 'review' || !['Good','Best','Excellent','Great','Brilliant','Book','Unrated'].includes(plan.grade)) return false;
  const special = move.promotion ? move.promotion === 'q' ? 'promotion' : 'underpromotion' :
    move.isEnPassant() ? 'en-passant' : null;
  if (special) {
    addClaim(plan, 'promotion.' + special, 'legal', {move:move.san}, [special]);
    return true;
  }
  if (!boardFacts.has(move)) {
    const facts = inspectMove(move);
    const fact = ['double-check','discovered-check','fork','pin','skewer']
      .map(id => facts.find(item => item.id === id)).find(Boolean);
    boardFacts.set(move, fact);
  }
  const fact = boardFacts.get(move);
  if (!fact) return false;
  if (fact.id === 'fork') {
    if (fact.targets.length !== 2 || fact.attackers.length !== 1) return false;
    addClaim(plan, 'tactical.fork', 'geometric', { attacker: describePiece(fact.attackers[0]),
      targets: fact.targets.map(describePiece).join(' and ') }, ['fork']);
  } else {
    const id = fact.id === 'pin' ? fact.subtype + '-pin' : fact.id;
    addClaim(plan, 'tactical.' + id, fact.id === 'discovered-check' ? 'legal' : fact.status, { move: move.san }, [id]);
  }
  return true;
}

const lifecycleIsPayoff = event => event.lifecycle === 'continued' && event.mechanism === 'discovered-recovery';
// Board objects are immutable in River. Check the complete prefix, including
// SAN and both FENs, once per move object, and detect edited copies.
const replayed = new WeakMap();
function legalPrefix(moves, index) {
  for (let i = 0; i <= index; i++) {
    const m = moves[i];
    if (!m || i && moves[i-1].after !== m.before || tileCode(m) !== m.lan) return false;
    const stamp = [m.before,m.lan,m.san,m.after,m.color,m.piece,m.captured,m.flags].join('|');
    if (replayed.get(m) === stamp) continue;
    try {
      const actual = new Chess(m.before).move(m.lan);
      if (['before','after','san','color','piece','captured','flags'].some(k=>actual[k]!==m[k])) return false;
    } catch { return false; }
    replayed.set(m,stamp);
  }
  return true;
}

const verifiedProofs = new WeakMap();
function currentProof(event, entry, moves, index, consumer) {
  if (!event || consumer === 'preview' || event.lifecycle === 'continued') return true;
  // A stale cached explanation can have a perfectly legal first SAN. Verify
  // the complete projection from this report's lines before permitting reuse.
  const following = consumer === 'review' ? moves.slice(index+1,index+9) : [];
  const key = JSON.stringify([consumer, entry, moves[index-1], moves[index], following]);
  if (verifiedProofs.get(event) === key) return true;
  const fresh = entryTactics(entry, moves[index], following, moves[index-1]).some(candidate =>
    Object.keys({...candidate,...event}).every(k => JSON.stringify(candidate[k]) === JSON.stringify(event[k])));
  if (fresh) verifiedProofs.set(event,key);
  return fresh;
}

const observed = new WeakMap();
function changedFeature(move) {
  if (!observed.has(move)) {
    const hand = new Chess(move.before);
    if (hand.inCheck()) {
      observed.set(move, null);
      return null;
    }
    const before = positionFeatures(hand);
    observed.set(move, positionFeatures(new Chess(move.after)).find(item =>
      item.id !== 'distant-opposition' && item.color === move.color && item.squares.includes(move.to) &&
      (routes['position.' + item.id] || routes['endgame.' + item.id]) &&
      !before.some(other => other.id === item.id && other.color === item.color && other.text === item.text)));
  }
  return observed.get(move);
}

export function planMove({ moves, index, entry, grade, voice, viewer = 'both', recent = [], opening,
  terminal, quiet, consumer = 'review', origin = 'recorded', start = 0, comparison, continued, expanded = true }) {
  const move = moves[index];
  const stale = entry && (entry.index != null && consumer === 'review' && entry.index !== index + 1 ||
    entry.move && entry.move !== move.san || entry.color && entry.color !== move.color ||
    entry.played?.pv?.length && entry.played.pv[0] !== move.lan);
  const ranked = rankTactics([...(entry?.tactical ?? []), ...(continued ? [continued] : [])], grade, recent);
  const rejected = [];
  const event = ranked.find(row => {
    const reason = stale || entry?.provisional && row.event.status !== 'verified' ? 'stale entry' : row.repeated ? 'repetition' : !validEvent(row.event, move, moves, index, consumer) ? 'stale or missing route' :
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
  if (!legalPrefix(moves,index)) {
    plan.rejected.push({ reason: 'invalid branch prefix' }); return plan;
  }
  if (stale || !currentProof(event,entry,moves,index,consumer)) { plan.rejected.push({ reason: 'stale entry' }); return plan; }
  plan.validated = true;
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
  } else if (!boardClaim(plan, move) && quiet && !/[+#]/.test(move.san)) {
    const feature = changedFeature(move);
    if (feature) addClaim(plan, (routes['position.' + feature.id] ? 'position.' : 'endgame.') + feature.id,
      'geometric', { observation: feature.text }, [feature.id]);
  }
  if (!terminal && !opening && !entry?.provisional && routes['grade.' + grade.toLowerCase()])
    addClaim(plan, 'grade.' + grade.toLowerCase(), 'verified', {}, ['reaction'], 20, { tense:'actual' });
  if (!terminal && consumer === 'experiment' && comparisonForMove(comparison, move)) {
    const route = 'variation.' + (comparison.context ?? comparison.relation);
    if (routes[route]) addClaim(plan, route, 'engine-supported', comparison, ['comparison'], 18,
      { source: 'comparison', provenance: { originalMove: 'recorded', variantMove: 'experiment' } });
  }
  if (!event && opening) plan.requiredAtoms = ['name'];
  if (event) {
    plan.requiredAtoms = [mechanism];
    if (lifecycleIsPayoff(event)) plan.requiredAtoms = ['prior','recovery'];
    else if (mechanism === 'discovered-recovery' && ['created','executed'].includes(event.lifecycle))
      plan.requiredAtoms = ['ray','acceptance','recovery'];
  }
  if (terminal) plan.requiredAtoms = [move.san.endsWith('#') ? 'mate' : 'draw'];
  return plan;
}
