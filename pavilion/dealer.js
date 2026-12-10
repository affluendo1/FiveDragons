import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource-variable/inter/wght.css';
import './tiles.css';
import './workbench.css';
import './studio.css';
import releaseText from '../CHANGELOG.md?raw';
import { Chess } from 'chess.js';
import { River, handStatus, tileCode } from './hand.js';
import { FourWinds } from './four-winds.js';
import { displayFortune, fortuneGauge, spectrumNames } from './fortune.js';
import { normalizePavilion, openPavilion, sealPavilion, windBudget } from './pavilion.js';
import { faceSource, paintedArrows, TileTable } from './tile-table.js';
import { seal } from './icons.js';
import { describeTile, Lantern, readLine } from './lantern.js';
import { Fan } from './fan.js';
import { reviewArrows } from './ledger.js';
import { drawMoveGrade, drawReviewChart, drawReviewOverview } from './review-screen.js';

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
const lineStack = byId('line-stack');
const spectrumStack = byId('spectrum-stack');
const tacticsStack = byId('tactics-stack');
const positionFan = new Fan(byId('position-dock'));
const reviewFan = new Fan(byId('game-review'));
const bandTones = ['best', 'good', 'average', 'bad', 'blunder'];
const relativeNames = ['', 'Next best', 'Middle-ranked', 'Lower-ranked'];
const tiles = byId('table');
const arrowLayer = byId('arrows');
const evaluationRail = byId('eval-rail');

let pavilion = openPavilion();
let main = new River();
let branch;
let branchBase = 0;
let active = 'main';
let mode = 'position';
let report = { entries: [], total: 0, done: false };
let reviewAlternative;
let hover;
let reviewVisited = false;
let rootFen;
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
const lantern = new Lantern({
  table: byId('mini-table'), arrows: byId('mini-arrows'), caption: byId('preview-caption'), notation: byId('preview-notation'),
  controls: { prev: document.querySelector('[data-action="preview-prev"]'),
    next: document.querySelector('[data-action="preview-next"]'), play: document.querySelector('[data-action="preview-play"]'),
    study: byId('study-line') },
  onChange: drawAnalysis,
});

function updatePavilion() {
  document.documentElement.dataset.theme = pavilion.theme;
  document.documentElement.dataset.palette = pavilion.palette;
  document.documentElement.dataset.coordinates = String(pavilion.coordinates);
  const style = document.documentElement.style;
  style.setProperty('--piece-scale', pavilion.pieceSize + '%');
  style.setProperty('--custom-light', pavilion.lightTile);
  style.setProperty('--custom-dark', pavilion.darkTile);
  const coordinateInk = hex => {
    const rgb = hex.slice(1).match(/../g).map(value => Number.parseInt(value, 16));
    return rgb[0] * .299 + rgb[1] * .587 + rgb[2] * .114 > 144 ? '#24302a' : '#fff7e6';
  };
  style.setProperty('--custom-light-ink', coordinateInk(pavilion.lightTile));
  style.setProperty('--custom-dark-ink', coordinateInk(pavilion.darkTile));
  byId('custom-colours').hidden = pavilion.palette !== 'custom';
  document.querySelector('meta[name="theme-color"]').content = pavilion.theme === 'dark' ? '#101916' : '#f4edde';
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
    if (mode === 'review') drawReview();
    else drawAnalysis();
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
  evaluationRail.hidden = !pavilion.evaluation;
  board.show(hand, move, pavilion, status.ended || mode === 'review');
  byId('study-banner').hidden = active !== 'branch';
  const floor = active === 'branch' ? branchBase : 0;
  for (const button of document.querySelectorAll('.navigation button')) {
    button.disabled = ['first', 'previous'].includes(button.dataset.action)
      ? current.index <= floor : current.index === current.tiles.length;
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
    if (mode === 'review') {
      const reviewed = report.entries[start + index];
      if (reviewed) {
        button.dataset.quality = reviewed.label.toLowerCase();
        button.title = reviewed.label;
        const icon = create('i', 'history-quality');
        icon.setAttribute('aria-hidden', 'true');
        button.append(icon);
        button.setAttribute('aria-label', button.getAttribute('aria-label') + ', ' + reviewed.label);
      }
    }
    row.append(button);
  }
  const selected = history.querySelector('[aria-current="step"]');
  if (selected) history.scrollTop = Math.max(0, selected.offsetTop - history.offsetTop - history.clientHeight + selected.offsetHeight + 8);
}

