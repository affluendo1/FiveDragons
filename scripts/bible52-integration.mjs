import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { digest, fingerprint } from './bible51-review-preview.mjs';
import { bible52Routes } from '../pavilion/coach-editorial52.js';
import { safeProse } from '../pavilion/coach-language.js';

const path = name => new URL('../' + name, import.meta.url);
const source = name => readFileSync(path('coach-dialogue/bible-5.2-candidate.2/' + name));
export const exchangeSha = '568309117586e30a4a719a0de6f398dfde9886b3563bd7e764d6401613ec0870';
const read = (name, expected) => {
  const data = gunzipSync(source(name + '.gz'));
  if (digest(data) !== expected) throw Error('Unexpected source bytes for ' + name);
  return data;
};
const json = (name, expected) => JSON.parse(read(name, expected));
const equivalent = (a,b) => fingerprint(a) === fingerprint(b);
const voices = new Set(['enthusiastic','analytical','uninterested','uninterested-but-interested']);
const heldLolliVoices = new Set(['enthusiastic','uninterested']);

function readMatrix(data) {
  const [header, ...rows] = data.toString().trimEnd().split(/\r?\n/u).map(line =>
    [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/gu)].map(match =>
      match[1] === undefined ? match[2] : match[1].replaceAll('""', '"')));
  return rows.map(row => {
    if (row.length !== header.length) throw Error('Malformed pairing matrix');
    return Object.fromEntries(header.map((key, i) => [key, row[i]]));
  });
}
function validTemplate(row) {
  const slots = [...new Set([...row.template.matchAll(/\{([a-z_]+)\}/gu)].map(match => match[1]))].sort();
  return equivalent(slots, [...row.required_slots].sort()) &&
    !/[{}]/u.test(row.template.replace(/\{[a-z_]+\}/gu, '')) &&
    safeProse(row.template.replace(/\{[a-z_]+\}/gu, 'the piece'));
}
const compact = (row, links) => {
  const {candidate_id, template, voice, scenario, required_slots, claims, scope, surface} = row;
  return {candidate_id, template, voice, scenario, required_slots, claims, scope, surface,
    rowFingerprint:fingerprint(row), ...(links && {links})};
};

