// GitHub Pages serves static files without per-route HTTP headers. Only full review opts in.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || !event.request.url.startsWith(self.registration.scope)) return;
  const isolatedPage = event.request.mode === 'navigate' && url.searchParams.get('review-engine') === 'full';
  const engineAsset = url.pathname.startsWith(new URL('jade/', self.registration.scope).pathname);
  if (!isolatedPage && !engineAsset) return;
  event.respondWith((async () => {
    const response = await fetch(event.request);
    if (response.type === 'opaque' || response.type === 'opaqueredirect' || !response.ok) return response;
    const headers = new Headers(response.headers);
    headers.delete('Content-Encoding');
    headers.delete('Content-Length');
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  })());
});
