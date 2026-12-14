import test from 'node:test';
import assert from 'node:assert/strict';
import { loadLocalIdentity, localIdentity, profileKey, publicProfileGames, resolvePublicProfile,
  saveLocalIdentity } from '../pavilion/public-profile.js';

const json = (data, status = 200) => new Response(JSON.stringify(data), { status });

test('profiles isolate platform identities, persist only local fields and tolerate malformed storage', () => {
  const storage = new Map();
  const api = { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) };
  const a = localIdentity(' Player ', { provider: 'lichess', username: 'Example', token: 'ignored' });
  assert.deepEqual(saveLocalIdentity(api, a), { version: 1, displayName: 'Player', following: { provider: 'lichess', username: 'example' } });
  assert.deepEqual(loadLocalIdentity(api), a);
  assert.notEqual(localIdentity('Player', { provider: 'chesscom', username: 'example' }).following.provider, a.following.provider);
  assert.doesNotMatch(storage.get(profileKey), /token|ignored/);
  storage.set(profileKey, 'corrupt');
  assert.deepEqual(loadLocalIdentity(api), localIdentity(''));
  assert.throws(() => localIdentity('Player', { provider: 'lichess', username: '../private' }));
});

test('public profile adapters normalise sparse ratings and avoid authenticated requests', async () => {
  const chess = await resolvePublicProfile({ provider: 'chesscom', username: 'TestUser' }, undefined,
    async (url, options) => {
      assert.equal(options.credentials, 'omit');
      return url.endsWith('/stats') ? json({ chess_rapid: { last: { rating: 1150 } }, chess_daily: { last: { rating: 0 } } })
        : json({ username: 'TestUser', avatar: 'javascript:alert(1)', location: 'ignored' });
    });
  assert.deepEqual(chess.ratings, [{ format: 'rapid', rating: 1150 }]);
  assert.equal(chess.avatar, '');
  assert.equal(chess.location, undefined);
  const lichess = await resolvePublicProfile({ provider: 'lichess', username: 'testuser' }, undefined,
    async url => {
      assert.equal(url, 'https://lichess.org/api/user/testuser');
      return json({ username: 'TestUser', perfs: { blitz: { rating: 1590 } } });
    });
  assert.deepEqual(lichess.ratings, [{ format: 'blitz', rating: 1590 }]);
  let requests = 0;
  await assert.rejects(resolvePublicProfile({ provider: 'chesscom', username: 'testuser' }, undefined,
    async () => { requests++; return json({}, 429); }), /rate limiting/);
  assert.equal(requests, 1);
});

test('profile recent games go through the existing legal completed game importer', async () => {
  const pgn = '[Site "https://lichess.org/abcd1234"]\n[Result "1-0"]\n\n1. e4 e5 1-0';
  const result = await publicProfileGames({ provider: 'lichess', username: 'testuser' }, undefined,
    async url => {
      assert.match(url, /finished=true/);
      return new Response(pgn + '\n\n' + pgn.replaceAll('1-0', '*'));
    });
  assert.equal(result.length, 1);
  assert.equal(result[0].source.id, 'abcd1234');
});

test('a ratings-only rate limit retains the confirmed public profile and its retry time', async () => {
  const before = Date.now();
  const profile = await resolvePublicProfile({ provider: 'chesscom', username: 'testuser' }, undefined,
    async url => url.endsWith('/stats')
      ? new Response('{}', { status: 429, headers: { 'Retry-After': '120' } })
      : json({ username: 'TestUser' }));
  assert.equal(profile.label, 'TestUser');
  assert.deepEqual(profile.ratings, []);
  assert.equal(profile.ratingsAvailable, false);
  assert.ok(profile.retryAt >= before + 120000);
});

test('profile transport failures identify the provider and preserve cancellation', async () => {
  const key = { provider: 'lichess', username: 'testuser' };
  for (const error of [new TypeError('Failed to fetch'), new DOMException('deadline', 'TimeoutError')]) {
    await assert.rejects(resolvePublicProfile(key, undefined, async () => { throw error; }),
      failure => /Couldn’t reach Lichess/.test(failure.message) && failure.cause === error);
  }
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(resolvePublicProfile(key, controller.signal, async (url, { signal }) => signal.throwIfAborted()),
    { name: 'AbortError' });
});
