// Exercise the normal review planner and development language preview on frozen decisions.
import { performance } from 'node:perf_hooks';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { planCoachReview } from '../pavilion/coach-dialogue.js';
import { containsChessNotation, neutralCoaching } from '../pavilion/coach-language.js';
import { names, review } from './phase62-games.mjs';

const option = name => {
  const index = process.argv.indexOf(name);
  if (index < 0) return null;
  if (!process.argv[index + 1] || process.argv[index + 1].startsWith('--')) throw Error('Missing value for ' + name);
  return process.argv[index + 1];
};
const holdoutPath = option('--holdout');
const previousCheckout = option('--renderer-checkout');
const renderer = await import(previousCheckout
  ? pathToFileURL(resolve(previousCheckout, 'pavilion/coach-language.js')).href
  : '../pavilion/coach-language.js');
const holdout = holdoutPath && JSON.parse(readFileSync(holdoutPath, 'utf8'));
const games = holdout ? [...new Set(holdout.rows.map(row => row.name))] : names;
if (holdout && games.some(name => names.includes(name))) throw Error('The holdout shares a game with the frozen cohort');

const voices = ['enthusiastic', 'analytical', 'uninterested', 'uninterested-but-interested'];
const metrics = Object.fromEntries(voices.map(voice => [voice, {
  decisions: 0, beforeNotation: 0, afterNotation: 0, retained: 0,
  shortenedToUncertainty: 0, replacedByFact: 0, silent: 0, absenceRetained: 0,
  eventsBefore: 0, eventsAfter: 0, eventNotation: 0,
  eligible: 0, delivered: 0, empty: 0, announcement: 0, typed: 0, typedSpecific: 0, lowInformationProxy: 0,
  exactRepeatWithinEight: 0, nearRepeatWithinEight: 0, exactRepeatInGame: 0,
  explainSameFact: 0, explainChecked: 0, typedRootMatch: 0, compactTyped: 0, compactUntyped: 0,
}]));
const wordLengths = Object.fromEntries(voices.map(voice => [voice, []]));
const samples = [];
const firstRender = [];
const examples = {};
const mechanisms = {};
const perspectives = {};
const differences = { comparisons: 0, fourDistinct: 0, uniqueTotal: 0 };
const basic = new Set(['capture', 'recapture', 'check', 'king-evades-check', 'retreat-from-attack']);
const lowInformation = /^(?:grade-only-.*|board-quiet(?:-.*)?|board-grade-factual|position-literal|position-close|quiet-evidence)$/;
const normalise = text => text.toLowerCase().match(/\p{L}+/gu)?.join(' ') ?? '';
function near(a, b) {
  const aa = new Set(a.split(' ')), bb = new Set(b.split(' '));
  if (aa.size < 6 || bb.size < 6) return false;
  const shared = [...aa].filter(word => bb.has(word)).length;
  return shared / (aa.size + bb.size - shared) >= .85;
}
for (const name of games) {
  const { game, entries } = review(name, false, undefined, undefined, holdout?.rows);
  if (holdout && holdout.rows.filter(row => row.name === name).length !== game.tiles.length)
    throw Error('Incomplete holdout scores for ' + name);
  for (const voice of voices) {
    const count = metrics[voice];
    for (const viewer of ['w', 'b', 'both']) {
      const plan = planCoachReview(entries, game.tiles, game.headers, viewer, voice);
      const recent = [];
      const previouslyUsed = new Set();
      for (const [index, message] of plan.messages.entries()) {
        const move = game.tiles[index], previous = game.tiles[index - 1], entry = entries[index];
        const context = { move, previous, entry, viewer };
        const start = performance.now();
        const preview = renderer.conversationalCoach({ ...message, trace: {} }, context);
        const elapsed = performance.now() - start;
        samples.push(elapsed);
        if (voice === voices[0] && viewer === 'w') firstRender.push(elapsed);
        count.decisions++;
        if (containsChessNotation(message.text)) count.beforeNotation++;
        if (containsChessNotation(preview.text)) count.afterNotation++;
        count.eventsBefore += message.events?.length ?? 0;
        count.eventsAfter += preview.events?.length ?? 0;
        count.eventNotation += preview.events?.filter(event => containsChessNotation(event.text)).length ?? 0;
        if (message.silent) {
          count.silent++;
          if (preview.text) throw Error('The coach spoke during an intentional silence');
        }
        if (message.absence && message.text === preview.text) count.absenceRetained++;
        if (message.text === preview.text) count.retained++;
        else if (preview.text === neutralCoaching) count.shortenedToUncertainty++;
        else count.replacedByFact++;
        if (message.silent) continue;
        if (message.absence && message.absence !== 'return-terminal') {
          count.announcement++;
          if (preview.text !== message.text) throw Error('The coach changed a scheduled announcement');
          continue;
        }
        count.eligible++;
        if (preview.text === neutralCoaching) continue;
        if (!preview.text) { count.empty++; continue; }
        count.delivered++;
        const key = normalise(preview.text);
        const words = preview.text.match(/[\p{L}\p{N}]+(?:[’'][\p{L}\p{N}]+)*/gu)?.length ?? 0;
        wordLengths[voice].push(words);
        if (words <= 5) count[preview.semantic ? 'compactTyped' : 'compactUntyped']++;
        if (previouslyUsed.has(key)) count.exactRepeatInGame++;
        previouslyUsed.add(key);
        if (recent.includes(key)) count.exactRepeatWithinEight++;
        else if (recent.some(other => near(other, key))) count.nearRepeatWithinEight++;
        recent.push(key);
        if (recent.length > 8) recent.shift();
        const spokenForPly = perspectives[name + ':' + index + ':' + viewer] ??= {};
        spokenForPly[voice] = key;
        if (!preview.semantic) {
          if (lowInformation.test(message.scenario)) count.lowInformationProxy++;
          continue;
        }
        const { kind } = preview.semantic;
        count.typed++;
        const proposition = preview.trace?.naturalProposition;
        if (proposition?.basis?.before === move.before && proposition.basis.move === move.lan &&
            proposition.actor === move.color && proposition.branch === 'recorded') count.typedRootMatch++;
        if (!basic.has(kind) || preview.semantic.materialDetail) count.typedSpecific++;
        else count.lowInformationProxy++;
        mechanisms[kind] = (mechanisms[kind] ?? 0) + 1;
        if (voice === 'analytical' && viewer === 'both') {
          const sample = examples[kind] ??= [];
          if (sample.length < 2) sample.push({ game: name, ply: index + 1, grade: entry.label, legacy: message.text, preview: preview.text });
          const explanation = renderer.conversationalExplanation({ ...message, trace: {} },
            { source: 'recorded', moves: [move], step: 1 }, context);
          count.explainChecked++;
          if (explanation.trace.naturalProposition?.kind === kind) count.explainSameFact++;
        }
      }
    }
  }
}
function renderTimes(durations) {
  const sorted = durations.sort((a, b) => a - b);
  return { median: sorted[Math.floor(sorted.length * .5)], p95: sorted[Math.floor(sorted.length * .95)] };
}
for (const spoken of Object.values(perspectives)) {
  const lines = Object.values(spoken);
  if (lines.length !== voices.length) continue;
  const unique = new Set(lines).size;
  differences.comparisons++;
  differences.uniqueTotal += unique;
  if (unique === voices.length) differences.fourDistinct++;
}
console.log(JSON.stringify({ cohort: holdout ? 'game-disjoint holdout' : 'frozen', games: games.length,
  gameNames: games, ...(holdout && { engine: holdout.id, depth: holdout.depth }), metrics, mechanisms, differences,
  ...(process.argv.includes('--examples') && { examples }), previewRendererMs: renderTimes(samples),
  firstRenderMs: renderTimes(firstRender), wordsPerDeliveredDecision: Object.fromEntries(voices.map(voice => [voice, renderTimes(wordLengths[voice])])),
  note: 'Normal v4.2 review planning with all three perspectives. Typed specificity, low information, repetition, root matching and personality differences are engineering proxies. Brevity is measured separately from those proxies. Editorial quality requires a read-through.' }, null, 2));
if (Object.values(metrics).some(row => row.afterNotation || row.eventNotation)) process.exitCode = 1;
