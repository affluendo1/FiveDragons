// Develop-only benchmark of the same authored selector and fallback renderer used by Game Review.
import { readFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
import { River } from '../pavilion/hand.js';
import { planCoachReview } from '../pavilion/coach-dialogue.js';
import { conversationalCoach, conversationalExplanation, safeProse, neutralCoaching } from '../pavilion/coach-language.js';
import { createEditorialSession } from '../pavilion/coach-editorial.js';
import { names, review } from './phase62-games.mjs';
import { proposeEditorialRelease } from './bible51-release.mjs';

const { packet, catalogueFingerprint } = proposeEditorialRelease();
const holdout = process.argv[2] && JSON.parse(readFileSync(process.argv[2], 'utf8'));
const games = holdout ? [...new Set(holdout.rows.map(row => row.name))] : names;
if (holdout && games.some(name => names.includes(name))) throw Error('The holdout shares a frozen game');
const voices = ['enthusiastic', 'analytical', 'uninterested', 'uninterested-but-interested'];
const count = { silence: 0, absence: 0, acknowledgement: 0, supportedOrdinary: 0, otherOrdinary: 0,
  meaningfulOrdinaryIndependent: null, meaningfulExplainIndependent: null, decisions: 0, protected: 0, eligible: 0, spoken: 0, uncertainty: 0, authored: 0, authoredExplain: 0,
  typedOrAuthored: 0, explainAvailable: 0, explainUnresolved: 0, explainDuringSilence: 0,
  explainGradeCauseMissing: 0, authoredPairMismatches: 0, repeatedFallbackPairs: 0, authoredExactRepeats: 0, authoredNearRepeats: 0,
  ordinaryExclamations: 0, authoredExclamations: 0, explainExclamations: 0, notation: 0 };
const unresolved = new Map(), ordinaryIDs = new Set(), explainIDs = new Set(), times = [];
const byVoice = {}, byProjection = {};
const words = text => text.toLocaleLowerCase('en').match(/[\p{L}\p{N}’']+/gu) ?? [];
const exclamations = text => (text?.match(/!/gu) ?? []).length;
function nearRepeat(left, right) {
  const a = new Set(left), b = new Set(right);
  return a.size >= 6 && b.size >= 6 &&
    [...a].filter(word => b.has(word)).length / new Set([...a, ...b]).size >= .85;
}
for (const name of games) {
  const { game, entries } = review(name, false, undefined, undefined, holdout?.rows);
  for (const voice of voices) for (const viewer of ['both', 'w', 'b']) {
    const { messages } = planCoachReview(entries, game.tiles, game.headers, viewer, voice);
    const session = createEditorialSession(packet, { root: game.root, moves: game.tiles, entries, messages, viewer, voice });
    const repeats = new Set(), recent = [];
    const voiceCount = byVoice[voice] ??= { authored: 0, typed: 0, explained: 0, exclamations: 0, ordinaryWords: 0, ordinarySpoken: 0 };
    for (const [i, message] of messages.entries()) {
      const move = game.tiles[i], context = { entry: entries[i], previous: game.tiles[i - 1], viewer, move, explicit: true };
      const start = performance.now();
      const ordinary = session.at(i), explanation = session.explain(i);
      const fallback = conversationalCoach(message, context);
      const detail = explanation ?? conversationalExplanation({ personality: voice, trace: {} },
        { source: 'recorded', moves: [move], step: 1 }, context);
      times.push(performance.now() - start);
      const text = ordinary?.text ?? fallback.text;
      const acknowledgement = ordinary?.projection === 'defend-the-priest';
      if (acknowledgement && (explanation || fallback.text !== neutralCoaching))
        throw Error('Acknowledgement displaced evidence or supplied Explain');
      count.decisions++;
      count.ordinaryExclamations += exclamations(text);
      count.explainExclamations += exclamations(detail.text);
      voiceCount.exclamations += exclamations(text);
      if (text && text !== neutralCoaching && !message.absence && !message.silent) {
        voiceCount.ordinaryWords += words(text).length;
        voiceCount.ordinarySpoken++;
      }
      if (message.silent || message.absence) {
        count.protected++;
        if (message.silent) count.silence++;
        else count.absence++;
        if (!ordinary && !explanation && text && text === detail.text) count.repeatedFallbackPairs++;
      if (detail.text && detail.trace?.explanationProof !== 'unresolved' && message.silent) count.explainDuringSilence++;
        if (ordinary) throw Error('Authored speech entered a protected turn');
      } else {
        count.eligible++;
        if (!text || text === neutralCoaching) count.uncertainty++;
        else count.spoken++;
        if (acknowledgement) count.acknowledgement++;
        else if (ordinary || fallback.semantic) {
          count.typedOrAuthored++;
          count.supportedOrdinary++;
          voiceCount.typed++;
        } else if (text && text !== neutralCoaching) count.otherOrdinary++;
      }
      for (const [hit, field] of [[ordinary, 'ordinary'], [explanation, 'explain']]) if (hit) {
        const totals = byProjection[hit.projection] ??= { ordinary: 0, explain: 0 };
        totals[field]++;
      }
      if (ordinary) {
        count.authoredExclamations += exclamations(text);
        count.authored++; voiceCount.authored++;
        ordinaryIDs.add(ordinary.id);
        if (repeats.has(text)) count.authoredExactRepeats++;
        if (!repeats.has(text) && recent.some(previous => nearRepeat(previous, words(text)))) count.authoredNearRepeats++;
        repeats.add(text);
        recent.push(words(text));
        if (recent.length > 8) recent.shift();
      }
      if (explanation) { count.authoredExplain++; explainIDs.add(explanation.id); }
      if (detail.trace?.explanationLimitation === 'grade-cause-unverified') count.explainGradeCauseMissing++;
      if (ordinary && !acknowledgement && (!explanation || explanation.evidenceId !== ordinary.evidenceId ||
          explanation.ordinaryId !== ordinary.id || explanation.text === ordinary.text)) count.authoredPairMismatches++;
      if (!ordinary && !explanation && text && text === detail.text) count.repeatedFallbackPairs++;
      if (detail.text && detail.trace?.explanationProof !== 'unresolved') { count.explainAvailable++; voiceCount.explained++; }
      else {
        count.explainUnresolved++;
        const key = name + '/' + (i + 1);
        if (!unresolved.has(key)) unresolved.set(key, { game: name, ply: i + 1, move: move.san, grade: entries[i]?.label,
          reason: detail.text ? 'No selected fact beyond the legal move' : 'No supported explanation on the replay' });
      }
      for (const prose of [text, detail.text, ...fallback.events?.map(event => event.text) ?? []])
        if (prose && !safeProse(prose)) count.notation++;
    }
  }
}

const trialGame = River.fromPGN('1. e4 d5 2. exd5 Qxd5 *');
const experimental = voices.flatMap(voice => ['both', 'w', 'b'].map(viewer => {
  const session = createEditorialSession(packet, { root: trialGame.root, moves: trialGame.tiles, recordedThrough: 3,
    entries: trialGame.tiles.map(() => ({ label: 'Good' })), messages: trialGame.tiles.map(() => ({ personality: voice })), viewer, voice });
  return { voice, viewer, ordinary: session.at(3), explain: session.explain(3) };
}));
times.sort((a, b) => a - b);
console.log(JSON.stringify({ catalogueFingerprint, fingerprint: packet.fingerprint, games, count, byVoice, byProjection,
  ordinaryIDs: [...ordinaryIDs], explainIDs: [...explainIDs], unresolved: [...unresolved.values()], experimental,
  renderMs: { median: times[Math.floor(times.length / 2)], p95: times[Math.floor(times.length * .95)] } }, null, 2));
if (count.notation || count.authoredPairMismatches || experimental.some(sample => !sample.ordinary || !sample.explain)) process.exitCode = 1;
