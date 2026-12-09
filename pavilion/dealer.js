import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource-variable/inter/wght.css';
import './tiles.css';
import releaseText from '../CHANGELOG.md?raw';
import { Chess } from 'chess.js';
import { River, handStatus, pearlLine, tileCode } from './hand.js';
import { FourWinds } from './four-winds.js';
import { displayFortune, fortuneValue, spectrumNames } from './fortune.js';
import { normalizePavilion, openPavilion, sealPavilion, windBudget } from './pavilion.js';
import { faceSource, paintedArrows, TileTable } from './tile-table.js';
import { seal } from './icons.js';

const byId = id => document.getElementById(id);
const create = (tag, cls, content) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (content !== undefined) node.textContent = content;
  return node;
};
const actionButton = (label, action, cls = 'button') => {
  const button = create('button', cls, label);
  button.type = 'button';
  button.dataset.action = action;
  return button;
};
const river = () => (active === 'main' ? main : branch);
const notices = byId('analysis-panel');
const tiles = byId('table');
const arrowLayer = byId('arrows');

let pavilion = openPavilion();
let main = new River();
let branch;
let branchBase = 0;
let active = 'main';
let panel = 'lines';
let view = {};
let promotion;
let paintRequest;
const board = new TileTable(tiles, arrowLayer, moves => {
  if (moves.length === 1) play(moves[0]);
  else askPromotion(moves);
});
const fourWinds = new FourWinds(snapshot => {
  view = snapshot;
  cancelAnimationFrame(paintRequest);
  paintRequest = requestAnimationFrame(drawAnalysis);
});