function paintFortune(reading, pending = false) {
  const label = reading?.label ?? (pending ? '…' : '—');
  evaluationRail.dataset.state = reading?.state ?? (pending ? 'pending' : 'empty');
  if (reading) {
    evaluationRail.style.setProperty('--white-share', reading.whiteShare + '%');
    evaluationRail.setAttribute('data-has-reading', '');
  } else if (!pending) {
    evaluationRail.style.removeProperty('--white-share');
    evaluationRail.removeAttribute('data-has-reading');
  }
  evaluationRail.setAttribute('aria-label', reading?.description ??
    (pending ? 'Evaluating the current position' : 'Position evaluation unavailable'));
  byId('evaluation').textContent = label;
  byId('rail-label').textContent = label;
}

function rankedOption(entry, index) {
  return { entry, tone: index === 0 ? 'best' : index === 1 ? 'alt' : 'alternate', label: String(index + 1) };
}

function refreshArrows() {
  if (hover && !hover.button.isConnected) hover = null;
  const explicit = lantern.explicit ? lantern.option : null;
  const focused = Boolean(explicit?.focus);
  const selection = focused ? explicit : hover?.option ?? explicit;
  tiles.toggleAttribute('data-focused-line', focused);
  arrowLayer.toggleAttribute('data-focused-line', focused);
  const choices = (view.lines ?? []).slice(0, pavilion.arrows).map(rankedOption);
  const recommended = choices.map(option => ({ code: option.entry.pv[0], tone: option.tone, label: option.label }));
  if (selection) {
    const code = selection.entry.pv[0];
    const highlight = { code, tone: selection.tone, label: selection.label, selected: true };
    const index = recommended.findIndex(option => option.code.slice(0, 4) === code.slice(0, 4));
    if (index === -1) recommended.push(highlight);
    else recommended[index] = highlight;
    paintedArrows(arrowLayer, recommended, pavilion);
    board.mark(code, selection.tone);
  } else {
    paintedArrows(arrowLayer, recommended, pavilion);
    board.mark(null);
  }
  const boardCaption = byId('board-caption');
  const defaultLine = choices[0]?.entry ?? view.lines?.[0];
  const described = selection?.entry ?? defaultLine;
  const code = described?.pv[0];
  const detailKey = code ? [rootFen, code, focused].join('|') : '';
  if (boardCaption.dataset.description !== detailKey) {
    boardCaption.dataset.description = detailKey;
    const move = code && readLine(rootFen, [code])[0];
    boardCaption.textContent = move ? (focused ? move.san + ' · ' : '') + describeTile(move) : '';
  }
  boardCaption.hidden = !code || (!pavilion.arrows && !selection);
}

function paintSection(container, key, callback) {
  if (container.paintKey === key) return;
  container.paintKey = key;
  const focusKey = container.contains(document.activeElement) && document.activeElement.dataset.focusCode;
  container.replaceChildren();
  callback(container);
  if (focusKey) [...container.querySelectorAll('[data-focus-code]')]
    .find(button => button.dataset.focusCode === focusKey)?.focus({ preventScroll: true });
}

