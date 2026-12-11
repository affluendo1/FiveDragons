import { readFile, writeFile } from 'node:fs/promises';

const source = name => readFile(new URL('../coach-workbook/' + name, import.meta.url), 'utf8');
const [base, expansion, templates, placeholderSpec, html, runtime] = await Promise.all([
  source('scenarios.json'), source('expansion.txt'), source('components.txt'),
  source('placeholders.txt'), source('workbook.html'), source('workbook.js'),
]);
const columns = doc => doc.trim().split(/\r?\n/).filter(line => line && !line.startsWith('# ')).map(line => line.split('|'));
const groups = JSON.parse(base);
const coverageOf = id => /mate|draw|repetition|stalemate/.test(id) ? 'draw,history' : /fork|pin|tempo|skewer|discovered/.test(id) ? 'motif' : 'line';
function sourceFor(group) {
  if (group.startsWith('Mate') || group === 'Review grades') return 'pavilion/ledger-pass.js';
  if (group.includes('Strategy') || group.includes('Endgame')) return 'pavilion/open-wall.js';
  if (group === 'Tactics and material') return 'pavilion/tile-ideas.js';
  return 'pavilion/ledger.js';
}
for (const group of groups) for (const row of group.rows) {
  row.grade = group.name === 'Review grades' ? row.title : 'Any';
  row.motif = row.title;
  row.evidence = coverageOf(row.id).split(',');
  row.coverage = row.coverage === 'covered' ? 'Production or limited evidence' : 'Proposed detector';
  if (row.coverage.startsWith('Production')) row.source = sourceFor(group.name);
}
for (const line of expansion.trim().split(/\r?\n/)) {
  if (line.startsWith('# ')) groups.push({ name: line.slice(2), rows: [] });
  else if (line) {
    const [id, grade, motif, evidence, trigger, sample] = line.split('|');
    const flags = evidence.split(',');
    const partial = ['forced-evasion', 'book-transposition', 'catastrophe-conversion', 'royal-fork', 'pawn-fork',
      'knight-fork', 'threefold', 'fivefold', 'material-draw', 'fifty-move', 'seventy-five-move', 'mate-delayed', 'miss-drawing'].includes(id);
    const coverage = partial ? 'Limited detector or supported combination' : flags.includes('tablebase') ? 'Needs tablebase' :
      flags.includes('all-roots') ? 'Needs stronger verification' : flags.includes('history') ? 'Needs game-history evidence' : 'Proposed detector';
    groups.at(-1).rows.push({ id, grade, motif, coverage, title: motif[0].toUpperCase() + motif.slice(1), trigger, sample,
      evidence: flags, ...(partial ? { source: sourceFor(groups.at(-1).name) } : {}) });
  }
}
const components = columns(templates).map(([id, role, evidence, template]) => ({ id, role, evidence: evidence.split(','), template }));
const usedBy = name => components.filter(item => item.template.includes('{' + name + '}')).map(item => item.role);
const placeholders = columns(placeholderSpec).map(([name, meaning, source, format, example]) => ({ name, meaning, source, format, example,
  roles: [...new Set(usedBy(name))], status: source.startsWith('Proposed') ? 'Proposed structured field' : 'Existing data or derived field' }));
const ids = new Set();
const known = new Set(placeholders.map(item => item.name));
for (const item of [...groups.flatMap(group => group.rows), ...components]) {
  if (ids.has(item.id)) throw new Error('Duplicate key ' + item.id);
  ids.add(item.id);
  for (const found of (item.sample ?? item.template).matchAll(/\{(\w+)\}/g)) {
    if (!known.has(found[1])) throw new Error('Unknown field ' + found[1]);
  }
}
const payload = JSON.stringify({ groups, components, placeholders }).replaceAll('<', '\\u003c');
const path = process.argv[2] || new URL('../public/BestMove-Coach-Writing-Workbook-v2.html', import.meta.url);
await writeFile(path, html.replace('__WORKBOOK_DATA__', () => payload).replace('__WORKBOOK_RUNTIME__', () => runtime));
console.log(groups.reduce((sum, group) => sum + group.rows.length, 0), 'scenarios,', components.length, 'components,', placeholders.length, 'placeholders');
