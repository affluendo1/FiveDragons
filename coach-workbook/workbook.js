const model = JSON.parse(document.getElementById('workbook-data').textContent);
const byId = id => document.getElementById(id);
const node = (tag, text, parent) => {
  const result = document.createElement(tag);
  if (text !== undefined) result.textContent = text;
  if (parent) parent.append(result);
  return result;
};
const option = (parent, value, text) => parent.append(new Option(text, value));
const choices = (id, values, placeholder) => {
  const select = byId(id);
  if (placeholder) option(select, '', placeholder);
  for (const value of values) option(select, value, value);
  return select;
};
const unique = values => [...new Set(values)].sort((a, b) => a.localeCompare(b));
const storageKey = 'bestmove.coach-workbook.v2';
const read = key => {
  try { return JSON.parse(localStorage.getItem(key)) || {}; }
  catch { return {}; }
};
const drafts = { ...read('bestmove.coach-workbook.v1'), ...read(storageKey) };
const byKey = new Map(), scenarioRows = [], groupNodes = [], draftFields = new Map();
const grades = model.groups[0].rows.map(row => row.grade);
const flags = unique(model.components.flatMap(component => component.evidence).concat(
  model.groups.flatMap(group => group.rows.flatMap(row => row.evidence))));
const spec = new Map(model.placeholders.map(field => [field.name, field]));
const allIds = new Set(model.groups.flatMap(group => group.rows.map(row => row.id)).concat(model.components.map(component => component.id)));

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(drafts));
    byId('status').textContent = 'Drafts saved in this browser.';
  } catch { byId('status').textContent = 'Export drafts to keep a copy. Browser storage is unavailable.'; }
}
function draftField(card, id) {
  const field = node('textarea', undefined, node('label', 'Your variants', card));
  field.placeholder = 'One alternate version per line';
  field.value = typeof drafts[id] === 'string' ? drafts[id] : '';
  draftFields.set(id, field);
  field.addEventListener('input', () => {
    drafts[id] = field.value;
    save();
    filter(false);
    preview();
  });
}
function badge(parent, label) { node('span', label, parent).className = 'badge'; }
for (const [index, group] of model.groups.entries()) {
  const groupNode = node('details', undefined, byId('scenarios'));
  groupNode.className = 'group';
  groupNode.open = index === 0;
  node('summary', group.name + ' · ' + group.rows.length, groupNode);
  if (group.note) node('p', group.note, groupNode).className = 'sub';
  groupNodes.push(groupNode);
  for (const row of group.rows) {
    const card = node('article', undefined, groupNode);
    card.id = 'case-' + row.id;
    const heading = node('header', undefined, card);
    node('h3', row.title, heading);
    badge(heading, row.coverage);
    node('p', row.trigger, card);
    node('p', row.sample, card).className = 'sample';
    if (row.source) {
      const link = node('a', row.source, card);
      link.href = 'https://github.com/affluendo1/FiveDragons/blob/main/' + row.source;
    }
    node('p', row.id + ' · ' + row.grade + ' · ' + row.evidence.join(', '), card).className = 'sub';
    draftField(card, row.id);
    const use = node('button', 'Try in constructor', card);
    use.type = 'button';
    use.onclick = () => {
      byId('construct-grade').value = row.grade === 'Any' ? 'Good' : row.grade;
      byId('motif-input').value = row.motif;
      addPart({ id: row.id, role: row.title, template: row.sample, evidence: row.evidence });
      byId('constructor').scrollIntoView({ block: 'start' });
    };
    scenarioRows.push({ ...row, node: card, group: groupNode, text: [group.name, row.title, row.id, row.trigger, row.sample].join(' ').toLowerCase() });
  }
}
for (const component of model.components) {
  const card = node('article', undefined, byId('component-cards'));
  const head = node('header', undefined, card);
  node('h3', component.id, head);
  badge(head, component.role);
  node('p', component.template, card).className = 'sample';
  node('p', 'Requires ' + component.evidence.join(', '), card).className = 'sub';
  draftField(card, component.id);
  byKey.set(component.id, component);
  option(byId('choose-component'), component.id, component.role + ' · ' + component.id);
}
const compareCase = choices('jump', [], 'Jump to a scenario');
for (const row of scenarioRows) option(compareCase, row.id, row.title + ' · ' + row.id);
compareCase.addEventListener('change', () => {
  const row = scenarioRows.find(item => item.id === compareCase.value);
  if (!row) return;
  for (const id of ['search', 'grade-filter', 'motif-filter', 'coverage-filter', 'component-filter', 'draft-filter']) byId(id).value = '';
  filter(false);
  row.group.open = true;
  row.node.scrollIntoView({ block: 'start' });
});
choices('grade-filter', grades, 'All grades');
choices('coverage-filter', unique(scenarioRows.map(row => row.coverage)), 'All evidence statuses');
const motifs = unique(scenarioRows.map(row => row.motif));
choices('motif-filter', motifs, 'All motifs');
choices('component-filter', unique(model.components.map(part => part.role)), 'All sentence roles');
for (const motif of motifs) option(byId('motifs'), motif, motif);
choices('construct-grade', grades);
byId('construct-grade').value = 'Good';
const filterFields = ['search', 'grade-filter', 'motif-filter', 'coverage-filter', 'component-filter', 'draft-filter'];
function filter(expand = true) {
  const [query, grade, motif, coverage, role, written] = filterFields.map(id => byId(id).value);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const roleTemplates = model.components.filter(part => part.role === role);
  for (const row of scenarioRows) {
    const drafted = Boolean(draftFields.get(row.id).value.trim());
    const facts = new Set(['board', ...row.evidence]);
    row.node.hidden = (grade && row.grade !== grade) || (motif && row.motif !== motif) ||
      (coverage && row.coverage !== coverage) ||
      (role && !roleTemplates.some(part => part.evidence.every(flag => facts.has(flag)))) ||
      (written === 'written' && !drafted) || (written === 'empty' && drafted) ||
      words.some(word => !row.text.includes(word));
  }
  for (const group of groupNodes) {
    group.hidden = !group.querySelector('article:not([hidden])');
    if (!group.hidden && expand && filterFields.some(id => byId(id).value)) group.open = true;
  }
  const count = scenarioRows.filter(row => draftFields.get(row.id).value.trim()).length;
  byId('completion').max = scenarioRows.length;
  byId('completion').value = count;
  byId('counts').textContent = scenarioRows.filter(row => !row.node.hidden).length + ' shown · ' +
    count + ' of ' + scenarioRows.length + ' scenarios drafted';
}
for (const id of filterFields) byId(id).addEventListener('input', () => filter());

