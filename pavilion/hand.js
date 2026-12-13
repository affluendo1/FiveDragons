import { Chess, DEFAULT_POSITION } from 'chess.js';
import { readPgnClockAnnotations, pgnTimeControl } from './pgn-clocks.js';

export const tileCode = move => move.from + move.to + (move.promotion ?? '');
export const readTile = code => ({ from: code.slice(0, 2), to: code.slice(2, 4), promotion: code[4] });

export class River {
  constructor(root = DEFAULT_POSITION, tiles = [], headers = {}, clocks = [], elapsed = []) {
    this.root = root;
    this.tiles = tiles;
    this.headers = headers;
    this.clocks = Object.freeze(clocks);
    this.elapsed = Object.freeze(elapsed);
    this.timeControl = pgnTimeControl(headers.TimeControl);
    this.index = tiles.length;
    this.hand = this.replay(this.index);
  }

  static fromPGN(text) {
    const hand = new Chess();
    hand.loadPgn(text.trim());
    const tiles = hand.history({ verbose: true });
    const { clocks, elapsed } = readPgnClockAnnotations(text.trim(), tiles);
    return new River(tiles[0]?.before ?? hand.fen(), tiles, hand.getHeaders(), clocks, elapsed);
  }

  static fromFEN(text) {
    const hand = new Chess(text.trim());
    const kings = { w: 0, b: 0 };
    for (const piece of hand.board().flat().filter(Boolean)) {
      if (piece.type === 'k') kings[piece.color]++;
      if (piece.type === 'p' && /[18]$/.test(piece.square)) {
        throw new Error('A pawn cannot occupy the first or eighth rank.');
      }
    }
    const fen = hand.fen();
    const [, turn, rights] = fen.split(' ');
    const previous = turn === 'w' ? 'b' : 'w';
    const previousKing = hand.board().flat().find(piece => piece?.type === 'k' && piece.color === previous);
    const castles = { K: ['e1', 'h1', 'w'], Q: ['e1', 'a1', 'w'], k: ['e8', 'h8', 'b'], q: ['e8', 'a8', 'b'] };
    if (kings.w !== 1 || kings.b !== 1 || hand.isAttacked(previousKing.square, turn)) {
      throw new Error('The side that just moved must have a king outside check.');
    }
    for (const right of rights.replace('-', '')) {
      const [king, rook, color] = castles[right];
      if (hand.get(king)?.type !== 'k' || hand.get(king)?.color !== color ||
          hand.get(rook)?.type !== 'r' || hand.get(rook)?.color !== color) {
        throw new Error('Castling rights require the matching king and rook on their home squares.');
      }
    }
    return new River(fen);
  }

  replay(index) {
    const hand = new Chess(this.root);
    for (const tile of this.tiles.slice(0, index)) hand.move(tileCode(tile));
    return hand;
  }

  seek(index) {
    this.index = Math.min(this.tiles.length, Math.max(0, index));
    this.hand = this.replay(this.index);
  }

  play(move) {
    const existing = this.tiles[this.index];
    const tile = this.hand.move(move);
    if (existing && tileCode(existing) === tileCode(tile)) {
      this.index++;
      return tile;
    }
    this.tiles = [...this.tiles.slice(0, this.index), tile];
    if (this.index < this.clocks.length) this.clocks = Object.freeze(this.clocks.slice(0, this.index));
    if (this.index < this.elapsed.length) this.elapsed = Object.freeze(this.elapsed.slice(0, this.index));
    if (this.headers.Result) this.headers = { ...this.headers, Result: '*' };
    this.index++;
    return tile;
  }

  fork(line = [], step = 0) {
    const river = new River(this.root, this.tiles.slice(0, this.index), { ...this.headers },
      this.clocks.slice(0, this.index), this.elapsed.slice(0, this.index));
    for (const code of line) river.play(code);
    river.seek(this.index + step);
    return river;
  }

  position(index = this.index) {
    const tiles = this.tiles.slice(0, index).map(tileCode);
    const fen = index === this.index ? this.hand.fen() : this.replay(index).fen();
    return { fen, root: this.root, tiles, key: [this.root, ...tiles].join(' ') };
  }

  clocksAt(index = this.index) {
    const samples = { w: null, b: null };
    if (!Number.isInteger(index) || index < 1 || index > this.tiles.length) return samples;
    for (const ply of [index - 1, index]) {
      if (ply > 0) samples[this.tiles[ply - 1].color] = this.clocks[ply - 1] ?? null;
    }
    return samples;
  }

  pgn() {
    const hand = new Chess(this.root);
    for (const [index, tile] of this.tiles.entries()) {
      hand.move(tileCode(tile));
      const clock = this.clocks[index], elapsed = this.elapsed[index];
      const comments = [clock && '[%clk ' + clock.notation + ']', elapsed && '[%emt ' + elapsed.notation + ']'].filter(Boolean);
      if (comments.length) hand.setComment(comments.join(' '));
    }
    for (const [name, value] of Object.entries(this.headers)) hand.setHeader(name, value);
    if (hand.isCheckmate()) hand.setHeader('Result', hand.turn() === 'w' ? '0-1' : '1-0');
    else if (hand.isStalemate() || hand.isInsufficientMaterial()) hand.setHeader('Result', '1/2-1/2');
    return hand.pgn({ maxWidth: 80 });
  }
}

export function pearlLine(fen, codes) {
  const hand = new Chess(fen);
  const tiles = [];
  for (const code of codes) {
    try {
      const move = hand.move(code);
      tiles.push({ san: move.san, code, color: move.color, number: Number(move.before.split(' ')[5]) });
    } catch {
      break;
    }
  }
  return tiles;
}

export function handStatus(hand) {
  const side = hand.turn() === 'w' ? 'White' : 'Black';
  if (hand.isCheckmate()) return { title: 'Checkmate', note: side === 'White' ? 'Black wins' : 'White wins', ended: true };
  if (hand.isStalemate()) return { title: 'Stalemate', note: 'Draw', ended: true };
  if (hand.isInsufficientMaterial()) return { title: 'Insufficient material', note: 'Draw', ended: true };
  const halfmoves = Number(hand.fen().split(' ')[4]);
  if (halfmoves >= 150) return { title: '75-move rule', note: 'Draw', ended: true };
  if (hand.isThreefoldRepetition()) {
    const key = hand.fen().split(' ').slice(0, 4).join(' ');
    const occurrences = [...hand.history({ verbose: true }).map(move => move.before), hand.fen()]
      .filter(fen => fen.split(' ').slice(0, 4).join(' ') === key).length;
    if (occurrences >= 5) return { title: 'Fivefold repetition', note: 'Draw', ended: true };
    return { title: side + ' to move', note: 'Threefold repetition · draw claim available' };
  }
  if (halfmoves >= 100) return { title: side + ' to move', note: '50-move rule · draw claim available' };
  return { title: side + ' to move', note: hand.inCheck() ? 'Check' : '' };
}