function updatePavilion() {
  document.documentElement.dataset.theme = pavilion.theme;
  document.documentElement.dataset.palette = pavilion.palette;
  document.querySelector('meta[name="theme-color"]').content = pavilion.theme === 'dark' ? '#101916' : '#f7f0df';
  byId('theme').setAttribute('aria-label', pavilion.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
  byId('theme').firstElementChild.innerHTML = seal(pavilion.theme === 'light' ? 'moon' : 'sun');
  byId('custom-options').hidden = pavilion.mode !== 'custom';
  for (const control of document.querySelectorAll('[data-setting]')) {
    if (control.type === 'checkbox') control.checked = pavilion[control.dataset.setting];
    else control.value = pavilion[control.dataset.setting];
  }
}

function setPavilion(key, value) {
  const next = normalizePavilion({ ...pavilion, [key]: value });
  if (next[key] === pavilion[key]) return;
  pavilion = next;
  sealPavilion(pavilion);
  updatePavilion();
  if (['mode', 'depth', 'seconds', 'hash', 'arrows', 'variations', 'tactics'].includes(key)) {
    refresh({ keepSelection: true });
  } else {
    drawBoard();
    drawAnalysis();
  }
}

function drawBoard() {
  const current = river();
  const hand = current.hand;
  const status = handStatus(hand);
  const move = current.tiles[current.index - 1];
  byId('turn').textContent = status.title;
  byId('turn-icon').dataset.side = hand.turn();
  byId('board-note').textContent = status.note;
  byId('move-number').textContent = 'Move ' + hand.fen().split(' ')[5];
  byId('eval-rail').hidden = !pavilion.evaluation;
  board.show(hand, move, pavilion, status.ended);
  const floor = active === 'branch' ? branchBase : 0;
  for (const button of document.querySelectorAll('.navigation button')) {
    button.disabled = ['first', 'previous'].includes(button.dataset.action)
      ? current.index <= floor : current.index === current.tiles.length;
  }
  for (const button of document.querySelectorAll('[data-board]')) {
    button.setAttribute('aria-current', String(button.dataset.board === active));
  }
}

function drawHistory() {
  const current = river();
  const history = byId('history');
  history.replaceChildren();
  const note = byId('branch-note');
  note.hidden = active !== 'branch';
  if (!note.hidden) {
    const root = current.position(branchBase).fen.split(' ');
    note.textContent = 'Branch from move ' + root[5] + (root[1] === 'w' ? ' · White to move' : ' · Black to move');
  }
  const start = active === 'branch' ? branchBase : 0;
  const moves = current.tiles.slice(start);
  byId('move-count').textContent = moves.length + (moves.length === 1 ? ' ply' : ' plies');
  if (!moves.length) {
    history.append(create('p', 'empty-history', active === 'branch' ? 'Play a move here or open an engine line.' : 'Play a move to start the game.'));
    return;
  }
  let row;
  for (const [index, move] of moves.entries()) {
    const full = move.before.split(' ')[5];
    if (move.color === 'w' || !row) {
      row = create('div', 'move-row');
      row.append(create('span', 'move-index mono', full + '.'));
      if (move.color === 'b') row.append(create('span', 'move-gap', '…'));
      history.append(row);
    }
    const button = actionButton(move.san, 'seek', 'move-button mono');
    button.dataset.ply = String(start + index + 1);
    button.setAttribute('aria-label', (move.color === 'w' ? 'White' : 'Black') + ' move ' + full + ', ' + move.san);
    if (start + index + 1 === current.index) button.setAttribute('aria-current', 'step');
    row.append(button);
  }
  const selected = history.querySelector('[aria-current="step"]');
  if (selected) history.scrollTop = Math.max(0, selected.offsetTop - history.offsetTop - history.clientHeight + selected.offsetHeight + 8);
}

function drawAnalysis() {
  const hand = river().hand;
  const side = hand.turn() === 'w' ? 1 : -1;
  const lines = view.lines ?? [];
  const strongest = lines[0];
  const evaluation = byId('evaluation');
  const end = handStatus(hand);
  const score = strongest?.score;
  const label = end.ended ? (hand.isCheckmate() ? 'Mate' : 'Draw') : displayFortune(score, side);
  evaluation.textContent = label;
  byId('rail-label').textContent = label;
  byId('eval-rail').setAttribute('aria-label', 'White evaluation ' + (label === '—' ? 'unavailable' : label));
  const value = score ? fortuneValue(score) * side : (hand.isCheckmate() ? -30000 * side : 0);
  byId('rail-fill').style.height = Math.max(4, Math.min(96, 50 + Math.tanh(value / 420) * 46)) + '%';
  byId('depth').textContent = strongest ? strongest.depth + ' / ' + windBudget(pavilion).depth : '—';
  byId('engine-state').dataset.state = view.status ?? '';
  byId('engine-state').lastElementChild.textContent = view.status ?? 'Starting';
  paintedArrows(arrowLayer, lines.slice(0, pavilion.arrows).map(line => line.pv[0]), pavilion.flipped);

  const oldFocus = notices.contains(document.activeElement) ? document.activeElement.dataset.focusCode : null;
  notices.replaceChildren();
  for (const button of document.querySelectorAll('[data-panel]')) {
    button.setAttribute('aria-pressed', String(panel === button.dataset.panel));
  }
  if (panel === 'lines') drawLines(lines, side, end);
  if (panel === 'spectrum') drawSpectrum();
  if (panel === 'tactics') drawTactics();
  if (oldFocus) {
    Array.from(notices.querySelectorAll('[data-focus-code]'))
      .find(button => button.dataset.focusCode === oldFocus)?.focus({ preventScroll: true });
  }

  const review = byId('review');
  review.hidden = !view.review;
  if (view.review) {
    const move = river().tiles[river().index - 1];
    const badge = create('strong', 'quality', view.review.label);
    badge.dataset.quality = view.review.label.toLowerCase();
    review.replaceChildren(badge, create('span', 'mono', move.san), create('small', 'mono', 'Depth ' + view.review.depth));
  }
}

function emptyPanel(text) {
  notices.append(create('p', 'panel-message', text));
}

function openLineButton(entry, step, label, cls, onClick) {
  const button = create('button', cls, label);
  button.type = 'button';
  button.dataset.focusCode = entry.pv[0] + '/' + step + '/' + label;
  button.addEventListener('click', onClick ?? (() => explore(entry.pv, step)));
  return button;
}

function drawLines(lines, side, end) {
  if (view.error) {
    emptyPanel(view.error);
    notices.append(actionButton('Retry engine', 'retry', 'button retry'));
    if (!lines.length) return;
  }
  if (end.ended) {
    emptyPanel(end.title + ' · ' + end.note);
    return;
  }
  if (!lines.length) {
    emptyPanel('Waiting for the first engine line…');
    return;
  }
  const fen = river().hand.fen();
  for (const [index, entry] of lines.slice(0, pavilion.variations).entries()) {
    const row = create('div', 'line-row');
    const rank = create('span', index === 0 ? 'line-rank best-rank mono' : 'line-rank mono', String(index + 1).padStart(2, '0'));
    const score = create('span', 'line-score mono', displayFortune(entry.score, side));
    const moves = create('div', 'line-moves mono');
    const sideLength = active === 'branch' ? 14 : 8;
    for (const [ply, move] of pearlLine(fen, entry.pv).slice(0, sideLength).entries()) {
      const prefix = move.color === 'w' ? move.number + '.' : ply === 0 ? move.number + '…' : '';
      const button = openLineButton(entry, ply + 1, prefix + move.san, 'line-tile');
      button.title = 'Explore through ' + move.san + ' on the Variation Board';
      moves.append(button);
    }
    const open = openLineButton(entry, 1, '', 'line-open icon-button');
    open.innerHTML = seal('arrow');
    open.setAttribute('aria-label', 'Explore line ' + (index + 1));
    row.append(rank, score, moves, open);
    notices.append(row);
  }
}

function drawSpectrum() {
  if (view.ended) return emptyPanel('This position has no moves to compare.');
  if (!view.spectrum) return emptyPanel(view.error ? view.error : 'Scanning legal moves after the main search…');
  const { entries, depth, count, working } = view.spectrum;
  if (!entries) return emptyPanel('The search budget ended before a complete scan. Try Balanced or Deep.');
  notices.append(create('p', 'panel-caption', count + ' legal moves compared · Depth ' + depth + (working ? ' · Refining' : '')));
  const fen = river().hand.fen();
  for (const [index, label] of spectrumNames.entries()) {
    const line = entries[index];
    const row = create('div', 'spectrum-row');
    const band = create('span', 'spectrum-band', label);
    band.dataset.band = index;
    row.append(band);
    if (line) {
      const move = pearlLine(fen, line.pv)[0];
      row.append(openLineButton(line, 1, move.san, 'spectrum-move mono'),
        create('span', 'line-score mono', displayFortune(line.score, river().hand.turn() === 'w' ? 1 : -1)));
    } else {
      row.append(create('span', 'no-match', 'No match'));
    }
    notices.append(row);
  }
}

function drawTactics() {
  if (!pavilion.tactics) return emptyPanel('Tactical alerts are off. Enable them in Settings.');
  if (view.ended) return emptyPanel('Tactical analysis is complete for this position.');
  const tactics = view.tactics;
  if (!tactics) return emptyPanel(view.error ? view.error : 'Checking sacrifices and opponent replies after the main search…');
  if (tactics.opportunity) {
    const { entry, confirmed } = tactics.opportunity;
    const move = pearlLine(river().hand.fen(), entry.pv)[0];
    const row = create('div', 'tactic-row');
    row.append(create('strong', 'tactic-tag', confirmed ? 'Engine-confirmed opportunity' : 'Provisional opportunity'),
      openLineButton(entry, 1, 'Explore ' + move.san, 'spectrum-move'),
      create('p', '', 'The principal variation accepts a material sacrifice and keeps the mover’s position viable. Depth ' + entry.depth + '.'));
    notices.append(row);
  }
  for (const { code, entry, special } of tactics.discoveries) {
    const continuation = [code, ...entry.pv];
    const [candidate, response] = pearlLine(river().hand.fen(), continuation);
    const row = create('div', 'tactic-row');
    row.append(create('strong', 'tactic-tag', 'Conditional threat'),
      openLineButton({ pv: continuation }, 2, candidate.san + ' → ' + response.san, 'spectrum-move'),
      create('p', '', (special ? (special.confirmed ? 'Engine-confirmed sacrifice' : 'Provisional sacrifice') : 'Forced mate in the engine line') +
        ' after ' + candidate.san + '. Depth ' + entry.depth + '.'));
    notices.append(row);
  }
  if (!tactics.opportunity && !tactics.discoveries.length) {
    emptyPanel(tactics.working ? 'Checking opponent replies…' : 'No qualifying tactic found within this search.');
  }
  if (!tactics.working) notices.append(create('p', 'panel-caption', 'Opponent replies tested after ' + tactics.checked + (tactics.checked === 1 ? ' candidate move.' : ' candidate moves.')));
}

function refresh({ keepSelection = false } = {}) {
  const current = river();
  if (!keepSelection) board.selected = null;
  drawBoard();
  drawHistory();
  fourWinds.start(current, pavilion, handStatus(current.hand).ended);
  drawAnalysis();
}

function explore(line, step) {
  const original = river();
  if (active === 'main') branchBase = original.index;
  branch = original.fork(line, step);
  active = 'branch';
  refresh();
}

function selectBoard(boardName) {
  if (active === boardName) return;
  if (boardName === 'branch' && !branch) {
    branchBase = main.index;
    branch = main.fork();
  }
  active = boardName;
  refresh();
}

function play(move) {
  river().play(tileCode(move));
  refresh();
}

function askPromotion(moves) {
  promotion = moves;
  const options = byId('promotion-tiles');
  options.replaceChildren();
  for (const [piece, name] of Object.entries({ q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight' })) {
    const button = actionButton('', 'promote', 'promotion-choice');
    button.setAttribute('aria-label', 'Promote to ' + name);
    button.dataset.piece = piece;
    const image = create('img');
    image.alt = '';
    image.src = faceSource({ color: moves[0].color, type: piece }, pavilion.pieces);
    button.append(image, create('span', '', name));
    options.append(button);
  }
  byId('promotion-dialog').showModal();
}

function importScroll() {
  const content = byId('scroll-input').value.trim();
  if (!content) {
    byId('scroll-status').textContent = 'Paste a position or game first.';
    return;
  }
  const fenLike = /^[1-8prnbqkPRNBQK/]+\s+[wb](?:\s|$)/.test(content);
  try {
    const loaded = fenLike ? River.fromFEN(content) : River.fromPGN(content);
    if (active === 'branch') {
      branchBase = 0;
      branch = loaded;
    } else {
      main = loaded;
      branch = undefined;
    }
    byId('scroll-dialog').close();
    refresh();
  } catch (error) {
    byId('scroll-status').textContent = error.message;
  }
}

async function exportScroll(type) {
  const value = type === 'fen' ? river().hand.fen() : river().pgn();
  const input = byId('scroll-input');
  input.value = value;
  try {
    await navigator.clipboard.writeText(value);
    byId('scroll-status').textContent = type.toUpperCase() + ' copied.';
  } catch {
    input.focus();
    input.select();
    byId('scroll-status').textContent = 'Text selected. Use your device’s copy command.';
  }
}

function seek(action, ply) {
  const current = river();
  const points = { first: active === 'branch' ? branchBase : 0, previous: current.index - 1,
    next: current.index + 1, last: current.tiles.length, seek: Number(ply) };
  const index = Math.max(active === 'branch' ? branchBase : 0, Math.min(current.tiles.length, points[action]));
  if (index !== current.index) {
    current.seek(index);
    refresh();
  }
}

const navigation = ['first', 'previous', 'next', 'last', 'seek'];
const dialogs = { settings: 'pavilion-dialog', position: 'scroll-dialog', about: 'about-dialog', releases: 'releases-dialog' };

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const { action, board: boardName, panel: panelName, ply, piece } = button.dataset;
  if (boardName) selectBoard(boardName);
  if (panelName) {
    panel = panelName;
    drawAnalysis();
  }
  if (navigation.includes(action)) seek(action, ply);
  if (dialogs[action]) {
    if (action === 'position') {
      byId('scroll-input').value = '';
      byId('scroll-status').textContent = '';
    }
    byId(dialogs[action]).showModal();
  }
  if (action === 'close') button.closest('dialog').close();
  if (action === 'theme') setPavilion('theme', pavilion.theme === 'dark' ? 'light' : 'dark');
  if (action === 'flip') setPavilion('flipped', !pavilion.flipped);
  if (action === 'import') importScroll();
  if (action === 'fen' || action === 'pgn') exportScroll(action);
  if (action === 'retry') refresh();
  if (action === 'promote') {
    byId('promotion-dialog').close();
    play(promotion.find(move => move.promotion === piece));
  }
  if (action === 'reset') {
    byId('reset-description').textContent = active === 'main'
      ? 'Return to the starting position and clear the game and its variation.'
      : 'Discard the variation and branch again from the current Main Board position.';
    byId('reset-dialog').showModal();
  }
  if (action === 'confirm-reset') {
    byId('reset-dialog').close();
    if (active === 'main') {
      main = new River();
      branch = undefined;
    } else {
      branchBase = main.index;
      branch = main.fork();
    }
    refresh();
  }
});

document.addEventListener('change', event => {
  const control = event.target;
  const key = control.dataset.setting;
  if (!key) return;
  const type = typeof pavilion[key];
  setPavilion(key, type === 'boolean' ? control.checked : type === 'number' ? Number(control.value) : control.value);
  updatePavilion();
});

document.addEventListener('keydown', event => {
  if (event.defaultPrevented || document.querySelector('dialog[open]') ||
      event.target.closest('input, textarea, select, [contenteditable]')) return;
  const shortcuts = { ArrowLeft: 'previous', ArrowRight: 'next', Home: 'first', End: 'last' };
  if (shortcuts[event.key]) {
    event.preventDefault();
    seek(shortcuts[event.key]);
  }
});

function drawReleases() {
  const container = byId('release-notes');
  let list;
  for (const line of releaseText.split('\n')) {
    if (line.startsWith('## ')) container.append(create('h3', 'release-title', line.slice(3)));
    if (line.startsWith('### ')) {
      container.append(create('h4', '', line.slice(4)));
      list = create('ul');
      container.append(list);
    }
    if (line.startsWith('- ') && list) list.append(create('li', '', line.slice(2)));
  }
}

for (const container of document.querySelectorAll('[data-icon]')) container.innerHTML = seal(container.dataset.icon);
drawReleases();
updatePavilion();
refresh();
