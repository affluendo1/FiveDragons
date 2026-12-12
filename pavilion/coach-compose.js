import { hash, safeWording } from './coach-wording.js';
import { claimSource } from './coach-plan.js';
import { routes } from './coach-routes.js';

const limits = {
  enthusiastic: [3, 285], analytical: [4, 345], uninterested: [2, 155], 'uninterested-but-interested': [3, 250],
};
const explainLimits = {
  enthusiastic:[4,445], analytical:[5,510], uninterested:[3,235], 'uninterested-but-interested':[4,390],
};
export const explainLimit = voice => explainLimits[voice][1];
const order = ['primary', 'opening', 'secondary', 'continuation', 'consequence', 'comparison', 'closing', 'reaction'];
const includes = (items, all) => items.every(item => all.includes(item));

// Deliberately no browser loader. Installation requires a build-time caller with
// a compiled artifact and a positive route allowlist. An empty list rolls back.
export function createResolver(artifact, { mode = 'legacy', enabled = [] } = {}) {
  if (!['legacy', 'test-only', 'approved'].includes(mode) || !artifact || artifact.version !== 1 ||
      artifact.invalid || (mode === 'approved' && artifact.testOnly)) throw new Error('Invalid coach artifact or mode');
  const pools = new Map();
  for (const variant of artifact.compiled) {
    const quarantined = mode === 'test-only' && artifact.testOnly === true && variant.guard.decision === 'test-only';
    if ((!variant.approved && !quarantined) || !routes[variant.scenario] ||
        (mode === 'approved' && variant.guard.decision !== 'approved')) throw new Error('Unapproved component');
    const key = variant.scenario + '/' + variant.voice;
    if (!pools.has(key)) pools.set(key, []);
    pools.get(key).push(variant);
  }
  const switches = new Set(enabled);
  return Object.freeze({ mode, expandedReview:artifact.expandedReview === true && switches.size>0, version: [mode, artifact.manifestHash, artifact.sourceHash, artifact.guardHash, ...enabled].join('/'),
    resolve(plan, ledger = []) {
      return { ...compose(plan, pools, id => mode !== 'legacy' && switches.has(id), ledger, artifact.sourceHash),
        catalogue: { mode, version: 5, source: artifact.fileHash ?? artifact.sourceHash,
          manifest: artifact.manifestHash, guards: artifact.guardHash } };
    } });
}

function render(variant, fields) {
  const text = variant.template.replace(/\{(\w+)\}/g, (_, name, i) => {
    const value = fields[name];
    const start = !i || /[.!?]\s+$/.test(variant.template.slice(0,i));
    if (name === 'observation') return value.replace(/\.$/, '');
    return start && /^(?:the |a |an )/.test(value) ? value[0].toUpperCase() + value.slice(1) : value;
  }).replace(/([.!?])\.(?=\s|$)/g, '$1').trim();
  if (!safeWording(text) || /\b(the|an?)\s+(?:the|an?)\b/i.test(text) || /\s[,.]|\s{2,}/.test(text)) return null;
  return /[.!?…”]$/.test(text) ? text : text + '.';
}

function incompatible(plan, claim, v, ledger) {
  const g = v.guard;
  if (g.context && g.context !== plan.context) return 'delivery context';
  if (claim.slot && claim.slot !== v.slot) return 'different role';
  if (v.voice !== plan.voice || !routes[claim.route]?.slots.includes(v.slot)) return 'voice/slot';
  if (claim.source !== claimSource(plan, claim.route) || !Number.isFinite(claim.step) || claim.step < 0 ||
      claim.root !== plan.root || claim.branch !== plan.branch || claim.episode !== plan.episode ||
      claim.viewer !== plan.viewer || claim.actor !== plan.actor || claim.beneficiary !== plan.beneficiary || claim.ply !== plan.ply ||
      claim.mechanism !== plan.mechanism || claim.lifecycle !== plan.lifecycle || claim.tense !== plan.tense ||
      g.consumer !== plan.consumer || g.tense !== claim.tense) return 'incompatible route';
  if (plan.consumer === 'summary' && !g.claims.includes(({ 'turning-point': claim.route === 'narrative.tactical-episode' ? 'episode' : 'turn',
    transition: 'transition', character: 'character', closing: 'finish' })[v.slot])) return 'incompatible narrative slot';
  if (claim.scope !== g.scope || !routes[claim.route].scopes.includes(claim.scope)) return 'unsupported proof';
  if (!includes(g.claims, claim.atoms) || !includes(claim.atoms, g.claims)) return 'claim mismatch';
  const missing = v.tokens.find(token => !claim.fields[token] || !claim.provenance[token]);
  if (missing) return 'missing field ' + missing;
  for (const token of v.tokens) {
    const expected = token === 'originalMove' ? 'recorded' : token === 'variantMove' ? 'experiment' :
      ['move','priorMove'].includes(token) ? plan.origin : claim.source;
    if (claim.provenance[token] !== expected) return 'incompatible field source';
  }
  if (ledger.slice(-2).some(previous => previous.components?.some(item => item.id === v.id))) return 'repetition';
}

