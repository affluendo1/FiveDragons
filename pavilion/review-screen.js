import { displayFortune, fortuneValue } from './fortune.js';
import { gradeReason, ledgerAccuracy, ledgerPerformance, phaseNames } from './ledger.js';
import { seatsFor, seatPortrait } from './seats.js';
import { decisionSwing, momentName, reviewError, reviewGrade, historyGrade, reviewChartValue } from './review-trail.js';
import { pearlLine } from './hand.js';
import { seal } from './icons.js';

const node = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};
const id = name => document.getElementById(name);
const gradeLabels = ['Brilliant', 'Great', 'Book', 'Best', 'Excellent', 'Good', 'Forced', 'Inaccuracy', 'Mistake', 'Miss', 'Blunder'];

export function gradeBadge(label) {
  const mark = node('span', 'grade-mark');
  const quality = label.toLowerCase();
  if (gradeLabels.includes(label) || label === 'Catastrophe') {
    const art = node('img');
    art.alt = '';
    art.draggable = false;
    art.src = import.meta.env.BASE_URL + 'grades/' + quality + '.webp';
    mark.classList.add('has-art');
    mark.append(art);
  } else mark.innerHTML = seal('gradeUnrated');
  mark.dataset.quality = quality;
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
  const accuracyLabel = accuracy === null ? '—' : accuracy + '%';
  score.setAttribute('aria-label', seat.color + ' accuracy ' + accuracyLabel);
  score.append(node('strong', 'mono', accuracyLabel));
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
  const expanded = summary.querySelector('.review-classifications')?.open ?? false;
  const phaseExpanded = summary.querySelector('.review-phases')?.open ?? false;
  const playerLabels = node('div', 'scorecard-player-label');
  playerLabels.append(node('span', '', 'Players'), node('span', '', 'Accuracy'));
  players.replaceChildren(playerLabels, ...seats.map((seat, index) => playerCard(seat, ledgerAccuracy(sides[index]))));
  const table = node('table', 'grade-table');
  const head = node('thead');
  const row = node('tr');
  row.append(node('th', '', 'Classification'), node('th', '', 'White'), node('th', '', 'Symbol'), node('th', '', 'Black'));
  head.append(row);
  const body = node('tbody');
  const labels = report.entries.some(entry => entry.label === 'Catastrophe')
    ? [...gradeLabels, 'Catastrophe'] : gradeLabels;
  const collapsed = new Set(['Brilliant', 'Great', 'Best', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);
  for (const label of labels) {
    const line = node('tr');
    line.dataset.quality = label.toLowerCase();
    line.toggleAttribute('data-more-grade', !collapsed.has(label));
    const header = node('th', '', label);
    header.scope = 'row';
    const counts = sides.map((entries, index) => {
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
    });
    const symbol = node('td', 'classification-symbol');
    symbol.append(gradeBadge(label));
    line.append(header, counts[0], symbol, counts[1]);
    body.append(line);
  }
  table.append(head, body);
  const phases = node('details', 'review-phases');
  phases.open = phaseExpanded;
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
  id('review-result').replaceChildren(coachSeal(), overviewText);
  const highlights = node('section', 'review-highlights');
  highlights.append(node('h2', '', 'Highlights'), lessons);
  highlights.hidden = !lessons.children.length;

  const breakdown = node('section', 'review-breakdown');
  breakdown.append(table);
  const classification = node('details', 'review-classifications');
  classification.open = expanded;
  const disclosure = node('summary');
  disclosure.setAttribute('aria-label', 'Toggle all classifications');
  disclosure.title = 'Toggle all classifications';
  disclosure.innerHTML = seal('down');
  classification.append(disclosure);
  breakdown.append(classification);

  const metrics = node('section', 'review-metrics');
  const competitive = sides.map(entries => ledgerAccuracy(entries, true));
  const performance = sides.map((entries, index) => ledgerPerformance(entries, Number(seats[1 - index].rating)));
  metrics.append(node('h2', '', 'Game performance'));
  for (const [name, values] of [
    ['Competitive accuracy', competitive.map(value => value == null ? '—' : value + '%')],
    ['Game rating', performance.map(value => value ? '≈' + value.estimate : '—')],
  ]) {
    const row = node('div', 'phase-row');
    const label = node('span', '', name);
    if (name === 'Game rating') label.title = 'Rough performance estimate from one game against the recorded opponent.';
    row.append(label, ...values.map(value => node('strong', 'rating-value mono', value)));
    metrics.append(row);
  }
  summary.replaceChildren(highlights, breakdown, metrics, phases);
}

export function drawMoveGrade(entry, move, preview, loading) {
  const panel = id('review-selection');
  const best = preview === 'best';
  const label = move ? best ? 'Best' : reviewGrade(entry) ?? (loading ? 'Pending' : 'Unrated') : null;
  const score = best ? entry?.best?.score : entry?.played?.score;
  const shown = best && entry?.best ? pearlLine(move.before, entry.best.pv.slice(0, 1))[0] ?? move : move;
  let reason = '';
  if (move) {
    if (label === 'Pending') reason = 'Still analysing this move.';
    else if (label === 'Book') reason = 'This follows the ' + entry.book.name + '.';
    else reason = gradeReason(entry, move, best);
  }
  const key = JSON.stringify([label, move?.before, shown?.san, score, reason]);
  if (panel.dataset.key === key) return;
  panel.dataset.key = key;
  panel.replaceChildren();
  const coach = node('div', 'review-coach');
  const message = node('div', 'review-callout');
  const title = node('div', 'grade-title');
  if (label) title.append(gradeBadge(label));
  const heading = node('h3', 'grade-heading');
  if (shown) {
    const fullMove = move.before.split(' ')[5];
    heading.append(node('span', 'grade-san mono', fullMove + (shown.color === 'w' ? '. ' : '… ') + shown.san));
  } else heading.textContent = 'Starting position';
  if (label) heading.append(node('span', 'grade-label', best ? 'Best move' : label));
  title.append(heading);
  panel.dataset.quality = label?.toLowerCase() ?? '';
  if (score && move) {
    const number = node('strong', 'coach-score mono', displayFortune(score, move.color === 'w' ? 1 : -1));
    number.title = 'Evaluation from White’s perspective';
    title.append(number);
  }
  message.append(title);
  if (reason) message.append(node('p', 'grade-reason', reason));
  coach.append(coachSeal(), message);
  panel.append(coach);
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
  svg.setAttribute('viewBox', '0 0 600 108');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Evaluation by move from White’s perspective');
  const part = entry => 16 + 568 * (entry - 1) / Math.max(1, report.total - 1);
  const range = report.entries.reduce((max, entry) => entry.played?.score.type === 'cp'
    ? Math.max(max, Math.abs(entry.played?.score.value)) : max, 1200);
  const height = entry => 56 - 49 * reviewChartValue(entry.played.score, range) * (entry.color === 'w' ? 1 : -1);
  const mark = (tag, params) => {
    const shape = document.createElementNS(namespace, tag);
    for (const [name, value] of Object.entries(params)) shape.setAttribute(name, value);
    return shape;
  };
  svg.append(mark('line', { x1: 11, x2: 589, y1: 56, y2: 56, class: 'graph-mid' }));
  const paths = report.entries.filter(entry => entry.played);
  if (index > 0) svg.append(mark('line', { x1: part(index), x2: part(index), y1: 10, y2: 102, class: 'graph-cursor' }));
  if (paths.length) {
    const points = paths.map(entry => part(entry.index) + ',' + height(entry)).join(' ');
    svg.append(mark('polygon', { points: part(paths[0].index) + ',56 ' + points + ' ' + part(paths.at(-1).index) + ',56', class: 'graph-fill' }),
      mark('polyline', { points, class: 'graph-line' }));
    for (const entry of paths) {
      const selected = entry.index === index;
      if (!selected && !historyGrade(entry)) continue;
      const point = mark('circle', { cx: part(entry.index), cy: height(entry), r: selected ? 6 : 3,
        'data-quality': historyGrade(entry)?.toLowerCase() ?? '', class: 'graph-point' });
      const tip = mark('title', {});
      tip.textContent = momentName(entry) + ' · ' + (historyGrade(entry) ?? 'Evaluation') + ' · ' +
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
  const axis = node('div', 'review-axis');
  const moveTotal = Math.ceil(report.total / 2);
  const ticks = new Set([0, .25, .5, .75, 1].map(fraction => Math.round(fraction * (moveTotal - 1)) + 1));
  for (const tick of ticks) axis.append(node('span', '', String(tick)));
  chart.append(svg, axis);
}
