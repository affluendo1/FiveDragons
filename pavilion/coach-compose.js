import { history, relationship } from './coach-diversity.js';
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
  return Object.freeze({ mode, diverse:artifact.diverse===true && switches.size>0, expandedReview:artifact.expandedReview === true && switches.size>0, version: [mode, artifact.manifestHash, artifact.sourceHash, artifact.guardHash, ...enabled].join('/'),
    resolve(plan, ledger = [], cross = []) {
      return { ...compose(plan, pools, id => mode !== 'legacy' && switches.has(id), ledger, artifact.sourceHash, cross, artifact.diverse),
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
      claim.mechanism !== plan.mechanism || claim.lifecycle !== plan.lifecycle || (claim.tense !== plan.tense && !(plan.react && claim.route==='grade.'+plan.grade.toLowerCase() &&
        claim.scope==='verified' && claim.tense==='actual' && claim.source===plan.origin)) ||
      g.consumer !== plan.consumer || g.tense !== claim.tense) return 'incompatible route';
  if (plan.consumer === 'summary' && !g.claims.includes(({ 'turning-point': claim.route === 'narrative.tactical-episode' ? 'episode' : 'turn',
    transition: 'transition', character: 'character', closing: 'finish' })[v.slot])) return 'incompatible narrative slot';
  if (claim.scope !== g.scope || !routes[claim.route].scopes.includes(claim.scope)) return 'unsupported proof';
  if (!includes(g.claims, claim.atoms) || !includes(claim.atoms, g.claims)) return 'claim mismatch';
  const missing = v.tokens.find(token => !claim.fields[token] || !claim.provenance[token]);
  if (missing) return 'missing field ' + missing;
  for (const token of v.tokens) {
    const expected = token === 'originalMove' ? 'recorded' : token === 'variantMove' ? 'experiment' :
      ['move','priorMove'].includes(token) || (claim.route==='tactical.fork' && claim.scope==='conditional' &&
      ['attacker','targets'].includes(token)) ? plan.origin : claim.source;
    if (claim.provenance[token] !== expected) return 'incompatible field source';
  }
  if (ledger.slice(-2).some(previous => previous.components?.some(item => item.id === v.id))) return 'repetition';
}

function compose(plan, pools, active, ledger, version, cross, diverse) {
  const seen=history(ledger), other=history(cross);
  const summary = plan.consumer === 'summary';
  const rejected = [...plan.rejected], options = [], eligible = [];
  const supporting=plan.claims.some(c=>c.slot==='secondary');
  const seed = [version, plan.episode, plan.viewer, plan.voice].join('/');
  for (const claim of plan.claims) {
    const fact=relationship(claim,plan);
    if (diverse && fact && seen.facts.has(fact) && plan.context==='ordinary') {
      rejected.push({route:claim.route,reason:'unchanged relationship'});
      continue;
    }
    if (diverse && claim.route.startsWith('grade.') && (!plan.react ||
        ledger.slice(-3).some(m=>m?.components?.some(c=>c.slot==='reaction')))) continue;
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
      const cost=diverse ? seen.cost(v.id,text)+other.cost(v.id,text) : 0;
      // A complete illustration of this same conditional episode is a peer
      // of its dedicated tactic. Do not permanently bury the older wording.
      const sameLine = diverse && claim.route==='delivery.tactical-connection' &&
        claim.scope==='conditional' && ['interference','x-ray','zwischencheck'].includes(plan.mechanism);
      const rank = (claim.route.startsWith('delivery.') && !sameLine ? 0 : 10000) +
        hash(diverse ? [v.id,seed,plan.context].join('/') : seed + v.id) - (recent ? 2 : 0) - cost;
      eligible.push({ id: v.id, route: claim.route, slot, voice: v.voice });
      const spent=seen.ids.has(v.id)||other.ids.has(v.id);
      // A new capture or support relationship can carry an independent
      // observation. Don't repeat a caption just to decorate a lone fact.
      if (diverse && spent && (slot==='reaction' ||
          !plan.event && (slot==='secondary' && (seen.texts.has(text)||other.texts.has(text)) ||
          !supporting && ['delivery.quiet-evidence','delivery.first-move-purpose'].includes(claim.route)))) {
        rejected.push({id:v.id,reason:'optional wording spent'});
        continue;
      }
      options.push({ v, text, claim, slot, rank, fact });
    }
  }
  const [budget, length] = (plan.context==='explain' ? explainLimits : limits)[plan.voice];
  const selected = [], atoms = new Set(), forbidden = new Set(), used = new Set();
  let step = -1, text = plan.anchor?.text ?? '';
  // A complete experimental comparison may stand on its own. Don't
  // exhaust every primary before considering the other equivalent slot.
  const interchangeable=diverse && plan.consumer==='experiment' && !plan.event &&
    !options.some(x=>x.slot==='primary'&&!x.claim.route.startsWith('variation.'));
  function priority({claim,slot,v}) {
    if (interchangeable && claim.route.startsWith('variation.')) return 0;
    if (diverse && !summary) {
      // A self-contained ending is an alternative to another statement
      // of the same terminal fact. A recovery still needs its ray first.
      if (claim.scope==='verified' && (claim.atoms.includes('mate') || claim.atoms.includes('draw'))) return 0;
      if (plan.event && claim.route.startsWith('tactical.') && v.tokens.includes('payoff')) {
        if (v.guard.requires?.includes('ray')) return order.indexOf(plan.context==='explain' ? slot : 'continuation');
        if (claim.scope==='conditional' && !v.guard.requires?.length) return 0;
      }
    }
    return order.indexOf(slot);
  }
  const sorted = options.sort((a, b) => (summary ? a.claim.step - b.claim.step :
    priority(a) - priority(b)) || b.rank - a.rank || a.v.id.localeCompare(b.v.id));
  const sortedLead=sorted[0];
  if(diverse && !summary && sortedLead && seen.sequences.size) {
    // Break ties between similar secondary choices with the same
    // observation. Keep the original ranking for causal dependencies.
    for(const option of options)if(option.slot==='secondary' &&
        seen.sequences.has(sortedLead.v.id+'/'+option.v.id))option.rank-=40;
    sorted.sort((a,b)=>priority(a)-priority(b)||b.rank-a.rank||a.v.id.localeCompare(b.v.id));
  }
  for (const { v, claim, text: part, slot, fact } of sorted) {
    const g = v.guard;
    const reason = diverse && slot==='reaction' && (selected.length>1 || text.length>125 ||
        plan.event && !plan.anchor && !['capture-attacker','abandoned-defence'].some(id=>atoms.has(id))) ? 'preserve concise lead' :
      selected.some(item => item.id === v.id) && selected.at(-1)?.slot !== 'transition' ? 'repetition' :
      plan.prefix && (plan.prefix.length+1+part.length>length || plan.prefix.includes(claim.fields.best)) ? 'comparison already covered or too long' :
      claim.step < step ? 'chronology' :
      g.claims.some(id => atoms.has(id) && !(summary && id === 'turn' && step < claim.step) || forbidden.has(id)) || g.excludes?.some(id => atoms.has(id)) ? 'redundant or exclusive claim' :
      g.requires?.some(id => !atoms.has(id)) ? 'missing prerequisite' :
      used.has(slot) && !(summary && slot === 'turning-point' && claim.step !== step) ? 'slot occupied' :
      !selected.length && !plan.anchor && (['reaction','secondary','transition'].includes(slot) ||
        slot === 'comparison' && plan.event || /^(?:also|then|and |in that line)/i.test(part)) ? 'missing primary' :
      selected.length >= (summary ? 5 : budget) || text.length + part.length + 1 > (summary ? 550 :
        slot === 'opening' ? length + claim.fields.openingName.length : length) ? 'length' : null;
    if (reason) { rejected.push({ id: v.id, reason }); continue; }
    step = claim.step;
    used.add(slot);
    g.claims.forEach(id => atoms.add(id));
    g.excludes?.forEach(id => forbidden.add(id));
    selected.push({ id: v.id, route: claim.route, claims: g.claims, slot, step,
      ...(diverse && {text:part, fact, ...((seen.ids.has(v.id)||other.ids.has(v.id)) && {reuse:'compatible wording exhausted'})}) });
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
      tacticalKey: plan.delivery?.key, ...(plan.anchor && {anchor:plan.anchor.id,
        codes:plan.anchor.codes,tacticalKey:plan.anchor.tacticalKey}) } : null };
}
