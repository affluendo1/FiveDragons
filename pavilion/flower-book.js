import { Chess } from 'chess.js';
import { readTile } from './hand.js';

const handKey = hand => hand.fen().split(' ').slice(0, 4).join(' ');

export class FlowerBook {
  constructor(rows = []) {
    this.hands = new Map();
    for (const { fen, move, name, eco } of rows) {
      const hand = new Chess(fen);
      const key = handKey(hand);
      if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(move) || typeof name !== 'string' || !name.trim() ||
          !/^[A-E][0-9]{2}$/.test(eco)) throw new Error('Invalid opening book entry');
      hand.move(readTile(move));
      if (!this.hands.has(key)) this.hands.set(key, new Map());
      const candidates = this.hands.get(key).get(move) ?? [];
      candidates.push({ name: name.trim(), eco });
      this.hands.get(key).set(move, candidates);
    }
  }

  find(hand, move) {
    const candidates = this.hands.get(handKey(hand))?.get(move);
    return candidates?.at(-1) ?? null;
  }
}
