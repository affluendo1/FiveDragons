import 'fake-indexeddb/auto';
import { IDBObjectStore } from 'fake-indexeddb';
import test from 'node:test';
import assert from 'node:assert/strict';
import { pgnGames, providerLink, validatedReview, chesscomGames, lichessGames } from '../pavilion/review-import.js';
import { openReviews, readReview } from '../pavilion/review-cache.js';
import { readSavedReview, storeCompletedReview, findSavedReview, listSavedReviews, deleteSavedReview,
  touchSavedReview, exportSavedPGN, snapshotCompatible } from '../pavilion/review-library.js';
import { finalReview } from '../pavilion/review-results.js';

const sample = '[White "Ada"]\n[Black "Turing"]\n[Result "*"]\n\n1. e4 e5 2. Nf3 Nc6 *';
const fixture = (pgn = sample, source) => {
  const data = validatedReview(pgn, source);
  const entries = data.game.tiles.map((move, index) => ({ index: index + 1, color: move.color, move: move.san,
    label: 'Best', played: { pv: [move.lan], depth: 14, score: {type: 'cp', value: 10} } }));
  return { ...data, snapshot: { ...finalReview(entries, data.game.headers),
    state: 'complete', reviewSettings: 'stockfish-fixture' } };
};

test('multiple PGNs, comments, custom FENs and illegal games are handled explicitly', () => {
  const second = '[SetUp "1"]\n[FEN "k7/6P1/8/8/8/8/8/7K w - - 0 1"]\n\n1. g8=Q+ *';
  const pair = pgnGames(sample.replace('e5', 'e5 (1... c5) {fake result 1-0}') + '\n\n' + second);
  assert.equal(pair.length, 2);
  assert.equal(validatedReview(pair[1]).game.tiles[0].san, 'g8=Q+');
  assert.equal(pgnGames('1. e4 e5 * 1. d4 d5 *').length, 2);
  assert.throws(() => validatedReview('1. e5 *'));
  assert.throws(() => pgnGames('1. e4 {'), /closing brace/);
  assert.throws(() => validatedReview('[Variant "Atomic"]\n\n1. e4 e5 *'), /variant/);
});

test('public endpoints validate providers, archive month and safe game IDs', async () => {
  assert.deepEqual(providerLink('lichess', 'https://lichess.org/game/yyznGmXs#5'),
    { provider: 'lichess', id: 'yyznGmXs', url: 'https://lichess.org/yyznGmXs' });
  assert.throws(() => providerLink('lichess', 'https://lichess.org/yyznGmXsabcd'), /public/);
  assert.throws(() => providerLink('chesscom', 'https://chess.com.other.net/game/live/512'));
  const response = data => new Response(JSON.stringify(data), { status: 200 });
  const requests = [];
  const chess = await chesscomGames({ username: 'ADA', url: 'https://www.chess.com/game/live/5050' }, null, async url => {
    requests.push(url);
    return url.endsWith('archives') ? response({ archives: ['https://api.chess.com/pub/player/ada/games/2025/03'] }) :
      response({ games: [{ url: 'https://www.chess.com/game/live/5050', rules: 'chess', pgn: sample }] });
  });
  assert.equal(chess[0].source.id, 'live/5050');
  assert.equal(requests[1], 'https://api.chess.com/pub/player/ada/games/2025/03');
  const lichess = await lichessGames({ url: 'yyznGmXs' }, null, async (url, request) => {
    assert.match(url, /^https:\/\/lichess.org\/game\/export\/yyznGmXs\?/);
    assert.equal(request.credentials, 'omit');
    return new Response(sample);
  });
  assert.equal(lichess[0].game.tiles.length, 4);
  await assert.rejects(lichessGames({ url: 'yyznGmXs' }, null, () => new Response('', { status: 429 })), /rate limiting/);
  await assert.rejects(lichessGames({ url: 'yyznGmXs' }, null, () => { throw new TypeError('offline'); }), /Couldn’t reach/);
});

test('migrates the raw cache and saves structured snapshots and metadata separately', async () => {
  await new Promise((resolve, reject) => {
    const request = indexedDB.open('bestmove-review', 1);
    request.onupgradeneeded = () => {
      const store = request.result.createObjectStore('games');
      store.createIndex('saved', 'saved');
      store.put({ saved: 8, raw: [] }, 'existing');
    };
    request.onsuccess = () => { request.result.close(); resolve(); };
    request.onerror = () => reject(request.error);
  });
  assert.equal((await readReview('existing')).saved, 8);
  const data = fixture();
  const card = await storeCompletedReview(data);
  const reopen = await readSavedReview(card.id);
  assert.equal(reopen.pgn, data.pgn);
  assert.deepEqual(reopen.snapshot.entries, data.snapshot.entries);
  assert.equal(card.final, data.game.tiles.at(-1).after);
  assert.ok(snapshotCompatible(reopen.snapshot, reopen.game, 'stockfish-fixture'));
  assert.ok(!snapshotCompatible(reopen.snapshot, reopen.game, 'new-engine'));
  assert.equal(await exportSavedPGN(card.id), sample);
  await touchSavedReview(card.id, 2, 0);
  assert.equal((await readSavedReview(card.id)).card.cursor, 2);
  assert.equal((await storeCompletedReview(data)).id, card.id);
  assert.equal((await listSavedReviews()).rows.length, 1);
  await deleteSavedReview(card.id);
  await assert.rejects(readSavedReview(card.id), /missing/);
});

