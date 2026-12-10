import { displayFortune, fortuneValue } from './fortune.js';
import { ledgerAccuracy, ledgerPerformance, gradeReason, ledgerLabels, phaseNames } from './ledger.js';
import { seatsFor, seatPortrait } from './seats.js';
import { pearlLine } from './hand.js';

const node = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};
const id = name => document.getElementById(name);
const gradeMarks = {
  Brilliant: '✦', Great: '↑', Best: '◆', Excellent: '+', Good: '✓',
  Forced: '→', Inaccuracy: '~', Mistake: '!', Miss: '↶', Blunder: '×', Unrated: '–',
};

function badge(label) {
  const mark = node('span', 'grade-mark', gradeMarks[label] ?? '◆');
  mark.dataset.quality = label.toLowerCase();
  mark.setAttribute('aria-hidden', 'true');
  return mark;
}

function button(label, action) {
  const element = node('button', 'button', label);
  element.type = 'button';
  element.dataset.action = action;
  return element;
}

function playerCard(seat, accuracy, performance) {
  const card = node('div', 'seat-card');
  card.dataset.color = seat.color.toLowerCase();
  const avatar = node('span', 'seat-avatar', Array.from(seat.name).slice(0, 2).join('').toUpperCase());
  const details = node('div', 'seat-details');
  details.append(node('strong', 'seat-name', seat.name), node('span', 'seat-side', seat.color + (seat.rating ? ' · ' + seat.rating + ' PGN Elo' : '')));
  const score = node('div', 'seat-accuracy');
  score.append(node('strong', 'mono', accuracy ?? '—'), node('span', 'section-note', 'BestMove Chess accuracy'));
  card.append(avatar, details, score);
  const played = node('div', 'seat-accuracy');
  played.append(node('strong', 'mono', performance ? '≈' + performance : '—'), node('span', 'section-note', 'Played Elo estimate'));
  played.title = performance ? 'A rough estimate from this game’s engine-scored decisions' : 'Requires at least eight scored decisions per side after the first four moves';
  card.append(played);
  seatPortrait(seat).then(source => {
    if (!source || !avatar.isConnected) return;
    const image = node('img');
    image.alt = '';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('load', () => avatar.replaceChildren(image), { once: true });
    image.src = source;
  });
  return card;
}

export function drawReviewOverview(report, headers) {
  const players = id('review-players');
  const summary = id('review-summary');
  const key = JSON.stringify([headers, report.entries.map(entry => [entry.label, entry.pointLoss, entry.phase, entry.best?.score])]);
  if (players.dataset.key === key) return;
  players.dataset.key = key;
  const seats = seatsFor(headers);
  const sides = ['w', 'b'].map(color => report.entries.filter(entry => entry.color === color));
  players.replaceChildren(...seats.map((seat, index) => playerCard(seat, ledgerAccuracy(sides[index]), ledgerPerformance(sides[index]))));
  const table = node('table', 'grade-table');
  const head = node('thead');
  const row = node('tr');
  row.append(node('th', '', 'Move grades'), node('th', '', 'White'), node('th', '', 'Black'));
  head.append(row);
  const body = node('tbody');
  const labels = report.entries.some(entry => entry.label === 'Unrated') ? [...ledgerLabels, 'Unrated'] : ledgerLabels;
  for (const label of labels) {
    const line = node('tr');
    line.dataset.quality = label.toLowerCase();
    const header = node('th');
    header.scope = 'row';
    header.append(badge(label), node('span', '', label));
    line.append(header, ...sides.map(entries => node('td', 'mono', String(entries.filter(entry => entry.label === label).length))));
    body.append(line);
  }
  table.append(head, body);
  const phases = node('details', 'review-phases');
  const heading = node('summary', '', 'Accuracy by phase');
  phases.append(heading);
  for (const phase of phaseNames) {
    const row = node('div', 'phase-row');
    row.append(node('span', '', phase), ...sides.map(entries => node('strong', 'mono',
      ledgerAccuracy(entries.filter(entry => entry.phase === phase)) ?? '—')));
    phases.append(row);
  }
  summary.replaceChildren(table, phases);
}

