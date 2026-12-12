import { Chess, DEFAULT_POSITION } from 'chess.js';
import { captureSquare, coachCase, colorName, mateCases, otherSide, spoken } from './coach-board.js';
import { explainableLine, moveFields } from './coach-position.js';
import { expectedScore } from './fortune.js';
import { tileCode } from './hand.js';
import { tileNames } from './tile-table.js';
import { resultFlags } from './coach-timeline.js';

export function positionKey(fen) {
  const fields = fen.split(' ');
  if (fields[3] !== '-' && !new Chess(fen).moves({ verbose: true }).some(move => move.isEnPassant())) fields[3] = '-';
  return fields.slice(0, 4).join(' ');
}

export function provenCase(id, proof, fields = {}) {
  return { ...coachCase(id, fields), proof };
}

const knownResults = ['1-0', '0-1', '1/2-1/2'];
const winnerOf = result => result === '1-0' ? 'w' : result === '0-1' ? 'b' : null;
const fromMover = (chance, mover, side) => mover === side ? chance : 1 - chance;
const reliable = (line, move) => explainableLine(line) && !line.bound && !line.score.bound &&
  (!move || line.pv[0] === tileCode(move));
const compared = (entry, move) => reliable(entry?.best) && reliable(entry?.played, move) &&
  Math.abs(entry.best.depth - entry.played.depth) <= 4;

export function recordedEnding(headers, board, occurrences = 0) {
  const result = headers.Result;
  if (!knownResults.includes(result)) return null;
  const reason = (headers.Termination ?? '').trim();
  const named = /\b(white|black)\b/i.exec(reason)?.[1]?.toLowerCase()[0];
  const winner = winnerOf(result);
  const side = named ?? (winner && otherSide(winner));
  const actor = side && colorName(side);
  const fields = { eventActor: actor, eventResult: result, resigningColor: actor, abandoningColor: named && actor,
    timedOutColor: actor, result };
  const ended = (id, proof, flag, extra = {}) => ({ ...provenCase(id, proof, { ...fields, ...extra }), flag, side });
  const halfmoves = Number(board.fen().split(' ')[4]);
  if (winner && (!named || named !== winner) && /\bresign(?:s|ed|ation)?\b/i.test(reason)) {
    return ended('event-resigned', 'recordedResignation', 'resignation');
  }
  if (/\b(time forfeit|out of time|on time|timeout|flagged|time expiry)\b/i.test(reason) && (!winner || !named || named !== winner)) {
    return winner ? ended('event-timeout', 'recordedTimeForfeit', 'timeout') : ended('event-timeout-draw', 'recordedTimeDraw', 'timeDraw');
  }
  if (/\babandon(?:ed|ment)\b/i.test(reason)) return ended('event-abandoned', 'recordedAbandonment', 'abandonment');
  if (/\badjudicat(?:ed|ion)\b/i.test(reason)) return ended('event-result-correction', 'recordedAdjudication', 'adjudication');
  if (!winner) {
    if (/\b(draw accepted|accepted draw|draw by agreement|mutual agreement|agreed draw|draw agreed)\b/i.test(reason)) {
      return ended('event-draw-accepted', 'recordedDrawAcceptance', 'agreedDraw');
    }
    const rule = /\bthreefold\b/i.test(reason) && occurrences >= 3 ? 'threefold repetition'
      : /(?:\bfifty.move\b|\b50.move\b)/i.test(reason) && halfmoves >= 100 ? 'fifty-move rule' : null;
    if (rule) return ended('event-draw-claimed', 'recordedValidDrawClaim', rule.startsWith('threefold') ? 'threefold' : 'fiftyMove', {
      drawRule: rule, claimantColor: /claim/i.test(reason) && named ? actor : null,
    });
    return ended('event-draw-unknown', 'unknownDrawTermination', 'unknownDraw');
  }
  return null;
}

export function recordedDrawEvents(headers, moves) {
  const events = new Map();
  const text = headers.BestMoveDrawEvents;
  if (!text || !moves.length) return events;
  let pending, previousPly = -1, accepted = false;
  for (const record of text.split(',')) {
    const match = /^([0-9]+):(White|Black):(offer|decline|accept)$/i.exec(record.trim());
    if (!match || accepted) return new Map();
    const ply = Number(match[1]), side = match[2].toLowerCase()[0], action = match[3].toLowerCase();
    if (ply < previousPly || ply > moves.length) return new Map();
    const board = new Chess(ply ? moves[ply - 1].after : moves[0].before);
    if (board.isCheckmate() || board.isStalemate() || board.isInsufficientMaterial() ||
        Number(board.fen().split(' ')[4]) >= 150) return new Map();
    const eventActor = colorName(side);
    let event;
    if (action === 'offer') {
      if (ply === moves.length && winnerOf(headers.Result)) return new Map();
      pending = side;
      event = provenCase('event-draw-offered', 'recordedDrawOffer', { eventActor });
    } else if (!pending || pending === side) {
      return new Map();
    } else if (action === 'decline') {
      event = provenCase('event-draw-declined', 'recordedDrawDecline', { eventActor });
      pending = null;
    } else if (ply === moves.length && headers.Result === '1/2-1/2') {
      accepted = true;
      event = provenCase('event-draw-accepted', 'recordedDrawAcceptance', {
        eventActor, acceptingColor: eventActor, offerColor: colorName(pending),
      });
    } else return new Map();
    if (!event) return new Map();
    if (!events.has(ply)) events.set(ply, []);
    events.get(ply).push(event);
    previousPly = ply;
  }
  return events;
}

