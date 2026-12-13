import { chesscomGames, lichessGames, validatedReview } from './review-import.js';
import { safePortrait } from './seats.js';

export const profileKey = 'bestmove-chess.profile.v1';
export const platforms = Object.freeze({ chesscom: 'Chess.com', lichess: 'Lichess' });
const supported = ['bullet', 'blitz', 'rapid', 'classical', 'daily', 'correspondence'];

export function publicHandle(provider, username) {
  if (!Object.hasOwn(platforms, provider) || !/^[a-z0-9_-]{2,30}$/i.test(username ?? ''))
    throw new Error('Choose a platform and enter a valid public username.');
  return { provider, username: username.toLowerCase() };
}

export function localIdentity(displayName, following = null) {
  const name = String(displayName ?? '').trim();
  if (name.length > 40 || /[\p{Cc}\p{Cf}]/u.test(name)) throw new Error('Use a display name of up to 40 visible characters.');
  return { version: 1, displayName: name,
    following: following && publicHandle(following.provider, following.username) };
}

export function loadLocalIdentity(storage) {
  try {
    const state = JSON.parse(storage.getItem(profileKey));
    if (state?.version === 1) return localIdentity(state.displayName, state.following ?? null);
  } catch {
    // Allow a guest session on unavailable or corrupt storage.
  }
  return localIdentity('');
}

export function saveLocalIdentity(storage, state) {
  const valid = localIdentity(state.displayName, state.following);
  storage.setItem(profileKey, JSON.stringify(valid));
  return valid;
}

async function publicJson(url, platform, signal, request) {
  let response;
  try {
    response = await request(url, {
      credentials: 'omit', referrerPolicy: 'no-referrer', headers: { Accept: 'application/json' },
      signal: AbortSignal.any([signal, AbortSignal.timeout(8000)].filter(Boolean)),
    });
  } catch (error) {
    if (signal?.aborted || !(error instanceof TypeError || error?.name === 'TimeoutError')) throw error;
    throw new Error('Couldn’t reach ' + platform + ' for public profile data. Try again later.', { cause: error });
  }
  if (response.status === 429) {
    const retry = response.headers.get('Retry-After');
    const now = Date.now();
    const specified = /^\d+$/.test(retry ?? '') ? now + Number(retry) * 1000 : Date.parse(retry);
    throw Object.assign(new Error('This platform is rate limiting requests. Try again later.'), {
      rateLimited: true,
      retryAt: Number.isFinite(specified) ? Math.max(now + 1000, specified) : now + 60000,
    });
  }
  if (!response.ok) throw new Error('The public profile is unavailable. Check the username or try again later.');
  const data = await response.json();
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('The provider returned an invalid profile.');
  return data;
}

export async function resolvePublicProfile(key, signal, request = fetch) {
  const { provider, username } = publicHandle(key.provider, key.username);
  const platform = platforms[provider];
  const base = provider === 'chesscom' ? 'https://api.chess.com/pub/player/' : 'https://lichess.org/api/user/';
  const profile = await publicJson(base + encodeURIComponent(username), platform, signal, request);
  const canonical = publicHandle(provider, profile.username);
  if (canonical.username !== username || profile.disabled || /^closed(?:$|:)/.test(profile.status ?? ''))
    throw new Error('The public profile could not be confirmed.');
  let stats = provider === 'lichess' ? profile.perfs : null;
  let ratingsAvailable = true;
  let retryAt;
  if (provider === 'chesscom') {
    try {
      stats = await publicJson(base + encodeURIComponent(username) + '/stats', platform, signal, request);
    } catch (error) {
      if (signal?.aborted) throw error;
      ratingsAvailable = false;
      retryAt = error.retryAt;
    }
  }
  const ratings = supported.flatMap(format => {
    const rating = provider === 'chesscom' ? stats?.['chess_' + format]?.last?.rating : stats?.[format]?.rating;
    return Number.isFinite(rating) && rating > 0 ? [{ format, rating }] : [];
  });
  return { ...canonical, label: profile.username, platform,
    url: (provider === 'chesscom' ? 'https://www.chess.com/member/' : 'https://lichess.org/@/') +
      encodeURIComponent(profile.username), avatar: safePortrait(profile.avatar), ratings, ratingsAvailable, ...(retryAt && { retryAt }) };
}

export async function publicProfileGames(key, signal, request = fetch) {
  const { provider, username } = publicHandle(key.provider, key.username);
  const options = { username };
  const rows = await (provider === 'chesscom' ? chesscomGames(options, signal, request) : lichessGames(options, signal, request));
  const games = [];
  for (const row of rows.slice(0, 20)) {
    try {
      const data = row.game ? row : validatedReview(row.pgn, row.source);
      if (['1-0', '0-1', '1/2-1/2'].includes(data.game.headers.Result)) games.push(data);
      if (games.length === 8) break;
    } catch {
      // An unsupported or invalid record does not hide other completed games.
    }
  }
  return games;
}