export function drawMoveGrade(entry, move, pinned, pending) {
  const panel = id('review-selection');
  const key = JSON.stringify([entry, move?.before, move?.lan, pinned, pending]);
  if (panel.dataset.key === key) return;
  panel.dataset.key = key;
  panel.replaceChildren();
  if (!move) {
    delete panel.dataset.quality;
    panel.append(node('h3', 'grade-heading', 'Starting position'), node('p', '', 'Use the board arrows, graph, or move history to review a move.'));
    return;
  }
  const label = entry?.label ?? (pending ? 'Pending' : 'Unrated');
  panel.dataset.quality = pinned ? 'best' : label.toLowerCase();
  const title = node('div', 'grade-title');
  const heading = node('h3', 'grade-heading', pinned ? 'Best alternative' : label);
  const alternative = entry?.best && pearlLine(move.before, entry.best.pv.slice(0, 1))[0]?.san;
  const shown = pinned && alternative ? alternative : move.san;
  const san = node('span', 'grade-san mono', shown);
  const fullMove = move.before.split(' ')[5];
  san.textContent = fullMove + (move.color === 'w' ? '. ' : '… ') + shown;
  title.append(badge(pinned ? 'Best' : label), heading, san);
  panel.append(title, node('p', 'grade-reason', pending ? 'The review will score this move when it reaches this position.' : gradeReason(entry, move, pinned)));
  if (entry?.book && !pinned) panel.append(node('p', 'review-book', 'Book move · ' + entry.book.eco + ' ' + entry.book.name));
  if (entry?.provisional) panel.append(node('small', 'section-note', 'Quick-pass estimate'));

  if (entry?.best && entry.played) {
    const playedLabel = displayFortune(entry.played.score);
    const bestLabel = displayFortune(entry.best.score);
    const scores = node('div', 'grade-scores');
    scores.append(node('span', '', 'Played ' + move.san + ' ' + playedLabel));
    if (alternative && entry.label !== 'Best' && entry.best.pv[0] !== entry.played.pv[0]) {
      scores.append(node('span', '', 'Best ' + alternative + ' ' + bestLabel));
      const toggle = pinned ? button('Return to played move', 'review-return') : button('Show best move', 'review-best');
      if (!pinned) toggle.dataset.reviewIndex = String(entry.index);
      panel.append(scores, toggle);
    } else panel.append(scores);
    scores.title = entry.depth ? 'Engine scores for the mover at depth ' + entry.depth : 'Score from the finished position';
    const entryLine = pinned ? entry.best : entry.played;
    const continuation = pearlLine(move.before, entryLine.pv.slice(0, 6));
    if (continuation.length > 1) {
      const line = node('p', 'review-continuation');
      line.append(node('strong', '', 'Engine line'), node('span', 'mono', continuation.map(tile => tile.san).join(' ')));
      panel.append(line);
    }
  }
}

export function drawReviewChart(report, index, seek) {
  const chart = id('review-chart');
  const key = JSON.stringify([report.total, index, report.entries.map(entry => [entry.label, entry.played?.score])]);
  if (chart.dataset.key === key) return;
  chart.dataset.key = key;
  chart.replaceChildren();
  if (!report.total) return;
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('viewBox', '0 0 600 114');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'White evaluation by move. Select a point or use move history.');
  const part = entry => 16 + 568 * (entry - 1) / Math.max(1, report.total - 1);
  const height = entry => 57 - 46 * Math.tanh(fortuneValue(entry.played.score) * (entry.color === 'w' ? 1 : -1) / 480);
  const mark = (tag, params) => {
    const shape = document.createElementNS(namespace, tag);
    for (const [name, value] of Object.entries(params)) shape.setAttribute(name, value);
    return shape;
  };
  svg.append(mark('line', { x1: 11, x2: 589, y1: 57, y2: 57, class: 'graph-mid' }));
  const paths = report.entries.filter(entry => entry.played);
  if (paths.length) {
    const points = paths.map(entry => part(entry.index) + ',' + height(entry)).join(' ');
    svg.append(mark('polygon', { points: part(paths[0].index) + ',57 ' + points + ' ' + part(paths.at(-1).index) + ',57', class: 'graph-fill' }),
      mark('polyline', { points, class: 'graph-line' }));
    for (const entry of paths) {
      const selected = entry.index === index;
      if (!selected && !['Blunder', 'Mistake', 'Miss', 'Brilliant', 'Great'].includes(entry.label)) continue;
      svg.append(mark('circle', { cx: part(entry.index), cy: height(entry), r: selected ? 7 : 4,
        'data-quality': entry.label.toLowerCase(), class: 'graph-point' }));
    }
  }
  svg.addEventListener('click', event => {
    if (!report.entries.length) return;
    const box = svg.getBoundingClientRect();
    const ratio = ((event.clientX - box.left) * 600 / box.width - 16) / 568;
    seek(Math.max(1, Math.min(report.entries.length, 1 + Math.round(ratio * (report.total - 1)))));
  });
  chart.append(node('p', 'section-note', 'White evaluation by move'), svg);
}