function chooseButton(option, label, className) {
  const button = create('button', className, label);
  button.type = 'button';
  button.dataset.focusCode = option.entry.pv[0] + '/' + option.tone;
  button.dataset.tone = option.tone;
  const select = () => {
    button.closest('dialog')?.close();
    lantern.load({ ...option, focus: className === 'candidate' }, { explicit: true, autoplay: pavilion.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches });
  };
  const spotlight = () => {
    hover = { option, button };
    refreshArrows();
  };
  const dismiss = () => {
    if (hover?.button === button) hover = null;
    refreshArrows();
  };
  button.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') spotlight(); });
  button.addEventListener('pointerleave', dismiss);
  button.addEventListener('focus', spotlight);
  button.addEventListener('blur', dismiss);
  button.addEventListener('click', select);
  return button;
}

function drawAnalysis() {
  if (mode === 'review') return;
  const hand = river().hand;
  const fen = hand.fen();
  if (rootFen !== fen) {
    rootFen = fen;
    hover = null;
  }
  const side = hand.turn() === 'w' ? 1 : -1;
  const lines = view.lines ?? [];
  const strongest = lines[0];
  const end = handStatus(hand);
  paintFortune(fortuneGauge(hand, end.ended, strongest?.score), !view.error);
  byId('depth').textContent = strongest?.depth ?? '—';
  byId('score-side').textContent = 'Scores for ' + (side === 1 ? 'White' : 'Black');
  const state = byId('engine-state');
  state.dataset.state = view.status ?? '';
  state.hidden = !strongest && !view.error;
  state.lastElementChild.textContent = view.error ? 'Engine offline' : 'Live';
  state.title = view.error ?? (view.status === 'Ready' ? 'Search complete' : 'Scores update as the engine goes deeper');
  lantern.show(fen, strongest ? rankedOption(strongest, 0) : null, pavilion);
  paintSection(lineStack, JSON.stringify([fen, lines.slice(0, pavilion.variations), end.ended, view.error, pavilion.pieces,
    lantern.explicit && lantern.option?.entry.pv[0]]),
    container => drawLines(container, lines, end, fen));
  paintSection(spectrumStack, JSON.stringify([fen, view.spectrum, view.ended, pavilion.pieces]),
    container => drawSpectrum(container, fen));
  paintSection(tacticsStack, JSON.stringify([fen, view.tactics, view.ended, pavilion.tactics]),
    container => drawTactics(container, fen));
  refreshArrows();
}

function drawLines(container, lines, end, fen) {
  if (view.error) container.append(create('p', 'panel-message', view.error), actionButton('Retry engine', 'retry', 'button retry'));
  if (end.ended) container.append(create('p', 'panel-message', end.note));
  if (!lines.length) return;
  for (const [index, entry] of lines.slice(0, pavilion.variations).entries()) {
    const move = readLine(fen, entry.pv.slice(0, 1))[0];
    if (!move) continue;
    const option = rankedOption(entry, index);
    const button = chooseButton(option, '', 'candidate');
    button.setAttribute('aria-label', 'Preview line ' + (index + 1) + ', ' + describeTile(move));
    button.setAttribute('aria-pressed', String(lantern.explicit && lantern.option?.entry.pv[0] === entry.pv[0]));
    const image = create('img');
    image.alt = '';
    image.src = faceSource({ color: move.color, type: move.piece }, pavilion.pieces);
    const direction = create('span', 'candidate-direction');
    direction.append(create('strong', 'mono', move.san), create('small', 'mono', move.from + ' → ' + move.to));
    button.append(create('span', 'arrow-key mono', String(index + 1)), image, direction,
      create('span', 'line-score mono', displayFortune(entry.score)));
    container.append(button);
  }
}

