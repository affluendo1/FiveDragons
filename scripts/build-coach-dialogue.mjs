import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../coach-dialogue/', import.meta.url);
const source = readFileSync(new URL('dialogue-bible-v2.md', root), 'utf8');
const audit = readFileSync(new URL('approved-variants.txt', root), 'utf8');
const sourceProof = /^# Source SHA-256 (\w+)$/m.exec(audit)?.[1];
if (createHash('sha256').update(source).digest('hex') !== sourceProof) {
  throw new Error('The dialogue bible changed. Review variant approvals against the new source before rebuilding.');
}
const pools = new Map();
let pool, actor;
for (const line of source.split(/\r?\n/)) {
  const id = /^### `([^\x60]+)`/.exec(line)?.[1];
  if (id) {
    if (pools.has(id)) throw new Error('Duplicate pool: ' + id);
    pool = { your: [], opponent: [], shared: [], detail: [] };
    pools.set(id, pool);
    actor = 'detail';
  } else if (/^#{2,3} /.test(line)) pool = null;
  else if (pool && line.startsWith('**Your move**')) actor = 'your';
  else if (pool && line.startsWith('**Opponent’s move**')) actor = 'opponent';
  else if (pool && line.startsWith('**Shared standalone pool')) actor = 'shared';
  else if (pool && line.startsWith('- ')) pool[actor].push(line.slice(2));
}
const validModes = new Set(['OBS', 'EXPLAIN', 'TEACH', 'HUMOUR', 'REACTION']);
const active = {};
for (const rule of audit.split(/\r?\n/)) {
  if (!rule.trim() || rule.startsWith('#')) continue;
  const [id, mode, ...selections] = rule.trim().split(/\s+/);
  const pool = pools.get(id);
  if (!pool || !(validModes.has(mode) || mode === 'TAGGED')) throw new Error('Invalid review rule: ' + rule);
  for (const [actor, list] of Object.entries(pool)) {
    const selected = selections.find(selection => selection.startsWith(actor + ':'))?.split(':')[1].split(',') ?? [];
    const indexes = mode === 'TAGGED' && !selections.length
      ? list.map((line, index) => /^\[(OBS|EXPLAIN|TEACH|HUMOUR|REACTION)\]/.test(line) && !/\[.+\].*\[/.test(line) ? index + 1 : 0).filter(Boolean)
      : selected.flatMap(value => {
        const [first, last = first] = value.split('-').map(Number);
        return Array.from({ length: last - first + 1 }, (_, index) => first + index);
      });
    for (const index of indexes) {
      const original = list[index - 1];
      if (!original) throw new Error('Missing variant: ' + [id, actor, index].join('/'));
      const tag = /^\[(\w+)\]\s*/.exec(original);
      const text = original.slice(tag?.[0].length ?? 0);
      const voice = mode === 'TAGGED' ? tag?.[1] : mode;
      if (!validModes.has(voice) || /[[\]]/.test(text)) throw new Error('Unreviewed variant: ' + original);
      const fields = [...new Set([...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]))];
      if (/[{}]/.test(text.replaceAll(/\{\w+\}/g, ''))) throw new Error('Malformed field: ' + original);
      const variants = active[id] ??= [];
      const key = actor + '-' + index;
      if (variants.some(variant => variant[0] === key)) throw new Error('Duplicate approval: ' + id + '/' + key);
      variants.push([key, actor, voice, text, fields]);
    }
  }
}
const sourceVariants = [...pools.values()].flatMap(pool => Object.values(pool).flat()).length;
const sourceComponents = [...pools.values()].filter(pool => pool.detail.length && !pool.your.length && !pool.opponent.length && !pool.shared.length).length;
const data = { version: '2.0.0', sourcePools: pools.size - sourceComponents, sourceComponents, sourceVariants, pools: active };
const json = JSON.stringify(data) + '\n';
const output = new URL('../pavilion/coach-lines.json', import.meta.url);
if (process.argv.includes('--check')) {
  if (readFileSync(output, 'utf8') !== json) throw new Error('Rebuild the coach catalogue with npm run coach:build.');
} else writeFileSync(output, json);
console.log(Object.keys(active).length + ' enabled pools, ' + Object.values(active).flat().length + ' approved lines of ' + sourceVariants);
