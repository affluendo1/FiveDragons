import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { inspectBible51Exchange } from './bible51-candidate.mjs';

const config = JSON.parse(readFileSync(new URL('../docs/bible51-capabilities.json', import.meta.url))).developmentPreview;
const file = name => new URL('../coach-dialogue/bible-5.1-' + config.edition + '/' + name, import.meta.url);
export const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const canonical = value => Array.isArray(value) ? value.map(canonical) :
  value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map(key =>
    [key, canonical(value[key])])) : value;
export const fingerprint = value => digest(JSON.stringify(canonical(value)));
const ids = value => value ? value.split(';') : [];
const setMatch = (a, b) => a.length === b.length && a.every(value => b.includes(value));

function readMatrix(bytes) {
  const rows = bytes.toString().trimEnd().split(/\r?\n/u).map(line =>
    [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/gu)].map(match =>
      match[1] === undefined ? match[2] : match[1].replaceAll('""', '"')));
  const fields = rows.shift();
  if (rows.some(row => row.length !== fields.length)) throw Error('Malformed preview matrix');
  return rows.map(row => Object.fromEntries(fields.map((field, i) => [field, row[i]])));
}

function applyAmendments(groups) {
  const read = name => JSON.parse(readFileSync(new URL('../coach-dialogue/bible-5.1-amendments/' + name, import.meta.url)));
  const amendment = read('release.json'), section = read('defend-the-priest.json');
  const group = groups.find(item => item.group === 'c5-bishop-development');
  const guard = group.ordinary.find(row => row.candidate_id === amendment.anotherGuard);
  if (!guard || amendment.approved !== false || section.approved !== false ||
      section.section !== config.amendment.group) throw Error('Unexpected editorial amendment');
  const { rowFingerprint, ...parent } = guard;
  const support = { ...parent, ...amendment.support, source_ids: [parent.candidate_id],
    positive_fixtures: ['bishop-support:positive', 'bishop-additional:positive'],
    negative_fixtures: ['bishop-support:negative'] };
  group.ordinary.push({ ...support, rowFingerprint: fingerprint(support) });
  group.retainedGuardId = guard.candidate_id;

  const { explain: detail, ...contract } = config.amendment;
  const ordinary = [], texts = new Set();
  for (const voice of ['analytical', 'enthusiastic', 'uninterested', 'uninterested-but-interested']) {
    const lines = Object.entries(section.voices[voice]);
    if (lines.length !== 20) throw Error('Incomplete acknowledgement pool');
    for (const [key, template] of lines) {
      const required_slots = [...new Set([...template.matchAll(/\{(\w+)\}/gu)].map(match => match[1]))];
      if (required_slots.some(slot => !['piece_np','role_np','reply_side'].includes(slot)) ||
          texts.has(template) || !template.trim() || /[{}!]/u.test(template.replace(/\{\w+\}/gu, '')))
        throw Error('Invalid acknowledgement ' + key);
      texts.add(template);
      const row = { candidate_id: 'v5.1.' + section.section + '.' + voice + '.ordinary.' + key,
        source_ids: [], scenario: section.section, voice, slot: 'primary', surface: 'ordinary', template,
        required_slots, scope: 'observed', claims: contract.claims, positive_fixtures: [contract.ordinaryFixtures[0]],
        negative_fixtures: [contract.ordinaryFixtures[1]], status: 'unreviewed', approved: false,
        notes: 'Defend the Priest v1. Recorded acknowledgement only. No grade cause, advice or continuation claim.' };
      ordinary.push({ ...row, rowFingerprint: fingerprint(row) });
    }
  }
  groups.push({ ...contract, detail, ordinary, explain: [] });
}

export function buildBible51ReviewPreview(exchange = readFileSync(file('dialogue-library-v5.1-candidate.json')),
    matrixBytes = readFileSync(file('ordinary-explain-coverage.csv'))) {
  if (digest(exchange) !== config.exchangeSha256 || digest(matrixBytes) !== config.matrixSha256)
    throw Error('Editorial preview source fingerprint mismatch');
  const report = inspectBible51Exchange(exchange);
  if (report.errors.length || report.rows.some(row => row.status === 'rejected')) throw Error('Invalid editorial exchange');
  const inspected = new Map(report.rows.map(row => [row.id, row]));
  const rows = new Map(JSON.parse(exchange).candidates.map(row => [row.candidate_id, row]));
  const matrix = readMatrix(matrixBytes);
  const authored = new Map(matrix.map(row => [row.origin_group, row]));
  if (authored.size !== matrix.length) throw Error('Duplicate preview proof group');
  const groups = config.profiles.map(({ group, projection, ordinaryFixtures, explainFixtureSets,
    scenario, surface, claims, classification, evidenceStatuses }) => {
    const proof = authored.get(group);
    if (!proof || proof.scenario !== scenario || proof.surface !== surface || !setMatch(ids(proof.claims), claims))
      throw Error('Preview proof group contract changed ' + group);
    const branch = surface === 'experimental' ? 'experimental' : 'recorded';
    const get = (list, requested) => ids(list).map(id => {
      const row = rows.get(id);
      if (!row || row.scenario !== scenario || row.surface !== requested || row.approved !== false ||
          !inspected.has(id) || inspected.get(id).status === 'rejected') throw Error('Invalid preview matrix link ' + id);
      return row;
    }).filter(row => evidenceStatuses.includes(row.status) && setMatch(row.claims, claims))
      .map(row => ({ ...row, rowFingerprint: fingerprint(row) }));
    const ordinary = get(proof.ordinary_ids, surface).filter(row =>
      row.positive_fixtures.includes(ordinaryFixtures[0]) && row.negative_fixtures.includes(ordinaryFixtures[1]));
    const explain = get(proof.explain_ids, 'explain-prose').filter(row =>
      explainFixtureSets.some(fixtures => setMatch(fixtures, [...row.positive_fixtures, ...row.negative_fixtures])) &&
      ordinary.some(base => base.scope === row.scope && base.voice === row.voice));
    return { group, branch, projection, classification,
      ordinary: ordinary.filter(row => explain.some(detail => detail.scope === row.scope && detail.voice === row.voice)), explain };
  });
  if (groups.some(group => !group.ordinary.length || !group.explain.length)) throw Error('Empty preview proof profile');
  applyAmendments(groups);
  return { contract: config.contract, fingerprint: config.exchangeSha256, edition: config.edition,
    activation: 'development-only', groups };
}

export function bible51PreviewPlugin() {
  return {
    name: 'bestmove-editorial-review-preview',
    apply: 'serve',
    configureServer(server) {
      if (process.env.BESTMOVE_EDITORIAL_PREVIEW !== '1') return;
      let body;
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' || req.url?.split('?')[0] !== '/__bestmove-editorial-preview') return next();
        try {
          body ??= JSON.stringify(buildBible51ReviewPreview());
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(body);
        } catch (error) {
          server.config.logger.error(error.message);
          res.statusCode = 503;
          res.end('Editorial preview unavailable');
        }
      });
    },
  };
}
