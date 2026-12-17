import { inspectCoach } from './coach-inspector.js';
import { conversationalCoach, conversationalExplanation, explainObservedMove, explainOnPlayedBoard, safeProse } from './coach-language.js';
import { currentOpenings } from './openings.js';
import { reviewNarrative } from './review-narrative.js';
import { displayFortune } from './fortune.js';
import { phaseNames } from './ledger.js';
import { seatsFor, seatPortrait } from './seats.js';
import { decisionSwing, momentName, reviewGrade, historyGrade, reviewChartValue, reviewError } from './review-trail.js';
import { seal } from './icons.js';
import { coachHighlight, coachSummary } from './coach-dialogue.js';
import { explainReview } from './coach-explain.js';
import { createPieceHistory } from './piece-history.js';
import { refinementCopy, refinementDemo, refinementFacts } from './coach-refinement.js';
import { Chess } from 'chess.js';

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

export function drawReviewOverview(report, headers, tiles, viewer, personality) {
  const players = id('review-players');
  const summary = id('review-summary');
  const key = JSON.stringify([viewer, personality, headers, currentOpenings()?.provenance.commit, report.entries.map(entry => [reviewGrade(entry), entry.pointLoss, entry.phase, entry.decided, entry.best?.score, entry.played?.score, entry.tactical])]);
  if (players.dataset.key === key) return;
  players.dataset.key = key;
  const seats = seatsFor(headers);
  const sides = report.sides;
  const expanded = summary.querySelector('.review-classifications')?.open ?? false;
  const phaseExpanded = summary.querySelector('.review-phases')?.open ?? false;
  const playerLabels = node('div', 'scorecard-player-label');
  playerLabels.append(node('span', '', 'Players'), node('span', '', 'Accuracy'));
  players.replaceChildren(playerLabels, ...seats.map((seat, index) => playerCard(seat, sides[index].accuracy)));
  const table = node('table', 'grade-table');
  const head = node('thead');
  const row = node('tr');
  row.append(node('th', '', 'Classification'), node('th', '', 'White'), node('th', '', 'Symbol'), node('th', '', 'Black'));
  head.append(row);
  const body = node('tbody');
  const extra = ['Catastrophe', 'Unrated'].filter(label => sides.some(side => side.counts[label]));
  const labels = [...gradeLabels, ...extra];
  const collapsed = new Set(['Brilliant', 'Great', 'Best', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);
  for (const label of labels) {
    const line = node('tr');
    line.dataset.quality = label.toLowerCase();
    line.toggleAttribute('data-more-grade', !collapsed.has(label));
    const header = node('th', '', label);
    header.scope = 'row';
    const cells = sides.map(({ counts }, index) => {
      const cell = node('td', '');
      const total = counts[label] ?? 0;
      if (!total) cell.append(node('span', 'classification-count', '0'));
      else {
        const jump = button(String(total), 'review-grade-filter');
        jump.classList.add('classification-count');
        jump.dataset.grade = label;
        jump.dataset.side = ['w', 'b'][index];
        jump.setAttribute('aria-label', total + ' ' + label + ' moves for ' + seats[index].color);
        cell.append(jump);
      }
      return cell;
    });
    const symbol = node('td', 'classification-symbol');
    symbol.append(gradeBadge(label));
    line.append(header, cells[0], symbol, cells[1]);
    body.append(line);
  }
  table.append(head, body);
  const phases = node('details', 'review-phases');
  phases.open = phaseExpanded;
  const heading = node('summary', '', 'Accuracy by phase');
  phases.append(heading);
  for (const phase of phaseNames) {
    const row = node('div', 'phase-row');
    row.append(node('span', '', phase), ...sides.map(side => node('strong', 'mono', side.phases[phase] ?? '—')));
    phases.append(row);
  }
  const result = ({ '1-0': seats[0].name + ' won · 1–0', '0-1': seats[1].name + ' won · 0–1',
    '1/2-1/2': 'Draw · ½–½' })[headers.Result] ?? 'Game in progress';
  const overview = node('h2', 'review-result', result);
  const lessons = node('section', 'review-moments');
  for (const { label, index, coach } of reviewHighlights(report, tiles, viewer, personality)) {
    const entry = report.entries[index - 1];
    const choice = button('', 'review-jump');
    const caption = node('span', 'review-moment-caption');
    caption.append(node('strong', '', momentName(entry, tiles[entry.index - 1])), node('small', '', label));
    const arrow = node('span', 'review-moment-arrow');
    arrow.innerHTML = seal('right');
    if (coach) choice.title = coach;
    choice.append(gradeBadge(reviewGrade(entry)), caption, arrow);
    choice.dataset.reviewIndex = entry.index;
    choice.dataset.quality = reviewGrade(entry).toLowerCase();
    lessons.append(choice);
  }
  const overviewText = node('div', 'review-callout');
  overviewText.append(overview);
  const summaryNote = coachSummary(report.entries, headers, tiles, personality);
  const coachParagraph = id('review-coach-summary');
  coachParagraph.textContent = reviewSummaryText(summaryNote);
  coachParagraph.dataset.coachScenario = summaryNote?.scenario ?? summaryNote?.id ?? '';
  coachParagraph.dataset.coachVariant = summaryNote?.id ?? '';
  coachParagraph.hidden = !coachParagraph.textContent;
  if (summaryNote?.trace) inspectCoach(coachParagraph, summaryNote.trace);
  id('review-result').replaceChildren(overviewText);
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
  const competitive = sides.map(side => side.competitive);
  const performance = sides.map(side => side.performance);
  metrics.append(node('h2', '', 'Game performance'));
  for (const [name, values] of [
    ['Competitive accuracy', competitive.map(value => value == null ? '—' : value + '%')],
    ['Game rating', performance.map(value => value ? '≈' + value.estimate : '—')],
  ]) {
    const row = node('div', 'phase-row');
    const label = node('span', '', name);
    if (name === 'Game rating') label.title = 'A rough single-game estimate based on decision quality and available rating context.';
    else label.title = 'Weights consequential and difficult decisions more heavily, including challenging conversions.';
    row.append(label, ...values.map(value => node('strong', 'rating-value mono', value)));
    metrics.append(row);
  }
  const narrative = reviewNarrative(report.entries, tiles, headers);
  const timeline = node('section', 'review-tactical-summary');
  if (narrative.turns.length || narrative.episodes.length) {
    timeline.append(node('h2', '', 'How the game changed'));
    if (narrative.turns.length) {
      for (const event of narrative.turns) {
        const title = event.type === 'equaliser' ? 'Position equalised' : (event.beneficiary === 'w' ? 'White' : 'Black') + ' took the advantage';
        const jump = button(event.move + ' · ' + title, 'review-jump');
        jump.dataset.reviewIndex = event.ply;
        timeline.append(jump);
      }
    }
    const evidence = node('details', 'tactical-details');
    evidence.append(node('summary', '', 'Tactical findings · ' + narrative.episodes.length));
    evidence.append(node('p', '', 'Findings from the searched or recorded lines. Each episode is counted once per side and outcome.'));
    for (const [label, lifecycle] of [['Created', 'created'], ['Played out', 'executed'], ['Missed', 'missed'], ['Allowed', 'allowed'], ['Prevented', 'prevented'], ['Refuted', 'refuted']]) {
      const found = narrative.episodes.filter(event => event.lifecycle === lifecycle);
      if (!found.length) continue;
      evidence.append(node('h3', '', label));
      for (const event of found) {
        const jump = button(momentName(report.entries[event.ply - 1]) + ' · ' + event.title, 'review-jump');
        jump.dataset.reviewIndex = event.ply;
        evidence.append(jump);
      }
    }
    if (narrative.episodes.length) timeline.append(evidence);
  }
  summary.replaceChildren(highlights, ...(timeline.childNodes.length ? [timeline] : []), breakdown, metrics, phases);
}

const coachLanguage = import.meta.env?.DEV && typeof location !== 'undefined' &&
  new URLSearchParams(location.search).get('coach-language');
export const editorialCoachPreview = coachLanguage === 'bible51' || coachLanguage === 'bible52';
export const bible52Preview = coachLanguage === 'bible52';

export function recordedExplanation(game, entries, index, viewer, voice, lens) {
  const editorial = lens?.explain(index);
  const move = game.tiles[index];
  const data = explainReview(entries, game.tiles, game.headers, index, viewer, voice) ??
    { source: 'recorded', moves: [move], arrows: [], dialogue: { personality: voice } };
  if (!data.moves.length) return { ...data, source: 'recorded', moves: [move] };
  const latestCaptures = data.source === 'recorded' && index >= 3 && game.tiles.slice(index - 3, index + 1);
  const recordedExchange = latestCaptures && latestCaptures[0].captured === 'q' &&
    latestCaptures.every(tile => tile.captured && !tile.promotion) &&
    createPieceHistory(game.root, game.tiles.slice(0, index + 1)).recordedQueenExchangeAt(index + 1);
  if (recordedExchange) return { ...data, recordedExchange, moves: latestCaptures, arrows: [] };
  const facts = refinementFacts(move, entries[index], game.tiles.slice(0, index), game.tiles[index + 1]);
  const copy = refinementCopy(move, entries[index], facts, viewer, voice);
  const demo = !editorial && refinementDemo(move, facts, entries[index]);
  if (demo) return { ...data, ...demo, arrows: [] };
  if (editorial || copy.force || lens?.at(index)?.projection === 'defend-the-priest' ||
      explainOnPlayedBoard(move, entries[index], game.tiles[index - 1])) {
    return { ...data, editorial, source: 'recorded', moves: [move],
      arrows: editorial?.arrows ?? [{ code: move.lan, tone: 'best', label: 'P', role: 'Played', san: move.san }] };
  }
  return data;
}

export function reviewSummaryText(note) {
  const text = note?.text ?? '';
  return !safeProse(text) ? '' : text;
}

export function reviewHighlights(report, tiles, viewer, personality) {
  const swing = report.entries.reduce((largest, entry) => !entry.decided && reviewError.has(entry.label) &&
    decisionSwing(entry) > (largest ? decisionSwing(largest) : 0) ? entry : largest, null);
  return report.highlights.map(({ label, index }) => {
    const entry = report.entries[index - 1], move = tiles[index - 1];
    let coach = coachHighlight(entry, move, entry === swing, viewer, personality);
    if (coach && !safeProse(coach))
      coach = conversationalCoach({ text: coach, personality }, { move, entry, viewer, previous: tiles[index - 2] }).text;
    return { label, index, coach };
  });
}

export function reviewMoveDialogue(entry, move, preview, dialogue, context) {
  const explanation = context?.explanation;
  if (explanation) dialogue = conversationalExplanation(dialogue, explanation, { ...context, entry });
  else dialogue = conversationalCoach(dialogue, { ...context, move, entry,
    branch: preview === 'experiment' ? 'experimental' : 'recorded' });
  const editorial = context?.editorial;
  if (editorial?.text && safeProse(editorial.text) &&
      (explanation && context?.explicit || !dialogue?.silent && !dialogue?.absence)) {
    const { text, id, scenario, ...proof } = editorial;
    return { ...dialogue, text, id, scenario, trace: { ...dialogue?.trace, rendered: text,
      editorial: { ...proof, id, scenario } } };
  }
  if (!move || !dialogue) return dialogue;
  const shown = explanation?.moves[explanation.step - 1];
  const anchor = explanation?.source === 'alternative' ? Boolean(shown) && explanation.step === 1 :
    shown?.before === move.before && shown?.lan === move.lan;
  const copy = refinementCopy(move, entry, refinementFacts(move, entry, context?.history, context?.following), context?.viewer, dialogue.personality);
  const previousOrdinary = context?.ordinary;
  let text = dialogue.text;
  let kind, semanticQuality;
  if (!explanation && !dialogue.silent && !dialogue.absence && copy.ordinary &&
      (copy.force || !entry?.investment && !entry?.immediateMate && !dialogue.tacticalKey)) {
    text = copy.ordinary;
    kind = copy.kind;
  } else if (explanation && !explanation.recordedExchange && anchor && copy.explain &&
      (copy.kind !== 'comparison' || !dialogue.trace?.explanationProof || dialogue.trace?.explanationLimitation ||
        explanation.source === 'alternative' || entry?.critical?.label === 'Miss')) {
    text = copy.explain;
    kind = copy.kind;
    semanticQuality = kind === 'comparison' && /reason is unclear|needs more evidence/u.test(text) ? 'limited' : 'specific';
  } else if (explanation && anchor && previousOrdinary?.text &&
      (previousOrdinary.text === text || previousOrdinary.semantic?.kind &&
        previousOrdinary.semantic.kind === dialogue.trace?.naturalProposition?.kind &&
        !['immediate-recapture', 'recorded-queen-exchange'].includes(dialogue.trace?.explanationProof))) {
    const observed = explainObservedMove(move, context?.viewer);
    const replies = new Chess(move.after);
    const count = replies.isCheck() ? replies.moves().length : null;
    const supplement = count === 0 ? 'Checkmate ends the game because there is no legal reply.' :
      count === 1 ? 'There is only one legal reply to this check.' :
      count > 1 ? 'There are ' + count + ' legal replies to this check.' :
      ['legal-capture', 'pawn-advance'].includes(observed?.kind) && !previousOrdinary.text.includes(observed.text) ?
        observed.text : 'The available evidence does not establish a more specific consequence.';
    text = supplement;
    kind = 'supplement';
    semanticQuality = count !== null ? 'specific' : supplement === observed?.text ? 'board-observation' : 'unresolved';
  }
  return kind && safeProse(text) ? { ...dialogue, text, refinementKind: kind, semanticQuality,
    trace: { ...dialogue.trace, rendered: text, refinementKind: kind, semanticQuality } } : dialogue;
}

export function drawMoveGrade(entry, move, preview, dialogue, context) {
  dialogue = reviewMoveDialogue(entry, move, preview, dialogue, context);
  const explanation = context?.explanation;
  const editorial = context?.editorial;
  const panel = id('review-selection');
  const label = move ? reviewGrade(entry) ?? 'Unrated' : null;
  const score = entry?.played?.score;
  const shown = move;
  const reason = dialogue?.text;
  const key = JSON.stringify([preview,label, move?.before, shown?.san, score, reason, dialogue?.personality, dialogue?.events, dialogue?.absence, dialogue?.trace?.episode, dialogue?.trace?.viewer, editorial?.id, editorial?.ordinaryId,
    explanation && [explanation.source, explanation.step, explanation.moves.map(tile => tile.lan)]]);
  if (panel.dataset.key === key) return;
  panel.dataset.key = key;
  const focusedStep = panel.contains(document.activeElement) && document.activeElement.dataset.explainStep;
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
  if (label) heading.append(node('span', 'grade-label', label));
  title.append(heading);
  panel.dataset.quality = label?.toLowerCase() ?? '';
  if (score && move) {
    const number = node('strong', 'coach-score mono', displayFortune(score, move.color === 'w' ? 1 : -1));
    number.title = 'Evaluation from White’s perspective';
    title.append(number);
  }
  message.append(title);
  if (import.meta.env?.DEV && editorial?.activation === 'development-only')
    message.append(node('small', 'review-editorial-status', 'Unapproved editorial preview'));
  if (reason) {
    const text = node('p', 'grade-reason', reason);
    text.dataset.coachScenario = dialogue.scenario;
    text.dataset.coachVariant = dialogue.id;
    text.dataset.coachPersonality = dialogue.personality;
    if (editorial) {
      text.dataset.coachFingerprint = editorial.fingerprint;
      text.dataset.coachProjection = editorial.projection;
      text.dataset.coachEvidence = editorial.evidenceId;
      text.dataset.coachRowFingerprint = editorial.rowFingerprint;
      if (editorial.catalogueFingerprint) text.dataset.coachCatalogue = editorial.catalogueFingerprint;
      if (editorial.ordinaryId) text.dataset.ordinaryVariant = editorial.ordinaryId;
    }
    message.append(text);
  }
  if (explanation) message.append(explanationLine(explanation));
  coach.append(message);
  panel.append(coach);
  inspectCoach(panel, dialogue?.trace);
  for (const item of dialogue?.events ?? []) {
    const event = node('p', 'review-terminal-event', item.text);
    event.dataset.coachScenario = item.scenario;
    panel.append(event);
  }
  if (focusedStep) panel.querySelector('[data-explain-step="' + focusedStep + '"]')?.focus({ preventScroll: true });
}

export const reviewLineLabels = {
  recorded: 'Played line', illustration: 'Possible continuation', alternative: 'Alternative line', experimental: 'Experimental move',
};

function explanationLine({ moves, source, step, seek }) {
  const evidence = node('section', 'review-explain-evidence');
  const label = reviewLineLabels[source];
  const title = node('h4', '', label);
  const line = node('div', 'review-explain-moves');
  for (const [index, move] of moves.entries()) {
    const numbered = move.color === 'w' || index === 0;
    const number = move.before.split(' ')[5] + (move.color === 'w' ? '.' : '…');
    const action = node('button', 'button mono', numbered ? number + ' ' + move.san : move.san);
    action.type = 'button';
    action.dataset.explainStep = index + 1;
    if (index + 1 === step) action.setAttribute('aria-current', 'step');
    if (source === 'experimental') action.disabled = true;
    else action.addEventListener('click', () => seek(index + 1));
    line.append(action);
  }
  evidence.append(title, line);
  return evidence;
}

let reviewPlot;

export function drawReviewChart(report, index, seek) {
  const chart = id('review-chart');
  if (reviewPlot?.entries !== report.entries || !chart.firstElementChild) {
    chart.replaceChildren();
    reviewPlot = buildReviewChart(chart, report, seek);
  }
  reviewPlot?.position(index);
}

function buildReviewChart(chart, report, seek) {
  if (!report.total) return null;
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
  if (paths.length) {
    const points = paths.map(entry => part(entry.index) + ',' + height(entry)).join(' ');
    svg.append(mark('polygon', { points: part(paths[0].index) + ',56 ' + points + ' ' + part(paths.at(-1).index) + ',56', class: 'graph-fill' }),
      mark('polyline', { points, class: 'graph-line' }));
    for (const entry of paths) {
      if (!historyGrade(entry) && !entry.tactical?.length) continue;
      const point = mark('circle', { cx: part(entry.index), cy: height(entry), r: entry.tactical?.length ? 4.5 : 3,
        'data-tactical': entry.tactical?.length ? 'true' : 'false',
        'data-quality': historyGrade(entry)?.toLowerCase() ?? '', class: 'graph-point' });
      const tip = mark('title', {});
      tip.textContent = momentName(entry) + ' · ' + (historyGrade(entry) ?? 'Evaluation') + ' · ' +
        displayFortune(entry.played.score, entry.color === 'w' ? 1 : -1) + ' for White' + (entry.tactical?.length ? ' · ' + entry.tactical[0].title : '');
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
  const cursor = mark('line', { y1: 10, y2: 102, class: 'graph-cursor' });
  const selected = mark('circle', { r: 6, class: 'graph-point' });
  svg.append(cursor, selected);
  chart.append(svg, axis);
  const events = report.entries.filter(entry => entry.tactical?.length);
  if (events.length) {
    const list = node('details', 'review-graph-events tactical-details');
    list.append(node('summary', '', 'Tactical moments · ' + events.length));
    for (const entry of events) {
      const link = button(momentName(entry) + ' · ' + entry.tactical[0].title, 'review-graph-event');
      link.addEventListener('click', () => seek(entry.index));
      list.append(link);
    }
    chart.append(list);
  }
  let previous;
  return {
    entries: report.entries,
    position(index) {
      if (previous === index) return;
      previous = index;
      const entry = report.entries[index - 1];
      cursor.setAttribute('visibility', index > 0 ? 'visible' : 'hidden');
      cursor.setAttribute('transform', 'translate(' + part(index) + ' 0)');
      selected.setAttribute('visibility', entry?.played ? 'visible' : 'hidden');
      if (entry?.played) {
        selected.setAttribute('cx', part(index));
        selected.setAttribute('cy', height(entry));
        selected.setAttribute('data-quality', historyGrade(entry)?.toLowerCase() ?? '');
      }
    },
  };
}

export function drawVariationNotice(state, move, mode) {
  const panel = id('review-selection');
  const key = JSON.stringify(['variation', state, move?.before, move?.san, mode]);
  if (panel.dataset.key === key) return;
  panel.dataset.key = key;
  delete panel.dataset.quality;
  panel.replaceChildren();
  const message = node('div', 'review-callout review-variation-notice');
  const live = node('div', 'variation-notice-inner');
  live.setAttribute('role', 'status');
  if (state === 'loading') live.append(node('span', 'variation-spinner'));
  const title = state === 'loading' ? 'Analysing your move…' : state === 'failed' ? 'Analysis interrupted' :
    state === 'insufficient' ? 'Insufficient evidence' : mode === 'retry' ? 'Try another move' : 'Explore this position';
  const detail = state === 'loading' ? 'Comparing legal alternatives.' :
    state === 'failed' ? 'The variation is still available. Retry the search or play another move.' :
      state === 'insufficient' ? 'The search did not find a reliable comparison for this move.' :
        'Play a legal move for either side, or resume the original review.';
  const text = node('div');
  text.append(node('h3', 'grade-heading', title), node('p', 'grade-reason', detail));
  live.append(text);
  message.append(live);
  if (state === 'failed' || state === 'insufficient') message.append(button('Retry analysis', 'review-retry-analysis'));
  panel.append(message);
}
