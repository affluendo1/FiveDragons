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
      this.hands.get(key).set(move, { name: name.trim(), eco });
    }
  }

  find(hand, move) {
    return this.hands.get(handKey(hand))?.get(move) ?? null;
  }
}
