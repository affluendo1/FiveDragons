const requestKey = 'review-engine';
const scrollKey = 'bestmove-chess.review-session';

export const fullJadeRequested = () => new URL(location.href).searchParams.get(requestKey) === 'full';

export function jadeThreads() {
  const cores = navigator.hardwareConcurrency ?? 1;
  const memory = navigator.deviceMemory ?? 8;
  return cores >= 4 && memory >= 4 ? Math.min(4, Math.max(2, Math.floor(cores / 2))) : 0;
}

export function fullJadeAvailable() {
  return Boolean(globalThis.isSecureContext && navigator.serviceWorker && jadeThreads());
}

export async function switchJadeReview(full, game) {
  if (full && !globalThis.crossOriginIsolated) {
    if (!fullJadeAvailable()) throw new Error('This browser cannot enable the full review engine.');
    await navigator.serviceWorker.register(new URL('jade-isolation.js', new URL(import.meta.env.BASE_URL, location.href)));
    let timeout;
    try {
      await Promise.race([navigator.serviceWorker.ready, new Promise((_, reject) => {
        timeout = setTimeout(() => reject(new Error('Could not enable browser isolation. Try the standard engine.')), 8000);
      })]);
    } finally { clearTimeout(timeout); }
  }
  sessionStorage.setItem(scrollKey, JSON.stringify(game));
  const url = new URL(location.href);
  if (full) url.searchParams.set(requestKey, 'full');
  else url.searchParams.delete(requestKey);
  location.assign(url);
}

export function recoverReview() {
  try {
    const saved = sessionStorage.getItem(scrollKey);
    if (saved) sessionStorage.removeItem(scrollKey);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}