export function matingRun(entries, moves, headers = {}) {
  const last = moves.at(-1);
  if (!last) return {};
  const finished = last.san.endsWith('#');
  const ending = !finished && recordedEnding(headers, new Chess(last.after));
  const finalLine = entries.at(-1)?.played;
  const prefix = ending?.flag === 'resignation' && reliable(finalLine, last) && finalLine.score.type === 'mate' &&
    (last.color === ending.side ? finalLine.score.value < 0 : finalLine.score.value > 1);
  if (!finished && !prefix) return {};
  const side = finished ? last.color : otherSide(ending.side);
  let segment, detour = false;
  for (const [index, move] of moves.entries()) {
    if (move.color !== side) continue;
    const entry = entries[index];
    const final = finished && index === moves.length - 1;
    // The mating move itself proves mate in one even if no engine search was needed.
    const comparable = final || compared(entry, move);
    const best = final ? 1 : comparable && entry.best.score.type === 'mate' ? entry.best.score.value : 0;
    const played = final ? 1 : comparable && entry.played.score.type === 'mate' ? entry.played.score.value : 0;
    if (best <= 0 || best !== played) {
      if (best > 0 && (played > best || played <= 0)) detour = true;
      segment = undefined;
      continue;
    }
    if (!segment || played > segment.remaining - 1) segment = { index, distance: played, turns: 0, remaining: played };
    segment.turns++;
    segment.remaining = played;
  }
  return segment?.distance >= 2 && segment.turns <= segment.distance ? { segment, detour, prefix } : { detour, prefix };
}

function newlyOpenedRay(move, after) {
  const before = new Chess(move.before);
  const targets = after.board().flat().filter(piece => piece && piece.color !== move.color && piece.type !== 'p');
  for (const target of targets) {
    const old = before.attackers(target.square, move.color);
    const slider = after.attackers(target.square, move.color).find(square => square !== move.to &&
      'brq'.includes(after.get(square)?.type ?? '-') && !old.includes(square));
    if (slider) return 'the line from ' + slider + ' to ' + target.square;
  }
  return null;
}

export function rareMoveCases(move, entry, occurrences, run, moves, previousMove) {
  const after = new Chess(move.after);
  const fields = moveFields(move);
  const underpromotion = move.promotion && move.promotion !== 'q';
  const castle = move.isKingsideCastle() || move.isQueensideCastle();
  const result = [];
  const add = (id, proof, extra) => result.push(provenCase(id, proof, { ...fields, ...extra }));
  const winningBefore = reliable(entry?.best) && expectedScore(entry.best.score) >= .83;
  if (after.isCheckmate()) {
    if (move.isEnPassant()) add('en-passant-mate', 'epActualMate', { epRemovedSquare: fields.captureSquare });
    if (underpromotion) add('underpromotion-mate', 'underpromotionActualMate', { promotionSquare: move.to });
    if (castle) add('castle-mate', 'castleActualMate');
    if (run?.detour) add('mate-converted-after-delay', 'mateConversionWithDetour', { mateFinishMove: move.san });
    else if (run?.segment) add('mate-converted-clean', 'cleanMateConversion', {
      mateStartMove: moveFields(moves[run.segment.index]).numberedMove,
      mateStartDistance: run.segment.distance, mateFinishMove: move.san,
    });
    return result;
  }
  if (after.isStalemate()) {
    if (move.promotion) add('promotion-stalemate', 'promotionActualStalemate');
    if (winningBefore) add('draw-stalemate-win', 'winningSideStalemates');
    return result;
  }
  if (lastQueens(move, after, previousMove)) {
    const material = after.board().flat().filter(piece => piece && piece.type !== 'k');
    add('draw-last-queens', 'lastQueensDeadPosition', { deadMaterial: spoken(['the two kings', ...material.map(piece => 'a ' + tileNames[piece.type])]) });
  } else if (winningBefore && (after.isInsufficientMaterial() || occurrences >= 5 || Number(after.fen().split(' ')[4]) >= 150)) {
    add('draw-win-lost-actual', 'winningMoveEndsDraw');
  }
  if (move.isEnPassant()) {
    const ray = newlyOpenedRay(move, after);
    if (ray) add('en-passant-discovery', 'epDiscoveredAttack', { epRemovedSquare: fields.captureSquare, epOpenedRay: ray });
  }
  if (underpromotion) {
    if (reliable(entry?.played, move) && expectedScore(entry.played.score) >= .83 &&
        new Chess(new Chess(move.before).move({ from: move.from, to: move.to, promotion: 'q' }).after).isStalemate()) {
      add('underpromotion-avoids-stalemate', 'underpromotionAvoidsStalemate', { promotionSquare: move.to });
    }
    add('underpromotion-actual', 'actualUnderpromotion', { promotionSquare: move.to });
  }
  return result;
}

