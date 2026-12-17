import { Chess } from 'chess.js';
import { inspectMove } from './chess-evidence.js';
import { coachPiecePhrase } from './coach-semantics.js';
import { legalLine, reliable } from './decision-proof.js';
import { compareContinuations, replayContinuation, immediateRecapture, recordedSquareExchange } from './continuation-evidence.js';
import { fortuneValue } from './fortune.js';

export const coachingRevision = '2.1.2-bounded-evidence';
const roles = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const adverse = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);
const centre = ['d4', 'd5', 'e4', 'e5'];
const cachedBoards = new WeakMap();
const upper = text => text[0].toUpperCase() + text.slice(1);
const piece = (item, move, viewer) => coachPiecePhrase({ role: item.type, color: item.color }, viewer, move.color);
const mover = (move, viewer, type = move.piece) => piece({ type, color: move.color }, move, viewer);
const group = new Intl.ListFormat('en', { type: 'conjunction' });

function boardFacts(move) {
  let cached = cachedBoards.get(move);
  if (cached) return cached;
  const before = new Chess(move.before);
  let replayed;
  try { replayed = before.move(move.lan); } catch { return null; }
  if (replayed.after !== move.after || replayed.color !== move.color) return null;
  const after = before;
  const prior = new Chess(move.before);
  cached = { before: prior, after, motifs: inspectMove(replayed, prior, after) };
  cachedBoards.set(move, cached);
  return cached;
}

export function compareCoachingRoots(move, entry) {
  const { best, played } = entry ?? {};
  if (entry?.move !== move.san || entry?.color !== move.color || !entry.matched || entry.provisional ||
      !reliable(best, 14) || !reliable(played, 14) || best.partial || played.partial ||
      best.rank !== 1 || best.depth !== played.depth || best.pv[0] === move.lan || played.pv[0] !== move.lan ||
      !legalLine(move.before, best) || !legalLine(move.before, played)) return null;
  const start = new Chess(move.before);
  const alternative = start.move(best.pv[0]);
  const alternativeReply = best.pv[1] && start.move(best.pv[1]);
  const aftermath = new Chess(move.after);
  const reply = played.pv[1] && aftermath.move(played.pv[1]);
  return { alternative, alternativeReply, reply, best: best.score, played: played.score, depth: best.depth,
    scope: entry.constrained ? 'paired-search' : 'unrestricted-search',
    continuation: compareContinuations(move.before, best.pv, played.pv) };
}

function promotions(move, comparison) {
  if (!comparison || comparison.alternative.promotion == null ||
      comparison.alternative.from !== move.from || comparison.alternative.to !== move.to ||
      comparison.best.type !== 'mate' || comparison.played.type !== 'mate' ||
      comparison.best.value < 1 || comparison.played.value < 1) return null;
  return { alternativeRole: comparison.alternative.promotion,
    alternativeMate: comparison.best.value, playedMate: comparison.played.value };
}

function passedPawn(board, move) {
  return !board.board().flat().some(target => target?.type === 'p' && target.color !== move.color &&
    Math.abs(target.square.charCodeAt(0) - move.to.charCodeAt(0)) <= 1 &&
    (move.color === 'w' ? target.square[1] > move.to[1] : target.square[1] < move.to[1]));
}

function recurringPasser(move, history) {
  // Exact pawn identity within a small recorded interval. A capture or another
  // piece on the tracked square ends the chain.
  if (move.piece !== 'p' || move.promotion) return 0;
  let square = move.from, count = 0;
  for (let offset = history.length - 1; offset >= Math.max(0, history.length - 8); offset--) {
    const earlier = history[offset];
    if (earlier.to !== square && earlier.from !== square) continue;
    if (earlier.to !== square || earlier.color !== move.color || earlier.piece !== 'p' || earlier.promotion ||
        !passedPawn(new Chess(earlier.after), earlier)) break;
    count++;
    square = earlier.from;
  }
  return count;
}