function compose(plan, pools, active, ledger, version) {
  const summary = plan.consumer === 'summary';
  const rejected = [...plan.rejected], options = [], eligible = [];
  const seed = [version, plan.episode, plan.viewer, plan.voice].join('/');
  for (const claim of plan.claims) {
    const pool = pools.get(claim.route + '/' + plan.voice);
    if (!pool?.length || !active(claim.route)) {
      rejected.push({ route: claim.route, reason: !pool?.length ? 'no approved component' : 'route disabled' });
      continue;
    }
    for (const v of pool) {
      const reason = incompatible(plan, claim, v, ledger);
      const text = !reason && render(v, claim.fields);
      if (!text) { rejected.push({ id: v.id, reason: reason || 'grammar' }); continue; }
      if (ledger.slice(-8).some(previous => previous.text === text)) {
        rejected.push({id:v.id,reason:'recent wording'}); continue;
      }
      const slot = v.slot;
      const recent = ledger.slice(-8).some(previous => previous.components?.some(item => item.id === v.id));
      const rank = (claim.route.startsWith('delivery.') ? 0 : 4) + hash(seed + v.id) - (recent ? 2 : 0);
      eligible.push({ id: v.id, route: claim.route, slot, voice: v.voice });
      options.push({ v, text, claim, slot, rank });
    }
  }
  const [budget, length] = (plan.context==='explain' ? explainLimits : limits)[plan.voice];
  const selected = [], atoms = new Set(), forbidden = new Set(), used = new Set();
  let step = -1, text = '';
  const sorted = options.sort((a, b) => (summary ? a.claim.step - b.claim.step :
    order.indexOf(a.slot) - order.indexOf(b.slot)) || b.rank - a.rank || a.v.id.localeCompare(b.v.id));
  for (const { v, claim, text: part, slot } of sorted) {
    const g = v.guard;
    const reason = selected.some(item => item.id === v.id) && selected.at(-1)?.slot !== 'transition' ? 'repetition' :
      claim.step < step ? 'chronology' :
      g.claims.some(id => atoms.has(id) && !(summary && id === 'turn' && step < claim.step) || forbidden.has(id)) || g.excludes?.some(id => atoms.has(id)) ? 'redundant or exclusive claim' :
      g.requires?.some(id => !atoms.has(id)) ? 'missing prerequisite' :
      used.has(slot) && !(summary && slot === 'turning-point' && claim.step !== step) ? 'slot occupied' :
      !selected.length && (['reaction','secondary','transition'].includes(slot) ||
        slot === 'comparison' && plan.event || /^(?:also|then|and |in that line)/i.test(part)) ? 'missing primary' :
      selected.length >= (summary ? 5 : budget) || text.length + part.length + 1 > (summary ? 550 :
        slot === 'opening' ? length + claim.fields.openingName.length : length) ? 'length' : null;
    if (reason) { rejected.push({ id: v.id, reason }); continue; }
    step = claim.step;
    used.add(slot);
    g.claims.forEach(id => atoms.add(id));
    g.excludes?.forEach(id => forbidden.add(id));
    selected.push({ id: v.id, route: claim.route, claims: g.claims, slot, step });
    text = text ? text + ' ' + part : part;
  }
  // Never replace a complete causal explanation with half the story.
  const incomplete = selected.some((component, i) => component.slot === 'transition' &&
    (selected[i+1]?.slot !== 'turning-point' || selected[i+1].step !== component.step + .5)) || (plan.requiredAtoms ?? []).some(id => !atoms.has(id));
  if (incomplete && !summary) {
    const complete = options.find(item => item.slot === 'primary' &&
      includes(plan.requiredAtoms ?? [], item.claim.atoms) && !item.v.guard.requires?.length && item.text.length <= length);
    if (complete) {
      const { v, claim, slot, text: single } = complete;
      return { eligible, rejected, message: { id: v.id, scenario: claim.route, personality: plan.voice,
        components: [{ id: v.id, route: claim.route, slot, claims: claim.atoms, step: claim.step }],
        families: [], canonical: single.toLowerCase(), text: single, shape: v.id, tacticalKey: plan.delivery?.key } };
    }
  }
  const first = selected[0];
  return { eligible, rejected, fallback: incomplete ? 'incomplete explanation' : !first ? 'no eligible component' : undefined,
    message: !incomplete && first ? { id: first.id, scenario: first.route, components: selected,
      text, personality: plan.voice, shape: first.id, canonical: text.toLowerCase(), families: [],
      tacticalKey: plan.delivery?.key } : null };
}
