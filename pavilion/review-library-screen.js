import { Chess } from 'chess.js';
import { faceSource } from './tile-table.js';
import { gameSummary, listSavedReviews, findSavedReview, deleteSavedReview, exportSavedPGN } from './review-library.js';
import { chesscomGames, lichessGames, importKey, pgnGames, validatedReview } from './review-import.js';

const get = id => document.getElementById(id);
const providerName = { pgn: 'PGN', chesscom: 'Chess.com', lichess: 'Lichess', play: 'BestMove' };
const node = (tag, text, cls) => {
  const element = document.createElement(tag);
  if (text != null) element.textContent = text;
  if (cls) element.className = cls;
  return element;
};
const button = (text, click, cls = 'button') => {
  const element = node('button', text, cls);
  element.type = 'button';
  element.addEventListener('click', click);
  return element;
};

export function miniPosition(fen, style) {
  const table = node('span', null, 'library-board');
  table.setAttribute('aria-hidden', 'true');
  try {
    for (const [rank, row] of new Chess(fen).board().entries()) {
      for (const [file, piece] of row.entries()) {
        if (!piece) continue;
        const img = node('img');
        img.alt = '';
        img.draggable = false;
        img.src = faceSource(piece, style);
        img.style.gridArea = (rank + 1) + ' / ' + (file + 1);
        table.append(img);
      }
    }
  } catch { table.dataset.unavailable = 'true'; }
  return table;
}

function cardInfo(card, style) {
  const meta = node('span', null, 'library-card-meta');
  const players = node('span', null, 'library-players');
  for (const [name, score, rating] of [[card.white, '1-0', card.whiteElo], [card.black, '0-1', card.blackElo]]) {
    const player = node('span', name + (rating ? ' · ' + rating : ''));
    player.toggleAttribute('data-win', card.result === score);
    players.append(player);
  }
  const opening = card.opening && [card.opening, card.eco].filter(Boolean).join(' · ');
  const summary = node('span', [providerName[card.source], /^\d{4}-\d\d-\d\d$/.test(card.date) ? card.date :
    card.reviewed ? new Date(card.reviewed).toLocaleDateString() : '', opening].filter(Boolean).join(' · '), 'library-card-caption');
  meta.append(players, node('strong', card.score, 'library-result'), summary);
  return [miniPosition(card.final, style), meta];
}

