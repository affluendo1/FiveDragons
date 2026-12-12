import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { routes, blockedState } from '../pavilion/coach-routes.js';
import { isRedundantTemplate, safeWording } from '../pavilion/coach-wording.js';

export const digest = data => createHash('sha256').update(data).digest('hex');
const bytes = name => readFileSync(new URL('../coach-dialogue/' + name, import.meta.url));
const schema = JSON.parse(bytes('v5-bank.schema.json'));
const variantSchema = schema.properties.variants.items;
const raw = bytes('v5-scenario-manifest.json');
export const manifestHash = digest(raw);
export const manifest = JSON.parse(raw);
const scenarios = new Map(manifest.scenarios.map(row => [row.id, row]));
const record = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const subset = (a, b) => Array.isArray(a) && a.every(value => b.includes(value));
const allowed = (value, names) => record(value) && subset(Object.keys(value), names);
const uniqueStrings = values => Array.isArray(values) && values.every(value => typeof value === 'string') &&
  new Set(values).size === values.length;
export const fingerprint = variant => digest(JSON.stringify(Object.keys(variant).sort().map(key => [key, variant[key]])));

for (const [id, rule] of Object.entries(routes)) {
  const row = scenarios.get(id);
  if (row?.status !== 'shared' || !subset(rule.fields, [...row.required, ...row.optional]) ||
      !subset(row.required, rule.fields) || !subset(rule.scopes, row.confidence) || !subset(rule.slots, row.slots))
    throw new Error('Projection exceeds frozen contract ' + id);
}

// Enforce the closed exchange schema before considering editorial/runtime gates.
function shape(v) {
  const spec = variantSchema.properties;
  return allowed(v, Object.keys(spec)) && variantSchema.required.every(key => Object.hasOwn(v, key)) &&
    typeof v.id === 'string' && v.id.trim() && typeof v.template === 'string' && v.template.trim() &&
    typeof v.scenario === 'string' && new RegExp(spec.scenario.pattern).test(v.scenario) &&
    spec.voice.enum.includes(v.voice) && spec.slot.enum.includes(v.slot) && typeof v.approved === 'boolean' &&
    (!Object.hasOwn(v, 'notes') || typeof v.notes === 'string') &&
    (!Object.hasOwn(v, 'claimIds') || uniqueStrings(v.claimIds));
}

const prohibited = /\b(?:guaranteed|unavoidable|has to play|must play|no other move|only (?:reply|legal move|move)|forced (?:mate|win|response)|centipawns?|idiot|stupid)\b/i;
const causal = /\b(?:because|forces?|wins?|loses?|attacks?|pins?|checkmates?|sacrifices?|guarantees?|hangs?)\b/i;
function risky(v) {
  return prohibited.test(v.template) || !safeWording(v.template.replace(/\{\w+\}/g, 'field')) ||
    /\{(?:mechanism|tacticStatus)\}/.test(v.template) ||
    (/^(?:grade|opening|position|endgame)\./.test(v.scenario) &&
      (causal.test(v.template) || /\b(?:should|must|always|best plan|intended)\b/i.test(v.template))) ||
    /\b(?:the|an?)\s+\{(?:attacker|defender|targets)\}/i.test(v.template) ||
    isRedundantTemplate(v.template, { id: v.scenario });
}

function guardValid(g, v, rule) {
  if (!rule || !allowed(g, ['fingerprint','context','scope','consumer','tense','claims','requires','excludes','fixtures','decision']) ||
      !rule.scopes.includes(g.scope) || !rule.consumers.includes(g.consumer) ||
      !['actual','conditional','summary'].includes(g.tense) || g.fingerprint !== fingerprint(v) ||
      !['test-only','approved'].includes(g.decision) || !uniqueStrings(g.claims) || !g.claims.length ||
      !uniqueStrings(g.requires ?? []) || !uniqueStrings(g.excludes ?? []) ||
      !uniqueStrings(g.fixtures) || g.fixtures.length < 2 || g.fixtures.some(ref => !ref.trim()) ||
      !subset(v.claimIds ?? [], g.claims) || g.claims.some(id => !/^[a-z][a-z-]*$/.test(id)) ||
      g.claims.some(id => [...g.requires ?? [], ...g.excludes ?? []].includes(id))) return false;
  if (g.context !== undefined && (g.consumer !== 'review' || !['ordinary','explain'].includes(g.context))) return false;
  if ((g.consumer === 'summary') !== (g.tense === 'summary')) return false;
  if (g.scope === 'conditional' && (g.tense !== 'conditional' ||
      !/\b(?:if|could|can|would|might|in this line)\b|\{(?:tacticalDetail|payoff)\}/i.test(v.template))) return false;
  if (g.scope === 'verified' && g.tense === 'conditional') return false;
  if (g.scope === 'geometric' && /\b(?:wins?|loses?|captures?|trapped|cannot escape)\b/i.test(v.template)) return false;
  if (v.slot === 'reaction' && (causal.test(v.template) || g.claims.join() !== 'reaction')) return false;
  if (v.scenario.startsWith('mate.') && (g.claims.join() !== 'mate' || g.scope !== 'verified')) return false;
  if (v.scenario.startsWith('opening.') && g.claims.join() !== 'name') return false;
  if (v.scenario.startsWith('variation.') && g.claims.join() !== 'comparison') return false;
  if (g.requires?.some(id => g.excludes?.includes(id))) return false;
  if (g.consumer === 'experiment' && /\b(?:in the game|actually played|recorded game|in the original)\b/i.test(v.template)) return false;
  if (v.slot === 'comparison' && !/\{(?:originalMove|best)\}/.test(v.template)) return false;
  if (v.slot === 'turning-point' && !v.template.includes('{turningMove}')) return false;
  return true;
}