function recordedForkPayoff(move, history) {
  const opening = history.at(-2), response = history.at(-1);
  if (!move.captured || !opening || !response || opening.to !== move.from || opening.color !== move.color ||
      opening.after !== response.before || response.after !== move.before) return null;
  const replay = replayContinuation(opening.before, [opening.lan, response.lan, move.lan]);
  if (!replay || replay.steps[2].move.after !== move.after) return null;
  const board = boardFacts(opening);
  const fork = board?.motifs.find(fact => fact.id === 'fork' && fact.targets.some(target =>
    target.square === move.to && target.type === move.captured && target.color !== move.color));
  if (!fork || response.to === move.to || response.from === move.to) return null;
  const discovered = board.motifs.find(fact => fact.id === 'discovered-check');
  return { fork, discovered, opening, response, capture: move, recapture: immediateRecapture(move) };
}

function matingSample(move, entry) {
  const line = entry?.played;
  if (!entry.matched || !reliable(line, 12) || line.partial ||
      line.pv[0] !== move.lan || line.score.type !== 'mate' || line.score.value === 0 ||
      Math.abs(line.score.value) > 4) return null;
  const sample = replayContinuation(move.before, line.pv);
  const plies = line.score.value > 0 ? 2 * line.score.value - 1 : -2 * line.score.value;
  if (!sample?.mate || sample.steps.length !== plies || plies < 2) return null;
  const last = sample.steps.at(-1).move;
  if ((last.color === move.color) !== (line.score.value > 0)) return null;
  return { ...sample, distance: Math.abs(line.score.value), winner: last.color };
}