export function downloadReviewPGN(pgn, filename = 'bestmove-game.pgn') {
  const url = URL.createObjectURL(new Blob([pgn], { type: 'application/x-chess-pgn' }));
  const link = node('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function reviewLibraryScreen({ style, open }) {
  const cards = get('library-cards'), status = get('library-status'), filters = get('library-filters');
  const all = get('library-all'), more = get('library-more'), dialog = get('library-delete-dialog');
  let full = false, offset = 0, generation = 0, pendingDelete;
  const run = async action => {
    try { await action(); }
    catch (error) { status.textContent = error.name === 'QuotaExceededError' ? 'Browser storage is full.' : error.message; }
  };
  const render = async (append = false) => {
    const version = ++generation;
    if (!append) { offset = 0; cards.replaceChildren(); }
    more.hidden = true;
    status.textContent = 'Loading reviews…';
    try {
      const search = full ? Object.fromEntries(new FormData(filters)) : {};
      const { rows, more: remaining } = await listSavedReviews({ ...search, limit: full ? 18 : 7, offset });
      if (version !== generation) return;
      status.textContent = rows.length ? '' : full ? 'No reviews match those filters.' :
        'Your completed reviews will appear here. Reviews are saved on this device.';
      status.classList.toggle('library-empty', !full && !rows.length);
      all.hidden = !full && !remaining;
      all.textContent = full ? 'Show recent reviews' : 'View all reviews';
      more.hidden = !full || !remaining;
      for (const card of rows) {
        const article = node('article', null, 'library-card');
        const launch = button('', () => run(() => open(card.id, false)), 'library-card-open');
        launch.append(...cardInfo(card, style()));
        launch.setAttribute('aria-label', 'Open ' + card.white + ' versus ' + card.black + ', ' + card.score);
        const menu = node('details', null, 'library-menu');
        const toggle = node('summary', '⋯');
        toggle.setAttribute('aria-label', 'Actions for ' + card.white + ' versus ' + card.black);
        const actions = node('div', null, 'library-menu-items');
        actions.append(button('Reanalyse', () => { menu.open = false; run(() => open(card.id, true)); }),
          button('Export PGN', () => { menu.open = false; run(async () => downloadReviewPGN(await exportSavedPGN(card.id))); }),
          button('Delete', () => {
            pendingDelete = card.id;
            get('library-delete-message').textContent = card.white + ' versus ' + card.black + ' will be removed from this device.';
            dialog.returnValue = '';
            dialog.showModal();
          }));
        menu.append(toggle, actions);
        article.append(launch, menu);
        cards.append(article);
      }
      offset += rows.length;
    } catch (error) {
      if (version === generation) {
        status.textContent = error.message;
        status.classList.add('library-empty');
      }
    }
  };
  filters.addEventListener('submit', event => event.preventDefault());
  filters.addEventListener('input', () => render());
  all.addEventListener('click', () => {
    full = !full;
    filters.hidden = !full;
    get('library-heading').textContent = full ? 'All reviews' : 'Recent reviews';
    render();
  });
  more.addEventListener('click', () => render(true));
  dialog.addEventListener('close', () => {
    const id = pendingDelete;
    pendingDelete = null;
    if (dialog.returnValue === 'delete' && id) run(async () => {
      await deleteSavedReview(id);
      await render();
      (cards.querySelector('button') ?? document.querySelector('[data-action=review-new]')).focus();
    });
  });
  return { render };
}

export function reviewImporter({ style, load, open }) {
  const dialog = get('review-import-dialog'), status = get('review-import-status');
  const results = get('review-import-results'), preview = get('review-import-preview');
  const sources = get('review-import-sources'), actions = get('provider-actions');
  const find = actions.querySelector('[type=submit]'), refresh = get('review-refresh');
  const forms = [...dialog.querySelectorAll('form')];
  const pgnForm = get('review-import-pgn');
  let controller, generation = 0, selected, active;
  function loading(busy) {
    find.disabled = refresh.disabled = busy;
    results.inert = preview.inert = busy;
    results.setAttribute('aria-busy', String(busy));
  }
  function clear() {
    generation++;
    controller?.abort();
    loading(false);
    selected = null;
    refresh.hidden = true;
    find.hidden = false;
    results.replaceChildren();
    preview.replaceChildren();
    status.textContent = '';
  }
  function show(source) {
    clear();
    active = get('review-import-' + source);
    for (const option of sources.querySelectorAll('button'))
      option.setAttribute('aria-pressed', String(option.dataset.importSource === source));
    for (const form of forms) form.hidden = form !== active;
    actions.hidden = active === pgnForm;
    find.setAttribute('form', active.id);
    active.querySelector('input, textarea').focus();
  }
  const inspect = async (candidate, version) => {
    selected = importKey(candidate);
    preview.replaceChildren();
    try {
      const filled = candidate.game ? candidate : validatedReview(candidate.pgn, candidate.source);
      if (version !== generation) return;
      status.textContent = filled.game.headers.Result === '*' ? 'This game is unfinished. Review will use the recorded moves.' : '';
      const card = node('div', null, 'import-preview-card');
      const details = gameSummary(filled.game, filled.source);
      card.append(...cardInfo(details, style()));
      const info = node('p', [details.plies + (details.plies === 1 ? ' ply' : ' plies'),
        details.timeControl && 'Time control ' + details.timeControl].filter(Boolean).join(' · '), 'library-card-caption');
      card.lastElementChild.append(info);
      let force = false;
      const start = button('Start Game Review', () => {
        dialog.close();
        load(filled, force);
      }, 'button primary');
      start.disabled = true;
      preview.append(card, start);
      try {
        const saved = await findSavedReview(filled.game, filled.source);
        // An in-place refresh can fail while IndexedDB is still reading.
        // The mounted preview, not the provider generation, owns this result.
        if (saved && card.parentNode === preview && dialog.open) {
          const existing = button('Open saved review', async () => {
            try { await open(saved.id, false); dialog.close(); }
            catch (error) { status.textContent = error.message; }
          }, 'button primary');
          force = true;
          start.classList.remove('primary');
          start.textContent = 'Reanalyse this game';
          preview.insertBefore(existing, start);
        }
      } catch {} finally { start.disabled = false; }
      if (version === generation && dialog.open && !refresh.hidden)
        preview.scrollIntoView({ block: 'nearest' });
    } catch (error) { if (version === generation) status.textContent = error.message; }
  };
  function showResults(games, version) {
    if (version !== generation || !dialog.open) return;
    const previous = selected;
    selected = null;
    results.replaceChildren();
    preview.replaceChildren();
    if (!games.length) { status.textContent = 'No matching standard chess games.'; return; }
    if (games.length === 1) { inspect(games[0], version); return; }
    status.textContent = games.length + ' games · Choose one to preview';
    let offset = 0;
    const more = button('Show more games', () => append(20));
    function append(count) {
      more.remove();
      for (const candidate of games.slice(offset, offset + count)) {
        const number = ++offset;
        const row = button('', () => {
          if (results.inert || !row.isConnected) return;
          for (const other of results.querySelectorAll('.import-game'))
            other.setAttribute('aria-pressed', String(other === row));
          inspect(candidate, ++generation);
        }, 'import-game');
        row.setAttribute('aria-pressed', String(importKey(candidate) === previous));
        const title = node('strong', number + '. Game');
        row.append(title);
        results.append(row);
        // Parse only the visible page of long archives, never the entire month.
        try {
          const filled = candidate.game ? candidate : validatedReview(candidate.pgn, candidate.source);
          const d = gameSummary(filled.game, filled.source);
          const player = (name, elo) => name + (elo ? ' (' + elo + ')' : '');
          title.textContent = number + '. ' + player(d.white, d.whiteElo) + ' vs ' + player(d.black, d.blackElo);
          const meta = [/^\d{4}-\d\d-\d\d$/.test(d.date) ? d.date : candidate.date,
            d.timeControl, d.opening || filled.game.headers.Opening]
            .filter(s => s && !/[?]/.test(s));
          row.append(node('strong', d.score), node('small', meta.join(' · ')));
          findSavedReview(filled.game, filled.source).then(saved => {
            if (saved && row.isConnected) row.append(node('small', 'Saved', 'import-saved'));
          }).catch(() => {});
        } catch { title.textContent += ' · Check notation'; }
      }
      if (offset < games.length) results.append(more);
    }
    const index = games.findIndex(g => importKey(g) === previous);
    // Bring a retained selection to the first page even if the archive grew.
    if (index >= 20) games.unshift(...games.splice(index, 1));
    append(20);
    if (index >= 0) {
      results.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest' });
      inspect(index >= 20 ? games[0] : games[index], version);
    }
  }
  async function retrieve(form, repeat) {
    if (form !== active || refresh.disabled || !dialog.open || !form.reportValidity()) return;
    if (!repeat) clear();
    const version = ++generation;
    controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]);
    const fields = Object.fromEntries(new FormData(form).entries());
    try {
      if (form === pgnForm) {
        const strings = pgnGames(fields.pgn);
        if (strings.length > 100) throw new Error('Select a PGN file with 100 games or fewer.');
        showResults(strings.map(pgn => ({ pgn })), version);
      } else {
        loading(true);
        status.textContent = repeat ? 'Refreshing games…' : 'Retrieving public games…';
        const request = form.id.endsWith('chesscom') ? chesscomGames : lichessGames;
        const options = Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value.trim()]));
        const games = await request(options, signal);
        if (version !== generation || !dialog.open) return;
        find.hidden = true;
        refresh.hidden = false;
        showResults(games, version);
      }
    } catch (error) {
      if (version === generation) {
        const message = signal.aborted ? 'The request timed out. Try again or paste a PGN.' : error.message;
        status.textContent = message + (repeat && (results.childElementCount || preview.childElementCount)
          ? ' Showing previous results.' : '');
      }
    } finally {
      if (version === generation) loading(false);
    }
  }
  refresh.addEventListener('click', () => retrieve(active, true));
  for (const form of forms) {
    form.addEventListener('input', clear);
    form.addEventListener('submit', event => {
      event.preventDefault();
      retrieve(form, !refresh.hidden);
    });
  }
  async function importFile(file) {
    if (!file) return;
    clear();
    const version = generation;
    try {
      if (file.size > 4_000_000) throw new Error('This PGN exceeds the 4 MB import limit.');
      const text = await file.text();
      if (version !== generation || !dialog.open) return;
      pgnForm.elements.pgn.value = text;
      pgnForm.requestSubmit();
    } catch (error) { if (version === generation) status.textContent = error.message; }
  }
  pgnForm.elements.file.addEventListener('change', event => {
    importFile(event.target.files[0]);
    event.target.value = '';
  });
  pgnForm.addEventListener('dragover', event => event.preventDefault());
  pgnForm.addEventListener('drop', event => { event.preventDefault(); importFile(event.dataTransfer.files[0]); });
  sources.addEventListener('click', event => {
    const source = event.target.closest('[data-import-source]')?.dataset.importSource;
    if (source && active.id !== 'review-import-' + source) show(source);
  });
  dialog.addEventListener('close', () => { if (!dialog.open) clear(); });
  return { show() { for (const form of forms) form.reset(); dialog.showModal(); show('pgn'); } };
}
