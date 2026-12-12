import { Chess } from 'chess.js';
import { tileCode } from './hand.js';
import { captureValue } from './tile-ledger.js';

const names = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const colorName = color => color === 'w' ? 'White' : 'Black';
const capturedOn = move => move.isEnPassant() ? move.to[0] + move.from[1] : move.to;
const recaptures = move => new Chess(move.after).moves({ verbose: true })
  .filter(reply => reply.captured && capturedOn(reply) === move.to);

export function comparableTacticalScores(best, played) {
  const safe = line => line?.depth >= 10 && line.pv?.length && !line.bound && !line.score?.bound &&
    ['mate', 'cp'].includes(line.score?.type) && Number.isFinite(line.score.value);
  return Boolean(safe(best) && safe(played) && Math.abs(best.depth - played.depth) <= 4);
}

// This comparison tests an actual reply, then replays the *same* capture after a distinct alternative.
// It never treats an attack-map entry as proof that the defender could recapture.
export function abandonedDefence(move, reply, alternative) {
  if (!reply?.captured || reply.before !== move.after || captureValue(reply) < 3) return null;
  const target = capturedOn(reply);
  const before = new Chess(move.before), after = new Chess(move.after);
  if (target === move.to || !before.attackers(target, move.color).includes(move.from) ||
      after.attackers(target, move.color).includes(move.to) || recaptures(reply).length) return null;
  let contrast;
  if (alternative?.before === move.before) {
    const position = new Chess(alternative.after);
    const sameCapture = position.moves({ square: reply.from, verbose: true }).find(candidate => candidate.captured === reply.captured &&
      tileCode(candidate) === tileCode(reply));
    if (sameCapture) {
      const recapture = recaptures(sameCapture).find(answer => answer.from === move.from ||
        (alternative.from === move.from && answer.from === alternative.to));
      if (recapture) contrast = { move: alternative.san, reply: sameCapture.san, recapture: recapture.san };
    }
  }
  return {
    mechanism: 'abandoned-defence', target, defender: { type: move.piece, square: move.from, color: move.color },
    reply: reply.san, payoff: reply.san, payoffSquare: target, status: 'conditional', contrast,
    brief: move.san + ' leaves the ' + names[reply.captured] + ' on ' + target + ' open to ' + reply.san + '.',
    detail: move.san + ' takes the ' + names[move.piece] + ' off its defence of ' + target + '. If ' +
      colorName(reply.color) + ' plays ' + reply.san + ', the ' + names[reply.captured] + ' goes without an immediate recapture.' +
      (contrast ? ' After ' + contrast.move + ', the same capture can be answered by ' + contrast.recapture + '.' : ''),
  };
}

