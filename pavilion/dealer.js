import { installedEditorialBank } from './coach-editorial-installation.js';
import { loadOpenings, showOpening } from './openings.js';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource-variable/inter/wght.css';
import './tiles.css';
import './workbench.css';
import './studio.css';
import './sparring.css';
import './review-trail.css';
import './hall.css';
import './coach-board.css';
import './review-library.css';
import './profile-screen.css';
import { mountProfileHome } from './profile-screen.js';
import { downloadReviewPGN, reviewLibraryScreen, reviewImporter } from './review-library-screen.js';
import { readSavedReview, findSavedReview, reviewIdentity, needsRegrade, snapshotCompatible, storeCompletedReview, touchSavedReview } from './review-library.js';
import { ReviewVariations } from './review-variation.js';
import releaseText from '../CHANGELOG.md?raw';
import { version } from '../package.json';
import { Chess } from 'chess.js';
import { River, handStatus, tileCode } from './hand.js';
import { FourWinds, reviewSettingsKey } from './four-winds.js';
import { displayFortune, fortuneGauge, fortuneValue, spectrumNames } from './fortune.js';
import { normalizePavilion, openPavilion, sealPavilion, visibleLines, windBudget } from './pavilion.js';
import { faceSource, paintedArrows, tileNames, TileTable } from './tile-table.js';
import { seal } from './icons.js';
import { describeTile, Lantern, readLine } from './lantern.js';
import { Fan } from './fan.js';
import { materialWind, windName } from './open-wall.js';
import { fullJadeRequested, recoverReview, switchJadeReview } from './jade-review.js';
import { Sparring } from './sparring.js';
import { showSeats, opposite } from './seats-bar.js';
import { enrichTacticalReview, tacticalReviewVersion } from './review-results.js';
import { tacticalStep } from './tactical-proof.js';
import { tacticalEpisodes, inspectLine } from './chess-evidence.js';
import { positionEditor } from './position-editor.js';
import { reviewArrows } from './ledger.js';
import { historyGrade, reviewGrade, reviewTrail } from './review-trail.js';
import { drawMoveGrade, drawVariationNotice, drawReviewChart, drawReviewOverview, gradeBadge, editorialCoachPreview,
  plainCoachPreview, reviewHighlights, reviewLineLabels, reviewMoveDialogue, reviewSummaryText } from './review-screen.js';
import { exportReviewPGN, reviewMoveName } from './review-export.js';
import { explainReview, lineForReview } from './coach-explain.js';
import { explainOnPlayedBoard } from './coach-language.js';
import { branchCoach, coachSummary, planCoachReview } from './coach-dialogue.js';
import { createPieceHistory } from './piece-history.js';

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
const emptyReview = new River();
const river = () => (mode === 'review' ? reviewGame?.game ?? emptyReview : active === 'main' ? main : branch);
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
let homeSelection = 0;
const profilePreview = import.meta.env.DEV && new URLSearchParams(location.search).get('profile-preview') === '1';
const home = profilePreview && mountProfileHome(byId('bestmove-home'), byId('local-profile-name'), {
  async openGame(review, signal, target) {
    if (signal.aborted || mode !== 'home') return;
    const selection = ++homeSelection;
    const current = () => !signal.aborted && mode === 'home' && selection === homeSelection;
    if (target === 'position') {
      branchBase = 0;
      branch = review.game;
      active = 'branch';
      setMode('position');
      return;
    }
    let card, saved;
    try { card = await findSavedReview(review.game, review.source); } catch {}
    if (card) {
      try {
        if (card.identity !== await reviewIdentity(review.game)) throw new Error('Mismatched saved game');
        saved = await readSavedReview(card.id);
      } catch {
        if (current()) byId('profile-status').textContent = 'The saved game could not be matched. Open the existing review from the library.';
        return;
      }
    }
    if (current()) installReview(review, { saved });
  },
  async openSaved(id, signal) {
    const selection = ++homeSelection;
    const current = () => !signal.aborted && mode === 'home' && selection === homeSelection;
    try {
      const saved = await readSavedReview(id);
      if (current()) installReview(saved, { saved });
    } catch {
      if (current()) byId('profile-status').textContent = 'The saved review could not be opened.';
    }
  },
});
if (home) {
  document.documentElement.dataset.profilePreview = '';
  byId('profile-shortcut').hidden = byId('home-tab').hidden = false;
}

let report = { entries: [], total: 0, state: 'idle' };
let reviewGame;
let reviewSelection = 0;
let savedCursorWrite;
const variations = new ReviewVariations();
const library = reviewLibraryScreen({ open: openLibraryReview, style: () => pavilion.pieces });
const importer = reviewImporter({ load: (data, force) => installReview(data, { force }), open: openLibraryReview,
  style: () => pavilion.pieces });
let reviewReveal;
let reviewEffectPly;
const reviewReady = () => report.state === 'complete' && !reviewReveal;
const motionAllowed = () => pavilion.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches;
let reviewBranch;
let presentation; // Owned by a single review and original ply. Never seek the recorded River.
let trialExplanation;
let editorialBank = installedEditorialBank;
const editorialLenses = new WeakMap();
if (import.meta.env.DEV && editorialCoachPreview) {
  Promise.all([import('./coach-editorial.js'), fetch(new URL('./__bestmove-editorial-preview', document.baseURI))])
    .then(async ([{ createEditorialSession }, response]) => {
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return;
      const packet = await response.json();
      if (packet.contract !== 'bible51-game-review-preview/1' || packet.activation !== 'development-only') return;
      editorialBank = { packet, createEditorialSession };
      if (mode === 'review' && reviewGame) drawReview();
    }).catch(() => {});
}

