import { inspectLine } from './chess-evidence.js';
import { showOpening } from './openings.js';
import { River, handStatus, tileCode } from './hand.js';
import { Jade } from './jade.js';
import { botTurnPlan, humanTile } from './sparring-style.js';
import { readLine } from './lantern.js';
import { coachBoardNote } from './coach-dialogue.js';
import { materialWind } from './open-wall.js';
import { opposite, showSeats } from './seats-bar.js';
import { canMateOnTime, clockText, queuedSteps, resolveQueued } from './sparring-rules.js';
import { paintedArrows, TileTable, tileNames } from './tile-table.js';

const engineUrl = import.meta.env.BASE_URL + 'jade/stockfish-18-lite-single.js';
const names = { w: 'White', b: 'Black' };

export class Sparring {
  constructor(root, askPromotion, analyse) {
    this.root = root;
    this.find = selector => root.querySelector(selector);
    this.askPromotion = askPromotion;
    this.analyse = analyse;
    this.river = new River();
    this.side = 'w';
    this.names = { w: 'You', b: 'BestMove bot' };
    this.ink = new Set();
    this.highlights = new Set();
    this.table = this.find('#play-table');
    this.board = new TileTable(this.table, this.find('#play-arrows'), moves => this.choose(moves));
    this.board.inputMoves = square => this.isTurn()
      ? this.river.hand.moves({ square, verbose: true })
      : queuedSteps(this.river.hand, square, this.side);
    const form = this.find('#new-match');
    try { form.elements.player.value = localStorage.getItem('bestmove.player') ?? ''; } catch {}
    form.elements.opponent.addEventListener('change', () => this.syncOpponent(form));
    this.syncOpponent(form);
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (this.live() && !confirm('Start a new game and end the current one?')) return;
      this.start(new FormData(form));
    });
    root.addEventListener('click', event => {
      const action = event.target.closest('[data-match]')?.dataset.match;
      if (action === 'resign' && this.live()) {
        const side = this.local ? this.river.hand.turn() : this.side;
        this.finish((this.local ? this.names[side] : 'You') + ' resigned', opposite(side),
          (side === 'w' ? 'White' : 'Black') + ' resigned');
      }
      if (action === 'draw' && this.live() && this.isTurn() && this.canClaim()) this.claimDraw('Draw claimed');
      if (action === 'review' && this.river.tiles.length) this.analyse(this.river);
      if (action === 'hint') this.hint();
      const history = event.target.closest('[data-play-ply]');
      if (history) this.seekHistory(Number(history.dataset.playPly));
      if (['first', 'prev', 'next', 'last'].includes(action)) this.seekHistory(action);
      if (action === 'flip') { this.flipped = !this.flipped; this.clearInk(); this.paint(); }
      if (action === 'copy') this.copyGame();
      if (action === 'cancel-premove') this.clearQueue();
    });
    for (const type of ['coach', 'assist']) this.find('[name=' + type + ']').addEventListener('change', () => this.updateHints());
    this.table.addEventListener('contextmenu', event => event.preventDefault());
    this.table.addEventListener('pointerdown', event => {
      if (event.button === 0) this.clearInk();
      const square = event.target.closest('[data-square]')?.dataset.square;
      if (event.button === 2 && square) this.drawFrom = { square, pointer: event.pointerId };
    });
    window.addEventListener('pointerup', event => {
      if (event.pointerId !== this.drawFrom?.pointer) return;
      const end = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-square]');
      if (end && this.table.contains(end)) this.writeMark(this.drawFrom.square, end.dataset.square);
      this.drawFrom = null;
    });
    window.addEventListener('pointercancel', event => {
      if (event.pointerId === this.drawFrom?.pointer) this.drawFrom = null;
    });
    this.table.addEventListener('keydown', event => {
      if (event.key === 'Escape') { this.clearInk(); this.clearQueue(); }
    });
  }

  live() { return this.started && !this.result; }
  isTurn() { return this.local || this.river.hand.turn() === this.side; }
  coachOn() { return !this.local && this.find('[name=coach]').checked; }
  assistOn() { return !this.local && this.find('[name=assist]').checked; }
  canClaim() { return handStatus(this.river.hand).note.includes('draw claim available'); }
  show(pavilion) { this.pavilion = pavilion; this.paint(); }

  syncOpponent(form) {
    const local = form.elements.opponent.value === 'local';
    for (const field of form.querySelectorAll('[data-bot-option]')) field.hidden = local;
    form.querySelector('[data-local-option]').hidden = !local;
    form.querySelector('#play-player-label').textContent = local ? 'White name' : 'Your name';
    form.elements.player.placeholder = local ? 'White' : 'You';
    form.toggleAttribute('data-local-options', local);
  }

  start(data) {
    this.controller?.abort();
    clearTimeout(this.queuedTimer);
    clearInterval(this.timer);
    const siteName = String(data.get('player')).trim();
    try { localStorage.setItem('bestmove.player', siteName); } catch {}
    this.local = data.get('opponent') === 'local';
    const color = data.get('color');
    this.side = this.local ? 'w' : color === 'random' ? (Math.random() < .5 ? 'w' : 'b') : color;
    this.level = +data.get('level');
    this.names = this.local ? { w: siteName || 'White', b: String(data.get('blackPlayer')).trim() || 'Black' } :
      { [this.side]: siteName || 'You', [opposite(this.side)]: 'BestMove ' + this.level };
    this.river = new River(undefined, [], { White: this.names.w, Black: this.names.b,
      Event: this.local ? 'BestMove local game' : 'BestMove bot game' });
    this.result = null;
    this.error = '';
    this.started = true;
    this.pending = null;
    this.queue = null;
    this.ink.clear();
    this.highlights.clear();
    this.drawFrom = null;
    this.historyPly = null;
    this.flipped = this.side === 'b';
    this.board.selected = null;
    const [minutes, increment] = String(data.get('clock')).split('+').map(Number);
    this.time = { w: minutes * 60000, b: minutes * 60000 };
    this.increment = increment * 1000;
    this.since = performance.now();
    this.hintStage = 0;
    this.hintLine = null;
    this.timer = setInterval(() => this.paintClock(), 100);
    this.paint();
    this.next();
  }

  paint() {
    this.root.toggleAttribute('data-match-started', Boolean(this.started));
    this.root.toggleAttribute('data-local-match', Boolean(this.local));
    const display = { ...this.pavilion, flipped: this.flipped ?? this.side === 'b' };
    const ply = this.historyPly ?? this.river.index;
    const shown = this.historyPly === null || this.historyPly === undefined ? this.river
      : { hand: this.river.replay(ply), tiles: this.river.tiles, index: ply };
    this.board.inputColor = this.local ? this.river.hand.turn() : this.side;
    this.board.show(shown.hand, this.river.tiles[ply - 1], display, !this.live() || shown !== this.river);
    showOpening(this.find('#play-opening'), this.river, ply);
    showSeats([this.find('#play-top'), this.find('#play-bottom')], shown, display.flipped ? 'b' : 'w', this.names, display, this.started);
    this.paintHistory();
    const mover = this.local ? this.names[this.river.hand.turn()] + ' to move' : 'Your turn';
    this.find('#match-state').textContent = this.result || this.error || (!this.started ? ''
      : this.isTurn() ? mover + (this.river.hand.inCheck() ? ' · Check' : '') : 'Bot is thinking…');
    this.find('[data-match=resign]').disabled = !this.live();
    this.find('[data-match=review]').disabled = !this.result || !this.river.index;
    this.find('[data-match=draw]').hidden = !this.live() || !this.isTurn() || !this.canClaim();
    this.find('[data-match=cancel-premove]').hidden = !this.queue;
    this.find('.coach-card').hidden = !this.coachOn();
    this.paintMarks();
    this.paintClock();
    this.paintHint();
  }

  remaining(side, now = performance.now()) {
    return this.time[side] - (this.live() && this.river.hand.turn() === side ? Math.max(0, now - this.since) : 0);
  }

  paintClock() {
    if (!this.started) return;
    const now = performance.now();
    const ticking = this.river.hand.turn();
    for (const row of [this.find('#play-top'), this.find('#play-bottom')]) {
      const value = this.remaining(row.dataset.side, now);
      const clock = row.querySelector('time');
      if (!clock) continue;
      clock.textContent = clockText(value);
      clock.toggleAttribute('data-low', value < 20000);
    }
    if (this.live() && this.remaining(ticking, now) <= 0) {
      this.time[ticking] = 0;
      const winner = opposite(ticking);
      const termination = (ticking === 'w' ? 'White' : 'Black') + ' ran out of time';
      if (canMateOnTime(this.river.hand, winner)) this.finish(names[ticking] + ' ran out of time · ' + names[winner] + ' wins', winner, termination);
      else this.finish('Draw on time · Insufficient mating material', null, termination);
    }
  }

  claimDraw(message) {
    const hand = this.river.hand;
    const rule = hand.isThreefoldRepetition() ? 'threefold repetition' : 'fifty-move rule';
    this.finish(message, null, (hand.turn() === 'w' ? 'White' : 'Black') + ' claimed a draw by ' + rule);
  }

  finish(message, winner, termination) {
    if (!this.live()) return;
    const active = this.river.hand.turn();
    this.time[active] = Math.max(0, this.remaining(active));
    this.result = message;
    this.river.headers.Result = winner === 'w' ? '1-0' : winner === 'b' ? '0-1' : winner === 'abort' ? '*' : '1/2-1/2';
    if (termination) this.river.headers.Termination = termination;
    this.queue = null;
    this.controller?.abort();
    clearInterval(this.timer);
    clearTimeout(this.queuedTimer);
    this.paint();
  }

  clearQueue() {
    const waiting = this.queue && this.isTurn();
    this.queue = null;
    this.board.selected = null;
    this.paint();
    if (waiting && this.live()) this.updateHints();
  }

  choose(moves) {
    if (!this.live() || this.historyPly != null) return;
    if (!this.isTurn()) {
      this.queue = moves[0];
      this.board.selected = null;
      this.board.landing = null;
      this.paint();
      return;
    }
    if (moves.length > 1) this.askPromotion(moves, move => this.commit(move));
    else this.commit(moves[0]);
  }

  commit(candidate) {
    if (!this.live()) return;
    const now = performance.now();
    const side = this.river.hand.turn();
    const time = this.remaining(side, now);
    if (time <= 0) { this.paintClock(); return; }
    const move = resolveQueued(this.river.hand, candidate);
    if (!move) return;
    this.river.play(tileCode(move));
    this.time[side] = time + this.increment;
    this.since = now;
    this.ink.clear();
    this.highlights.clear();
    this.board.selected = null;
    this.hintLine = null;
    this.hintStage = 0;
    if (side === this.side) this.queue = null;
    const status = handStatus(this.river.hand);
    if (status.ended) {
      this.finish(status.note === 'Draw' ? 'Draw · ' + status.title : status.note + ' · Checkmate',
        this.river.hand.isCheckmate() ? side : null);
      return;
    }
    if (side !== this.side && this.queue) {
      const queued = this.queue;
      const legal = resolveQueued(this.river.hand, queued);
      if (legal) {
        const settle = this.pavilion.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 225 : 0;
        this.since = now + settle;
        this.queuedTimer = setTimeout(() => {
          if (this.queue === queued && this.live() && this.isTurn()) this.commit(legal);
        }, settle);
      } else {
        this.queue = null;
      }
    }
    this.paint();
    this.next();
  }

  next() {
    this.controller?.abort();
    if (!this.live() || this.local) return;
    if (this.isTurn()) {
      if (!this.queue) this.updateHints();
      return;
    }
    if (this.canClaim()) { this.claimDraw('Bot claimed a draw'); return; }
    this.searchBot();
  }

  search(options) {
    const controller = new AbortController();
    this.controller = controller;
    const position = this.river.position();
    const job = (this.work ?? Promise.resolve()).then(async () => {
      if (controller.signal.aborted) return [];
      if (!this.engine || this.engine.failed) this.engine = new Jade(engineUrl);
      return this.engine.search({ ...options, position, signal: controller.signal, hash: 16 });
    });
    this.work = job.catch(() => {});
    return { controller, job };
  }

  async searchBot() {
    const plan = botTurnPlan(this.river.hand, this.level, this.remaining(opposite(this.side)), this.increment);
    const { controller, job } = this.search(plan.search);
    try {
      const lines = await job;
      if (controller.signal.aborted || !this.live() || this.isTurn()) return;
      const pick = humanTile(lines, plan.moves, this.level, { opening: plan.opening, latest: this.river.tiles.at(-1) });
      if (!pick) throw new Error('The engine did not return a move.');
      const wait = Math.min(plan.think - (performance.now() - this.since), this.remaining(opposite(this.side)) - 25);
      await new Promise(resolve => setTimeout(resolve, Math.max(0, wait)));
      if (!controller.signal.aborted && this.live() && !this.isTurn()) this.commit(pick);
    } catch {
      if (controller.signal.aborted) return;
      this.error = 'Bot engine unavailable. Start a new game to retry.';
      this.finish(this.error, 'abort');
    }
  }

  updateHints() {
    if (!this.isTurn()) { this.paintHint(); return; }
    this.controller?.abort();
    this.hintLine = null;
    this.hintStage = 0;
    this.paintMarks();
    this.paintHint();
    if (!this.live() || (!this.coachOn() && !this.assistOn())) return;
    const hand = this.river.hand;
    const { controller, job } = this.search({ count: Math.min(3, hand.moves().length), depth: 13, time: 380 });
    job.then(lines => {
      if (controller.signal.aborted || !this.live() || !this.isTurn() || !lines[0]) return;
      const line = lines[0];
      const move = readLine(hand.fen(), line.pv.slice(0, 1))[0];
      if (!move) return;
      const evidence = inspectLine(hand.fen(), line);
      const idea = evidence?.rootMotifs[0];
      const gain = materialWind(hand.fen(), line);
      this.hintLine = { line, move, evidence, kind: line.score.type === 'mate' && line.score.value > 0 ? 'a mating attack'
        : idea ? idea.headline.toLowerCase() : gain ? 'a material-winning sequence' : null };
      this.paintHint();
      this.paintMarks();
    }).catch(() => {});
  }

  hint() {
    if (!this.hintLine || !this.live() || !this.isTurn() || !this.coachOn()) return;
    this.hintStage = Math.min(3, this.hintStage + 1);
    this.paintHint();
    this.paintMarks();
  }

  paintHint() {
    const card = this.find('.coach-card');
    card.hidden = !this.coachOn();
    const hint = this.find('#coach-text');
    const button = this.find('[data-match=hint]');
    const ready = this.isTurn() && this.live() && this.hintLine;
    button.disabled = !ready || this.hintStage === 3;
    button.textContent = this.hintStage === 2 ? 'Show the move' : 'Another hint';
    if (!ready) { hint.textContent = 'I’ll offer a hint when it’s your turn.'; return; }
    const { kind, move, evidence } = this.hintLine;
    if (this.hintStage === 0) hint.textContent = kind ? 'Can you spot the tactic?' : 'Ask for a hint if you get stuck.';
    if (this.hintStage === 1) hint.textContent = kind ? 'Look for ' + (kind.startsWith('a ') ? kind : 'a ' + kind) + '.' : 'Compare a move that develops a piece with your forcing moves.';
    if (this.hintStage === 2) hint.textContent = 'Look at the ' + tileNames[move.piece] + ' on ' + move.from + '.';
    if (this.hintStage === 3) {
      const note = evidence?.rootMotifs.slice(0, 2).map(item => item.explanation).join(' ') || coachBoardNote(move);
      hint.textContent = 'Try ' + move.san + '. ' + (note ?? 'Watch how your opponent replies.');
    }
  }

  clearInk() {
    if (!this.ink.size && !this.highlights.size) return;
    this.ink.clear();
    this.highlights.clear();
    this.paintMarks();
  }

  seekHistory(action) {
    const current = this.historyPly ?? this.river.index;
    const points = { first: 0, prev: current - 1, next: current + 1, last: this.river.index };
    const target = Math.max(0, Math.min(this.river.index, points[action] ?? action));
    this.historyPly = target === this.river.index ? null : target;
    this.board.selected = null;
    this.clearInk();
    this.paint();
  }

  paintHistory() {
    const ply = this.historyPly ?? this.river.index;
    const panel = this.find('#play-history');
    const key = this.river.tiles.map(tileCode).join(' ') + '/' + ply;
    if (panel.dataset.key === key) return;
    panel.dataset.key = key;
    for (const step of ['first', 'prev', 'next', 'last']) {
      this.find('[data-match=' + step + ']').disabled = step === 'first' || step === 'prev' ? !ply : ply === this.river.index;
    }
    this.find('[data-match=copy]').disabled = !this.river.index;
    panel.replaceChildren();
    if (!this.river.index) return;
    this.river.tiles.forEach((move, index) => {
      if (move.color === 'w') {
        const n = document.createElement('span');
        n.textContent = move.before.split(' ')[5] + '.';
        panel.append(n);
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'move-button mono';
      button.textContent = move.san;
      button.dataset.playPly = index + 1;
      if (index + 1 === ply) button.setAttribute('aria-current', 'step');
      panel.append(button);
    });
    if (this.historyPly == null) panel.scrollTop = panel.scrollHeight;
  }

  async copyGame() {
    const status = this.find('#play-copy-status');
    try { await navigator.clipboard.writeText(this.river.pgn()); status.textContent = 'PGN copied'; }
    catch { status.textContent = 'Clipboard unavailable'; }
  }

  writeMark(from, to) {
    const collection = from === to ? this.highlights : this.ink;
    const mark = from === to ? from : from + to;
    if (collection.has(mark)) collection.delete(mark);
    else collection.add(mark);
    this.paintMarks();
  }

  paintMarks() {
    for (const [square, cell] of this.board.cells) {
      cell.toggleAttribute('data-ink', this.highlights.has(square));
      cell.toggleAttribute('data-premove', this.historyPly == null && (this.queue?.from === square || this.queue?.to === square));
    }
    const arrows = [...this.ink].map(code => ({ code, tone: 'bad' }));
    if (this.historyPly == null && this.queue) arrows.push({ code: tileCode(this.queue), tone: 'alternate' });
    if (this.historyPly == null && this.live() && this.isTurn() && this.hintLine && (this.assistOn() || this.coachOn() && this.hintStage === 3)) {
      arrows.push({ code: this.hintLine.line.pv[0], tone: 'best', selected: true });
    }
    paintedArrows(this.find('#play-arrows'), arrows, { ...this.pavilion, flipped: this.flipped ?? this.side === 'b' }, false);
  }
}