function lastQueens(move, after, previousMove) {
  return move.captured === 'q' && previousMove?.captured === 'q' && previousMove.piece === 'q' &&
    captureSquare(move) === previousMove.to && after.isInsufficientMaterial();
}

function trajectory(entries, moves, winner) {
  const band = value => value >= .83 ? 'w' : value <= .17 ? 'b' : value >= .42 && value <= .58 ? 'equal' : null;
  const positions = moves.flatMap((move, index) => {
    const entry = entries[index];
    if (!compared(entry, move)) return [];
    const before = fromMover(expectedScore(entry.best.score), move.color, 'w');
    const after = fromMover(expectedScore(entry.played.score), move.color, 'w');
    return [{ index, mover: move.color, before, after, tag: band(after) }];
  });
  const enough = positions.length >= 8 && positions.length >= moves.length * .55;
  const changes = positions.filter(point => point.tag && band(point.before) && band(point.before) !== point.tag &&
    Math.abs(point.before - point.after) >= .22);
  const flips = positions.filter(point => point.tag === 'w' || point.tag === 'b').map(point => point.tag)
    .filter((tag, index, tags) => index === 0 || tag !== tags[index - 1]);
  const tail = positions.slice(-10);
  const flagged = entries.filter((entry, index) => ['Blunder', 'Catastrophe'].includes(entry.label) && moves[index] && compared(entry, moves[index]));
  const flags = {
    winnerComeback: Boolean(winner && positions.some((point, index) => point.tag === otherSide(winner) &&
      positions.slice(index + 1).some(later => later.tag === winner))),
    drawRescue: changes.some(point => point.tag === 'equal' && fromMover(point.before, 'w', point.mover) <= .17),
    winWasted: changes.some(point => fromMover(point.before, 'w', point.mover) >= .83 && fromMover(point.after, 'w', point.mover) <= .58),
    multipleLeadSwaps: flips.length >= 3,
    mutualMajorErrors: flagged.some(entry => entry.color === 'w') && flagged.some(entry => entry.color === 'b'),
    mostlyEqual: enough && positions.filter(point => point.tag === 'equal').length >= positions.length * .6,
    oneSided: enough && ['w', 'b'].some(side => positions.filter(point => point.tag === side).length >= positions.length * .75),
    steadyConversion: Boolean(winner && tail.length >= 8 && tail.at(-1).index >= moves.length - 3 &&
      tail.every((point, index) => point.tag === winner && (!index || point.index === tail[index - 1].index + 1))),
    lateSwing: changes.some(point => point.index >= moves.length * .75),
    earlySwing: changes.some(point => point.index < 20 && entries[point.index]?.phase === 'Opening'),
  };
  return flags;
}

