import { displayFortune, fortuneValue } from './fortune.js';
import { ledgerAccuracy, ledgerPerformance, gradeReason, ledgerLabels, phaseNames } from './ledger.js';
import { seatsFor, seatPortrait } from './seats.js';
import { decisionSwing, momentName, reviewError, reviewGrade } from './review-trail.js';
import { pearlLine } from './hand.js';
import { seal } from './icons.js';

const node = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};
const id = name => document.getElementById(name);
const annotations = { Brilliant: '!!', Great: '!', Inaccuracy: '?!', Mistake: '?', Blunder: '??' };

export function gradeBadge(label) {
  const mark = node('span', 'grade-mark', annotations[label]);
  if (!annotations[label]) mark.innerHTML = seal('grade' + (label === 'Pending' ? 'Unrated' : label));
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

function coachSeal() {
  const crest = node('span', 'coach-seal');
  crest.innerHTML = seal('compass');
  return crest;
}

function playerCard(seat, accuracy) {
  const card = node('div', 'seat-card');
  card.dataset.color = seat.color.toLowerCase();
  const avatar = node('span', 'seat-avatar', Array.from(seat.name).slice(0, 2).join('').toUpperCase());
  const details = node('div', 'seat-details');
  details.append(node('strong', 'seat-name', seat.name), node('span', 'seat-side', seat.color + (seat.rating ? ' · ' + seat.rating + ' Elo' : '')));
  const score = node('div', 'seat-accuracy');
  score.append(node('strong', 'mono', accuracy === null ? '—' : accuracy + '%'), node('span', 'section-note', 'Accuracy'));
  card.append(avatar, details, score);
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

export function drawReviewOverview(report, headers, tiles) {
  const players = id('review-players');
  const summary = id('review-summary');
  const key = JSON.stringify([headers, report.entries.map(entry => [reviewGrade(entry), entry.pointLoss, entry.phase, entry.decided, entry.best?.score, entry.played?.score])]);
  if (players.dataset.key === key) return;
  players.dataset.key = key;
  const seats = seatsFor(headers);
  const sides = ['w', 'b'].map(color => report.entries.filter(entry => entry.color === color));
  players.replaceChildren(...seats.map((seat, index) => playerCard(seat, ledgerAccuracy(sides[index]))));
  const table = node('table', 'grade-table');
  const head = node('thead');
  const row = node('tr');
  row.append(node('th', '', 'Move grades'), node('th', '', 'White'), node('th', '', 'Black'));
  head.append(row);
  const body = node('tbody');
  const labels = [...ledgerLabels];
  if (report.entries.some(entry => reviewGrade(entry) === 'Book')) labels.splice(labels.indexOf('Best'), 0, 'Book');
  if (report.entries.some(entry => entry.label === 'Unrated')) labels.push('Unrated');
  for (const label of labels) {
    const line = node('tr');
    line.dataset.quality = label.toLowerCase();
    const header = node('th');
    header.scope = 'row';
    header.append(gradeBadge(label), node('span', '', label));
    line.append(header, ...sides.map((entries, index) => {
      const cell = node('td', 'mono');
      const total = entries.filter(entry => reviewGrade(entry) === label).length;
      if (!total) cell.textContent = '0';
      else {
        const jump = button(String(total), 'review-grade-filter');
        jump.dataset.grade = label;
        jump.dataset.side = ['w', 'b'][index];
        jump.setAttribute('aria-label', total + ' ' + label + ' moves for ' + seats[index].color);
        cell.append(jump);
      }
      return cell;
    }));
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
  const result = ({ '1-0': seats[0].name + ' won · 1–0', '0-1': seats[1].name + ' won · 0–1',
    '1/2-1/2': 'Draw · ½–½' })[headers.Result] ?? 'Game in progress';
  const overview = node('h2', 'review-result', result);
  const pivotal = report.entries.filter(entry => !entry.decided && reviewError.has(entry.label))
    .sort((a, b) => decisionSwing(b) - decisionSwing(a));
  const strong = report.entries.find(entry => entry.label === 'Brilliant') ??
    report.entries.find(entry => entry.label === 'Great');
  const turning = pivotal.find(entry => entry.best && entry.played && fortuneValue(entry.best.score) > 70 &&
    fortuneValue(entry.played.score) < -70);
  const lessons = node('section', 'review-moments');
  const picks = [['Strong decision', strong], ['Costly error', pivotal[0]], ['Advantage reversed', turning]];
  for (const [label, entry] of picks) {
    if (!entry || lessons.querySelector('[data-review-index="' + entry.index + '"]')) continue;
    const choice = button('', 'review-jump');
    const caption = node('span', 'review-moment-caption');
    caption.append(node('strong', '', momentName(entry, tiles[entry.index - 1])), node('small', '', label));
    const arrow = node('span', 'review-moment-arrow');
    arrow.innerHTML = seal('right');
    choice.append(gradeBadge(reviewGrade(entry)), caption, arrow);
    choice.dataset.reviewIndex = entry.index;
    lessons.append(choice);
  }
  const overviewText = node('div', 'review-callout');
  overviewText.append(overview);
  if (pivotal.length) overviewText.append(node('p', '', 'Start with ' + momentName(pivotal[0], tiles[pivotal[0].index - 1]) + ', the biggest missed chance.'));
  else if (strong) overviewText.append(node('p', '', 'Look for ' + momentName(strong, tiles[strong.index - 1]) + ', one of the strongest moves.'));
  id('review-result').replaceChildren(coachSeal(), overviewText);
  const breakdown = node('section', 'review-breakdown');
  breakdown.append(table);
  const metrics = node('section', 'review-metrics');
  const competitive = sides.map(entries => ledgerAccuracy(entries, true));
  const performance = sides.map((entries, index) => ledgerPerformance(entries, Number(seats[1 - index].rating)));
  for (const [name, values, description] of [
    ['Competitive accuracy', competitive.map(value => value == null ? '—' : value + '%'), 'Accuracy in positions that remain competitive'],
    ['Estimated Elo', performance.map(value => value ? value.low + '–' + value.high : '—'), 'Experimental performance range for this game'],
  ]) {
    if (values.every(value => value === '—')) continue;
    const row = node('div', 'phase-row');
    row.title = description;
    row.append(node('span', '', name), ...values.map(value => node('strong', 'mono', value)));
    metrics.append(row);
  }
  const highlights = node('details', 'review-phases review-highlights');
  if (lessons.children.length) highlights.append(node('summary', '', 'Highlights'), lessons);
  summary.replaceChildren(breakdown, metrics, phases, highlights);
}

export function drawMoveGrade(entry, move, pinned, pending, complete) {
  const panel = id('review-selection');
  const key = JSON.stringify([entry, move?.before, move?.lan, pinned, pending, complete]);
  if (panel.dataset.key === key) return;
  panel.dataset.key = key;
  panel.replaceChildren();
  if (!move) {
    delete panel.dataset.quality;
    panel.append(node('p', 'review-callout', 'Starting position. Select a move to review.'));
    return;
  }
  const label = pinned ? 'Best' : reviewGrade(entry) ?? (pending ? 'Pending' : 'Unrated');
  panel.dataset.quality = label.toLowerCase();
  const coach = node('div', 'review-coach');
  const message = node('div', 'review-callout');
  const title = node('div', 'grade-title');
  const alternative = entry?.best && pearlLine(move.before, entry.best.pv.slice(0, 1))[0]?.san;
  const fullMove = move.before.split(' ')[5];
  const notation = fullMove + (move.color === 'w' ? '. ' : '… ') + (pinned && alternative ? alternative : move.san);
  const heading = node('h3', 'grade-heading');
  heading.append(node('span', 'grade-san mono', notation), node('span', 'grade-label', pinned ? 'Best alternative' : label));
  title.append(gradeBadge(label), heading);
  const score = pinned ? entry?.best?.score : entry?.played?.score;
  if (score) {
    const whiteScore = node('strong', 'coach-score mono', displayFortune(score, move.color === 'w' ? 1 : -1));
    whiteScore.title = 'Evaluation from White’s perspective';
    title.append(whiteScore);
  }
  const reason = label === 'Book' ? entry.book.name : pending ? 'This position is still being analysed.' : gradeReason(entry, move, pinned);
  message.append(title, node('p', 'grade-reason', reason));
  coach.append(coachSeal(), message);
  panel.append(coach);

  if (!entry) return;
  const actions = node('div', 'review-links');
  const explain = button('Explain', 'review-explain');
  explain.setAttribute('aria-controls', 'review-explanation');
  explain.setAttribute('aria-expanded', 'false');
  actions.append(explain);
  if (entry.best && entry?.played && entry.best.pv[0] !== entry.played.pv[0] && alternative) {
    const toggle = pinned ? button('Played move', 'review-return') : button('Best · ' + alternative, 'review-best');
    if (!pinned) toggle.dataset.reviewIndex = String(entry.index);
    actions.append(toggle);
  }
  if (entry?.best && complete && !pinned && reviewError.has(entry.label)) actions.append(button('Try again', 'review-try'));
  panel.append(actions);

  const detail = node('div', 'review-depth');
  detail.id = 'review-explanation';
  detail.hidden = true;
  if (entry.book) detail.append(node('p', 'review-book', entry.book.eco + ' · ' + entry.book.name));
  if (entry.best && entry.played) {
    const scores = node('p', 'review-continuation');
    scores.append(node('strong', '', (move.color === 'w' ? 'White' : 'Black') + ' perspective'),
      node('span', 'mono', 'Best ' + displayFortune(entry.best.score) + ' · Played ' + displayFortune(entry.played.score)));
    detail.append(scores);
    const lineData = pinned ? entry.best : entry.played;
    const continuation = pearlLine(move.before, lineData.pv.slice(0, 6));
    if (continuation.length > 1) detail.append(node('p', 'mono', continuation.map(tile => tile.san).join(' ')));
    if (entry.depth) detail.append(node('p', 'section-note', 'Depth ' + entry.depth + (entry.provisional ? ' · Quick pass' : '')));
  }
  if (complete && !pinned && !entry.exact) detail.append(button('Check deeper', 'review-deeper'));
  panel.append(detail);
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
  svg.setAttribute('preserveAspectRatio', 'none');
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
  for (const fraction of [0, .25, .5, .75, 1]) {
    const ply = Math.round(fraction * Math.max(1, report.total - 1)) + 1;
    const anchor = fraction === 0 ? 'start' : fraction === 1 ? 'end' : 'middle';
    const label = mark('text', { x: part(ply), y: 112, class: 'graph-axis', 'text-anchor': anchor });
    label.textContent = Math.ceil(ply / 2);
    svg.append(label);
  }
  const paths = report.entries.filter(entry => entry.played);
  if (index > 0) svg.append(mark('line', { x1: part(index), x2: part(index), y1: 10, y2: 102, class: 'graph-cursor' }));
  if (paths.length) {
    const points = paths.map(entry => part(entry.index) + ',' + height(entry)).join(' ');
    svg.append(mark('polygon', { points: part(paths[0].index) + ',57 ' + points + ' ' + part(paths.at(-1).index) + ',57', class: 'graph-fill' }),
      mark('polyline', { points, class: 'graph-line' }));
    for (const entry of paths) {
      const selected = entry.index === index;
      if (!selected && !['Blunder', 'Mistake', 'Miss', 'Brilliant', 'Great'].includes(entry.label)) continue;
      const point = mark('circle', { cx: part(entry.index), cy: height(entry), r: selected ? 6 : 3,
        'data-quality': reviewGrade(entry).toLowerCase(), class: 'graph-point' });
      const tip = mark('title', {});
      tip.textContent = momentName(entry) + ' · ' + entry.label + ' · ' +
        displayFortune(entry.played.score, entry.color === 'w' ? 1 : -1) + ' for White';
      point.append(tip);
      svg.append(point);
    }
  }
  svg.addEventListener('click', event => {
    if (!report.entries.length) return;
    const box = svg.getBoundingClientRect();
    const ratio = ((event.clientX - box.left) * 600 / box.width - 16) / 568;
    seek(Math.max(1, Math.min(report.entries.length, 1 + Math.round(ratio * (report.total - 1)))));
  });
  chart.append(svg, node('p', 'section-note', 'White above the centre line · Black below'));
}
