// The manifest is the public writing contract. These narrower, executable
// predicates describe the routes the adapter can actually deliver. The offline
// compiler checks every projected name, confidence and slot against that file.
export const routes = Object.create(null);
function route(names, scopes, slots, fields, predicate, consumers = 'review experiment') {
  for (const name of names.split(' ')) {
    routes[name] = { scopes: scopes.split(' '), slots: slots.split(' '),
      fields: fields ? fields.split(' ') : [], predicate, consumers: consumers.split(' ') };
  }
}
const pieces = 'attacker targets';
const line = 'move reply payoff beneficiary';
const controls = 'tacticalDetail tacticStatus mechanism payoffMove payoffSquare';
const link = pieces + ' reply payoff beneficiary ' + controls;
route('tactical.material-offer', 'verified conditional', 'primary', 'move', 'fresh exposed piece with a legal acceptance and verified balance path');
route('tactical.discovered-attack', 'geometric', 'primary secondary', pieces, 'new ray to the same piece captured in the recovery');
route('tactical.temporary-sacrifice', 'verified conditional', 'primary continuation consequence', line, 'offer, acceptance and balance restored by a later move');
route('tactical.interposition tactical.break-pin', 'legal', 'primary', 'move tacticalDetail mechanism tacticStatus', 'legal evasion blocks a ray or removes an absolute pin');
route('tactical.overloading', 'conditional', 'primary continuation', 'reply payoff', 'one defender with two duties, recapture then distinct capture');
route('tactical.interference', 'conditional', 'primary continuation', line + ' targets', 'intervening piece cuts defence of the subsequent capture square');
route('tactical.decoy', 'conditional verified', 'primary continuation consequence', 'move defender ' + link, 'king accepts a checking offer and loses a defensive duty');
route('tactical.deflection tactical.remove-defender tactical.zwischencheck tactical.zwischenzug tactical.x-ray tactical.square-clearance',
  'conditional verified', 'primary secondary continuation consequence', line, 'linked replay through the capture or clearance payoff');
route('lifecycle.refuted', 'conditional', 'consequence', 'move defender ' + link, 'worse measured line and a concrete answer to the apparent threat');
route('lifecycle.continued', 'verified', 'consequence', 'move priorMove ' + link, 'matched uninterrupted branch from the earlier offer to the actual payoff');
route('lifecycle.allowed lifecycle.missed lifecycle.prevented', 'conditional engine-supported', 'consequence', line, 'specific opponent resource, superior unplayed line or searched alternative conceding mate');
route('delivery.tactical-connection', 'legal geometric conditional engine-supported verified', 'primary', link + ' priorMove',
  'one selected connection with a complete explanation and compatible lifecycle', 'review experiment preview');
route('opening.identified opening.variation', 'verified', 'opening', 'openingName eco', 'new catalogue match on a noncritical ply', 'review');
route('variation.stronger variation.near-equivalent variation.improve-on-blunder variation.find-preferred variation.repeat-original-error',
  'engine-supported', 'comparison', 'originalMove variantMove', 'exact same root and settings, matched cp, depth ≥13, corresponding relation or context', 'experiment');
route('delivery.alternative-line', 'engine-supported', 'comparison', 'best', 'same capture legally recapturable after a verified stronger alternative');
route('position.outpost position.doubled-pawns position.open-file position.semi-open-file position.seventh-rank position.pawn-chain position.isolated-pawn endgame.opposition',
  'geometric', 'primary', 'observation', 'changed board fact involving the moved piece, quiet move only');
route('defence.stalemate defence.insufficient-material', 'verified', 'primary consequence', 'move', 'actual terminal board with the specific rule');
export const mateRoutes = 'checkmate hook-mate morphy-mate greco-mate swallows-tail-mate damiano-mate lolli-mate suffocation-mate two-bishop-mate bishop-knight-mate queen-knight-mate queen-bishop-mate pawn-mate ladder-mate arabian-mate anastasia-mate boden-mate epaulette-mate dovetail-mate back-rank-mate smothered-mate'.split(' ');
route(mateRoutes.map(id => 'mate.' + id).join(' '), 'verified', 'primary closing', 'move attacker targets beneficiary', 'actual checkmate and exact checker, support and escape geometry');
route('good great best excellent brilliant book miss mistake blunder inaccuracy forced'.split(' ').map(id => 'grade.' + id).join(' '),
  'verified', 'reaction', '', 'final grade, reaction only');
