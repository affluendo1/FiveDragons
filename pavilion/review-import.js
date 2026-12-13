import { archivePath, providerRateLimit } from './game-scrolls.js';
import { River } from './hand.js';

const maxBytes = 4_000_000;

export function pgnGames(input) {
  const text = input.trim();
  if (!text) throw new Error('Paste a PGN or select a file.');
  if (new TextEncoder().encode(input).length > maxBytes) throw new Error('This PGN exceeds the 4 MB import limit.');
  const result = /(?<!\S)(?:1\/2-1\/2|1-0|0-1|\*)(?=\s|$|[;{])/y;
  const tag = /\[\w+\s+"(?:\\.|[^"\\])*"\s*\]/y;
  const chunks = [];
  let start = 0, depth = 0, moved = false, ended = false;
  const finish = index => {
    const chunk = text.slice(start, index).trim();
    if (chunk) chunks.push(chunk);
    start = index;
    moved = ended = false;
  };
  for (let index = 0; index < text.length;) {
    const character = text[index];
    if (character === '{') {
      const close = text.indexOf('}', index + 1);
      if (close < 0) throw new Error('A PGN comment has no closing brace.');
      index = close + 1;
    } else if (character === ';' || character === '%' && (index === 0 || text[index - 1] === '\n')) {
      const newline = text.indexOf('\n', index + 1);
      index = newline < 0 ? text.length : newline + 1;
    } else if (character === '[' && !depth) {
      tag.lastIndex = index;
      if (!tag.exec(text)) throw new Error('A PGN header is invalid.');
      if (moved) finish(index);
      index = tag.lastIndex;
    } else if (character === '(') {
      depth++;
      index++;
    } else if (character === ')') {
      if (!depth) throw new Error('A PGN variation has no opening parenthesis.');
      depth--;
      index++;
    } else if (!depth && !/\s/.test(character)) {
      if (ended) finish(index);
      result.lastIndex = index;
      const mark = result.exec(text);
      if (mark) { ended = true; index = result.lastIndex; }
      else { moved = true; index++; }
    } else index++;
  }
  if (depth) throw new Error('A PGN variation has no closing parenthesis.');
  finish(text.length);
  return chunks;
}

export function providerLink(provider, value) {
  const text = value.trim();
  if (provider === 'lichess' && /^[a-z0-9]{8}$/i.test(text)) {
    return { provider, id: text, url: 'https://lichess.org/' + text };
  }
  let url;
  try { url = new URL(text.includes('://') ? text : 'https://' + text); } catch {}
  if (!url || url.protocol !== 'https:' || url.username || url.password || url.port) {
    throw new Error('Enter a valid public game URL.');
  }
  if (provider === 'lichess' && ['lichess.org', 'www.lichess.org'].includes(url.hostname)) {
    const match = /^\/(?:game\/(?:export\/)?)?([a-z0-9]{8})(?:\/(?:white|black))?\/?$/i.exec(url.pathname);
    if (match) return { provider, id: match[1], url: 'https://lichess.org/' + match[1] };
  }
  if (provider === 'chesscom' && ['chess.com', 'www.chess.com'].includes(url.hostname)) {
    const path = url.pathname.replace(/^\/analysis\/game\//i, '/game/').replace(/\/analysis\/?$/i, '');
    const match = /^\/(?:game\/(live|daily)|(live|daily)\/game)\/([\da-f-]+)\/?$/i.exec(path);
    if (match && /^(?:\d+|[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12})$/i.test(match[3])) {
      const id = ((match[1] ?? match[2]) + '/' + match[3]).toLowerCase();
      return { provider, id, url: 'https://www.chess.com/game/' + id };
    }
  }
  throw new Error(provider === 'lichess' ? 'Use a public Lichess game link or eight-character game ID.' :
    'Use a public Chess.com live or daily game link.');
}

export function validatedReview(pgn, source) {
  const game = River.fromPGN(pgn);
  if (!/^(?:standard|chess|from position)?$/i.test(game.headers.Variant ?? '')) {
    throw new Error('This chess variant is unsupported. Select a standard chess game.');
  }
  if (!game.tiles.length) throw new Error('The PGN contains no legal moves.');
  River.fromFEN(game.root);
  if (game.tiles.length > 2000) throw new Error('This game exceeds the review move limit.');
  if (!source) {
    for (const provider of ['chesscom', 'lichess']) {
      for (const header of [game.headers.Link, game.headers.Site]) {
        if (!header || !header.includes('.')) continue;
        try { source = providerLink(provider, header); } catch {}
        if (source) break;
      }
      if (source) break;
    }
  }
  return { game, pgn: pgn.trim(), source: source ?? { provider: 'pgn' } };
}

async function requestResource(url, accept, provider, signal, request) {
  let response;
  try {
    const bounded = AbortSignal.any([signal, AbortSignal.timeout(12000)].filter(Boolean));
    response = await request(url, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
      headers: { Accept: accept }, signal: bounded });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error('Couldn’t reach ' + provider + '. You can still import its PGN.');
  }
  if (response.status === 429) throw providerRateLimit(response, provider + ' is rate limiting requests. Try again later.');
  if (response.status === 404 && url.startsWith('https://lichess.org/api/games/user/'))
    throw new Error('Lichess couldn’t return this player’s games. Check the username, use a public game link or paste a PGN.');
  if ([401, 403, 404].includes(response.status)) throw new Error(provider + ' could not find an accessible public game or archive.');
  if (!response.ok) throw new Error(provider + ' could not return the requested games.');
  return response;
}