function drawSpectrum(container, fen) {
  const scan = view.spectrum;
  if (view.ended) {
    container.append(create('p', 'panel-message', 'Position complete.'));
    return;
  }
  const coverage = scan?.entries ? scan.count + ' of ' + view.legalCount + ' legal moves · Depth ' + scan.depth : '';
  if (coverage) container.append(create('p', 'section-note spectrum-coverage', coverage));
  if (scan?.field?.length) {
    const scale = create('div', 'spectrum-scale');
    scale.setAttribute('aria-hidden', 'true');
    const track = create('div', 'spectrum-track');
    const legend = create('div', 'spectrum-legend');
    legend.append(create('span', '', 'Best'), create('span', '', 'Greater loss'));
    const tones = new Map(scan.entries.flatMap((entry, index) => entry ? [[entry.fieldRank, bandTones[index]]] : []));
    for (const [index, loss] of scan.field.entries()) {
      const tick = create('i', 'spectrum-tick');
      const tone = tones.get(index + 1);
      tick.style.left = (2 + 96 * (1 - Math.exp(-loss / 175))) + '%';
      tick.style.setProperty('--offset', String(index % 3 - 1));
      if (tone) tick.dataset.tone = tone;
      track.append(tick);
    }
    scale.append(track, legend);
    container.append(scale);
  }
  const grid = create('div', 'spectrum-grid');
  for (const [index, tone] of bandTones.entries()) {
    const entry = scan?.entries?.[index];
    const heading = entry?.relative ? relativeNames[index] : spectrumNames[index];
    if (!entry) {
      const slot = create('div', 'spectrum-slot');
      slot.dataset.tone = tone;
      slot.append(create('span', 'band-title', heading), create('span', 'spectrum-dash', '—'));
      if (scan?.entries && scan.count === view.legalCount && index === 4) slot.append(create('small', '', 'None found'));
      grid.append(slot);
      continue;
    }
    const move = readLine(fen, entry.pv.slice(0, 1))[0];
    if (!move) continue;
    const button = chooseButton({ entry, tone, label: ['B', 'G', 'M', 'L', '!'][index] }, '', 'spectrum-slot');
    button.setAttribute('aria-label', heading + ', ' + describeTile(move) + ', score ' + displayFortune(entry.score) + ' for the side to move');
    button.title = entry.relative ? 'Relative rank ' + entry.fieldRank + ' of ' + scan.count : describeTile(move);
    const loss = entry.loss ?? 0;
    const bar = create('span', 'spectrum-meter');
    const fill = create('i');
    fill.style.width = Math.max(4, Math.min(100, (1 - Math.exp(-loss / 175)) * 100)) + '%';
    bar.append(fill);
    button.append(create('span', 'band-title', heading),
      create('strong', 'mono', move.san), create('small', 'mono', move.from + ' → ' + move.to), bar,
      create('span', 'band-score mono', loss > 999 ? 'Mate swing' : (loss ? '−' : '') + (loss / 100).toFixed(2)));
    grid.append(button);
  }
  container.append(grid);
}

function drawTactics(container, fen) {
  const tactics = view.tactics;
  const total = Number(Boolean(tactics?.opportunity)) + (tactics?.discoveries.length ?? 0);
  byId('tactic-indicator').textContent = total ? String(total) : '';
  byId('tactics-card').classList.toggle('has-findings', Boolean(total));
  if (!pavilion.tactics) {
    container.append(create('p', 'panel-message', 'Turn on tactical alerts in Settings.'));
    return;
  }
  if (tactics?.opportunity) {
    const { entry, confirmed } = tactics.opportunity;
    const move = readLine(fen, entry.pv.slice(0, 1))[0];
    const row = create('div', 'tactic-row');
    row.append(create('strong', 'tactic-tag', confirmed ? 'Brilliant opportunity' : 'Possible brilliant move'),
      chooseButton({ entry, tone: 'brilliant', label: '★' }, move.san + ' · ' + move.from + ' → ' + move.to, 'tactical-button'),
      create('p', '', 'A material sacrifice that holds up in the current line · Depth ' + entry.depth));
    container.append(row);
  }
  for (const { code, entry, special, provisional } of tactics?.discoveries ?? []) {
    const continuation = [code, ...entry.pv];
    const [candidate, reply] = readLine(fen, continuation.slice(0, 2));
    if (!reply) continue;
    const row = create('div', 'tactic-row');
    row.append(create('strong', 'tactic-tag', 'Conditional threat' + (provisional ? ' · Early find' : '')),
      chooseButton({ entry: { pv: continuation }, tone: 'blunder', label: '!' }, candidate.san + ' → ' + reply.san, 'tactical-button'),
      create('p', '', (special ? (special.confirmed ? 'Brilliant reply' : 'Possible sacrifice') : 'Opponent can force mate') +
        ' after ' + candidate.san + ' · Depth ' + entry.depth));
    container.append(row);
  }
  if (!total) {
    container.append(create('p', 'panel-message', tactics && !tactics.working ?
      'No qualifying tactic in the sampled replies.' : 'Checking the position for tactics.'));
  }
}