route('narrative.reversals narrative.balanced narrative.comeback narrative.failed-conversion narrative.conversion narrative.decisive-swing narrative.gradual-advantage',
  'engine-supported', 'character', '', 'original chronological readings support this trajectory', 'summary');
route('narrative.advantage narrative.equaliser narrative.reversal', 'engine-supported', 'turning-point transition', 'turningMove beneficiary', 'selected numerical swing with numbered SAN', 'summary');
route('narrative.tactical-episode', 'verified', 'turning-point', 'turningMove beneficiary payoffMove payoffSquare', 'played conclusion of the exact linked sequence', 'summary');
route('narrative.short-mate', 'verified', 'closing', 'result finish turningMove beneficiary', 'actual short mating game, matching result', 'summary');

export const blockedState = {
  'narrative.walkout': 'Uninterested only. Legacy seeded departure replaces the message.',
  'narrative.walkout-return': 'Uninterested only. Legacy return at p+7 or earlier terminal interruption.',
  'delivery.coaching-absence': 'Synthetic silence for six plies. No language slot or chess evidence.',
  'delivery.role-aware-actor': 'Legacy perspective guard only. Actual viewer and mover required. Beneficiary cannot establish either.',
};

// Phase 5. Geometry describes the board after the legal move. No claim about
// the outcome of another move, even for a fork with a bounded search proof.
route('tactical.fork', 'geometric conditional', 'primary continuation consequence', pieces + ' reply payoff', 'two qualifying targets, no adverse or refuted move. Conditional Explain additionally replays a reply and same-attacker capture of an original target', 'review');
route('tactical.relative-pin tactical.skewer', 'geometric', 'primary', 'move', 'slider attacks front piece with the correctly ordered rear target', 'review');
route('tactical.absolute-pin tactical.discovered-check tactical.double-check', 'legal', 'primary', 'move', 'recomputed checkers or pin to the king after legal replay', 'review');
route('promotion.promotion promotion.underpromotion promotion.en-passant', 'legal', 'primary', 'move', 'legal queen promotion, minor/rook promotion or en passant with no stronger event', 'review');
route('narrative.endgame-transition', 'verified', 'character', '', 'recorded change to four consecutive Endgame entries', 'summary');
routes['variation.find-preferred'].slots.push('primary');

// Phase 6 stays inside the Review consumer. Explain is a narrower delivery
// context, never a relaxation of the evidence/tense contract.
route('position.central-control position.doubled-rooks position.hanging-pawns position.king-safety',
  'geometric', 'primary secondary', 'observation', 'new central attacks, connected rooks or changed pawn cover or structure', 'review');
for (const id of ['outpost','doubled-pawns','open-file','semi-open-file','seventh-rank','pawn-chain','isolated-pawn'])
  routes['position.' + id].slots.push('secondary');
route('endgame.rook-behind-passer', 'geometric', 'primary', 'observation', 'new unobstructed support from behind a passed pawn', 'review');
route('promotion.passed-pawn promotion.protected-passer promotion.connected-passers defence.blockade-passer',
  'geometric', 'primary', 'move', 'advanced pawn has no enemy pawn ahead on the same or adjacent files, or opponent blocks its advance', 'review');
route('tactical.battery', 'geometric', 'primary', 'move', 'aligned sliders aimed at a specific opposing target', 'review');
route('tactical.countercheck', 'legal', 'primary', 'move', 'legally answers a check while checking the other king', 'review');
route('delivery.quiet-evidence', 'geometric', 'primary', 'payoff', 'a newly attacked or supported piece, released line or changed mobility on this board', 'review');
route('delivery.first-move-purpose', 'legal', 'primary', 'move payoff', 'a concrete legal change after the initiating move, without inferred intent', 'review');
routes['delivery.alternative-line'].predicate = 'checked defensive contrast or distinct unrestricted first choice at matching depth in Explain';
