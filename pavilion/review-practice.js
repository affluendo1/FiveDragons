import { Chess } from 'chess.js';
import { displayFortune, expectedScore } from './fortune.js';
import { tileCode } from './hand.js';
import { paintedArrows, TileTable } from './tile-table.js';

export class ReviewPractice {
  constructor(dialog, promote, compare) {
    this.dialog = dialog;
    this.feedback = dialog.querySelector('#practice-feedback');
    this.layer = dialog.querySelector('#practice-arrows');
    this.promote = promote;
    this.compare = compare;
    this.nextButton = dialog.querySelector('[data-action=practice-next]');
    this.board = new TileTable(dialog.querySelector('#practice-table'), this.layer, moves => {
      if (moves.length > 1) promote(moves, move => this.attempt(move));
      else this.attempt(moves[0]);
    });
    dialog.addEventListener('close', () => this.cancel());
  }

  open(items, pavilion) {
    this.items = items;
    this.pavilion = pavilion;
    this.cursor = 0;
    this.dialog.showModal();
    this.reset();
  }

  cancel() { this.controller?.abort(); }

  reset() {
    this.cancel();
    const { entry, move } = this.items[this.cursor];
    this.hand = new Chess(move.before);
    this.feedback.textContent = '';
    this.dialog.querySelector('#practice-prompt').textContent = (entry.color === 'w' ? 'White' : 'Black') +
      ' to move · Find a stronger choice' + (this.items.length > 1 ? ' · ' + (this.cursor + 1) + ' of ' + this.items.length : '');
    const settings = { ...this.pavilion, flipped: entry.color === 'b' };
    this.board.selected = null;
    this.board.show(this.hand, null, settings, false);
    paintedArrows(this.layer, [], settings);
    this.nextButton.hidden = this.cursor + 1 >= this.items.length;
  }

  reveal() {
    this.reset();
    const { entry } = this.items[this.cursor];
    const move = this.hand.move(entry.best.pv[0]);
    this.board.show(this.hand, move, { ...this.pavilion, flipped: entry.color === 'b' }, true);
    this.feedback.textContent = move.san + ' is the strongest move in the review.';
  }

  next() {
    if (++this.cursor < this.items.length) this.reset();
    else this.dialog.close();
  }

  attempt(move) {
    if (this.controller && !this.controller.signal.aborted) return;
    const { entry, position } = this.items[this.cursor];
    const candidate = tileCode(move);
    this.hand.move(candidate);
    this.board.show(this.hand, move, { ...this.pavilion, flipped: entry.color === 'b' }, true);
    if (candidate === entry.best.pv[0]) {
      this.feedback.textContent = move.san + ' matches the strongest move found in the review.';
      return;
    }
    const controller = new AbortController();
    this.controller = controller;
    this.feedback.textContent = 'Comparing your move with the review choice…';
    this.compare(position, [entry.best.pv[0], candidate], controller.signal).then(lines => {
      if (controller.signal.aborted) return;
      const played = lines.find(line => line.pv[0] === candidate);
      if (!played || lines.length < 2 || played.depth < 8) {
        this.feedback.textContent = 'The comparison needs more depth. You can reset or show the solution.';
        return;
      }
      const loss = expectedScore(lines[0].score) - expectedScore(played.score);
      this.feedback.textContent = loss <= .055
        ? move.san + ' works as an alternative at depth ' + played.depth + '.'
        : move.san + ' scores ' + displayFortune(played.score) + ' compared with ' +
          displayFortune(lines[0].score) + ' for the stronger choice. Try again or show the solution.';
    }).catch(error => {
      if (!controller.signal.aborted) this.feedback.textContent = error.message;
    });
  }
}