export function refinementFacts(move, entry, history = [], following) {
  if (!move) return {};
  const board = boardFacts(move);
  if (!board) return {};
  const { before, after, motifs } = board;
  const mate = after.isCheckmate() && motifs.find(fact => fact.status === 'verified' && fact.id.endsWith('mate'));
  const pairedMate = mate?.id === 'queen-knight-mate' && mate.attackers[1]?.type === 'n' &&
    after.attackers(mate.attackers[0].square, move.color).includes(mate.attackers[1].square);
  const discoveredCheck = motifs.find(fact => fact.id === 'discovered-check');
  const candidateFork = motifs.find(fact => fact.id === 'fork');
  const forkTargets = candidateFork?.targets.filter(target => 'knbrq'.includes(target.type)) ?? [];
  const fork = forkTargets.length >= 2 && (forkTargets.some(target => 'qk'.includes(target.type)) ||
    forkTargets.filter(target => target.type === 'r').length >= 2 || discoveredCheck ||
    entry?.tactical?.some(event => event.lifecycle === 'created' && event.rootFen === move.before &&
      ['verified', 'bounded'].includes(event.status) && event.motifs?.includes('fork') && event.material >= 2))
    ? { ...candidateFork, targets: forkTargets } : null;
  const discoveredAttack = motifs.find(fact => fact.id === 'discovered-attack' && fact.targets[0]?.type === 'q');
  const recordedReply = following?.before === move.after &&
    replayContinuation(move.before, [move.lan, following.lan])?.steps[1]?.move;
  const forkCapture = fork && recordedReply?.to === move.to && recordedReply.captured === move.piece ?
    recordedReply : null;
  const queenTakesRook = move.piece === 'r' && move.san.endsWith('+') && !move.captured &&
    recordedReply?.piece === 'q' && recordedReply.captured === 'r' && recordedReply.to === move.to;
  const rookReply = queenTakesRook && immediateRecapture(recordedReply);
  const rookForQueen = rookReply?.piece === 'r' && rookReply.captured === 'q' && !immediateRecapture(rookReply);
  const comparison = (move.promotion || adverse.has(entry?.label) || entry?.critical?.pathway) ?
    compareCoachingRoots(move, entry) : null;
  const promotable = move.promotion && { role: move.promotion, alternatives: promotions(move, comparison) };
  const developing = entry?.phase === 'Opening' && !move.captured && !before.isCheck() &&
    'bn'.includes(move.piece) && move.from[1] === (move.color === 'w' ? '1' : '8') &&
    move.to[1] !== move.from[1] && !adverse.has(entry?.label);
  const contacts = developing ? centre.flatMap(square => {
    if (!after.attackers(square, move.color).includes(move.to) || before.attackers(square, move.color).includes(move.from)) return [];
    const target = after.get(square);
    return [{ role: target?.type, color: target?.color }];
  }) : [];
  const development = developing && { contacts, opensCastlingPath: ['b','n'].includes(move.piece) &&
    'fg'.includes(move.from[0]) && before.get('e' + move.from[1])?.type === 'k' &&
    before.get('h' + move.from[1])?.type === 'r' && before.getCastlingRights(move.color).k };
  const bishopDiagonal = entry?.phase === 'Opening' && move.piece === 'p' && !move.captured && !adverse.has(entry?.label) &&
    after.attackers(move.from, move.color).some(square => {
      if (after.get(square)?.type !== 'b') return false;
      const file = move.from.charCodeAt(0) + Math.sign(move.from.charCodeAt(0) - square.charCodeAt(0));
      const rank = Number(move.from[1]) + Math.sign(Number(move.from[1]) - Number(square[1]));
      if (file < 97 || file > 104 || rank < 1 || rank > 8) return false;
      const beyond = String.fromCharCode(file) + rank;
      return after.attackers(beyond, move.color).includes(square) && !before.attackers(beyond, move.color).includes(square);
    });
  const conversion = entry?.phase === 'Endgame' && !entry.provisional && entry.matched &&
    reliable(entry.played, 14) && entry.played.pv[0] === move.lan && entry.played.score.type === 'mate' &&
    entry.played.score.value > 1 && entry.played.score.value <= 5 &&
    legalLine(move.before, entry.played) && entry.played.pv.length === 2 * entry.played.score.value - 1 &&
    entry.played.pv.length > 1 && move.piece !== 'p' && !after.isCheckmate()
    ? entry.played.score.value : null;
  const passer = entry?.phase === 'Endgame' && move.piece === 'p' && !move.promotion && passedPawn(after, move);
  const ranks = move.color === 'w' ? 8 - Number(move.to[1]) : Number(move.to[1]) - 1;
  const advance = passer && ranks <= 4 && { ranks, earlierAdvances: recurringPasser(move, history) };
  const joint = entry?.tactical?.find(event => event.lifecycle === 'continued' && event.status === 'verified' &&
    event.rootFen === move.before && event.payoff === move.san && Number.isInteger(event.continuedFrom) &&
    event.continuedFrom <= history.length && history[event.continuedFrom - 1]?.san &&
    event.continuation?.every((code, index) =>
      (history[event.continuedFrom - 1 + index] ?? move).lan === code));
  return { mate, pairedMate, fork, discoveredCheck, discoveredAttack, promotion: promotable, development, bishopDiagonal, conversion, advance,
    comparison, forkCapture, rookForQueen, recordedExchange: recordedSquareExchange(history, move, following), previous: history.at(-1)?.after === move.before ? history.at(-1) : null,
    continued: joint, payoff: recordedForkPayoff(move, history),
    matingSample: matingSample(move, entry ?? {}), significance: mate ? 'finish' : fork || discoveredCheck || move.captured === 'q' ? 'major-tactic' :
      ['Brilliant', 'Great', 'Miss', 'Blunder', 'Catastrophe'].includes(entry?.label) ? 'critical' : promotable ? 'conversion' : 'routine' };
}

const side = color => color === 'w' ? 'White' : 'Black';
const capturedPiece = move => 'a ' + roles[move.captured];

function describeExchange(line, actor) {
  const captures = line.steps.map(step => step.move).filter(move => move.captured);
  if (!captures.length) return null;
  const first = captures[0];
  const net = Math.abs(line.material);
  const winner = line.material > 0 ? actor : actor === 'w' ? 'b' : 'w';
  const queenExchange = captures.some(move => move.color === actor && move.captured === 'q') &&
    captures.some(move => move.color !== actor && move.captured === 'q');
  const check = line.steps.slice(0, line.steps.findIndex(step => step.move === first))
    .find(step => step.check && !step.move.captured && step.move.color === winner);
  const checkingRole = check && (() => {
    const board = new Chess(check.move.after);
    const king = board.findPiece({ type: 'k', color: board.turn() })[0];
    const sources = board.attackers(king, check.move.color);
    return sources.length === 1 ? roles[board.get(sources[0]).type] : null;
  })();
  const start = check ? side(check.move.color) + ' gives check' + (checkingRole ? ' with the ' + checkingRole : '') +
    ', and ' + side(first.color) + ' then takes ' + capturedPiece(first) + '.' :
    side(first.color) + ' takes ' + capturedPiece(first) + '.';
  return start + (queenExchange ? ' The queens come off.' : '') + (net ?
    ' At the end of this sample, ' + side(winner) + ' has gained ' + net + (net === 1 ? ' point' : ' points') + ' of material.' :
    ' Material taken in the sample is even.');
}

