import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { inspectBible51Exchange } from './bible51-candidate.mjs';

const file = name => new URL('../coach-dialogue/bible-5.1-candidate.4/' + name, import.meta.url);
const source = new URL('../docs/bible51-capabilities.json', import.meta.url);
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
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

export function buildBible51ReviewPreview(exchange = readFileSync(file('dialogue-library-v5.1-candidate.json')),
    matrixBytes = readFileSync(file('ordinary-explain-coverage.csv'))) {
  const config = JSON.parse(readFileSync(source)).developmentPreview;
  if (digest(exchange) !== config.exchangeSha256 || digest(matrixBytes) !== config.matrixSha256)
    throw Error('Editorial preview source fingerprint mismatch');
  const report = inspectBible51Exchange(exchange);
  if (report.errors.length || report.rows.some(row => row.status === 'rejected')) throw Error('Invalid editorial exchange');
  const inspected = new Map(report.rows.map(row => [row.id, row]));
  const rows = new Map(JSON.parse(exchange).candidates.map(row => [row.candidate_id, row]));
  const authored = new Map(readMatrix(matrixBytes).map(row => [row.origin_group, row]));
  const groups = config.profiles.map(({ group, projection, ordinaryFixtures }) => {
    const proof = authored.get(group);
    if (!proof) throw Error('Missing preview proof group ' + group);
    const branch = proof.surface === 'experimental' ? 'experimental' : 'recorded';
    const get = (list, surface) => ids(list).map(id => {
      const row = rows.get(id);
      if (!row || row.scenario !== proof.scenario || row.surface !== surface || row.approved !== false ||
          inspected.get(id)?.status === 'rejected') throw Error('Invalid preview matrix link ' + id);
      return row;
    }).filter(row => (['compatible', 'adapter-needed'].includes(row.status) || projection === 'recapture' &&
        surface === 'explain-prose' && row.status === 'evidence-needed' && row.positive_fixtures.includes('c4-recapture-explain-prose:positive') &&
        row.negative_fixtures.includes('c4-recapture-explain-prose:negative')) && setMatch(row.claims, ids(proof.claims)));
    const ordinary = get(proof.ordinary_ids, proof.surface).filter(row =>
      row.positive_fixtures.includes(ordinaryFixtures[0]) && row.negative_fixtures.includes(ordinaryFixtures[1]));
    const explain = get(proof.explain_ids, 'explain-prose').filter(row => ordinary.some(base =>
      base.scope === row.scope && base.voice === row.voice));
    return { group, branch, projection, ordinary, explain };
  });
  return { contract: config.contract, fingerprint: config.exchangeSha256, activation: 'development-only', groups };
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
