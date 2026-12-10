import { Chess } from 'chess.js';
import { faceSource, paintedArrows, TileTable, tileNames } from './tile-table.js';
import { seal } from './icons.js';

export function describeTile(move) {
  if (!move) return '';
  const side = move.color === 'w' ? 'White' : 'Black';
  if (move.isKingsideCastle()) return side + ' castles kingside';
  if (move.isQueensideCastle()) return side + ' castles queenside';
  const action = move.captured ? ' captures ' + tileNames[move.captured] + ' on ' : ' moves to ';
  return side + ' ' + tileNames[move.piece] + ' on ' + move.from + action + move.to +
    (move.promotion ? ' and promotes to a ' + tileNames[move.promotion] : '') +
    (move.san.endsWith('#') ? ' · Checkmate' : move.san.endsWith('+') ? ' · Check' : '');
}

export function readLine(fen, codes) {
  const hand = new Chess(fen);
  const moves = [];
  for (const code of codes) {
    try { moves.push(hand.move(code)); } catch { break; }
  }
  return moves;
}

export class Lantern {
  constructor({ table, arrows, caption, notation, controls, onChange }) {
    this.table = new TileTable(table, arrows);
    this.arrows = arrows;
    this.caption = caption;
    this.notation = notation;
    this.controls = controls;
    this.onChange = onChange;
    this.cursor = 0;
    this.moves = [];
  }

  show(fen, option, pavilion) {
    const changedPosition = this.fen !== fen;
    const changedSettings = this.pavilion !== pavilion;
    this.pavilion = pavilion;
    if (changedPosition) {
      this.fen = fen;
      this.explicit = false;
      this.identity = null;
    }
    const preferred = option?.entry.pv.join(' ') ?? '';
    if (changedPosition || (!this.explicit && preferred !== this.identity)) {
      this.load(option, { notify: false });
    } else if (changedSettings) {
      this.paint();
    }
  }

  load(option, { explicit = false, autoplay = false, notify = true } = {}) {
    this.pause(false);
    this.option = option;
    this.identity = option?.entry.pv.join(' ') ?? '';
    this.explicit = explicit;
    const limit = option?.limit ?? 12;
    this.moves = option ? readLine(this.fen, option.entry.pv.slice(0, limit)) : [];
    this.cursor = 0;
    this.paint();
    if (autoplay && this.moves.length) this.play();
    if (notify) this.onChange();
  }

  paint() {
    if (!this.fen) return;
    const move = this.moves[this.cursor - 1];
    const next = this.moves[this.cursor];
    const hand = new Chess(move?.after ?? this.fen);
    this.table.show(hand, move, this.pavilion, true);
    const code = next && next.from + next.to + (next.promotion ?? '');
    const tone = this.option?.tone ?? 'best';
    paintedArrows(this.arrows, code ? [{ code, tone }] : [], this.pavilion, false);
    this.table.mark(code, tone);
    this.caption.replaceChildren();
    const described = move ?? next;
    if (described) {
      const icon = document.createElement('img');
      icon.alt = '';
      icon.src = faceSource({ color: described.color, type: described.piece }, this.pavilion.pieces);
      const text = document.createElement('span');
      text.textContent = describeTile(described);
      this.caption.append(icon, text);
    } else {
      this.caption.textContent = 'Choose a move to preview its continuation.';
    }
    const signature = this.moves.map(move => move.lan).join(' ');
    if (this.notation.dataset.line !== signature) {
      this.notation.dataset.line = signature;
      this.notation.replaceChildren(...this.moves.map((move, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'line-tile mono';
        button.textContent = (move.color === 'w' ? move.before.split(' ')[5] + '.' : index === 0 ? move.before.split(' ')[5] + '…' : '') + move.san;
        button.setAttribute('aria-label', describeTile(move));
        button.addEventListener('click', () => this.seek(index + 1));
        return button;
      }));
    }
    for (const [index, button] of [...this.notation.children].entries()) {
      if (index + 1 === this.cursor) {
        button.setAttribute('aria-current', 'step');
        const start = button.offsetLeft;
        const end = start + button.offsetWidth;
        if (end > this.notation.scrollLeft + this.notation.clientWidth) this.notation.scrollLeft = end - this.notation.clientWidth;
        else if (start < this.notation.scrollLeft) this.notation.scrollLeft = start;
      } else button.removeAttribute('aria-current');
    }
    this.controls.prev.disabled = this.cursor === 0;
    this.controls.next.disabled = this.cursor >= this.moves.length;
    this.controls.play.disabled = !this.moves.length;
    this.controls.study.disabled = !this.moves.length;
    this.controls.study.hidden = !this.moves.length;
    const label = this.timer ? 'Pause preview' : 'Play preview';
    this.controls.play.setAttribute('aria-label', label);
    this.controls.play.title = label;
    this.controls.play.firstElementChild.innerHTML = seal(this.timer ? 'pause' : 'play');
  }

  seek(index) {
    this.pause(false);
    this.cursor = Math.max(0, Math.min(this.moves.length, index));
    this.paint();
  }

  play() {
    if (this.timer || !this.moves.length) return;
    if (this.cursor === this.moves.length) this.cursor = 0;
    this.timer = setInterval(() => {
      this.cursor++;
      if (this.cursor >= this.moves.length) this.pause(false);
      this.paint();
    }, this.pavilion.previewSpeed);
    this.paint();
  }

  pause(render = true) {
    clearInterval(this.timer);
    this.timer = null;
    if (render) this.paint();
  }
}