const evidenceInputs = new Map(), inputs = new Map();
for (const flag of flags) {
  const label = node('label', flag.replaceAll('-', ' '), byId('evidence'));
  const box = node('input', undefined, label);
  box.type = 'checkbox';
  box.checked = flag === 'board';
  evidenceInputs.set(flag, box);
  box.onchange = preview;
}
for (const field of model.placeholders) {
  const row = node('tr', undefined, byId('reference'));
  node('code', '{' + field.name + '}', node('th', undefined, row));
  node('td', field.meaning + ' · ' + field.source, row);
  node('td', field.format + ' · ' + field.example, row);
  node('td', field.status + ' · ' + (field.roles.join(', ') || 'Scenario-specific'), row);
  if (['grade', 'motif'].includes(field.name)) continue;
  const label = node('label', field.name, byId('values'));
  const input = node('input', undefined, label);
  input.placeholder = field.example;
  inputs.set(field.name, { label, input });
  input.oninput = preview;
}

const parts = [];
function drawParts() {
  const target = byId('parts');
  target.replaceChildren();
  for (const [index, part] of parts.entries()) {
    const section = node('div', undefined, target);
    section.className = 'part';
    const enabled = node('input', undefined, section);
    enabled.type = 'checkbox';
    enabled.checked = part.enabled;
    enabled.setAttribute('aria-label', 'Include ' + part.role);
    enabled.onchange = () => { part.enabled = enabled.checked; preview(); };
    const field = node('textarea', undefined, node('label', part.role, section));
    field.value = part.text;
    field.oninput = () => { part.text = field.value; preview(); };
    const tools = node('div', undefined, section);
    tools.className = 'part-buttons';
    for (const [action, label, delta] of [['↑','Move earlier',-1],['↓','Move later',1],['×','Remove sentence',0]]) {
      const button = node('button', action, tools);
      button.setAttribute('aria-label', label + ' ' + part.role);
      button.disabled = delta && !parts[index + delta];
      button.onclick = () => {
        if (delta) [parts[index], parts[index + delta]] = [parts[index + delta], parts[index]];
        else parts.splice(index, 1);
        drawParts();
      };
    }
  }
  preview();
}
function addPart(component) {
  if (!component) return;
  const draft = typeof drafts[component.id] === 'string' ? drafts[component.id].split('\n').find(line => line.trim()) : '';
  parts.push({ ...component, text: draft || component.template, enabled: true });
  drawParts();
}

