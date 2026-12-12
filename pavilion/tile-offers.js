import { Chess } from 'chess.js';
import { fortuneLoss, fortuneValue } from './fortune.js';
import { tileCode } from './hand.js';
import { readWind } from './open-wall.js';
import { tileWorth } from './seats-bar.js';
import { exposedTile, sacrificeLedger } from './tile-ledger.js';
import { tileNames } from './tile-table.js';

function naturalCapture(hand, offer, lines = []) {
  const before = new Chess(offer.before);
  const captures = hand.moves({ verbose: true }).filter(move => (tileWorth[move.captured] ?? 0) >= 3 &&
    exposedTile(before, hand, offer, move.to));
  if (!captures.length) return null;
  const appeal = move => tileWorth[move.captured] * 2 - tileWorth[move.piece] +
    (lines[0]?.pv[0] === tileCode(move) ? .5 : 0);
  return captures.sort((a, b) => appeal(b) - appeal(a))[0];
}

export function offerRoots(fen, lines) {
  return lines.slice(0, 4).flatMap(line => {
    if (line.depth < 6 || fortuneLoss(lines[0].score, line.score) >= 80) return [];
    const hand = new Chess(fen);
    const move = hand.move(line.pv[0]);
    const capture = naturalCapture(hand, move);
    return capture && tileWorth[capture.captured] - (tileWorth[move.captured] ?? 0) >= 2 ? [{ move, capture, line }] : [];
  }).slice(0, 2);
}

export function offeredTile(fen, latest, lines) {
  if (!latest || !lines.length) return null;
  const hand = new Chess(fen);
  const capture = naturalCapture(hand, latest, lines);
  if (!capture) return null;
  return { move: latest, capture };
}

export function judgeOffer(offer, response) {
  if (!response || response.depth < 7 || response.pv[0] !== tileCode(offer.capture)) return null;
  const { move } = offer;
  const line = readWind(move.after, response.pv, 5);
  const taken = line.moves[0];
  if (!taken) return null;
  const answer = line.moves[1];
  const gained = (tileWorth[taken.captured] ?? 0) - (tileWorth[move.captured] ?? 0);
  const immediate = answer?.captured && answer.to === taken.to ? gained - tileWorth[answer.captured] : gained;
  const accepting = fortuneValue(response.score);
  const piece = tileNames[taken.captured];
  const proof = sacrificeLedger(move.before, [tileCode(move), ...response.pv]);
  let kind, text;
  if (answer?.captured && answer.to === taken.to && Math.abs(immediate) <= 1 && Math.abs(accepting) < 420) {
    kind = 'Trade';
    text = taken.san + ' and ' + answer.san + ' exchange roughly equal material.';
  } else if (proof && (accepting <= -115 || (Math.abs(accepting) <= 35 && proof.checks.length >= 2))) {
    kind = 'Sacrifice';
    text = 'If ' + taken.san + ' takes the ' + piece + ', ' + (answer ? answer.san + ' is the reply to look for.' : 'there is tactical compensation in this line.');
  } else if (gained >= 2 && accepting >= 110 && line.material - (tileWorth[move.captured] ?? 0) >= 2) {
    kind = 'Blunder';
    text = taken.san + ' wins the ' + piece + ' in the checked line.';
  } else {
    kind = 'Piece offer';
    text = taken.san + ' is legal. The checked line does not settle whether the offer is sound.';
  }
  return { kind, text, piece, move, pv: response.pv, score: response.score, depth: response.depth,
    bound: response.bound ?? response.score.bound, evidence: proof };
}