export function gameSummaryEvidence(entries, headers, moves, {
  facts = [], run = matingRun(entries, moves, headers), events = recordedDrawEvents(headers, moves),
} = {}) {
  const last = moves.at(-1);
  if (!last) return { verifiedFlags: resultFlags(headers.Result, { plyCount: 0 }), fields: {} };
  const after = new Chess(last.after);
  const key = positionKey(last.after);
  const occurrences = 1 + moves.filter(move => positionKey(move.before) === key).length;
  const halfmoves = Number(after.fen().split(' ')[4]);
  const infer = after.isCheckmate() ? last.color === 'w' ? '1-0' : '0-1'
    : after.isStalemate() || after.isInsufficientMaterial() || halfmoves >= 150 || occurrences >= 5 ? '1/2-1/2' : undefined;
  const result = knownResults.includes(headers.Result) ? headers.Result : infer ?? '*';
  const boardFinish = infer && infer === result;
  const ending = !infer && recordedEnding(headers, after, occurrences);
  const checkmate = Boolean(boardFinish && after.isCheckmate());
  const drawBoard = boardFinish && result === '1/2-1/2';
  const winner = winnerOf(result);
  const finishes = checkmate ? mateCases(last, after, new Chess(last.before), moves.slice(0, -1)) : [];
  const patterns = finishes.map(item => item.id);
  const tags = facts.flatMap(fact => fact.cases.map(item => item.id));
  const rank = run.segment?.distance;
  const promotions = moves.filter(move => move.promotion);
  const drawEvents = [...events.values()].flat();
  const acceptedDrawOffer = Boolean(!infer && drawEvents.some(event => event.id === 'event-draw-accepted'));
  const lastEval = compared(entries.at(-1), last) ? expectedScore(entries.at(-1).played.score) : null;
  const actorChance = lastEval !== null && ending?.side ? fromMover(lastEval, last.color, ending.side) : null;
  const verifiedFlags = {
    ...resultFlags(result, { plyCount: moves.length, terminationKnown: Boolean(boardFinish || ending && ending.flag !== 'unknownDraw') }),
    ...trajectory(entries, moves, winner),
    acceptedDrawOffer, rejectedOffer: drawEvents.some(event => event.id === 'event-draw-declined'),
    checkmate, foolsMate: patterns.includes('fools-mate'), scholarsMate: patterns.includes('scholar-mate'),
    ladderMate: finishes.some(item => item.fields.motif === 'Ladder mate'),
    arabianMate: finishes.some(item => item.fields.motif === 'Arabian mate'),
    bodenMate: finishes.some(item => item.fields.motif === 'Boden’s mate'),
    anastasiaMate: finishes.some(item => item.fields.motif === 'Anastasia’s mate'), backRankMate: patterns.includes('back-rank'),
    smotheredMate: patterns.includes('smothered-mate'), discoveredMate: patterns.includes('discovered-mate'),
    epMate: checkmate && last.isEnPassant(), castleMate: checkmate && (last.isKingsideCastle() || last.isQueensideCastle()),
    underpromotionMate: checkmate && Boolean(last.promotion && last.promotion !== 'q'),
    cleanMate5: checkmate && rank === 5 && !run.detour, cleanMateShort: checkmate && rank >= 2 && rank <= 4 && !run.detour,
    cleanMateLong: checkmate && rank >= 6 && !run.detour, mateDetour: checkmate && run.detour,
    cleanMatePrefix5: run.prefix && rank === 5 && !run.detour,
    resignedFacingMate: run.prefix,
    resignedWhileWinning: ending?.flag === 'resignation' && actorChance >= .83,
    resignedWhileEqual: ending?.flag === 'resignation' && actorChance !== null && actorChance >= .42 && actorChance <= .58,
    resignedWhileLosing: ending?.flag === 'resignation' && actorChance !== null && actorChance <= .17,
    flaggedWhileWinning: ending?.flag === 'timeout' && actorChance >= .83,
    flaggedWhileEqual: ending?.flag === 'timeout' && actorChance !== null && actorChance >= .42 && actorChance <= .58,
    stalemate: drawBoard && after.isStalemate(), promotionStalemate: drawBoard && after.isStalemate() && Boolean(last.promotion),
    winningStalemate: drawBoard && tags.includes('draw-stalemate-win'),
    deadPosition: drawBoard && after.isInsufficientMaterial(), lastQueensDraw: drawBoard && tags.includes('draw-last-queens'),
    lastQueensWinDraw: drawBoard && tags.includes('draw-last-queens') && reliable(entries.at(-1)?.best) && expectedScore(entries.at(-1).best.score) >= .83,
    fivefold: drawBoard && occurrences >= 5, seventyFiveMove: drawBoard && halfmoves >= 150,
    underpromotion: promotions.some(move => move.promotion !== 'q'), multiplePromotions: promotions.length >= 2,
    enPassant: moves.some(move => move.isEnPassant()), epDiscovery: tags.includes('en-passant-discovery'),
    underpromotionAvoidsStalemate: tags.includes('underpromotion-avoids-stalemate'), knightPromotionFork: tags.includes('underpromotion-knight-fork'),
    shortMate: checkmate && moves.length <= 24 && moves[0].before === DEFAULT_POSITION, longGame: moves.length >= 120,
    longBook: entries.slice(0, 10).length === 10 && entries.slice(0, 10).every(entry => entry.book) && moves[0].before === DEFAULT_POSITION,
    missedGift: facts.some(fact => fact.gift), multipleMissedGifts: facts.filter(fact => fact.gift).length >= 2,
    queenLoss: tags.includes('queen-lost-actual'), perpetualTheme: tags.includes('perpetual'),
  };
  if (ending) verifiedFlags[ending.flag] = true;
  if (acceptedDrawOffer) {
    verifiedFlags.agreedDraw = true;
    verifiedFlags.unknownDraw = false;
  }
  return { verifiedFlags, fields: {
    summaryWinner: winner && colorName(winner), summaryEventActor: ending?.fields?.eventActor,
    summaryPromotionPiece: last.promotion && tileNames[last.promotion], summaryMateDistance: rank,
  } };
}