function drawReview() {
  if (mode !== 'review') return;
  const current = river();
  const progress = report.entries.length;
  const interactive = progress > 0;
  const loading = report.total > 0 && !report.done;
  const overview = report.done && progress > 0;
  const pinned = reviewAlternative === current.index + 1 && report.entries[reviewAlternative - 1];
  const selected = report.entries[current.index - 1];
  const next = report.entries[current.index];
  const scoreEntry = pinned || (selected?.played ? selected : next);
  const score = selected?.played && !pinned ? selected.played.score : scoreEntry?.best?.score;
  const hand = current.hand;
  paintFortune(fortuneGauge(hand, handStatus(hand).ended, score, scoreEntry?.color === 'b' ? -1 : 1), loading);
  byId('review-loading').hidden = !loading;
  byId('review-overview').hidden = !overview;
  byId('review-empty').hidden = loading || overview;
  byId('review-intro').textContent = report.error ?? 'Play a move or import a PGN to review a game.';
  byId('review-count').textContent = report.total ? progress + ' / ' + report.total + ' moves' : '';
  if (loading) {
    const meter = byId('review-progress');
    meter.max = report.total;
    meter.value = progress;
    byId('review-loading-text').textContent = progress + ' of ' + report.total + ' moves analysed';
    byId('review-early').hidden = progress === 0;
  }
  if (overview) drawReviewOverview(report, current.headers);
  if (!interactive) {
    drawMoveGrade(undefined, undefined, false);
    drawReviewChart(report, 0, index => startReview(index));
    drawReviewArrows([]);
    byId('board-caption').hidden = true;
    delete byId('board-caption').dataset.description;
    return;
  }

  const inspected = pinned || selected;
  const move = current.tiles[(inspected?.index ?? current.index) - 1];
  drawMoveGrade(inspected, move, Boolean(pinned), !report.done && current.index > progress);
  drawReviewChart(report, inspected?.index ?? current.index, index => {
    reviewAlternative = null;
    seek('seek', index);
    reviewFan.select(0);
  });

  const played = current.tiles[current.index - 1];
  const arrows = reviewArrows(inspected, move, Boolean(pinned));
  drawReviewArrows(arrows);
  const code = arrows[0]?.code;
  const note = byId('board-caption');
  note.textContent = pinned && code ? 'Best move · ' + describeTile(readLine(current.hand.fen(), [code])[0])
    : played ? describeTile(played) : '';
  note.hidden = !note.textContent;
  delete note.dataset.description;
}

function drawReviewArrows(arrows) {
  tiles.removeAttribute('data-focused-line');
  arrowLayer.removeAttribute('data-focused-line');
  paintedArrows(arrowLayer, arrows, pavilion);
  board.mark(arrows[0]?.code, arrows[0]?.tone);
  const legend = byId('review-arrow-key');
  const signature = JSON.stringify(arrows);
  legend.hidden = !arrows.length;
  if (legend.dataset.signature === signature) return;
  legend.dataset.signature = signature;
  legend.replaceChildren(...arrows.map(({ label, role, san, tone }) => {
    const item = create('li');
    item.dataset.tone = tone;
    item.append(create('b', '', label), create('span', '', role + ' ' + san));
    return item;
  }));
}

