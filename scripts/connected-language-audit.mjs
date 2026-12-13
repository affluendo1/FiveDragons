// Exercise the normal review planner and development language preview on frozen decisions.
import { performance } from 'node:perf_hooks';
import { planCoachReview } from '../pavilion/coach-dialogue.js';
import { conversationalCoach, containsChessNotation } from '../pavilion/coach-language.js';
import { names, review } from './phase62-games.mjs';

const voices = ['enthusiastic', 'analytical', 'uninterested', 'uninterested-but-interested'];
const metrics = Object.fromEntries(voices.map(voice => [voice, {
  decisions: 0, beforeNotation: 0, afterNotation: 0, retained: 0,
  shortenedToUncertainty: 0, replacedByFact: 0, silent: 0, absenceRetained: 0,
  eventsBefore: 0, eventsAfter: 0, eventNotation: 0,
}]));
const samples = [];
for (const name of names) {
  const { game, entries } = review(name, false);
  for (const voice of voices) {
    const count = metrics[voice];
    for (const viewer of ['w', 'b', 'both']) {
      const plan = planCoachReview(entries, game.tiles, game.headers, viewer, voice);
      for (const [index, message] of plan.messages.entries()) {
        const start = performance.now();
        const preview = conversationalCoach(message, {
          move: game.tiles[index], previous: game.tiles[index - 1], entry: entries[index], viewer,
        });
        samples.push(performance.now() - start);
        count.decisions++;
        if (containsChessNotation(message.text)) count.beforeNotation++;
        if (containsChessNotation(preview.text)) count.afterNotation++;
        count.eventsBefore += message.events?.length ?? 0;
        count.eventsAfter += preview.events?.length ?? 0;
        count.eventNotation += preview.events?.filter(event => containsChessNotation(event.text)).length ?? 0;
        if (message.silent) count.silent++;
        if (message.absence && message.text === preview.text) count.absenceRetained++;
        if (message.text === preview.text) count.retained++;
        else if (preview.text === 'I don’t have a clear explanation for this position yet.') count.shortenedToUncertainty++;
        else count.replacedByFact++;
      }
    }
  }
}
const sorted = samples.sort((a, b) => a - b);
console.log(JSON.stringify({ games: names.length, metrics, previewRendererMs: {
  median: sorted[Math.floor(sorted.length * .5)], p95: sorted[Math.floor(sorted.length * .95)],
}, note: 'Normal frozen review planning with the development default v4.2, all three perspectives, one local run.' }, null, 2));
if (Object.values(metrics).some(row => row.afterNotation || row.eventNotation)) process.exitCode = 1;