export function proposeBible52() {
  const manifest = JSON.parse(source('MANIFEST.json'));
  const file = 'dialogue-library-v5.2-candidate.json';
  const matrixName = 'ordinary-explain-coverage.csv';
  const legacyName = 'legacy-permitted-uses.json';
  const candidate = json(file, exchangeSha);
  const matrix = readMatrix(read(matrixName, manifest.files[matrixName].sha256));
  const proposedLegacy = json(legacyName, manifest.files[legacyName].sha256);
  const old = json('verified-review-inventory.json', 'e3b2b3f68daf8bb57d8f08290fd50c48d7cf3305f89a4e8701d84568975a2226');
  const oldPacket = json('approved-packet.json', '1d301566ad74f42d5271dd9b3151797edadc0001d861dd66b82c4a0b6b5cee1f');
  const sidecar = json('legacy-defend-the-priest.json', manifest.files['legacy-defend-the-priest.json'].sha256);
  if (candidate.contract !== 'bible52-editorial-contract/0.1' || candidate.candidates.length !== 2994 ||
      matrix.length !== 1254 || sidecar.rows.length !== 79) throw Error('Unexpected Candidate.2 inventory');
  const byId = new Map(candidate.candidates.map(row => [row.candidate_id, row]));
  if (byId.size !== candidate.candidates.length ||
      candidate.candidates.some(row => row.approved !== false || !voices.has(row.voice))) throw Error('Invalid candidate identity');
  const oldById = new Map(old.review.map(item => [item.row.candidate_id, item]));
  const migration = new Map(proposedLegacy.map(use => [use.original_id, use.candidate_id]));
  const transfers = new Map();
  for (const use of proposedLegacy) {
    const from = oldById.get(use.original_id);
    const to = byId.get(use.candidate_id);
    const contract = from?.uses.find(proof => proof.group === use.group);
    if (!contract || !to?.source_ids.includes(use.original_id) ||
        !equivalent(contract.links.map(id => migration.get(id)), use.links) ||
        !['branch','projection','classification','intensity'].every(key => equivalent(contract[key], use[key])) ||
        !['scope','surface','scenario','voice','required_slots','claims'].every(key => equivalent(from.row[key],to[key])))
      throw Error('Legacy proof cannot migrate: ' + use.candidate_id);
    if (validTemplate(to)) transfers.set(use.group + ':' + use.original_id, compact(to,use.links));
  }
  const groups = oldPacket.groups.filter(group => !group.fallback).flatMap(group => {
    const transfer = rows => rows.map(row => transfers.get(group.group + ':' + row.candidate_id)).filter(Boolean);
    const available = new Set(transfer([...group.ordinary,...group.explain]).map(row => row.candidate_id));
    const rowList = rows => transfer(rows).filter(row => row.links.some(id => available.has(id)));
    const ordinary = rowList(group.ordinary), explain = rowList(group.explain);
    if (!ordinary.length || !explain.length) return [];
    return [{ group:group.group, branch:group.branch, projection:group.projection, classification:group.classification,
      ...(group.retainedGuardId && {retainedGuardId:migration.get(group.retainedGuardId)}), ordinary, explain }];
  });
  const newGroups = bible52Routes.flatMap(route => {
    const pairs = matrix.filter(row => row.route === route).flatMap(use => {
      if (route === 'named-lolli-mate' && heldLolliVoices.has(use.voice)) return [];
      const ordinary = byId.get(use.ordinary_id), explain = byId.get(use.explain_id);
      if (!ordinary || !explain || use.branch !== 'recorded' ||
          ![ordinary,explain].every(row => row.voice === use.voice && row.scope === use.scope &&
          row.scenario === use.scenario && row.candidate_id.endsWith('.r2-' + route) && validTemplate(row)) ||
          ordinary.surface !== 'ordinary' || explain.surface !== 'explain-prose' ||
          !ordinary.claims.includes(use.primary_claim) || !explain.claims.includes(use.new_instructional_claim)) return [];
      return [{ ordinary:compact(ordinary), explain:compact(explain), eligibility:use.eligibility,
        primaryClaim:use.primary_claim, instructionalClaim:use.new_instructional_claim,
        evidenceBoundary:use.notes, positive:use.positive_fixture, negative:use.negative_fixture }];
    });
    return pairs.length ? [{ route, pairs }] : [];
  });
  const uses = new Map();
  function bind(row, use) {
    const item = uses.get(row.candidate_id) ?? {row, uses:[]};
    item.uses.push(use);
    uses.set(row.candidate_id, item);
  }
  for (const group of groups) for (const row of [...group.ordinary,...group.explain])
    bind(row, {group:group.group, branch:group.branch, projection:group.projection,
      classification:group.classification, links:row.links.filter(id =>
        [...group.ordinary,...group.explain].some(candidate => candidate.candidate_id === id)),
      retainedGuardId:group.retainedGuardId});
  for (const group of newGroups) for (const { ordinary, explain, ...proof } of group.pairs) {
    bind(ordinary,{...proof, branch:'recorded',route:group.route, links:[explain.candidate_id]});
    bind(explain,{...proof, branch:'recorded',route:group.route, links:[ordinary.candidate_id]});
  }
  const decisions = [...uses].map(([id,item]) => ({ id, rowFingerprint:item.row.rowFingerprint,
    useFingerprint:fingerprint(item.uses), decision:'pending' }));
  const pavilion = readdirSync(path('pavilion')).filter(name => /\.js$/u.test(name)).sort();
  const implementation = Object.fromEntries([...pavilion.map(name => 'pavilion/' + name),
    'scripts/bible52-integration.mjs','scripts/bible52-approval.mjs','scripts/release-build.mjs','vite.config.js'].map(name => [name,digest(readFileSync(path(name)))]));
  const lock = JSON.parse(readFileSync(path('package-lock.json')));
  const {version: _packageVersion, ...rootPackage} = lock.packages[''];
  const dependencies = fingerprint({...lock.packages, '':rootPackage});
  const catalogueFingerprint = fingerprint({exchangeSha, matrix, decisions, implementation, dependencies});
  const packet = {contract:'bible52-game-review-preview/1', edition:'Candidate.2', fingerprint:exchangeSha,
    catalogueFingerprint, activation:'development-only', groups, newGroups};
  return {packet, catalogueFingerprint, implementation, dependencies, decisions, uses:[...uses.values()],
    held:candidate.candidates.filter(row => !uses.has(row.candidate_id)).map(row => row.candidate_id),
    preservedAcknowledgements:sidecar.rows.length};
}

export function bible52PreviewPlugin() {
  return {
    name:'bestmove-bible52-review',
    apply:'serve',
    configureServer(server) {
      if (process.env.BESTMOVE_EDITORIAL_PREVIEW !== '1') return;
      let body;
      server.middlewares.use((req,res,next) => {
        if (req.method !== 'GET' || req.url?.split('?')[0] !== '/__bestmove-bible52-preview') return next();
        try {
          body ??= JSON.stringify(proposeBible52().packet);
          res.setHeader('Content-Type','application/json; charset=utf-8');
          res.setHeader('Cache-Control','no-store');
          res.end(body);
        } catch(error) {
          server.config.logger.error(error.message);
          res.statusCode = 503;
          res.end('Bible 5.2 preview unavailable');
        }
      });
    },
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  console.log(JSON.stringify(proposeBible52(),null,2));