test('same final positions, distinct provider IDs and pagination retain distinct records', async () => {
  const first = fixture('[White "Ada"]\n\n1. Nf3 Nf6 2. Nc3 Nc6 *');
  const second = fixture('[White "Ada"]\n\n1. Nc3 Nc6 2. Nf3 Nf6 *');
  const one = await storeCompletedReview(first);
  const two = await storeCompletedReview(second);
  assert.equal(one.final, two.final);
  assert.notEqual(one.id, two.id);
  const onlineOne = await storeCompletedReview(fixture(sample, { provider: 'lichess', id: '11111111' }));
  const onlineTwo = await storeCompletedReview(fixture(sample, { provider: 'lichess', id: '22222222' }));
  assert.notEqual(onlineOne.id, onlineTwo.id);
  assert.equal((await findSavedReview(fixture().game, { provider: 'lichess', id: '22222222' })).id, onlineTwo.id);
  for (let i = 0; i < 32; i++) await storeCompletedReview(fixture(sample.replace('Ada', 'Player ' + i)));
  const page = await listSavedReviews({ limit: 7 });
  const later = await listSavedReviews({ limit: 7, offset: 7 });
  assert.equal(page.rows.length, 7);
  assert.equal(page.more, true);
  assert.ok(!page.rows.some(card => later.rows.some(other => other.id === card.id)));
  assert.equal((await listSavedReviews({ query: 'Player 31' })).rows.length, 1);
});

test('storage write errors roll back the card and payload together', async () => {
  const put = IDBObjectStore.prototype.put;
  IDBObjectStore.prototype.put = function(...args) {
    if (this.name === 'library-payload') throw new DOMException('quota', 'QuotaExceededError');
    return put.apply(this, args);
  };
  const data = fixture(sample.replace('Ada', 'Quota fixture'));
  try {
    await assert.rejects(storeCompletedReview(data), { name: 'QuotaExceededError' });
  } finally { IDBObjectStore.prototype.put = put; }
  assert.equal(await findSavedReview(data.game), null);
});

test('a corrupt original is rejected without deleting its library card', async () => {
  const data = fixture(sample.replace('Ada', 'Corruption fixture'));
  const card = await storeCompletedReview(data);
  const db = await openReviews();
  await new Promise(resolve => {
    const transaction = db.transaction('library-payload', 'readwrite');
    transaction.objectStore('library-payload').put({ schema: 1, pgn: '1. d4 *' }, card.id);
    transaction.oncomplete = resolve;
  });
  await assert.rejects(readSavedReview(card.id), /could not be restored/);
  assert.equal((await listSavedReviews({ query: 'Corruption' })).rows.length, 1);
});

test('archive UUIDs require a matching public record and preserve canonical provider identity',async()=>{
  const uuid='11223344-5566-7788-99aa-bbccddeeff00',url='https://www.chess.com/game/live/'+uuid;
  const numeric='https://www.chess.com/game/live/777';
  const item={url:numeric,pgn:sample,uuid,rules:'chess'};
  const params={username:'Ada',month:'2026-12',url};
  const request=async(path,opts)=>{
    assert.equal(path,'https://api.chess.com/pub/player/ada/games/2026/12');
    assert.equal(opts.cache,'no-store');
    return Response.json({games:[item,item]});
  };
  assert.equal(providerLink('chesscom','https://www.chess.com/analysis/game/live/777/analysis?tab=review').url,numeric);
  assert.equal(providerLink('chesscom','chess.com/live/game/'+uuid).url,url);
  assert.throws(()=>providerLink('chesscom',url+'-1'));
  const games=await chesscomGames(params,null,request);
  assert.equal(games.length,1);
  assert.equal(games[0].source.id,'live/777');
  await assert.rejects(chesscomGames({...params,url:url.replace('live','daily')},null,request),/UUID/);
  await assert.rejects(chesscomGames(params,null,()=>Response.json({games:[{...item,uuid:null}]})),/PGN/);
  await assert.rejects(chesscomGames({...params,username:''},null,request),/player username/);
});

test('provider lookup fails clearly on restrictions and never forwards conflicting inputs',async()=>{
  await assert.rejects(lichessGames({username:'foo',url:'yyznGmXs'},null,()=>assert.fail()),/either/);
  await assert.rejects(lichessGames({username:'tester'},null,()=>new Response('',{status:404})),/game link/);
  await assert.rejects(lichessGames({username:'tester'},null,()=>new Response('<html>')),/notation/);
  await assert.rejects(chesscomGames({username:'tester'},null,()=>new Response('<html>')),/archive/);
  assert.throws(()=>pgnGames('♟'.repeat(1_400_000)),/4 MB/);
});
