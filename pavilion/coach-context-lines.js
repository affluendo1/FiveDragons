// App-specific evidence adapters for situations where the v4.1 library has no score-free variant.
// Profiles are enthusiastic, analytical, and uninterested, with matching chess claims.
export const positionLines = {
  'position-weaker': [
    'After {move}, I’d look at {best} instead. The exact reason is unclear.',
    'Consider {best}. The checked lines favour it, but they do not isolate one reason.',
    '{best} is preferred to {move}.',
  ],
  'position-close': [
    'The two moves are close. Test {best} to see the difference in the reply.',
    '{move} {boardAction}. {best} offers a different move in much the same position.',
    '{move} and {best} are close.',
  ],
  'position-close-detail': [
    'There’s also {best}.',
    '{best} is also viable in this position.',
    '{best} is close.',
  ],
  'position-near-idea': [
    '{best} would {bestBenefit} instead.',
    'The alternative {best} would {bestBenefit}.',
    '{best} is close.',
  ],
  'position-preferred': [
    'I’d look at {best} instead.',
    'Consider {best} here.',
    'Prefer {best}.',
  ],
  'position-alternative-exchange': [
    'Look at {best}. If {captureReply}, {recovery} trades on {square}.',
    '{best} offers the exchange on {square} with {captureReply} {recovery}.',
    '{best} offers an exchange on {square}.',
  ],
  'position-alternative-defends': [
    'With {best}, the {victim} on {victimSquare} has backup. If {captureReply}, there’s {recovery}.',
    '{best} adds a defender to the {victim} on {victimSquare}. If {captureReply}, {recovery} recaptures.',
    '{best} can answer {captureReply} with {recovery}.',
  ],
  'position-material-compared': [
    '{move} has a material problem. The stronger choice is {best}.',
    '{best} keeps more material on the board than {move}.',
    '{best} fares better in the exchanges.',
  ],
  'position-actual-effect': [
    'In the line after {move}, {actualEffect}.',
    'After {move}, {actualEffect}.',
    'After {move}, {actualEffect}.',
  ],
  'position-best-effect': [
    'With {best}, watch the other side of the exchange. In that line, {bestEffect}.',
    'In the line with {best}, {bestEffect}.',
    'With {best}, {bestEffect}.',
  ],
  'position-reply': [
    'After {move}, watch for {reply}. It {effect}.',
    'The sample reply {reply} {effect} after {move}.',
    '{reply} {effect}.',
  ],
  'position-reply-mate': [
    '{move} leaves an immediate finish. {reply} is checkmate.',
    '{move} allows checkmate with {reply}.',
    'Mate with {reply}.',
  ],
  'position-reply-capture': [
    'Look at what {move} leaves behind. {reply} takes the {victim} on {victimSquare}.',
    'After {move}, {reply} can capture the {victim} on {victimSquare}.',
    '{reply} can take the {victim} on {victimSquare}.',
  ],
  'position-reply-exchange': [
    '{move} lets {otherColor} begin the exchange on {victimSquare} with {reply}. The line takes back with {response}.',
    'After {move}, the sample line captures on {victimSquare} with {reply} and recaptures with {response}.',
    'Exchange on {victimSquare} with {reply} {response}.',
  ],
  'position-reply-check': [
    '{move} lets {otherColor} give check with {reply}. The king on {kingSquare} needs an answer.',
    '{reply} checks the king on {kingSquare} after {move}.',
    'Check on {kingSquare} with {reply}.',
  ],
  'position-reply-fork': [
    '{move} gives {otherColor} a double attack. {reply} hits {targetA} and {targetB}.',
    'After {move}, {reply} attacks both {targetA} and {targetB}.',
    '{reply} attacks {targetA} and {targetB}.',
  ],
  'position-next-capture': [
    'After {move} {reply}, look at {followup}. That takes the {victim} on {victimSquare}.',
    'In the sample continuation after {move} {reply}, {followup} takes the {victim} on {victimSquare}.',
    '{followup} takes the {victim} on {victimSquare} in the line.',
  ],
  'great-alternative-mate': [
    '{move} avoids a nasty trap. If {runner}, {reply} is checkmate.',
    '{move} avoids the immediate mate {reply} available after {runner}.',
    '{runner} allows {reply}. {move} avoids it.',
  ],
  'great-alternative-capture': [
    'The difference shows up after {runner}. {reply} takes the {victim} on {victimSquare} in that line.',
    'One consequence of {runner} is the capture {reply} of the {victim} on {victimSquare}.',
    '{runner} allows {reply}, taking the {victim}.',
  ],
  'great-alternative-threat': [
    'Watch what happens after {runner}. In that line, {reply} {threat}.',
    'In the alternative line with {runner}, {reply} {threat}.',
    'With {runner}, {reply} {threat}.',
  ],
  'great-follow-through': [
    '{move} has a finish to study. The sample line ends with {followup}.',
    'The preferred continuation after {move} reaches checkmate with {followup}.',
    '{followup} mates in the line after {move}.',
  ],
  'great-played-action': [
    '{move} {playedAction}.',
    '{move} {playedAction}.',
    '{move} {playedAction}.',
  ],
  'great-unique-unconfirmed': [
    '{move} {playedAction}.',
    '{move} {playedAction}.',
    '{move}. Good find.',
  ],
  'position-pawn-support': [
    'The move to {dest} adds support to {supported}.',
    'After {move}, the {movingPiece} on {dest} covers {supported}.',
    '{move} supports {supported}.',
  ],
  'position-rooks-connect': [
    'The rooks are in touch now, on {dest} and {joinedSquare}.',
    '{move} connects the rooks on {dest} and {joinedSquare}.',
    'Rooks connected on {dest} and {joinedSquare}.',
  ],
  'position-material-gain': [
    'Follow this through to {followup}. It takes the {victim} on {victimSquare} and {moverColor} comes out ahead in the exchange.',
    'In the example, {followup} takes the {victim} on {victimSquare}. {moverColor} comes out ahead in material.',
    'Material gain in the line with {followup}.',
  ],
  'position-material-loss': [
    'Look at the exchanges after {move}. {reply} starts a line that costs {moverColor} material.',
    '{reply} starts a line that loses material for {moverColor} after {move}.',
    '{reply} starts a material loss.',
  ],
  'missed-free-piece': [
    '{best} could have won {target}. That capture was available before {move}.',
    '{best} would have captured {target} without an immediate recapture. {move} misses that chance.',
    'Missed {target} with {best}.',
  ],
  'position-preview': [
    'Start the preview at {best}. It {playedAction}.',
    'The line begins with {best}, which {playedAction}.',
    'Previewing {best}.',
  ],
  'position-literal': [
    '{move} {boardAction}.',
    '{move} {boardAction}.',
    '{move}.',
  ],
  resignation: [
    '{resigningColor} resigned after {move}.',
    '{resigningColor} resigned after {move}.',
    '{resigningColor} resigned.',
  ],
};
