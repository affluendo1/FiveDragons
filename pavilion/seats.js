const chessName = /^[a-z0-9_-]{2,32}$/i;
const avatarHosts = new Set(['images.chesscomfiles.com', 'images.chess.com', 'static.chess.com', 'lichess1.org']);
const profileCache = new Map();

function host(value) {
  try { return new URL(value).hostname.toLowerCase(); } catch { return ''; }
}

export function safePortrait(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password && !url.port && avatarHosts.has(url.hostname)) {
      return url.href;
    }
  } catch {
    // A standard PGN usually has no avatar field.
  }
  return '';
}

export function seatsFor(headers = {}) {
  const site = String(headers.Site ?? '').trim();
  const domain = host(site.startsWith('http') ? site : 'https://' + site);
  const chesscom = ['chess.com', 'www.chess.com', 'live.chess.com'].includes(domain);
  return ['White', 'Black'].map(color => {
    const tag = String(headers[color] ?? '').trim();
    const name = tag && tag !== '?' ? tag.slice(0, 100) : color;
    const rating = /^\d{1,4}$/.test(headers[color + 'Elo']) ? headers[color + 'Elo'] : '';
    const handle = chesscom && chessName.test(tag) ? tag.toLowerCase() : '';
    return { color, name, rating, handle, portrait: safePortrait(headers[color + 'Avatar']) };
  });
}

async function portraitFor(handle) {
  if (!profileCache.has(handle)) {
    if (profileCache.size >= 32) profileCache.delete(profileCache.keys().next().value);
    const pending = fetch('https://api.chess.com/pub/player/' + encodeURIComponent(handle), {
      signal: AbortSignal.timeout(6500), referrerPolicy: 'no-referrer', credentials: 'omit',
    }).then(async response => {
      if (!response.ok) throw new Error('Profile unavailable');
      const data = await response.json();
      return data.username?.toLowerCase() === handle ? safePortrait(data.avatar) : '';
    }).catch(() => {
      profileCache.delete(handle);
      return '';
    });
    profileCache.set(handle, pending);
  }
  return profileCache.get(handle);
}

export async function seatPortrait(seat) {
  return seat.portrait || (seat.handle ? await portraitFor(seat.handle) : '');
}