function boundedContrast(move, comparison) {
  const lines = comparison?.continuation;
  if (!lines) return null;
  const replyLoss = lines.playedLine.material < 0;
  const preferredGain = lines.preferredLine.material > 0;
  // Sometimes the played line has a stable local exchange while the
  // alternative ends mid-transaction. Show the local fact on its own.
  const localExchange = !lines.materialContrast && replyLoss && lines.playedLine.material <= -2 &&
    !lines.playedLine.recapture && lines.playedLine.steps[1]?.move.captured &&
    lines.playedLine.steps.filter(step => step.move.captured).length >= 3;
  if (!lines.materialContrast && !localExchange) return null;
  if (!replyLoss && !preferredGain) return null;
  const usePlayed = localExchange || replyLoss && (!preferredGain || -lines.playedLine.material >= lines.preferredLine.material);
  const line = usePlayed ? lines.playedLine : lines.preferredLine;
  const sequence = describeExchange(line, move.color);
  if (!sequence) return null;
  return { text: (usePlayed ? 'In the line after the played move, ' : 'In the stronger line the engine found, ') +
    sequence, localExchange, moves: line.steps.map(step => step.move), source: usePlayed ? 'illustration' : 'alternative' };
}

export function refinementDemo(move, facts, entry) {
  if (facts.forkCapture || facts.rookForQueen || facts.recordedExchange) return null;
  return facts.matingSample ? { source: 'illustration', moves: facts.matingSample.steps.map(step => step.move) } :
    adverse.has(entry?.label) && boundedContrast(move, facts.comparison);
}

function comparisonExplanation(move, entry, comparison, viewer) {
  if (!comparison || !adverse.has(entry?.label)) return null;
  const { alternative, reply, best, played, scope } = comparison;
  const difference = fortuneValue(best) - fortuneValue(played);
  if (difference < 45) return null;
  const proposed = upper(piece({ type: alternative.piece, color: move.color }, move, viewer));
  const scopeText = scope === 'paired-search' ? 'Of the two moves searched, the engine prefers the ' : 'The engine prefers the ';
  const alternativeText = alternative.promotion ? 'a pawn promotion' : alternative.isKingsideCastle() || alternative.isQueensideCastle() ?
    'castling' : (alternative.piece === move.piece ? 'a different ' : 'the ') + roles[alternative.piece] + ' move';
  const lead = alternative.captured ? proposed + ' can take ' + piece({ type: alternative.captured, color: reply?.color ??
    (move.color === 'w' ? 'b' : 'w') }, move, viewer) + ' in the stronger line.' :
    scopeText.replace(/the $/u, '') + alternativeText + '.';
  if (entry.critical?.pathway === 'lost-position-deterioration' || entry.decided && best.type === 'cp' && best.value < -250)
    return lead + ' Both lines are already losing, but the played move makes the position harder to defend.';
  if (reply?.captured) {
    const opponent = piece({ type: reply.piece, color: reply.color }, move, viewer);
    const target = piece({ type: reply.captured, color: move.color }, move, viewer);
    return lead + ' After the played move, ' + opponent + ' can take ' + target + ' immediately.' +
      ' That is a legal reply. The full difference between the lines needs more evidence.';
  }
  const swing = entry.critical?.pathway === 'missed-advantage' ?
    ' The position still offered a substantial edge before the move, and the played line gives up much of it.' :
    entry.critical?.pathway === 'missed-drawing-chance' ?
      ' The stronger line stays closer to a draw. The played move leaves the defence much harder.' : '';
  return lead + swing + ' The comparison shows a gap, although the exact chess reason is unclear.';
}

