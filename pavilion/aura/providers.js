import { chesscomGames as archive, lichessGames as lichess } from '../review-import.js';

// Use the review library's provider validation, preserving clocks for video.
export function lichessGames(fields, signal, request=fetch) {
  return lichess(fields, signal, (url, options) => {
    const endpoint = new URL(url);
    endpoint.searchParams.set('clocks','true');
    return request(endpoint.href, options);
  });
}

export function chesscomGames(fields, signal, request=fetch) {
  let months = [];
  return archive(fields, signal, async (url, options) => {
    let response = await request(url, options);
    if (!response.ok) return response;
    if (url.endsWith('/archives')) {
      const page = await response.clone().json();
      months = (page.archives || []).map(path => path.match(/\/(\d{4}\/\d\d)$/)?.[1]).filter(Boolean).sort();
      months.pop();
      return response;
    }
    // A new month can appear in the index before the first game is posted.
    for (let attempts=0; attempts<2 && months.length && response.ok; attempts++) {
      const page = await response.clone().json();
      if (page.games?.some(g=>g.rules==='chess' && g.pgn)) break;
      response = await request(url.replace(/\d{4}\/\d\d$/,months.pop()), options);
    }
    return response;
  });
}