function editorialLens(game, plan, viewer, trial) {
  if (!editorialBank) return null;
  const key = trial ?? plan;
  const voice = pavilion.coachPersonality;
  const cached = editorialLenses.get(key);
  if (cached?.moves === game.tiles && cached.viewer === viewer && cached.voice === voice && cached.entry === (trial ? variations.entry : report.entries))
    return cached.session;
  const entries = trial ? game.tiles.map((_, i) => trial.entries[i - trial.start]?.entry) : report.entries;
  const messages = trial ? game.tiles.map((_, i) => i < trial.start ? null : { personality: voice }) : plan.messages;
  try {
    const session = editorialBank.createEditorialSession(editorialBank.packet,
      { root: game.root, moves: game.tiles, entries, messages, viewer, voice, recordedThrough: trial?.rootIndex ?? game.tiles.length });
    editorialLenses.set(key, { moves: game.tiles, viewer, voice, entry: trial ? variations.entry : report.entries, session });
    return session;
  } catch { return null; }
}
let reviewStep = 0;
let replayTimer;
const reviewMobile = matchMedia('(max-width: 735px)');
const hallWide = matchMedia('(min-width: 1180px)');
let hover;
let reviewVisited = false;
let rootFen;
let spectrumExpanded = false;
let view = {};
let promotion;
let tacticPreview;
let tacticTimer;
let paintRequest;
const board = new TileTable(tiles, arrowLayer, moves => {
  if (moves.length === 1) play(moves[0]);
  else askPromotion(moves);
});
const sparring = new Sparring(byId('play-workspace'), askPromotion, game => {
  const pgn = game.pgn();
  installReview({ game: River.fromPGN(pgn), pgn, source: { provider: 'play' } });
});
const openEditor = positionEditor(byId('setup-dialog'), loaded => {
  active = 'main';
  main = loaded;
  branch = undefined;
  refresh();
});
const tacticBoard = new TileTable(byId('tactic-table'), byId('tactic-arrows'));
const fourWinds = new FourWinds(snapshot => {
  view = snapshot;
  cancelAnimationFrame(paintRequest);
  paintRequest = requestAnimationFrame(drawAnalysis);
});
reviewMobile.addEventListener('change', () => {
  syncReviewLayout();
  scrollHistory();
});
hallWide.addEventListener('change', syncHallHistory);
byId('history-dialog').addEventListener('close', () => {
  syncHallHistory();
  scrollHistory();
});
byId('game-review').addEventListener('fan-change', () => {
  stopReplay();
  if (mode !== 'review' || !reviewGame) return;
  if (reviewFan.index !== 0) { variations.cancel(); clearPresentation(); }
  else if (variations.active) analyseVariation();
  syncReviewLayout();
  drawBoard();
  drawHistory();
  drawReview();
  rememberReviewCursor();
  if (reviewMobile.matches) window.scrollTo(0, 0);
});
byId('position-dock').addEventListener('fan-change', event => {
  if (mode !== 'position') return;
  if (event.detail !== 1 && view.spectrumDeep && view.spectrum?.working) {
    fourWinds.start(river(), pavilion, handStatus(river().hand).ended);
  } else drawAnalysis();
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
  document.documentElement.dataset.reviewPalette = pavilion.reviewPalette;
  document.documentElement.dataset.coordinates = String(pavilion.coordinates);
  document.documentElement.dataset.motion = String(pavilion.motion);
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
  if (mode === 'play') { sparring.show(pavilion); return; }
  if (mode === 'home') return;
  const engineChanged = key === 'hash' || (mode === 'review'
    ? ['reviewMode', 'reviewEngine'].includes(key) : ['mode', 'depth', 'seconds'].includes(key));
  if (mode === 'review' && reviewBranch) {
    stopReplay();
    if (engineChanged) clearPresentation();
    else if (key === 'coachPersonality' && reviewBranch === 'explain') showReviewLine('explain', true);
  }
  if (mode === 'review' && engineChanged) {
    resumeVariation(false);
    variations.clear();
    if (!reviewGame) return;
    if (report.state === 'complete') {
      fourWinds.controller?.abort();
      publishReview({ ...report, entries: [], state: 'incompatible', done: true,
        error: 'This review used other analysis settings. Reanalyse to use the current settings.' });
      drawBoard();
      return;
    }
  }
  if (engineChanged || (mode === 'position' && ['arrows', 'variations', 'tactics'].includes(key))) {
    refresh({ keepSelection: true });
  } else {
    drawBoard();
    if (mode === 'review') drawReview();
    else drawAnalysis();
  }
}

async function leaveReviewWorkspace() {
  const owner = reviewGame;
  if (!owner || owner.closing) return;
  const snapshot = report;
  stopReplay();
  if (snapshot.state !== 'complete' && !owner.savedId &&
      !confirm('This review is unfinished. Leave without saving its analysis?')) return;
  if (snapshot.state === 'complete') {
    owner.closing = true;
    try {
      // Join autosave, including a retry if the earlier write failed. Cursor
      // always comes from the recorded River, even during an experiment.
      if (owner.saving) await owner.saving;
      if (owner !== reviewGame || mode !== 'review' || report !== snapshot) return;
      if (!owner.savedId || owner.saveFailed) await persistCompletedReview(snapshot);
      if (!owner.savedId || owner.saveFailed) throw Error('Review save failed');
      clearTimeout(savedCursorWrite);
      await touchSavedReview(owner.savedId, owner.game.index, reviewFan.index);
    } catch {
      if (owner !== reviewGame || mode !== 'review' || report !== snapshot) return;
      if (!confirm('Could not save this review or its latest position. Leave anyway? Cancel to keep it open and retry.')) return;
    } finally { owner.closing = false; }
    if (owner !== reviewGame || mode !== 'review' || report !== snapshot) return;
  }
  clearPresentation();
  reviewSelection++;
  fourWinds.controller?.abort();
  stopReplay();
  variations.clear();
  reviewReveal?.cancel();
  reviewReveal = null;
  reviewGame = null;
  report = { entries: [], total: 0, state: 'idle' };
  displayReviewWorkspace();
  syncReviewLayout();
  document.querySelector('[data-action=review-new]').focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function installReview(data, { saved = null, force = false, cursor } = {}) {
  rememberReviewCursor(true);
  reviewSelection++;
  fourWinds.controller?.abort();
  stopReplay();
  variations.clear();
  reviewReveal?.cancel();
  reviewReveal = null;
  clearPresentation();
  reviewEffectPly = null;
  reviewGame = { game: data.game, pgn: data.pgn, source: data.source, savedId: saved?.card.id };
  reviewVisited = Boolean(saved);
  byId('review-side').value = 'both';
  byId('review-filter').value = '';
  byId('review-storage-status').textContent = '';
  byId('review-loading').inert = false;
  report = { entries: [], total: data.game.tiles.length, state: 'idle' };
  const compatible = saved && snapshotCompatible(saved.snapshot, data.game, reviewSettingsKey(pavilion));
  if (mode !== 'review') setMode('review', false);
  data.game.seek(cursor ?? saved?.card.cursor ?? Math.min(1, data.game.tiles.length));
  reviewFan.select(2, false);
  displayReviewWorkspace();
  if (!force && compatible) {
    publishReview({ ...saved.snapshot, cached: true }, true);
    reviewFan.select(Number.isInteger(saved.card.pane) ? Math.max(0, Math.min(2, saved.card.pane)) : 2, false);
    refresh({ reuseReview: true });
    return;
  }
  if (!force && saved && !needsRegrade(saved.snapshot,data.game,reviewSettingsKey(pavilion))) {
    publishReview({ entries: [], total: data.game.tiles.length, state: 'incompatible', done: true,
      error: 'This saved analysis uses a different engine, model or search setting.' }, true);
    drawBoard();
    rememberReviewCursor();
    return;
  }
  fourWinds.review(data.game, pavilion, publishReview, undefined, { force });
  drawBoard();
  drawReview();
}

async function openLibraryReview(id, force) {
  const request = ++reviewSelection;
  const saved = await readSavedReview(id);
  if (request !== reviewSelection || mode !== 'review') return;
  installReview(saved, { saved, force });
}

function persistCompletedReview(snapshot) {
  const owner = reviewGame;
  if (!owner) return;
  owner.saving = storeCompletedReview({ ...owner, snapshot }).then(card => {
    owner.saveFailed = false;
    if (owner !== reviewGame) return;
    owner.savedId = card.id;
    byId('review-storage-status').textContent = '';
    rememberReviewCursor();
  }).catch(error => {
    if (owner !== reviewGame) return;
    owner.saveFailed = true;
    byId('review-storage-status').textContent = error.name === 'QuotaExceededError'
      ? 'Browser storage is full. This review is available for this session.' :
        'Local storage could not save this review. You can still finish or export it.';
  }).finally(() => { owner.saving = null; });
  return owner.saving;
}

function rememberReviewCursor(immediate = false) {
  clearTimeout(savedCursorWrite);
  if (mode !== 'review' || !reviewGame?.savedId) return;
  const { savedId, game } = reviewGame;
  const cursor = game.index;
  const pane = reviewFan.index;
  const write = () => touchSavedReview(savedId, cursor, pane).catch(() => {});
  if (immediate) void write();
  else savedCursorWrite = setTimeout(write, 220);
}

function beginVariation() {
  if (!reviewReady() || reviewFan.index !== 0 || variations.active) return;
  const game = river();
  stopReplay();
  const demo = reviewVariant();
  variations.draft(game, { index: game.index, kind: reviewBranch, step: reviewStep, pane: reviewFan.index }, {
    rootIndex: demo ? demo.start : game.index,
    demo: demo ? demo.moves.slice(0, reviewStep).map(tileCode) : [],
    origin: demo && presentation.source !== 'recorded' ? 'engine' : 'continuation',
  });
  clearPresentation();
}

function resumeVariation(redraw = true) {
  restoreVariationAnchor(variations.leave(), redraw);
}

function restoreVariationAnchor(anchor, redraw = true) {
  if (!anchor || !reviewGame) return;
  reviewGame.game.seek(anchor.index);
  if (redraw && anchor.kind) {
    showReviewLine(anchor.kind, true, anchor.step);
  } else clearPresentation();
  if (redraw) {
    reviewFan.select(anchor.pane, false);
    refresh({ reuseReview: true });
  }
}

function referenceForVariation(game, root = game.index - 1) {
  const original = river();
  return report.reviewSettings === reviewSettingsKey(pavilion) && root >= 0 && root < original.tiles.length &&
    game.position(root).key === original.position(root).key ? report.entries[root] : null;
}

function analyseVariation() {
  const trial = variations.active;
  if (!trial || reviewFan.index !== 0) return;
  if (trial.game.index === trial.start || variations.entry?.state === 'ready') {
    refresh({ reuseReview: true });
    return;
  }
  if (variations.controller) return;
  const original = referenceForVariation(trial.game);
  variations.analyse((position, signal) => fourWinds.analyseReviewMove(position, pavilion, signal, original), () => {
    if (mode === 'review' && variations.active === trial) refresh({ reuseReview: true });
  });
}

function visitVariation(id, cursor) {
  if (!reviewReady() || !variations.seek(id, cursor)) return;
  showActiveVariation();
}

function showActiveVariation() {
  stopReplay();
  reviewGame.game.seek(variations.active.anchor.index);
  clearPresentation();
  reviewFan.select(0, false);
  analyseVariation();
}

function paintVariationHistory(history, game) {
  const key = JSON.stringify([game.root, variations.active?.id, variations.active?.game.index, variations.items.map(item =>
    [item.id, item.game.tiles.map(tileCode), item.entries.map(result => result?.entry?.label ?? result?.state)])]);
  if (history.dataset.variations === key && history.querySelectorAll('.review-history-branch').length === variations.items.length) return;
  const focused = document.activeElement?.dataset.cursor;
  const focusedId = document.activeElement?.dataset.variation;
  history.dataset.variations = key;
  for (const row of history.querySelectorAll('.review-history-branch')) row.remove();
  for (const item of [...variations.items].reverse()) {
    const row = create('div', 'review-history-branch');
    const from = game.tiles[item.anchor.index - 1];
    const title = !from ? 'From the start' : item.origin === 'retry' ? 'Instead of ' + from.san :
      item.origin === 'engine' ? 'From the engine line at ' + from.san : 'After ' + from.san;
    row.append(create('small', '', title));
    for (const [offset, move] of item.game.tiles.slice(item.start).entries()) {
      const state = item.entries[offset];
      const grade = state?.entry?.label;
      const button = actionButton(move.san, 'review-variation', 'move-button mono');
      button.dataset.variation = item.id;
      button.dataset.cursor = item.start + offset + 1;
      button.setAttribute('aria-label', 'Variation ' + item.id + ', ' + move.san + (grade ? ', ' + grade : ''));
      if (grade) {
        button.prepend(gradeBadge(grade));
        button.dataset.quality = grade.toLowerCase();
      }
      if (variations.active === item && item.game.index === item.start + offset + 1) button.setAttribute('aria-current', 'step');
      row.append(button);
    }
    const anchor = history.querySelector('[data-ply="' + item.anchor.index + '"]')?.parentElement;
    if (anchor) anchor.after(row);
    else history.prepend(row);
  }
  if (focused && focusedId) history.querySelector('[data-variation="' + focusedId + '"][data-cursor="' + focused + '"]')?.focus({ preventScroll: true });
}

function drawBoard() {
  const current = river();
  const overview = mode === 'review' && reviewFan.index === 2;
  const trial = mode === 'review' && reviewFan.index === 0 ? variations.active : null;
  const variant = mode === 'review' && !overview && !trial && reviewVariant();
  const final = overview && current.tiles.at(-1);
  const hand = final ? new Chess(final.after) : trial?.game.hand ?? variant?.hand ?? current.hand;
  const status = handStatus(hand);
  const move = overview ? null : trial ? trial.game.tiles[trial.game.index - 1] : variant ? variant.move : current.tiles[current.index - 1];
  const bottom = pavilion.flipped ? 'b' : 'w';
  const names = { w: current.headers.White, b: current.headers.Black };
  for (const color of ['w', 'b']) if (names[color] === '?') names[color] = '';
  const lineStart = variant?.start;
  const shownLine = variant ? variant.moves.slice(0, reviewStep) : [];
  const seats = overview ? { hand, index: current.tiles.length, tiles: current.tiles } : variant ?
    { hand, index: lineStart + reviewStep, tiles: [...current.tiles.slice(0, lineStart), ...shownLine] } : trial?.game ?? current;
  showOpening(byId('board-opening'), variant ? {root:current.root,...seats} : trial?.game ?? current, seats.index);
  const recorded = !trial && (!variant || shownLine.every((tile, index) => {
    const original = current.tiles[lineStart + index];
    return original?.lan === tile.lan && original.before === tile.before;
  }));
  const clocks = current.clocks.some(Boolean) ? recorded ? current.clocksAt(seats.index) : { w: null, b: null } : undefined;
  const elapsed = recorded ? current.elapsed[seats.index - 1] : null;
  showSeats([byId('analysis-top'), byId('analysis-bottom')], seats, bottom, names, pavilion, false, clocks, elapsed);
  byId('turn').textContent = status.ended ? status.title : (names[hand.turn()] || (hand.turn() === bottom ? 'Your turn' : 'Opponent to move'));
  if (!status.ended && names[hand.turn()]) byId('turn').textContent += ' to move';
  byId('turn-icon').dataset.side = hand.turn();
  byId('board-note').textContent = status.note;
  byId('move-number').textContent = 'Move ' + hand.fen().split(' ')[5];
  evaluationRail.hidden = !pavilion.evaluation;
  evaluationRail.toggleAttribute('data-flipped', pavilion.flipped);
  const boardLocked = mode === 'review' && (!reviewReady() || reviewFan.index !== 0 || variations.entry?.state === 'loading' && variations.controller);
  board.show(hand, move, pavilion, Boolean(status.ended || boardLocked), !overview);
  byId('study-banner').hidden = mode === 'review' || active !== 'branch';
  const navigationGame = trial?.game ?? current;
  const floor = trial ? trial.start : mode !== 'review' && active === 'branch' ? branchBase : 0;
  for (const button of document.querySelectorAll('.navigation button, .review-transport button:not(#review-autoplay)')) {
    button.disabled = mode === 'review' && !reviewReady() || (['first', 'previous'].includes(button.dataset.action)
      ? navigationGame.index <= floor : navigationGame.index === navigationGame.tiles.length);
  }

}

function syncHallHistory() {
  const panel = byId('hall-history');
  const inline = mode === 'position' && hallWide.matches;
  const reviewMoves = mode === 'review' && reviewFan.index === 0;
  let target = byId('history-home');
  if (!byId('history-dialog').open) {
    if (reviewMoves) target = byId('review-history-slot');
    else if (inline) target = byId('hall-history-slot');
  }
  const history = byId('history');
  const moved = history.parentElement !== target;
  if (moved) target.append(history);
  panel.hidden = !inline;
  byId('review-tape-slot').hidden = !reviewMoves || !reviewMobile.matches || byId('history-dialog').open;
  return moved;
}

function drawHistory() {
  const moved = syncHallHistory();
  if (mode === 'review' && !reviewReady()) return;
  const current = river();
  const history = byId('history');
  const review = mode === 'review';
  const start = !review && active === 'branch' ? branchBase : 0;
  const moves = current.tiles.slice(start);
  const signature = JSON.stringify([current.root, moves.map(tileCode), active, start]);
  const rebuilt = history.dataset.signature !== signature;
  if (rebuilt) {
    history.dataset.signature = signature;
    history.replaceChildren();
    const note = byId('branch-note');
    note.hidden = review || active !== 'branch';
    if (!note.hidden) {
      const root = current.position(branchBase).fen.split(' ');
      note.textContent = 'Branch from move ' + root[5] + (root[1] === 'w' ? ' · White to move' : ' · Black to move');
    }
    byId('move-count').textContent = moves.length + (moves.length === 1 ? ' ply' : ' plies');
    if (!moves.length) history.append(create('p', 'empty-history', 'No moves yet.'));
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
      button.dataset.moveLabel = (move.color === 'w' ? 'White' : 'Black') + ' move ' + full + ', ' + move.san;
      button.setAttribute('aria-label', button.dataset.moveLabel);
      row.append(button);
    }
  }
  if (review) paintVariationHistory(history, current);
  const previous = history.querySelector('[data-ply][aria-current="step"]');
  const selected = !review || !variations.active ? history.querySelector('[data-ply="' + current.index + '"]') : null;
  if (selected !== previous) {
    previous?.removeAttribute('aria-current');
    selected?.setAttribute('aria-current', 'step');
  }
  for (const button of history.querySelectorAll('[data-ply]')) {
    const label = review ? historyGrade(report.entries[Number(button.dataset.ply) - 1]) : null;
    const quality = label?.toLowerCase();
    if (button.dataset.quality === quality) continue;
    button.querySelector('.grade-mark')?.remove();
    if (label) {
      button.dataset.quality = quality;
      button.title = label;
      button.prepend(gradeBadge(label));
    } else {
      delete button.dataset.quality;
      button.removeAttribute('title');
    }
    button.setAttribute('aria-label', button.dataset.moveLabel + (label ? ', ' + label : ''));
  }
  if (rebuilt || moved || selected !== previous) scrollHistory(!rebuilt && !moved);
}

function scrollHistory(animate = false) {
  const history = byId('history');
  const selected = history.querySelector('[aria-current="step"]');
  if (!selected || !history.clientHeight) return;
  const bounds = history.getBoundingClientRect();
  const item = selected.getBoundingClientRect();
  if (history.closest('#review-tape-slot')) {
    const left = history.scrollLeft + item.left - bounds.left - (history.clientWidth - item.width) / 2;
    const smooth = animate && pavilion.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    history.scrollTo({ left, behavior: smooth ? 'smooth' : 'instant' });
  } else if (item.top < bounds.top || item.bottom > bounds.bottom) {
    history.scrollTop += item.top - bounds.top - (history.clientHeight - item.height) / 2;
  }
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
  return { entry, tone: index === 0 ? 'best' : index === 1 ? 'alt' : 'alternate', label: String(index + 1), limit: 6 };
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
    if (className === 'tactical-button' || className === 'spectrum-move') positionFan.select(0);
    lantern.load({ ...option, focus: className !== 'spectrum-slot' }, { explicit: true, autoplay: pavilion.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches });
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
  if (mode !== 'position') return;
  const hand = river().hand;
  const fen = hand.fen();
  if (rootFen !== fen) {
    rootFen = fen;
    hover = null;
    spectrumExpanded = false;
    tacticPreview = null;
    clearTimeout(tacticTimer);
    byId('tactics-card').classList.remove('has-findings');
    byId('tactic-indicator').textContent = '';
  } else {
    // The native toggle event is deferred. A fresh engine frame can replace
    // the details element before that event fires, so read its live state.
    spectrumExpanded = spectrumStack.querySelector('.spectrum-ranked')?.open ?? spectrumExpanded;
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
  paintSection(lineStack, JSON.stringify([fen, lines.slice(0, visibleLines(pavilion)), end.ended, view.error, pavilion.pieces,
    lantern.explicit && lantern.option?.entry.pv[0]]),
    container => drawLines(container, lines, end, fen));
  paintSection(spectrumStack, JSON.stringify([fen, view.spectrum, view.spectrumDeep, view.ended, pavilion.pieces, river().tiles[river().index]?.lan]),
    container => drawSpectrum(container, fen));
  const found = pavilion.tactics && tacticalAlert(hand, strongest, end);
  const bottom = pavilion.flipped ? 'b' : 'w';
  const alert = found?.side ? { ...found, title: (found.side === bottom ? 'You' : 'Opponent') +
    (found.side !== bottom && found.title.startsWith(' have') ? found.title.replace(' have', ' has') : found.title) } : found;
  const notice = byId('board-alert');
  notice.hidden = !alert;
  const alertTitle = alert?.title ?? '';
  if (notice.textContent !== alertTitle) notice.textContent = alertTitle;
  notice.dataset.tone = alert?.tone ?? '';
  if (positionFan.index === 2) {
    paintSection(tacticsStack, JSON.stringify([fen, river().tiles[river().index - 1]?.lan, view.tactics, view.offers, view.draws, view.plans, view.features, alert, lines.map(line => [line.depth, line.score, line.pv]), pavilion.tactics, pavilion.flipped, pavilion.pieces]),
      container => drawTactics(container, fen, alert));
    drawTacticPreview(fen);
  } else {
    clearTimeout(tacticTimer);
    tacticTimer = undefined;
  }
  refreshArrows();
}

function drawLines(container, lines, end, fen) {
  if (view.error) container.append(create('p', 'panel-message', view.error), actionButton('Retry engine', 'retry', 'button retry'));
  if (end.ended) container.append(create('p', 'panel-message', end.note));
  if (!lines.length) return;
  for (const [index, entry] of lines.slice(0, visibleLines(pavilion)).entries()) {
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
  container.append(actionButton(scan?.working && view.spectrumDeep ? 'Cancel deep scan' : 'Refine Spectrum',
    scan?.working && view.spectrumDeep ? 'spectrum-cancel' : 'spectrum-refine'));
  const coverage = scan?.entries ? scan.count + ' of ' + view.legalCount + ' legal moves · Depth ' + scan.depth : '';
  if (coverage) {
    const stage = scan.source === 'lines' ? 'Preview from Lines' :
      scan.working ? 'Refining' : scan.depth < 4 ? 'Shallow scan' : '';
    container.append(create('p', 'section-note spectrum-coverage', coverage + (stage ? ' · ' + stage : '')));
  } else container.append(create('p', 'section-note spectrum-coverage',
    view.error ? 'Spectrum unavailable' : 'Checking legal moves…'));
  const threat = view.lines?.[0]?.score;
  if (threat?.type === 'mate' && threat.value !== 0) {
    const jump = actionButton('See the mating line', 'tactical-alert', 'text-button');
    if (pavilion.tactics) container.append(jump);
  }
  container.title = 'Distance to the right shows evaluation loss on a compressed scale.';
  const recorded = river().tiles[river().index];
  const played = recorded && scan?.field?.find(line => line.pv[0] === tileCode(recorded));
  if (played) {
    const ties = scan.field.filter(line => line.score.type === 'cp' && played.score.type === 'cp' &&
      Math.abs(line.score.value - played.score.value) <= 12);
    container.append(create('p', 'section-note', 'Played ' + recorded.san + ' · Rank ' + played.fieldRank + ' of ' +
      scan.count + (ties.length > 1 ? ' · ' + ties.length + ' moves roughly tied' : '')));
  }
  if (scan?.field?.length) {
    const scale = create('div', 'spectrum-scale');
    scale.setAttribute('aria-hidden', 'true');
    const track = create('div', 'spectrum-track');
    const legend = create('div', 'spectrum-legend');
    legend.append(create('span', '', 'Best'), create('span', '', 'Greater loss'));
    const ruler = create('div', 'spectrum-ruler mono');
    for (const [loss, label] of [[0, '0'], [50, '−0.5'], [100, '−1'], [200, '−2'], [400, '−4+']]) {
      const tick = create('span', '', label);
      tick.style.left = spectrumPoint(loss);
      ruler.append(tick);
    }
    const tones = new Map(scan.entries.flatMap((entry, index) => entry ? [[entry.fieldRank, bandTones[index]]] : []));
    for (const [index, { loss }] of scan.field.entries()) {
      const tick = create('i', 'spectrum-tick');
      const tone = tones.get(index + 1);
      tick.style.left = spectrumPoint(loss);
      tick.style.setProperty('--offset', String(index % 3 - 1));
      if (tone) tick.dataset.tone = tone;
      track.append(tick);
    }
    scale.append(track, ruler, legend);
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
      if (scan?.source === 'spectrum' && !scan.working && scan.depth >= 4 && index === 4)
        slot.append(create('small', '', 'None found'));
      grid.append(slot);
      continue;
    }
    const move = readLine(fen, entry.pv.slice(0, 1))[0];
    if (!move) continue;
    const button = chooseButton({ entry, tone, label: ['B', 'G', 'M', 'L', '!'][index] }, '', 'spectrum-slot');
    const image = create('img', 'band-piece');
    image.alt = '';
    image.src = faceSource({ color: move.color, type: move.piece }, pavilion.pieces);
    button.setAttribute('aria-label', heading + ', ' + describeTile(move) + ', score ' + displayFortune(entry.score) + ' for the side to move');
    button.title = entry.relative ? 'Relative rank ' + entry.fieldRank + ' of ' + scan.count : describeTile(move);
    const loss = entry.loss ?? 0;
    const bar = create('span', 'spectrum-meter');
    const fill = create('i');
    fill.style.width = Math.max(4, Math.min(100, (1 - Math.exp(-loss / 175)) * 100)) + '%';
    bar.append(fill);
    const icon = create('span', 'band-move');
    icon.append(image, create('strong', 'mono', move.san));
    button.append(create('span', 'band-title', heading),
      icon, create('small', 'mono', move.from + ' → ' + move.to), bar,
      create('span', 'band-score mono', displayFortune(entry.score) + ' · ' + (loss > 999 ? 'Mate swing' : (loss ? '−' : '') + (loss / 100).toFixed(2))));
    grid.append(button);
  }
  container.append(grid);
  if (!scan?.field?.length) return;
  const expanded = create('details', 'spectrum-ranked');
  expanded.open = spectrumExpanded;
  const showMoves = () => {
    if (!expanded.open || expanded.childElementCount > 1) return;
    const rows = create('div', 'spectrum-ranked-grid');
    for (const entry of scan.field) {
      const moves = readLine(fen, entry.pv.slice(0, 3));
      if (!moves.length) continue;
      const button = chooseButton({ entry, tone: entry.fieldRank === 1 ? 'best' : 'alt', label: String(entry.fieldRank) }, '', 'spectrum-move');
      if (entry === played) button.setAttribute('data-recorded', '');
      button.append(create('span', 'mono', String(entry.fieldRank)),
        create('strong', 'mono', moves[0].san),
        create('small', 'mono', moves.slice(1).map(move => move.san).join(' ')),
        create('span', 'mono', displayFortune(entry.score)));
      rows.append(button);
    }
    expanded.append(rows);
  };
  expanded.addEventListener('toggle', () => {
    if (!expanded.isConnected) return;
    spectrumExpanded = expanded.open;
    showMoves();
  });
  const summary = create('summary', '', 'Compare ' + (scan.count === view.legalCount ? 'all ' : 'the ') + scan.field.length + ' scored moves');
  summary.dataset.focusCode = 'ranked-moves';
  summary.addEventListener('click', event => {
    // Keep the user choice even if a worker redraw replaces this details
    // element before the browser delivers its native toggle event.
    event.preventDefault();
    spectrumExpanded = !expanded.open;
    expanded.open = spectrumExpanded;
    showMoves();
  });
  expanded.append(summary);
  showMoves();
  container.append(expanded);
}

function spectrumPoint(loss) {
  return (2 + 96 * (1 - Math.exp(-loss / 175))) + '%';
}

function drawName(kind) {
  if (kind === 'mixed') return 'stalemate or repetition';
  return kind === 'stalemate' ? 'stalemate' : 'threefold repetition';
}

function tacticalAlert(hand, best, end) {
  if (view.draws?.current) {
    const kind = view.draws.current;
    if (end.title === 'Fivefold repetition') return { title: 'Draw by fivefold repetition', tone: 'average',
      text: 'The same position occurred five times in the recorded line, ending the game.' };
    return { title: kind === 'repetition' ? 'Draw by repetition available' : 'Stalemate',
      tone: 'average', text: kind === 'repetition'
        ? 'This same position has occurred at least three times. The recorded move history supports a draw claim.'
        : 'The side to move has no legal move and is outside check.' };
  }
  if (end.ended) return hand.isCheckmate() ? { title: end.note + ' by checkmate', tone: 'best',
    text: 'The king has no legal escape, block or capture.' } : null;
  const route = view.draws?.routes.find(entry => entry.forced);
  if (best?.score.type === 'mate' && best.depth >= 4 && (best.score.value > 0 || !route)) {
    const winner = best.score.value > 0 ? hand.turn() : opposite(hand.turn());
    return { title: ' can force mate', side: winner, tone: best.score.value > 0 ? 'best' : 'blunder',
      text: 'Stockfish sees mate in ' + Math.abs(best.score.value) + ' at depth ' + best.depth + '. Follow the checks and replies in the line.',
      pv: best.pv };
  }
  const leading = best && fortuneValue(best.score) >= 130;
  if (route) return { title: leading ? 'Watch for ' + drawName(route.kind) : 'Draw available by ' + drawName(route.kind),
    tone: leading ? 'bad' : 'average',
    text: route.pv.length === 1 ? 'This legal move reaches the draw immediately.' :
      'All legal replies in this checked continuation allow a draw. Follow the line to see the defence.', pv: route.pv };
  const offer = view.offers?.reply;
  if (offer?.kind === 'Blunder' || offer?.kind === 'Sacrifice') return {
    title: offer.kind === 'Blunder' ? ' blundered a ' + offer.piece : ' offered a dangerous sacrifice',
    side: offer.move.color, tone: offer.kind === 'Blunder' ? 'good' : 'brilliant',
    text: offer.text, pv: offer.pv,
  };
  const candidate = view.offers?.ideas[0];
  if (candidate) return { title: ' may have a sacrifice', side: hand.turn(),
    tone: 'brilliant', text: candidate.text, pv: candidate.pv };
  const gain = materialWind(hand.fen(), best);
  if (gain) return { title: ' can win material', side: hand.turn(), tone: 'good',
    text: [gain.purpose, gain.capture.san + ' is the key capture. The shown exchanges gain ' + gain.material +
      ' points of material.'].filter(Boolean).join(' '), pv: gain.pv };
  return null;
}

const tacticConfidence = {
  verified: 'Verified on the board', forced: 'All legal replies checked',
  'engine-supported': 'Engine-supported', conditional: 'Depends on the reply',
  geometric: 'Board pattern', legal: 'Legal move', unresolved: 'Consequence unresolved',
};

function drawTacticPreview(fen) {
  const preview = byId('tactic-preview');
  preview.hidden = !tacticPreview || tacticPreview.fen !== fen || !pavilion.tactics;
  if (preview.hidden) return;
  const { episode, index, tone } = tacticPreview;
  const step = episode.steps[index];
  const following = episode.steps[index + 1];
  const hand = new Chess(step?.move.after ?? fen);
  tacticBoard.show(hand, step?.move, pavilion, true);
  if (step) tacticBoard.mark(step.code, tone);
  const findings = (step ?? following)?.findings ?? [];
  const targets = (step ? findings : []).flatMap(item => item.targets.map(piece => piece.square));
  const attackers = (step ? findings : []).flatMap(item => item.attackers.map(piece => piece.square));
  const ray = episode.connection;
  if (ray?.mechanism === 'x-ray' && index >= episode.trigger && index < ray.payoffIndex) {
    attackers.push(ray.attacker.square);
    targets.push(index === episode.trigger ? episode.steps[index + 1].move.from : ray.payoffSquare);
  }
  for (const [square, cell] of tacticBoard.cells) {
    cell.toggleAttribute('data-tactic-target', targets.includes(square));
    cell.toggleAttribute('data-tactic-attacker', attackers.includes(square));
  }
  const rays = step ? findings.filter(item => item.id.startsWith('discovered') && item.attackers[0] && item.targets[0])
    .map(item => ({ code: item.attackers[0].square + item.targets[0].square, tone, selected: true })) : [];
  paintedArrows(byId('tactic-arrows'), following ? [{ code: following.code, tone, selected: true }, ...rays] : rays,
    pavilion, false);
  const relevant = step?.move.san.endsWith('#') ? findings.filter(item => item.id.endsWith('mate')) : findings;
  const context = step && tacticalStep(episode, index) || relevant[0]?.explanation;
  const captured = step?.move.captured && !context &&
    windName(step.move.color) + ' takes the ' + tileNames[step.move.captured] + ' on ' + step.capturedSquare + '.';
  const progress = step ? step.move.san + ' · ' + (index + 1) + '/' + episode.steps.length : 'Starting position';
  byId('tactic-caption').textContent = progress + (context || captured ? '. ' + (context || captured) :
    following ? '. Next is ' + following.move.san + '.' : '. End of the illustrated line.');
  const ledger = byId('tactic-material');
  ledger.textContent = step && step.balance ? (step.balance > 0 ? windName(episode.beneficiary) :
    windName(episode.disadvantaged)) + ' gained ' + Math.abs(step.balance) + ' material in this line' : '';
  byId('tactic-prev').disabled = index < 0;
  byId('tactic-next').disabled = !following;
  byId('tactic-play').textContent = tacticTimer ? 'Pause' : 'Play line';
  byId('tactic-study').disabled = index < 0;
}

function openTactic(fen, episode, tone, focus = true) {
  clearTimeout(tacticTimer);
  tacticTimer = undefined;
  tacticPreview = { episode, fen, index: -1, tone };
  drawTacticPreview(fen);
  const preview = byId('tactic-preview');
  if (focus) {
    preview.focus({ preventScroll: true });
    const pane = preview.closest('.details');
    if (reviewMobile.matches) preview.scrollIntoView({ block: 'nearest' });
    else if (pane) pane.scrollTop += preview.getBoundingClientRect().top - pane.getBoundingClientRect().top;
  }
}

let lastTacticalView;

function visibleEpisodes(fen, lines, replies, offers) {
  const previous = river().tiles[river().index - 1];
  if (lastTacticalView?.fen === fen && lastTacticalView.previous === previous && lastTacticalView.lines === lines &&
      lastTacticalView.replies === replies && lastTacticalView.offers === offers) return lastTacticalView.episodes;
  const branches = (offers ?? []).map(offer => ({
    pv: offer.pv, replyEvidence: { depth: offer.depth, score: offer.score, bound: offer.bound },
  }));
  const episodes = tacticalEpisodes(fen, lines ?? [], replies ?? [], branches, previous);
  lastTacticalView = { fen, previous, lines, replies, offers, episodes };
  return episodes;
}

function drawTactics(container, fen, alert) {
  const tab = byId('tactics-card');
  tab.classList.remove('has-findings');
  byId('tactic-indicator').textContent = '';
  if (!pavilion.tactics) {
    container.append(create('p', 'panel-message', 'Enable tactical alerts in Settings to analyse this position.'));
    return;
  }
  const episodes = visibleEpisodes(fen, view.lines, view.tactics?.discoveries, view.offers?.ideas);
  const used = new Set();
  function card(episode, order) {
    const tone = episode.trigger ? 'blunder' : 'best';
    const panel = create('article', 'tactical-episode');
    panel.dataset.tone = tone;
    panel.toggleAttribute('data-featured', order === 0);
    const primary = episode.rootMotifs[0] ?? episode.motifs[0];
    const context = episode.trigger
      ? 'Danger after ' + episode.steps[0].move.san
      : order === 0 ? 'Key opportunity' : 'Another option';
    const confidence = episode.rootMotifs.some(item => item.status === 'forced') ? 'forced' :
      !episode.mate && !episode.engineMate && !episode.material.commitment && !episode.gainsMaterial &&
        episode.rootMotifs.every(item => item.status === 'geometric') ? 'geometric' : episode.status;
    panel.append(create('p', 'tactical-context', context + ' · ' + windName(episode.beneficiary)),
      create('h3', '', primary?.headline ?? (episode.engineMate ? 'Mating line' : 'Material in the line')),
      create('p', 'tactical-move', episode.move.san + ' · ' + (tacticConfidence[confidence] ?? 'Illustrated line')));
    const allFacts = [...episode.rootMotifs, ...episode.motifs.filter(item => item.step > episode.trigger && item.step <= episode.trigger + 2)];
    const selectedFacts = episode.move.san.endsWith('#') ? allFacts.filter(item => item.id.endsWith('mate')) : allFacts;
    const facts = [...new Map(selectedFacts.map(item => [item.id, item])).values()];
    const explanation = episode.connection?.detail ?? facts[0]?.explanation;
    if (explanation) panel.append(create('p', 'tactical-explanation', explanation));
    const outcome = episode.connection?.mechanism === 'mating-route' || episode.move.san.endsWith('#') ? '' :
      episode.mate ? 'The shown line ends in checkmate.' : episode.gainsMaterial
      ? windName(episode.beneficiary) + ' gains material by the end of the shown line.'
      : episode.rootMotifs.every(item => item.status === 'geometric') ? 'The pattern is visible. A material gain has not been established.' : '';
    if (outcome) panel.append(create('p', 'tactical-outcome', outcome));
    const show = actionButton('Demonstrate', 'tactic-demo');
    show.dataset.focusCode = episode.id;
    show.addEventListener('click', () => openTactic(fen, episode, tone));
    panel.append(show);
    const details = create('details', 'tactical-details');
    details.append(create('summary', '', 'Line and defences'),
      create('p', 'tactical-san', episode.steps.map(step => step.move.san).join(' ')));
    if (episode.engine.depth) details.append(create('p', '', 'Search depth ' + episode.engine.depth + '.'));
    const shown = episode.steps[episode.trigger + 1]?.code;
    const alternatives = episode.defences.filter(move => move.code !== shown);
    if (episode.forkProof?.checked) {
      details.append(create('p', '', 'The fork check looks for an immediate profitable capture after each legal reply.'));
    }
    if (alternatives.length) {
      details.append(create('p', '', alternatives.length === 1 ? 'One other legal reply' : alternatives.length + ' other legal replies'));
      const controls = create('div', 'tactical-replies');
      for (const reply of alternatives) {
        const option = actionButton(reply.san, 'tactic-demo');
        const searched = episode.alternatives.some(item => (item.engine.depth || item.engine.replyEvidence?.depth) && item.continuation[episode.trigger + 1] === reply.code);
        const label = searched ? ' – searched line' : reply.status === 'bounded' ?
          reply.immediateCapture ? ' – allows ' + reply.immediateCapture : ' – stops the immediate fork' : ' – legal preview';
        option.title = reply.san + label;
        option.setAttribute('aria-label', reply.san + label);
        option.addEventListener('click', () => {
          const pv = [...episode.continuation.slice(0, episode.trigger + 1), reply.code];
          const checked = episode.alternatives.find(item => item.continuation[episode.trigger + 1] === reply.code);
          const demonstration = checked ?? inspectLine(fen, { pv }, { trigger: episode.trigger, source: 'legal', previous: river().tiles[river().index - 1] });
          if (demonstration) openTactic(fen, demonstration, tone);
        });
        controls.append(option);
      }
      details.append(controls);
    }
    if (facts.length > 2) details.append(create('p', '', 'Also in this line: ' + facts.slice(2).map(item => item.headline).join(', ') + '.'));
    panel.append(details);
    container.append(panel);
  }
  for (const episode of episodes.slice(0, 5)) {
    used.add(episode.continuation[0]);
    card(episode, used.size - 1);
  }
  if (alert?.pv?.length && !used.has(alert.pv[0])) {
    const demonstration = inspectLine(fen, { pv: alert.pv });
    const feature = create('article', 'tactical-episode');
    feature.append(create('h3', '', alert.title), create('p', 'tactical-explanation', alert.text));
    if (demonstration) {
      const show = actionButton('Demonstrate', 'tactic-demo');
      show.addEventListener('click', () => openTactic(fen, demonstration, alert.tone));
      feature.append(show);
    }
    container.prepend(feature);
  }
  if (container.children.length) {
    tab.classList.add('has-findings');
    byId('tactic-indicator').textContent = String(container.children.length);
  } else {
    const working = !view.error && !handStatus(river().hand).ended && (!view.lines?.length || view.tactics?.working);
    container.append(create('p', 'panel-message', view.error ? 'Tactical search is unavailable.' :
      working ? 'Checking candidate moves and replies…' : 'No significant tactic found in the checked lines.'));
  }
  const plans = view.plans?.filter(side => side.plans.length);
  const features = view.features ?? [];
  if (plans?.length || features.length) {
    const details = create('details', 'tactical-details tactical-plans');
    details.append(create('summary', '', 'Positional plans'));
    for (const { color, plans: options } of plans ?? []) {
      details.append(create('h4', '', windName(color)));
      const observations = features.filter(item => item.color === color && item.id !== 'central-control').slice(0, 3);
      for (const item of observations) details.append(create('strong', '', item.title), create('p', '', item.text));
      for (const plan of options) details.append(create('strong', '', plan.title), create('p', '', plan.text));
    }
    container.append(details);
  }
}

function controlTactic(action) {
  const fen = river().hand.fen();
  if (!tacticPreview || tacticPreview.fen !== fen) return;
  const state = tacticPreview;
  const end = state.episode.steps.length - 1;
  const playing = Boolean(tacticTimer);
  clearTimeout(tacticTimer);
  tacticTimer = undefined;
  if (action === 'tactic-study') {
    if (state.index < 0) return;
    const original = river();
    const pv = state.episode.continuation;
    if (active === 'main') branchBase = original.index;
    branch = original.fork(pv, state.index + 1);
    active = 'branch';
    refresh();
    return;
  }
  if (action === 'tactic-reset') state.index = -1;
  if (action === 'tactic-prev') state.index = Math.max(-1, state.index - 1);
  if (action === 'tactic-next') state.index = Math.min(end, state.index + 1);
  if (action === 'tactic-play' && !playing) {
    if (state.index === end) state.index = -1;
    const advance = () => {
      if (tacticPreview !== state || mode !== 'position' || positionFan.index !== 2 ||
          !pavilion.tactics || river().hand.fen() !== fen) { tacticTimer = undefined; return; }
      state.index++;
      tacticTimer = state.index < end ? setTimeout(advance, 1050) : undefined;
      drawTacticPreview(fen);
    };
    tacticTimer = setTimeout(advance, 450);
  }
  drawTacticPreview(fen);
}

function reviewVariant() {
  if (!reviewBranch || !presentation || presentation.owner !== reviewGame ||
      presentation.index !== river().index) return null;
  const { moves, recordedExchange } = presentation;
  const start = recordedExchange?.fromPly ?? river().index - 1;
  const hand = river().replay(start);
  for (const tile of moves.slice(0, reviewStep)) hand.move(tile.lan);
  return { moves, move: moves[reviewStep - 1], hand, start };
}

function currentTrail() {
  return reviewTrail(report.entries, byId('review-side').value, byId('review-pace').value, byId('review-filter').value);
}

function syncReviewLayout() {
  const dock = byId('review-move-content');
  const active = mode === 'review' && reviewReady() && reviewFan.index === 0;
  const compact = active && reviewMobile.matches;
  const slot = byId('review-card-slot');
  if (dock.parentElement !== (compact ? slot : byId('review-card-home'))) {
    (compact ? slot : byId('review-card-home')).append(dock);
    reviewFan.size();
  }
  slot.hidden = !compact;
  const evalSlot = byId('review-eval-slot');
  const boardBody = byId('analysis-board-body');
  if (evaluationRail.parentElement !== (compact ? evalSlot : boardBody)) {
    (compact ? evalSlot : boardBody).prepend(evaluationRail);
  }
  evalSlot.hidden = !compact;
  const tape = byId('review-history-slot');
  const tapeSlot = byId('review-tape-slot');
  const tapeHome = compact ? tapeSlot : byId('review-history-home');
  if (tape.parentElement !== tapeHome) tapeHome.append(tape);
  tapeSlot.hidden = !compact || byId('history-dialog').open;
  const transport = byId('review-transport');
  const transportSlot = byId(compact ? 'review-mobile-transport' : 'review-transport-home');
  if (transport.parentElement !== transportSlot) transportSlot.append(transport);
  byId('review-mobile-replay').hidden = !compact;
  const mobileStart = byId('review-mobile-start');
  const mobileSummary = mode === 'review' && reviewFan.index === 2 && reviewMobile.matches;
  const entrance = byId('review-entrance');
  const startHome = mobileSummary ? mobileStart : byId('review-start-home');
  if (entrance.parentElement !== startHome) startHome.append(entrance);
  mobileStart.hidden = !mobileSummary || !reviewReady() || byId('review-overview').hidden;
  const trail = byId('review-trail');
  const trailHome = active && !compact ? byId('review-nav-slot') : byId('review-trail-home');
  if (trail.parentElement !== trailHome) trailHome.append(trail);
  byId('review-trail-home').hidden = !active || !compact;
  const plot = byId('review-chart');
  const plotSlot = byId(['review-move-chart', 'review-chart-home', 'review-overview-chart'][reviewFan.index]);
  if (plot.parentElement !== plotSlot) plotSlot.append(plot);
  byId('review-trail').hidden = !active;
  if (mode === 'review') {
    document.documentElement.dataset.workbench = !reviewGame ? 'library' : reviewFan.index === 2 ? 'overview' : 'review';
    document.documentElement.toggleAttribute('data-review-move', active);
    document.documentElement.toggleAttribute('data-review-game', Boolean(river().tiles.length));
  } else {
    document.documentElement.removeAttribute('data-review-move');
    document.documentElement.removeAttribute('data-review-game');
  }
}

function paintReviewTrail() {
  const current = river().index;
  const entry = report.entries[current - 1];
  const start = byId('review-launch-button');
  start.disabled = !report.entries.length;
  start.firstChild.textContent = byId('review-filter').value ? 'Start filtered review ' : 'Start review ';
  const next = document.querySelector('[data-action=review-next]');
  next.disabled = !report.entries.length;
  const trial = variations.active;
  next.textContent = trial ? 'Resume' : reviewBranch ? 'Return' : current >= river().tiles.length ? 'Finish' : 'Next';
  byId('review-trail').toggleAttribute('data-variation', Boolean(trial));
  const explain = document.querySelector('[data-action=review-explain]');
  const line = document.querySelector('[data-action=review-line]');
  const trialCanExplain = plainCoachPreview && trial && trial.game.index > trial.start;
  explain.hidden = Boolean(trial && !trialCanExplain);
  line.hidden = Boolean(trial);
  explain.disabled = trial ? !trialCanExplain : !current;
  line.disabled = !current || !entry?.played?.pv?.length || entry.played.pv[0] !== river().tiles[current-1].lan;
  explain.setAttribute('aria-pressed', String(trial ? trialExplanation?.trial === trial && trialExplanation.index === trial.game.index : reviewBranch === 'explain'));
  line.setAttribute('aria-pressed', String(reviewBranch === 'played'));
  byId('review-autoplay').disabled = Boolean(trial) || !report.entries.length;
}

function stopReplay() {
  if (!replayTimer) return;
  clearInterval(replayTimer);
  replayTimer = undefined;
  const button = byId('review-autoplay');
  button.setAttribute('aria-label', 'Play game');
  button.firstElementChild.innerHTML = seal('play');
}

function clearPresentation() {
  reviewBranch = null;
  reviewStep = 0;
  presentation = null;
}

function leaveReviewLine() {
  if (!reviewBranch) return;
  stopReplay();
  clearPresentation();
  drawBoard();
  drawReview();
}

function playReview() {
  if (replayTimer) { stopReplay(); return; }
  leaveReviewLine();
  if (river().index >= river().tiles.length) seek('first');
  const button = byId('review-autoplay');
  button.setAttribute('aria-label', 'Pause game');
  button.firstElementChild.innerHTML = seal('pause');
  replayTimer = setInterval(() => {
    seek('next');
    if (river().index >= river().tiles.length) stopReplay();
  }, 750);
}

function recordedExplanation(game, entries, index, viewer, voice, lens) {
  const editorial = lens?.explain(index);
  let data = explainReview(entries, game.tiles, game.headers, index, viewer, voice);
  const move = game.tiles[index];
  if (!data?.moves.length && plainCoachPreview)
    data = { source: 'recorded', moves: [move], arrows: [], dialogue: { personality: voice } };
  if (!data?.moves.length) return null;
  const latestCaptures = plainCoachPreview && data.source === 'recorded' && index >= 3 &&
    game.tiles.slice(index - 3, index + 1);
  const recordedExchange = latestCaptures && latestCaptures[0].captured === 'q' &&
    latestCaptures.every(move => move.captured && !move.promotion) &&
    createPieceHistory(game.root, game.tiles.slice(0, index + 1)).recordedQueenExchangeAt(index + 1);
  if (recordedExchange) return { ...data, recordedExchange, moves: latestCaptures, arrows: [] };
  const usePlayedBoard = editorial || plainCoachPreview && (lens?.at(index)?.projection === 'defend-the-priest' ||
    explainOnPlayedBoard(move, entries[index], game.tiles[index - 1]));
  return usePlayedBoard ? { ...data, editorial, source: 'recorded', moves: [move],
    arrows: editorial?.arrows ?? [{ code: move.lan, tone: 'best', label: 'P', role: 'Played', san: move.san }],
  } : data;
}

function showReviewLine(branch, refreshOnly = false, step) {
  stopReplay();
  const trial = variations.active;
  if (trial && plainCoachPreview && branch === 'explain' && trial.game.index > trial.start) {
    trialExplanation = trialExplanation?.trial === trial && trialExplanation.index === trial.game.index ? null :
      { trial, index: trial.game.index };
    drawReview();
    return;
  }
  if (!refreshOnly && branch === reviewBranch) return leaveReviewLine();
  const game = river(), index = game.index, entry = report.entries[index - 1];
  if (!index || variations.active || !reviewReady()) return;
  const explain = branch === 'explain';
  const viewer = byId('review-side').value;
  const voice = pavilion.coachPersonality;
  const plan = explain && editorialBank && planCoachReview(report.entries, game.tiles, game.headers, viewer, voice);
  const lens = plan ? editorialLens(game, plan, viewer) : null;
  const frameData = explain ? recordedExplanation(game, report.entries, index - 1, viewer, voice, lens) :
    lineForReview(game.tiles[index - 1], entry);
  if (!frameData?.moves.length) return leaveReviewLine();
  const previousStep = plainCoachPreview && refreshOnly && presentation?.index === index && reviewBranch === branch
    ? reviewStep : undefined;
  const frame = presentation = { ...frameData, index, owner: reviewGame };
  const { recordedExchange } = frame;
  reviewBranch = branch;
  const startAfterMove = explain && (frame.source !== 'alternative' || plainCoachPreview && !motionAllowed());
  reviewStep = Math.min(step ?? previousStep ?? (recordedExchange ? frame.moves.length : startAfterMove ? 1 : 0),
    frame.moves.length);
  board.selected = null;
  if (!motionAllowed() && step == null && !explain) reviewStep = frame.moves.length;
  drawBoard();
  drawReview();
  if (refreshOnly || !motionAllowed() || reviewStep >= frame.moves.length) return;
  const timer = replayTimer = setInterval(() => {
    if (presentation !== frame || replayTimer !== timer || mode !== 'review' ||
        reviewGame !== frame.owner || game.index !== index || variations.active) {
      clearInterval(timer);
      return;
    }
    reviewStep++;
    drawBoard();
    drawReview();
    if (reviewStep >= frame.moves.length) stopReplay();
  }, explain ? 1250 : 440);
}

function advanceReview() {
  stopReplay();
  leaveReviewLine();
  const index = river().index;
  const target = currentTrail().find(entry => entry.index > index)?.index ?? report.entries.length;
  if (target <= index) {
    if (report.done) {
      byId('review-finish-text').textContent = 'You reached the end of the review.';
      byId('review-export-status').textContent = '';
      byId('review-finish').showModal();
    }
    return;
  }
  seek('next');
  if (river().index < target) {
    replayTimer = setInterval(() => {
      seek('next');
      if (river().index >= target) stopReplay();
    }, 290);
  }
}

async function downloadFullReview(button) {
  if (mode !== 'review' || !reviewReady()) return;
  const owner = reviewGame, completed = report, game = owner.game;
  const viewer = byId('review-side').value, voice = pavilion.coachPersonality;
  const voiceLabel = document.querySelector('[data-setting=coachPersonality] option:checked')?.textContent ?? voice;
  const status = byId('review-export-status');
  button.disabled = true;
  status.textContent = 'Preparing annotated PGN…';
  try {
    const plan = planCoachReview(completed.entries, game.tiles, game.headers, viewer, voice);
    const lens = editorialLens(game, plan, viewer);
    const pgn = await exportReviewPGN(game, completed, {
      version, viewer, voice: voiceLabel, openingEvents: plan.openingEvents,
      summary: reviewSummaryText(coachSummary(completed.entries, game.headers, game.tiles, voice)),
      highlights: reviewHighlights(completed, game.tiles, viewer, voice),
      commentary(index) {
        if (owner !== reviewGame || completed !== report) throw Error('Review changed');
        const move = game.tiles[index], entry = completed.entries[index];
        const context = { viewer, previous: game.tiles[index - 1] };
        const ordinary = reviewMoveDialogue(entry, move, null, plan.messages[index],
          { ...context, editorial: lens?.at(index) });
        const frame = recordedExplanation(game, completed.entries, index, viewer, voice, lens);
        const explanations = frame ? frame.moves.map((tile, offset) => {
          const dialogue = reviewMoveDialogue(entry, move, 'explain', frame.dialogue, {
            ...context, explicit: true, editorial: frame.editorial, explanation: { ...frame, step: offset + 1 },
          });
          return { ...dialogue, move: reviewMoveName(tile) };
        }) : [];
        return { ordinary, explanations, explainLabel: frame && reviewLineLabels[frame.source], explainMoves: frame?.moves };
      },
    });
    if (owner !== reviewGame || completed !== report) return;
    downloadReviewPGN(pgn, 'bestmove-full-review.pgn');
    status.textContent = 'Annotated PGN download requested.';
  } catch {
    if (owner === reviewGame) status.textContent = 'The review could not be exported. Try again.';
  } finally {
    button.disabled = false;
  }
}

function drawReview() {
  if (mode !== 'review' || !reviewGame) return;
  syncReviewLayout();
  paintReviewTrail();
  const current = river();
  const ready = reviewReady();
  const loading = !report.done && report.total > 0;
  const overview = ready || Boolean(reviewReveal);
  const trial = ready && reviewFan.index === 0 ? variations.active : null;
  const variant = ready && !trial && reviewVariant();
  const detail = variant && reviewBranch === 'explain' ? presentation : null;
  const selected = report.entries[current.index - 1];
  const viewer = byId('review-side').value;
  const next = report.entries[current.index];
  const summary = reviewFan.index === 2;
  const final = summary && current.tiles.at(-1);
  const scoreEntry = trial ? variations.entry?.entry : summary ? report.entries[current.tiles.length - 1] : selected ?? next;
  const score = variant && variant.move?.lan !== selected?.played?.pv?.[0] ? null : scoreEntry?.played?.score ?? scoreEntry?.best?.score;
  const hand = final ? new Chess(final.after) : trial?.game.hand ?? variant?.hand ?? current.hand;
  if (ready) paintFortune(fortuneGauge(hand, handStatus(hand).ended, score, scoreEntry?.color === 'b' ? -1 : 1));
  else paintFortune();
  evaluationRail.hidden = !ready || !pavilion.evaluation || Boolean(variant);
  byId('review-loading').hidden = !(loading || reviewReveal);
  byId('review-overview').hidden = !overview;
  byId('review-overview').inert = !ready;
  byId('review-mobile-start').hidden = !summary || !reviewMobile.matches || !ready;
  byId('review-empty').hidden = report.state !== 'idle';
  byId('review-error').hidden = !report.error;
  byId('review-error').textContent = report.error ?? '';
  byId('review-resume').hidden = !['failed', 'cancelled', 'incompatible'].includes(report.state);
  byId('review-resume').textContent = report.state === 'incompatible' ? 'Reanalyse with current settings' : 'Resume or retry';
  byId('review-engine-model').textContent = report.engine ?? 'Standard engine';
  const legacyFull = fullJadeRequested();
  byId('review-engine-switch').hidden = !legacyFull;
  byId('review-engine-picker').disabled = legacyFull;
  if (!ready) {
    drawReviewArrows([]);
    stampReviewTile();
    byId('board-caption').hidden = true;
    byId('review-launch-button').disabled = true;
    if (reviewReveal) {
      drawReviewOverview(report, current.headers, current.tiles, viewer, pavilion.coachPersonality);
      drawReviewChart(report, current.tiles.length, index => startReview(index));
    }
    return;
  }
  if (summary) drawReviewOverview(report, current.headers, current.tiles, viewer, pavilion.coachPersonality);

  const inspected = selected;
  const move = current.tiles[current.index - 1];
  if (trial) {
    const state = variations.entry;
    const branchMove = trial.game.index > trial.start ? trial.game.tiles[trial.game.index - 1] : null;
    const branchEntry = state?.entry;
    const explicit = plainCoachPreview && trialExplanation?.trial === trial && trialExplanation.index === trial.game.index;
    const lens = editorialLens(trial.game, null, viewer, trial);
    if (explicit) {
      drawMoveGrade(branchEntry, branchMove, 'experiment-explain', { personality: pavilion.coachPersonality, trace: {} },
        { viewer, previous: trial.game.tiles[trial.game.index - 2], explicit: true, branch: 'experimental',
          editorial: lens?.explain(trial.game.index - 1), explanation: { source: 'experimental', moves: [branchMove], step: 1, seek() {} } });
    } else if (state?.state === 'ready') {
      drawMoveGrade(branchEntry, branchMove, 'experiment',
        branchCoach(trial, pavilion.coachPersonality, referenceForVariation, undefined, viewer),
        { viewer, previous: trial.game.tiles[trial.game.index - 2], editorial: lens?.at(trial.game.index - 1) });
    } else drawVariationNotice(state?.state, branchMove, trial.origin);
    drawReviewArrows(state?.state === 'ready' ? reviewArrows(branchEntry, branchMove, false) : []);
    stampReviewTile(state?.state === 'ready' ? branchEntry : null, branchMove);
    byId('board-caption').hidden = true;
  } else if (reviewFan.index === 0) {
    const plan = detail ? null : planCoachReview(report.entries, current.tiles, current.headers, viewer, pavilion.coachPersonality);
    const dialogue = detail?.dialogue ?? (move ? plan.messages[current.index - 1] : { events: plan.openingEvents });
    drawMoveGrade(inspected, move, reviewBranch, dialogue,
      { viewer, previous: current.tiles[current.index - 2], explicit: Boolean(detail),
        editorial: detail ? detail.editorial : move && editorialLens(current, plan, viewer)?.at(current.index - 1),
        ...(plainCoachPreview && detail && {
        explanation: { source: detail.source, moves: detail.moves, step: reviewStep,
          recordedExchange: detail.recordedExchange, seek: step => {
          if (presentation !== detail) return;
          stopReplay();
          reviewStep = step;
          drawBoard();
          drawReview();
        } },
      }) });
  }
  drawReviewChart(report, summary ? current.tiles.length : inspected?.index ?? current.index, index => {
    stopReplay();
    startReview(index);
  });
  if (trial) return;
  if (summary) {
    drawReviewArrows([]);
    stampReviewTile();
    return;
  }

  const played = current.tiles[current.index - 1];
  const lineMove = variant?.moves[reviewStep];
  const arrows = variant ? detail && reviewStep === 1 && detail.source !== 'alternative' && detail.arrows.length
    ? detail.arrows : lineMove ? [{ code: lineMove.lan, tone: 'best', label: 'L',
      role: presentation.source === 'recorded' ? 'Played' : 'Line', san: lineMove.san }] : []
    : reviewArrows(inspected, move, false);
  drawReviewArrows(arrows);
  if (!variant || detail && reviewStep === 1 && variant.move?.lan === played.lan) stampReviewTile(inspected, played);
  else stampReviewTile();
  if (!variant && reviewFan.index === 0 && reviewEffectPly !== current.index) {
    reviewEffectPly = current.index;
    if (motionAllowed() && played) {
      const cell = board.cells.get(played.to);
      board.effects.classification(cell, reviewGrade(inspected), cell?.querySelector('.review-stamp'));
    }
  }
  const playedTitle = byId('board-caption');
  playedTitle.textContent = variant ? '' : describeTile(played);
  playedTitle.hidden = !playedTitle.textContent;
  delete playedTitle.dataset.description;
}

function stampReviewTile(entry, move, alternative) {
  const label = alternative ? 'Best' : reviewGrade(entry);
  const marker = tiles.querySelector('.review-stamp');
  const cell = board.cells.get(move?.to);
  marker?.remove();
  for (const square of tiles.querySelectorAll('[data-reviewed]')) {
    delete square.dataset.reviewed;
    delete square.dataset.quality;
  }
  if (label && cell) {
    const badge = gradeBadge(label);
    badge.classList.add('review-stamp');
    cell.append(badge);
    if (pavilion.highlights) {
      for (const square of [board.cells.get(move.from), cell]) {
        square.dataset.reviewed = '';
        square.dataset.quality = label.toLowerCase();
      }
    }
  }
}

function drawReviewArrows(arrows) {
  tiles.removeAttribute('data-focused-line');
  arrowLayer.removeAttribute('data-focused-line');
  if (!byId('review-arrows-toggle').checked) arrows = [];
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
  if (!reviewReady()) return;
  resumeVariation(false);
  stopReplay();
  clearPresentation();
  const moment = currentTrail()[0];
  if (target === undefined && !moment && byId('review-filter').value) return;
  const current = river().index;
  const index = target ?? (byId('review-filter').value ? moment?.index ?? 1 : reviewVisited ? current || 1 : 1);
  reviewVisited = true;
  const last = target === undefined ? report.entries.length : river().tiles.length;
  river().seek(Math.min(Math.max(1, index), last));
  refresh({ reuseReview: true });
  reviewFan.select(0, false);
}

function updateReviewProgress(percent) {
  const meter = byId('review-progress');
  meter.style.setProperty('--progress', percent);
  meter.setAttribute('aria-valuenow', percent);
  byId('review-percent').textContent = percent + '%';
}

function lockReview(locked) {
  byId('game-review').toggleAttribute('data-review-locked', locked);
  reviewFan.tabs.forEach((tab, index) => { tab.disabled = locked && index !== 2; });
  if (locked && reviewFan.index !== 2) reviewFan.select(2, false);
}

function publishReview(snapshot, restored = false) {
  const previous = report;
  if (snapshot.state === 'complete' && snapshot.versions.tactical !== tacticalReviewVersion) {
    snapshot = { ...snapshot, entries: enrichTacticalReview(snapshot.entries, river().tiles),
      versions: { ...snapshot.versions, tactical: tacticalReviewVersion } };
  }
  report = snapshot;
  if (snapshot.state === 'complete') {
    if (!restored) persistCompletedReview(snapshot);
    updateReviewProgress(100);
    const filter = byId('review-filter');
    const category = filter.querySelector('[value="Catastrophe"]');
    if (report.entries.some(entry => entry.label === 'Catastrophe')) {
      if (!category) filter.querySelector('optgroup').append(new Option('Catastrophe', 'Catastrophe'));
    } else if (category) category.remove();
    const loader = byId('review-loading');
    if (!snapshot.cached && !loader.hidden && motionAllowed()) {
      const restoreFocus = loader.contains(document.activeElement);
      loader.inert = true;
      const animation = loader.animate([
        { height: loader.offsetHeight + 'px', opacity: 1 },
        { height: '0px', paddingBlock: 0, opacity: 0 },
      ], { duration: 260, delay: 85, easing: 'ease', fill: 'both' });
      reviewReveal = animation;
      drawReview();
      animation.finished.then(() => {
        if (reviewReveal !== animation || report !== snapshot) return;
        reviewReveal = null;
        loader.hidden = true;
        loader.inert = false;
        animation.cancel();
        lockReview(false);
        drawReview();
        drawHistory();
        if (restoreFocus) byId('review-launch-button').focus({ preventScroll: true });
      }).catch(() => {});
      return;
    }
    lockReview(false);
    drawReview();
    drawHistory();
    return;
  }
  if (snapshot.total) updateReviewProgress(snapshot.percent ?? 0);
  if (previous.state === 'complete' || previous.total !== snapshot.total || snapshot.state === 'preparing' ||
      ['idle', 'failed', 'cancelled', 'incompatible'].includes(snapshot.state)) {
    reviewReveal?.cancel();
    reviewReveal = null;
    reviewEffectPly = null;
    byId('review-loading').inert = false;
    stopReplay();
    clearPresentation();
    lockReview(true);
    for (const id of ['review-summary', 'review-players', 'review-result', 'review-selection', 'review-chart', 'history']) {
      const node = byId(id);
      node.replaceChildren();
      delete node.dataset.key;
      delete node.dataset.signature;
    }
    drawReview();
  }
}

function refresh({ keepSelection = false, reuseReview = false } = {}) {
  const current = river();
  if (!keepSelection) board.selected = null;
  if (mode === 'review' && !reviewGame) return;
  if (mode === 'review' && !reuseReview) {
    reviewReveal?.cancel();
    reviewReveal = null;
    byId('review-loading').inert = false;
    fourWinds.review(current, pavilion, publishReview);
    drawBoard();
    drawReview();
    return;
  }
  drawBoard();
  drawHistory();
  if (mode === 'review') {
    drawReview();
    rememberReviewCursor();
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

function displayReviewWorkspace() {
  const reviewing = mode === 'review';
  byId('bestmove-home').hidden = mode !== 'home';
  byId('review-home').hidden = !reviewing || Boolean(reviewGame);
  byId('analysis-workspace').hidden = mode === 'play' || mode === 'home' || reviewing && !reviewGame;
  byId('review-library-back').hidden = !reviewing || !reviewGame;
  document.querySelector('.workspace-share').hidden = mode === 'home' || reviewing && !reviewGame;
  byId('position-dock').hidden = reviewing;
  byId('game-review').hidden = !reviewing;
  if (reviewing && !reviewGame) library.render();
}

function setMode(next, loadReview = true, focusProfile = false) {
  if (next === 'home' && !home) return;
  if (mode === next) {
    if (focusProfile && home) byId('profile-form').elements.displayName.focus();
    return;
  }
  if (mode === 'home') {
    homeSelection++;
    home.leave();
  }
  if (mode === 'review') {
    rememberReviewCursor();
    resumeVariation(false);
    reviewSelection++;
    fourWinds.controller?.abort();
  }
  stopReplay();
  paintFortune();
  reviewReveal?.cancel();
  reviewReveal = null;
  byId('review-loading').inert = false;
  mode = next;
  clearPresentation();
  document.documentElement.dataset.workbench = next;
  byId('title').textContent = next === 'play' ? 'Play chess' : next === 'review' ? 'Game review' : next === 'home' ? 'Home' : 'Position analysis';
  byId('play-workspace').hidden = next !== 'play';
  document.querySelector('.position-button').hidden = next !== 'position';
  byId('setup-button').hidden = next !== 'position';
  hover = null;
  lantern.pause();
  displayReviewWorkspace();
  // Compact Review moves shared elements into board slots outside the Review
  // panel. Detach them before another mode can render over the shared board.
  if (next !== 'review') syncReviewLayout();
  for (const button of document.querySelectorAll('[data-mode]')) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  }
  if (mode === 'home') {
    stampReviewTile();
    fourWinds.controller?.abort();
    home.enter(focusProfile);
  } else if (mode === 'play') {
    stampReviewTile();
    fourWinds.controller?.abort();
    sparring.show(pavilion);
  } else {
    if (mode !== 'review') {
      byId('review-arrow-key').hidden = true;
      stampReviewTile();
      positionFan.select(positionFan.index, false);
      refresh();
    } else {
      byId('board-alert').hidden = true;
      if (reviewGame && loadReview) refresh({ reuseReview: reviewReady() || report.state === 'incompatible' });
      syncReviewLayout();
    }
  }
  window.scrollTo(0, 0);
}

function play(move) {
  if (mode !== 'review') {
    river().play(tileCode(move));
    refresh();
    return;
  }
  if (!reviewReady() || reviewFan.index !== 0 || variations.controller) return;
  if (!variations.active) beginVariation();
  if (variations.play(move)) analyseVariation();
}

function askPromotion(moves, select = play) {
  promotion = { moves, select };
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
  if (mode === 'review' && !reviewReady()) return;
  const trial = mode === 'review' && reviewFan.index === 0 ? variations.active : null;
  if (trial) {
    const navigation = variations.navigate(action, Number(ply));
    if (navigation?.anchor) restoreVariationAnchor(navigation.anchor);
    else if (navigation?.item) showActiveVariation();
    return;
  }
  const current = river();
  const floor = mode !== 'review' && active === 'branch' ? branchBase : 0;
  const points = { first: floor, previous: current.index - 1,
    next: current.index + 1, last: current.tiles.length, seek: Number(ply) };
  const index = Math.max(floor, Math.min(current.tiles.length, points[action]));
  if (index !== current.index) {
    current.seek(index);
    refresh({ reuseReview: true });
  } else if (mode === 'review') drawReview();
}

function openShare() {
  const game = mode === 'play' ? sparring.river : mode === 'review' ? reviewGame?.game ?? emptyReview : river();
  byId('share-pgn').value = mode === 'review' && reviewGame ? reviewGame.pgn : game.pgn();
  byId('share-status').textContent = '';
  byId('share-dialog').showModal();
}

async function copySharedGame() {
  const field = byId('share-pgn');
  try {
    await navigator.clipboard.writeText(field.value);
    byId('share-status').textContent = 'PGN copied.';
  } catch {
    field.focus();
    field.select();
    byId('share-status').textContent = 'PGN selected. Use your device’s copy command.';
  }
}

function downloadSharedGame() {
  const pgn = byId('share-pgn').value;
  const url = URL.createObjectURL(new Blob([pgn + '\n'], { type: 'application/x-chess-pgn' }));
  const link = create('a');
  link.href = url;
  link.download = 'bestmove-game.pgn';
  byId('share-dialog').append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  byId('share-status').textContent = 'PGN download requested.';
}

const navigation = ['first', 'previous', 'next', 'last', 'seek'];
const dialogs = { settings: 'pavilion-dialog', position: 'scroll-dialog', about: 'about-dialog',
  releases: 'releases-dialog', history: 'history-dialog' };

const settingsTabs = [...byId('pavilion-dialog').querySelectorAll('[role="tab"]')];
function selectSettingsTab(tab, focus = false) {
  for (const item of settingsTabs) {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    byId(item.getAttribute('aria-controls')).hidden = !active;
  }
  if (focus) tab.focus();
}
for (const [index, tab] of settingsTabs.entries()) {
  tab.addEventListener('click', () => selectSettingsTab(tab));
  tab.addEventListener('keydown', event => {
    const next = { ArrowLeft: 1 - index, ArrowRight: 1 - index, Home: 0, End: 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectSettingsTab(settingsTabs[next], true);
  });
}

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const { action, mode: nextMode, ply, piece, reviewIndex } = button.dataset;
  if (nextMode) setMode(nextMode, true, button.id === 'profile-shortcut');
  if (mode === 'review' && !reviewReady() && (navigation.includes(action) ||
      ['history', 'review-explain', 'review-line', 'review-next', 'review-jump', 'review-start',
        'review-autoplay', 'review-grade-filter'].includes(action))) return;
  if (navigation.includes(action)) {
    stopReplay();
    leaveReviewLine();
    if (action === 'seek') button.closest('dialog')?.close();
    if (action === 'seek' && mode === 'review') startReview(Number(ply));
    else seek(action, ply);
  }
  if (action === 'review-autoplay') playReview();
  if (action === 'share') { stopReplay(); openShare(); }
  if (action === 'share-copy') copySharedGame();
  if (action === 'share-download') downloadSharedGame();
  if (action === 'study') explore();
  if (action === 'openings') {
    openingDialog.showModal();
    openingSearch.value = button.id.endsWith('-opening') ? button.textContent.split(' · ')[0] : '';
    drawOpeningCatalogue();
  }
  if (action === 'setup') openEditor(river(), pavilion);
  if (action?.startsWith('tactic-') && action !== 'tactic-demo') controlTactic(action);
  if (action === 'tactical-alert') positionFan.select(2);
  if (action === 'spectrum-refine') fourWinds.start(river(), pavilion, handStatus(river().hand).ended, true);
  if (action === 'spectrum-cancel') fourWinds.start(river(), pavilion, handStatus(river().hand).ended);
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
  if (action === 'review-new') importer.show();
  if (action === 'review-library') leaveReviewWorkspace();
  if (action === 'review-retry-analysis') analyseVariation();
  if (action === 'review-variation') visitVariation(Number(button.dataset.variation), Number(button.dataset.cursor));
  if (action === 'review-start') startReview();
  if (action === 'review-jump') startReview(Number(reviewIndex));
  if (action === 'review-next') variations.active ? resumeVariation() : reviewBranch ? leaveReviewLine() : advanceReview();
  if (action === 'review-grade-filter') {
    byId('review-side').value = button.dataset.side;
    byId('review-filter').value = button.dataset.grade;
    setPavilion('flipped', button.dataset.side === 'b');
    startReview();
  }
  if (action === 'review-export') downloadFullReview(button);
  if (action === 'review-summary') { button.closest('dialog')?.close(); reviewFan.select(2, false); }
  if (action === 'review-stop') {
    fourWinds.controller?.abort();
    publishReview({ ...report, done: true, state: 'cancelled', error: 'Review paused. Resume to finish the analysis.' });
  }
  if (action === 'review-resume' && reviewGame) fourWinds.review(river(), pavilion, publishReview);
  if (action === 'review-engine') {
    button.disabled = true;
    const game = { pgn: reviewGame.pgn, index: reviewGame.game.index };
    byId('review-engine-model').textContent = 'Saving the game before reloading…';
    switchJadeReview(false, game).catch(error => {
      byId('review-engine-model').textContent = error.message;
      button.disabled = false;
    });
  }
  if (action === 'review-explain') showReviewLine('explain');
  if (action === 'review-line') showReviewLine('played');
  if (dialogs[action]) {
    stopReplay();
    if (action === 'position') {
      byId('scroll-input').value = '';
      byId('scroll-status').textContent = '';
    }
    if (action === 'settings') selectSettingsTab(settingsTabs[mode === 'review' ? 1 : 0]);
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
    const move = promotion.moves.find(move => move.promotion === piece);
    if (move) promotion.select(move);
  }
  if (action === 'reset' && mode === 'review') { leaveReviewWorkspace(); return; }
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
  if (mode === 'review' && control.id?.startsWith('review-')) {
    if (reviewBranch) {
      stopReplay();
      if (control.id === 'review-side' && reviewBranch === 'explain') showReviewLine('explain', true);
    }
    if (control.id === 'review-side' && control.value !== 'both') setPavilion('flipped', control.value === 'b');
    drawReview();
  }
  const key = control.dataset.setting;
  if (!key) return;
  const type = typeof pavilion[key];
  setPavilion(key, type === 'boolean' ? control.checked : type === 'number' ? Number(control.value) : control.value);
  updatePavilion();
});

document.addEventListener('keydown', event => {
  if (mode === 'play' || mode === 'home' || event.defaultPrevented || document.querySelector('dialog[open]') ||
      event.target.closest('input, textarea, select, [contenteditable]')) return;
  if (event.key === 'Escape' && mode === 'review') {
    if (variations.active) resumeVariation();
    else leaveReviewLine();
    return;
  }
  const shortcuts = { ArrowLeft: 'previous', ArrowRight: 'next', Home: 'first', End: 'last' };
  if (shortcuts[event.key]) {
    stopReplay();
    event.preventDefault();
    leaveReviewLine();
    seek(shortcuts[event.key]);
  }
});

const openingDialog = byId('opening-dialog');
const openingSearch = byId('opening-search');
let openingOffset = 0;

async function drawOpeningCatalogue(append = false) {
  const results = byId('opening-results');
  const status = byId('opening-results-status');
  const more = byId('opening-more');
  const query = openingSearch.value;
  if (!append) { openingOffset = 0; results.replaceChildren(); }
  try {
    status.textContent = 'Loading openings…';
    const catalogue = await loadOpenings();
    if (query !== openingSearch.value || !openingDialog.open) return;
    const { rows, total } = catalogue.search(query, openingOffset);
    status.textContent = total ? total.toLocaleString() + ' matching lines' : 'No openings match that search.';
    for (const row of rows) {
      const detail = create('details', 'opening-result');
      const label = create('summary', '', row.eco + ' · ' + row.name);
      const load = create('button', 'button', 'Load in Analyse');
      load.type = 'button';
      load.addEventListener('click', () => {
        openingDialog.close();
        if (mode !== 'position') setMode('position');
        branchBase = 0;
        branch = River.fromPGN(row.pgn);
        active = 'branch';
        refresh();
      });
      detail.append(label, create('p', '', row.pgn), load);
      results.append(detail);
    }
    openingOffset += rows.length;
    more.hidden = openingOffset >= total;
  } catch {
    status.textContent = 'The opening catalogue could not be loaded. Reopen the explorer to retry.';
    more.hidden = true;
  }
}

openingSearch.addEventListener('input', () => drawOpeningCatalogue());
byId('opening-more').addEventListener('click', () => drawOpeningCatalogue(true));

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
const recovered = recoverReview();
if (recovered) {
  try {
    const game = River.fromPGN(recovered.pgn);
    game.seek(recovered.index);
    installReview({ game, pgn: recovered.pgn, source: { provider: 'pgn' } }, { cursor: recovered.index });
  } catch { refresh(); }
} else refresh();

loadOpenings().then(() => {
  if (mode === 'play') sparring.paint();
  else if (mode !== 'home') { drawBoard(); if (mode === 'review') { drawReview(); if (!reviewGame) library.render(); } }
}).catch(() => {});