export function refinementCopy(move, entry, facts, viewer, voice) {
  const { mate, fork, discoveredCheck, discoveredAttack, promotion, development, advance, continued, comparison } = facts;
  const major = facts.significance === 'major-tactic' || facts.significance === 'finish';
  const lead = major ? ({ enthusiastic: 'Big moment! ', 'uninterested-but-interested': 'Now that’s worth a look. ',
    uninterested: 'There it is. ' })[voice] ?? '' : '';
  const result = (kind, ordinary, explain, force) => ({ kind, ordinary, explain, force });
  const contrasted = adverse.has(entry?.label) && boundedContrast(move, comparison);
  const comparative = contrasted?.text ?? comparisonExplanation(move, entry, comparison, viewer);
  if (mate && mate.id !== 'checkmate') {
    const protection = facts.pairedMate && !/protects the queen/u.test(mate.explanation) ?
      ' The knight also protects the checking queen.' : '';
    return result('named-mate', lead + mate.headline + '.', mate.explanation + protection, true);
  }
  if (facts.forkCapture && !facts.rookForQueen) {
    const reply = facts.forkCapture;
    const targets = group.format(fork.targets.map(target => piece(target, move, viewer)));
    const engineReply = entry?.played?.pv?.[0] === move.lan && !entry.played.partial && reliable(entry.played, 12) &&
      replayContinuation(move.before, entry.played.pv, 2)?.steps[1];
    const separate = engineReply && engineReply.move.lan !== reply.lan && engineReply.check &&
      engineReply.move.piece === 'q' ? ' The searched continuation shows a different reply, a queen check.' : '';
    return result('capturable-fork', upper(mover(move, viewer)) + ' attacks ' + targets + ', but the fork can be answered.',
      'In the game, ' + side(reply.color) + ' took the forking piece with a ' + roles[reply.piece] +
      ' before it could take either target.' + separate, true);
  }
  if (facts.rookForQueen) return result('conditional-rook-for-queen',
    'The rook check sets up a possible material trade.',
    'If the queen takes the checking rook, the remaining rook can take the queen. That gains four points in this exchange.', true);
  if (facts.recordedExchange) {
    const { actor, steps, material } = facts.recordedExchange;
    const white = actor === 'w' ? material : -material;
    if (white) {
      const captures = color => group.format(steps.filter(step => step.move.color === color)
        .map(step => capturedPiece(step.move)));
      const winner = white > 0 ? 'White' : 'Black';
      const detail = 'White took ' + captures('w') + '. Black took ' + captures('b') +
        '. ' + winner + ' gained ' + Math.abs(white) + ' points of material in this exchange.';
      return result('recorded-square-exchange', winner + ' comes out ahead in the exchange.', detail, true);
    }
  }
  if (promotion) {
    const type = roles[promotion.role], alternatives = promotion.alternatives;
    const ordinary = upper(mover(move, viewer, 'p')) + ' promotes to a ' + type + (promotion.role === 'q' ? '.' : '. That’s an underpromotion.');
    const explain = alternatives ? 'The engine finds mate in ' + alternatives.alternativeMate + ' with a ' +
      roles[alternatives.alternativeRole] + ', and mate in ' + alternatives.playedMate + ' with the ' + type + '.' :
      'Promotion changes the pawn’s movement immediately. The new ' + type + (promotion.role === 'n' ?
        ' can jump over pieces.' : promotion.role === 'b' ? ' covers diagonals.' : promotion.role === 'r' ?
          ' covers ranks and files.' : ' covers ranks, files and diagonals.');
    return result('promotion', ordinary, explain, true);
  }
  if (entry?.label === 'Great' && entry.critical?.pathway === 'important-pawn-capture') {
    const praise = ({ enthusiastic: 'Good spot. ', 'uninterested-but-interested': 'That pawn matters. ' })[voice] ?? '';
    return result('great-pawn-capture', praise + upper(mover(move, viewer)) + ' takes an important pawn.',
      'The engine found a clear gap between this capture and the next-best move. The comparison is from this position.', false);
  }
  if (facts.matingSample) {
    const { winner, distance, steps } = facts.matingSample;
    const finish = roles[steps.at(-1).move.piece];
    const line = side(winner) + ' has a mate-in-' + distance + ' line in the engine search.';
    const firstCheck = steps.find(step => step.check)?.move;
    const setup = firstCheck?.piece && roles[firstCheck.piece];
    const threat = setup && setup !== finish ? 'The ' + setup + ' starts with check. The ' + finish + ' delivers mate.' :
      'Follow the checks in the searched continuation. The ' + finish + ' delivers mate at the end of that line.';
    return result('sampled-mate', line, threat, true);
  }
  if (adverse.has(entry?.label) && comparative) {
    const exchange = comparison.alternative.captured === 'q' &&
      comparison.alternativeReply?.captured === 'q' && comparison.alternativeReply.to === comparison.alternative.to;
    const ordinary = contrasted?.source === 'illustration' && contrasted.moves[1]?.san.endsWith('+') ?
      ({ enthusiastic: 'Watch the checking reply. It changes the whole exchange.',
        'uninterested-but-interested': 'The next check is where the trouble starts.',
        analytical: 'The checking reply sets up a material gain in the searched line.',
        uninterested: 'The check is the problem here.' })[voice] :
      exchange ? 'The engine’s stronger line starts with a queen exchange.' :
      entry.critical?.pathway === 'missed-advantage' ? 'There was a bigger advantage available before this move.' :
      entry.critical?.pathway === 'missed-drawing-chance' ? 'A stronger defence was available before this move.' :
      entry.critical?.pathway === 'lost-position-deterioration' ? 'This makes an already difficult position harder to defend.' : null;
    const linked = contrasted?.source === 'alternative' && facts.previous?.piece === 'n' && comparison.alternative.san.endsWith('+');
    const explanation = linked ? 'After the previous knight move, a checking reply was available. ' + comparative : comparative;
    return result(contrasted ? (contrasted.localExchange ? 'bounded-played-exchange' : 'bounded-comparison') : 'comparison',
      ordinary, explanation, exchange);
  }
  if (facts.payoff) {
    const { capture, recapture } = facts.payoff;
    const target = piece({ type: capture.captured, color: capture.color === 'w' ? 'b' : 'w' }, move, viewer);
    const taking = mover(move, viewer) + ' takes ' + target;
    const ordinary = ({
      enthusiastic: 'That fork pays off. ' + upper(taking) + '.',
      analytical: upper(taking) + ', following through on the earlier fork.',
      uninterested: upper(taking) + '. The fork worked.',
      'uninterested-but-interested': 'Remember the fork? This is where ' + target + ' comes off.',
    })[voice] ?? upper(taking) + '.';
    const detail = recapture ? side(recapture.color) + ' can take back with a ' + roles[recapture.piece] +
      '. The capture is real, and the exchange can still change.' : 'There is no immediate legal recapture on that square.';
    return result('recorded-fork-payoff', ordinary, detail, true);
  }
  if (fork && discoveredCheck) {
    const attacker = piece(discoveredCheck.attackers[0], move, viewer);
    const targets = group.format(fork.targets.map(target => piece(target, move, viewer)));
    const moving = mover(move, viewer);
    const ordinary = ({
      enthusiastic: 'Two threats in one move! ' + upper(moving) + ' forks ' + targets + ' and lets ' + attacker + ' give check.',
      analytical: upper(moving) + ' opens a checking line for ' + attacker + ' while forking ' + targets + '.',
      uninterested: upper(attacker) + ' gives check. ' + upper(moving) + ' forks ' + targets + '.',
      'uninterested-but-interested': 'Look at ' + attacker + ': it’s giving check now, and ' + moving + ' has a fork on ' + targets + '.',
    })[voice] ?? upper(moving) + ' forks ' + targets + ' and uncovers a check.';
    const queen = fork.targets.find(target => target.type === 'q');
    const sample = entry?.matched && !entry.provisional && reliable(entry?.played, 12) &&
      replayContinuation(move.before, entry.played.pv, 4);
    const payoff = sample?.steps?.[2]?.move;
    const takes = queen && payoff?.from === move.to && payoff.to === queen.square && payoff.captured === 'q' ?
      ' In the searched line, the knight takes the queen once the check is answered.' : '';
    return result('fork-and-discovered-check', ordinary,
      'The defender has to deal with the check before making an unrelated move to save a forked piece.' + takes, true);
  }
  if (discoveredCheck && move.captured === 'q') return result('capture-and-discovered-check',
    lead + upper(mover(move, viewer)) + ' takes the queen and uncovers a check.',
    upper(piece(discoveredCheck.attackers[0], move, viewer)) +
      ' gives the check from behind the moving piece. The reply has to address that check immediately.', true);
  if (fork) {
    const targets = fork.targets;
    return result('fork', lead + upper(mover(move, viewer)) + ' forks ' + group.format(targets.map(target => piece(target, move, viewer))) + '.',
      targets.some(target => target.type === 'k') ?
        'The reply must get the king out of check first.' : null, true);
  }
  if (discoveredCheck || discoveredAttack) {
    const fact = discoveredCheck ?? discoveredAttack;
    const attacker = piece(fact.attackers[0], move, viewer);
    return result(fact.id, upper(mover(move, viewer)) + ' moves out of the way and opens a line for ' + attacker + '.',
      upper(attacker) + (discoveredCheck ? ' is the piece giving check. The opponent has to respond to it.' :
        ' now attacks ' + piece(fact.targets[0], move, viewer) + '. The queen can still move or be defended.'), true);
  }
  if (continued) return result('recorded-continuation', lead + upper(mover(move, viewer)) + ' follows through on the earlier tactic.',
    'This is the recorded payoff. The ' + roles[move.piece] + ' takes a ' + roles[move.captured] + '.', true);
  if (entry?.label === 'Great' && entry.critical?.pathway && entry.critical.pathway !== 'advanced-resource') {
    const saving = entry.critical.pathway === 'only-saving';
    const ordinary = saving ? 'This is an important defensive choice.' : 'This makes more of the position than the other moves searched.';
    return result('great-comparison', ordinary, saving ?
      'The top alternative search dropped sharply. This move preserves significantly better defensive chances.' :
      'The next-best move scores meaningfully lower in the same-depth search. The gap is what makes this choice stand out.', false);
  }
  if (development) {
    const pawn = development.contacts.find(contact => contact.role === 'p');
    return result('development', upper(mover(move, viewer)) + ' develops from the back rank.',
      pawn ? 'The developed piece also ' + (pawn.color === move.color ? 'supports ' : 'attacks ') +
        piece({ type: 'p', color: pawn.color }, move, viewer) + ' in the centre.' : development.opensCastlingPath ?
        'Moving this piece clears one square between the king and rook on the kingside.' : development.contacts.length ?
          'From here it covers new central squares, giving it a role in central play.' : null, false);
  }
  if (facts.bishopDiagonal) return result('bishop-diagonal', upper(mover(move, viewer)) + ' advances and opens a bishop’s diagonal.',
    'The pawn leaves a square on the bishop’s line. The bishop can now see further along that diagonal.', false);
  if (advance) {
    const ranks = ['one', 'two', 'three', 'four'][advance.ranks - 1];
    return result('passed-pawn', upper(mover(move, viewer)) +
      (advance.earlierAdvances ? ' keeps pushing toward promotion.' : ' advances as a passed pawn.'),
      'It is ' + ranks + (advance.ranks === 1 ? ' rank' : ' ranks') +
      ' from promotion. There is no opposing pawn ahead of it on its own or either adjacent file.', false);
  }
  if (facts.conversion && !adverse.has(entry?.label)) return result('mating-conversion', 'The move keeps a short mating line available.',
    'The search still finds mate in ' + facts.conversion + '. Play through the line to see how it finishes.', false);
  if (move.captured === 'q' && !adverse.has(entry?.label))
    return result('major-capture', lead + upper(mover(move, viewer)) + ' takes the queen.', null, false);
  return {};
}
