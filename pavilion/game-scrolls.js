const endpoint = 'https://api.chess.com/pub/player/';

export function archivePath(username, month) {
  if (!/^[a-z0-9_-]{1,32}$/i.test(username)) throw new Error('Enter a valid Chess.com username.');
  const profile = endpoint + username.toLowerCase() + '/games';
  if (!month) return profile + '/archives';
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error('Choose a valid month.');
  return profile + '/' + month.replace('-', '/');
}

async function readArchive(path, signal) {
  const response = await fetch(path, { signal, credentials: 'omit', headers: { Accept: 'application/json' } });
  if (response.status === 404) throw new Error('Chess.com found no public games for that username or month.');
  if (response.status === 429) throw new Error('Chess.com is rate limiting searches. Try again shortly.');
  if (!response.ok) throw new Error('Chess.com couldn’t return the game archive. Try again or import the PGN.');
  return response.json();
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function openGameScrolls(dialog, load) {
  const form = dialog.querySelector('form');
  const month = form.elements.month;
  const status = dialog.querySelector('[role=status]');
  const results = dialog.querySelector('.archive-results');
  let recent, games, limit;
  async function submit(event) {
    event.preventDefault();
    recent?.abort();
    const request = new AbortController();
    recent = request;
    const user = form.elements.username.value.trim();
    const selected = month.value;
    status.textContent = 'Searching public games…';
    results.replaceChildren();
    try {
      let gameMonth = selected;
      if (!gameMonth) {
        const page = await readArchive(archivePath(user), request.signal);
        const months = (page.archives ?? []).flatMap(url => {
          const match = /\/(\d{4})\/(0[1-9]|1[0-2])$/.exec(url);
          return match ? [match[1] + '-' + match[2]] : [];
        }).sort();
        gameMonth = months.at(-1);
      }
      if (!gameMonth) { status.textContent = 'No public archives found.'; return; }
      const page = await readArchive(archivePath(user, gameMonth), request.signal);
      if (request.signal.aborted) return;
      const opponent = form.elements.opponent.value.trim().toLowerCase();
      games = (page.games ?? []).filter(game => game.rules === 'chess' && typeof game.pgn === 'string' &&
        (!opponent || [game.white?.username, game.black?.username].some(name => name?.toLowerCase() === opponent)))
        .sort((a, b) => b.end_time - a.end_time);
      status.textContent = games.length ? games.length + ' games · ' + gameMonth : 'No matching standard chess games in ' + gameMonth + '.';
      limit = 25;
      render();
    } catch (error) {
      if (!request.signal.aborted) status.textContent = error instanceof TypeError
        ? 'Couldn’t reach the Chess.com archive. You can still import a PGN.' : error.message;
    }
  }
  function render() {
    results.replaceChildren(...games.slice(0, limit).map(game => {
      const button = element('button', '', 'archive-game');
      button.type = 'button';
      const result = game.white?.result === 'win' ? '1–0' : game.black?.result === 'win' ? '0–1' : '½–½';
      button.append(element('strong', (game.white?.username ?? 'White') + ' vs ' + (game.black?.username ?? 'Black')),
        element('small', result + ' · ' + (game.time_class ?? 'Game') + ' · ' + new Date(game.end_time * 1000).toLocaleDateString()));
      button.addEventListener('click', () => {
        try { load(game.pgn); dialog.close(); }
        catch { status.textContent = 'The game’s PGN couldn’t be opened.'; }
      });
      return button;
    }));
    if (games.length > limit) {
      const more = element('button', 'Show more games', 'button');
      more.type = 'button';
      more.addEventListener('click', () => { limit += 25; render(); });
      results.append(more);
    }
  }
  form.addEventListener('submit', submit);
  dialog.addEventListener('close', () => {
    recent?.abort();
    if (status.textContent === 'Searching public games…') status.textContent = '';
  });
}