function startReview(target) {
  reviewAlternative = null;
  document.documentElement.dataset.workbench = 'review';
  const moment = report.entries.find(entry => ['Brilliant', 'Great', 'Mistake', 'Miss', 'Blunder'].includes(entry.label));
  const index = target ?? (reviewVisited ? river().index : moment?.index ?? 1);
  reviewVisited = true;
  river().seek(Math.min(Math.max(1, index), report.entries.length));
  refresh({ reuseReview: true });
  reviewFan.select(0);
}

function refresh({ keepSelection = false, reuseReview = false } = {}) {
  const current = river();
  if (!keepSelection) board.selected = null;
  drawBoard();
  drawHistory();
  if (mode === 'review') {
    if (!reuseReview) fourWinds.review(current, pavilion, snapshot => {
      report = snapshot;
      drawReview();
      if (byId('history-dialog').open) drawHistory();
    });
    else drawReview();
    return;
  }
  fourWinds.start(current, pavilion, handStatus(current.hand).ended);
  drawAnalysis();
}

function explore() {
  if (!lantern.moves.length) return;
  const original = river();
  if (active === 'main') branchBase = original.index;
  branch = original.fork(lantern.moves.map(tileCode), Math.max(1, lantern.cursor));
  active = 'branch';
  refresh();
}

function setMode(next) {
  if (mode === next) return;
  paintFortune();
  mode = next;
  active = 'main';
  reviewAlternative = null;
  reviewVisited = false;
  document.documentElement.dataset.workbench = next;
  byId('title').textContent = next === 'review' ? 'Game review' : 'Position analysis';
  hover = null;
  lantern.pause();
  for (const button of document.querySelectorAll('[data-mode]')) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  }
  if (mode !== 'review') byId('review-arrow-key').hidden = true;
  byId('position-dock').hidden = mode === 'review';
  byId('game-review').hidden = mode !== 'review';
  if (mode === 'review') reviewFan.select(2, false);
  else positionFan.select(positionFan.index, false);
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
    reviewVisited = false;
    if (mode === 'review') reviewFan.select(2, false);
    paintFortune();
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
    refresh({ reuseReview: true });
  } else if (mode === 'review') drawReview();
}

const navigation = ['first', 'previous', 'next', 'last', 'seek'];
const dialogs = { settings: 'pavilion-dialog', position: 'scroll-dialog', about: 'about-dialog',
  releases: 'releases-dialog', history: 'history-dialog' };

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const { action, mode: nextMode, ply, piece, reviewIndex } = button.dataset;
  if (nextMode) setMode(nextMode);
  if (navigation.includes(action)) {
    reviewAlternative = null;
    if (action === 'seek') button.closest('dialog')?.close();
    seek(action, ply);
  }
  if (action === 'study') explore();
  if (action === 'main') {
    active = 'main';
    refresh();
  }
  if (action === 'preview-prev') lantern.seek(lantern.cursor - 1);
  if (action === 'preview-next') lantern.seek(lantern.cursor + 1);
  if (action === 'preview-play') {
    if (lantern.timer) lantern.pause();
    else lantern.play();
  }
  if (action === 'review-start') startReview();
  if (action === 'review-return') {
    const index = reviewAlternative;
    reviewAlternative = null;
    seek('seek', index);
  }
  if (action === 'review-best') {
    reviewAlternative = Number(reviewIndex);
    seek('seek', reviewAlternative - 1);
  }
  if (dialogs[action]) {
    if (action === 'position') {
      byId('scroll-input').value = '';
      byId('scroll-status').textContent = '';
    }
    byId(dialogs[action]).showModal();
    if (action === 'history') drawHistory();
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
    paintFortune();
    if (active === 'main') {
      main = new River();
      branch = undefined;
      reviewVisited = false;
      if (mode === 'review') reviewFan.select(2, false);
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
    reviewAlternative = null;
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
