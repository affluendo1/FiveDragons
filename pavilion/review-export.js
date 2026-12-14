import { coachingRevision } from './coach-refinement.js';
import { DEFAULT_POSITION } from 'chess.js';
import { displayFortune } from './fortune.js';
import { pearlLine } from './hand.js';
import { phaseNames } from './ledger.js';
import { currentOpenings } from './openings.js';
import { reviewNarrative } from './review-narrative.js';
import { reviewGrade } from './review-trail.js';

const tagDefaults = { Event: '?', Site: '?', Date: '????.??.??', Round: '?', White: '?', Black: '?', Result: '*' };
const sides = ['White', 'Black'];
const percent = value => value == null ? 'unavailable' : value + '%';
const tagValue = value => String(value).replace(/[\r\n\t]/g, ' ').replace(/["\\]/g, '\\$&');
const comment = lines => '{\n' + lines.filter(Boolean).map(line =>
  line.replace(/[{}]/g, character => character === '{' ? '(' : ')').replace(/\s+/g, ' ').trim()
    .match(/\S.{0,94}(?=\s|$)|\S+/gu)?.join('\n') ?? '').filter(Boolean).join('\n') + '\n}';
const coachEvents = dialogue => dialogue?.events?.map(event => event.text).filter(Boolean) ?? [];

export function reviewMoveName(move) {
  return move.before.split(' ')[5] + (move.color === 'w' ? '. ' : '... ') + move.san;
}

function lineText(moves) {
  return moves?.map((move, index) => move.color === 'w' || index === 0 ? reviewMoveName(move) : move.san).join(' ');
}

function summaryLines(game, report, { viewer, voice, summary, highlights, openingEvents }, tags, version) {
  const { headers, root, tiles } = game;
  const opening = currentOpenings()?.identify(root, tiles);
  const narrative = reviewNarrative(report.entries, tiles, headers);
  const grades = new Set(report.sides.flatMap(side => Object.keys(side.counts)));
  return [
    'BestMove Chess ' + version + ' Game Review',
    tags.White + ' vs ' + tags.Black + ' | Result: ' + tags.Result,
    headers.Termination && 'Recorded termination: ' + headers.Termination,
    opening && 'Opening: ' + [opening.eco, opening.name].filter(Boolean).join(' '),
    report.engine && 'Engine: ' + report.engine,
    'Coach: ' + voice + ' | Perspective: ' + ({ w: 'White', b: 'Black', both: 'Both players' })[viewer],
    report.versions?.classification && 'Classification engine: ' + report.versions.classification,
    report.versions?.classification?.startsWith('5.2-') && 'Coaching evidence revision: ' + coachingRevision,
    'Evaluations are from White’s perspective.',
    summary && 'Coach summary: ' + summary,
    ...report.sides.map((side, index) =>
      sides[index] + ' — Accuracy: ' + percent(side.accuracy) +
      ' | Competitive accuracy: ' + percent(side.competitive) +
      ' | Game rating: ' + (side.performance ? '≈' + side.performance.estimate : 'unavailable')),
    'Classifications (White / Black): ' + [...grades].map(grade =>
      grade + ' ' + report.sides.map(side => side.counts[grade] ?? 0).join('/')).join(', '),
    'Accuracy by phase (White / Black): ' + phaseNames.map(phase =>
      phase + ' ' + report.sides.map(side => percent(side.phases[phase])).join('/')).join(', '),
    ...highlights.map(({ label, index, coach }) =>
      'Highlight — ' + reviewMoveName(tiles[index - 1]) + ': ' + label + (coach ? '. ' + coach : '')),
    ...narrative.turns.map(event => 'Turning point — ' + event.move + ': ' +
      (event.type === 'equaliser' ? 'Position equalised' : sides[event.beneficiary === 'w' ? 0 : 1] + ' took the advantage')),
    ...narrative.episodes.map(event => 'Tactical finding — ' + reviewMoveName(tiles[event.ply - 1]) +
      ': ' + event.title + ' (' + event.lifecycle + ')'),
    ...(openingEvents ?? []).map(event => 'Coach: ' + event.text),
  ];
}

function moveLines(game, entry, index, { ordinary, explanations, explainLabel, explainMoves }) {
  const move = game.tiles[index];
  const direction = move.color === 'w' ? 1 : -1;
  const score = entry.played?.score, best = entry.best?.score;
  const evaluation = score?.type === 'cp' ? (score.value * direction / 100).toFixed(2) :
    score?.type === 'mate' ? '#' + score.value * direction : null;
  const clock = game.clocks[index], elapsed = game.elapsed[index];
  const shownLine = entry.played?.pv?.[0] === move.lan ? pearlLine(move.before, entry.played.pv.slice(0, 6)) : [];
  const bestMove = best && entry.best.pv?.[0] && pearlLine(move.before, entry.best.pv.slice(0, 1))[0]?.san;
  const seen = new Set(coachEvents(ordinary));
  const detail = explanations.flatMap(({ text, events, move: label }) => {
    const notes = [text, ...coachEvents({ events })].filter(note => note && !seen.has(note));
    notes.forEach(note => seen.add(note));
    return notes.length ? ['Explain' + (explanations.length > 1 ? ' (' + label + ')' : '') + ': ' + notes.join(' ')] : [];
  });
  return [
    [evaluation && '[%eval ' + evaluation + ']', clock && '[%clk ' + clock.notation + ']',
      elapsed && '[%emt ' + elapsed.notation + ']'].filter(Boolean).join(' '),
    'Classification: ' + (reviewGrade(entry) ?? 'Unrated') + (entry.phase ? ' | Phase: ' + entry.phase : ''),
    'Evaluation: ' + (score ? displayFortune(score, direction) : 'unavailable') +
      (best ? ' | Best move' + (bestMove ? ' (' + bestMove + ')' : '') + ' evaluation: ' + displayFortune(best, direction) : ''),
    ordinary?.text && 'Coach: ' + ordinary.text,
    ...coachEvents(ordinary).map(text => 'Coach: ' + text),
    ...detail,
    explainMoves?.length > 1 && explainLabel + ': ' + lineText(explainMoves),
    shownLine.length > 1 && 'Engine continuation: ' + shownLine.map((tile, ply) =>
      ply === 0 || tile.color === 'w' ? tile.number + (tile.color === 'w' ? '. ' : '... ') + tile.san : tile.san).join(' '),
  ];
}

export async function exportReviewPGN(game, report, options) {
  const { entries } = report;
  if (report.state !== 'complete' || !game.tiles.length || entries.length !== game.tiles.length)
    throw Error('A completed review is required');

  const tags = { ...tagDefaults, ...Object.fromEntries(Object.entries(game.headers)
    .filter(([name, value]) => /^[a-z][a-z0-9_]*$/i.test(name) && value != null)) };
  if (game.root !== DEFAULT_POSITION) Object.assign(tags, { SetUp: '1', FEN: game.root });
  const final = game.replay(game.tiles.length);
  if (final.isCheckmate()) tags.Result = final.turn() === 'w' ? '0-1' : '1-0';
  else if (final.isStalemate() || final.isInsufficientMaterial()) tags.Result = '1/2-1/2';
  else if (!['1-0', '0-1', '1/2-1/2'].includes(tags.Result)) tags.Result = '*';
  const headers = Object.entries(tags).map(([name, value]) => '[' + name + ' "' + tagValue(value) + '"]').join('\n');
  const annotated = [comment(summaryLines(game, report, options, tags, options.version))];
  // Allow the completion dialog to paint while building the dialogue for longer games.
  let batchStart = performance.now();
  for (const [index, move] of game.tiles.entries()) {
    if (performance.now() - batchStart >= 24) {
      await new Promise(resolve => setTimeout(resolve, 0));
      batchStart = performance.now();
    }
    annotated.push(reviewMoveName(move) + ' ' + comment(moveLines(game, entries[index], index, options.commentary(index))));
  }
  return headers + '\n\n' + annotated.join('\n') + '\n' + tags.Result + '\n';
}