// A review receipt is a separate, version-bound developer decision. The writing
// bank and its metadata cannot promote themselves. Test decisions never qualify.
export const approvalKey = (v, guard) => digest(JSON.stringify([manifestHash, fingerprint(v), guard]));
export function compileBank(bank, sidecar, { testOnly = false, receipts = new Set() } = {}) {
  if (!allowed(bank, Object.keys(schema.properties)) || bank.version !== schema.properties.version.const ||
      !Array.isArray(bank.variants)) throw new Error('Invalid v5 envelope');
  const ids = new Map(), shapes = new Map();
  const variants = bank.variants.map(v => {
    if (!shape(v)) return { id: v?.id, invalid: ['schema'] };
    ids.set(v.id, (ids.get(v.id) ?? 0) + 1);
    const key = [v.scenario, v.voice, v.slot, v.template.toLowerCase().replace(/[^\p{L}\p{N}{}]+/gu,' ').trim()].join('/');
    shapes.set(key, (shapes.get(key) ?? 0) + 1);
    return { v, key };
  });
  if (sidecar && (!allowed(sidecar, ['version','manifestHash','variants']) || sidecar.version !== 1 ||
      sidecar.manifestHash !== manifestHash || !record(sidecar.variants) ||
      Object.keys(sidecar.variants).some(id => !ids.has(id)))) throw new Error('Stale or invalid approval sidecar');
  const compiled = [], counts = { authored: variants.length, schemaValid: 0, authorEligible: 0,
    bankApproved: 0, developerApproved: 0, compiled: 0, testCompiled: 0 };
  const records = variants.map(({ v, id, key, invalid }) => {
    if (invalid) return { id, reasons: invalid };
    counts.schemaValid++;
    const reasons = [], row = scenarios.get(v.scenario), rule = routes[v.scenario];
    const tokens = [...new Set([...v.template.matchAll(/\{(\w+)\}/g)].map(match => match[1]))];
    if (ids.get(v.id) > 1) reasons.push('duplicate id');
    if (shapes.get(key) > 1) reasons.push('duplicate wording');
    if (!row) reasons.push('unknown scenario');
    else if (!row.personas.includes(v.voice) || !row.slots.includes(v.slot)) reasons.push('voice/slot');
    else if (!subset(tokens, [...row.required, ...row.optional]) || !subset(row.required, tokens) ||
      /[{}]/.test(v.template.replace(/\{\w+\}/g,''))) reasons.push('tokens');
    if (!row || ['partial','unsupported'].includes(row.status) || blockedState[v.scenario]) reasons.push('authoring blocked');
    if (!reasons.length) counts.authorEligible++;
    if (!rule) reasons.push('no verified adapter');
    else {
      if (!rule.slots.includes(v.slot)) reasons.push('unwired slot');
      if (!subset(tokens, rule.fields)) reasons.push('unavailable field');
    }
    if (risky(v)) reasons.push('claim review');
    if (v.approved) counts.bankApproved++;
    else reasons.push('pending approval');
    const guard = sidecar && Object.hasOwn(sidecar.variants, v.id) && sidecar.variants[v.id];
    if (!guard) reasons.push('no sidecar');
    else if (!guardValid(guard, v, rule)) reasons.push('invalid proof guard');
    else if (guard.decision === 'approved') {
      if (!receipts.has(approvalKey(v, guard))) reasons.push('missing reviewed fixture receipt');
      else counts.developerApproved++;
    }
    else if (!testOnly) reasons.push('test only');
    // Preserve the writer's approval bit and the outstanding reason in the audit.
    // Quarantine is possible only for a valid test guard with no other blockers.
    const quarantine = testOnly === true && guard?.decision === 'test-only' &&
      reasons.length === 1 && reasons[0] === 'pending approval';
    if (!reasons.length || quarantine) compiled.push({ ...v, tokens, guard });
    return { id: v.id, reasons };
  });
  const invalid = records.filter(r => r.reasons.some(reason =>
    ['schema','duplicate id','duplicate wording','tokens','unknown scenario','voice/slot'].includes(reason)));
  if (invalid.length) compiled.length = 0; // avoid a partially accepted malformed bank
  counts[testOnly ? 'testCompiled' : 'compiled'] = compiled.length;
  return { version: 1, testOnly, manifestHash, sourceHash: digest(JSON.stringify(bank)),
    guardHash: digest(JSON.stringify(sidecar ?? null)), counts, records,
    invalid: invalid.length, compiled };
}