export async function chesscomGames({ username, month, url }, signal, request = fetch) {
  const target = url && providerLink('chesscom', url);
  const get = async path => {
    const response = await requestResource(path, 'application/json', 'Chess.com', signal, request);
    try { return await response.json(); }
    catch { throw new Error('Chess.com did not return a public archive. Try importing the PGN.'); }
  };
  if (target && !username) throw new Error('Enter a player username to search their archive, or import the PGN.');
  let selected = month;
  if (!selected) {
    const page = await get(archivePath(username));
    selected = (page.archives ?? []).map(address => /\/(\d{4})\/(0[1-9]|1[0-2])$/.exec(address))
      .filter(Boolean).map(([, year, month]) => year + '-' + month).sort().at(-1);
  }
  if (!selected) return [];
  const page = await get(archivePath(username, selected));
  const candidates = (page.games ?? []).sort((a, b) => b.end_time - a.end_time).flatMap(item => {
    if (typeof item.pgn !== 'string') return [];
    let source;
    try { source = providerLink('chesscom', item.url); } catch { return []; }
    // Never derive a direct endpoint from a browser URL. A UUID can only
    // identify a game if this public archive supplies the same identifier.
    if (target && source.id !== target.id && !(target.id.includes('-') &&
      target.id === source.id.split('/')[0] + '/' + String(item.uuid).toLowerCase())) return [];
    if (item.rules !== 'chess') {
      if (target) throw new Error('This Chess.com game uses an unsupported variant.');
      return [];
    }
    return [{ pgn: item.pgn, source, white: item.white?.username, black: item.black?.username,
      date: item.end_time ? new Date(item.end_time * 1000).toISOString().slice(0, 10) : '' }];
  });
  if (target?.id?.includes('-') && !candidates.length)
    throw new Error('No matching UUID in this archive. Try another month, browse without the link or import the PGN.');
  if (target && !candidates.length) throw new Error('That game is outside the selected archive. Check the username and month.');
  return uniqueGames(candidates);
}

export async function lichessGames({ url, username }, signal, request = fetch) {
  if (url && username) throw new Error('Use either a game link or a username.');
  if (url) {
    const source = providerLink('lichess', url);
    const endpoint = 'https://lichess.org/game/export/' + source.id + '?clocks=false&evals=false&opening=false';
    const response = await requestResource(endpoint, 'application/x-chess-pgn', 'Lichess', signal, request);
    return [validatedReview(await response.text(), source)];
  }
  if (!/^[a-z0-9_-]{2,30}$/i.test(username)) throw new Error('Enter a valid public Lichess username.');
  const endpoint = 'https://lichess.org/api/games/user/' + encodeURIComponent(username) +
    '?max=20&ongoing=false&finished=true&clocks=false&evals=false&opening=false';
  const response = await requestResource(endpoint, 'application/x-chess-pgn', 'Lichess', signal, request);
  const text = await response.text();
  if (!text.trim()) return [];
  if (!text.trimStart().startsWith('[')) throw new Error('Lichess did not return game notation. Try importing the PGN.');
  return uniqueGames(pgnGames(text).flatMap(pgn => {
    try { return [validatedReview(pgn)]; } catch { return []; }
  }));
}

export function importKey(row) {
  return row.source?.id ? row.source.provider + ':' + row.source.id : row.pgn;
}

function uniqueGames(rows) {
  const seen = new Set();
  return rows.filter(row => {
    const key = importKey(row);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
