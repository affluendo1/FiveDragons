import { openReviews } from './review-cache.js';
import { River, tileCode } from './hand.js';
import { ledgerMethod } from './ledger-pass.js';
import { accuracyMethod, ratingMethod } from './ledger.js';
import { recordedEnding } from './coach-game.js';
import { currentOpenings } from './openings.js';

const indexName = 'library-index';
const payloadName = 'library-payload';
const schema = 1;
const plain = value => String(value ?? '').trim();
const promptName = (name, fallback) => name && name !== '?' ? name : fallback;
const resultName = { '1-0': '1–0', '0-1': '0–1', '1/2-1/2': '½–½' };
const normalize = value => plain(value).normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();

export async function reviewIdentity(river) {
  const headers = river.headers;
  const value = JSON.stringify([river.root, river.tiles.map(tileCode), normalize(headers.White),
    normalize(headers.Black), plain(headers.UTCDate ?? headers.Date), plain(headers.UTCTime),
    plain(headers.Round), plain(headers.Result), plain(headers.TimeControl)]);
  if (!globalThis.crypto?.subtle) return value;
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

export function gameSummary(river, source = {}) {
  const h = river.headers;
  const opening = currentOpenings()?.identify(river.root, river.tiles);
  const final = river.tiles.at(-1)?.after ?? river.root;
  const result = h.Result ?? '*';
  return {
    white: promptName(h.White, 'White'), black: promptName(h.Black, 'Black'),
    whiteElo: Number(h.WhiteElo) || null, blackElo: Number(h.BlackElo) || null,
    result, score: resultName[result] ?? 'In progress', date: plain(h.UTCDate ?? h.Date).replaceAll('.', '-'),
    opening: opening?.name ?? '', eco: opening?.eco ?? '', final, source: source.provider ?? 'pgn',
    termination: recordedEnding(h, river.replay(river.tiles.length))?.flag ?? null,
    timeControl: h.TimeControl ?? '', plies: river.tiles.length,
  };
}

// Previous scores may be reused by the raw engine cache, never the grades.
export function needsRegrade(snapshot,game,settings) {
  return ['4.1-variation-evidence', '5.0-decision-proof', '5.1-connected-resources', '5.2-critical-opportunities'].includes(snapshot?.versions?.classification) &&
    snapshotCompatible({...snapshot,versions:{...snapshot.versions,classification:ledgerMethod}},game,settings);
}

export function snapshotCompatible(snapshot, game, settings) {
  const { versions, entries, sides, highlights } = snapshot ?? {};
  return snapshot?.state === 'complete' && typeof settings === 'string' && snapshot.reviewSettings === settings &&
    versions?.classification === ledgerMethod && versions.accuracy === accuracyMethod && versions.rating === ratingMethod &&
    Array.isArray(entries) && entries.length === game.tiles.length && Array.isArray(highlights) && sides?.length === 2 &&
    sides.every(side => side?.counts && side.phases) && entries.every((entry, i) =>
      entry?.index === i + 1 && entry.color === game.tiles[i].color && entry.move === game.tiles[i].san &&
      typeof entry.label === 'string' && (!entry.played || entry.played.pv?.[0] === tileCode(game.tiles[i])));
}

const requestResult = request => new Promise((resolve, reject) => {
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

async function transact(names, mode, work) {
  const db = await openReviews();
  if (!db) throw new Error('Local review history is unavailable in this browser.');
  const tx = db.transaction(names, mode);
  const complete = new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onabort = tx.onerror = () => reject(tx.error ?? new Error('Could not update local review history.'));
  });
  const operation = Promise.resolve().then(() => work(tx)).catch(error => {
    try { tx.abort(); } catch {}
    throw error;
  });
  const [result] = await Promise.all([operation, complete]);
  return result;
}

async function match(store, identity, sourceKey) {
  const canonical = requestResult(store.index('identity').getAll(identity));
  const external = sourceKey ? requestResult(store.index('sourceKey').get(sourceKey)) : null;
  const [byIdentity, bySource] = await Promise.all([canonical, external]);
  if (bySource) return bySource;
  const unlinked = byIdentity.find(row => !row.sourceKey);
  if (unlinked) return unlinked;
  const eligible = sourceKey ? [] : byIdentity;
  return eligible.length === 1 ? eligible[0] : null;
}

export async function findSavedReview(game, source = {}) {
  const identity = await reviewIdentity(game);
  const sourceKey = source.id && source.provider ? source.provider + ':' + source.id : undefined;
  return transact(indexName, 'readonly', tx => match(tx.objectStore(indexName), identity, sourceKey));
}

export async function storeCompletedReview({ game, pgn, source = {}, snapshot }) {
  if (!snapshotCompatible(snapshot, game, snapshot?.reviewSettings)) throw new Error('The completed review could not be saved.');
  const identity = await reviewIdentity(game);
  const sourceKey = source.id && source.provider ? source.provider + ':' + source.id : undefined;
  return transact([indexName, payloadName], 'readwrite', async tx => {
    const index = tx.objectStore(indexName);
    const found = await match(index, identity, sourceKey);
    const reviewed = Date.now();
    const card = { ...gameSummary(game, source), id: found?.id ?? sourceKey ?? identity,
      identity, sourceKey: sourceKey ?? found?.sourceKey, reviewed, opened: reviewed,
      cursor: game.index, pane: 2, accuracy: snapshot.sides.map(side => side.accuracy) };
    if (found && !source.provider) card.source = found.source;
    const data = { schema, pgn, source, snapshot };
    index.put(card);
    tx.objectStore(payloadName).put(data, card.id);
    return card;
  });
}

export function readSavedReview(id) {
  return transact([indexName, payloadName], 'readonly', async tx => {
    const [card, record] = await Promise.all([
      requestResult(tx.objectStore(indexName).get(id)), requestResult(tx.objectStore(payloadName).get(id)),
    ]);
    if (!card || !record || typeof record.pgn !== 'string') throw new Error('This saved review is missing.');
    if (record.schema !== schema) throw new Error('This review uses an unsupported storage version.');
    const game = River.fromPGN(record.pgn);
    if (!game.tiles.length || game.tiles.at(-1).after !== card.final || await reviewIdentity(game) !== card.identity) {
      throw new Error('This saved review could not be restored. You can delete it or export its PGN.');
    }
    return { ...record, card, game };
  });
}

export function touchSavedReview(id, cursor, pane) {
  return transact(indexName, 'readwrite', async tx => {
    const store = tx.objectStore(indexName);
    const card = await requestResult(store.get(id));
    if (!card) throw Error('Missing saved review');
    store.put({ ...card, cursor, pane, opened: Date.now() });
  });
}

export function deleteSavedReview(id) {
  return transact([indexName, payloadName], 'readwrite', tx => {
    tx.objectStore(indexName).delete(id);
    tx.objectStore(payloadName).delete(id);
  });
}

export function exportSavedPGN(id) {
  return transact(payloadName, 'readonly', async tx => {
    const stored = await requestResult(tx.objectStore(payloadName).get(id));
    if (typeof stored?.pgn !== 'string') throw new Error('The saved PGN is missing.');
    return stored.pgn;
  });
}

export function listSavedReviews({ query = '', source = '', result = '', sort = 'reviewed', limit = 7, offset = 0 } = {}) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const field = ['reviewed', 'opened', 'date'].includes(sort) ? sort : 'reviewed';
  return transact(indexName, 'readonly', tx => new Promise((resolve, reject) => {
    const store = tx.objectStore(indexName).index(field);
    const rows = [];
    let seen = 0;
    const request = store.openCursor(null, 'prev');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) { resolve({ rows, more: false }); return; }
      const row = cursor.value;
      if ((!source || source === row.source) && (!result || result === row.result) &&
          words.every(term => normalize([row.white, row.black, row.opening, row.eco, row.source].join(' ')).includes(term))) {
        if (seen++ >= offset) {
          if (rows.length === limit) { resolve({ rows, more: true }); return; }
          rows.push(row);
        }
      }
      cursor.continue();
    };
  }));
}