export function tacticalRefutation(played, reply) {
  if (!played || !reply || reply.before !== played.move.after) return null;
  const fork = played.rootMotifs.find(item => item.id === 'fork');
  const escape = fork && played.forkProof?.outcomes?.find(item => item.code === tileCode(reply));
  if (escape && !escape.capture && reply.san.endsWith('+')) {
    return {
      mechanism: 'countercheck', target: reply.to, reply: reply.san, payoff: reply.san, payoffSquare: reply.to,
      status: 'conditional', brief: reply.san + ' checks back and prevents an immediate profitable capture of a fork target.',
      detail: fork.explanation + ' But ' + reply.san +
        ' gives check in return, and no immediate capture of the fork targets wins material after it.',
    };
  }
  if (!reply.captured) return null;
  const square = capturedOn(reply);
  const idea = played.rootMotifs.find(item => ['fork', 'skewer', 'two-piece-double-threat', 'discovered-attack'].includes(item.id) &&
    item.attackers.length === 1 && item.attackers[0].square === square);
  const offer = played.rootMotifs.find(item => item.id === 'sacrifice' && item.targets[0]?.square === square);
  const apparentIdea = /[+#]$/.test(played.move.san) || played.move.captured ||
    played.rootMotifs.some(item => ['fork', 'discovered-attack', 'discovered-check', 'decoy'].includes(item.id));
  if (!idea && (!offer || !apparentIdea || played.material.recovery || !played.material.commitment ||
      square !== played.move.to)) return null;
  if (recaptures(reply).some(answer => captureValue(answer) >= captureValue(reply))) return null;
  const mechanism = idea ? 'capture-attacker' : 'unsound-offer';
  return {
    mechanism, target: square, reply: reply.san, payoff: reply.san, payoffSquare: square,
    status: 'conditional',
    brief: reply.san + ' takes the ' + names[reply.captured] + (idea ? ' before it can follow up.' : ' and the material stays with ' + colorName(reply.color) + ' in this line.'),
    detail: idea ? idea.explanation + ' But ' + reply.san + ' removes the attacker before it can follow up.' :
      'If ' + colorName(reply.color) + ' accepts with ' + reply.san + ', the ' + names[reply.captured] + ' is lost and the shown line does not recover the material.',
  };
}

const decisive = new Set(['x-ray', 'remove-defender', 'deflection', 'overloading', 'interference', 'zwischencheck', 'zwischenzug',
  'square-clearance', 'pinned-defender', 'decoy', 'pin-break', 'recapture-elsewhere', 'countercheck', 'desperado']);

export function linkTacticalEpisode(steps, trigger, primary, material, source) {
  const root = steps[trigger], reply = steps[trigger + 1];
  const payoff = steps.find((step, index) => index > trigger && step.move.san.endsWith('#') && step.move.color === root.move.color);
  const matchingRecovery = material.recoveryIndex === undefined ? null : steps[material.recoveryIndex];
  const discovery = matchingRecovery && root.findings.find(item => item.id === 'discovered-attack' &&
    item.targets[0]?.square === matchingRecovery.capturedSquare && item.attackers[0]?.square === matchingRecovery.move.from &&
    !steps.slice(trigger + 1, material.recoveryIndex).some(step => step.move.from === matchingRecovery.move.from ||
      step.move.to === matchingRecovery.move.from || step.move.from === matchingRecovery.capturedSquare ||
      step.move.to === matchingRecovery.capturedSquare || step.capturedSquare === matchingRecovery.capturedSquare));
  const recorded = source === 'game';
  const status = recorded ? 'verified' : 'conditional';
  if (material.commitment && discovery && reply && matchingRecovery) {
    const [bishop] = discovery.attackers;
    const [target] = discovery.targets;
    const by = colorName(root.move.color);
    const other = colorName(reply.move.color);
    const from = 'the ' + names[bishop.type] + ' on ' + bishop.square;
    const victim = 'the ' + names[target.type] + ' on ' + target.square;
    const interval = material.recoveryIndex === trigger + 2 ? '' : ' later';
    const action = /[+#]$/.test(root.move.san) ? ' gives check and opens a line for ' : ' opens a line for ';
    return {
      mechanism: 'discovered-recovery', status, target: target.square, attacker: bishop, victim: target,
      reply: reply.move.san, payoff: matchingRecovery.move.san, payoffSquare: target.square,
      payoffIndex: material.recoveryIndex,
      links: [
        { from: trigger, to: trigger + 1, relation: 'offer-accepted', squares: [reply.capturedSquare] },
        { from: trigger, to: material.recoveryIndex, relation: 'opens-capture-line', squares: [bishop.square, target.square] },
        { from: trigger + 1, to: material.recoveryIndex, relation: 'recovers-material', squares: [reply.capturedSquare, target.square] },
      ],
      spectator: 'I was watching ' + root.move.san +
        '. Meanwhile, ' + from + ' has a clear run at ' + victim + '. ' +
        (recorded ? reply.move.san + ' took the offer. ' + matchingRecovery.move.san + ' got the material back.' :
          'If ' + other + ' takes with ' + reply.move.san + ', ' + matchingRecovery.move.san + ' can get the material back.'),
      warm: root.move.san + (action.includes('check') ? ' gives check and' : '') + ' opens a route for the ' + names[bishop.type] + ' from ' + bishop.square + ' to ' + target.square + '. ' +
        (recorded ? 'After ' + reply.move.san + ' took the ' + names[reply.move.captured] + ', ' + matchingRecovery.move.san +
          ' recovered the material.' : 'If ' + other + ' accepts with ' + reply.move.san + ', ' + matchingRecovery.move.san +
          ' can recover the offered material in this line.'),
      brief: root.move.san + ' opens the ' + names[bishop.type] + '’s line to ' + target.square + '. ' +
        (recorded ? 'After ' + reply.move.san + ', ' + matchingRecovery.move.san + ' recovered the material.' :
          'After ' + reply.move.san + ', ' + matchingRecovery.move.san + ' can recover the material' + interval + '.'),
      detail: root.move.san + action + from + ' to attack ' + victim + '. ' +
        (recorded ? other + ' took the ' + names[reply.move.captured] + ' with ' + reply.move.san + '. ' + by +
          ' recovered the material' + interval + ' with ' + matchingRecovery.move.san + '.' :
          'If ' + other + ' accepts the ' + names[reply.move.captured] + ' with ' + reply.move.san + ', ' + by +
          ' can recover the material' + interval + ' with ' + matchingRecovery.move.san + (interval ? ' in this line.' : '.')),
    };
  }
  if (primary?.link && decisive.has(primary.id)) {
    const { link } = primary;
    const explanation = recorded && primary.id === 'x-ray' ?
      'After ' + root.move.san + ', ' + reply.move.san + ' cleared ' + reply.move.from +
        '. That opened the line for the ' + names[link.attacker.type] + ' on ' + link.attacker.square +
        ' to take back with ' + link.payoff + '.' :
      primary.explanation;
    return { mechanism: primary.id, status, ...link,
      links: [{ from: trigger, to: link.payoffIndex, relation: primary.id, squares: primary.squares }],
      brief: primary.brief ?? explanation, detail: explanation };
  }
  const last = steps.at(-1);
  if (material.commitment && reply && last.findings.some(item => item.id === 'stalemate')) {
    const payoffIndex = steps.length - 1;
    const explanation = reply === last ? reply.move.san +
      (recorded ? ' accepted the offer and left the side to move stalemated.' :
        ' accepts the offer and leaves the side to move stalemated in this line.') :
      (recorded ? 'After ' + reply.move.san + ' accepted the offer, ' + last.move.san + ' left the side to move stalemated.' :
        'If ' + reply.move.san + ' accepts the offer, ' + last.move.san + ' later ends the illustrated line in stalemate.');
    return { mechanism: 'stalemate-sacrifice', status, reply: reply.move.san, payoff: last.move.san, payoffIndex,
      links: [{ from: trigger, to: payoffIndex, relation: 'ends-in-stalemate', squares: [reply.capturedSquare] }],
      brief: explanation, detail: explanation };
  }
  if (matchingRecovery && material.commitment && primary?.id === 'sacrifice') {
    const mechanism = matchingRecovery.move.promotion ? 'promotion-recovery' : 'temporary-sacrifice';
    return { mechanism, status, target: matchingRecovery.capturedSquare,
      reply: reply.move.san, payoff: matchingRecovery.move.san, payoffSquare: material.recoverySquare,
      payoffIndex: material.recoveryIndex,
      links: [{ from: trigger + 1, to: material.recoveryIndex, relation: 'recovers-material', squares: primary.squares }],
      brief: primary.explanation, detail: primary.explanation };
  }
  if (payoff && !root.move.san.endsWith('#')) {
    const payoffIndex = steps.indexOf(payoff);
    const cage = payoff.findings.find(item => item.id.endsWith('mate') && item.status === 'verified');
    const brief = (recorded ? 'The recorded attack ended with ' : 'The shown line ends with ') + payoff.move.san + '.';
    return { mechanism: 'mating-route', status, payoff: payoff.move.san, payoffSquare: payoff.move.to, payoffIndex,
      links: [{ from: trigger, to: payoffIndex, relation: 'leads-to-mate', squares: cage?.squares ?? [payoff.move.to] }],
      brief, detail: [brief, cage?.explanation].filter(Boolean).join(' ') };
  }
  return null;
}

export function defenceCoverage(defences, illustrated, forkProof) {
  return defences.map(move => {
    const code = tileCode(move);
    const outcome = forkProof?.outcomes?.find(item => item.code === code);
    return { code, san: move.san, status: outcome ? 'bounded' : code === illustrated ? 'illustrated' : 'legal',
      ...(outcome && { immediateCapture: outcome.capture ?? null }) };
  });
}

export function tacticalStep(episode, index) {
  const link = episode.connection;
  if (!link || !link.links?.length) return null;
  const step = episode.steps[index];
  if (link.mechanism === 'discovered-recovery') {
    if (index === episode.trigger) return 'The move opens the line from ' + link.attacker.square + ' to ' + link.target + '.';
    if (index === episode.trigger + 1) return step.move.san + ' accepts the material offer.';
    if (index === link.payoffIndex) return step.move.san + ' recovers the offered material on ' + link.payoffSquare + '.';
  }
  if (index === episode.trigger + 1 && link.reply && link.payoffIndex > index) {
    if (link.mechanism === 'x-ray') return link.reply + ' clears the line from ' + link.attacker.square + ' to ' + link.target + '.';
    if (['deflection', 'overloading', 'decoy'].includes(link.mechanism)) return link.reply + ' leaves ' + link.target + ' without its previous defender.';
    if (link.mechanism === 'zwischencheck') return link.reply + ' answers the check. The delayed recapture is still available.';
  }
  if (index === episode.trigger) return link.brief;
  if (index === link.payoffIndex && link.mechanism === 'x-ray')
    return step.move.san + ' uses the line the recapture just cleared.';
  if (index === link.payoffIndex && link.payoffSquare) return step.move.san + ' is the payoff on ' + link.payoffSquare + ' in this line.';
  return null;
}