function fieldsIn(text) { return [...text.matchAll(/\{([^{}]+)\}/g)].map(match => match[1]); }
function preview() {
  const required = new Set(parts.filter(part => part.enabled).flatMap(part => fieldsIn(part.text)));
  for (const [name, item] of inputs) item.label.hidden = !required.has(name);
  const values = Object.fromEntries([...inputs].map(([name, field]) => [name, field.input.value.trim()]));
  values.grade = byId('construct-grade').value;
  values.motif = byId('motif-input').value.trim();
  const actualMotifs = [values.motif, ...byId('other-motifs').value.split(',').map(value => value.trim())].filter(Boolean);
  const problems = new Set();
  const rendered = [];
  const tone = byId('tone').value;
  const negative = ['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe'];
  const positive = ['Brilliant', 'Great', 'Best', 'Excellent', 'Good'];
  if ((tone === 'Positive' && negative.includes(values.grade)) || (tone === 'Negative' && positive.includes(values.grade))) {
    problems.add('The chosen tone conflicts with the grade.');
  }
  if (values.grade === 'Catastrophe' && byId('outcome').value && byId('outcome').value !== 'Losing') {
    problems.add('Catastrophe needs a losing position after the error.');
  }
  if (values.grade === 'Catastrophe' && (!evidenceInputs.get('mate').checked || !evidenceInputs.get('history').checked ||
      (values.distance && !/^[123]$/.test(values.distance)))) problems.add('Catastrophe needs mate in one to three and a verified conversion.');
  if (values.side && values.opponent && values.side.toLowerCase() === values.opponent.toLowerCase()) {
    problems.add('The mover and opponent must have different colours.');
  }
  if (actualMotifs.some(motif => /perpetual|repetition/i.test(motif)) && !evidenceInputs.get('history').checked) {
    problems.add('A repetition or perpetual claim needs game-history or repetition evidence.');
  }
  for (const part of parts.filter(part => part.enabled)) {
    const missing = part.evidence.filter(flag => !evidenceInputs.get(flag)?.checked);
    const fields = fieldsIn(part.text);
    const unknown = fields.filter(field => !spec.has(field));
    const empty = fields.filter(field => spec.has(field) && !values[field]);
    const invalid = fields.filter(field => values[field] && (
      (['square', 'from'].includes(field) && !/^[a-h][1-8]$/.test(values[field])) ||
      (field === 'file' && !/^[a-h]$/.test(values[field])) ||
      (['distance', 'material', 'rank'].includes(field) && !/^\d+$/.test(values[field])) ||
      (field === 'rank' && !/^[1-8]$/.test(values[field])) ||
      (['move', 'best', 'reply', 'followup'].includes(field) &&
        !/^(?:O-O(?:-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?)[+#]?$/.test(values[field]))));
    if (missing.length) problems.add(part.role + ' needs ' + missing.join(', ') + '.');
    if (unknown.length) problems.add('Unknown placeholder ' + unknown.map(field => '{' + field + '}').join(', ') + '.');
    if (empty.length) problems.add('Fill ' + empty.map(field => '{' + field + '}').join(', ') + '.');
    if (invalid.length) problems.add('Check the format of ' + invalid.join(', ') + '.');
    if (missing.length || unknown.length || empty.length || invalid.length) continue;
    rendered.push(part.text.trim().replace(/\{([^{}]+)\}/g, (_, name) => values[name]));
  }
  if (byId('length').value === 'Concise' && rendered.length > 2) problems.add('Concise drafts typically use one or two sentences.');
  byId('rendered').textContent = rendered.join(' ') || 'Enable a sentence, verify its evidence and fill its fields to render it.';
  byId('checks').textContent = [...problems].join(' ') || 'All enabled components have their selected evidence and fields.';
}
byId('add-component').onclick = () => addPart(byKey.get(byId('choose-component').value));
for (const id of ['construct-grade', 'tone', 'motif-input', 'other-motifs', 'outcome', 'length']) byId(id).oninput = preview;
function starter() {
  const length = byId('length').value;
  const keys = ['assessment-grade', 'line-follow'];
  if (length !== 'Concise') keys.push('alternative-score');
  if (length === 'Detailed') keys.push('motif-create', 'material-none', 'takeaway-thread');
  parts.splice(0);
  for (const key of keys) addPart(byKey.get(key));
}
byId('starter-components').onclick = starter;
const presets = {
  perpetual: { grade: 'Miss', tone: 'Negative', motif: 'checking resource', outcome: 'Losing',
    fields: { move: 'Qh4+', best: 'Qxf7+', reply: 'Kh8', followup: 'Qf6+', eval: '−2.28', bestEval: '0.00', checks: 'Qxf7+, Qf6+' },
    flags: ['board','line','checks','evaluation'], components: ['assessment-grade','line-checks','alternative-score'] },
  fork: { grade: 'Great', tone: 'Positive', motif: 'royal fork', outcome: 'Winning',
    fields: { move: 'Nxf6+', target: 'the king and queen', reply: 'gxf6', followup: 'Bxf5' },
    flags: ['board','line','motif','checks'], components: ['assessment-grade','motif-create','line-follow'] },
  mate: { grade: 'Great', tone: 'Positive', motif: 'Fool’s mate', outcome: 'Winning',
    fields: { move: 'Qh4#', best: 'Qh4#' }, flags: ['board','mate','history'], components: ['assessment-grade','mate-one'] },
};
byId('preset').onchange = () => {
  const chosen = presets[byId('preset').value];
  if (!chosen) return;
  byId('length').value = chosen.components.length > 2 ? 'Standard' : 'Concise';
  for (const [id, value] of Object.entries({ 'construct-grade': chosen.grade, tone: chosen.tone, outcome: chosen.outcome, 'motif-input': chosen.motif })) byId(id).value = value;
  byId('other-motifs').value = '';
  for (const [name, item] of inputs) item.input.value = chosen.fields[name] ?? '';
  for (const [name, item] of evidenceInputs) item.checked = chosen.flags.includes(name);
  parts.splice(0);
  for (const key of chosen.components) {
    const component = byKey.get(key) ?? scenarioRows.find(item => item.id === key);
    addPart({ ...component, template: component.template ?? component.sample, role: component.role ?? component.title });
  }
};

function exportFile(filename, contents, type) {
  const url = URL.createObjectURL(new Blob([contents], { type }));
  const link = node('a', undefined, document.body);
  link.href = url;
  link.download = filename;
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
byId('download-json').onclick = () => exportFile('BestMove-Coach-Drafts-v2.json',
  JSON.stringify({ version: 2, drafts }, null, 2) + '\n', 'application/json');
byId('download-md').onclick = () => {
  const names = new Map([...scenarioRows.map(row => [row.id, row.title]), ...model.components.map(part => [part.id, part.role])]);
  const lines = ['# BestMove Chess coach drafts'];
  for (const [key, draft] of Object.entries(drafts)) {
    if (typeof draft !== 'string' || !draft.trim()) continue;
    lines.push('## ' + (names.get(key) ?? key) + ' (' + key + ')', ...draft.split('\n').filter(line => line.trim()).map(line => '- ' + line));
  }
  exportFile('BestMove-Coach-Drafts-v2.md', lines.join('\n\n') + '\n', 'text/markdown');
};
byId('import').onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    let imported;
    if (file.name.endsWith('.json')) {
      const parsed = JSON.parse(text);
      imported = parsed.drafts ?? parsed;
    } else {
      imported = {};
      let id;
      for (const line of text.split(/\r?\n/)) {
        if (line.startsWith('## ')) id = /\(([\w-]+)\)$/.exec(line)?.[1];
        if (id && line.startsWith('- ')) imported[id] = [imported[id], line.slice(2)].filter(Boolean).join('\n');
      }
    }
    const changed = [];
    for (const [key, value] of Object.entries(imported)) {
      if (typeof value !== 'string' || !/^[\w-]+$/.test(key) || !value.trim()) continue;
      const old = typeof drafts[key] === 'string' ? drafts[key] : '';
      const merged = [...new Set((old + '\n' + value).split('\n').map(line => line.trim()).filter(Boolean))].join('\n');
      if (merged === old) continue;
      drafts[key] = merged;
      if (draftFields.has(key)) draftFields.get(key).value = merged;
      changed.push(key);
    }
    save();
    byId('status').textContent = 'Merged ' + changed.length + ' draft entries. ' +
      changed.filter(key => !allIds.has(key)).length + ' unrecognised IDs are retained in exports.';
    filter(false);
  } catch { byId('status').textContent = 'This file could not be imported. Use a workbook JSON or Markdown export.'; }
  event.target.value = '';
};
starter();
filter(false);
