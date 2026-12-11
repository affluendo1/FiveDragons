import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../coach-dialogue/', import.meta.url);
const source = readFileSync(new URL('dialogue-library-v3.json', root));
const bible = readFileSync(new URL('dialogue-bible-v3.md', root), 'utf8');
const audit = readFileSync(new URL('approved-variants.txt', root), 'utf8');
const sourceProof = /^# Source SHA-256 (\w+)$/m.exec(audit)?.[1];
if (createHash('sha256').update(source).digest('hex') !== sourceProof) {
  throw new Error('Audit the dialogue variants before building a changed source.');
}
const { version, counts, fields, scenarios, personalities, defaultPersonality } = JSON.parse(source);
const markdownPools = [...bible.matchAll(/^### `([^`]+)`/gm)].map(([, id]) => id);
const markdownVariants = new Set([...bible.matchAll(/^- `([\w.-]+\.[eau]\.\d+)`/gm)].map(([, id]) => id));
const byId = new Map(scenarios.map(scenario => [scenario.id, scenario]));
if (byId.size !== counts.pools || byId.size !== markdownPools.length || markdownPools.some(id => !byId.has(id)) ||
    Object.keys(fields).length !== counts.fields) throw new Error('Dialogue source counts or scenario IDs disagree.');
const allIds = new Set();
const totals = Object.fromEntries(personalities.map(voice => [voice, 0]));
for (const { id, variants } of scenarios) {
  for (const voice of personalities) {
    if (!variants.some(variant => variant.personality === voice)) throw new Error('Missing ' + voice + ' in ' + id);
  }
  for (const variant of variants) {
    const tokens = [...new Set([...variant.text.matchAll(/\{(\w+)\}/g)].map(([, token]) => token))].sort();
    if (allIds.has(variant.id) || !markdownVariants.has(variant.id) || !variant.id.startsWith(id + '.') ||
        !personalities.includes(variant.personality) ||
        (variant.humour && variant.personality !== 'enthusiastic') ||
        !['shared', 'your', 'opponent'].includes(variant.perspective) ||
        tokens.some(token => !(token in fields)) ||
        tokens.join() !== [...variant.requiredFields].sort().join()) throw new Error('Invalid dialogue variant ' + variant.id);
    allIds.add(variant.id);
    totals[variant.personality]++;
  }
}
if (allIds.size !== counts.variants || allIds.size !== markdownVariants.size ||
    personalities.some(voice => totals[voice] !== counts.perPersonality[voice])) throw new Error('Dialogue variant counts disagree.');

const scoreFields = new Set(['eval', 'bestEval', 'replyEval', 'runnerUpEval', 'previousEval', 'afterEval', 'beforeEval']);
const pools = {};
for (const rule of audit.split(/\r?\n/)) {
  if (!rule.trim() || rule.startsWith('#')) continue;
  const [id, ...ids] = rule.trim().split(/\s+/);
  const candidates = byId.get(id)?.variants;
  if (!candidates || pools[id] || ids.some(key => key !== '*' && !candidates.some(variant => variant.id === id + '.' + key))) {
    throw new Error('Invalid variant approval: ' + rule);
  }
  pools[id] = candidates.filter(variant => (ids.includes('*') || ids.includes(variant.id.slice(id.length + 1))) &&
    !variant.extraGuards.length && !variant.requiredFields.some(token => scoreFields.has(token)))
    .map(({ id, personality, perspective, humour, text, requiredFields }) => [id, personality, perspective, humour, text, requiredFields]);
}

const data = { version, counts, defaultPersonality, personalities, pools };
const json = JSON.stringify(data) + '\n';
const output = new URL('../pavilion/coach-lines.json', import.meta.url);
if (process.argv.includes('--check')) {
  if (readFileSync(output, 'utf8') !== json) throw new Error('Rebuild the coach catalogue with npm run coach:build.');
} else writeFileSync(output, json);
console.log(Object.keys(pools).length + ' audited pools, ' + Object.values(pools).flat().length + ' variants of ' + counts.variants);
