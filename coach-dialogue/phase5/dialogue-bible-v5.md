# BestMove Coach Dialogue Bible v5

**Phase 4 authoring candidate, reconciled to official Phase 3. Australian English. All variants unapproved.**

**Inventory:** 4,058 variants; 178 authored scenarios; 315 manifest scenarios tracked.

Pinned commit `93a6c56d5da3467e39ec6855daea87ddd78b00c4`. This Markdown is the exact projection of the root JSON; the baseline folder is historical only. The proposed Phase 4 runtime is not assumed. See the compatibility sidecar before selection.

## tactical.fork (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {attacker}, {targets}.

### enthusiastic

- `v5.tactical.fork.enthusiastic.001` · `primary` · **unapproved**: Nice fork: {attacker} attacks {targets} at once. Look at both threats before choosing a reply.
- `v5.tactical.fork.enthusiastic.002` · `primary` · **unapproved**: The clever part is that {attacker} puts {targets} under pressure with a single move.
- `v5.tactical.fork.enthusiastic.003` · `primary` · **unapproved**: Spot the double duty here: {attacker} attacks {targets}. A reply needs to account for both.
- `v5.tactical.fork.enthusiastic.004` · `primary` · **unapproved**: One piece, two appointments. {attacker} attacks {targets}.
- `v5.tactical.fork.enthusiastic.005` · `primary` · **unapproved**: {attacker} attacks {targets}; check whether a capture, exchange or countercheck can answer the fork.
- `v5.tactical.fork.enthusiastic.006` · `primary` · **unapproved**: It's tempting to focus on the most valuable target, but {attacker} attacks {targets} together.
- `v5.tactical.fork.enthusiastic.007` · `primary` · **unapproved**: Before choosing which piece to save, notice that {attacker} attacks {targets} together.
- `v5.tactical.fork.enthusiastic.008` · `secondary` · **unapproved**: There's another layer: {attacker} also attacks {targets}.
- `v5.tactical.fork.enthusiastic.009` · `continuation` · **unapproved**: Try {reply} against the fork on {targets} by {attacker}; in that line, {payoff}.
- `v5.tactical.fork.enthusiastic.010` · `consequence` · **unapproved**: The payoff of the fork by {attacker} on {targets}, if {reply} follows: {payoff}.
- `v5.tactical.fork.enthusiastic.p4-001` · `secondary` · **unapproved**: Even alongside another tactic, keep track of the separate attacks by {attacker} on {targets}.
- `v5.tactical.fork.enthusiastic.p4-002` · `primary` · **unapproved**: Before counting the reward, ask whether the fork by {attacker} on {targets} can be answered by taking the attacker.
- `v5.tactical.fork.enthusiastic.p4-003` · `continuation` · **unapproved**: To see the value of the fork by {attacker} on {targets}, follow {reply}. In that branch, {payoff}.

### analytical

- `v5.tactical.fork.analytical.001` · `primary` · **unapproved**: {attacker} attacks {targets}; the threats originate from the same piece.
- `v5.tactical.fork.analytical.002` · `primary` · **unapproved**: The fork consists of concurrent attacks on {targets} by {attacker}.
- `v5.tactical.fork.analytical.003` · `primary` · **unapproved**: {attacker} attacks {targets}. Whether either can be won depends on the response.
- `v5.tactical.fork.analytical.004` · `primary` · **unapproved**: The simultaneous attacks by {attacker} on {targets} form the fork.
- `v5.tactical.fork.analytical.005` · `primary` · **unapproved**: The attacks by {attacker} on {targets} are visible; a material gain requires checking the defences.
- `v5.tactical.fork.analytical.006` · `primary` · **unapproved**: The targets of the fork by {attacker} are {targets}; their relative values and defensive resources determine its significance.
- `v5.tactical.fork.analytical.007` · `primary` · **unapproved**: The fork by {attacker} puts {targets} under simultaneous attack; a move resolving one threat may leave another.
- `v5.tactical.fork.analytical.008` · `secondary` · **unapproved**: Alongside the first mechanism, {attacker} attacks {targets} in a single fork.
- `v5.tactical.fork.analytical.009` · `continuation` · **unapproved**: If the reply is {reply}, the fork by {attacker} on {targets} leads to this consequence: {payoff}.
- `v5.tactical.fork.analytical.010` · `consequence` · **unapproved**: In the {reply} branch, the attacks on {targets} by {attacker} have this consequence: {payoff}.
- `v5.tactical.fork.analytical.p4-001` · `secondary` · **unapproved**: The fork by {attacker} on {targets} can be a supporting motif, distinct from the initiating mechanism.
- `v5.tactical.fork.analytical.p4-002` · `primary` · **unapproved**: A simultaneous attack by {attacker} on {targets} does not preclude a legal capture of the forking piece.
- `v5.tactical.fork.analytical.p4-003` · `continuation` · **unapproved**: After the fork by {attacker} on {targets}, the line with {reply} establishes this consequence: {payoff}.

### uninterested

- `v5.tactical.fork.uninterested.001` · `primary` · **unapproved**: {attacker} forks {targets}.
- `v5.tactical.fork.uninterested.002` · `primary` · **unapproved**: Two threats from {attacker}: {targets}.
- `v5.tactical.fork.uninterested.003` · `primary` · **unapproved**: {attacker} has {targets} in sight.
- `v5.tactical.fork.uninterested.004` · `primary` · **unapproved**: {attacker} forks {targets}. Check the replies.
- `v5.tactical.fork.uninterested.005` · `primary` · **unapproved**: {targets}: both threatened by {attacker}.
- `v5.tactical.fork.uninterested.006` · `primary` · **unapproved**: {attacker} has a fork on {targets}.
- `v5.tactical.fork.uninterested.007` · `secondary` · **unapproved**: Also: {attacker} forks {targets}.
- `v5.tactical.fork.uninterested.008` · `continuation` · **unapproved**: {attacker}, {targets}; after {reply}, {payoff}.
- `v5.tactical.fork.uninterested.009` · `consequence` · **unapproved**: Fork on {targets} by {attacker}; if {reply}, {payoff}.
- `v5.tactical.fork.uninterested.p4-001` · `secondary` · **unapproved**: Also: {attacker} attacks {targets}.
- `v5.tactical.fork.uninterested.p4-002` · `primary` · **unapproved**: {attacker} forks {targets}. Can it be taken?
- `v5.tactical.fork.uninterested.p4-003` · `continuation` · **unapproved**: Fork by {attacker} on {targets}; if {reply}, {payoff}.

### uninterested-but-interested

- `v5.tactical.fork.uninterested-but-interested.001` · `primary` · **unapproved**: {attacker} has put {targets} on the same to-do list.
- `v5.tactical.fork.uninterested-but-interested.002` · `primary` · **unapproved**: That's a fork: {attacker} is making trouble for {targets} simultaneously.
- `v5.tactical.fork.uninterested-but-interested.003` · `primary` · **unapproved**: One piece, multiple complaints. {attacker} attacks {targets}.
- `v5.tactical.fork.uninterested-but-interested.004` · `primary` · **unapproved**: The fork from {attacker} on {targets} is an invitation to calculate, not a receipt for free material.
- `v5.tactical.fork.uninterested-but-interested.005` · `primary` · **unapproved**: {attacker} attacks {targets}, but the defence has not resigned from the discussion.
- `v5.tactical.fork.uninterested-but-interested.006` · `primary` · **unapproved**: The defence has a scheduling problem: {attacker} is attacking {targets} at once.
- `v5.tactical.fork.uninterested-but-interested.007` · `secondary` · **unapproved**: As if the first problem weren't enough, {attacker} has {targets} to attend to.
- `v5.tactical.fork.uninterested-but-interested.008` · `continuation` · **unapproved**: The fork by {attacker} on {targets} is worth following through {reply}: {payoff}.
- `v5.tactical.fork.uninterested-but-interested.009` · `consequence` · **unapproved**: For the fork on {targets} by {attacker}, the interesting bit comes after {reply}: {payoff}.
- `v5.tactical.fork.uninterested-but-interested.p4-001` · `secondary` · **unapproved**: There is an additional problem to keep track of: {attacker} attacks {targets}.
- `v5.tactical.fork.uninterested-but-interested.p4-002` · `primary` · **unapproved**: The fork by {attacker} on {targets} looks nice; the attacker still needs to survive the calculation.
- `v5.tactical.fork.uninterested-but-interested.p4-003` · `continuation` · **unapproved**: The fork by {attacker} on {targets} has a measurable effect in the line with {reply}: {payoff}.

## tactical.royal-fork (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.royal-fork.enthusiastic.001` · `primary` · **unapproved**: {move} forks king and queen! The check has to be answered first.
- `v5.tactical.royal-fork.enthusiastic.002` · `primary` · **unapproved**: With {move}, the queen comes under attack while the king is in check. Look for ways to deal with both.
- `v5.tactical.royal-fork.enthusiastic.003` · `primary` · **unapproved**: Watch how {move} combines a check with pressure on the queen.
- `v5.tactical.royal-fork.enthusiastic.004` · `continuation` · **unapproved**: After the royal fork {move}, try {reply}; in that continuation, {payoff}.
- `v5.tactical.royal-fork.enthusiastic.005` · `primary` · **unapproved**: Check takes priority, and that's what makes {move} such an interesting fork of king and queen.
- `v5.tactical.royal-fork.enthusiastic.006` · `secondary` · **unapproved**: The check in {move} gives the attack on the queen an extra sting.

### analytical

- `v5.tactical.royal-fork.analytical.001` · `primary` · **unapproved**: {move} attacks the king and queen concurrently; a legal response must resolve the check.
- `v5.tactical.royal-fork.analytical.002` · `primary` · **unapproved**: The royal fork after {move} creates a queen threat under the constraint of check.
- `v5.tactical.royal-fork.analytical.003` · `primary` · **unapproved**: {move} gives check while attacking the queen. A queen capture is not necessarily guaranteed.
- `v5.tactical.royal-fork.analytical.004` · `continuation` · **unapproved**: The queen's fate following the checking fork {move} depends on the evasion. If {reply}, {payoff}.
- `v5.tactical.royal-fork.analytical.005` · `primary` · **unapproved**: The queen is attacked by the checking piece after {move}; the defence must first meet the check.
- `v5.tactical.royal-fork.analytical.006` · `secondary` · **unapproved**: The simultaneous check in {move} restricts legal replies to king-safe moves.

### uninterested

- `v5.tactical.royal-fork.uninterested.001` · `primary` · **unapproved**: Royal fork with {move}.
- `v5.tactical.royal-fork.uninterested.002` · `primary` · **unapproved**: King and queen both attacked after {move}.
- `v5.tactical.royal-fork.uninterested.003` · `primary` · **unapproved**: {move}. Check and queen threat.
- `v5.tactical.royal-fork.uninterested.004` · `continuation` · **unapproved**: {move}; after {reply}, {payoff}.
- `v5.tactical.royal-fork.uninterested.005` · `primary` · **unapproved**: King and queen forked by {move}.
- `v5.tactical.royal-fork.uninterested.006` · `secondary` · **unapproved**: {move} gives check as well.

### uninterested-but-interested

- `v5.tactical.royal-fork.uninterested-but-interested.001` · `primary` · **unapproved**: {move}! The royal family has a scheduling conflict.
- `v5.tactical.royal-fork.uninterested-but-interested.002` · `primary` · **unapproved**: The queen has a problem and {move} has given the king first priority.
- `v5.tactical.royal-fork.uninterested-but-interested.003` · `primary` · **unapproved**: {move} puts both crown jewels under attack. That'll complicate the reply.
- `v5.tactical.royal-fork.uninterested-but-interested.004` · `continuation` · **unapproved**: The king gets first attention after {move}. If {reply}, {payoff}.
- `v5.tactical.royal-fork.uninterested-but-interested.005` · `primary` · **unapproved**: A rather inconvenient combination of royal appointments after {move}: king and queen.
- `v5.tactical.royal-fork.uninterested-but-interested.006` · `secondary` · **unapproved**: The queen has a problem, but after {move} the king gets priority service.

## tactical.family-fork (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.family-fork.enthusiastic.001` · `primary` · **unapproved**: {move} hits several valuable targets in one go. That's a family fork!
- `v5.tactical.family-fork.enthusiastic.002` · `primary` · **unapproved**: The nice thing about {move} is how many threats are concentrated in a single move.
- `v5.tactical.family-fork.enthusiastic.003` · `primary` · **unapproved**: See how {move} broadens the fork beyond the usual two targets.
- `v5.tactical.family-fork.enthusiastic.004` · `continuation` · **unapproved**: Follow the family fork from {move} through {reply} to see which target matters: {payoff}.
- `v5.tactical.family-fork.enthusiastic.005` · `primary` · **unapproved**: Look beyond the check in {move}: several valuable pieces are in the fork.
- `v5.tactical.family-fork.enthusiastic.006` · `secondary` · **unapproved**: The breadth of the attack from {move} matters as much as the individual targets.

### analytical

- `v5.tactical.family-fork.analytical.001` · `primary` · **unapproved**: {move} produces a family fork involving several targets.
- `v5.tactical.family-fork.analytical.002` · `primary` · **unapproved**: Multiple simultaneous attacks arise from the family fork with {move}.
- `v5.tactical.family-fork.analytical.003` · `primary` · **unapproved**: The geometric threats after {move} must be assessed together rather than as isolated attacks.
- `v5.tactical.family-fork.analytical.004` · `continuation` · **unapproved**: In the {move} family-fork episode, the branch {reply} has this outcome: {payoff}.
- `v5.tactical.family-fork.analytical.005` · `primary` · **unapproved**: {move} combines an attack on the king with attacks on multiple other valuable pieces.
- `v5.tactical.family-fork.analytical.006` · `secondary` · **unapproved**: {move} adds multiple non-king targets to the checking fork.

### uninterested

- `v5.tactical.family-fork.uninterested.001` · `primary` · **unapproved**: Family fork: {move}.
- `v5.tactical.family-fork.uninterested.002` · `primary` · **unapproved**: Several targets after {move}.
- `v5.tactical.family-fork.uninterested.003` · `primary` · **unapproved**: {move} attacks quite a collection.
- `v5.tactical.family-fork.uninterested.004` · `continuation` · **unapproved**: Family fork {move}; if {reply}, {payoff}.
- `v5.tactical.family-fork.uninterested.005` · `primary` · **unapproved**: A family fork with {move}.
- `v5.tactical.family-fork.uninterested.006` · `secondary` · **unapproved**: More than the king is attacked by {move}.

### uninterested-but-interested

- `v5.tactical.family-fork.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has invited half the family to a tactical crisis.
- `v5.tactical.family-fork.uninterested-but-interested.002` · `primary` · **unapproved**: That is a rather overcrowded fork after {move}.
- `v5.tactical.family-fork.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: apparently two targets weren't enough.
- `v5.tactical.family-fork.uninterested-but-interested.004` · `continuation` · **unapproved**: Which member of the family is in trouble after {move}? Try {reply}: {payoff}.
- `v5.tactical.family-fork.uninterested-but-interested.005` · `primary` · **unapproved**: With {move}, the king has brought several relatives into the problem.
- `v5.tactical.family-fork.uninterested-but-interested.006` · `secondary` · **unapproved**: Apparently the trouble after {move} is a family affair.

## tactical.multiple-fork (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.multiple-fork.enthusiastic.001` · `primary` · **unapproved**: {move} produces a fork with more than two targets. That's a lot to account for!
- `v5.tactical.multiple-fork.enthusiastic.002` · `primary` · **unapproved**: Count the targets after {move}; this is more than a simple two-way attack.
- `v5.tactical.multiple-fork.enthusiastic.003` · `primary` · **unapproved**: With {move}, one attacking piece creates several simultaneous threats. Check the replies before counting material.
- `v5.tactical.multiple-fork.enthusiastic.004` · `continuation` · **unapproved**: Work through the forks from {move} in order. If {reply}, {payoff}.
- `v5.tactical.multiple-fork.enthusiastic.005` · `primary` · **unapproved**: There is more than one fork involved in {move}; examine each set of targets separately.
- `v5.tactical.multiple-fork.enthusiastic.006` · `secondary` · **unapproved**: A second fork associated with {move} gives the defender another set of threats to check.

### analytical

- `v5.tactical.multiple-fork.analytical.001` · `primary` · **unapproved**: {move} creates a multi-target fork.
- `v5.tactical.multiple-fork.analytical.002` · `primary` · **unapproved**: More than two targets share the same attacker after {move}.
- `v5.tactical.multiple-fork.analytical.003` · `primary` · **unapproved**: The fork with {move} has several concurrent threats, not necessarily several profitable captures.
- `v5.tactical.multiple-fork.analytical.004` · `continuation` · **unapproved**: The interaction of the forks associated with {move} must be assessed in the same line. For {reply}, {payoff}.
- `v5.tactical.multiple-fork.analytical.005` · `primary` · **unapproved**: {move} is associated with multiple forks, whose target sets and defences must be distinguished.
- `v5.tactical.multiple-fork.analytical.006` · `secondary` · **unapproved**: A further fork involving {move} adds a separate attacking relationship.

### uninterested

- `v5.tactical.multiple-fork.uninterested.001` · `primary` · **unapproved**: Multiple fork with {move}.
- `v5.tactical.multiple-fork.uninterested.002` · `primary` · **unapproved**: {move} hits several targets.
- `v5.tactical.multiple-fork.uninterested.003` · `primary` · **unapproved**: More than two threats after {move}.
- `v5.tactical.multiple-fork.uninterested.004` · `continuation` · **unapproved**: {move}, then {reply}: {payoff}.
- `v5.tactical.multiple-fork.uninterested.005` · `primary` · **unapproved**: Several forks with {move}.
- `v5.tactical.multiple-fork.uninterested.006` · `secondary` · **unapproved**: Another fork around {move}.

### uninterested-but-interested

- `v5.tactical.multiple-fork.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has overloaded the complaints department.
- `v5.tactical.multiple-fork.uninterested-but-interested.002` · `primary` · **unapproved**: One move, several targets. {move} is keeping busy.
- `v5.tactical.multiple-fork.uninterested-but-interested.003` · `primary` · **unapproved**: {move} has gone beyond a two-item shopping list.
- `v5.tactical.multiple-fork.uninterested-but-interested.004` · `continuation` · **unapproved**: The forks around {move} need a little sorting out. After {reply}, {payoff}.
- `v5.tactical.multiple-fork.uninterested-but-interested.005` · `primary` · **unapproved**: One fork would have been plenty. {move} has more.
- `v5.tactical.multiple-fork.uninterested-but-interested.006` · `secondary` · **unapproved**: The fork collection around {move} has acquired another entry.

## tactical.absolute-pin (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.absolute-pin.enthusiastic.001` · `primary` · **unapproved**: {move} establishes an absolute pin. Leaving the king exposed is not a legal option.
- `v5.tactical.absolute-pin.enthusiastic.002` · `primary` · **unapproved**: Notice the king behind the pinned piece after {move}; some of that piece's usual moves are now illegal.
- `v5.tactical.absolute-pin.enthusiastic.003` · `primary` · **unapproved**: The key to {move} is the line to the king. Check whether the pinned piece can still move along it.
- `v5.tactical.absolute-pin.enthusiastic.004` · `continuation` · **unapproved**: Account for the pin from {move} when examining {reply}: {payoff}.
- `v5.tactical.absolute-pin.enthusiastic.005` · `primary` · **unapproved**: Moving the pinned piece off the line after {move} would expose its king; that's the important restriction.
- `v5.tactical.absolute-pin.enthusiastic.006` · `secondary` · **unapproved**: The king behind the pinned piece is why the line opened by {move} matters.

### analytical

- `v5.tactical.absolute-pin.analytical.001` · `primary` · **unapproved**: {move} establishes an absolute pin along a line to the king.
- `v5.tactical.absolute-pin.analytical.002` · `primary` · **unapproved**: After {move}, any move by the pinned piece that exposes its king is illegal.
- `v5.tactical.absolute-pin.analytical.003` · `primary` · **unapproved**: The restriction following {move} is on moves that uncover check, not necessarily every move of the pinned piece.
- `v5.tactical.absolute-pin.analytical.004` · `continuation` · **unapproved**: The king-safety restriction established by {move} affects the continuation with {reply}: {payoff}.
- `v5.tactical.absolute-pin.analytical.005` · `primary` · **unapproved**: The pin from {move} is absolute: the pinned piece may not make a move that exposes its own king.
- `v5.tactical.absolute-pin.analytical.006` · `secondary` · **unapproved**: {move} adds a king-safety restriction to the pinned piece's legal mobility.

### uninterested

- `v5.tactical.absolute-pin.uninterested.001` · `primary` · **unapproved**: Absolute pin after {move}.
- `v5.tactical.absolute-pin.uninterested.002` · `primary` · **unapproved**: {move} ties the piece to its king's line.
- `v5.tactical.absolute-pin.uninterested.003` · `primary` · **unapproved**: Can't uncover check after {move}.
- `v5.tactical.absolute-pin.uninterested.004` · `continuation` · **unapproved**: Pin at {move}; if {reply}, {payoff}.
- `v5.tactical.absolute-pin.uninterested.005` · `secondary` · **unapproved**: The pin in {move} restricts legal moves.

### uninterested-but-interested

- `v5.tactical.absolute-pin.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has given that piece a very strict travel policy.
- `v5.tactical.absolute-pin.uninterested-but-interested.002` · `primary` · **unapproved**: After {move}, the pinned piece has a king-shaped reason not to wander off.
- `v5.tactical.absolute-pin.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: moving away from the line could be literally against the rules.
- `v5.tactical.absolute-pin.uninterested-but-interested.004` · `continuation` · **unapproved**: There is a legal restriction in the background of {move}. Try {reply}: {payoff}.
- `v5.tactical.absolute-pin.uninterested-but-interested.005` · `primary` · **unapproved**: After {move}, the pinned piece has to observe the small matter of keeping its king safe.
- `v5.tactical.absolute-pin.uninterested-but-interested.006` · `secondary` · **unapproved**: The piece pinned by {move} is not free to wander off the line.

## tactical.relative-pin (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.relative-pin.enthusiastic.001` · `primary` · **unapproved**: With {move}, moving the pinned piece could expose a more valuable target behind it.
- `v5.tactical.relative-pin.enthusiastic.002` · `primary` · **unapproved**: Good pattern to spot: {move} makes leaving the line costly rather than automatically illegal.
- `v5.tactical.relative-pin.enthusiastic.003` · `primary` · **unapproved**: {move} creates a relative pin. Look for what would be exposed if the front piece moved.
- `v5.tactical.relative-pin.enthusiastic.004` · `continuation` · **unapproved**: The pinned piece needn't always stay put after {move}. In the line with {reply}, {payoff}.
- `v5.tactical.relative-pin.enthusiastic.005` · `primary` · **unapproved**: The piece pinned by {move} can still move if legal, but doing so may expose something valuable behind it.
- `v5.tactical.relative-pin.enthusiastic.006` · `secondary` · **unapproved**: A relative pin from {move} makes moving the front piece costly in some lines, not illegal by itself.

### analytical

- `v5.tactical.relative-pin.analytical.001` · `primary` · **unapproved**: {move} aligns a front piece with a more valuable rear target.
- `v5.tactical.relative-pin.analytical.002` · `primary` · **unapproved**: The relative pin following {move} imposes a material consideration, not an absolute legal constraint.
- `v5.tactical.relative-pin.analytical.003` · `primary` · **unapproved**: {move} restricts the front piece tactically by exposing the rear target if the line is abandoned.
- `v5.tactical.relative-pin.analytical.004` · `continuation` · **unapproved**: The relative pin from {move} has a concrete consequence in the legal branch {reply}: {payoff}.
- `v5.tactical.relative-pin.analytical.005` · `primary` · **unapproved**: {move} pins against a non-king target, so the restriction is tactical rather than a rule of legality.
- `v5.tactical.relative-pin.analytical.006` · `secondary` · **unapproved**: The pin associated with {move} creates a trade-off rather than an absolute movement prohibition.

### uninterested

- `v5.tactical.relative-pin.uninterested.001` · `primary` · **unapproved**: Relative pin with {move}.
- `v5.tactical.relative-pin.uninterested.002` · `primary` · **unapproved**: {move} exposes the rear target if the front piece leaves.
- `v5.tactical.relative-pin.uninterested.003` · `primary` · **unapproved**: Pinned for value, not legality: {move}.
- `v5.tactical.relative-pin.uninterested.004` · `continuation` · **unapproved**: Relative pin at {move}; if {reply}, {payoff}.
- `v5.tactical.relative-pin.uninterested.005` · `secondary` · **unapproved**: {move}: moving may cost something.

### uninterested-but-interested

- `v5.tactical.relative-pin.uninterested-but-interested.001` · `primary` · **unapproved**: {move} makes walking off that line an expensive-looking decision.
- `v5.tactical.relative-pin.uninterested-but-interested.002` · `primary` · **unapproved**: The front piece after {move} is not legally trapped. Its colleague behind it might wish otherwise.
- `v5.tactical.relative-pin.uninterested-but-interested.003` · `primary` · **unapproved**: {move} puts a very awkward responsibility on the front piece.
- `v5.tactical.relative-pin.uninterested-but-interested.004` · `continuation` · **unapproved**: The price of the relative pin from {move} becomes clearer after {reply}: {payoff}.
- `v5.tactical.relative-pin.uninterested-but-interested.005` · `primary` · **unapproved**: The piece pinned by {move} can leave. The thing behind it may object.
- `v5.tactical.relative-pin.uninterested-but-interested.006` · `secondary` · **unapproved**: There is a price to consider for leaving the line after {move}, not a legal ban.

## tactical.skewer (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.skewer.enthusiastic.001` · `primary` · **unapproved**: {move} skewers the front and rear targets along one line. Watch what is exposed when the front piece moves.
- `v5.tactical.skewer.enthusiastic.002` · `primary` · **unapproved**: See the alignment after {move}? The rear target comes into play when the first one gets out of the way.
- `v5.tactical.skewer.enthusiastic.003` · `primary` · **unapproved**: The tactical idea with {move} is to attack a target through the displacement of the piece in front.
- `v5.tactical.skewer.enthusiastic.004` · `continuation` · **unapproved**: See whether the rear target becomes exposed after {move}. In the line with {reply}, {payoff}.
- `v5.tactical.skewer.enthusiastic.005` · `primary` · **unapproved**: See how {move} lines up two targets, with the valuable front one shielding the piece behind.
- `v5.tactical.skewer.enthusiastic.006` · `secondary` · **unapproved**: If the front target moves away from the line of {move}, the rear one may come under direct attack.

### analytical

- `v5.tactical.skewer.analytical.001` · `primary` · **unapproved**: {move} produces a skewer along a shared ray.
- `v5.tactical.skewer.analytical.002` · `primary` · **unapproved**: The skewer following {move} places the more valuable front target under attack with another target behind it.
- `v5.tactical.skewer.analytical.003` · `primary` · **unapproved**: The rear target in the line of {move} becomes exposed if the front target moves clear.
- `v5.tactical.skewer.analytical.004` · `continuation` · **unapproved**: The skewer associated with {move} is evaluated after the front target's response; if {reply}, {payoff}.
- `v5.tactical.skewer.analytical.005` · `primary` · **unapproved**: The skewer in {move} attacks the front target along a line containing a further target.
- `v5.tactical.skewer.analytical.006` · `secondary` · **unapproved**: The second target of the skewer in {move} lies behind the first; displacement may expose it.

### uninterested

- `v5.tactical.skewer.uninterested.001` · `primary` · **unapproved**: Skewer with {move}.
- `v5.tactical.skewer.uninterested.002` · `primary` · **unapproved**: Two targets in line after {move}.
- `v5.tactical.skewer.uninterested.003` · `primary` · **unapproved**: {move}. Watch the rear target.
- `v5.tactical.skewer.uninterested.004` · `continuation` · **unapproved**: Skewer {move}; if {reply}, {payoff}.
- `v5.tactical.skewer.uninterested.005` · `secondary` · **unapproved**: {move}: another target behind.

### uninterested-but-interested

- `v5.tactical.skewer.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has found two targets queuing on the same line.
- `v5.tactical.skewer.uninterested-but-interested.002` · `primary` · **unapproved**: That's a skewer with {move}. Not an ideal place to stand behind somebody.
- `v5.tactical.skewer.uninterested-but-interested.003` · `primary` · **unapproved**: {move} is making the second piece wait for its own problem.
- `v5.tactical.skewer.uninterested-but-interested.004` · `continuation` · **unapproved**: The second target is the one to watch after {move}. If {reply}, {payoff}.
- `v5.tactical.skewer.uninterested-but-interested.005` · `primary` · **unapproved**: The piece in front of the skewer after {move} is providing very inconvenient shelter for the one behind.
- `v5.tactical.skewer.uninterested-but-interested.006` · `secondary` · **unapproved**: The rear target in the skewer after {move} would probably prefer the front one to stay.

## tactical.discovered-attack (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {attacker}, {targets}.

### enthusiastic

- `v5.tactical.discovered-attack.enthusiastic.001` · `primary` · **unapproved**: The move clears the way for {attacker} to attack {targets}. Nice use of an opened line!
- `v5.tactical.discovered-attack.enthusiastic.002` · `primary` · **unapproved**: Look beyond the moving piece: {attacker} now attacks {targets}.
- `v5.tactical.discovered-attack.enthusiastic.003` · `primary` · **unapproved**: The real action is behind the move: {attacker} has a newly opened attack on {targets}.
- `v5.tactical.discovered-attack.enthusiastic.004` · `primary` · **unapproved**: The clever part is what doesn't move: {attacker} gains an opened attack on {targets}.
- `v5.tactical.discovered-attack.enthusiastic.005` · `primary` · **unapproved**: Look at the board before and after the displacement: {attacker} now has a line to {targets}.
- `v5.tactical.discovered-attack.enthusiastic.006` · `primary` · **unapproved**: The uncovered attack from {attacker} on {targets} may be useful even if the moving piece does something entirely different.
- `v5.tactical.discovered-attack.enthusiastic.007` · `primary` · **unapproved**: The moving piece isn't the whole story: the newly uncovered {attacker} attacks {targets}.
- `v5.tactical.discovered-attack.enthusiastic.008` · `secondary` · **unapproved**: Behind that move, {attacker} has gained an attack on {targets}.
- `v5.tactical.discovered-attack.enthusiastic.009` · `continuation` · **unapproved**: Follow the uncovered attack by {attacker} on {targets} after {reply}: {payoff}.
- `v5.tactical.discovered-attack.enthusiastic.p4-001` · `primary` · **unapproved**: Look beyond the piece that moved. The new attack by {attacker} on {targets} is the important change.
- `v5.tactical.discovered-attack.enthusiastic.p4-002` · `secondary` · **unapproved**: There's a second idea on the board: the move opens an attack by {attacker} on {targets}.
- `v5.tactical.discovered-attack.enthusiastic.p4-003` · `continuation` · **unapproved**: The opened attack by {attacker} on {targets} matters in this line: if {reply}, {payoff}.

### analytical

- `v5.tactical.discovered-attack.analytical.001` · `primary` · **unapproved**: The opened line allows {attacker} to attack {targets}.
- `v5.tactical.discovered-attack.analytical.002` · `primary` · **unapproved**: The newly uncovered attacker is {attacker}; the affected targets are {targets}.
- `v5.tactical.discovered-attack.analytical.003` · `primary` · **unapproved**: The move exposes a line from {attacker} to {targets}, without by itself proving a material gain.
- `v5.tactical.discovered-attack.analytical.004` · `primary` · **unapproved**: Removing an obstruction creates the newly observed attack from {attacker} towards {targets}.
- `v5.tactical.discovered-attack.analytical.005` · `primary` · **unapproved**: The discovered attack by {attacker} on {targets} is distinct from any threat created by the moving piece itself.
- `v5.tactical.discovered-attack.analytical.006` · `primary` · **unapproved**: The displacement opens a line from {attacker} to {targets}; the attacker need not be the piece that moved.
- `v5.tactical.discovered-attack.analytical.007` · `secondary` · **unapproved**: A separate attack has been uncovered: {attacker} now attacks {targets}.
- `v5.tactical.discovered-attack.analytical.008` · `continuation` · **unapproved**: If {reply} is played, the discovered attack by {attacker} on {targets} contributes to this outcome: {payoff}.
- `v5.tactical.discovered-attack.analytical.p4-001` · `primary` · **unapproved**: The move exposes a previously obstructed attack by {attacker} on {targets}.
- `v5.tactical.discovered-attack.analytical.p4-002` · `secondary` · **unapproved**: A distinct supporting motif is the newly opened line of attack by {attacker} on {targets}.
- `v5.tactical.discovered-attack.analytical.p4-003` · `continuation` · **unapproved**: The attack by {attacker} on {targets} has a specific consequence after {reply}: {payoff}.

### uninterested

- `v5.tactical.discovered-attack.uninterested.001` · `primary` · **unapproved**: Discovered attack: {attacker} on {targets}.
- `v5.tactical.discovered-attack.uninterested.002` · `primary` · **unapproved**: {attacker} now attacks {targets}.
- `v5.tactical.discovered-attack.uninterested.003` · `primary` · **unapproved**: Line opened for {attacker} against {targets}.
- `v5.tactical.discovered-attack.uninterested.004` · `primary` · **unapproved**: New line: {attacker} to {targets}.
- `v5.tactical.discovered-attack.uninterested.005` · `primary` · **unapproved**: {attacker} attacks {targets} from the opened line.
- `v5.tactical.discovered-attack.uninterested.006` · `primary` · **unapproved**: Line opened: {attacker} attacks {targets}.
- `v5.tactical.discovered-attack.uninterested.007` · `secondary` · **unapproved**: Also uncovered: {attacker} against {targets}.
- `v5.tactical.discovered-attack.uninterested.008` · `continuation` · **unapproved**: {attacker} against {targets}; if {reply}, {payoff}.
- `v5.tactical.discovered-attack.uninterested.p4-001` · `secondary` · **unapproved**: Also, {attacker} attacks {targets} along the opened line.
- `v5.tactical.discovered-attack.uninterested.p4-002` · `continuation` · **unapproved**: {attacker} attacks {targets}. If {reply}, {payoff}.

### uninterested-but-interested

- `v5.tactical.discovered-attack.uninterested-but-interested.001` · `primary` · **unapproved**: The moving piece steps aside and {attacker} suddenly has {targets} on the agenda.
- `v5.tactical.discovered-attack.uninterested-but-interested.002` · `primary` · **unapproved**: Plot twist: {attacker}, not just the moving piece, is attacking {targets}.
- `v5.tactical.discovered-attack.uninterested-but-interested.003` · `primary` · **unapproved**: {attacker} has been given a view of {targets}. Rather inconvenient for the targets.
- `v5.tactical.discovered-attack.uninterested-but-interested.004` · `primary` · **unapproved**: It is the piece behind the move that has become interesting: {attacker} attacks {targets}.
- `v5.tactical.discovered-attack.uninterested-but-interested.005` · `primary` · **unapproved**: There are two things to inspect here, including the line from {attacker} to {targets}.
- `v5.tactical.discovered-attack.uninterested-but-interested.006` · `primary` · **unapproved**: The piece that moved has left {attacker} to deal with {targets}. Much more interesting.
- `v5.tactical.discovered-attack.uninterested-but-interested.007` · `secondary` · **unapproved**: And there is the extra complication: {attacker} can now attack {targets}.
- `v5.tactical.discovered-attack.uninterested-but-interested.008` · `continuation` · **unapproved**: For the discovered attack on {targets} by {attacker}, try {reply}. The result in that line: {payoff}.
- `v5.tactical.discovered-attack.uninterested-but-interested.p4-001` · `primary` · **unapproved**: The stationary piece has acquired some business: {attacker} attacks {targets}.
- `v5.tactical.discovered-attack.uninterested-but-interested.p4-002` · `secondary` · **unapproved**: While attention is on the moving piece, {attacker} has gained an attack on {targets}.
- `v5.tactical.discovered-attack.uninterested-but-interested.p4-003` · `continuation` · **unapproved**: The newly opened line from {attacker} to {targets} is more than decoration if {reply} follows: {payoff}.

## tactical.discovered-check (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.discovered-check.enthusiastic.001` · `primary` · **unapproved**: {move} uncovers a line of check from another piece. Watch the piece that stayed put!
- `v5.tactical.discovered-check.enthusiastic.002` · `primary` · **unapproved**: The clever bit of {move} is that the moving piece opens the check for its colleague.
- `v5.tactical.discovered-check.enthusiastic.003` · `primary` · **unapproved**: With {move}, the discovered check forces a response to the newly opened line.
- `v5.tactical.discovered-check.enthusiastic.004` · `continuation` · **unapproved**: Start with the discovered check {move}, then consider the evasion {reply}: {payoff}.
- `v5.tactical.discovered-check.enthusiastic.005` · `primary` · **unapproved**: The check in {move} comes from the line that has just been opened, rather than necessarily from the moving piece.
- `v5.tactical.discovered-check.enthusiastic.006` · `secondary` · **unapproved**: An extra bonus of {move} is that the uncovered attack gives check.

### analytical

- `v5.tactical.discovered-check.analytical.001` · `primary` · **unapproved**: {move} exposes a previously blocked attack on the king.
- `v5.tactical.discovered-check.analytical.002` · `primary` · **unapproved**: The check after {move} arises from the newly opened ray.
- `v5.tactical.discovered-check.analytical.003` · `primary` · **unapproved**: {move} changes the line of attack so that a different piece checks the king.
- `v5.tactical.discovered-check.analytical.004` · `continuation` · **unapproved**: The uncovered checking line in {move} constrains the response. In the {reply} branch, {payoff}.
- `v5.tactical.discovered-check.analytical.005` · `primary` · **unapproved**: {move} exposes a checking line by moving an intervening piece.
- `v5.tactical.discovered-check.analytical.006` · `secondary` · **unapproved**: The newly opened line in {move} also imposes the legal obligation to answer check.

### uninterested

- `v5.tactical.discovered-check.uninterested.001` · `primary` · **unapproved**: Discovered check with {move}.
- `v5.tactical.discovered-check.uninterested.002` · `primary` · **unapproved**: {move} opens the check.
- `v5.tactical.discovered-check.uninterested.003` · `primary` · **unapproved**: The other piece gives check after {move}.
- `v5.tactical.discovered-check.uninterested.004` · `continuation` · **unapproved**: Discovered check {move}; if {reply}, {payoff}.
- `v5.tactical.discovered-check.uninterested.005` · `secondary` · **unapproved**: {move} uncovers check too.

### uninterested-but-interested

- `v5.tactical.discovered-check.uninterested-but-interested.001` · `primary` · **unapproved**: {move} steps aside and lets another piece deliver the bad news.
- `v5.tactical.discovered-check.uninterested-but-interested.002` · `primary` · **unapproved**: Surprise check! {move} has opened the curtains.
- `v5.tactical.discovered-check.uninterested-but-interested.003` · `primary` · **unapproved**: The checking piece didn't need to travel. {move} did the door-opening.
- `v5.tactical.discovered-check.uninterested-but-interested.004` · `continuation` · **unapproved**: After {move}, the king must deal with the newly opened line. If {reply}, {payoff}.
- `v5.tactical.discovered-check.uninterested-but-interested.005` · `primary` · **unapproved**: The piece moving in {move} has let someone else deliver the bad news to the king.
- `v5.tactical.discovered-check.uninterested-but-interested.006` · `secondary` · **unapproved**: The newly opened line after {move} has the king's attention, whether it likes it or not.

## tactical.double-check (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.double-check.enthusiastic.001` · `primary` · **unapproved**: Double check with {move}! Only a king move can answer both checks, if any escape exists.
- `v5.tactical.double-check.enthusiastic.002` · `primary` · **unapproved**: Two pieces check at once after {move}; blocking just one line won't resolve it.
- `v5.tactical.double-check.enthusiastic.003` · `primary` · **unapproved**: {move} combines two checking attacks. Look at the king's legal destinations first.
- `v5.tactical.double-check.enthusiastic.004` · `continuation` · **unapproved**: The double check {move} narrows the choices to king moves. In the line with {reply}, {payoff}.
- `v5.tactical.double-check.enthusiastic.005` · `primary` · **unapproved**: Two pieces check the king after {move}; moving the king is the only kind of legal response.
- `v5.tactical.double-check.enthusiastic.006` · `secondary` · **unapproved**: The second check in {move} removes ordinary blocking and capturing replies by other pieces.

### analytical

- `v5.tactical.double-check.analytical.001` · `primary` · **unapproved**: {move} produces two simultaneous checks; every legal evasion is a king move.
- `v5.tactical.double-check.analytical.002` · `primary` · **unapproved**: The response to {move} cannot be a move by a non-king piece because two distinct checkers must be resolved.
- `v5.tactical.double-check.analytical.003` · `primary` · **unapproved**: The double check following {move} restricts any legal defence to moving the king.
- `v5.tactical.double-check.analytical.004` · `continuation` · **unapproved**: {reply} is one legal king response to the double check {move}; in that continuation, {payoff}.
- `v5.tactical.double-check.analytical.005` · `primary` · **unapproved**: The double check from {move} cannot be resolved by a non-king move.
- `v5.tactical.double-check.analytical.006` · `secondary` · **unapproved**: Because {move} produces double check, any legal evasion must move the king.

### uninterested

- `v5.tactical.double-check.uninterested.001` · `primary` · **unapproved**: Double check: {move}.
- `v5.tactical.double-check.uninterested.002` · `primary` · **unapproved**: Only king moves can answer {move}.
- `v5.tactical.double-check.uninterested.003` · `primary` · **unapproved**: Two checkers after {move}.
- `v5.tactical.double-check.uninterested.004` · `continuation` · **unapproved**: Double check {move}; if {reply}, {payoff}.
- `v5.tactical.double-check.uninterested.005` · `primary` · **unapproved**: Double check. {move} leaves only king moves.
- `v5.tactical.double-check.uninterested.006` · `secondary` · **unapproved**: Only a king move can answer {move}.

### uninterested-but-interested

- `v5.tactical.double-check.uninterested-but-interested.001` · `primary` · **unapproved**: {move}! The king has two problems and one piece available to deal with them.
- `v5.tactical.double-check.uninterested-but-interested.002` · `primary` · **unapproved**: Double check with {move}. The rest of the army can sit this decision out.
- `v5.tactical.double-check.uninterested-but-interested.003` · `primary` · **unapproved**: {move} has sent two complaints directly to the king's desk.
- `v5.tactical.double-check.uninterested-but-interested.004` · `continuation` · **unapproved**: One king move to consider after the double check {move} is {reply}: {payoff}.
- `v5.tactical.double-check.uninterested-but-interested.005` · `primary` · **unapproved**: After {move}, the king has two complaints and must deal with them personally.
- `v5.tactical.double-check.uninterested-but-interested.006` · `secondary` · **unapproved**: No delegating the response to {move}; the king has to move.

## tactical.remove-defender (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.remove-defender.enthusiastic.001` · `primary` · **unapproved**: {move} removes a defender. Look at what that piece was protecting before it disappeared.
- `v5.tactical.remove-defender.enthusiastic.002` · `primary` · **unapproved**: The value of {move} is not just the capture; it changes the defence of another target.
- `v5.tactical.remove-defender.enthusiastic.003` · `primary` · **unapproved**: With {move}, an important defensive connection is taken away. Follow the newly available capture if shown.
- `v5.tactical.remove-defender.enthusiastic.004` · `continuation` · **unapproved**: With that defender removed by {move}, examine the line after {reply}: {payoff}.
- `v5.tactical.remove-defender.enthusiastic.005` · `primary` · **unapproved**: The important capture or displacement in {move} is the loss of a piece that was doing defensive work.
- `v5.tactical.remove-defender.enthusiastic.006` · `secondary` · **unapproved**: That mechanism gets extra help from {move}, which removes an important defender.
- `v5.tactical.remove-defender.enthusiastic.p4-001` · `secondary` · **unapproved**: Another part of the idea is {move}: removing a defender changes which threats can be answered.
- `v5.tactical.remove-defender.enthusiastic.p4-002` · `continuation` · **unapproved**: With {move} and the reply {reply}, the effect of removing that defender becomes clearer: {payoff}.

### analytical

- `v5.tactical.remove-defender.analytical.001` · `primary` · **unapproved**: {move} removes a piece from its defensive role.
- `v5.tactical.remove-defender.analytical.002` · `primary` · **unapproved**: The tactical mechanism of {move} is the elimination of a defender, rather than merely the initial exchange.
- `v5.tactical.remove-defender.analytical.003` · `primary` · **unapproved**: After {move}, the removed piece no longer protects its former target; any material gain depends on the continuation.
- `v5.tactical.remove-defender.analytical.004` · `continuation` · **unapproved**: The loss of protection caused by {move} is relevant in the branch {reply}, where {payoff}.
- `v5.tactical.remove-defender.analytical.005` · `primary` · **unapproved**: {move} removes an identified defender; reassess the protection of its former target.
- `v5.tactical.remove-defender.analytical.006` · `secondary` · **unapproved**: The defender removed by {move} no longer supplies its previous protection.
- `v5.tactical.remove-defender.analytical.p4-001` · `secondary` · **unapproved**: The removal of the identified defender by {move} changes the relevant defensive relationship.
- `v5.tactical.remove-defender.analytical.p4-002` · `continuation` · **unapproved**: The defender-removal line {move} {reply} has the following consequence: {payoff}.

### uninterested

- `v5.tactical.remove-defender.uninterested.001` · `primary` · **unapproved**: Defender removed with {move}.
- `v5.tactical.remove-defender.uninterested.002` · `primary` · **unapproved**: {move} takes away a guard.
- `v5.tactical.remove-defender.uninterested.003` · `primary` · **unapproved**: {move} changes the target's protection.
- `v5.tactical.remove-defender.uninterested.004` · `continuation` · **unapproved**: Defender removed by {move}; if {reply}, {payoff}.
- `v5.tactical.remove-defender.uninterested.005` · `primary` · **unapproved**: Defender removed by {move}.
- `v5.tactical.remove-defender.uninterested.006` · `secondary` · **unapproved**: {move} also removes a defender.
- `v5.tactical.remove-defender.uninterested.p4-001` · `secondary` · **unapproved**: {move} removes the defender.
- `v5.tactical.remove-defender.uninterested.p4-002` · `continuation` · **unapproved**: {move}; if {reply}, {payoff}.

### uninterested-but-interested

- `v5.tactical.remove-defender.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has dismissed one of the guards. Now look at what was being guarded.
- `v5.tactical.remove-defender.uninterested-but-interested.002` · `primary` · **unapproved**: The first capture with {move} isn't the whole story. Someone has lost their security detail.
- `v5.tactical.remove-defender.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: a vacancy in the defence department.
- `v5.tactical.remove-defender.uninterested-but-interested.004` · `continuation` · **unapproved**: The defence is one piece short after {move}. In the line with {reply}, {payoff}.
- `v5.tactical.remove-defender.uninterested-but-interested.005` · `primary` · **unapproved**: The protection was there. {move} has cancelled it.
- `v5.tactical.remove-defender.uninterested-but-interested.006` · `secondary` · **unapproved**: One less piece available to do the defending after {move}.
- `v5.tactical.remove-defender.uninterested-but-interested.p4-001` · `secondary` · **unapproved**: One piece is no longer available for defensive duties after {move}.
- `v5.tactical.remove-defender.uninterested-but-interested.p4-002` · `continuation` · **unapproved**: The missing defender matters in the line {move} {reply}: {payoff}.

## tactical.pinned-defender (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.pinned-defender.enthusiastic.001` · `primary` · **unapproved**: {move} exploits a pinned defender that cannot legally recapture in the relevant line.
- `v5.tactical.pinned-defender.enthusiastic.002` · `primary` · **unapproved**: Look at the apparent protection of the target after {move}; the relevant recapture is illegal.
- `v5.tactical.pinned-defender.enthusiastic.003` · `primary` · **unapproved**: The hidden detail in {move} is the pinned defender's legal restriction, not just the number of attackers.
- `v5.tactical.pinned-defender.enthusiastic.004` · `primary` · **unapproved**: The relevant recapture after {move} is illegal because the pinned defender would expose its king.
- `v5.tactical.pinned-defender.enthusiastic.005` · `continuation` · **unapproved**: Check what the defender can actually do after {move}. If {reply}, {payoff}.
- `v5.tactical.pinned-defender.enthusiastic.006` · `primary` · **unapproved**: A defending piece may appear to cover a target, but the pin around {move} interferes with its defensive role.
- `v5.tactical.pinned-defender.enthusiastic.007` · `secondary` · **unapproved**: Before relying on a recapture, account for the pinned defender in the {move} position.
- `v5.tactical.pinned-defender.enthusiastic.p4-001` · `primary` · **unapproved**: It is easy to count defenders by sight. With {move}, the pin makes one of those defensive relationships worth checking legally.
- `v5.tactical.pinned-defender.enthusiastic.p4-002` · `continuation` · **unapproved**: In the line beginning {move}, check what the defender can actually do after {reply}: {payoff}.

### analytical

- `v5.tactical.pinned-defender.analytical.001` · `primary` · **unapproved**: The relevant defender cannot legally recapture in the line after {move}.
- `v5.tactical.pinned-defender.analytical.002` · `primary` · **unapproved**: {move} exploits an absolute pin that prevents the required recapture.
- `v5.tactical.pinned-defender.analytical.003` · `primary` · **unapproved**: The nominal defender in the {move} line is unable to make the specific recapture without exposing its king.
- `v5.tactical.pinned-defender.analytical.004` · `continuation` · **unapproved**: In the branch involving the pinned defender at {move}, {reply} leads to this consequence: {payoff}.
- `v5.tactical.pinned-defender.analytical.005` · `primary` · **unapproved**: The pinned defender in the {move} position cannot be treated as an unrestricted recapturing piece.
- `v5.tactical.pinned-defender.analytical.006` · `secondary` · **unapproved**: The pin in the {move} episode constrains a supporting defensive resource.
- `v5.tactical.pinned-defender.analytical.p4-001` · `primary` · **unapproved**: The tactic associated with {move} depends on the pinned defender's legal ability to answer the capture.
- `v5.tactical.pinned-defender.analytical.p4-002` · `continuation` · **unapproved**: If {reply} follows {move}, the legal defensive restriction produces this consequence: {payoff}.

### uninterested

- `v5.tactical.pinned-defender.uninterested.001` · `primary` · **unapproved**: Pinned defender after {move}.
- `v5.tactical.pinned-defender.uninterested.002` · `primary` · **unapproved**: The recapture in the {move} line is illegal.
- `v5.tactical.pinned-defender.uninterested.003` · `primary` · **unapproved**: {move} exploits the pin.
- `v5.tactical.pinned-defender.uninterested.004` · `continuation` · **unapproved**: Pinned defence at {move}; if {reply}, {payoff}.
- `v5.tactical.pinned-defender.uninterested.005` · `primary` · **unapproved**: Pinned defence after {move}.
- `v5.tactical.pinned-defender.uninterested.006` · `secondary` · **unapproved**: Defence restricted by a pin at {move}.
- `v5.tactical.pinned-defender.uninterested.p4-001` · `primary` · **unapproved**: {move}: the pinned defender matters.
- `v5.tactical.pinned-defender.uninterested.p4-002` · `continuation` · **unapproved**: {move}, {reply}: {payoff}.

### uninterested-but-interested

- `v5.tactical.pinned-defender.uninterested-but-interested.001` · `primary` · **unapproved**: The guard in the line after {move} cannot legally recapture.
- `v5.tactical.pinned-defender.uninterested-but-interested.002` · `primary` · **unapproved**: The defence looks staffed until {move} asks the pinned piece to do something illegal.
- `v5.tactical.pinned-defender.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: the recapture exists on paper, not in the legal move list.
- `v5.tactical.pinned-defender.uninterested-but-interested.004` · `continuation` · **unapproved**: The defender's restrictions after {move} matter in the line with {reply}: {payoff}.
- `v5.tactical.pinned-defender.uninterested-but-interested.005` · `primary` · **unapproved**: The defender associated with {move} has a prior commitment to its own line.
- `v5.tactical.pinned-defender.uninterested-but-interested.006` · `secondary` · **unapproved**: The defence around {move} looks more helpful on paper than on the board.
- `v5.tactical.pinned-defender.uninterested-but-interested.p4-001` · `primary` · **unapproved**: The defender may look useful on the board. The pin associated with {move} has something to say about that.
- `v5.tactical.pinned-defender.uninterested-but-interested.p4-002` · `continuation` · **unapproved**: The defender's apparent job description is tested by {move} and {reply}: {payoff}.

## tactical.zwischencheck (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.zwischencheck.enthusiastic.001` · `primary` · **unapproved**: Before the expected recapture, {move} inserts a check. Lovely use of move order!
- `v5.tactical.zwischencheck.enthusiastic.002` · `primary` · **unapproved**: {move} changes the order of events by making the king respond first.
- `v5.tactical.zwischencheck.enthusiastic.003` · `primary` · **unapproved**: Watch the timing of {move}: the check comes before the recapture in the illustrated line.
- `v5.tactical.zwischencheck.enthusiastic.004` · `continuation` · **unapproved**: Follow the inserted check {move} and the reply {reply} before returning to the original idea: {payoff}.
- `v5.tactical.zwischencheck.enthusiastic.005` · `primary` · **unapproved**: Instead of completing the expected exchange straight away, {move} inserts a check first.
- `v5.tactical.zwischencheck.enthusiastic.006` · `secondary` · **unapproved**: The check with {move} interrupts the expected sequence before it can resume.
- `v5.tactical.zwischencheck.enthusiastic.p4-001` · `primary` · **unapproved**: Here's why it pays to look for checks before automatically recapturing: {move} is an intermediate check.
- `v5.tactical.zwischencheck.enthusiastic.p4-002` · `consequence` · **unapproved**: Follow {move} through the illustrated reply {reply} before judging the delayed continuation: {payoff}.

### analytical

- `v5.tactical.zwischencheck.analytical.001` · `primary` · **unapproved**: {move} is an intermediate check preceding the delayed recapture.
- `v5.tactical.zwischencheck.analytical.002` · `primary` · **unapproved**: The move order with {move} inserts a check before the capture sequence resumes.
- `v5.tactical.zwischencheck.analytical.003` · `primary` · **unapproved**: {move} changes the sequence by requiring check evasion before the expected recapture.
- `v5.tactical.zwischencheck.analytical.004` · `continuation` · **unapproved**: The intervening check {move} changes the sequence. After {reply}, {payoff}.
- `v5.tactical.zwischencheck.analytical.005` · `primary` · **unapproved**: {move} is an intermediate check that interrupts the immediate continuation and requires a legal evasion.
- `v5.tactical.zwischencheck.analytical.006` · `secondary` · **unapproved**: The inserted check in {move} changes the order in which the tactical sequence can proceed.
- `v5.tactical.zwischencheck.analytical.p4-001` · `primary` · **unapproved**: {move} inserts a check before the identified expected continuation.
- `v5.tactical.zwischencheck.analytical.p4-002` · `consequence` · **unapproved**: The intermediate check at {move} has this consequence in the branch with {reply}: {payoff}.

### uninterested

- `v5.tactical.zwischencheck.uninterested.001` · `primary` · **unapproved**: Intermediate check: {move}.
- `v5.tactical.zwischencheck.uninterested.002` · `primary` · **unapproved**: {move} first; recapture later in the line.
- `v5.tactical.zwischencheck.uninterested.003` · `primary` · **unapproved**: Check inserted with {move}.
- `v5.tactical.zwischencheck.uninterested.004` · `continuation` · **unapproved**: Check {move} first; if {reply}, {payoff}.
- `v5.tactical.zwischencheck.uninterested.005` · `secondary` · **unapproved**: Check first: {move}.
- `v5.tactical.zwischencheck.uninterested.p4-001` · `consequence` · **unapproved**: {move}, {reply}: {payoff}.

### uninterested-but-interested

- `v5.tactical.zwischencheck.uninterested-but-interested.001` · `primary` · **unapproved**: {move} interrupts the exchange with a message from the king's office.
- `v5.tactical.zwischencheck.uninterested-but-interested.002` · `primary` · **unapproved**: Hold that recapture! {move} has a check to deal with first.
- `v5.tactical.zwischencheck.uninterested-but-interested.003` · `primary` · **unapproved**: {move} has jumped the queue, with check as its pass.
- `v5.tactical.zwischencheck.uninterested-but-interested.004` · `continuation` · **unapproved**: The little interruption with {move} has a purpose in the {reply} branch: {payoff}.
- `v5.tactical.zwischencheck.uninterested-but-interested.005` · `primary` · **unapproved**: The exchange can wait. {move} has an urgent announcement for the king.
- `v5.tactical.zwischencheck.uninterested-but-interested.006` · `secondary` · **unapproved**: Before we get back to business, {move} insists on a royal interruption.
- `v5.tactical.zwischencheck.uninterested-but-interested.p4-001` · `primary` · **unapproved**: The obvious continuation has been interrupted by {move}. Checks do tend to get priority.
- `v5.tactical.zwischencheck.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The interruption at {move} turns out to matter after {reply}: {payoff}.

## tactical.temporary-sacrifice (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {move}, {reply}, {payoff}.

### enthusiastic

- `v5.tactical.temporary-sacrifice.enthusiastic.001` · `continuation` · **unapproved**: Lovely idea with {move}. If the opponent replies {reply}, the recovery is explained by the follow-up: {payoff}
- `v5.tactical.temporary-sacrifice.enthusiastic.002` · `continuation` · **unapproved**: Don't count the offered material in isolation. In the line {move} {reply}, the consequence is {payoff}
- `v5.tactical.temporary-sacrifice.enthusiastic.003` · `continuation` · **unapproved**: The offer with {move} has a concrete answer to {reply}: {payoff}
- `v5.tactical.temporary-sacrifice.enthusiastic.004` · `continuation` · **unapproved**: The point of {move} becomes clear in the accepting branch {reply}: {payoff}
- `v5.tactical.temporary-sacrifice.enthusiastic.005` · `primary` · **unapproved**: Follow the material balance across the moves, not just at the offer. With {move}, if {reply}, {payoff}.
- `v5.tactical.temporary-sacrifice.enthusiastic.006` · `primary` · **unapproved**: Don't judge the offer in {move} just by the first capture. If {reply}, {payoff}.
- `v5.tactical.temporary-sacrifice.enthusiastic.007` · `continuation` · **unapproved**: Let's follow the material offer {move} through {reply}: {payoff}.
- `v5.tactical.temporary-sacrifice.enthusiastic.008` · `consequence` · **unapproved**: The important part of {move} is what happens if {reply}: {payoff}.
- `v5.tactical.temporary-sacrifice.enthusiastic.p4-001` · `primary` · **unapproved**: Start the material count before {move} and finish it after the accepting line with {reply}: {payoff}.
- `v5.tactical.temporary-sacrifice.enthusiastic.p4-002` · `consequence` · **unapproved**: The recovery can occur on a different square from the original offer. For {move}, if {reply}, {payoff}.

### analytical

- `v5.tactical.temporary-sacrifice.analytical.001` · `continuation` · **unapproved**: The material offer with {move} is temporary in the illustrated branch. After {reply}: {payoff}
- `v5.tactical.temporary-sacrifice.analytical.002` · `continuation` · **unapproved**: If {reply} follows {move}, the material balance must be assessed over the continuation: {payoff}
- `v5.tactical.temporary-sacrifice.analytical.003` · `continuation` · **unapproved**: For the specific line {move} {reply}, the identified consequence is {payoff}
- `v5.tactical.temporary-sacrifice.analytical.004` · `continuation` · **unapproved**: If {reply} follows {move}, the material recovery in that branch is described by {payoff}
- `v5.tactical.temporary-sacrifice.analytical.005` · `primary` · **unapproved**: The material accounting for {move} includes the subsequent legal branch. If {reply}, {payoff}.
- `v5.tactical.temporary-sacrifice.analytical.006` · `primary` · **unapproved**: The temporary offer {move} must be evaluated across the legal acceptance line: if {reply}, {payoff}.
- `v5.tactical.temporary-sacrifice.analytical.007` · `continuation` · **unapproved**: On the acceptance branch beginning with {move} and {reply}, the material consequence is this: {payoff}.
- `v5.tactical.temporary-sacrifice.analytical.008` · `consequence` · **unapproved**: For {move}, if {reply}, {payoff}. Other replies need separate analysis.
- `v5.tactical.temporary-sacrifice.analytical.p4-001` · `primary` · **unapproved**: Assess the temporary material commitment at {move} using the branch with {reply}: {payoff}.
- `v5.tactical.temporary-sacrifice.analytical.p4-002` · `consequence` · **unapproved**: Material recovery need not be a recapture of the original offered piece. In the line {move} {reply}, {payoff}.

### uninterested

- `v5.tactical.temporary-sacrifice.uninterested.001` · `continuation` · **unapproved**: {move}, if {reply}: {payoff}
- `v5.tactical.temporary-sacrifice.uninterested.002` · `continuation` · **unapproved**: Temporary offer with {move}. After {reply}: {payoff}
- `v5.tactical.temporary-sacrifice.uninterested.003` · `continuation` · **unapproved**: Recovery in the line {move} {reply}: {payoff}
- `v5.tactical.temporary-sacrifice.uninterested.004` · `primary` · **unapproved**: {move}; if {reply}, {payoff}. Count the whole line.
- `v5.tactical.temporary-sacrifice.uninterested.005` · `primary` · **unapproved**: {move} offers material; if {reply}, {payoff}.
- `v5.tactical.temporary-sacrifice.uninterested.006` · `continuation` · **unapproved**: After {move} and {reply}, {payoff}.
- `v5.tactical.temporary-sacrifice.uninterested.007` · `consequence` · **unapproved**: {move}; conditional on {reply}: {payoff}.
- `v5.tactical.temporary-sacrifice.uninterested.p4-001` · `primary` · **unapproved**: Count {move} through {reply}: {payoff}.
- `v5.tactical.temporary-sacrifice.uninterested.p4-002` · `consequence` · **unapproved**: {move}; if {reply}, {payoff}. Recovery can be elsewhere.

### uninterested-but-interested

- `v5.tactical.temporary-sacrifice.uninterested-but-interested.001` · `continuation` · **unapproved**: {move} lends out material rather than simply writing it off. If {reply}: {payoff}
- `v5.tactical.temporary-sacrifice.uninterested-but-interested.002` · `continuation` · **unapproved**: Before declaring the piece gone, follow {move} {reply}: {payoff}
- `v5.tactical.temporary-sacrifice.uninterested-but-interested.003` · `continuation` · **unapproved**: The material ledger isn't finished after {move}. If {reply}, here is the next entry: {payoff}
- `v5.tactical.temporary-sacrifice.uninterested-but-interested.004` · `primary` · **unapproved**: The first transaction in {move} is not the whole story. If {reply}, {payoff}.
- `v5.tactical.temporary-sacrifice.uninterested-but-interested.005` · `primary` · **unapproved**: The accounts look interesting after {move}. If the offer is accepted with {reply}, {payoff}.
- `v5.tactical.temporary-sacrifice.uninterested-but-interested.006` · `continuation` · **unapproved**: There is a second half to {move}. Try {reply}: {payoff}.
- `v5.tactical.temporary-sacrifice.uninterested-but-interested.007` · `consequence` · **unapproved**: The material offer in {move} comes with a footnote: after {reply}, {payoff}.
- `v5.tactical.temporary-sacrifice.uninterested-but-interested.p4-001` · `primary` · **unapproved**: Counting pieces immediately after {move} would be premature. If {reply}, {payoff}.
- `v5.tactical.temporary-sacrifice.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The material doesn't have to come back from where it was lost. If {reply} answers {move}, {payoff}.

## tactical.material-offer (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.material-offer.enthusiastic.001` · `primary` · **unapproved**: {move} puts material on offer. Check the accepting line and the compensation before deciding whether to take it.
- `v5.tactical.material-offer.enthusiastic.002` · `primary` · **unapproved**: The interesting question after {move} is what the opponent gets by accepting, and what they concede.
- `v5.tactical.material-offer.enthusiastic.003` · `primary` · **unapproved**: With {move}, the material count alone isn't enough to evaluate the idea; compare the replies.
- `v5.tactical.material-offer.enthusiastic.004` · `continuation` · **unapproved**: Test the offer in {move} by looking at {reply}. In that line, {payoff}.
- `v5.tactical.material-offer.enthusiastic.005` · `primary` · **unapproved**: There is material on offer after {move}, but accepting it and proving compensation are separate questions.
- `v5.tactical.material-offer.enthusiastic.006` · `secondary` · **unapproved**: The offer in {move} is an additional feature of the combination, not proof that the whole idea succeeds.

### analytical

- `v5.tactical.material-offer.analytical.001` · `primary` · **unapproved**: {move} makes a fresh material offer; its value depends on acceptance and the resulting compensation.
- `v5.tactical.material-offer.analytical.002` · `primary` · **unapproved**: The offer associated with {move} is distinct from an ordinary completed exchange.
- `v5.tactical.material-offer.analytical.003` · `primary` · **unapproved**: {move} creates an opportunity to accept material. The soundness of doing so requires analysis of the continuation.
- `v5.tactical.material-offer.analytical.004` · `continuation` · **unapproved**: The material offer after {move} is assessed within the specific legal continuation {reply}: {payoff}.
- `v5.tactical.material-offer.analytical.005` · `primary` · **unapproved**: {move} makes material available to take; the merits of the offer depend on legal continuations.
- `v5.tactical.material-offer.analytical.006` · `secondary` · **unapproved**: The material exposure in {move} supplements the other mechanism; evaluate acceptance independently.

### uninterested

- `v5.tactical.material-offer.uninterested.001` · `primary` · **unapproved**: Material offered with {move}.
- `v5.tactical.material-offer.uninterested.002` · `primary` · **unapproved**: {move} puts a piece or pawn on offer.
- `v5.tactical.material-offer.uninterested.003` · `primary` · **unapproved**: Offer, not a completed sacrifice: {move}.
- `v5.tactical.material-offer.uninterested.004` · `continuation` · **unapproved**: Offer with {move}; if {reply}, {payoff}.
- `v5.tactical.material-offer.uninterested.005` · `secondary` · **unapproved**: {move} offers material too.

### uninterested-but-interested

- `v5.tactical.material-offer.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has put material in the shop window. Read the terms before buying.
- `v5.tactical.material-offer.uninterested-but-interested.002` · `primary` · **unapproved**: There's an offer on the table with {move}; the small print is in the continuation.
- `v5.tactical.material-offer.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: the material is available. Whether it's a bargain is another matter.
- `v5.tactical.material-offer.uninterested-but-interested.004` · `continuation` · **unapproved**: Before accepting the offer in {move}, consider {reply}: {payoff}.
- `v5.tactical.material-offer.uninterested-but-interested.005` · `primary` · **unapproved**: There is something to take after {move}. Whether it is worth taking is another question.
- `v5.tactical.material-offer.uninterested-but-interested.006` · `secondary` · **unapproved**: An extra item on the menu after {move}, not necessarily a bargain.

## tactical.quiet-tactical-move (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.quiet-tactical-move.enthusiastic.001` · `primary` · **unapproved**: {move} is a quiet move with a tactical point. Don't limit your search to checks and captures!
- `v5.tactical.quiet-tactical-move.enthusiastic.002` · `primary` · **unapproved**: The tactic starts without a forcing capture or check: {move}. Look at the follow-up.
- `v5.tactical.quiet-tactical-move.enthusiastic.003` · `primary` · **unapproved**: Nice reminder from {move} that a quiet move can be the start of a concrete combination.
- `v5.tactical.quiet-tactical-move.enthusiastic.004` · `continuation` · **unapproved**: The quiet move {move} is easier to understand when you follow {reply}: {payoff}.
- `v5.tactical.quiet-tactical-move.enthusiastic.005` · `primary` · **unapproved**: No need for a spectacular check or capture: {move} creates a tactical problem quietly.
- `v5.tactical.quiet-tactical-move.enthusiastic.006` · `secondary` · **unapproved**: The quiet move {move} contributes a threat without immediately forcing a check response.

### analytical

- `v5.tactical.quiet-tactical-move.analytical.001` · `primary` · **unapproved**: {move} is a non-forcing initiating move in the supported tactical sequence.
- `v5.tactical.quiet-tactical-move.analytical.002` · `primary` · **unapproved**: The tactical mechanism after {move} depends on a quiet move rather than an immediate check or capture.
- `v5.tactical.quiet-tactical-move.analytical.003` · `primary` · **unapproved**: {move} illustrates a tactical idea that is not expressed by an immediate forcing action.
- `v5.tactical.quiet-tactical-move.analytical.004` · `continuation` · **unapproved**: The consequence of the non-forcing tactical move {move} is illustrated by {reply}: {payoff}.
- `v5.tactical.quiet-tactical-move.analytical.005` · `primary` · **unapproved**: The tactical relevance of {move} arises from the resulting threats rather than a direct forcing move.
- `v5.tactical.quiet-tactical-move.analytical.006` · `secondary` · **unapproved**: The non-forcing move {move} adds a tactical relationship that must be assessed separately.

### uninterested

- `v5.tactical.quiet-tactical-move.uninterested.001` · `primary` · **unapproved**: Quiet tactic with {move}.
- `v5.tactical.quiet-tactical-move.uninterested.002` · `primary` · **unapproved**: {move} has a tactical point.
- `v5.tactical.quiet-tactical-move.uninterested.003` · `primary` · **unapproved**: The combination begins quietly with {move}.
- `v5.tactical.quiet-tactical-move.uninterested.004` · `continuation` · **unapproved**: Quiet move {move}; if {reply}, {payoff}.
- `v5.tactical.quiet-tactical-move.uninterested.005` · `secondary` · **unapproved**: A quiet threat from {move}.

### uninterested-but-interested

- `v5.tactical.quiet-tactical-move.uninterested-but-interested.001` · `primary` · **unapproved**: {move} is very quiet for something with a tactical agenda.
- `v5.tactical.quiet-tactical-move.uninterested-but-interested.002` · `primary` · **unapproved**: No fireworks at the start. {move} is the interesting bit before the noise.
- `v5.tactical.quiet-tactical-move.uninterested-but-interested.003` · `primary` · **unapproved**: {move} is the sort of quiet move worth actually paying attention to.
- `v5.tactical.quiet-tactical-move.uninterested-but-interested.004` · `continuation` · **unapproved**: The understated {move} becomes more interesting in the line with {reply}: {payoff}.
- `v5.tactical.quiet-tactical-move.uninterested-but-interested.005` · `primary` · **unapproved**: {move} is not making much noise. The position is doing that on its behalf.
- `v5.tactical.quiet-tactical-move.uninterested-but-interested.006` · `secondary` · **unapproved**: There is rather more going on under the surface of {move}.

## tactical.overloading (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {reply}, {payoff}.

### enthusiastic

- `v5.tactical.overloading.enthusiastic.001` · `primary` · **unapproved**: Watch the second duty of the defender! If the reply is {reply}, the line gives this consequence: {payoff}.
- `v5.tactical.overloading.enthusiastic.002` · `primary` · **unapproved**: The defender is doing two jobs at once. In the branch with {reply}, here's what changes: {payoff}.
- `v5.tactical.overloading.enthusiastic.003` · `primary` · **unapproved**: Look beyond the first exchange: after {reply} in this line, the overloaded defender leaves an opportunity. {payoff}
- `v5.tactical.overloading.enthusiastic.004` · `primary` · **unapproved**: Don't count a defender twice without checking its replies. In the line with {reply}, {payoff}.
- `v5.tactical.overloading.enthusiastic.005` · `primary` · **unapproved**: The defence has too much to do: if {reply}, {payoff}.
- `v5.tactical.overloading.enthusiastic.006` · `secondary` · **unapproved**: The competing defensive jobs matter here too. If {reply}, {payoff}.
- `v5.tactical.overloading.enthusiastic.007` · `consequence` · **unapproved**: Following the overload through {reply} shows the concrete result: {payoff}.

### analytical

- `v5.tactical.overloading.analytical.001` · `primary` · **unapproved**: The overload is demonstrated by the conditional response {reply}. {payoff}
- `v5.tactical.overloading.analytical.002` · `primary` · **unapproved**: In the illustrated branch, {reply} displaces the defender from its second duty. {payoff}
- `v5.tactical.overloading.analytical.003` · `primary` · **unapproved**: The first exchange is not the entire mechanism. With {reply} in the replay, the identified consequence is: {payoff}.
- `v5.tactical.overloading.analytical.004` · `primary` · **unapproved**: The overloaded piece cannot fulfil both relevant duties in the demonstrated branch: if {reply}, {payoff}.
- `v5.tactical.overloading.analytical.005` · `primary` · **unapproved**: The overloaded defender's competing duties are exposed in the branch {reply}: {payoff}.
- `v5.tactical.overloading.analytical.006` · `secondary` · **unapproved**: The supporting overload can be seen in the specific reply {reply}, where {payoff}.
- `v5.tactical.overloading.analytical.007` · `consequence` · **unapproved**: The consequence is limited to the illustrated overloaded-defender branch: after {reply}, {payoff}.

### uninterested

- `v5.tactical.overloading.uninterested.001` · `primary` · **unapproved**: If {reply}: {payoff}. Two duties, one defender.
- `v5.tactical.overloading.uninterested.002` · `primary` · **unapproved**: Overloaded defender in the {reply} line. {payoff}
- `v5.tactical.overloading.uninterested.003` · `primary` · **unapproved**: The second job matters after {reply}. {payoff}
- `v5.tactical.overloading.uninterested.004` · `primary` · **unapproved**: One defender, competing duties. If {reply}, {payoff}.
- `v5.tactical.overloading.uninterested.005` · `primary` · **unapproved**: Too many jobs; if {reply}, {payoff}.
- `v5.tactical.overloading.uninterested.006` · `secondary` · **unapproved**: Overload also matters: if {reply}, {payoff}.
- `v5.tactical.overloading.uninterested.007` · `consequence` · **unapproved**: Overload payoff after {reply}: {payoff}.

### uninterested-but-interested

- `v5.tactical.overloading.uninterested-but-interested.001` · `primary` · **unapproved**: One defender, two jobs, no spare staff. In the line with {reply}: {payoff}.
- `v5.tactical.overloading.uninterested-but-interested.002` · `primary` · **unapproved**: The first recapture is only half the story. If {reply}, the identified consequence is: {payoff}.
- `v5.tactical.overloading.uninterested-but-interested.003` · `primary` · **unapproved**: The defender's workload gets interesting in the {reply} branch. {payoff}
- `v5.tactical.overloading.uninterested-but-interested.004` · `primary` · **unapproved**: One defender has been given too many jobs. In the example with {reply}, the consequence is: {payoff}.
- `v5.tactical.overloading.uninterested-but-interested.005` · `primary` · **unapproved**: One defender, two jobs, no adequate staffing plan in the {reply} line. {payoff}
- `v5.tactical.overloading.uninterested-but-interested.006` · `primary` · **unapproved**: The defender's job description is the problem here. After {reply}, {payoff}.
- `v5.tactical.overloading.uninterested-but-interested.007` · `primary` · **unapproved**: A defender has been assigned incompatible duties. Take {reply}: {payoff}.
- `v5.tactical.overloading.uninterested-but-interested.008` · `secondary` · **unapproved**: The defender has another obligation it cannot meet in that line: if {reply}, {payoff}.
- `v5.tactical.overloading.uninterested-but-interested.009` · `consequence` · **unapproved**: The workload becomes a problem at {reply}: {payoff}.

## tactical.deflection (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.deflection.enthusiastic.001` · `primary` · **unapproved**: The point of {move} is the displacement of a defender in the demonstrated line. Check what it was guarding before.
- `v5.tactical.deflection.enthusiastic.002` · `primary` · **unapproved**: Notice the change in defensive duties after {move}. The follow-up depends on the reply.
- `v5.tactical.deflection.enthusiastic.003` · `primary` · **unapproved**: With {move}, the deflection idea is worth following through the checked continuation rather than counting an immediate prize.
- `v5.tactical.deflection.enthusiastic.004` · `primary` · **unapproved**: Follow the checked line from {move}: the defender is drawn away from its original job.
- `v5.tactical.deflection.enthusiastic.005` · `continuation` · **unapproved**: Look at the defender's former duty after {move} and {reply}: {payoff}.
- `v5.tactical.deflection.enthusiastic.006` · `primary` · **unapproved**: Watch the defensive assignment in {move}: the point is to draw a defender away from something it was covering.
- `v5.tactical.deflection.enthusiastic.007` · `secondary` · **unapproved**: The deflection in {move} helps the other idea by changing who protects the target.

### analytical

- `v5.tactical.deflection.analytical.001` · `primary` · **unapproved**: {move} introduces a deflection mechanism in the illustrated line.
- `v5.tactical.deflection.analytical.002` · `primary` · **unapproved**: The relevant consequence of {move} is a defender being drawn away from its original duty in the replay.
- `v5.tactical.deflection.analytical.003` · `primary` · **unapproved**: Assess {move} by comparing the defender's original responsibility with its responsibility after the illustrated response.
- `v5.tactical.deflection.analytical.004` · `continuation` · **unapproved**: The deflection associated with {move} affects the defensive relationship in the branch {reply}, where {payoff}.
- `v5.tactical.deflection.analytical.005` · `primary` · **unapproved**: {move} deflects a defender from its relevant duty; the exposed target is the tactical focus.
- `v5.tactical.deflection.analytical.006` · `secondary` · **unapproved**: The displacement associated with {move} removes a relevant defensive relationship.

### uninterested

- `v5.tactical.deflection.uninterested.001` · `primary` · **unapproved**: Deflection idea with {move}.
- `v5.tactical.deflection.uninterested.002` · `primary` · **unapproved**: Follow the defender in the {move} line.
- `v5.tactical.deflection.uninterested.003` · `primary` · **unapproved**: {move}. Look at what the defender leaves.
- `v5.tactical.deflection.uninterested.004` · `continuation` · **unapproved**: Deflection {move}; if {reply}, {payoff}.
- `v5.tactical.deflection.uninterested.005` · `primary` · **unapproved**: Deflection with {move}.
- `v5.tactical.deflection.uninterested.006` · `secondary` · **unapproved**: {move} also diverts a defender.

### uninterested-but-interested

- `v5.tactical.deflection.uninterested-but-interested.001` · `primary` · **unapproved**: {move} gives a defender a very inconvenient change of address in the example line.
- `v5.tactical.deflection.uninterested-but-interested.002` · `primary` · **unapproved**: The interesting bit of {move} is what the defender stops guarding if the illustrated reply occurs.
- `v5.tactical.deflection.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: the defender's original job is the plot here.
- `v5.tactical.deflection.uninterested-but-interested.004` · `primary` · **unapproved**: In the line with {move}, a defender is drawn away from its job. Very inconvenient staffing arrangements.
- `v5.tactical.deflection.uninterested-but-interested.005` · `continuation` · **unapproved**: The defender's reassignment after {move} has consequences in the {reply} line: {payoff}.
- `v5.tactical.deflection.uninterested-but-interested.006` · `primary` · **unapproved**: After {move}, a defender's new appointment interferes with its old one.
- `v5.tactical.deflection.uninterested-but-interested.007` · `secondary` · **unapproved**: The defence has been rearranged by {move}, rather inconveniently.

## tactical.interference (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {move}, {targets}.

### enthusiastic

- `v5.tactical.interference.enthusiastic.001` · `primary` · **unapproved**: Look at {move}: the illustrated line interrupts the defensive connection involving {targets}.
- `v5.tactical.interference.enthusiastic.002` · `primary` · **unapproved**: The important thing about {move} is the blocked line to {targets}, not just the square occupied.
- `v5.tactical.interference.enthusiastic.003` · `primary` · **unapproved**: Follow the example after {move} and watch how the defensive route to {targets} is interrupted.
- `v5.tactical.interference.enthusiastic.004` · `continuation` · **unapproved**: Now follow the interrupted route to {targets} after {move}. If {reply}, {payoff}.
- `v5.tactical.interference.enthusiastic.005` · `primary` · **unapproved**: Notice the route to {targets}: {move} gets in the way of the defensive line.
- `v5.tactical.interference.enthusiastic.006` · `secondary` · **unapproved**: There's also a blocked defensive route to {targets} after {move}.

### analytical

- `v5.tactical.interference.analytical.001` · `primary` · **unapproved**: In the checked continuation, {move} interferes with the defensive line involving {targets}.
- `v5.tactical.interference.analytical.002` · `primary` · **unapproved**: {move} occupies the relevant intervening line to {targets} in the illustrated branch.
- `v5.tactical.interference.analytical.003` · `primary` · **unapproved**: The interference mechanism with {move} depends on the continued obstruction of the defensive connection to {targets}.
- `v5.tactical.interference.analytical.004` · `continuation` · **unapproved**: The interference by {move} against the line to {targets} persists in the illustrated {reply} branch: {payoff}.
- `v5.tactical.interference.analytical.005` · `primary` · **unapproved**: {move} interrupts the line of defence to {targets}; the interruption is the relevant mechanism.
- `v5.tactical.interference.analytical.006` · `secondary` · **unapproved**: The interruption of access to {targets} by {move} adds a distinct tactical constraint.

### uninterested

- `v5.tactical.interference.uninterested.001` · `primary` · **unapproved**: {move}. Defensive line to {targets} interrupted in this line.
- `v5.tactical.interference.uninterested.002` · `primary` · **unapproved**: Interference: {move} affects the connection to {targets}.
- `v5.tactical.interference.uninterested.003` · `primary` · **unapproved**: Check the obstruction after {move}, involving {targets}.
- `v5.tactical.interference.uninterested.004` · `continuation` · **unapproved**: {move} blocks access to {targets}; if {reply}, {payoff}.
- `v5.tactical.interference.uninterested.005` · `primary` · **unapproved**: {move} cuts the line to {targets}.
- `v5.tactical.interference.uninterested.006` · `secondary` · **unapproved**: Also blocked: the line to {targets} after {move}.

### uninterested-but-interested

- `v5.tactical.interference.uninterested-but-interested.001` · `primary` · **unapproved**: {move} puts a roadblock in the defensive connection to {targets} in the example.
- `v5.tactical.interference.uninterested-but-interested.002` · `primary` · **unapproved**: The route to {targets} has a traffic problem in the {move} line.
- `v5.tactical.interference.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: the piece in the middle is doing the interesting work against the defence of {targets}.
- `v5.tactical.interference.uninterested-but-interested.004` · `primary` · **unapproved**: With {move}, the example introduces a rather effective obstacle along the defensive line involving {targets}.
- `v5.tactical.interference.uninterested-but-interested.005` · `continuation` · **unapproved**: The obstacle to {targets} after {move} matters if {reply}: {payoff}.
- `v5.tactical.interference.uninterested-but-interested.006` · `primary` · **unapproved**: {move} has placed an obstacle between the defence and {targets}.
- `v5.tactical.interference.uninterested-but-interested.007` · `secondary` · **unapproved**: The defender's usual route to {targets} is not available after {move}.

## tactical.square-clearance (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.square-clearance.enthusiastic.001` · `primary` · **unapproved**: Watch the square that {move} vacates. The example continuation makes use of that space.
- `v5.tactical.square-clearance.enthusiastic.002` · `primary` · **unapproved**: The useful detail in the line with {move} is the clearance of a square for another piece.
- `v5.tactical.square-clearance.enthusiastic.003` · `primary` · **unapproved**: {move} is part of a clearance idea: the checked continuation uses the space made available.
- `v5.tactical.square-clearance.enthusiastic.004` · `continuation` · **unapproved**: The newly available square after {move} matters in the continuation {reply}: {payoff}.
- `v5.tactical.square-clearance.enthusiastic.005` · `primary` · **unapproved**: The destination isn't always the point: {move} frees a square for another part of the idea.
- `v5.tactical.square-clearance.enthusiastic.006` · `secondary` · **unapproved**: The cleared square from {move} is another useful part of the combination.

### analytical

- `v5.tactical.square-clearance.analytical.001` · `primary` · **unapproved**: The illustrated continuation after {move} exploits a vacated square.
- `v5.tactical.square-clearance.analytical.002` · `primary` · **unapproved**: {move} establishes the square-clearance mechanism within the replayed line.
- `v5.tactical.square-clearance.analytical.003` · `primary` · **unapproved**: Evaluate the role of {move} by identifying the vacated square and its use in the subsequent demonstrated move.
- `v5.tactical.square-clearance.analytical.004` · `continuation` · **unapproved**: The clearance from {move} contributes to the outcome in the legal branch {reply}, where {payoff}.
- `v5.tactical.square-clearance.analytical.005` · `primary` · **unapproved**: {move} vacates a square that becomes available for the linked tactical mechanism.
- `v5.tactical.square-clearance.analytical.006` · `secondary` · **unapproved**: A further mechanism in {move} is access to the vacated square.

### uninterested

- `v5.tactical.square-clearance.uninterested.001` · `primary` · **unapproved**: Square clearance with {move}.
- `v5.tactical.square-clearance.uninterested.002` · `primary` · **unapproved**: The vacated square matters in the {move} line.
- `v5.tactical.square-clearance.uninterested.003` · `primary` · **unapproved**: {move}. Follow the use of the freed square.
- `v5.tactical.square-clearance.uninterested.004` · `continuation` · **unapproved**: Clearance {move}; if {reply}, {payoff}.
- `v5.tactical.square-clearance.uninterested.005` · `primary` · **unapproved**: {move} clears a square.
- `v5.tactical.square-clearance.uninterested.006` · `secondary` · **unapproved**: Square freed by {move} too.

### uninterested-but-interested

- `v5.tactical.square-clearance.uninterested-but-interested.001` · `primary` · **unapproved**: {move} clears a vacancy that another piece uses in the example.
- `v5.tactical.square-clearance.uninterested-but-interested.002` · `primary` · **unapproved**: The square is the star of the {move} line, not the departing piece.
- `v5.tactical.square-clearance.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: somebody else needs that space in the demonstrated continuation.
- `v5.tactical.square-clearance.uninterested-but-interested.004` · `continuation` · **unapproved**: The vacancy left by {move} gets put to use in the line with {reply}: {payoff}.
- `v5.tactical.square-clearance.uninterested-but-interested.005` · `primary` · **unapproved**: Someone has moved out in {move}, and the vacancy is the interesting part.
- `v5.tactical.square-clearance.uninterested-but-interested.006` · `secondary` · **unapproved**: The vacancy left by {move} deserves a look as well.

## tactical.battery (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.battery.enthusiastic.001` · `primary` · **unapproved**: See how the pieces line up after {move}? A battery concentrates their action along one ray.
- `v5.tactical.battery.enthusiastic.002` · `primary` · **unapproved**: {move} creates a coordinated line towards a target. Check what lies between the pieces and that target.
- `v5.tactical.battery.enthusiastic.003` · `primary` · **unapproved**: Nice alignment with {move}; the battery gives the pieces a shared line of action.
- `v5.tactical.battery.enthusiastic.004` · `continuation` · **unapproved**: See how the aligned pieces after {move} work together if {reply}: {payoff}.
- `v5.tactical.battery.enthusiastic.005` · `primary` · **unapproved**: Look at the pieces working on the same line after {move}; the battery brings their influence together.
- `v5.tactical.battery.enthusiastic.006` · `secondary` · **unapproved**: The alignment from {move} adds another source of line pressure.

### analytical

- `v5.tactical.battery.analytical.001` · `primary` · **unapproved**: {move} establishes a battery directed along a common attacking line.
- `v5.tactical.battery.analytical.002` · `primary` · **unapproved**: The aligned pieces following {move} form a battery with an identified target on the ray.
- `v5.tactical.battery.analytical.003` · `primary` · **unapproved**: The battery after {move} is a geometric relationship, not proof that the target can be won.
- `v5.tactical.battery.analytical.004` · `continuation` · **unapproved**: The battery formed or used in {move} is relevant to this continuation: if {reply}, {payoff}.
- `v5.tactical.battery.analytical.005` · `primary` · **unapproved**: The battery associated with {move} aligns compatible line pieces to support pressure along a common direction.
- `v5.tactical.battery.analytical.006` · `secondary` · **unapproved**: The battery after {move} supplies coordinated support along the same line.

### uninterested

- `v5.tactical.battery.uninterested.001` · `primary` · **unapproved**: Battery after {move}.
- `v5.tactical.battery.uninterested.002` · `primary` · **unapproved**: Aligned attackers with {move}.
- `v5.tactical.battery.uninterested.003` · `primary` · **unapproved**: {move}. Shared attacking line.
- `v5.tactical.battery.uninterested.004` · `continuation` · **unapproved**: Battery at {move}; if {reply}, {payoff}.
- `v5.tactical.battery.uninterested.005` · `secondary` · **unapproved**: {move} also aligns a battery.

### uninterested-but-interested

- `v5.tactical.battery.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has the attackers lined up for the same assignment.
- `v5.tactical.battery.uninterested-but-interested.002` · `primary` · **unapproved**: A battery after {move}. At least the pieces are working in the same direction.
- `v5.tactical.battery.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: two pieces, one line of business.
- `v5.tactical.battery.uninterested-but-interested.004` · `continuation` · **unapproved**: The aligned pieces around {move} have a joint interest in the {reply} line: {payoff}.
- `v5.tactical.battery.uninterested-but-interested.005` · `primary` · **unapproved**: The line after {move} has acquired some rather well-organised company.
- `v5.tactical.battery.uninterested-but-interested.006` · `secondary` · **unapproved**: The pieces have apparently agreed on a direction after {move}.

## tactical.cross-pin (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {attacker}, {targets}.

### enthusiastic

- `v5.tactical.cross-pin.enthusiastic.001` · `primary` · **unapproved**: Look at both lines from {attacker} towards {targets}. The cross-pin involves more than one direction.
- `v5.tactical.cross-pin.enthusiastic.002` · `primary` · **unapproved**: There is pressure from {attacker} along intersecting pin lines involving {targets}; examine both before choosing a reply.
- `v5.tactical.cross-pin.enthusiastic.003` · `primary` · **unapproved**: The interesting pattern is the cross-pin involving {attacker} and {targets}. Check each ray separately.
- `v5.tactical.cross-pin.enthusiastic.004` · `continuation` · **unapproved**: With intersecting pins involving {attacker} and {targets}, test {reply}: {payoff}.
- `v5.tactical.cross-pin.enthusiastic.005` · `primary` · **unapproved**: There are two pinning directions here: {attacker} is involved in the cross-pin on {targets}.
- `v5.tactical.cross-pin.enthusiastic.006` · `secondary` · **unapproved**: Notice the extra pinning line involving {attacker} and {targets}.

### analytical

- `v5.tactical.cross-pin.analytical.001` · `primary` · **unapproved**: The cross-pin involves {attacker} and {targets} along intersecting lines.
- `v5.tactical.cross-pin.analytical.002` · `primary` · **unapproved**: {attacker} and {targets} form a cross-pin geometry; legal mobility requires a separate check.
- `v5.tactical.cross-pin.analytical.003` · `primary` · **unapproved**: The two pin directions associated with {attacker} and {targets} should not be reduced to a single line restriction.
- `v5.tactical.cross-pin.analytical.004` · `continuation` · **unapproved**: The cross-pin involving {attacker} and {targets} has a bounded consequence in the legal branch {reply}: {payoff}.
- `v5.tactical.cross-pin.analytical.005` · `primary` · **unapproved**: The cross-pin involving {attacker} and {targets} combines intersecting pinning relationships.
- `v5.tactical.cross-pin.analytical.006` · `secondary` · **unapproved**: The cross-pin involving {attacker} and {targets} supplies another constraint on movement.

### uninterested

- `v5.tactical.cross-pin.uninterested.001` · `primary` · **unapproved**: Cross-pin: {attacker}; {targets}.
- `v5.tactical.cross-pin.uninterested.002` · `primary` · **unapproved**: Intersecting pin lines involving {attacker} and {targets}.
- `v5.tactical.cross-pin.uninterested.003` · `primary` · **unapproved**: Two pin directions. {attacker} against {targets}.
- `v5.tactical.cross-pin.uninterested.004` · `continuation` · **unapproved**: Cross-pin {attacker}, {targets}; if {reply}, {payoff}.
- `v5.tactical.cross-pin.uninterested.005` · `secondary` · **unapproved**: Also cross-pinned: {attacker}, {targets}.

### uninterested-but-interested

- `v5.tactical.cross-pin.uninterested-but-interested.001` · `primary` · **unapproved**: {attacker} and {targets}: one awkward intersection of pin lines.
- `v5.tactical.cross-pin.uninterested-but-interested.002` · `primary` · **unapproved**: The piece in the middle of this geometry involving {attacker} and {targets} has quite a map to read.
- `v5.tactical.cross-pin.uninterested-but-interested.003` · `primary` · **unapproved**: Cross-pin involving {attacker} and {targets}. One line apparently wasn't complicated enough.
- `v5.tactical.cross-pin.uninterested-but-interested.004` · `continuation` · **unapproved**: Try negotiating the pins involving {attacker} and {targets} with {reply}: {payoff}.
- `v5.tactical.cross-pin.uninterested-but-interested.005` · `primary` · **unapproved**: {attacker} and {targets} are involved in a rather awkward intersection of pins.
- `v5.tactical.cross-pin.uninterested-but-interested.006` · `secondary` · **unapproved**: One pin wasn't enough; consider the intersecting lines involving {attacker} and {targets}.

## tactical.x-ray (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.x-ray.enthusiastic.001` · `primary` · **unapproved**: {move} reveals an x-ray relationship. Look past the intervening piece to the target behind it.
- `v5.tactical.x-ray.enthusiastic.002` · `primary` · **unapproved**: The useful observation after {move} is the alignment through another piece, not a direct capture yet.
- `v5.tactical.x-ray.enthusiastic.003` · `primary` · **unapproved**: With {move}, the x-ray gives you a reason to inspect what could be exposed if the line changes.
- `v5.tactical.x-ray.enthusiastic.004` · `continuation` · **unapproved**: Look beyond the first piece on the line opened around {move}. After {reply}, {payoff}.
- `v5.tactical.x-ray.enthusiastic.005` · `primary` · **unapproved**: Look past the intervening piece in the line around {move}; the x-ray is the relationship behind it.
- `v5.tactical.x-ray.enthusiastic.006` · `secondary` · **unapproved**: The x-ray around {move} adds pressure beyond the first visible target.

### analytical

- `v5.tactical.x-ray.analytical.001` · `primary` · **unapproved**: {move} establishes an x-ray alignment through an intervening piece.
- `v5.tactical.x-ray.analytical.002` · `primary` · **unapproved**: The x-ray following {move} identifies a rear target along the relevant ray.
- `v5.tactical.x-ray.analytical.003` · `primary` · **unapproved**: The line behind the intervening piece is relevant after {move}; its current legality and any material outcome are separate questions.
- `v5.tactical.x-ray.analytical.004` · `continuation` · **unapproved**: The x-ray relationship associated with {move} contributes to the illustrated {reply} branch: {payoff}.
- `v5.tactical.x-ray.analytical.005` · `primary` · **unapproved**: The x-ray associated with {move} is line pressure through intervening material, not necessarily an immediate legal capture.
- `v5.tactical.x-ray.analytical.006` · `secondary` · **unapproved**: The indirect line relationship associated with {move} supplements the direct attack.

### uninterested

- `v5.tactical.x-ray.uninterested.001` · `primary` · **unapproved**: X-ray alignment with {move}.
- `v5.tactical.x-ray.uninterested.002` · `primary` · **unapproved**: Look behind the intervening piece after {move}.
- `v5.tactical.x-ray.uninterested.003` · `primary` · **unapproved**: {move}. Rear target on the ray.
- `v5.tactical.x-ray.uninterested.004` · `continuation` · **unapproved**: X-ray at {move}; if {reply}, {payoff}.
- `v5.tactical.x-ray.uninterested.005` · `primary` · **unapproved**: X-ray pressure after {move}.
- `v5.tactical.x-ray.uninterested.006` · `secondary` · **unapproved**: {move} adds x-ray pressure.

### uninterested-but-interested

- `v5.tactical.x-ray.uninterested-but-interested.001` · `primary` · **unapproved**: {move} makes the piece behind the piece worth a second look.
- `v5.tactical.x-ray.uninterested-but-interested.002` · `primary` · **unapproved**: The x-ray after {move} has a target hiding in plain alignment.
- `v5.tactical.x-ray.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: the line has more going on than the first piece suggests.
- `v5.tactical.x-ray.uninterested-but-interested.004` · `primary` · **unapproved**: After {move}, the line has more relevance than the first piece suggests. I appreciate the extra layer of drama.
- `v5.tactical.x-ray.uninterested-but-interested.005` · `continuation` · **unapproved**: The further target around {move} matters in the line with {reply}: {payoff}.
- `v5.tactical.x-ray.uninterested-but-interested.006` · `primary` · **unapproved**: After {move}, something further down the line is worth worrying about.
- `v5.tactical.x-ray.uninterested-but-interested.007` · `secondary` · **unapproved**: There is another item further down the line after {move}.

## tactical.two-piece-double-threat (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.two-piece-double-threat.enthusiastic.001` · `primary` · **unapproved**: {move} brings two different attacking pieces into the threat picture. Look at how their targets interact.
- `v5.tactical.two-piece-double-threat.enthusiastic.002` · `primary` · **unapproved**: Two pieces contribute separate threats after {move}; consider the replies to both.
- `v5.tactical.two-piece-double-threat.enthusiastic.003` · `primary` · **unapproved**: Nice coordination with {move}. The double threat is shared between pieces rather than coming from one fork.
- `v5.tactical.two-piece-double-threat.enthusiastic.004` · `continuation` · **unapproved**: Check the two independent attacks after {move} against the reply {reply}: {payoff}.
- `v5.tactical.two-piece-double-threat.enthusiastic.005` · `primary` · **unapproved**: The threats after {move} come from separate pieces, so inspect both attacking relationships.
- `v5.tactical.two-piece-double-threat.enthusiastic.006` · `secondary` · **unapproved**: The other attacking piece after {move} supplies a separate threat.

### analytical

- `v5.tactical.two-piece-double-threat.analytical.001` · `primary` · **unapproved**: The double threat after {move} is generated by two attacking pieces.
- `v5.tactical.two-piece-double-threat.analytical.002` · `primary` · **unapproved**: {move} produces concurrent threats from distinct attackers.
- `v5.tactical.two-piece-double-threat.analytical.003` · `primary` · **unapproved**: The two attacking relationships associated with {move} require joint assessment; neither establishes a guaranteed capture alone.
- `v5.tactical.two-piece-double-threat.analytical.004` · `continuation` · **unapproved**: In the branch following {move} and {reply}, the separate attacking relationships lead to this consequence: {payoff}.
- `v5.tactical.two-piece-double-threat.analytical.005` · `primary` · **unapproved**: {move} establishes two threats with different attacking pieces, distinct from a single-piece fork.
- `v5.tactical.two-piece-double-threat.analytical.006` · `secondary` · **unapproved**: An independent threat from a second piece accompanies the main mechanism in {move}.

### uninterested

- `v5.tactical.two-piece-double-threat.uninterested.001` · `primary` · **unapproved**: Two-piece threat with {move}.
- `v5.tactical.two-piece-double-threat.uninterested.002` · `primary` · **unapproved**: Separate attackers after {move}.
- `v5.tactical.two-piece-double-threat.uninterested.003` · `primary` · **unapproved**: {move}. Two threats, different pieces.
- `v5.tactical.two-piece-double-threat.uninterested.004` · `continuation` · **unapproved**: Two threats at {move}; if {reply}, {payoff}.
- `v5.tactical.two-piece-double-threat.uninterested.005` · `primary` · **unapproved**: Two attackers after {move}.
- `v5.tactical.two-piece-double-threat.uninterested.006` · `secondary` · **unapproved**: Another piece threatens after {move}.

### uninterested-but-interested

- `v5.tactical.two-piece-double-threat.uninterested-but-interested.001` · `primary` · **unapproved**: {move} distributes the tactical workload instead of leaving it all to one piece.
- `v5.tactical.two-piece-double-threat.uninterested-but-interested.002` · `primary` · **unapproved**: A two-piece double threat after {move}. Finally some teamwork.
- `v5.tactical.two-piece-double-threat.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: two separate complaints arrive at once.
- `v5.tactical.two-piece-double-threat.uninterested-but-interested.004` · `continuation` · **unapproved**: The two attackers after {move} make {reply} an interesting line: {payoff}.
- `v5.tactical.two-piece-double-threat.uninterested-but-interested.005` · `primary` · **unapproved**: Two pieces have decided to cause problems independently after {move}.
- `v5.tactical.two-piece-double-threat.uninterested-but-interested.006` · `secondary` · **unapproved**: There is a second contributor to the trouble after {move}.

## tactical.zwischenzug (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.zwischenzug.enthusiastic.001` · `primary` · **unapproved**: Before the expected reply, the example with {move} inserts another move. That change in order is worth studying.
- `v5.tactical.zwischenzug.enthusiastic.002` · `primary` · **unapproved**: {move} is the intermediate move in the checked sequence; compare it with the straightforward exchange.
- `v5.tactical.zwischenzug.enthusiastic.003` · `primary` · **unapproved**: See how the example fits {move} in before resolving the original business. That's the zwischenzug idea.
- `v5.tactical.zwischenzug.enthusiastic.004` · `primary` · **unapproved**: There's time for {move} before the expected reply in this example. Follow the order carefully.
- `v5.tactical.zwischenzug.enthusiastic.005` · `continuation` · **unapproved**: Follow the intervening move {move} rather than jumping straight to the expected exchange. If {reply}, {payoff}.
- `v5.tactical.zwischenzug.enthusiastic.006` · `primary` · **unapproved**: The move order is the trick: {move} inserts something important before the expected response.
- `v5.tactical.zwischenzug.enthusiastic.007` · `secondary` · **unapproved**: The insertion of {move} changes when the rest of the combination can take place.

### analytical

- `v5.tactical.zwischenzug.analytical.001` · `primary` · **unapproved**: {move} is an intermediate move in the demonstrated sequence.
- `v5.tactical.zwischenzug.analytical.002` · `primary` · **unapproved**: The move order with {move} interrupts the expected continuation before returning to the original issue in the illustrated line.
- `v5.tactical.zwischenzug.analytical.003` · `primary` · **unapproved**: Assess the insertion of {move} within the replayed sequence rather than treating the expected reply as mandatory.
- `v5.tactical.zwischenzug.analytical.004` · `continuation` · **unapproved**: The altered move order beginning with {move} has this consequence in the {reply} continuation: {payoff}.
- `v5.tactical.zwischenzug.analytical.005` · `primary` · **unapproved**: {move} is an intermediate move; compare the sequence with the immediate expected continuation.
- `v5.tactical.zwischenzug.analytical.006` · `secondary` · **unapproved**: The intermediate step {move} modifies the sequence before the original continuation resumes.

### uninterested

- `v5.tactical.zwischenzug.uninterested.001` · `primary` · **unapproved**: Zwischenzug: {move}.
- `v5.tactical.zwischenzug.uninterested.002` · `primary` · **unapproved**: Intermediate move in the example: {move}.
- `v5.tactical.zwischenzug.uninterested.003` · `primary` · **unapproved**: {move}. The original sequence can wait in this line.
- `v5.tactical.zwischenzug.uninterested.004` · `continuation` · **unapproved**: {move} first; if {reply}, {payoff}.
- `v5.tactical.zwischenzug.uninterested.005` · `primary` · **unapproved**: Intermediate move: {move}.
- `v5.tactical.zwischenzug.uninterested.006` · `secondary` · **unapproved**: {move} first, then the rest.

### uninterested-but-interested

- `v5.tactical.zwischenzug.uninterested-but-interested.001` · `primary` · **unapproved**: {move} cuts into the expected sequence before it is finished.
- `v5.tactical.zwischenzug.uninterested-but-interested.002` · `primary` · **unapproved**: The example with {move} puts a tactical item ahead of the original agenda.
- `v5.tactical.zwischenzug.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: an interruption worth examining, for once.
- `v5.tactical.zwischenzug.uninterested-but-interested.004` · `primary` · **unapproved**: An in-between move! In the line with {move}, the expected transaction is interrupted by more pressing business.
- `v5.tactical.zwischenzug.uninterested-but-interested.005` · `continuation` · **unapproved**: The interruption with {move} is justified in the line with {reply}: {payoff}.
- `v5.tactical.zwischenzug.uninterested-but-interested.006` · `primary` · **unapproved**: The expected reply has been postponed by {move}. I approve of the interruption.
- `v5.tactical.zwischenzug.uninterested-but-interested.007` · `secondary` · **unapproved**: A brief interruption courtesy of {move}, and then back to the original business.

## tactical.countercheck (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.countercheck.enthusiastic.001` · `primary` · **unapproved**: The example with {move} answers a check while giving one in return. Notice how the obligation changes sides.
- `v5.tactical.countercheck.enthusiastic.002` · `primary` · **unapproved**: {move} is a countercheck: the response resolves the original check and creates a new one.
- `v5.tactical.countercheck.enthusiastic.003` · `primary` · **unapproved**: Great pattern to recognise with {move}. The defender's response also puts the other king under attack.
- `v5.tactical.countercheck.enthusiastic.004` · `continuation` · **unapproved**: After the countercheck {move}, the other king has to respond. In the line with {reply}, {payoff}.
- `v5.tactical.countercheck.enthusiastic.005` · `primary` · **unapproved**: Instead of simply absorbing the threat, {move} puts the other king in check while meeting the existing legal obligation.
- `v5.tactical.countercheck.enthusiastic.006` · `secondary` · **unapproved**: An extra forcing feature of {move} is the check against the other king.
- `v5.tactical.countercheck.enthusiastic.p4-001` · `primary` · **unapproved**: That's a resource worth knowing: {move} gives check in answer to a check.
- `v5.tactical.countercheck.enthusiastic.p4-002` · `consequence` · **unapproved**: The original checking side must address the new check after {move}; the intended continuation cannot simply be assumed.

### analytical

- `v5.tactical.countercheck.analytical.001` · `primary` · **unapproved**: {move} legally resolves the existing check while delivering a countercheck.
- `v5.tactical.countercheck.analytical.002` · `primary` · **unapproved**: The checked side becomes the checking side with {move}.
- `v5.tactical.countercheck.analytical.003` · `primary` · **unapproved**: {move} both answers the original check and requires the opposing side to resolve a new check.
- `v5.tactical.countercheck.analytical.004` · `continuation` · **unapproved**: The renewed checking obligation from {move} affects the legal sequence with {reply}: {payoff}.
- `v5.tactical.countercheck.analytical.005` · `primary` · **unapproved**: {move} answers the preceding check with a countercheck; both king-safety conditions matter.
- `v5.tactical.countercheck.analytical.006` · `secondary` · **unapproved**: The countercheck in {move} imposes a new obligation on the opposing side after resolving the first check.
- `v5.tactical.countercheck.analytical.p4-001` · `primary` · **unapproved**: {move} is a legal response to the existing check and delivers a check in return.
- `v5.tactical.countercheck.analytical.p4-002` · `consequence` · **unapproved**: After {move}, the next legal move must resolve the countercheck before any unrelated tactical capture.

### uninterested

- `v5.tactical.countercheck.uninterested.001` · `primary` · **unapproved**: Countercheck: {move}.
- `v5.tactical.countercheck.uninterested.002` · `primary` · **unapproved**: Check answered with check: {move}.
- `v5.tactical.countercheck.uninterested.003` · `primary` · **unapproved**: {move}. Now the other king is checked.
- `v5.tactical.countercheck.uninterested.004` · `continuation` · **unapproved**: Countercheck {move}; if {reply}, {payoff}.
- `v5.tactical.countercheck.uninterested.005` · `primary` · **unapproved**: Countercheck with {move}.
- `v5.tactical.countercheck.uninterested.006` · `secondary` · **unapproved**: {move} checks back.
- `v5.tactical.countercheck.uninterested.p4-001` · `consequence` · **unapproved**: {move}. Answer this check first.

### uninterested-but-interested

- `v5.tactical.countercheck.uninterested-but-interested.001` · `primary` · **unapproved**: {move} returns the check to sender.
- `v5.tactical.countercheck.uninterested-but-interested.002` · `primary` · **unapproved**: The checking obligation changes hands with {move}. That's rather efficient.
- `v5.tactical.countercheck.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: the other king has to deal with the interruption now.
- `v5.tactical.countercheck.uninterested-but-interested.004` · `continuation` · **unapproved**: Now it's the other king's turn to deal with things after {move}. If {reply}, {payoff}.
- `v5.tactical.countercheck.uninterested-but-interested.005` · `primary` · **unapproved**: The king's complaint has received a rather direct reply: {move}.
- `v5.tactical.countercheck.uninterested-but-interested.006` · `secondary` · **unapproved**: After {move}, the other king has to deal with the paperwork.
- `v5.tactical.countercheck.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move} has answered a rather urgent question with another urgent question.
- `v5.tactical.countercheck.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The original attack has had to wait its turn after {move}.

## tactical.delay-recapture (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.delay-recapture.enthusiastic.001` · `primary` · **unapproved**: {move} postpones the recapture in the demonstrated line. Notice what can be achieved first.
- `v5.tactical.delay-recapture.enthusiastic.002` · `primary` · **unapproved**: The move order matters here: {move} comes before taking the material back.
- `v5.tactical.delay-recapture.enthusiastic.003` · `primary` · **unapproved**: With {move}, the recapture waits until later in the sequence. Follow the line before judging the exchange.
- `v5.tactical.delay-recapture.enthusiastic.004` · `continuation` · **unapproved**: Follow the delayed exchange from {move} through {reply}: {payoff}.
- `v5.tactical.delay-recapture.enthusiastic.005` · `primary` · **unapproved**: The recapture doesn't have to happen immediately: {move} inserts another step in the supported sequence.
- `v5.tactical.delay-recapture.enthusiastic.006` · `secondary` · **unapproved**: The timing of the recapture is another part of the idea behind {move}.
- `v5.tactical.delay-recapture.enthusiastic.p4-001` · `primary` · **unapproved**: Don't assume the capture must be answered immediately. {move} is the intervening move in the identified recovery line.
- `v5.tactical.delay-recapture.enthusiastic.p4-002` · `continuation` · **unapproved**: If {reply} follows {move}, track the material across the intervening moves: {payoff}.

### analytical

- `v5.tactical.delay-recapture.analytical.001` · `primary` · **unapproved**: The illustrated sequence after {move} contains a delayed recapture.
- `v5.tactical.delay-recapture.analytical.002` · `primary` · **unapproved**: {move} is inserted before the recapture rather than recovering the material immediately.
- `v5.tactical.delay-recapture.analytical.003` · `primary` · **unapproved**: The recapture remains part of the demonstrated branch following {move}; this does not establish that every reply allows it.
- `v5.tactical.delay-recapture.analytical.004` · `continuation` · **unapproved**: The postponement of the recapture in {move} is assessed in the particular continuation {reply}, where {payoff}.
- `v5.tactical.delay-recapture.analytical.005` · `primary` · **unapproved**: {move} postpones the recapture within the identified move order; the later recovery depends on the line.
- `v5.tactical.delay-recapture.analytical.006` · `secondary` · **unapproved**: The delayed recapture associated with {move} depends on retaining the recovery opportunity through the intervening move.
- `v5.tactical.delay-recapture.analytical.p4-001` · `primary` · **unapproved**: {move} postpones the recapture in the demonstrated sequence; the material accounting depends on the later play.
- `v5.tactical.delay-recapture.analytical.p4-002` · `continuation` · **unapproved**: In the delayed recapture sequence with {move} and {reply}, {payoff}.

### uninterested

- `v5.tactical.delay-recapture.uninterested.001` · `primary` · **unapproved**: Recapture delayed by {move}.
- `v5.tactical.delay-recapture.uninterested.002` · `primary` · **unapproved**: {move} first, recapture later.
- `v5.tactical.delay-recapture.uninterested.003` · `primary` · **unapproved**: The line with {move} takes back later.
- `v5.tactical.delay-recapture.uninterested.004` · `continuation` · **unapproved**: {move} delays the recapture; if {reply}, {payoff}.
- `v5.tactical.delay-recapture.uninterested.005` · `secondary` · **unapproved**: {move} delays the exchange too.
- `v5.tactical.delay-recapture.uninterested.p4-001` · `primary` · **unapproved**: {move}. Recapture delayed.
- `v5.tactical.delay-recapture.uninterested.p4-002` · `continuation` · **unapproved**: {move}, if {reply}: {payoff}.

### uninterested-but-interested

- `v5.tactical.delay-recapture.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has put the recapture on hold.
- `v5.tactical.delay-recapture.uninterested-but-interested.002` · `primary` · **unapproved**: Apparently the exchange can wait; {move} has something else to do first.
- `v5.tactical.delay-recapture.uninterested-but-interested.003` · `primary` · **unapproved**: {move} takes the scenic route back to the capture, in this line at least.
- `v5.tactical.delay-recapture.uninterested-but-interested.004` · `continuation` · **unapproved**: The rescheduled exchange after {move} makes sense in the line with {reply}: {payoff}.
- `v5.tactical.delay-recapture.uninterested-but-interested.005` · `primary` · **unapproved**: Apparently the recapture can wait until {move} has had its turn.
- `v5.tactical.delay-recapture.uninterested-but-interested.006` · `secondary` · **unapproved**: The exchange has been rescheduled around {move}.
- `v5.tactical.delay-recapture.uninterested-but-interested.p4-001` · `primary` · **unapproved**: The recapture has an appointment later; {move} comes first in this line.
- `v5.tactical.delay-recapture.uninterested-but-interested.p4-002` · `continuation` · **unapproved**: The intervening move {move} is worth following through. If {reply}, {payoff}.

## tactical.break-pin (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.break-pin.enthusiastic.p4-001` · `primary` · **unapproved**: Nice defensive detail in {move}: the piece is no longer held by that absolute pin.
- `v5.tactical.break-pin.enthusiastic.p4-002` · `primary` · **unapproved**: The useful change with {move} is not an attack but the removal of a constraint.
- `v5.tactical.break-pin.enthusiastic.p4-003` · `secondary` · **unapproved**: With {move}, the pinned piece has one less legal restriction to contend with.
- `v5.tactical.break-pin.enthusiastic.p4-004` · `consequence` · **unapproved**: After {move}, check what new legal options are available. A lifted pin is an opportunity, not a guaranteed win.
- `v5.tactical.break-pin.enthusiastic.p4-005` · `primary` · **unapproved**: Look at the precise reason the pin disappears with {move}: {tacticalDetail}
- `v5.tactical.break-pin.enthusiastic.p4-006` · `primary` · **unapproved**: Nice release with {move}: the earlier absolute pin no longer restricts the piece.

### analytical

- `v5.tactical.break-pin.analytical.p4-001` · `primary` · **unapproved**: {move} removes the absolute pin, restoring freedom from that particular king-line restriction.
- `v5.tactical.break-pin.analytical.p4-002` · `primary` · **unapproved**: The restriction imposed by the pin is removed by {move}.
- `v5.tactical.break-pin.analytical.p4-003` · `secondary` · **unapproved**: {move} changes the king-line relationship; other restrictions still need to be checked.
- `v5.tactical.break-pin.analytical.p4-004` · `consequence` · **unapproved**: The lifted pin after {move} does not establish that every subsequent move of the piece is safe.
- `v5.tactical.break-pin.analytical.p4-005` · `primary` · **unapproved**: The legal change produced by {move}: {tacticalDetail}

### uninterested

- `v5.tactical.break-pin.uninterested.p4-001` · `primary` · **unapproved**: {move} breaks the pin.
- `v5.tactical.break-pin.uninterested.p4-002` · `primary` · **unapproved**: Pin lifted with {move}.
- `v5.tactical.break-pin.uninterested.p4-003` · `secondary` · **unapproved**: {move}: that restriction is gone.
- `v5.tactical.break-pin.uninterested.p4-004` · `consequence` · **unapproved**: {move} frees it from the pin, not every threat.
- `v5.tactical.break-pin.uninterested.p4-005` · `primary` · **unapproved**: {move}: {tacticalDetail}

### uninterested-but-interested

- `v5.tactical.break-pin.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move} has finally released the pinned piece from that particular duty.
- `v5.tactical.break-pin.uninterested-but-interested.p4-002` · `primary` · **unapproved**: A move that changes what another piece is allowed to do. That's {move}.
- `v5.tactical.break-pin.uninterested-but-interested.p4-003` · `secondary` · **unapproved**: At least the pin is no longer on the list of problems after {move}.
- `v5.tactical.break-pin.uninterested-but-interested.p4-004` · `consequence` · **unapproved**: The pin is gone with {move}; the rest of the board has not agreed to cooperate yet.
- `v5.tactical.break-pin.uninterested-but-interested.p4-005` · `primary` · **unapproved**: The interesting thing about {move} is the restriction it removes. {tacticalDetail}

## tactical.interposition (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.interposition.enthusiastic.p4-001` · `primary` · **unapproved**: Good defensive idea: {move} puts a piece across the checking line.
- `v5.tactical.interposition.enthusiastic.p4-002` · `secondary` · **unapproved**: Notice how {move} deals with the check without needing to capture the checker.
- `v5.tactical.interposition.enthusiastic.p4-003` · `consequence` · **unapproved**: The immediate check is answered by {move}. Now the new position deserves its own assessment.
- `v5.tactical.interposition.enthusiastic.p4-004` · `primary` · **unapproved**: Here's exactly what {move} changes on the checking line: {tacticalDetail}
- `v5.tactical.interposition.enthusiastic.p4-005` · `secondary` · **unapproved**: With {move}, watch the squares between the attacker and king: that is where the defence works.

### analytical

- `v5.tactical.interposition.analytical.p4-001` · `primary` · **unapproved**: {move} answers the line check by interposing a piece.
- `v5.tactical.interposition.analytical.p4-002` · `secondary` · **unapproved**: With {move}, the ray to the king is obstructed rather than the checking piece being captured.
- `v5.tactical.interposition.analytical.p4-003` · `consequence` · **unapproved**: {move} resolves the immediate check; the safety of the interposed piece is a separate question.
- `v5.tactical.interposition.analytical.p4-004` · `primary` · **unapproved**: The interposition with {move} has this legal effect: {tacticalDetail}
- `v5.tactical.interposition.analytical.p4-005` · `secondary` · **unapproved**: The relevant relationship after {move} is the interrupted ray, not the distance travelled by the interposing piece.

### uninterested

- `v5.tactical.interposition.uninterested.p4-001` · `primary` · **unapproved**: {move} blocks the check.
- `v5.tactical.interposition.uninterested.p4-002` · `secondary` · **unapproved**: {move}: block, not capture.
- `v5.tactical.interposition.uninterested.p4-003` · `consequence` · **unapproved**: Check answered by {move}.
- `v5.tactical.interposition.uninterested.p4-004` · `primary` · **unapproved**: {move}. {tacticalDetail}
- `v5.tactical.interposition.uninterested.p4-005` · `secondary` · **unapproved**: {move} interrupts the ray.

### uninterested-but-interested

- `v5.tactical.interposition.uninterested-but-interested.p4-001` · `primary` · **unapproved**: The checking line has acquired an obstruction with {move}.
- `v5.tactical.interposition.uninterested-but-interested.p4-002` · `secondary` · **unapproved**: {move} leaves the checker on the board but interrupts its conversation with the king.
- `v5.tactical.interposition.uninterested-but-interested.p4-003` · `consequence` · **unapproved**: The emergency is dealt with by {move}. That is not a promise of a comfortable position.
- `v5.tactical.interposition.uninterested-but-interested.p4-004` · `primary` · **unapproved**: The geometry matters more than the drama of the check. {move}: {tacticalDetail}
- `v5.tactical.interposition.uninterested-but-interested.p4-005` · `secondary` · **unapproved**: No need to move the king when {move} can put something in the way.
- `v5.tactical.interposition.uninterested-but-interested.p4-006` · `primary` · **unapproved**: A piece has arrived at precisely the inconvenient point on the checking line with {move}.

## tactical.decoy (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.tactical.decoy.enthusiastic.p4-001` · `primary` · **unapproved**: The clever idea behind {move} is revealed by the answer: the opponent's piece can be drawn onto a different square.
- `v5.tactical.decoy.enthusiastic.p4-002` · `continuation` · **unapproved**: If {reply} follows {move}, look for the change in the defender's position before evaluating the next move.
- `v5.tactical.decoy.enthusiastic.p4-003` · `consequence` · **unapproved**: Here's the reward in that branch: if {reply} follows {move}, {payoff}.
- `v5.tactical.decoy.enthusiastic.p4-004` · `continuation` · **unapproved**: If {reply} is played after {move}, watch {payoffSquare} when {payoffMove} follows.
- `v5.tactical.decoy.enthusiastic.p4-005` · `secondary` · **unapproved**: In the decoy started by {move}, keep an eye on {defender}: its location matters to the follow-up.
- `v5.tactical.decoy.enthusiastic.p4-006` · `primary` · **unapproved**: This is why the decoy in {move} is worth following: {tacticalDetail}

### analytical

- `v5.tactical.decoy.analytical.p4-001` · `primary` · **unapproved**: {move} is a decoy in the identified line; the changed location of an opposing piece enables the follow-up.
- `v5.tactical.decoy.analytical.p4-002` · `continuation` · **unapproved**: In the branch {move} {reply}, the decoy changes the location of the relevant opposing piece.
- `v5.tactical.decoy.analytical.p4-003` · `consequence` · **unapproved**: Conditional on {reply} after {move}: {payoff}.
- `v5.tactical.decoy.analytical.p4-004` · `continuation` · **unapproved**: The decoy line {move} {reply} permits the illustrated {payoffMove}, with the consequence on {payoffSquare}.
- `v5.tactical.decoy.analytical.p4-005` · `secondary` · **unapproved**: The defensive role of {defender} is relevant to the decoy branch beginning with {move}.
- `v5.tactical.decoy.analytical.p4-006` · `primary` · **unapproved**: The causal sequence for {move}: {tacticalDetail}

### uninterested

- `v5.tactical.decoy.uninterested.p4-001` · `primary` · **unapproved**: {move} sets up a decoy.
- `v5.tactical.decoy.uninterested.p4-002` · `continuation` · **unapproved**: {move}, then {reply}: the decoy line.
- `v5.tactical.decoy.uninterested.p4-003` · `consequence` · **unapproved**: {move}, if {reply}: {payoff}.
- `v5.tactical.decoy.uninterested.p4-004` · `continuation` · **unapproved**: {move}; if {reply}, {payoffMove} on {payoffSquare}.
- `v5.tactical.decoy.uninterested.p4-005` · `secondary` · **unapproved**: {move}: watch {defender}.
- `v5.tactical.decoy.uninterested.p4-006` · `primary` · **unapproved**: {move}. {tacticalDetail}

### uninterested-but-interested

- `v5.tactical.decoy.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move} makes more sense once we see where the opposing piece ends up.
- `v5.tactical.decoy.uninterested-but-interested.p4-002` · `continuation` · **unapproved**: The point of {move} starts to appear if the answer is {reply}.
- `v5.tactical.decoy.uninterested-but-interested.p4-003` · `consequence` · **unapproved**: The invitation in {move} has a catch. After {reply}, {payoff}.
- `v5.tactical.decoy.uninterested-but-interested.p4-004` · `continuation` · **unapproved**: The first move is {move}, but after {reply} the business on {payoffSquare} comes with {payoffMove}.
- `v5.tactical.decoy.uninterested-but-interested.p4-005` · `secondary` · **unapproved**: The piece with a rather important appointment is {defender}, in the line starting with {move}.
- `v5.tactical.decoy.uninterested-but-interested.p4-006` · `primary` · **unapproved**: The move {move} has a second act. {tacticalDetail}

## tactical.double-attack (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.partial-pin (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.exploit-pin (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.line-opening (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.line-closing (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.line-clearance (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.disrupt-coordination (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.induce-exchange (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.counterattack (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.forcing-exchange (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.tempo (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.tactical-retreat (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.move-order (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.forcing-chain (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.capture-elsewhere (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.pawn-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.knight-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.bishop-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.rook-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.queen-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.exchange-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.exposed-other-piece-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.accepted-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.declined-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.unsound-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.mating-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.recovery-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.desperado (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.mate-threat-fork (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.promotion-threat-fork (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.windmill (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.king-distraction (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.multi-piece-sacrifice (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.positional-compensation-sacrifice (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.perpetual-sacrifice (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.stalemate-sacrifice (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.promotion-sacrifice (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.shield-sacrifice (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## tactical.stronger-quiet-threat (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## mate.checkmate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.checkmate.enthusiastic.001` · `primary` · **unapproved**: And {move} is checkmate! The king has no legal answer to the check.
- `v5.mate.checkmate.enthusiastic.002` · `primary` · **unapproved**: That finishes it: {move} leaves no legal escape, capture or block.
- `v5.mate.checkmate.enthusiastic.003` · `closing` · **unapproved**: And there it is! {move}. Checkmate.
- `v5.mate.checkmate.enthusiastic.004` · `closing` · **unapproved**: {move}. The king's itinerary is officially empty.
- `v5.mate.checkmate.enthusiastic.005` · `primary` · **unapproved**: That's the finish: after {move}, no legal move can save the king.
- `v5.mate.checkmate.enthusiastic.006` · `closing` · **unapproved**: Well finished with {move}. There is no reply left on the board.

### analytical

- `v5.mate.checkmate.analytical.001` · `primary` · **unapproved**: {move} delivers checkmate; the checked side has no legal reply.
- `v5.mate.checkmate.analytical.002` · `primary` · **unapproved**: The position following {move} is terminal because check cannot be resolved.
- `v5.mate.checkmate.analytical.003` · `primary` · **unapproved**: The check from {move} cannot be blocked, captured or escaped legally.
- `v5.mate.checkmate.analytical.004` · `closing` · **unapproved**: The game terminates on {move}; checkmate takes precedence over further play.

### uninterested

- `v5.mate.checkmate.uninterested.001` · `primary` · **unapproved**: Checkmate. {move}.
- `v5.mate.checkmate.uninterested.002` · `primary` · **unapproved**: {move} ends the game.
- `v5.mate.checkmate.uninterested.003` · `primary` · **unapproved**: {move}. Checkmate.
- `v5.mate.checkmate.uninterested.004` · `closing` · **unapproved**: Finished by {move}.

### uninterested-but-interested

- `v5.mate.checkmate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}, and the king is officially out of options.
- `v5.mate.checkmate.uninterested-but-interested.002` · `primary` · **unapproved**: That's it! {move} closes the board for business.
- `v5.mate.checkmate.uninterested-but-interested.003` · `primary` · **unapproved**: {move} has left the king with no further business to conduct.
- `v5.mate.checkmate.uninterested-but-interested.004` · `closing` · **unapproved**: And {move} brings proceedings to a very definite close.

## mate.back-rank-mate (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.back-rank-mate.enthusiastic.001` · `primary` · **unapproved**: {move} delivers back-rank mate! The king is confined to its home rank.
- `v5.mate.back-rank-mate.enthusiastic.002` · `primary` · **unapproved**: See why {move} works: the king has no escape from the back rank.
- `v5.mate.back-rank-mate.enthusiastic.003` · `primary` · **unapproved**: The king is trapped on its home rank; {move} exploits that lack of escape.
- `v5.mate.back-rank-mate.enthusiastic.004` · `consequence` · **unapproved**: The escape problem is decisive in {move}: the king cannot get off the rank or neutralise the check.

### analytical

- `v5.mate.back-rank-mate.analytical.001` · `primary` · **unapproved**: {move} mates along the back rank with all king exits unavailable.
- `v5.mate.back-rank-mate.analytical.002` · `primary` · **unapproved**: The home-rank confinement makes {move} a terminal check, not merely a rank threat.
- `v5.mate.back-rank-mate.analytical.003` · `primary` · **unapproved**: The home-rank check {move} leaves no legal evasion, the defining back-rank finish.
- `v5.mate.back-rank-mate.analytical.004` · `consequence` · **unapproved**: With {move}, the confined king has no legal response to the rank attack.

### uninterested

- `v5.mate.back-rank-mate.uninterested.001` · `primary` · **unapproved**: Back-rank mate: {move}.
- `v5.mate.back-rank-mate.uninterested.002` · `primary` · **unapproved**: No exit after {move}.
- `v5.mate.back-rank-mate.uninterested.003` · `closing` · **unapproved**: {move}. Back-rank mate.
- `v5.mate.back-rank-mate.uninterested.004` · `consequence` · **unapproved**: {move}; no escape from the back rank.

### uninterested-but-interested

- `v5.mate.back-rank-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}: the back rank has turned into a dead end.
- `v5.mate.back-rank-mate.uninterested-but-interested.002` · `primary` · **unapproved**: The king's escape routes are closed. {move} is checkmate.
- `v5.mate.back-rank-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The king's home rank has turned into a rather final address after {move}.
- `v5.mate.back-rank-mate.uninterested-but-interested.004` · `consequence` · **unapproved**: It turns out the king cannot simply move out after {move}.

## mate.smothered-mate (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.smothered-mate.enthusiastic.001` · `primary` · **unapproved**: What a pattern! {move} is knight mate with the king boxed in by its own pieces.
- `v5.mate.smothered-mate.enthusiastic.002` · `primary` · **unapproved**: The king's own pieces occupy its escape squares, and {move} delivers smothered mate.
- `v5.mate.smothered-mate.enthusiastic.003` · `primary` · **unapproved**: What a finish! The knight gives mate with {move} while the king's own pieces block its exits.
- `v5.mate.smothered-mate.enthusiastic.004` · `consequence` · **unapproved**: The knight’s check in {move} cannot be blocked, and the king has nowhere legal to go.

### analytical

- `v5.mate.smothered-mate.analytical.001` · `primary` · **unapproved**: {move} is a knight checkmate in which friendly pieces confine the defending king.
- `v5.mate.smothered-mate.analytical.002` · `primary` · **unapproved**: The confinement by the king's own side prevents any evasion of {move}.
- `v5.mate.smothered-mate.analytical.003` · `primary` · **unapproved**: The knight check {move} mates because friendly material confines the king and no legal reply exists.
- `v5.mate.smothered-mate.analytical.004` · `consequence` · **unapproved**: The confinement and unanswerable knight check make {move} terminal.

### uninterested

- `v5.mate.smothered-mate.uninterested.001` · `primary` · **unapproved**: Smothered mate with {move}.
- `v5.mate.smothered-mate.uninterested.002` · `primary` · **unapproved**: {move}. Boxed in.
- `v5.mate.smothered-mate.uninterested.003` · `consequence` · **unapproved**: {move}. Own pieces block escape.

### uninterested-but-interested

- `v5.mate.smothered-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}! The king's own entourage has become the problem.
- `v5.mate.smothered-mate.uninterested-but-interested.002` · `primary` · **unapproved**: The knight delivers the final notice with {move}; the king's team has blocked the exits.
- `v5.mate.smothered-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The king's own entourage has made {move} rather awkward. Smothered mate.
- `v5.mate.smothered-mate.uninterested-but-interested.004` · `consequence` · **unapproved**: After {move}, the king's company is doing more harm than good.

## mate.underpromotion-mate (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.underpromotion-mate.enthusiastic.001` · `primary` · **unapproved**: {move} is checkmate by underpromotion! A memorable finish without promoting to a queen.
- `v5.mate.underpromotion-mate.enthusiastic.002` · `primary` · **unapproved**: Lovely rare ending: the newly promoted non-queen piece in {move} helps deliver mate.
- `v5.mate.underpromotion-mate.enthusiastic.003` · `primary` · **unapproved**: A different promotion piece does the job beautifully: {move} ends in mate.
- `v5.mate.underpromotion-mate.enthusiastic.004` · `closing` · **unapproved**: A memorable finish with {move}, and an actual mate rather than just a promotion threat.

### analytical

- `v5.mate.underpromotion-mate.analytical.001` · `primary` · **unapproved**: {move} is a non-queen promotion and leaves a checkmated position.
- `v5.mate.underpromotion-mate.analytical.002` · `primary` · **unapproved**: The underpromotion {move} terminates the game by checkmate.
- `v5.mate.underpromotion-mate.analytical.003` · `primary` · **unapproved**: The non-queen piece selected in {move} delivers checkmate.
- `v5.mate.underpromotion-mate.analytical.004` · `closing` · **unapproved**: The terminal result after {move} confirms the underpromotion mate.

### uninterested

- `v5.mate.underpromotion-mate.uninterested.001` · `primary` · **unapproved**: Underpromotion mate: {move}.
- `v5.mate.underpromotion-mate.uninterested.002` · `primary` · **unapproved**: {move}. No queen required.
- `v5.mate.underpromotion-mate.uninterested.003` · `primary` · **unapproved**: {move}: underpromotion mate.
- `v5.mate.underpromotion-mate.uninterested.004` · `closing` · **unapproved**: Mate by {move}.

### uninterested-but-interested

- `v5.mate.underpromotion-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}! The pawn skipped the queen appointment and ended the game anyway.
- `v5.mate.underpromotion-mate.uninterested-but-interested.002` · `primary` · **unapproved**: An underpromotion and checkmate in one move: {move}. That's a collector's item.
- `v5.mate.underpromotion-mate.uninterested-but-interested.003` · `primary` · **unapproved**: A queen was not required for this particular finale. {move} does nicely.
- `v5.mate.underpromotion-mate.uninterested-but-interested.004` · `closing` · **unapproved**: An unconventional promotion and a very conventional ending: {move} is mate.

## mate.engine-mate (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.engine-mate.enthusiastic.001` · `primary` · **unapproved**: The analysis finds a mating sequence with {move}. Follow the suggested line to see the idea.
- `v5.mate.engine-mate.enthusiastic.002` · `primary` · **unapproved**: With {move}, the search reports mate; the displayed continuation shows one way it can unfold.
- `v5.mate.engine-mate.enthusiastic.003` · `primary` · **unapproved**: The analysis finds mate through {move}; follow the suggested line to see how the king is confined.
- `v5.mate.engine-mate.enthusiastic.004` · `consequence` · **unapproved**: If the line beginning with {move} is followed, the engine finds a mating finish. The game itself may take another course.

### analytical

- `v5.mate.engine-mate.analytical.001` · `primary` · **unapproved**: The engine's same-position analysis identifies a mating route with {move}. This is a forecast, not a recorded finish.
- `v5.mate.engine-mate.analytical.002` · `primary` · **unapproved**: {move} belongs to an engine-supported mating line; the illustrated continuation is not the game history.
- `v5.mate.engine-mate.analytical.003` · `primary` · **unapproved**: {move} belongs to an engine mating line, rather than a completed game ending.
- `v5.mate.engine-mate.analytical.004` · `consequence` · **unapproved**: The mate forecast associated with {move} is distinct from an observed terminal board.

### uninterested

- `v5.mate.engine-mate.uninterested.001` · `primary` · **unapproved**: Mate found in analysis with {move}.
- `v5.mate.engine-mate.uninterested.002` · `primary` · **unapproved**: {move}: a mating line, not mate on the board yet.
- `v5.mate.engine-mate.uninterested.003` · `primary` · **unapproved**: Mate line with {move}.
- `v5.mate.engine-mate.uninterested.004` · `consequence` · **unapproved**: {move}: forecast mate, not game over.

### uninterested-but-interested

- `v5.mate.engine-mate.uninterested-but-interested.001` · `primary` · **unapproved**: The search has found a route to mate with {move}. The ending hasn't happened just because the analysis found it.
- `v5.mate.engine-mate.uninterested-but-interested.002` · `primary` · **unapproved**: {move} is on a rather ominous itinerary according to the engine. Still a variation, though.
- `v5.mate.engine-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The analysis has found a rather grim future for the king after {move}. It hasn't happened yet.
- `v5.mate.engine-mate.uninterested-but-interested.004` · `consequence` · **unapproved**: There is a predicted finish after {move}, not yet a final curtain.

## mate.mate-allowed (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.mate-allowed.enthusiastic.001` · `primary` · **unapproved**: {move} permits a mating sequence for the opponent. Look for the defence that was available earlier.
- `v5.mate.mate-allowed.enthusiastic.002` · `primary` · **unapproved**: The urgent issue after {move} is the opponent's engine-supported route to mate.
- `v5.mate.mate-allowed.enthusiastic.003` · `primary` · **unapproved**: The serious problem with {move} is that the other side now has a mating route in the analysis.
- `v5.mate.mate-allowed.enthusiastic.004` · `consequence` · **unapproved**: After {move}, look at the mating line rather than simply counting material.

### analytical

- `v5.mate.mate-allowed.analytical.001` · `primary` · **unapproved**: The position following {move} admits an engine-supported mating sequence for the opposing side.
- `v5.mate.mate-allowed.analytical.002` · `primary` · **unapproved**: {move} changes the position to one in which the opposing side has a mating route according to the comparison.
- `v5.mate.mate-allowed.analytical.003` · `primary` · **unapproved**: The mating score for the opposing side arises after {move}; the illustrated line explains the danger.
- `v5.mate.mate-allowed.analytical.004` · `consequence` · **unapproved**: The relevant deterioration after {move} is the newly available opposing mating sequence.

### uninterested

- `v5.mate.mate-allowed.uninterested.001` · `primary` · **unapproved**: Mate allowed by {move}.
- `v5.mate.mate-allowed.uninterested.002` · `primary` · **unapproved**: {move} concedes a mating line.
- `v5.mate.mate-allowed.uninterested.003` · `primary` · **unapproved**: {move} allows mate in analysis.
- `v5.mate.mate-allowed.uninterested.004` · `consequence` · **unapproved**: Mate threat after {move}.

### uninterested-but-interested

- `v5.mate.mate-allowed.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has opened the door to mate. That's a fairly urgent problem.
- `v5.mate.mate-allowed.uninterested-but-interested.002` · `primary` · **unapproved**: The opponent has a mating route after {move}; this is not the time for quiet improvement.
- `v5.mate.mate-allowed.uninterested-but-interested.003` · `primary` · **unapproved**: The king's prospects have taken a rather alarming turn after {move}.
- `v5.mate.mate-allowed.uninterested-but-interested.004` · `consequence` · **unapproved**: Material is not the main concern after {move}; the king has a more pressing problem.

## mate.mate-missed (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.mate-missed.enthusiastic.001` · `primary` · **unapproved**: A mating chance was available, but {move} lets it go. Study the alternative before moving on.
- `v5.mate.mate-missed.enthusiastic.002` · `primary` · **unapproved**: The important lesson in {move} is the mating opportunity it fails to preserve, not simply the grade.
- `v5.mate.mate-missed.enthusiastic.003` · `primary` · **unapproved**: A mating opportunity was available, but {move} lets it pass in the comparison.
- `v5.mate.mate-missed.enthusiastic.004` · `consequence` · **unapproved**: The loss of the mating route after {move} does not alone tell us whether the game is still winning.

### analytical

- `v5.mate.mate-missed.analytical.001` · `primary` · **unapproved**: {move} fails to retain the mating outcome found in the preferred comparison.
- `v5.mate.mate-missed.analytical.002` · `primary` · **unapproved**: The alternative has a mate score in the analysis; the line following {move} loses that mating opportunity.
- `v5.mate.mate-missed.analytical.003` · `primary` · **unapproved**: The mating outcome in the preferred line is not retained by {move}.
- `v5.mate.mate-missed.analytical.004` · `consequence` · **unapproved**: After {move}, reassess the position independently of the missed mating line.

### uninterested

- `v5.mate.mate-missed.uninterested.001` · `primary` · **unapproved**: Mate missed with {move}.
- `v5.mate.mate-missed.uninterested.002` · `primary` · **unapproved**: {move} drops the mating chance.
- `v5.mate.mate-missed.uninterested.003` · `primary` · **unapproved**: {move} misses mate.
- `v5.mate.mate-missed.uninterested.004` · `consequence` · **unapproved**: Mate missed, result not decided: {move}.

### uninterested-but-interested

- `v5.mate.mate-missed.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has left a mating route on the table. That was the moment to check the alternatives.
- `v5.mate.mate-missed.uninterested-but-interested.002` · `primary` · **unapproved**: Mate was on the menu; {move} ordered something else.
- `v5.mate.mate-missed.uninterested-but-interested.003` · `primary` · **unapproved**: There was a finish available. {move} has elected to prolong the occasion.
- `v5.mate.mate-missed.uninterested-but-interested.004` · `consequence` · **unapproved**: The quick ending has disappeared after {move}; the rest is still to be played.

## mate.mate-avoided (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.mate-avoided.enthusiastic.001` · `primary` · **unapproved**: {move} takes the previously available mating route away. Good defensive resource!
- `v5.mate.mate-avoided.enthusiastic.002` · `primary` · **unapproved**: Notice how the mating danger changes with {move}; avoiding mate is not the same as securing a draw.
- `v5.mate.mate-avoided.enthusiastic.003` · `primary` · **unapproved**: Good defensive resource: {move} gets out of the mating line identified in the comparison.
- `v5.mate.mate-avoided.enthusiastic.004` · `consequence` · **unapproved**: Escaping that mating line with {move} is important, but check what position remains.

### analytical

- `v5.mate.mate-avoided.analytical.001` · `primary` · **unapproved**: {move} avoids the identified mating outcome in the comparison.
- `v5.mate.mate-avoided.analytical.002` · `primary` · **unapproved**: The earlier mating route is no longer supported following {move}; this alone does not establish equality.
- `v5.mate.mate-avoided.analytical.003` · `primary` · **unapproved**: {move} removes the previously identified mating outcome from the analysed position.
- `v5.mate.mate-avoided.analytical.004` · `consequence` · **unapproved**: The absence of the earlier mating result after {move} does not establish a draw.

### uninterested

- `v5.mate.mate-avoided.uninterested.001` · `primary` · **unapproved**: Mate avoided with {move}.
- `v5.mate.mate-avoided.uninterested.002` · `primary` · **unapproved**: {move} takes away that mating route.
- `v5.mate.mate-avoided.uninterested.003` · `primary` · **unapproved**: Mate avoided by {move}.
- `v5.mate.mate-avoided.uninterested.004` · `consequence` · **unapproved**: {move} avoids that mate, not necessarily defeat.

### uninterested-but-interested

- `v5.mate.mate-avoided.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has taken mate off the immediate agenda. That's a useful change.
- `v5.mate.mate-avoided.uninterested-but-interested.002` · `primary` · **unapproved**: The mating line has been interrupted by {move}. The game still has work left.
- `v5.mate.mate-avoided.uninterested-but-interested.003` · `primary` · **unapproved**: The king has earned a reprieve with {move}. I wasn't certain we'd get one.
- `v5.mate.mate-avoided.uninterested-but-interested.004` · `consequence` · **unapproved**: After {move}, the king has more time. That is not the same as a favourable position.

## mate.ladder-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.ladder-mate.enthusiastic.001` · `primary` · **unapproved**: {move} completes a ladder mate! The cooperating lines leave the king nowhere to go.
- `v5.mate.ladder-mate.enthusiastic.002` · `primary` · **unapproved**: The final step is {move}. One line confines the king while the other delivers mate.
- `v5.mate.ladder-mate.enthusiastic.003` · `primary` · **unapproved**: {move} finishes the ladder. The long-range pieces have cut off the king's lines in turn.
- `v5.mate.ladder-mate.enthusiastic.004` · `primary` · **unapproved**: The two lines work together in {move}: one gives check while the other shuts off the way back in.
- `v5.mate.ladder-mate.enthusiastic.005` · `consequence` · **unapproved**: The partner piece closes the inward route, which is why {move} is mate rather than merely check.

### analytical

- `v5.mate.ladder-mate.analytical.001` · `primary` · **unapproved**: {move} completes the ladder-mate geometry: one attacking line checks while the adjacent line denies escape.
- `v5.mate.ladder-mate.analytical.002` · `primary` · **unapproved**: The terminal position after {move} verifies the coordinated line restriction of a ladder mate.
- `v5.mate.ladder-mate.analytical.003` · `primary` · **unapproved**: {move} completes mate by complementary checking and escape-controlling lines.
- `v5.mate.ladder-mate.analytical.004` · `consequence` · **unapproved**: Escape-line control makes the checking move {move} terminal.

### uninterested

- `v5.mate.ladder-mate.uninterested.001` · `primary` · **unapproved**: Ladder mate with {move}.
- `v5.mate.ladder-mate.uninterested.002` · `primary` · **unapproved**: {move}. The ladder is complete.
- `v5.mate.ladder-mate.uninterested.003` · `primary` · **unapproved**: Ladder mate: {move}.
- `v5.mate.ladder-mate.uninterested.004` · `consequence` · **unapproved**: {move}; inward escape covered.

### uninterested-but-interested

- `v5.mate.ladder-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}: the king has reached the wrong end of the ladder.
- `v5.mate.ladder-mate.uninterested-but-interested.002` · `primary` · **unapproved**: The two lines have finished their work. {move} is ladder mate.
- `v5.mate.ladder-mate.uninterested-but-interested.003` · `primary` · **unapproved**: {move} completes a remarkably organised closing procedure. Ladder mate!
- `v5.mate.ladder-mate.uninterested-but-interested.004` · `primary` · **unapproved**: The king has reached the end of the ladder with {move}, without a route back down.
- `v5.mate.ladder-mate.uninterested-but-interested.005` · `consequence` · **unapproved**: The supporting line has removed the king's last bit of room after {move}.

## mate.arabian-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.arabian-mate.enthusiastic.001` · `primary` · **unapproved**: Rook and knight work beautifully together here. {move} completes the Arabian mate.
- `v5.mate.arabian-mate.enthusiastic.002` · `primary` · **unapproved**: The knight covers the crucial escapes and supports the rook's mating position. {move} finishes it!
- `v5.mate.arabian-mate.enthusiastic.003` · `primary` · **unapproved**: A rook and knight make a lovely team in {move}: the knight covers the corner escape squares.
- `v5.mate.arabian-mate.enthusiastic.004` · `consequence` · **unapproved**: The knight's supporting squares are what make the rook check in {move} decisive.

### analytical

- `v5.mate.arabian-mate.analytical.001` · `primary` · **unapproved**: {move} completes an Arabian mate with the rook's check and the knight's supporting control.
- `v5.mate.arabian-mate.analytical.002` · `primary` · **unapproved**: The mating geometry after {move} combines rook and knight against a cornered king.
- `v5.mate.arabian-mate.analytical.003` · `primary` · **unapproved**: {move} delivers Arabian mate with rook and knight against the corner king.
- `v5.mate.arabian-mate.analytical.004` · `primary` · **unapproved**: In the Arabian pattern after {move}, the rook checks while the knight controls the relevant corner exits.
- `v5.mate.arabian-mate.analytical.005` · `consequence` · **unapproved**: The combination of rook contact and knight-controlled exits yields mate after {move}.

### uninterested

- `v5.mate.arabian-mate.uninterested.001` · `primary` · **unapproved**: Arabian mate: {move}.
- `v5.mate.arabian-mate.uninterested.002` · `primary` · **unapproved**: Rook and knight finish with {move}.
- `v5.mate.arabian-mate.uninterested.003` · `consequence` · **unapproved**: {move}; knight covers the exits.

### uninterested-but-interested

- `v5.mate.arabian-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}: rook and knight, a surprisingly efficient closing committee.
- `v5.mate.arabian-mate.uninterested-but-interested.002` · `primary` · **unapproved**: The king is out of options after {move}. Arabian mate.
- `v5.mate.arabian-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The rook delivers the message in {move}; the knight makes sure the king cannot leave.
- `v5.mate.arabian-mate.uninterested-but-interested.004` · `consequence` · **unapproved**: The knight has done the less visible half of the work in {move}.

## mate.anastasia-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.anastasia-mate.enthusiastic.001` · `primary` · **unapproved**: {move} completes Anastasia's mate! The knight and the king's own confinement make the rook's line decisive.
- `v5.mate.anastasia-mate.enthusiastic.002` · `primary` · **unapproved**: Watch the escape squares: the knight's coverage and the blocked exit let {move} finish the game.
- `v5.mate.anastasia-mate.enthusiastic.003` · `primary` · **unapproved**: The rook, knight and blocked escape cooperate in {move} to make Anastasia's mate.
- `v5.mate.anastasia-mate.enthusiastic.004` · `consequence` · **unapproved**: Notice why {move} works: the checking line and the knight leave no way round the edge restriction.

### analytical

- `v5.mate.anastasia-mate.analytical.001` · `primary` · **unapproved**: Anastasia's mate after {move} combines rook check, knight control and an obstructed escape.
- `v5.mate.anastasia-mate.analytical.002` · `primary` · **unapproved**: {move} is the terminal check in the Anastasia pattern, with the king confined near the edge.
- `v5.mate.anastasia-mate.analytical.003` · `primary` · **unapproved**: Anastasia's mate with {move}: the rook checks while the knight controls escapes and friendly material restricts the king.
- `v5.mate.anastasia-mate.analytical.004` · `primary` · **unapproved**: {move} checks with the rook while knight control and obstruction eliminate king escapes.
- `v5.mate.anastasia-mate.analytical.005` · `consequence` · **unapproved**: The escape restriction in the Anastasia pattern makes {move} terminal.

### uninterested

- `v5.mate.anastasia-mate.uninterested.001` · `primary` · **unapproved**: Anastasia's mate with {move}.
- `v5.mate.anastasia-mate.uninterested.002` · `primary` · **unapproved**: {move}. Knight control and rook check.
- `v5.mate.anastasia-mate.uninterested.003` · `primary` · **unapproved**: Anastasia's mate: {move}.
- `v5.mate.anastasia-mate.uninterested.004` · `consequence` · **unapproved**: {move}; exits covered or blocked.

### uninterested-but-interested

- `v5.mate.anastasia-mate.uninterested-but-interested.001` · `primary` · **unapproved**: The king's escape plan has a knight-shaped flaw. {move} completes Anastasia's mate.
- `v5.mate.anastasia-mate.uninterested-but-interested.002` · `primary` · **unapproved**: {move}: a rook, a knight and an extremely unhelpful blocked exit.
- `v5.mate.anastasia-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The king finds the edge, the knight and an obstruction all against it after {move}.
- `v5.mate.anastasia-mate.uninterested-but-interested.004` · `consequence` · **unapproved**: That is a fairly complete set of obstacles after {move}.

## mate.boden-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.boden-mate.enthusiastic.001` · `primary` · **unapproved**: Two bishops, crossing diagonals and no escape! {move} completes Boden's mate.
- `v5.mate.boden-mate.enthusiastic.002` · `primary` · **unapproved**: The bishops' diagonal coverage and the king's own blocked squares come together with {move}.
- `v5.mate.boden-mate.enthusiastic.003` · `primary` · **unapproved**: {move} finishes Boden's mate. The bishops cross their diagonals, with the king's own material blocking exits.
- `v5.mate.boden-mate.enthusiastic.004` · `primary` · **unapproved**: The crossing bishop lines are the stars of {move}; the king cannot escape their combined coverage.
- `v5.mate.boden-mate.enthusiastic.005` · `consequence` · **unapproved**: One bishop's escape-square control helps the other finish with {move}.

### analytical

- `v5.mate.boden-mate.analytical.001` · `primary` · **unapproved**: {move} completes Boden's mate through the identified intersecting bishop geometry and obstructed exits.
- `v5.mate.boden-mate.analytical.002` · `primary` · **unapproved**: The terminal position after {move} confirms that the bishops' crossing attacks confine and mate the king.
- `v5.mate.boden-mate.analytical.003` · `primary` · **unapproved**: {move} completes Boden's mate through intersecting bishop lines and blocked escape squares.
- `v5.mate.boden-mate.analytical.004` · `consequence` · **unapproved**: Complementary diagonal control denies legal evasion of {move}.

### uninterested

- `v5.mate.boden-mate.uninterested.001` · `primary` · **unapproved**: Boden's mate: {move}.
- `v5.mate.boden-mate.uninterested.002` · `primary` · **unapproved**: Crossing bishops finish with {move}.
- `v5.mate.boden-mate.uninterested.003` · `primary` · **unapproved**: Boden's mate with {move}.
- `v5.mate.boden-mate.uninterested.004` · `consequence` · **unapproved**: {move}; both diagonals matter.

### uninterested-but-interested

- `v5.mate.boden-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}: the bishops have turned the diagonals into an exit-free junction.
- `v5.mate.boden-mate.uninterested-but-interested.002` · `primary` · **unapproved**: Boden's mate with {move}. The king's own pieces haven't helped.
- `v5.mate.boden-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The bishops have arranged a crossing of lines at the king's expense with {move}.
- `v5.mate.boden-mate.uninterested-but-interested.004` · `consequence` · **unapproved**: The second bishop in the finish after {move} is not merely a spectator.

## mate.epaulette-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.epaulette-mate.enthusiastic.001` · `primary` · **unapproved**: The king's neighbouring pieces block its escape while {move} delivers the epaulette mate.
- `v5.mate.epaulette-mate.enthusiastic.002` · `primary` · **unapproved**: {move} completes a lovely example of how a king's own pieces can help confine it.
- `v5.mate.epaulette-mate.enthusiastic.003` · `primary` · **unapproved**: The king's own pieces block both flanks in {move}, giving us an epaulette mate.
- `v5.mate.epaulette-mate.enthusiastic.004` · `consequence` · **unapproved**: With the lateral squares obstructed, the king cannot escape the check of {move}.

### analytical

- `v5.mate.epaulette-mate.analytical.001` · `primary` · **unapproved**: {move} gives epaulette mate, with friendly pieces obstructing the king's lateral exits.
- `v5.mate.epaulette-mate.analytical.002` · `primary` · **unapproved**: The terminal geometry after {move} confirms the flank obstructions characteristic of an epaulette mate.
- `v5.mate.epaulette-mate.analytical.003` · `primary` · **unapproved**: {move} is mate with friendly flank blockers eliminating lateral escape.
- `v5.mate.epaulette-mate.analytical.004` · `consequence` · **unapproved**: Friendly flank obstruction contributes to the terminal result of {move}.

### uninterested

- `v5.mate.epaulette-mate.uninterested.001` · `primary` · **unapproved**: Epaulette mate with {move}.
- `v5.mate.epaulette-mate.uninterested.002` · `primary` · **unapproved**: {move}. The king's flanks are blocked.
- `v5.mate.epaulette-mate.uninterested.003` · `primary` · **unapproved**: Epaulette mate: {move}.
- `v5.mate.epaulette-mate.uninterested.004` · `consequence` · **unapproved**: {move}; flanks blocked.

### uninterested-but-interested

- `v5.mate.epaulette-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}: the king's own entourage has blocked the exits.
- `v5.mate.epaulette-mate.uninterested-but-interested.002` · `primary` · **unapproved**: Epaulette mate after {move}. Those neighbouring pieces are not doing security any favours.
- `v5.mate.epaulette-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The king has company on both sides and nowhere to go after {move}.
- `v5.mate.epaulette-mate.uninterested-but-interested.004` · `consequence` · **unapproved**: The neighbours are not doing the king any favours in {move}.

## mate.dovetail-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.dovetail-mate.enthusiastic.001` · `primary` · **unapproved**: {move} finishes the dovetail mate. Notice the pair of diagonally placed obstructions around the king.
- `v5.mate.dovetail-mate.enthusiastic.002` · `primary` · **unapproved**: The queen's close-range check and the blocked exits fit together perfectly with {move}.
- `v5.mate.dovetail-mate.enthusiastic.003` · `primary` · **unapproved**: The protected queen checks close to the king in {move}, with its reverse diagonal escapes blocked.
- `v5.mate.dovetail-mate.enthusiastic.004` · `consequence` · **unapproved**: The king cannot take the protected queen or use the blocked escape squares after {move}.

### analytical

- `v5.mate.dovetail-mate.analytical.001` · `primary` · **unapproved**: {move} completes the identified dovetail geometry, with the queen checking and two adjacent diagonal escapes obstructed.
- `v5.mate.dovetail-mate.analytical.002` · `primary` · **unapproved**: The terminal position after {move} satisfies the dovetail pattern; the remaining king moves are unavailable.
- `v5.mate.dovetail-mate.analytical.003` · `primary` · **unapproved**: Dovetail mate after {move}: the adjacent diagonal queen check and two friendly obstructions restrict the king.
- `v5.mate.dovetail-mate.analytical.004` · `primary` · **unapproved**: The queen's protection and the two diagonal obstructions complete the dovetail pattern after {move}.
- `v5.mate.dovetail-mate.analytical.005` · `consequence` · **unapproved**: Queen protection and restricted king exits are essential to the terminal geometry of {move}.

### uninterested

- `v5.mate.dovetail-mate.uninterested.001` · `primary` · **unapproved**: Dovetail mate: {move}.
- `v5.mate.dovetail-mate.uninterested.002` · `primary` · **unapproved**: Queen and blocked exits. {move} ends it.
- `v5.mate.dovetail-mate.uninterested.003` · `consequence` · **unapproved**: {move}; protected queen, blocked exits.

### uninterested-but-interested

- `v5.mate.dovetail-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}: the king has managed to find a very inconvenient arrangement of neighbours.
- `v5.mate.dovetail-mate.uninterested-but-interested.002` · `primary` · **unapproved**: Dovetail mate with {move}. The queen handles the rest of the exits.
- `v5.mate.dovetail-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The queen has moved in rather close with {move}, and the exits behind the king are blocked.
- `v5.mate.dovetail-mate.uninterested-but-interested.004` · `consequence` · **unapproved**: After {move}, neither removing the visitor nor leaving the room is an option.

## mate.scholar-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.scholar-mate.enthusiastic.001` · `primary` · **unapproved**: {move} completes Scholar's mate! The queen and bishop converge on the vulnerable pawn square in the recorded opening.
- `v5.mate.scholar-mate.enthusiastic.002` · `primary` · **unapproved**: The opening sequence ends with {move}; notice how bishop support makes the queen's attack decisive.
- `v5.mate.scholar-mate.enthusiastic.003` · `primary` · **unapproved**: Scholar's mate with {move}! The queen and bishop combine against the vulnerable f-pawn square.
- `v5.mate.scholar-mate.enthusiastic.004` · `primary` · **unapproved**: The queen and bishop combine against the vulnerable opening f-square, ending the sequence with {move}.
- `v5.mate.scholar-mate.enthusiastic.005` · `closing` · **unapproved**: That's Scholar's mate with {move}; a useful reminder to watch the early queen-and-bishop attack.

### analytical

- `v5.mate.scholar-mate.analytical.001` · `primary` · **unapproved**: {move} completes the identified Scholar's mate sequence, combining queen and bishop against the vulnerable f-pawn square.
- `v5.mate.scholar-mate.analytical.002` · `primary` · **unapproved**: The recorded opening and terminal geometry identify {move} as Scholar's mate rather than a generic early queen attack.
- `v5.mate.scholar-mate.analytical.003` · `primary` · **unapproved**: The opening history and coordinated attack on the f-pawn square identify Scholar's mate at {move}.
- `v5.mate.scholar-mate.analytical.004` · `closing` · **unapproved**: The recorded opening sequence terminates in Scholar's mate at {move}.

### uninterested

- `v5.mate.scholar-mate.uninterested.001` · `primary` · **unapproved**: Scholar's mate: {move}.
- `v5.mate.scholar-mate.uninterested.002` · `primary` · **unapproved**: {move}. Queen and bishop end the opening early.
- `v5.mate.scholar-mate.uninterested.003` · `closing` · **unapproved**: Early mate with {move}.

### uninterested-but-interested

- `v5.mate.scholar-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}: the opening has barely unpacked and the king is already mated.
- `v5.mate.scholar-mate.uninterested-but-interested.002` · `primary` · **unapproved**: Scholar's mate with {move}. A familiar lesson in defending the vulnerable f-pawn square.
- `v5.mate.scholar-mate.uninterested-but-interested.003` · `primary` · **unapproved**: {move}. Scholar's mate! The opening has filed for early termination.
- `v5.mate.scholar-mate.uninterested-but-interested.004` · `primary` · **unapproved**: The opening has barely begun and {move} has already brought the lesson to an end.
- `v5.mate.scholar-mate.uninterested-but-interested.005` · `closing` · **unapproved**: A very short syllabus, concluding at {move}.

## mate.legal-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.legal-mate.enthusiastic.001` · `primary` · **unapproved**: The queen offer was accepted, and the minor pieces deliver mate with {move}! That's the recorded Legal's mate pattern.
- `v5.mate.legal-mate.enthusiastic.002` · `primary` · **unapproved**: Look at the bishop and knights rather than the lost queen: {move} completes the actual combination.
- `v5.mate.legal-mate.enthusiastic.003` · `primary` · **unapproved**: After the queen offer was taken, the minor pieces finish the combination with {move}. Lovely coordination!
- `v5.mate.legal-mate.enthusiastic.004` · `closing` · **unapproved**: The final move {move} makes the point of the queen offer clear in the played sequence.

### analytical

- `v5.mate.legal-mate.analytical.001` · `primary` · **unapproved**: The recorded queen capture and bishop-knight combination culminate in Legal's mate with {move}.
- `v5.mate.legal-mate.analytical.002` · `primary` · **unapproved**: {move} completes the identified Legal's mate sequence following acceptance of the queen offer.
- `v5.mate.legal-mate.analytical.003` · `primary` · **unapproved**: The accepted queen offer and bishop-knight coordination establish Legal's mate at {move}.
- `v5.mate.legal-mate.analytical.004` · `closing` · **unapproved**: {move} completes the opening-specific Legal's mate sequence after the queen capture.

### uninterested

- `v5.mate.legal-mate.uninterested.001` · `primary` · **unapproved**: Legal's mate: {move}. Queen offer accepted.
- `v5.mate.legal-mate.uninterested.002` · `primary` · **unapproved**: {move}. The minor pieces finish it.
- `v5.mate.legal-mate.uninterested.003` · `primary` · **unapproved**: Legal's mate: {move}.
- `v5.mate.legal-mate.uninterested.004` · `closing` · **unapproved**: {move}; the offer led to mate.

### uninterested-but-interested

- `v5.mate.legal-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}: the queen was taken, but the bishop and knights had the final word.
- `v5.mate.legal-mate.uninterested-but-interested.002` · `primary` · **unapproved**: Legal's mate with {move}. A very expensive queen capture in hindsight.
- `v5.mate.legal-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The queen has gone, but the minor pieces have taken charge of the ending with {move}.
- `v5.mate.legal-mate.uninterested-but-interested.004` · `closing` · **unapproved**: That queen capture looked rather less profitable by the time {move} arrived.

## mate.opera-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.opera-mate.enthusiastic.001` · `primary` · **unapproved**: {move} completes the recorded Opera mate! Rook and bishop coordination is the finishing detail.
- `v5.mate.opera-mate.enthusiastic.002` · `primary` · **unapproved**: The combination reaches its verified conclusion with {move}; the mating rook and bishop work together on the final board.
- `v5.mate.opera-mate.enthusiastic.003` · `primary` · **unapproved**: The rook and bishop complete the famous Opera pattern with {move}, following the queen offer in the played line.
- `v5.mate.opera-mate.enthusiastic.004` · `closing` · **unapproved**: What a coordinated finish with {move}; the preceding offer and bishop support are essential to it.

### analytical

- `v5.mate.opera-mate.analytical.001` · `primary` · **unapproved**: {move} completes the recorded Opera mate sequence with the defining rook-bishop geometry.
- `v5.mate.opera-mate.analytical.002` · `primary` · **unapproved**: The terminal position and recorded continuation identify {move} as Opera mate, not merely an analogous rook check.
- `v5.mate.opera-mate.analytical.003` · `primary` · **unapproved**: The accepted queen offer and rook-bishop terminal geometry identify the Opera finish at {move}.
- `v5.mate.opera-mate.analytical.004` · `closing` · **unapproved**: The Opera sequence ends with {move}, not simply an isolated rook check.

### uninterested

- `v5.mate.opera-mate.uninterested.001` · `primary` · **unapproved**: Opera mate: {move}.
- `v5.mate.opera-mate.uninterested.002` · `primary` · **unapproved**: {move}. Rook and bishop finish the sequence.
- `v5.mate.opera-mate.uninterested.003` · `closing` · **unapproved**: {move} ends the Opera sequence.

### uninterested-but-interested

- `v5.mate.opera-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}: the rook gets the closing act and the bishop handles support.
- `v5.mate.opera-mate.uninterested-but-interested.002` · `primary` · **unapproved**: Opera mate with {move}. That's a convincing finale.
- `v5.mate.opera-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The queen has left the stage and {move} gives the rook and bishop the final scene.
- `v5.mate.opera-mate.uninterested-but-interested.004` · `closing` · **unapproved**: A suitably theatrical finish at {move}.

## mate.greco-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.greco-mate.enthusiastic.p4-001` · `primary` · **unapproved**: Lovely Greco mate with {move}! Notice the division of labour between the line attack and the bishop's control of escape squares.
- `v5.mate.greco-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: There is no reply to {move} in this completed Greco cage, whether by capture, block or king move.
- `v5.mate.greco-mate.enthusiastic.p4-003` · `closing` · **unapproved**: Remember the Greco shape after {move}: the important squares are those the king cannot use.
- `v5.mate.greco-mate.enthusiastic.p4-004` · `primary` · **unapproved**: The Greco finish {move} is a good example of teamwork. Follow the checking role of {attacker} and the rest of the cage.

### analytical

- `v5.mate.greco-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes a Greco mating cage: the line attack and bishop coverage leave no legal escape.
- `v5.mate.greco-mate.analytical.p4-002` · `consequence` · **unapproved**: The verified Greco mate at {move} has no legal response.
- `v5.mate.greco-mate.analytical.p4-003` · `closing` · **unapproved**: The instructional point of the Greco finish at {move} is the coverage of escape squares, not simply the checking move.
- `v5.mate.greco-mate.analytical.p4-004` · `primary` · **unapproved**: In the Greco finish {move}, {attacker} supplies the identified check; the complete cage establishes mate.

### uninterested

- `v5.mate.greco-mate.uninterested.p4-001` · `primary` · **unapproved**: Greco mate. {move}.
- `v5.mate.greco-mate.uninterested.p4-002` · `consequence` · **unapproved**: No way out after {move}. Greco mate.
- `v5.mate.greco-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Greco pattern complete.
- `v5.mate.greco-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}; check from {attacker}.

### uninterested-but-interested

- `v5.mate.greco-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move} finishes the Greco pattern. The bishop has done more than its share of the work.
- `v5.mate.greco-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The Greco cage closes with {move}; there is no last-minute exit.
- `v5.mate.greco-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The lesson from {move}: the squares around the king matter as much as the check itself.
- `v5.mate.greco-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {attacker} provides the final check in the Greco finish {move}, with no useful escape left over.

## mate.morphy-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.morphy-mate.enthusiastic.p4-001` · `primary` · **unapproved**: A beautiful Morphy mate at {move}: the bishop's diagonal and the rook's restriction work together.
- `v5.mate.morphy-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: The diagonal check at {move} is decisive because the rest of the cage leaves no legal defence.
- `v5.mate.morphy-mate.enthusiastic.p4-003` · `closing` · **unapproved**: To recognise Morphy's mate again, study the rook's restriction in the position after {move}, not just the bishop check.
- `v5.mate.morphy-mate.enthusiastic.p4-004` · `primary` · **unapproved**: See how {attacker} delivers the final check with {move}, while the rest of the Morphy cage does the supporting work.
- `v5.mate.morphy-mate.enthusiastic.p4-005` · `closing` · **unapproved**: Watch the rook and bishop work together in the finish with {move}.

### analytical

- `v5.mate.morphy-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes the Morphy cage, in which bishop and rook coverage complement one another.
- `v5.mate.morphy-mate.analytical.p4-002` · `consequence` · **unapproved**: The completed Morphy pattern at {move} excludes escape, capture and interposition.
- `v5.mate.morphy-mate.analytical.p4-003` · `closing` · **unapproved**: The final position after {move} illustrates the complementary control characteristic of Morphy's mate.
- `v5.mate.morphy-mate.analytical.p4-004` · `primary` · **unapproved**: {attacker} is the checking piece in the completed Morphy pattern at {move}.

### uninterested

- `v5.mate.morphy-mate.uninterested.p4-001` · `primary` · **unapproved**: Morphy mate with {move}.
- `v5.mate.morphy-mate.uninterested.p4-002` · `consequence` · **unapproved**: {move}. No defence to the mate.
- `v5.mate.morphy-mate.uninterested.p4-003` · `closing` · **unapproved**: Study the cage after {move}.
- `v5.mate.morphy-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}: {attacker} checks. Mate.

### uninterested-but-interested

- `v5.mate.morphy-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move}. The bishop and rook have arranged a very unwelcoming corner.
- `v5.mate.morphy-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The bishop gives the final word with {move}; the rook has taken away the alternatives.
- `v5.mate.morphy-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The check gets the credit at {move}. The rook deserves a mention too.
- `v5.mate.morphy-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: The Morphy finish at {move} puts {attacker} in the spotlight. The supporting geometry makes it final.

## mate.swallows-tail-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.swallows-tail-mate.enthusiastic.p4-001` · `primary` · **unapproved**: There's the swallow's-tail mate with {move}! The queen's attack and the king's obstructed escape squares form the distinctive shape.
- `v5.mate.swallows-tail-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: After {move}, the king cannot escape through the squares that give the pattern its name.
- `v5.mate.swallows-tail-mate.enthusiastic.p4-003` · `closing` · **unapproved**: The useful visual cue in {move} is the relation between the queen, king and obstructed diagonal escapes.
- `v5.mate.swallows-tail-mate.enthusiastic.p4-004` · `primary` · **unapproved**: Look at the final check from {attacker} with {move}; the other pieces close off the escape route.

### analytical

- `v5.mate.swallows-tail-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes the swallow's-tail pattern: the queen checks at close range while the defender's own pieces obstruct diagonal escapes.
- `v5.mate.swallows-tail-mate.analytical.p4-002` · `consequence` · **unapproved**: The completed cage after {move} leaves no legal reply; the tail-shaped obstruction is part of the proof.
- `v5.mate.swallows-tail-mate.analytical.p4-003` · `closing` · **unapproved**: Recognise the swallow's-tail configuration after {move} by the cage rather than by the presence of a queen alone.
- `v5.mate.swallows-tail-mate.analytical.p4-004` · `primary` · **unapproved**: The checker in the verified swallow's-tail finish at {move} is {attacker}.

### uninterested

- `v5.mate.swallows-tail-mate.uninterested.p4-001` · `primary` · **unapproved**: Swallow's-tail mate, {move}.
- `v5.mate.swallows-tail-mate.uninterested.p4-002` · `consequence` · **unapproved**: No escape after {move}.
- `v5.mate.swallows-tail-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Look at the blocked diagonals.
- `v5.mate.swallows-tail-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}, check by {attacker}.

### uninterested-but-interested

- `v5.mate.swallows-tail-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move}. A swallow's tail, with the defending pieces doing a remarkably effective job of blocking their own king.
- `v5.mate.swallows-tail-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The tail shape is not merely decorative. {move} is mate.
- `v5.mate.swallows-tail-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The board after {move} is a lesson in why having pieces nearby is not always useful.
- `v5.mate.swallows-tail-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {attacker} has the final say with {move}; the defending pieces are in all the wrong places.

## mate.hook-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.hook-mate.enthusiastic.p4-001` · `primary` · **unapproved**: A neat hook mate with {move}: the rook's check, the knight and pawn fit together perfectly.
- `v5.mate.hook-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: After {move}, the king has no legal escape from the hook-shaped cage.
- `v5.mate.hook-mate.enthusiastic.p4-003` · `closing` · **unapproved**: Study the supporting knight and pawn after {move}. A rook check alone would not establish this pattern.
- `v5.mate.hook-mate.enthusiastic.p4-004` · `primary` · **unapproved**: The check from {attacker} in {move} is the last piece of the hook pattern.

### analytical

- `v5.mate.hook-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes the hook pattern through coordinated rook, knight and pawn control.
- `v5.mate.hook-mate.analytical.p4-002` · `consequence` · **unapproved**: The completed hook mate at {move} has no legal defensive reply.
- `v5.mate.hook-mate.analytical.p4-003` · `closing` · **unapproved**: The hook finish at {move} is defined by the supporting control as well as the check.
- `v5.mate.hook-mate.analytical.p4-004` · `primary` · **unapproved**: In the verified hook mate at {move}, {attacker} supplies the checking role.

### uninterested

- `v5.mate.hook-mate.uninterested.p4-001` · `primary` · **unapproved**: Hook mate. {move}.
- `v5.mate.hook-mate.uninterested.p4-002` · `consequence` · **unapproved**: {move}. Hook closed.
- `v5.mate.hook-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Check the supporting pieces.
- `v5.mate.hook-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}: {attacker}. Hook mate.

### uninterested-but-interested

- `v5.mate.hook-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move} closes the hook. The rook gets the check; the smaller pieces do the awkward work.
- `v5.mate.hook-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The hook has caught the king with {move}; no legal way out remains.
- `v5.mate.hook-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The rook may be the headline at {move}, but the knight and pawn make the story work.
- `v5.mate.hook-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {attacker} finishes the job with {move}; the hook was a team effort.
- `v5.mate.hook-mate.uninterested-but-interested.p4-005` · `closing` · **unapproved**: The pawn has made a rather important contribution to the finish with {move}.

## mate.damiano-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.damiano-mate.enthusiastic.p4-001` · `primary` · **unapproved**: A lovely Damiano finish with {move}: the pawn supports the queen close to the king.
- `v5.mate.damiano-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: The supported queen is decisive at {move}; no legal reply breaks the mating cage.
- `v5.mate.damiano-mate.enthusiastic.p4-003` · `closing` · **unapproved**: Remember the pawn's support in the position after {move}; proximity to the king is not enough on its own.
- `v5.mate.damiano-mate.enthusiastic.p4-004` · `primary` · **unapproved**: With {move}, {attacker} gives the final check in a completed Damiano cage.

### analytical

- `v5.mate.damiano-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes Damiano's mate, with pawn support for the queen in the final cage.
- `v5.mate.damiano-mate.analytical.p4-002` · `consequence` · **unapproved**: After {move}, the queen cannot be removed by a legal defence and the king cannot escape.
- `v5.mate.damiano-mate.analytical.p4-003` · `closing` · **unapproved**: The queen-pawn relationship after {move} is the teaching feature of Damiano's pattern.
- `v5.mate.damiano-mate.analytical.p4-004` · `primary` · **unapproved**: The checking role in Damiano's mate at {move} belongs to {attacker}.

### uninterested

- `v5.mate.damiano-mate.uninterested.p4-001` · `primary` · **unapproved**: Damiano mate with {move}.
- `v5.mate.damiano-mate.uninterested.p4-002` · `consequence` · **unapproved**: {move}. No defence.
- `v5.mate.damiano-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Notice the pawn support.
- `v5.mate.damiano-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}: {attacker} checks.

### uninterested-but-interested

- `v5.mate.damiano-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move}. A pawn makes a very good bodyguard for the queen in this Damiano finish.
- `v5.mate.damiano-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The queen stays exactly where the defender would rather it weren't. {move} is mate.
- `v5.mate.damiano-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The pawn earns its place in the picture after {move}; it is not just scenery.
- `v5.mate.damiano-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {attacker} has delivered the check with {move}, and the pawn makes the position particularly unpleasant.

## mate.lolli-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.lolli-mate.enthusiastic.p4-001` · `primary` · **unapproved**: A Lolli mate with {move}! The queen and supporting advanced pawn have made a compact mating cage.
- `v5.mate.lolli-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: The king's remaining squares are covered or blocked after {move}; the Lolli cage is complete.
- `v5.mate.lolli-mate.enthusiastic.p4-003` · `closing` · **unapproved**: Look back at the pawn-queen relationship after {move}; it is the recognisable feature of the finish.
- `v5.mate.lolli-mate.enthusiastic.p4-004` · `primary` · **unapproved**: The decisive check in this Lolli cage comes from {attacker} with {move}.

### analytical

- `v5.mate.lolli-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes the Lolli pattern through the queen's close check and pawn support.
- `v5.mate.lolli-mate.analytical.p4-002` · `consequence` · **unapproved**: There is no legal response to the completed Lolli mate at {move}.
- `v5.mate.lolli-mate.analytical.p4-003` · `closing` · **unapproved**: The final position after {move} illustrates how the supported queen closes the Lolli cage.
- `v5.mate.lolli-mate.analytical.p4-004` · `primary` · **unapproved**: At {move}, {attacker} gives the verified check in the Lolli pattern.

### uninterested

- `v5.mate.lolli-mate.uninterested.p4-001` · `primary` · **unapproved**: Lolli mate. {move}.
- `v5.mate.lolli-mate.uninterested.p4-002` · `consequence` · **unapproved**: No reply to {move}.
- `v5.mate.lolli-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Queen and pawn.
- `v5.mate.lolli-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}, from {attacker}. Mate.

### uninterested-but-interested

- `v5.mate.lolli-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move} is Lolli's mate. The advanced pawn has helped make the queen very difficult to evict.
- `v5.mate.lolli-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: {move} leaves nothing to negotiate. Lolli mate.
- `v5.mate.lolli-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The advanced pawn is rather more important than its material value suggests in the finish at {move}.
- `v5.mate.lolli-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {attacker} finishes with {move}; a good case for giving the pawn some credit.

## mate.suffocation-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.suffocation-mate.enthusiastic.p4-001` · `primary` · **unapproved**: A suffocation mate at {move}: the knight checks while the bishop helps take away escape squares around the trapped king.
- `v5.mate.suffocation-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: The knight's check at {move} cannot be blocked, and the completed cage leaves no other legal answer.
- `v5.mate.suffocation-mate.enthusiastic.p4-003` · `closing` · **unapproved**: The important feature after {move} is the bishop's coverage, not merely the knight's check.
- `v5.mate.suffocation-mate.enthusiastic.p4-004` · `primary` · **unapproved**: See the final check from {attacker} with {move}; the surrounding cage makes the difference.

### analytical

- `v5.mate.suffocation-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes the suffocation pattern through knight check, bishop control and obstructed escapes.
- `v5.mate.suffocation-mate.analytical.p4-002` · `consequence` · **unapproved**: The verified suffocation cage after {move} excludes a legal capture or escape.
- `v5.mate.suffocation-mate.analytical.p4-003` · `closing` · **unapproved**: In the suffocation finish at {move}, the supporting bishop distinguishes the mating geometry from a knight check alone.
- `v5.mate.suffocation-mate.analytical.p4-004` · `primary` · **unapproved**: {attacker} checks in the completed suffocation pattern at {move}.

### uninterested

- `v5.mate.suffocation-mate.uninterested.p4-001` · `primary` · **unapproved**: Suffocation mate, {move}.
- `v5.mate.suffocation-mate.uninterested.p4-002` · `consequence` · **unapproved**: {move}. Knight mate.
- `v5.mate.suffocation-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Bishop support matters.
- `v5.mate.suffocation-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}: {attacker} checks.

### uninterested-but-interested

- `v5.mate.suffocation-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move}. Between the bishop and the pieces around the king, there is hardly room to breathe on that board.
- `v5.mate.suffocation-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: No interposition against that knight, and no other defence after {move}.
- `v5.mate.suffocation-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The knight has the final move at {move}, but the bishop has been busy closing the exits.
- `v5.mate.suffocation-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: The last check belongs to {attacker} with {move}; the rest of the cage handles the escape squares.

## mate.two-bishop-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.two-bishop-mate.enthusiastic.p4-001` · `primary` · **unapproved**: Beautiful coordination at {move}: the two bishops and king finish the narrow bare-king cage.
- `v5.mate.two-bishop-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: The different-coloured diagonals and king coverage leave no legal reply to {move}.
- `v5.mate.two-bishop-mate.enthusiastic.p4-003` · `closing` · **unapproved**: Study the final cage after {move}: it is coordinated control, not simply the possession of two bishops.
- `v5.mate.two-bishop-mate.enthusiastic.p4-004` · `primary` · **unapproved**: The last check from {attacker} with {move} is supported by the other bishop and king.

### analytical

- `v5.mate.two-bishop-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes the two-bishop mate against the bare king, with complementary diagonal and king control.
- `v5.mate.two-bishop-mate.analytical.p4-002` · `consequence` · **unapproved**: The completed two-bishop cage at {move} excludes every legal escape of the lone king.
- `v5.mate.two-bishop-mate.analytical.p4-003` · `closing` · **unapproved**: The ending at {move} demonstrates the final mating geometry, not the general technique for forcing it from an arbitrary position.
- `v5.mate.two-bishop-mate.analytical.p4-004` · `primary` · **unapproved**: {attacker} provides the check at {move} in the verified two-bishop bare-king finish.

### uninterested

- `v5.mate.two-bishop-mate.uninterested.p4-001` · `primary` · **unapproved**: Two-bishop mate, {move}.
- `v5.mate.two-bishop-mate.uninterested.p4-002` · `consequence` · **unapproved**: {move}. Lone king mated.
- `v5.mate.two-bishop-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Final cage only.
- `v5.mate.two-bishop-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}: {attacker}. Mate.

### uninterested-but-interested

- `v5.mate.two-bishop-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move}. Two bishops and a king are quite enough in this bare-king ending.
- `v5.mate.two-bishop-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The bare king has run out of squares with {move}; the bishops have covered their respective colours.
- `v5.mate.two-bishop-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The bishops have done the job at {move}. Owning two bishops was only the start of the problem.
- `v5.mate.two-bishop-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {attacker} gets the final word with {move}; the other bishop and king have not been idle.

## mate.bishop-knight-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.bishop-knight-mate.enthusiastic.p4-001` · `primary` · **unapproved**: A satisfying bishop-and-knight mate at {move}! Their different movement patterns work together with the king.
- `v5.mate.bishop-knight-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: After {move}, the different escape-square controls come together: no legal defence remains.
- `v5.mate.bishop-knight-mate.enthusiastic.p4-003` · `closing` · **unapproved**: Notice the final geometry after {move}; identifying the cage is different from proving a route to it from earlier positions.
- `v5.mate.bishop-knight-mate.enthusiastic.p4-004` · `primary` · **unapproved**: With {move}, {attacker} delivers the decisive check in the coordinated minor-piece cage.

### analytical

- `v5.mate.bishop-knight-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes the bishop-knight cage, with complementary minor-piece and king control.
- `v5.mate.bishop-knight-mate.analytical.p4-002` · `consequence` · **unapproved**: The completed bishop-knight mating geometry at {move} excludes all legal replies.
- `v5.mate.bishop-knight-mate.analytical.p4-003` · `closing` · **unapproved**: The pattern at {move} establishes this finish, not a general claim that the preceding endgame was forced.
- `v5.mate.bishop-knight-mate.analytical.p4-004` · `primary` · **unapproved**: {attacker} supplies the checking role in the verified bishop-knight mate at {move}.

### uninterested

- `v5.mate.bishop-knight-mate.uninterested.p4-001` · `primary` · **unapproved**: Bishop-and-knight mate, {move}.
- `v5.mate.bishop-knight-mate.uninterested.p4-002` · `consequence` · **unapproved**: {move}. No escape.
- `v5.mate.bishop-knight-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Cage complete.
- `v5.mate.bishop-knight-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}, check by {attacker}.

### uninterested-but-interested

- `v5.mate.bishop-knight-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move}. The bishop and knight have managed to agree on a final arrangement.
- `v5.mate.bishop-knight-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The last escape has gone with {move}. Not bad for two minor pieces.
- `v5.mate.bishop-knight-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: {move} shows the destination, not necessarily how easy the journey was.
- `v5.mate.bishop-knight-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {attacker} takes the credit at {move}; the other minor piece and king contributed to the cage.

## mate.queen-knight-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.queen-knight-mate.enthusiastic.p4-001` · `primary` · **unapproved**: A lovely queen-and-knight finish with {move}: the knight's unusual reach complements the queen's control.
- `v5.mate.queen-knight-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: The combination of queen and knight control leaves no legal reply after {move}.
- `v5.mate.queen-knight-mate.enthusiastic.p4-003` · `closing` · **unapproved**: Remember the supporting knight in the position after {move}; the check itself tells only part of the story.
- `v5.mate.queen-knight-mate.enthusiastic.p4-004` · `primary` · **unapproved**: The last check comes from {attacker} with {move}; the other piece supplies complementary control.

### analytical

- `v5.mate.queen-knight-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes the queen-knight cage; the knight controls squares the queen cannot cover alone in that configuration.
- `v5.mate.queen-knight-mate.analytical.p4-002` · `consequence` · **unapproved**: The verified queen-knight mate at {move} excludes escape, capture and interposition.
- `v5.mate.queen-knight-mate.analytical.p4-003` · `closing` · **unapproved**: The complementary control after {move} is what identifies the pattern, not simply the presence of both pieces.
- `v5.mate.queen-knight-mate.analytical.p4-004` · `primary` · **unapproved**: At {move}, {attacker} is the checker in the verified queen-knight cage.

### uninterested

- `v5.mate.queen-knight-mate.uninterested.p4-001` · `primary` · **unapproved**: Queen-and-knight mate, {move}.
- `v5.mate.queen-knight-mate.uninterested.p4-002` · `consequence` · **unapproved**: {move}. No defence.
- `v5.mate.queen-knight-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Notice the knight.
- `v5.mate.queen-knight-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}: {attacker} checks.

### uninterested-but-interested

- `v5.mate.queen-knight-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move}. The queen has enlisted the one piece that moves quite differently from her.
- `v5.mate.queen-knight-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The queen and knight have finished the argument with {move}.
- `v5.mate.queen-knight-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The queen gets noticed easily. The knight deserves a closer look after {move}.
- `v5.mate.queen-knight-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {attacker} delivers {move}, with the other piece making the escapes rather inconvenient.

## mate.queen-bishop-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.queen-bishop-mate.enthusiastic.p4-001` · `primary` · **unapproved**: A beautifully coordinated queen-and-bishop mate with {move}: the diagonal support and queen's coverage complete the cage.
- `v5.mate.queen-bishop-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: The completed cage after {move} leaves the king no legal response.
- `v5.mate.queen-bishop-mate.enthusiastic.p4-003` · `closing` · **unapproved**: Look at the relationship between the queen and bishop after {move}, rather than treating the queen check as the whole explanation.
- `v5.mate.queen-bishop-mate.enthusiastic.p4-004` · `primary` · **unapproved**: The check from {attacker} with {move} completes the queen-bishop cage.

### analytical

- `v5.mate.queen-bishop-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes the queen-bishop mating geometry, with complementary diagonal and queen control.
- `v5.mate.queen-bishop-mate.analytical.p4-002` · `consequence` · **unapproved**: The queen-bishop coordination at {move} excludes all legal defences.
- `v5.mate.queen-bishop-mate.analytical.p4-003` · `closing` · **unapproved**: The geometry at {move} illustrates the role of the supporting diagonal in the finish.
- `v5.mate.queen-bishop-mate.analytical.p4-004` · `primary` · **unapproved**: {attacker} supplies the identified check in the verified queen-bishop mate at {move}.

### uninterested

- `v5.mate.queen-bishop-mate.uninterested.p4-001` · `primary` · **unapproved**: Queen-and-bishop mate. {move}.
- `v5.mate.queen-bishop-mate.uninterested.p4-002` · `consequence` · **unapproved**: {move}. Mate, no reply.
- `v5.mate.queen-bishop-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Diagonal support.
- `v5.mate.queen-bishop-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}: {attacker}. Mate.

### uninterested-but-interested

- `v5.mate.queen-bishop-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move}. The queen and bishop have made particularly good use of their shared diagonal reach.
- `v5.mate.queen-bishop-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: There is no legal answer to {move}; the diagonal partnership has done its work.
- `v5.mate.queen-bishop-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The bishop might be quieter than the queen, but the board after {move} explains why it matters.
- `v5.mate.queen-bishop-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: The last check is from {attacker} with {move}; this was not a solo performance.

## mate.pawn-mate (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.pawn-mate.enthusiastic.p4-001` · `primary` · **unapproved**: A pawn delivers mate with {move}! Notice how the other pieces cover the king's remaining escapes.
- `v5.mate.pawn-mate.enthusiastic.p4-002` · `consequence` · **unapproved**: After {move}, even the pawn cannot be captured or otherwise answered legally; the cage is complete.
- `v5.mate.pawn-mate.enthusiastic.p4-003` · `closing` · **unapproved**: Remember the surrounding control after {move}; a pawn check alone is not necessarily dangerous, but this one has no answer.
- `v5.mate.pawn-mate.enthusiastic.p4-004` · `primary` · **unapproved**: The decisive check at {move} belongs to {attacker}, with the surrounding pieces completing the cage.
- `v5.mate.pawn-mate.enthusiastic.p4-005` · `primary` · **unapproved**: A pawn delivers the final check with {move}!

### analytical

- `v5.mate.pawn-mate.analytical.p4-001` · `primary` · **unapproved**: {move} completes a pawn-delivered mating cage; supporting control excludes the legal defences.
- `v5.mate.pawn-mate.analytical.p4-002` · `consequence` · **unapproved**: The pawn check at {move} is decisive because no legal capture or king escape remains.
- `v5.mate.pawn-mate.analytical.p4-003` · `closing` · **unapproved**: The instructional feature of the pawn mate at {move} is the coverage of the remaining king squares.
- `v5.mate.pawn-mate.analytical.p4-004` · `primary` · **unapproved**: {attacker} supplies the pawn check in the verified mating position at {move}.

### uninterested

- `v5.mate.pawn-mate.uninterested.p4-001` · `primary` · **unapproved**: Pawn mate, {move}.
- `v5.mate.pawn-mate.uninterested.p4-002` · `consequence` · **unapproved**: {move}. Pawn checkmate.
- `v5.mate.pawn-mate.uninterested.p4-003` · `closing` · **unapproved**: {move}. Look at the cage.
- `v5.mate.pawn-mate.uninterested.p4-004` · `primary` · **unapproved**: {move}, check from {attacker}.

### uninterested-but-interested

- `v5.mate.pawn-mate.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {move}. The least valuable piece has just delivered the most important check.
- `v5.mate.pawn-mate.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The pawn is apparently not accepting objections. {move} is mate.
- `v5.mate.pawn-mate.uninterested-but-interested.p4-003` · `closing` · **unapproved**: The material values are not much help in explaining the final board after {move}.
- `v5.mate.pawn-mate.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {attacker} has the last word with {move}. A rather memorable pawn move.

## mate.fools-mate (legacy)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.fools-mate.enthusiastic.001` · `primary` · **unapproved**: {move} completes Fool's mate! The opening pawn moves left the king's diagonal exposed.
- `v5.mate.fools-mate.enthusiastic.002` · `primary` · **unapproved**: A very short finish: {move} exploits the exposed diagonal for Fool's mate.
- `v5.mate.fools-mate.enthusiastic.003` · `primary` · **unapproved**: A very early diagonal has been exposed, and {move} ends the standard Fool's mate sequence.
- `v5.mate.fools-mate.enthusiastic.004` · `closing` · **unapproved**: Already checkmate with {move}. The exposed diagonal is the key lesson here.

### analytical

- `v5.mate.fools-mate.analytical.001` · `primary` · **unapproved**: {move} delivers Fool's mate from the standard opening sequence.
- `v5.mate.fools-mate.analytical.002` · `primary` · **unapproved**: The king is checkmated by {move} on Black's second turn in the standard Fool's mate pattern.
- `v5.mate.fools-mate.analytical.003` · `primary` · **unapproved**: {move} completes Fool's mate on Black's second move from the standard start.
- `v5.mate.fools-mate.analytical.004` · `closing` · **unapproved**: The standard opening history and terminal board establish Fool's mate at {move}.

### uninterested

- `v5.mate.fools-mate.uninterested.001` · `primary` · **unapproved**: Fool's mate: {move}.
- `v5.mate.fools-mate.uninterested.002` · `primary` · **unapproved**: {move}. Finished in two Black moves.
- `v5.mate.fools-mate.uninterested.003` · `closing` · **unapproved**: Finished on {move}.

### uninterested-but-interested

- `v5.mate.fools-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}, and opening preparation has lasted longer than the game.
- `v5.mate.fools-mate.uninterested-but-interested.002` · `primary` · **unapproved**: Fool's mate with {move}. We barely got the pieces introduced.
- `v5.mate.fools-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The opening ceremony is over, and so is the game after {move}.
- `v5.mate.fools-mate.uninterested-but-interested.004` · `closing` · **unapproved**: We will not be requiring a lengthy endgame review after {move}.

## mate.discovered-mate (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.discovered-mate.enthusiastic.001` · `primary` · **unapproved**: {move} opens a checking line that leaves no legal defence. A discovered mate!
- `v5.mate.discovered-mate.enthusiastic.002` · `primary` · **unapproved**: Look at the piece behind {move}; the uncovered check ends the game.
- `v5.mate.discovered-mate.enthusiastic.003` · `primary` · **unapproved**: The piece moving in {move} uncovers the line that mates the king.
- `v5.mate.discovered-mate.enthusiastic.004` · `consequence` · **unapproved**: The newly opened line cannot be neutralised after {move}, so the discovery ends the game.

### analytical

- `v5.mate.discovered-mate.analytical.001` · `primary` · **unapproved**: {move} delivers discovered checkmate by exposing an attack on the king.
- `v5.mate.discovered-mate.analytical.002` · `primary` · **unapproved**: The newly opened line associated with {move} produces a terminal check.
- `v5.mate.discovered-mate.analytical.003` · `primary` · **unapproved**: The exposed checking line after {move} is terminal, establishing discovered mate.
- `v5.mate.discovered-mate.analytical.004` · `consequence` · **unapproved**: The discovered check from {move} admits no legal evasion.

### uninterested

- `v5.mate.discovered-mate.uninterested.001` · `primary` · **unapproved**: Discovered mate: {move}.
- `v5.mate.discovered-mate.uninterested.002` · `primary` · **unapproved**: {move} opens the final check.
- `v5.mate.discovered-mate.uninterested.003` · `consequence` · **unapproved**: {move}; uncovered line mates.

### uninterested-but-interested

- `v5.mate.discovered-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move} steps aside and the other piece finishes the job.
- `v5.mate.discovered-mate.uninterested-but-interested.002` · `primary` · **unapproved**: That's a discovered mate with {move}. The reveal was rather final.
- `v5.mate.discovered-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The most important attack in {move} comes from behind the moving piece.
- `v5.mate.discovered-mate.uninterested-but-interested.004` · `consequence` · **unapproved**: The line has opened at precisely the wrong moment for the king: {move}.

## mate.en-passant-mate (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.en-passant-mate.enthusiastic.001` · `primary` · **unapproved**: En passant and checkmate with {move}! That's a remarkable legal finish.
- `v5.mate.en-passant-mate.enthusiastic.002` · `primary` · **unapproved**: {move} uses the unusual pawn capture to reach a position with no legal answer to check.
- `v5.mate.en-passant-mate.enthusiastic.003` · `primary` · **unapproved**: An unusual finish: the en passant capture {move} leaves the opposing king checkmated.
- `v5.mate.en-passant-mate.enthusiastic.004` · `closing` · **unapproved**: The special pawn capture {move} ends the game, not just the pawn exchange.

### analytical

- `v5.mate.en-passant-mate.analytical.001` · `primary` · **unapproved**: {move} is an en passant capture that results in checkmate.
- `v5.mate.en-passant-mate.analytical.002` · `primary` · **unapproved**: The terminal position after {move} follows an actual en passant capture.
- `v5.mate.en-passant-mate.analytical.003` · `primary` · **unapproved**: {move} is both an en passant capture and a terminal mating move.
- `v5.mate.en-passant-mate.analytical.004` · `closing` · **unapproved**: The terminal board following the en passant capture {move} establishes mate.

### uninterested

- `v5.mate.en-passant-mate.uninterested.001` · `primary` · **unapproved**: En passant mate: {move}.
- `v5.mate.en-passant-mate.uninterested.002` · `primary` · **unapproved**: {move}. Rare finish.
- `v5.mate.en-passant-mate.uninterested.003` · `closing` · **unapproved**: Mate with {move}.

### uninterested-but-interested

- `v5.mate.en-passant-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}! En passant just became the last move of the game.
- `v5.mate.en-passant-mate.uninterested-but-interested.002` · `primary` · **unapproved**: The pawn capture with {move} has gone well beyond a rules demonstration. Mate.
- `v5.mate.en-passant-mate.uninterested-but-interested.003` · `primary` · **unapproved**: A rather specialised way to end a game. {move} is en passant mate.
- `v5.mate.en-passant-mate.uninterested-but-interested.004` · `closing` · **unapproved**: The pawn capture in {move} has turned into the entire closing ceremony.

## mate.castle-mate (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.castle-mate.enthusiastic.001` · `primary` · **unapproved**: {move} is castling and checkmate! Both pieces relocate in this very unusual finish.
- `v5.mate.castle-mate.enthusiastic.002` · `primary` · **unapproved**: A rare ending: {move} castles into a position where the opposing king is mated.
- `v5.mate.castle-mate.enthusiastic.003` · `primary` · **unapproved**: Castling and checkmate in one move! {move} is the actual finish.
- `v5.mate.castle-mate.enthusiastic.004` · `closing` · **unapproved**: The rook-and-king relocation in {move} ends with the other king unable to reply.

### analytical

- `v5.mate.castle-mate.analytical.001` · `primary` · **unapproved**: {move} is a legal castling move producing checkmate.
- `v5.mate.castle-mate.analytical.002` · `primary` · **unapproved**: The simultaneous king and rook relocation with {move} creates a terminal position.
- `v5.mate.castle-mate.analytical.003` · `primary` · **unapproved**: The legal castling move {move} produces a terminal checked position.
- `v5.mate.castle-mate.analytical.004` · `closing` · **unapproved**: Checkmate follows the legal castle {move}; the game is complete.

### uninterested

- `v5.mate.castle-mate.uninterested.001` · `primary` · **unapproved**: Castling mate: {move}.
- `v5.mate.castle-mate.uninterested.002` · `primary` · **unapproved**: {move}. Castle and mate.
- `v5.mate.castle-mate.uninterested.003` · `primary` · **unapproved**: Castle mate: {move}.
- `v5.mate.castle-mate.uninterested.004` · `closing` · **unapproved**: {move}. Game over.

### uninterested-but-interested

- `v5.mate.castle-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}! Castling normally starts a new chapter; this one ended the book.
- `v5.mate.castle-mate.uninterested-but-interested.002` · `primary` · **unapproved**: The king and rook rearrange themselves with {move}, and the other king is finished.
- `v5.mate.castle-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The king and rook have relocated, and {move} has ended the game in the process.
- `v5.mate.castle-mate.uninterested-but-interested.004` · `closing` · **unapproved**: An unusually efficient piece of housekeeping with {move}.

## mate.mate-converted (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.mate-converted.enthusiastic.001` · `primary` · **unapproved**: {move} completes the previously identified mating sequence. Well finished!
- `v5.mate.mate-converted.enthusiastic.002` · `primary` · **unapproved**: The mating route has now become an actual result with {move}.
- `v5.mate.mate-converted.enthusiastic.003` · `primary` · **unapproved**: The earlier mating idea has reached the board: {move} is checkmate.
- `v5.mate.mate-converted.enthusiastic.004` · `closing` · **unapproved**: Nicely carried through to {move}; the mate is no longer just a suggested line.

### analytical

- `v5.mate.mate-converted.analytical.001` · `primary` · **unapproved**: The analysed mating sequence concludes in checkmate with {move}.
- `v5.mate.mate-converted.analytical.002` · `primary` · **unapproved**: {move} realises the earlier mating opportunity on the final board.
- `v5.mate.mate-converted.analytical.003` · `primary` · **unapproved**: The earlier mating opportunity culminates in actual mate at {move}.
- `v5.mate.mate-converted.analytical.004` · `closing` · **unapproved**: {move} establishes the terminal result of the previously identified mating episode.

### uninterested

- `v5.mate.mate-converted.uninterested.001` · `primary` · **unapproved**: Mate converted: {move}.
- `v5.mate.mate-converted.uninterested.002` · `primary` · **unapproved**: {move} finishes the sequence.
- `v5.mate.mate-converted.uninterested.003` · `primary` · **unapproved**: Mate completed by {move}.
- `v5.mate.mate-converted.uninterested.004` · `closing` · **unapproved**: {move}; mate realised.

### uninterested-but-interested

- `v5.mate.mate-converted.uninterested-but-interested.001` · `primary` · **unapproved**: The mating route is no longer a preview. {move} is the actual finish.
- `v5.mate.mate-converted.uninterested-but-interested.002` · `primary` · **unapproved**: {move}, and the threatened ending finally arrives.
- `v5.mate.mate-converted.uninterested-but-interested.003` · `primary` · **unapproved**: The predicted ending has finally become an ending with {move}.
- `v5.mate.mate-converted.uninterested-but-interested.004` · `closing` · **unapproved**: We can stop discussing what might happen after {move}. It has happened.

## mate.mate-delayed (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.mate.mate-delayed.enthusiastic.001` · `primary` · **unapproved**: Mate remains available after {move}, but the shortest supported route has grown longer.
- `v5.mate.mate-delayed.enthusiastic.002` · `primary` · **unapproved**: {move} keeps the mating outcome, though the comparison finds a quicker way to finish.
- `v5.mate.mate-delayed.enthusiastic.003` · `primary` · **unapproved**: {move} takes the scenic route to checkmate; the supported shortest line was quicker.
- `v5.mate.mate-delayed.enthusiastic.004` · `primary` · **unapproved**: The mate is still there in the analysis after {move}, but the shorter route has been missed.
- `v5.mate.mate-delayed.enthusiastic.005` · `consequence` · **unapproved**: There is no need to confuse a slower mate after {move} with losing the mating opportunity altogether.

### analytical

- `v5.mate.mate-delayed.analytical.001` · `primary` · **unapproved**: The mate distance following {move} increases relative to the shortest supported continuation.
- `v5.mate.mate-delayed.analytical.002` · `primary` · **unapproved**: {move} retains the engine-supported mating outcome but delays it under comparable search evidence.
- `v5.mate.mate-delayed.analytical.003` · `primary` · **unapproved**: Comparable mate scores show a longer mating route after {move}.
- `v5.mate.mate-delayed.analytical.004` · `consequence` · **unapproved**: The longer mate distance associated with {move} still retains the analysed mating outcome.

### uninterested

- `v5.mate.mate-delayed.uninterested.001` · `primary` · **unapproved**: Mate retained, delayed by {move}.
- `v5.mate.mate-delayed.uninterested.002` · `primary` · **unapproved**: {move} takes longer.
- `v5.mate.mate-delayed.uninterested.003` · `primary` · **unapproved**: {move} delays mate.
- `v5.mate.mate-delayed.uninterested.004` · `consequence` · **unapproved**: Mate remains after {move}.

### uninterested-but-interested

- `v5.mate.mate-delayed.uninterested-but-interested.001` · `primary` · **unapproved**: {move} takes the longer route to mate. The destination is still there.
- `v5.mate.mate-delayed.uninterested-but-interested.002` · `primary` · **unapproved**: The finish is still on the itinerary after {move}, just with extra stops.
- `v5.mate.mate-delayed.uninterested-but-interested.003` · `primary` · **unapproved**: {move} has extended the appointment with checkmate.
- `v5.mate.mate-delayed.uninterested-but-interested.004` · `consequence` · **unapproved**: A detour after {move}, not a cancellation of the finish in the analysis.

## mate.mating-net (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## mate.escape-squares (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## mate.mate-defence (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## mate.double-check-mate (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## mate.multiple-mating-continuations (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## mate.blackburne-mate (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## mate.corridor-mate (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## mate.kill-box-mate (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## mate.mating-pattern-transition (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## promotion.promotion (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.promotion.enthusiastic.001` · `primary` · **unapproved**: {move} brings the pawn all the way to promotion. Check what the new piece can do immediately!
- `v5.promotion.promotion.enthusiastic.002` · `primary` · **unapproved**: A pawn has reached the final rank with {move}; the board now has a new piece.
- `v5.promotion.promotion.enthusiastic.003` · `primary` · **unapproved**: The pawn has reached the last rank with {move}; the newly chosen piece changes what it can attack.
- `v5.promotion.promotion.enthusiastic.004` · `consequence` · **unapproved**: After {move}, reassess the new piece's immediate threats and the opponent's legal replies.

### analytical

- `v5.promotion.promotion.analytical.001` · `primary` · **unapproved**: {move} completes a legal pawn promotion to the piece specified in SAN.
- `v5.promotion.promotion.analytical.002` · `primary` · **unapproved**: The material and attack geometry change through the promotion {move}.
- `v5.promotion.promotion.analytical.003` · `primary` · **unapproved**: {move} replaces the pawn with its selected promotion piece.
- `v5.promotion.promotion.analytical.004` · `consequence` · **unapproved**: The promoted piece in {move} changes the material and legal move set; the result still requires calculation.

### uninterested

- `v5.promotion.promotion.uninterested.001` · `primary` · **unapproved**: Promotion: {move}.
- `v5.promotion.promotion.uninterested.002` · `primary` · **unapproved**: New piece with {move}.
- `v5.promotion.promotion.uninterested.003` · `consequence` · **unapproved**: {move}; new piece, new threats.

### uninterested-but-interested

- `v5.promotion.promotion.uninterested-but-interested.001` · `primary` · **unapproved**: {move}. The pawn has finally got its career change.
- `v5.promotion.promotion.uninterested-but-interested.002` · `primary` · **unapproved**: A full journey down the board ends with {move} and a new piece.
- `v5.promotion.promotion.uninterested-but-interested.003` · `primary` · **unapproved**: The pawn's long journey ends in a change of career with {move}.
- `v5.promotion.promotion.uninterested-but-interested.004` · `consequence` · **unapproved**: A new piece has arrived with {move}. Let's see what it can actually do.

## promotion.underpromotion (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.underpromotion.enthusiastic.001` · `primary` · **unapproved**: {move} promotes to something other than a queen. Look at the new piece's different movement!
- `v5.promotion.underpromotion.enthusiastic.002` · `primary` · **unapproved**: An underpromotion with {move}. Compare the legal choices before calling it an improvement.
- `v5.promotion.underpromotion.enthusiastic.003` · `primary` · **unapproved**: Not a queen! {move} is an underpromotion; look at the piece chosen in the notation.
- `v5.promotion.underpromotion.enthusiastic.004` · `primary` · **unapproved**: Not every promotion needs a queen: {move} chooses a different piece with different movement.
- `v5.promotion.underpromotion.enthusiastic.005` · `consequence` · **unapproved**: The reason to study {move} is the difference between the new piece's moves and a queen's, not the rarity alone.

### analytical

- `v5.promotion.underpromotion.analytical.001` · `primary` · **unapproved**: {move} selects a rook, bishop or knight rather than a queen.
- `v5.promotion.underpromotion.analytical.002` · `primary` · **unapproved**: The underpromotion {move} changes the movement available from the promotion square; its merits require a comparison.
- `v5.promotion.underpromotion.analytical.003` · `primary` · **unapproved**: {move} promotes to a non-queen piece; compare the immediate legal effects with queen promotion.
- `v5.promotion.underpromotion.analytical.004` · `consequence` · **unapproved**: The tactical value of {move} depends on the resulting legal continuations.

### uninterested

- `v5.promotion.underpromotion.uninterested.001` · `primary` · **unapproved**: Underpromotion: {move}.
- `v5.promotion.underpromotion.uninterested.002` · `primary` · **unapproved**: {move}. Not a queen.
- `v5.promotion.underpromotion.uninterested.003` · `consequence` · **unapproved**: {move}; compare the queen choice.

### uninterested-but-interested

- `v5.promotion.underpromotion.uninterested-but-interested.001` · `primary` · **unapproved**: {move}. Apparently the queen job wasn't the one this pawn wanted.
- `v5.promotion.underpromotion.uninterested-but-interested.002` · `primary` · **unapproved**: A pawn takes the alternative career path with {move}. Let's see what that achieves.
- `v5.promotion.underpromotion.uninterested-but-interested.003` · `primary` · **unapproved**: Not a queen? {move}. The promotion menu has finally justified its existence.
- `v5.promotion.underpromotion.uninterested-but-interested.004` · `primary` · **unapproved**: The pawn has turned down the usual job offer in {move}.
- `v5.promotion.underpromotion.uninterested-but-interested.005` · `consequence` · **unapproved**: Unusual is not automatically clever, though {move} deserves a look.

## promotion.underpromotion-mate (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.underpromotion-mate.enthusiastic.001` · `primary` · **unapproved**: {move} shows that a queen isn't required for mate. The underpromotion finishes the game!
- `v5.promotion.underpromotion-mate.enthusiastic.002` · `primary` · **unapproved**: That's a terminal underpromotion with {move}; the defending king has no legal answer.
- `v5.promotion.underpromotion-mate.enthusiastic.003` · `primary` · **unapproved**: The promotion choice in {move} gives actual checkmate. That's a special finish.
- `v5.promotion.underpromotion-mate.enthusiastic.004` · `consequence` · **unapproved**: The chosen piece in {move} leaves no legal reply, which is what makes this promotion decisive.

### analytical

- `v5.promotion.underpromotion-mate.analytical.001` · `primary` · **unapproved**: {move} promotes to a non-queen piece and produces checkmate.
- `v5.promotion.underpromotion-mate.analytical.002` · `primary` · **unapproved**: The non-queen promotion {move} leaves a terminal checked position.
- `v5.promotion.underpromotion-mate.analytical.003` · `primary` · **unapproved**: The non-queen promotion {move} terminates play by mate.
- `v5.promotion.underpromotion-mate.analytical.004` · `consequence` · **unapproved**: The terminal board following {move} confirms mate independently of promotion preference.

### uninterested

- `v5.promotion.underpromotion-mate.uninterested.001` · `primary` · **unapproved**: Mate by underpromotion: {move}.
- `v5.promotion.underpromotion-mate.uninterested.002` · `primary` · **unapproved**: {move} ends it with a non-queen promotion.
- `v5.promotion.underpromotion-mate.uninterested.003` · `primary` · **unapproved**: {move}; mate.
- `v5.promotion.underpromotion-mate.uninterested.004` · `consequence` · **unapproved**: No reply to {move}.

### uninterested-but-interested

- `v5.promotion.underpromotion-mate.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has turned the pawn into something other than a queen and still closed the game.
- `v5.promotion.underpromotion-mate.uninterested-but-interested.002` · `primary` · **unapproved**: The queen is unnecessary for this finish. {move} is mate.
- `v5.promotion.underpromotion-mate.uninterested-but-interested.003` · `primary` · **unapproved**: The pawn has picked an unconventional occupation and ended the game with {move}.
- `v5.promotion.underpromotion-mate.uninterested-but-interested.004` · `consequence` · **unapproved**: The promotion in {move} has made any further comparison rather unnecessary.

## promotion.en-passant (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.en-passant.enthusiastic.001` · `primary` · **unapproved**: {move} is en passant! Notice the captured pawn disappears from a different square to the destination.
- `v5.promotion.en-passant.enthusiastic.002` · `primary` · **unapproved**: A useful rule to remember: with {move}, the moving pawn captures the adjacent pawn as it passes.
- `v5.promotion.en-passant.enthusiastic.003` · `primary` · **unapproved**: Notice where the captured pawn disappears in {move}: it is not the capturing pawn's destination.
- `v5.promotion.en-passant.enthusiastic.004` · `consequence` · **unapproved**: The unusual removal in {move} can change lines for other pieces, so check the resulting board.

### analytical

- `v5.promotion.en-passant.analytical.001` · `primary` · **unapproved**: {move} is a legal en passant capture, with the captured pawn removed from its own square.
- `v5.promotion.en-passant.analytical.002` · `primary` · **unapproved**: Unlike an ordinary capture, {move} removes the pawn from a square other than the landing square.
- `v5.promotion.en-passant.analytical.003` · `primary` · **unapproved**: {move} removes the opposing pawn from its adjacent square by en passant.
- `v5.promotion.en-passant.analytical.004` · `consequence` · **unapproved**: In {move}, both pawns leave their original squares and the capturing pawn occupies a new square.

### uninterested

- `v5.promotion.en-passant.uninterested.001` · `primary` · **unapproved**: En passant: {move}.
- `v5.promotion.en-passant.uninterested.002` · `primary` · **unapproved**: {move}. Special pawn capture.
- `v5.promotion.en-passant.uninterested.003` · `consequence` · **unapproved**: {move}; captured pawn removed beside it.

### uninterested-but-interested

- `v5.promotion.en-passant.uninterested-but-interested.001` · `primary` · **unapproved**: {move}! The pawn has managed to capture something on the neighbouring square.
- `v5.promotion.en-passant.uninterested-but-interested.002` · `primary` · **unapproved**: En passant with {move}. That rule does occasionally leave the textbook.
- `v5.promotion.en-passant.uninterested-but-interested.003` · `primary` · **unapproved**: The pawn capture in {move} has taken a slightly indirect route.
- `v5.promotion.en-passant.uninterested-but-interested.004` · `consequence` · **unapproved**: Three squares change occupancy with {move}, rather than the usual two.

## promotion.en-passant-discovery (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.en-passant-discovery.enthusiastic.001` · `primary` · **unapproved**: {move} removes a pawn and opens an attacking line. That's the extra tactical detail in this en passant capture.
- `v5.promotion.en-passant-discovery.enthusiastic.002` · `primary` · **unapproved**: Watch the ray that opens after {move}; en passant changes two occupied squares at once.
- `v5.promotion.en-passant-discovery.enthusiastic.003` · `primary` · **unapproved**: The capture {move} clears a line because the captured pawn disappears from a different square.
- `v5.promotion.en-passant-discovery.enthusiastic.004` · `consequence` · **unapproved**: Follow the newly exposed line after {move} before deciding what the capture achieves.

### analytical

- `v5.promotion.en-passant-discovery.analytical.001` · `primary` · **unapproved**: The en passant capture {move} uncovers a previously blocked attack.
- `v5.promotion.en-passant-discovery.analytical.002` · `primary` · **unapproved**: The removal and relocation of pawns in {move} open the detected attacking line.
- `v5.promotion.en-passant-discovery.analytical.003` · `primary` · **unapproved**: The removal of the intervening pawn in {move}, together with the capturing pawn's movement, reveals the attack.
- `v5.promotion.en-passant-discovery.analytical.004` · `consequence` · **unapproved**: The discovery after {move} is a geometric attack; further payoff needs a legal continuation.

### uninterested

- `v5.promotion.en-passant-discovery.uninterested.001` · `primary` · **unapproved**: En passant discovery: {move}.
- `v5.promotion.en-passant-discovery.uninterested.002` · `primary` · **unapproved**: {move} uncovers an attack.
- `v5.promotion.en-passant-discovery.uninterested.003` · `primary` · **unapproved**: {move} opens a line en passant.
- `v5.promotion.en-passant-discovery.uninterested.004` · `consequence` · **unapproved**: {move}; line open, payoff uncertain.

### uninterested-but-interested

- `v5.promotion.en-passant-discovery.uninterested-but-interested.001` · `primary` · **unapproved**: {move} clears a pawn out of the way and reveals another problem.
- `v5.promotion.en-passant-discovery.uninterested-but-interested.002` · `primary` · **unapproved**: En passant with {move}, and there's an attack hiding behind the pawn traffic.
- `v5.promotion.en-passant-discovery.uninterested-but-interested.003` · `primary` · **unapproved**: Two pawns have rearranged themselves in {move}, and another piece now has a clear view.
- `v5.promotion.en-passant-discovery.uninterested-but-interested.004` · `consequence` · **unapproved**: The line is open after {move}. That does not come with a free capture.

## promotion.pawn-race (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.pawn-race.enthusiastic.001` · `primary` · **unapproved**: {move} is part of a pawn race. Count actual moves to promotion, including any checks that interrupt the race.
- `v5.promotion.pawn-race.enthusiastic.002` · `primary` · **unapproved**: Both promotion routes matter after {move}; compare the timing rather than just the distance.
- `v5.promotion.pawn-race.enthusiastic.003` · `primary` · **unapproved**: In the race around {move}, count the turns both pawns need and look for checks along the way.
- `v5.promotion.pawn-race.enthusiastic.004` · `consequence` · **unapproved**: A promotion that gives check can change the schedule after {move}; count both sides' replies.

### analytical

- `v5.promotion.pawn-race.analytical.001` · `primary` · **unapproved**: The pawn race associated with {move} requires comparison of legal promotion tempi.
- `v5.promotion.pawn-race.analytical.002` · `primary` · **unapproved**: {move} changes one side of a promotion race; checks and captures can alter its outcome.
- `v5.promotion.pawn-race.analytical.003` · `primary` · **unapproved**: The promotion race involving {move} depends on legal tempi, captures and forcing moves.
- `v5.promotion.pawn-race.analytical.004` · `consequence` · **unapproved**: The race after {move} is determined by legal move order, not distance alone.

### uninterested

- `v5.promotion.pawn-race.uninterested.001` · `primary` · **unapproved**: Pawn race: {move}.
- `v5.promotion.pawn-race.uninterested.002` · `primary` · **unapproved**: Count promotion moves after {move}.
- `v5.promotion.pawn-race.uninterested.003` · `primary` · **unapproved**: Pawn race at {move}. Count turns.
- `v5.promotion.pawn-race.uninterested.004` · `consequence` · **unapproved**: {move}; checks can alter the race.

### uninterested-but-interested

- `v5.promotion.pawn-race.uninterested-but-interested.001` · `primary` · **unapproved**: {move} starts another instalment of the pawn race. Check who actually gets a turn to promote.
- `v5.promotion.pawn-race.uninterested-but-interested.002` · `primary` · **unapproved**: The pawns are competing for the finish line after {move}; the clock is measured in moves.
- `v5.promotion.pawn-race.uninterested-but-interested.003` · `primary` · **unapproved**: The pawn race around {move} is not necessarily a straight sprint.
- `v5.promotion.pawn-race.uninterested-but-interested.004` · `consequence` · **unapproved**: The first pawn across the line after {move} may not have the last word.

## promotion.passed-pawn (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.passed-pawn.enthusiastic.001` · `primary` · **unapproved**: {move} is associated with a passed pawn. Enemy pawns ahead on its own and neighbouring files cannot oppose it directly.
- `v5.promotion.passed-pawn.enthusiastic.002` · `primary` · **unapproved**: Look at the passer after {move}; other pieces may still need to be dealt with before promotion.
- `v5.promotion.passed-pawn.enthusiastic.003` · `primary` · **unapproved**: The passer around {move} has no enemy pawn ahead on its file or neighbouring files.
- `v5.promotion.passed-pawn.enthusiastic.004` · `consequence` · **unapproved**: Look at the blocking pieces and supporting king after {move}; the passer still needs a route to promotion.

### analytical

- `v5.promotion.passed-pawn.analytical.001` · `primary` · **unapproved**: The passed-pawn feature associated with {move} is defined by the absence of enemy pawns ahead on the same and adjacent files.
- `v5.promotion.passed-pawn.analytical.002` · `primary` · **unapproved**: The passer in the {move} position is not opposed by enemy pawns in its forward file region; piece defence remains relevant.
- `v5.promotion.passed-pawn.analytical.003` · `primary` · **unapproved**: The passed-pawn status at {move} concerns the opposing pawn structure; pieces may still stop it.
- `v5.promotion.passed-pawn.analytical.004` · `consequence` · **unapproved**: Passer status around {move} does not establish safe advance or promotion.

### uninterested

- `v5.promotion.passed-pawn.uninterested.001` · `primary` · **unapproved**: Passed pawn after {move}.
- `v5.promotion.passed-pawn.uninterested.002` · `primary` · **unapproved**: The passer in the {move} position still needs a path.
- `v5.promotion.passed-pawn.uninterested.003` · `primary` · **unapproved**: Passed pawn at {move}.
- `v5.promotion.passed-pawn.uninterested.004` · `consequence` · **unapproved**: {move}; still needs support.

### uninterested-but-interested

- `v5.promotion.passed-pawn.uninterested-but-interested.001` · `primary` · **unapproved**: {move} features a pawn with no opposing pawns ahead in its lane or the neighbouring lanes. Pieces can still get in the way.
- `v5.promotion.passed-pawn.uninterested-but-interested.002` · `primary` · **unapproved**: A passed pawn after {move}. Clearer roads, not a guaranteed arrival.
- `v5.promotion.passed-pawn.uninterested-but-interested.003` · `primary` · **unapproved**: That pawn has fewer pawn-shaped obstacles after {move}. The pieces remain employed.
- `v5.promotion.passed-pawn.uninterested-but-interested.004` · `consequence` · **unapproved**: A passport to the last rank has not been issued just because of {move}.

## promotion.protected-passer (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.protected-passer.enthusiastic.001` · `primary` · **unapproved**: After {move}, the passed pawn has support from another pawn. That's a useful structural feature.
- `v5.promotion.protected-passer.enthusiastic.002` · `primary` · **unapproved**: The protected passer in the {move} position combines promotion potential with pawn support.
- `v5.promotion.protected-passer.enthusiastic.003` · `primary` · **unapproved**: A friendly pawn supports the passer around {move}, making the structure especially worth noticing.
- `v5.promotion.protected-passer.enthusiastic.004` · `consequence` · **unapproved**: The pawn support after {move} helps its present security, but the next square still matters.

### analytical

- `v5.promotion.protected-passer.analytical.001` · `primary` · **unapproved**: The passed pawn associated with {move} is defended by a friendly pawn.
- `v5.promotion.protected-passer.analytical.002` · `primary` · **unapproved**: {move} occurs in a position containing a protected passer; the structure alone does not prove promotion.
- `v5.promotion.protected-passer.analytical.003` · `primary` · **unapproved**: The passed pawn associated with {move} has pawn support, distinct from piece-only protection.
- `v5.promotion.protected-passer.analytical.004` · `consequence` · **unapproved**: The protection of the passer at {move} is a structural fact, not proof of promotion.

### uninterested

- `v5.promotion.protected-passer.uninterested.001` · `primary` · **unapproved**: Protected passer after {move}.
- `v5.promotion.protected-passer.uninterested.002` · `primary` · **unapproved**: {move}: passer with pawn support.
- `v5.promotion.protected-passer.uninterested.003` · `primary` · **unapproved**: Protected passer at {move}.
- `v5.promotion.protected-passer.uninterested.004` · `consequence` · **unapproved**: {move}; supported, not guaranteed.

### uninterested-but-interested

- `v5.promotion.protected-passer.uninterested-but-interested.001` · `primary` · **unapproved**: The passer after {move} has brought a pawn-sized security detail.
- `v5.promotion.protected-passer.uninterested-but-interested.002` · `primary` · **unapproved**: {move} features a passed pawn with a colleague covering it. That's handy.
- `v5.promotion.protected-passer.uninterested-but-interested.003` · `primary` · **unapproved**: The passer around {move} has brought a friend.
- `v5.promotion.protected-passer.uninterested-but-interested.004` · `consequence` · **unapproved**: A useful escort after {move}, not a guarantee of arrival.

## promotion.connected-passers (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.connected-passers.enthusiastic.001` · `primary` · **unapproved**: Notice the passed pawns on neighbouring files after {move}. Their advances can be coordinated.
- `v5.promotion.connected-passers.enthusiastic.002` · `primary` · **unapproved**: With {move}, the connected passers are worth studying together rather than as independent promotion races.
- `v5.promotion.connected-passers.enthusiastic.003` · `primary` · **unapproved**: The passers near {move} sit on neighbouring files, so their advances may support each other.
- `v5.promotion.connected-passers.enthusiastic.004` · `consequence` · **unapproved**: Work out their advance order after {move}; moving one pawn can change the support available to the other.

### analytical

- `v5.promotion.connected-passers.analytical.001` · `primary` · **unapproved**: The position associated with {move} contains passed pawns on adjacent files.
- `v5.promotion.connected-passers.analytical.002` · `primary` · **unapproved**: The connected passers following {move} may support one another depending on their relative ranks and legal advances.
- `v5.promotion.connected-passers.analytical.003` · `primary` · **unapproved**: The adjacent-file passed pawns at {move} have potential coordination subject to their relative ranks.
- `v5.promotion.connected-passers.analytical.004` · `consequence` · **unapproved**: The connected passers around {move} require a move-order assessment before any breakthrough claim.

### uninterested

- `v5.promotion.connected-passers.uninterested.001` · `primary` · **unapproved**: Connected passers after {move}.
- `v5.promotion.connected-passers.uninterested.002` · `primary` · **unapproved**: Neighbouring passed pawns: {move}.
- `v5.promotion.connected-passers.uninterested.003` · `primary` · **unapproved**: Connected passers at {move}.
- `v5.promotion.connected-passers.uninterested.004` · `consequence` · **unapproved**: {move}; order matters.

### uninterested-but-interested

- `v5.promotion.connected-passers.uninterested-but-interested.001` · `primary` · **unapproved**: The passers after {move} are travelling in neighbouring lanes.
- `v5.promotion.connected-passers.uninterested-but-interested.002` · `primary` · **unapproved**: {move} features two or more pawns with a shared promotion project.
- `v5.promotion.connected-passers.uninterested-but-interested.003` · `primary` · **unapproved**: Two passers in the vicinity of {move}; at least they aren't travelling alone.
- `v5.promotion.connected-passers.uninterested-but-interested.004` · `consequence` · **unapproved**: The pair around {move} may need a bit of coordination before going anywhere.

## promotion.underpromotion-avoids-stalemate (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.underpromotion-avoids-stalemate.enthusiastic.001` · `primary` · **unapproved**: {move} avoids the immediate stalemate that promotion to a queen would cause. Excellent detail to calculate!
- `v5.promotion.underpromotion-avoids-stalemate.enthusiastic.002` · `primary` · **unapproved**: The promotion choice in {move} matters because a queen on that square would leave the opponent without a legal move or check.
- `v5.promotion.underpromotion-avoids-stalemate.enthusiastic.003` · `primary` · **unapproved**: The choice in {move} avoids the immediate stalemate that a queen would cause. Lovely precision.
- `v5.promotion.underpromotion-avoids-stalemate.enthusiastic.004` · `consequence` · **unapproved**: By choosing the piece in {move}, play avoids that immediate draw; assess the remaining position separately.

### analytical

- `v5.promotion.underpromotion-avoids-stalemate.analytical.001` · `primary` · **unapproved**: {move} is a non-queen promotion; the queen alternative produces immediate stalemate.
- `v5.promotion.underpromotion-avoids-stalemate.analytical.002` · `primary` · **unapproved**: The checked promotion comparison distinguishes the non-stalemating {move} from the queen promotion that draws immediately.
- `v5.promotion.underpromotion-avoids-stalemate.analytical.003` · `primary` · **unapproved**: Queen promotion would leave no legal move without check; {move} avoids that terminal draw.
- `v5.promotion.underpromotion-avoids-stalemate.analytical.004` · `consequence` · **unapproved**: The non-queen promotion {move} avoids the queen alternative's stalemate, without proving the eventual result.

### uninterested

- `v5.promotion.underpromotion-avoids-stalemate.uninterested.001` · `primary` · **unapproved**: {move} avoids queen-promotion stalemate.
- `v5.promotion.underpromotion-avoids-stalemate.uninterested.002` · `primary` · **unapproved**: Queen promotion stalemates; {move} does not.
- `v5.promotion.underpromotion-avoids-stalemate.uninterested.003` · `primary` · **unapproved**: {move} avoids queen stalemate.
- `v5.promotion.underpromotion-avoids-stalemate.uninterested.004` · `consequence` · **unapproved**: {move}; no immediate stalemate.

### uninterested-but-interested

- `v5.promotion.underpromotion-avoids-stalemate.uninterested-but-interested.001` · `primary` · **unapproved**: {move}! The queen option would have slammed every exit shut a little too thoroughly.
- `v5.promotion.underpromotion-avoids-stalemate.uninterested-but-interested.002` · `primary` · **unapproved**: Sometimes getting a queen is the wrong kind of upgrade. {move} avoids stalemate.
- `v5.promotion.underpromotion-avoids-stalemate.uninterested-but-interested.003` · `primary` · **unapproved**: For once a queen would be too much of a good thing. {move} avoids stalemate.
- `v5.promotion.underpromotion-avoids-stalemate.uninterested-but-interested.004` · `consequence` · **unapproved**: The game survives {move}. Whether it is won is a different matter.

## promotion.underpromotion-knight-fork (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.promotion.underpromotion-knight-fork.enthusiastic.001` · `primary` · **unapproved**: {move} promotes to a knight and attacks multiple targets at once. That's a reason to consider the different movement!
- `v5.promotion.underpromotion-knight-fork.enthusiastic.002` · `primary` · **unapproved**: Lovely combination: the knight created by {move} immediately produces a fork.
- `v5.promotion.underpromotion-knight-fork.enthusiastic.003` · `primary` · **unapproved**: The newly promoted knight in {move} attacks more than one target at once.
- `v5.promotion.underpromotion-knight-fork.enthusiastic.004` · `consequence` · **unapproved**: The fork after {move} is the reason to inspect the knight choice; any material gain depends on the reply.

### analytical

- `v5.promotion.underpromotion-knight-fork.analytical.001` · `primary` · **unapproved**: The newly promoted knight in {move} attacks multiple targets concurrently.
- `v5.promotion.underpromotion-knight-fork.analytical.002` · `primary` · **unapproved**: {move} creates a fork using the knight's movement rather than queen geometry.
- `v5.promotion.underpromotion-knight-fork.analytical.003` · `primary` · **unapproved**: The knight promotion {move} creates simultaneous geometric attacks from the new piece.
- `v5.promotion.underpromotion-knight-fork.analytical.004` · `consequence` · **unapproved**: The multiple attacks created by {move} require legal reply analysis before a capture is guaranteed.

### uninterested

- `v5.promotion.underpromotion-knight-fork.uninterested.001` · `primary` · **unapproved**: Knight-promotion fork: {move}.
- `v5.promotion.underpromotion-knight-fork.uninterested.002` · `primary` · **unapproved**: {move}. A new knight with multiple targets.
- `v5.promotion.underpromotion-knight-fork.uninterested.003` · `primary` · **unapproved**: {move}: knight fork.
- `v5.promotion.underpromotion-knight-fork.uninterested.004` · `consequence` · **unapproved**: {move}; fork, not guaranteed gain.

### uninterested-but-interested

- `v5.promotion.underpromotion-knight-fork.uninterested-but-interested.001` · `primary` · **unapproved**: {move}! The pawn has become a knight and immediately started several arguments.
- `v5.promotion.underpromotion-knight-fork.uninterested-but-interested.002` · `primary` · **unapproved**: A fresh knight arrives with {move} and already has a fork to its name.
- `v5.promotion.underpromotion-knight-fork.uninterested-but-interested.003` · `primary` · **unapproved**: The pawn has become a knight in {move} and immediately acquired several appointments.
- `v5.promotion.underpromotion-knight-fork.uninterested-but-interested.004` · `consequence` · **unapproved**: The new knight after {move} has plenty to do, but nothing has been won merely by pointing at it.

## promotion.promotion-with-check (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## promotion.forced-promotion (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## promotion.pawn-break (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## promotion.outside-passer (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## promotion.pawn-decoy (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## promotion.pawn-deflection (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## promotion.pawn-shelter-change (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## promotion.forced-pawn-breakthrough (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## promotion.pawn-entry-square (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.stalemate (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.defence.stalemate.enthusiastic.001` · `primary` · **unapproved**: {move} produces stalemate: no legal moves, but no check. The game is drawn.
- `v5.defence.stalemate.enthusiastic.002` · `primary` · **unapproved**: That's an important ending distinction with {move}; the king is not in check and its side cannot move.
- `v5.defence.stalemate.enthusiastic.003` · `primary` · **unapproved**: No check, no legal move: {move} ends the game in a stalemate draw.
- `v5.defence.stalemate.enthusiastic.004` · `consequence` · **unapproved**: The game is drawn after {move}, regardless of the remaining material.

### analytical

- `v5.defence.stalemate.analytical.001` · `primary` · **unapproved**: After {move}, the side to move is not in check and has no legal move, so the position is drawn by stalemate.
- `v5.defence.stalemate.analytical.002` · `primary` · **unapproved**: {move} terminates the game by stalemate rather than checkmate.
- `v5.defence.stalemate.analytical.003` · `primary` · **unapproved**: The board after {move} is terminal because the side to move has no legal move and is not checked.
- `v5.defence.stalemate.analytical.004` · `consequence` · **unapproved**: The terminal rule after {move} determines a draw independently of evaluation or material.

### uninterested

- `v5.defence.stalemate.uninterested.001` · `primary` · **unapproved**: Stalemate: {move}. Draw.
- `v5.defence.stalemate.uninterested.002` · `primary` · **unapproved**: No check, no moves after {move}.
- `v5.defence.stalemate.uninterested.003` · `primary` · **unapproved**: Stalemate after {move}.
- `v5.defence.stalemate.uninterested.004` · `consequence` · **unapproved**: {move}; drawn.

### uninterested-but-interested

- `v5.defence.stalemate.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has closed every exit without giving check. That's a draw, not mate.
- `v5.defence.stalemate.uninterested-but-interested.002` · `primary` · **unapproved**: All the doors are locked after {move}, but the king isn't in check. Stalemate.
- `v5.defence.stalemate.uninterested-but-interested.003` · `primary` · **unapproved**: The king is not in check after {move}, but nobody can make a move. Draw.
- `v5.defence.stalemate.uninterested-but-interested.004` · `consequence` · **unapproved**: Whatever the material count says, {move} has brought the game to a draw.

## defence.insufficient-material (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.defence.insufficient-material.enthusiastic.001` · `primary` · **unapproved**: {move} leaves a dead position: neither side can achieve mate by any legal sequence. That's a draw.
- `v5.defence.insufficient-material.enthusiastic.002` · `primary` · **unapproved**: With {move}, the remaining material cannot produce checkmate at all, so play is over.
- `v5.defence.insufficient-material.enthusiastic.003` · `primary` · **unapproved**: After {move}, the remaining material cannot produce mate under the established rule.
- `v5.defence.insufficient-material.enthusiastic.004` · `consequence` · **unapproved**: The rule-confirmed draw after {move} is about the mating possibilities, not who had the better position earlier.

### analytical

- `v5.defence.insufficient-material.analytical.001` · `primary` · **unapproved**: The position after {move} is drawn by verified insufficient mating material.
- `v5.defence.insufficient-material.analytical.002` · `primary` · **unapproved**: {move} creates a dead position in which no legal sequence can yield checkmate.
- `v5.defence.insufficient-material.analytical.003` · `primary` · **unapproved**: The insufficient-mating-material condition after {move} terminates the game.
- `v5.defence.insufficient-material.analytical.004` · `consequence` · **unapproved**: The terminal draw at {move} follows the material rule rather than the prior evaluation.

### uninterested

- `v5.defence.insufficient-material.uninterested.001` · `primary` · **unapproved**: Insufficient material after {move}.
- `v5.defence.insufficient-material.uninterested.002` · `primary` · **unapproved**: {move}. No possible mate.
- `v5.defence.insufficient-material.uninterested.003` · `primary` · **unapproved**: Drawn material after {move}.
- `v5.defence.insufficient-material.uninterested.004` · `consequence` · **unapproved**: {move}; rule draw.

### uninterested-but-interested

- `v5.defence.insufficient-material.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has left the board without the ingredients for any legal mate. Draw.
- `v5.defence.insufficient-material.uninterested-but-interested.002` · `primary` · **unapproved**: The pieces remaining after {move} cannot produce checkmate. Nothing left to settle.
- `v5.defence.insufficient-material.uninterested-but-interested.003` · `primary` · **unapproved**: After {move}, there is nothing left that can produce checkmate in this position.
- `v5.defence.insufficient-material.uninterested-but-interested.004` · `consequence` · **unapproved**: The earlier advantage has no say in the ending after {move}.

## defence.defensive-prevention (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.defence.defensive-prevention.enthusiastic.001` · `primary` · **unapproved**: {move} takes away an identified threat. Good to notice what has changed before looking for counterplay.
- `v5.defence.defensive-prevention.enthusiastic.002` · `primary` · **unapproved**: The useful detail with {move} is the threat it prevents, rather than any speculative attack of its own.
- `v5.defence.defensive-prevention.enthusiastic.003` · `primary` · **unapproved**: Good to see the defensive idea in {move}: it stops the particular threat identified in the line.
- `v5.defence.defensive-prevention.enthusiastic.004` · `consequence` · **unapproved**: The prevention in {move} addresses that threat; other dangers still need a separate look.

### analytical

- `v5.defence.defensive-prevention.analytical.001` · `primary` · **unapproved**: The defensive effect of {move} is the prevention of the identified threat in the identified line.
- `v5.defence.defensive-prevention.analytical.002` · `primary` · **unapproved**: {move} changes the conditions that previously supported the opposing tactical threat.
- `v5.defence.defensive-prevention.analytical.003` · `primary` · **unapproved**: {move} changes the position so the identified threat no longer works within the analysed scope.
- `v5.defence.defensive-prevention.analytical.004` · `consequence` · **unapproved**: {move} establishes prevention of the identified line, not general safety.

### uninterested

- `v5.defence.defensive-prevention.uninterested.001` · `primary` · **unapproved**: Threat prevented by {move}.
- `v5.defence.defensive-prevention.uninterested.002` · `primary` · **unapproved**: {move} covers the relevant danger.
- `v5.defence.defensive-prevention.uninterested.003` · `consequence` · **unapproved**: {move} stops that threat.

### uninterested-but-interested

- `v5.defence.defensive-prevention.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has taken one item off the opponent's tactical shopping list.
- `v5.defence.defensive-prevention.uninterested-but-interested.002` · `primary` · **unapproved**: The danger that mattered here has been dealt with by {move}. That's useful.
- `v5.defence.defensive-prevention.uninterested-but-interested.003` · `primary` · **unapproved**: One pressing problem has been dealt with by {move}.
- `v5.defence.defensive-prevention.uninterested-but-interested.004` · `consequence` · **unapproved**: {move} has closed one problem, not necessarily the entire department.

## defence.blockade-passer (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.defence.blockade-passer.enthusiastic.001` · `primary` · **unapproved**: See the blockade after {move}? Occupying the passer's advance square changes its immediate mobility.
- `v5.defence.blockade-passer.enthusiastic.002` · `primary` · **unapproved**: The passer's next square is occupied in the position with {move}. That's a useful defensive detail to check.
- `v5.defence.blockade-passer.enthusiastic.003` · `primary` · **unapproved**: The square directly in front of the passer is occupied around {move}, blocking its advance.
- `v5.defence.blockade-passer.enthusiastic.004` · `consequence` · **unapproved**: The blockader after {move} must stay effective for the pawn to remain stopped.

### analytical

- `v5.defence.blockade-passer.analytical.001` · `primary` · **unapproved**: The board associated with {move} contains a blockade directly ahead of the passed pawn.
- `v5.defence.blockade-passer.analytical.002` · `primary` · **unapproved**: The passed pawn is blockaded after {move}; the blockade may not last.
- `v5.defence.blockade-passer.analytical.003` · `primary` · **unapproved**: The blockade at {move} denies the passed pawn its immediate forward square.
- `v5.defence.blockade-passer.analytical.004` · `consequence` · **unapproved**: Blockade durability at {move} depends on attacks, exchanges and alternative pawn advances.

### uninterested

- `v5.defence.blockade-passer.uninterested.001` · `primary` · **unapproved**: Passer blockaded after {move}.
- `v5.defence.blockade-passer.uninterested.002` · `primary` · **unapproved**: {move}. The advance square is occupied.
- `v5.defence.blockade-passer.uninterested.003` · `primary` · **unapproved**: Passer blocked at {move}.
- `v5.defence.blockade-passer.uninterested.004` · `consequence` · **unapproved**: {move}; check blockade stability.

### uninterested-but-interested

- `v5.defence.blockade-passer.uninterested-but-interested.001` · `primary` · **unapproved**: {move}: the passed pawn has something parked directly in front of it.
- `v5.defence.blockade-passer.uninterested-but-interested.002` · `primary` · **unapproved**: The passer has encountered a roadblock after {move}. Getting around it is another question.
- `v5.defence.blockade-passer.uninterested-but-interested.003` · `primary` · **unapproved**: The passer around {move} has run into a roadblock.
- `v5.defence.blockade-passer.uninterested-but-interested.004` · `consequence` · **unapproved**: The barrier around {move} is useful for as long as it survives.

## defence.perpetual (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.defence.perpetual.enthusiastic.001` · `primary` · **unapproved**: {move} belongs to a supported perpetual-check route. Repeated checks can be an important drawing resource.
- `v5.defence.perpetual.enthusiastic.002` · `primary` · **unapproved**: The checking cycle with {move} is worth studying; distinguish the available draw from an actual recorded result.
- `v5.defence.perpetual.enthusiastic.003` · `primary` · **unapproved**: The checking resource around {move} can keep the king under repeated pressure in the illustrated continuation.
- `v5.defence.perpetual.enthusiastic.004` · `consequence` · **unapproved**: If the line around {move} produces sufficient repetition, a draw rule may become available; the resource itself is not a finished draw.

### analytical

- `v5.defence.perpetual.analytical.001` · `primary` · **unapproved**: The continuation associated with {move} supports a perpetual-check resource.
- `v5.defence.perpetual.analytical.002` · `primary` · **unapproved**: {move} participates in a repeatable checking sequence with a supported drawing outcome, not necessarily an already completed draw.
- `v5.defence.perpetual.analytical.003` · `primary` · **unapproved**: The analysed line associated with {move} contains a perpetual-check resource, distinct from a completed repetition claim.
- `v5.defence.perpetual.analytical.004` · `consequence` · **unapproved**: The checking continuation from {move} must be distinguished from an actual terminal repetition or claim.

### uninterested

- `v5.defence.perpetual.uninterested.001` · `primary` · **unapproved**: Perpetual-check resource: {move}.
- `v5.defence.perpetual.uninterested.002` · `primary` · **unapproved**: {move} belongs to a drawing checking cycle.
- `v5.defence.perpetual.uninterested.003` · `primary` · **unapproved**: Perpetual resource at {move}.
- `v5.defence.perpetual.uninterested.004` · `consequence` · **unapproved**: {move}; resource, not declared draw.

### uninterested-but-interested

- `v5.defence.perpetual.uninterested-but-interested.001` · `primary` · **unapproved**: {move} is part of a checking loop. The king may be getting very familiar with the scenery.
- `v5.defence.perpetual.uninterested-but-interested.002` · `primary` · **unapproved**: The checks around {move} have a drawing purpose. The result still needs to be recorded.
- `v5.defence.perpetual.uninterested-but-interested.003` · `primary` · **unapproved**: The king may be hearing the same complaint rather often after {move}.
- `v5.defence.perpetual.uninterested-but-interested.004` · `consequence` · **unapproved**: The checking loop after {move} is promising for a draw, not yet the paperwork itself.

## defence.threefold-claim (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.defence.threefold-claim.enthusiastic.001` · `primary` · **unapproved**: With {move}, threefold repetition can be claimed. An available claim is not a finished game.
- `v5.defence.threefold-claim.enthusiastic.002` · `primary` · **unapproved**: The threefold rule is relevant to {move}: check the claim or platform ruling before calling the game over.
- `v5.defence.threefold-claim.enthusiastic.003` · `primary` · **unapproved**: The position history around {move} gives a legal opportunity to claim threefold repetition.
- `v5.defence.threefold-claim.enthusiastic.004` · `consequence` · **unapproved**: At {move}, the draw can be claimed under the repetition rule; don't confuse the option with a completed claim.

### analytical

- `v5.defence.threefold-claim.analytical.001` · `primary` · **unapproved**: The repetition history associated with {move} establishes a legal threefold claim opportunity.
- `v5.defence.threefold-claim.analytical.002` · `primary` · **unapproved**: {move} is associated with a claim under threefold repetition; actual termination requires a valid claim or applicable automatic rule.
- `v5.defence.threefold-claim.analytical.003` · `primary` · **unapproved**: A legal threefold claim is available at {move}, rather than an automatic draw by that rule.
- `v5.defence.threefold-claim.analytical.004` · `consequence` · **unapproved**: The claim opportunity at {move} is not itself evidence that a claim was made.

### uninterested

- `v5.defence.threefold-claim.uninterested.001` · `primary` · **unapproved**: Threefold claim available at {move}.
- `v5.defence.threefold-claim.uninterested.002` · `primary` · **unapproved**: {move}: repetition claim, not necessarily a draw yet.
- `v5.defence.threefold-claim.uninterested.003` · `primary` · **unapproved**: Threefold claim at {move}.
- `v5.defence.threefold-claim.uninterested.004` · `consequence` · **unapproved**: {move}; claim available.

### uninterested-but-interested

- `v5.defence.threefold-claim.uninterested-but-interested.001` · `primary` · **unapproved**: The position around {move} has made enough repeat appearances for a draw claim.
- `v5.defence.threefold-claim.uninterested-but-interested.002` · `primary` · **unapproved**: {move} brings the repetition rule into play. The paperwork still matters.
- `v5.defence.threefold-claim.uninterested-but-interested.003` · `primary` · **unapproved**: The position has made enough repeat appearances around {move} to support a claim.
- `v5.defence.threefold-claim.uninterested-but-interested.004` · `consequence` · **unapproved**: The repetition claim is available at {move}. We still need to know if it was taken.

## defence.fivefold (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.defence.fivefold.enthusiastic.001` · `primary` · **unapproved**: {move} completes the identified fivefold repetition. Under the applicable automatic rule, the game is drawn.
- `v5.defence.fivefold.enthusiastic.002` · `primary` · **unapproved**: That's automatic repetition termination with {move}, rather than merely a claim opportunity.
- `v5.defence.fivefold.enthusiastic.003` · `primary` · **unapproved**: The repeated position reaches its fifth occurrence after {move}; that rule ends the game in a draw.
- `v5.defence.fivefold.enthusiastic.004` · `consequence` · **unapproved**: Unlike threefold, the fivefold rule after {move} ends play without needing a player's claim.

### analytical

- `v5.defence.fivefold.analytical.001` · `primary` · **unapproved**: The fifth occurrence of the same legal position is verified after {move}; the applicable rule terminates play.
- `v5.defence.fivefold.analytical.002` · `primary` · **unapproved**: {move} produces a fivefold repetition draw under the configured rules.
- `v5.defence.fivefold.analytical.003` · `primary` · **unapproved**: The fifth occurrence of the same legal position at {move} triggers automatic draw termination.
- `v5.defence.fivefold.analytical.004` · `consequence` · **unapproved**: The automatic repetition rule determines the draw at {move}.

### uninterested

- `v5.defence.fivefold.uninterested.001` · `primary` · **unapproved**: Fivefold draw: {move}.
- `v5.defence.fivefold.uninterested.002` · `primary` · **unapproved**: {move}. Automatic repetition draw.
- `v5.defence.fivefold.uninterested.003` · `primary` · **unapproved**: Fivefold at {move}. Draw.
- `v5.defence.fivefold.uninterested.004` · `consequence` · **unapproved**: {move}; automatic draw.

### uninterested-but-interested

- `v5.defence.fivefold.uninterested-but-interested.001` · `primary` · **unapproved**: {move}, and the position has repeated enough for the automatic draw rule.
- `v5.defence.fivefold.uninterested-but-interested.002` · `primary` · **unapproved**: The fifth visit with {move} is the last one under this rule.
- `v5.defence.fivefold.uninterested-but-interested.003` · `primary` · **unapproved**: The board has returned often enough at {move} for the rules to bring proceedings to an end.
- `v5.defence.fivefold.uninterested-but-interested.004` · `consequence` · **unapproved**: No further request is needed after {move}; fivefold ends it.

## defence.fifty-move-claim (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.defence.fifty-move-claim.enthusiastic.001` · `primary` · **unapproved**: {move} is associated with a valid fifty-move claim: no qualifying pawn move or capture for the required interval.
- `v5.defence.fifty-move-claim.enthusiastic.002` · `primary` · **unapproved**: The fifty-move rule is available at {move}; that does not by itself prove the claim was made.
- `v5.defence.fifty-move-claim.enthusiastic.003` · `primary` · **unapproved**: The move count around {move} permits a fifty-move claim; no pawn advance or capture has reset it in that qualifying interval.
- `v5.defence.fifty-move-claim.enthusiastic.004` · `consequence` · **unapproved**: The claim option around {move} still needs to be distinguished from an actual claim or automatic termination.

### analytical

- `v5.defence.fifty-move-claim.analytical.001` · `primary` · **unapproved**: The move count at {move} permits a fifty-move draw claim.
- `v5.defence.fifty-move-claim.analytical.002` · `primary` · **unapproved**: {move} is associated with a claimable draw under the fifty-move rule, distinct from automatic termination.
- `v5.defence.fifty-move-claim.analytical.003` · `primary` · **unapproved**: At {move}, the legal fifty-move claim condition is satisfied.
- `v5.defence.fifty-move-claim.analytical.004` · `consequence` · **unapproved**: The fifty-move claim at {move} is a legal option, not inherently a completed draw.

### uninterested

- `v5.defence.fifty-move-claim.uninterested.001` · `primary` · **unapproved**: Fifty-move claim at {move}.
- `v5.defence.fifty-move-claim.uninterested.002` · `primary` · **unapproved**: {move}: draw claim available.
- `v5.defence.fifty-move-claim.uninterested.003` · `consequence` · **unapproved**: {move}; claim option.

### uninterested-but-interested

- `v5.defence.fifty-move-claim.uninterested-but-interested.001` · `primary` · **unapproved**: The clock that counts pawn moves and captures has reached claim territory at {move}.
- `v5.defence.fifty-move-claim.uninterested-but-interested.002` · `primary` · **unapproved**: {move} brings the fifty-move claim into the conversation. Not an automatic result.
- `v5.defence.fifty-move-claim.uninterested-but-interested.003` · `primary` · **unapproved**: The quiet-move count around {move} has reached the point where a claim is available.
- `v5.defence.fifty-move-claim.uninterested-but-interested.004` · `consequence` · **unapproved**: The draw can be claimed at {move}; that is not the same as having already done it.

## defence.seventy-five-move (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.defence.seventy-five-move.enthusiastic.001` · `primary` · **unapproved**: {move} completes the identified seventy-five-move automatic draw condition, with no overriding checkmate.
- `v5.defence.seventy-five-move.enthusiastic.002` · `primary` · **unapproved**: The seventy-five-move rule ends the game automatically at {move}.
- `v5.defence.seventy-five-move.enthusiastic.003` · `primary` · **unapproved**: The no-capture, no-pawn-move count reaches the automatic draw threshold at {move}, with no overriding mate.
- `v5.defence.seventy-five-move.enthusiastic.004` · `consequence` · **unapproved**: There is no need for a claim at {move}; the automatic rule settles the draw.

### analytical

- `v5.defence.seventy-five-move.analytical.001` · `primary` · **unapproved**: {move} reaches the seventy-five-move termination threshold without a pawn move or capture and without overriding mate.
- `v5.defence.seventy-five-move.analytical.002` · `primary` · **unapproved**: The configured automatic draw rule applies to the identified position following {move}.
- `v5.defence.seventy-five-move.analytical.003` · `primary` · **unapproved**: The seventy-five-move rule terminates the game after {move}.
- `v5.defence.seventy-five-move.analytical.004` · `consequence` · **unapproved**: The terminal draw after {move} is compulsory under the applicable rule.

### uninterested

- `v5.defence.seventy-five-move.uninterested.001` · `primary` · **unapproved**: Seventy-five-move draw: {move}.
- `v5.defence.seventy-five-move.uninterested.002` · `primary` · **unapproved**: Automatic draw with {move}.
- `v5.defence.seventy-five-move.uninterested.003` · `consequence` · **unapproved**: {move}; automatic termination.

### uninterested-but-interested

- `v5.defence.seventy-five-move.uninterested-but-interested.001` · `primary` · **unapproved**: {move}, and the automatic draw rule has finally called time on the move count.
- `v5.defence.seventy-five-move.uninterested-but-interested.002` · `primary` · **unapproved**: The seventy-five-move threshold is reached at {move}. No claim necessary under this rule.
- `v5.defence.seventy-five-move.uninterested-but-interested.003` · `primary` · **unapproved**: The rules have finally called time on this sequence with {move}.
- `v5.defence.seventy-five-move.uninterested-but-interested.004` · `consequence` · **unapproved**: No further negotiations after {move}; the move count has settled it.

## defence.legal-draw-claim (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.defence.legal-draw-claim.enthusiastic.001` · `primary` · **unapproved**: The position at {move} supports a legal draw claim. Check whether it was actually exercised.
- `v5.defence.legal-draw-claim.enthusiastic.002` · `primary` · **unapproved**: With {move}, a valid claim is relevant under the configured rules; keep that separate from the recorded finish.
- `v5.defence.legal-draw-claim.enthusiastic.003` · `primary` · **unapproved**: There is a rule-backed opportunity to claim a draw around {move}.
- `v5.defence.legal-draw-claim.enthusiastic.004` · `consequence` · **unapproved**: The claim opportunity around {move} matters, but check the record before saying the game ended that way.

### analytical

- `v5.defence.legal-draw-claim.analytical.001` · `primary` · **unapproved**: A legal draw claim is supported by the rule evidence associated with {move}.
- `v5.defence.legal-draw-claim.analytical.002` · `primary` · **unapproved**: The claim condition at {move} is verified; the game result requires separate confirmation.
- `v5.defence.legal-draw-claim.analytical.003` · `primary` · **unapproved**: A draw claim is legally available in the situation associated with {move}.
- `v5.defence.legal-draw-claim.analytical.004` · `consequence` · **unapproved**: Availability of the claim at {move} does not establish exercise of the claim.

### uninterested

- `v5.defence.legal-draw-claim.uninterested.001` · `primary` · **unapproved**: Legal draw claim at {move}.
- `v5.defence.legal-draw-claim.uninterested.002` · `primary` · **unapproved**: {move}: a valid claim is available.
- `v5.defence.legal-draw-claim.uninterested.003` · `primary` · **unapproved**: Draw claim available at {move}.
- `v5.defence.legal-draw-claim.uninterested.004` · `consequence` · **unapproved**: {move}; claim, not necessarily finish.

### uninterested-but-interested

- `v5.defence.legal-draw-claim.uninterested-but-interested.001` · `primary` · **unapproved**: {move} brings a valid draw claim into play. Whether it ends the game is a separate question.
- `v5.defence.legal-draw-claim.uninterested-but-interested.002` · `primary` · **unapproved**: There is a rule-backed claim around {move}, not just two players being bored.
- `v5.defence.legal-draw-claim.uninterested-but-interested.003` · `primary` · **unapproved**: There is a legitimate way to request a draw at {move}.
- `v5.defence.legal-draw-claim.uninterested-but-interested.004` · `consequence` · **unapproved**: The option exists at {move}. Whether anyone used it remains a separate question.

## defence.stalemate-trap (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.emergency-king-escape (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.defensive-exchange (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.drawn-liquidation (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.preserve-draw (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.preserve-win (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.preserve-resistance (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.avoid-mate (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.luft (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.threaten-counterplay (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.defensive-multi-purpose (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.fortress (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.counter-sacrifice (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.quiet-prophylaxis (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## defence.prevent-back-rank (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.isolated-pawn (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.isolated-pawn.enthusiastic.001` · `primary` · **unapproved**: {observation}. Notice how the pawn will need support from pieces rather than neighbouring pawns.
- `v5.position.isolated-pawn.enthusiastic.002` · `primary` · **unapproved**: {observation}. An isolated pawn can be a target, but it can also offer active play; check the actual position.
- `v5.position.isolated-pawn.enthusiastic.003` · `primary` · **unapproved**: {observation}. Look at whether the square in front of the isolated pawn can be controlled.
- `v5.position.isolated-pawn.enthusiastic.004` · `primary` · **unapproved**: {observation}. Look for piece support: a pawn on a neighbouring file cannot come to its aid.
- `v5.position.isolated-pawn.enthusiastic.005` · `secondary` · **unapproved**: {observation}. The structural question is whether the pawn can advance safely or needs protection.

### analytical

- `v5.position.isolated-pawn.analytical.001` · `primary` · **unapproved**: {observation}. The pawn has no friendly pawn on either adjacent file.
- `v5.position.isolated-pawn.analytical.002` · `primary` · **unapproved**: {observation}. Isolation limits pawn-based support, although the practical weakness depends on piece activity.
- `v5.position.isolated-pawn.analytical.003` · `primary` · **unapproved**: {observation}. Assess whether the isolated pawn can advance or be blockaded.
- `v5.position.isolated-pawn.analytical.004` · `primary` · **unapproved**: {observation}. Without friendly pawns on adjacent files, support must come from pieces.
- `v5.position.isolated-pawn.analytical.005` · `secondary` · **unapproved**: {observation}. Consider mobility and the opponent's ability to attack it before calling it weak.

### uninterested

- `v5.position.isolated-pawn.uninterested.001` · `primary` · **unapproved**: {observation}. Isolated pawn.
- `v5.position.isolated-pawn.uninterested.002` · `primary` · **unapproved**: {observation}. No neighbouring pawn support.
- `v5.position.isolated-pawn.uninterested.003` · `primary` · **unapproved**: {observation}. A potential target.
- `v5.position.isolated-pawn.uninterested.004` · `secondary` · **unapproved**: {observation}. Isolated does not mean lost.

### uninterested-but-interested

- `v5.position.isolated-pawn.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. That pawn has no neighbours on either side.
- `v5.position.isolated-pawn.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. The pawn is doing its own thing; whether that's a problem depends on the pieces.
- `v5.position.isolated-pawn.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. Keep an eye on the lonely pawn, especially if something can sit in front of it.
- `v5.position.isolated-pawn.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. It is a rather solitary arrangement; the pieces may have to help.
- `v5.position.isolated-pawn.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. Being alone is not yet a chess disaster.

## position.doubled-pawns (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.doubled-pawns.enthusiastic.001` · `primary` · **unapproved**: {observation}. Look at whether the front pawn can move without leaving its partner vulnerable.
- `v5.position.doubled-pawns.enthusiastic.002` · `primary` · **unapproved**: {observation}. Doubled pawns sometimes provide useful control despite the awkward file arrangement.
- `v5.position.doubled-pawns.enthusiastic.003` · `primary` · **unapproved**: {observation}. The important question is whether the two pawns restrict each other or offer useful squares.
- `v5.position.doubled-pawns.enthusiastic.004` · `primary` · **unapproved**: {observation}. Two pawns sharing a file cannot protect each other diagonally.
- `v5.position.doubled-pawns.enthusiastic.005` · `secondary` · **unapproved**: {observation}. The extra open lines or control can matter as much as the structural inconvenience.

### analytical

- `v5.position.doubled-pawns.analytical.001` · `primary` · **unapproved**: {observation}. Two friendly pawns occupy the same file.
- `v5.position.doubled-pawns.analytical.002` · `primary` · **unapproved**: {observation}. Doubled pawns cannot defend one another directly along that file.
- `v5.position.doubled-pawns.analytical.003` · `primary` · **unapproved**: {observation}. The structural effect depends on mobility, nearby pawn support and the open files created.
- `v5.position.doubled-pawns.analytical.004` · `primary` · **unapproved**: {observation}. Shared-file pawns do not provide mutual pawn support.
- `v5.position.doubled-pawns.analytical.005` · `secondary` · **unapproved**: {observation}. Assess adjacent-file control and mobility rather than assigning an automatic penalty.

### uninterested

- `v5.position.doubled-pawns.uninterested.001` · `primary` · **unapproved**: {observation}. Doubled pawns.
- `v5.position.doubled-pawns.uninterested.002` · `primary` · **unapproved**: {observation}. Same file, two pawns.
- `v5.position.doubled-pawns.uninterested.003` · `primary` · **unapproved**: {observation}. Check their mobility.
- `v5.position.doubled-pawns.uninterested.004` · `primary` · **unapproved**: {observation}. Pawns share a file.
- `v5.position.doubled-pawns.uninterested.005` · `secondary` · **unapproved**: {observation}. Not automatically a weakness.

### uninterested-but-interested

- `v5.position.doubled-pawns.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. Two pawns have decided to share a lane.
- `v5.position.doubled-pawns.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. That file is a little crowded now.
- `v5.position.doubled-pawns.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The pawns are queued up; the actual inconvenience depends on how they can move.
- `v5.position.doubled-pawns.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. The pawns are queueing, which is not the same as cooperating.
- `v5.position.doubled-pawns.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. An untidy arrangement, perhaps, but let's see whether it does anything useful.

## position.pawn-islands (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.pawn-islands.enthusiastic.001` · `primary` · **unapproved**: {observation}. Notice the gaps between the pawn groups; they can make mutual support harder.
- `v5.position.pawn-islands.enthusiastic.002` · `primary` · **unapproved**: {observation}. Compare which pawn islands need piece support and which can look after themselves.
- `v5.position.pawn-islands.enthusiastic.003` · `primary` · **unapproved**: {observation}. Pawn islands matter most when pieces can attack their unsupported edges.
- `v5.position.pawn-islands.enthusiastic.004` · `primary` · **unapproved**: {observation}. Each separated group may need its own means of support.
- `v5.position.pawn-islands.enthusiastic.005` · `secondary` · **unapproved**: {observation}. Look at which groups can support themselves and which need pieces.

### analytical

- `v5.position.pawn-islands.analytical.001` · `primary` · **unapproved**: {observation}. The pawn groups are separated by files without friendly pawns.
- `v5.position.pawn-islands.analytical.002` · `primary` · **unapproved**: {observation}. Pawns in separate islands cannot form a continuous adjacent-file support structure.
- `v5.position.pawn-islands.analytical.003` · `primary` · **unapproved**: {observation}. The number of islands is descriptive; it does not independently determine the better position.
- `v5.position.pawn-islands.analytical.004` · `primary` · **unapproved**: {observation}. Pawn islands are counted by connected groups of occupied files.
- `v5.position.pawn-islands.analytical.005` · `secondary` · **unapproved**: {observation}. The number of groups alone cannot determine the structure's value.

### uninterested

- `v5.position.pawn-islands.uninterested.001` · `primary` · **unapproved**: {observation}. Separate pawn groups.
- `v5.position.pawn-islands.uninterested.002` · `primary` · **unapproved**: {observation}. Gaps between islands.
- `v5.position.pawn-islands.uninterested.003` · `primary` · **unapproved**: {observation}. Check the exposed edges.
- `v5.position.pawn-islands.uninterested.004` · `secondary` · **unapproved**: {observation}. Count is not an evaluation.

### uninterested-but-interested

- `v5.position.pawn-islands.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The pawns have formed a small archipelago.
- `v5.position.pawn-islands.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Some pawn groups won't be able to borrow support from the neighbours.
- `v5.position.pawn-islands.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. A map of the pawn islands is useful before anyone starts calling them weaknesses.
- `v5.position.pawn-islands.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. Several little territories, each with its own problems.
- `v5.position.pawn-islands.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. Geography is not destiny, even for pawns.

## position.pawn-chain (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.pawn-chain.enthusiastic.001` · `primary` · **unapproved**: {observation}. Follow the chain back to its base; that's often where its support begins.
- `v5.position.pawn-chain.enthusiastic.002` · `primary` · **unapproved**: {observation}. Connected diagonal support is the useful feature here. Check which pawn supports the next one.
- `v5.position.pawn-chain.enthusiastic.003` · `primary` · **unapproved**: {observation}. Look at the squares controlled by the pawns as a group, not just individually.
- `v5.position.pawn-chain.enthusiastic.004` · `primary` · **unapproved**: {observation}. Follow the diagonal support back to the base of the chain.
- `v5.position.pawn-chain.enthusiastic.005` · `secondary` · **unapproved**: {observation}. Changes at the base can affect the pawns further along the chain.

### analytical

- `v5.position.pawn-chain.analytical.001` · `primary` · **unapproved**: {observation}. The chain is defined by diagonal support between friendly pawns.
- `v5.position.pawn-chain.analytical.002` · `primary` · **unapproved**: {observation}. The base of a pawn chain is not supported by the next pawn ahead in the chain.
- `v5.position.pawn-chain.analytical.003` · `primary` · **unapproved**: {observation}. The pawn chain's direction determines the squares controlled and the possible breaks.
- `v5.position.pawn-chain.analytical.004` · `primary` · **unapproved**: {observation}. A chain transfers pawn support forward along a diagonal; the base has no support from earlier members.
- `v5.position.pawn-chain.analytical.005` · `secondary` · **unapproved**: {observation}. The stability of the chain depends in part on its supporting base.

### uninterested

- `v5.position.pawn-chain.uninterested.001` · `primary` · **unapproved**: {observation}. Pawn chain.
- `v5.position.pawn-chain.uninterested.002` · `primary` · **unapproved**: {observation}. Diagonal pawn support.
- `v5.position.pawn-chain.uninterested.003` · `primary` · **unapproved**: {observation}. Note the base.
- `v5.position.pawn-chain.uninterested.004` · `primary` · **unapproved**: {observation}. Follow the supporting pawns.
- `v5.position.pawn-chain.uninterested.005` · `secondary` · **unapproved**: {observation}. Check the base.

### uninterested-but-interested

- `v5.position.pawn-chain.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The pawns have actually organised themselves.
- `v5.position.pawn-chain.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Follow the chain backwards before deciding where it might break.
- `v5.position.pawn-chain.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. A neat little network of pawns covering one another.
- `v5.position.pawn-chain.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. At least some of the pawns have organised themselves into a team.
- `v5.position.pawn-chain.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. The arrangement relies on the pawn at the bottom doing its job.

## position.bishop-pair (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.bishop-pair.enthusiastic.001` · `primary` · **unapproved**: {observation}. Having both bishops gives access to both square colours; open lines can make that particularly useful.
- `v5.position.bishop-pair.enthusiastic.002` · `primary` · **unapproved**: {observation}. Notice what each bishop can reach on its own colour. The pair is valuable only if the position lets it work.
- `v5.position.bishop-pair.enthusiastic.003` · `primary` · **unapproved**: {observation}. The two bishops can complement each other across the board; check how much mobility they have.
- `v5.position.bishop-pair.enthusiastic.004` · `primary` · **unapproved**: {observation}. Together the bishops can reach squares of both colours, which gives them complementary roles.
- `v5.position.bishop-pair.enthusiastic.005` · `secondary` · **unapproved**: {observation}. Open diagonals make a difference to how useful that pair can become.

### analytical

- `v5.position.bishop-pair.analytical.001` · `primary` · **unapproved**: {observation}. Bishops on opposite square colours provide complementary coverage.
- `v5.position.bishop-pair.analytical.002` · `primary` · **unapproved**: {observation}. The bishop pair's practical value depends on the pawn structure and available diagonals.
- `v5.position.bishop-pair.analytical.003` · `primary` · **unapproved**: {observation}. Retaining both bishops permits control of both colour complexes.
- `v5.position.bishop-pair.analytical.004` · `primary` · **unapproved**: {observation}. Opposite-coloured friendly bishops cover complementary diagonals.
- `v5.position.bishop-pair.analytical.005` · `secondary` · **unapproved**: {observation}. Bishop-pair value depends on available diagonals and the structure.

### uninterested

- `v5.position.bishop-pair.uninterested.001` · `primary` · **unapproved**: {observation}. Both bishops.
- `v5.position.bishop-pair.uninterested.002` · `primary` · **unapproved**: {observation}. Both square colours covered by bishops.
- `v5.position.bishop-pair.uninterested.003` · `primary` · **unapproved**: {observation}. Check their diagonals.
- `v5.position.bishop-pair.uninterested.004` · `primary` · **unapproved**: {observation}. Both square colours covered.
- `v5.position.bishop-pair.uninterested.005` · `secondary` · **unapproved**: {observation}. Check their diagonals.

### uninterested-but-interested

- `v5.position.bishop-pair.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The bishops have not had to choose which colour gets the attention.
- `v5.position.bishop-pair.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Two bishops, two colours. Now give them some actual diagonals to work with.
- `v5.position.bishop-pair.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The pair is present; whether it's doing anything spectacular is another question.
- `v5.position.bishop-pair.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. Two bishops, at least no argument over which colour of square to visit.
- `v5.position.bishop-pair.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. Having both bishops is one thing; letting them out is another.

## position.central-control (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.central-control.enthusiastic.001` · `primary` · **unapproved**: {observation}. Central squares often give pieces more options, so notice who can contest them.
- `v5.position.central-control.enthusiastic.002` · `primary` · **unapproved**: {observation}. Look at how the centre connects the two wings of the board.
- `v5.position.central-control.enthusiastic.003` · `primary` · **unapproved**: {observation}. Controlling a central square and occupying it safely are different things; check both.
- `v5.position.central-control.enthusiastic.004` · `primary` · **unapproved**: {observation}. Central influence can give pieces more choices without requiring a pawn to occupy every square.
- `v5.position.central-control.enthusiastic.005` · `secondary` · **unapproved**: {observation}. The useful question is whether a piece can actually use those squares safely.

### analytical

- `v5.position.central-control.analytical.001` · `primary` · **unapproved**: {observation}. The centre is subject to the indicated geometric control.
- `v5.position.central-control.analytical.002` · `primary` · **unapproved**: {observation}. Control of a square does not establish that occupying it is tactically sound.
- `v5.position.central-control.analytical.003` · `primary` · **unapproved**: {observation}. Central coverage is relevant to mobility and possible routes between wings.
- `v5.position.central-control.analytical.004` · `primary` · **unapproved**: {observation}. Control of central squares and occupation of those squares are distinct features.
- `v5.position.central-control.analytical.005` · `secondary` · **unapproved**: {observation}. Geometric central control does not by itself establish a safe entry square.

### uninterested

- `v5.position.central-control.uninterested.001` · `primary` · **unapproved**: {observation}. Central control.
- `v5.position.central-control.uninterested.002` · `primary` · **unapproved**: {observation}. Note the centre squares.
- `v5.position.central-control.uninterested.003` · `primary` · **unapproved**: {observation}. Control, not necessarily safe occupation.
- `v5.position.central-control.uninterested.004` · `primary` · **unapproved**: {observation}. Central influence.
- `v5.position.central-control.uninterested.005` · `secondary` · **unapproved**: {observation}. Control is not access.

### uninterested-but-interested

- `v5.position.central-control.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The centre has become a rather contested bit of real estate.
- `v5.position.central-control.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Useful squares, assuming nobody walks into a tactic trying to use them.
- `v5.position.central-control.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The middle of the board is getting some attention.
- `v5.position.central-control.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. The centre has attracted some attention. Sensible place for it.
- `v5.position.central-control.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. Owning a square in theory and visiting it are different matters.

## position.open-file (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.open-file.enthusiastic.001` · `primary` · **unapproved**: {observation}. An open file gives a rook a route, but check which entry squares are actually usable.
- `v5.position.open-file.enthusiastic.002` · `primary` · **unapproved**: {observation}. Notice the absence of pawns on that file; the long-range pieces can make use of it.
- `v5.position.open-file.enthusiastic.003` · `primary` · **unapproved**: {observation}. Control of an open file is most useful when there is a safe way to penetrate.
- `v5.position.open-file.enthusiastic.004` · `primary` · **unapproved**: {observation}. With no pawns on that file, a rook can look along it subject to the other pieces.
- `v5.position.open-file.enthusiastic.005` · `secondary` · **unapproved**: {observation}. See whether the open file offers a safe entry point, not just an attractive rook square.

### analytical

- `v5.position.open-file.analytical.001` · `primary` · **unapproved**: {observation}. An open file contains no pawns from either side.
- `v5.position.open-file.analytical.002` · `primary` · **unapproved**: {observation}. The file offers vertical lines for rooks and queens; other pieces can still obstruct them.
- `v5.position.open-file.analytical.003` · `primary` · **unapproved**: {observation}. File openness is distinct from control of its entry squares.
- `v5.position.open-file.analytical.004` · `primary` · **unapproved**: {observation}. Absence of pawns provides potential file access for heavy pieces.
- `v5.position.open-file.analytical.005` · `secondary` · **unapproved**: {observation}. File openness should be distinguished from control and penetration.

### uninterested

- `v5.position.open-file.uninterested.001` · `primary` · **unapproved**: {observation}. Open file.
- `v5.position.open-file.uninterested.002` · `primary` · **unapproved**: {observation}. No pawns on the file.
- `v5.position.open-file.uninterested.003` · `primary` · **unapproved**: {observation}. Check the entry squares.
- `v5.position.open-file.uninterested.004` · `primary` · **unapproved**: {observation}. Clear of pawns.
- `v5.position.open-file.uninterested.005` · `secondary` · **unapproved**: {observation}. Entry still matters.

### uninterested-but-interested

- `v5.position.open-file.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. A pawn-free lane for the long-range pieces.
- `v5.position.open-file.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. The file is open, although that doesn't automatically make it a motorway.
- `v5.position.open-file.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. Someone has a lane worth investigating.
- `v5.position.open-file.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. The pawns have left a corridor. The rooks may take an interest.
- `v5.position.open-file.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. A corridor is useful only if there is somewhere worth going.

## position.semi-open-file (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.semi-open-file.enthusiastic.001` · `primary` · **unapproved**: {observation}. With no friendly pawn on that file, a rook may be able to pressure the opposing pawn.
- `v5.position.semi-open-file.enthusiastic.002` · `primary` · **unapproved**: {observation}. A semi-open file often gives a useful target; check whether the rook has a clear path.
- `v5.position.semi-open-file.enthusiastic.003` · `primary` · **unapproved**: {observation}. The file is open from one side's perspective, not both. That distinction matters.
- `v5.position.semi-open-file.enthusiastic.004` · `primary` · **unapproved**: {observation}. The side without a pawn on the file can direct heavy-piece pressure towards the opposing pawn structure.
- `v5.position.semi-open-file.enthusiastic.005` · `secondary` · **unapproved**: {observation}. Check whether the opposing pawn is defended before treating the file as a tactical opportunity.

### analytical

- `v5.position.semi-open-file.analytical.001` · `primary` · **unapproved**: {observation}. The file contains opposing pawns but no friendly pawn for the identified side.
- `v5.position.semi-open-file.analytical.002` · `primary` · **unapproved**: {observation}. A semi-open file can support pressure against opposing pawns if the intervening squares permit it.
- `v5.position.semi-open-file.analytical.003` · `primary` · **unapproved**: {observation}. Unlike a fully open file, this feature is colour-dependent.
- `v5.position.semi-open-file.analytical.004` · `primary` · **unapproved**: {observation}. The friendly pawn absence gives potential line access against opposing pawns.
- `v5.position.semi-open-file.analytical.005` · `secondary` · **unapproved**: {observation}. A semi-open file identifies access, not a guaranteed capture.

### uninterested

- `v5.position.semi-open-file.uninterested.001` · `primary` · **unapproved**: {observation}. Semi-open file.
- `v5.position.semi-open-file.uninterested.002` · `primary` · **unapproved**: {observation}. Open from one side.
- `v5.position.semi-open-file.uninterested.003` · `primary` · **unapproved**: {observation}. Potential pawn pressure.
- `v5.position.semi-open-file.uninterested.004` · `primary` · **unapproved**: {observation}. Half-open file.
- `v5.position.semi-open-file.uninterested.005` · `secondary` · **unapproved**: {observation}. The pawn may be defended.

### uninterested-but-interested

- `v5.position.semi-open-file.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. One side has a lane; the other side still has a pawn in it.
- `v5.position.semi-open-file.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Half-open, not a free pass all the way down the board.
- `v5.position.semi-open-file.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The file comes with a possible target at the other end.
- `v5.position.semi-open-file.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. One side has left the file rather more accessible than the other.
- `v5.position.semi-open-file.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. An inviting file does not come with free pawns.

## position.seventh-rank (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.seventh-rank.enthusiastic.001` · `primary` · **unapproved**: {observation}. A rook on the relative seventh rank can pressure pawns or restrict a king; check which threats are real.
- `v5.position.seventh-rank.enthusiastic.002` · `primary` · **unapproved**: {observation}. Look at the rook's sideways reach on the seventh rank and its available retreat squares.
- `v5.position.seventh-rank.enthusiastic.003` · `primary` · **unapproved**: {observation}. Reaching the seventh rank can be useful, but the rook still needs legal targets and safe squares.
- `v5.position.seventh-rank.enthusiastic.004` · `primary` · **unapproved**: {observation}. From there a rook can potentially attack pawns along the rank and limit the king's space.
- `v5.position.seventh-rank.enthusiastic.005` · `secondary` · **unapproved**: {observation}. Look at the rook's actual targets; rank alone does not prove a win.

### analytical

- `v5.position.seventh-rank.analytical.001` · `primary` · **unapproved**: {observation}. The rook occupies the seventh rank relative to its own colour.
- `v5.position.seventh-rank.analytical.002` · `primary` · **unapproved**: {observation}. Seventh-rank placement may create lateral pressure against the opponent's remaining pawns.
- `v5.position.seventh-rank.analytical.003` · `primary` · **unapproved**: {observation}. Rank occupation alone does not establish a material gain or mating net.
- `v5.position.seventh-rank.analytical.004` · `primary` · **unapproved**: {observation}. Seventh-rank activity can combine lateral pawn pressure with control of nearby king squares.
- `v5.position.seventh-rank.analytical.005` · `secondary` · **unapproved**: {observation}. The rook's effectiveness depends on accessible targets and its security.

### uninterested

- `v5.position.seventh-rank.uninterested.001` · `primary` · **unapproved**: {observation}. Rook on the seventh.
- `v5.position.seventh-rank.uninterested.002` · `primary` · **unapproved**: {observation}. Check lateral threats.
- `v5.position.seventh-rank.uninterested.003` · `primary` · **unapproved**: {observation}. Advanced rook.
- `v5.position.seventh-rank.uninterested.004` · `secondary` · **unapproved**: {observation}. Check the targets.

### uninterested-but-interested

- `v5.position.seventh-rank.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The rook is visiting the other end of town.
- `v5.position.seventh-rank.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. That's an interesting place for a rook to start looking sideways.
- `v5.position.seventh-rank.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The rook has arrived on the seventh; now see whether there's anything worthwhile there.
- `v5.position.seventh-rank.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. A rook has reached the neighbours' front garden.
- `v5.position.seventh-rank.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. Good address for a rook, assuming it can afford to stay.

## position.doubled-rooks (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.doubled-rooks.enthusiastic.001` · `primary` · **unapproved**: {observation}. Rooks aligned on a line can reinforce each other's activity. Check whether the line is clear.
- `v5.position.doubled-rooks.enthusiastic.002` · `primary` · **unapproved**: {observation}. Look for a safe entry square that the doubled rooks can use together.
- `v5.position.doubled-rooks.enthusiastic.003` · `primary` · **unapproved**: {observation}. Two rooks on one line can concentrate pressure, though an obstruction can limit both.
- `v5.position.doubled-rooks.enthusiastic.004` · `primary` · **unapproved**: {observation}. The rooks can reinforce pressure along their common line.
- `v5.position.doubled-rooks.enthusiastic.005` · `secondary` · **unapproved**: {observation}. The next question is whether the line has a useful entry or target.

### analytical

- `v5.position.doubled-rooks.analytical.001` · `primary` · **unapproved**: {observation}. The rooks share the indicated rank or file.
- `v5.position.doubled-rooks.analytical.002` · `primary` · **unapproved**: {observation}. Doubling can consolidate control along a common line where intervening squares permit support.
- `v5.position.doubled-rooks.analytical.003` · `primary` · **unapproved**: {observation}. The alignment establishes geometry, not an unconditional invasion or capture.
- `v5.position.doubled-rooks.analytical.004` · `primary` · **unapproved**: {observation}. Aligned rooks can support a leading rook along the shared file or rank.
- `v5.position.doubled-rooks.analytical.005` · `secondary` · **unapproved**: {observation}. Alignment does not guarantee penetration past opposing pieces.

### uninterested

- `v5.position.doubled-rooks.uninterested.001` · `primary` · **unapproved**: {observation}. Doubled rooks.
- `v5.position.doubled-rooks.uninterested.002` · `primary` · **unapproved**: {observation}. Two rooks on one line.
- `v5.position.doubled-rooks.uninterested.003` · `primary` · **unapproved**: {observation}. Check the path.
- `v5.position.doubled-rooks.uninterested.004` · `primary` · **unapproved**: {observation}. Rooks lined up.
- `v5.position.doubled-rooks.uninterested.005` · `secondary` · **unapproved**: {observation}. Need an entry point.

### uninterested-but-interested

- `v5.position.doubled-rooks.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The rooks have formed a queue with considerably more firepower than a pawn queue.
- `v5.position.doubled-rooks.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Both rooks are attending to the same line.
- `v5.position.doubled-rooks.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. That's a lot of rook on one lane. See what the lane actually leads to.
- `v5.position.doubled-rooks.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. The rooks have finally arranged to travel together.
- `v5.position.doubled-rooks.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. A very organised queue, but where is it going?

## position.hanging-pawns (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.hanging-pawns.enthusiastic.001` · `primary` · **unapproved**: Here's the pawn structure to watch: {observation}. Look at how the pair can support advances without neighbouring pawns.
- `v5.position.hanging-pawns.enthusiastic.002` · `primary` · **unapproved**: {observation}. These pawns can create activity, but their defence deserves attention.
- `v5.position.hanging-pawns.enthusiastic.003` · `primary` · **unapproved**: Notice {observation}. Check the squares opened if one pawn advances.
- `v5.position.hanging-pawns.enthusiastic.004` · `primary` · **unapproved**: {observation}. The pair can offer mobile central pawns, but their stability changes when one advances.
- `v5.position.hanging-pawns.enthusiastic.005` · `secondary` · **unapproved**: {observation}. An advance can create space or expose a pawn; the position decides which matters.

### analytical

- `v5.position.hanging-pawns.analytical.001` · `primary` · **unapproved**: {observation}. Assess the pair's mobility and potential exposure separately.
- `v5.position.hanging-pawns.analytical.002` · `primary` · **unapproved**: The relevant structure is {observation}. Its value depends on the surrounding pieces and available advances.
- `v5.position.hanging-pawns.analytical.003` · `primary` · **unapproved**: {observation}. A hanging-pawn structure alone does not establish a weakness or an advantage.
- `v5.position.hanging-pawns.analytical.004` · `primary` · **unapproved**: {observation}. Evaluate the hanging pawn pair's potential advance and the squares left behind separately.
- `v5.position.hanging-pawns.analytical.005` · `secondary` · **unapproved**: {observation}. Structural value depends on whether advances are adequately supported.

### uninterested

- `v5.position.hanging-pawns.uninterested.001` · `primary` · **unapproved**: {observation}. Watch their advances.
- `v5.position.hanging-pawns.uninterested.002` · `primary` · **unapproved**: Pawn structure: {observation}.
- `v5.position.hanging-pawns.uninterested.003` · `primary` · **unapproved**: {observation}. Check their support.
- `v5.position.hanging-pawns.uninterested.004` · `primary` · **unapproved**: {observation}. Watch the pawn pair.
- `v5.position.hanging-pawns.uninterested.005` · `secondary` · **unapproved**: {observation}. Advance with care.

### uninterested-but-interested

- `v5.position.hanging-pawns.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The pair has no neighbouring pawn colleagues to call on.
- `v5.position.hanging-pawns.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Potentially useful, potentially awkward; the pieces get a vote.
- `v5.position.hanging-pawns.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. Two pawns with quite a bit to organise.
- `v5.position.hanging-pawns.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. Those two pawns have options. Moving one may complicate the other one's day.
- `v5.position.hanging-pawns.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. The pawns are not obliged to become weaknesses just because they have a label.

## position.outpost (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.outpost.enthusiastic.001` · `primary` · **unapproved**: Nice feature to recognise: {observation}. Look at the piece's influence from that square.
- `v5.position.outpost.enthusiastic.002` · `primary` · **unapproved**: {observation}. A protected knight outpost can be a useful base; check which exchanges remain possible.
- `v5.position.outpost.enthusiastic.003` · `primary` · **unapproved**: The important board feature is {observation}. Notice the absence of an enemy pawn that can chase the knight directly.
- `v5.position.outpost.enthusiastic.004` · `primary` · **unapproved**: {observation}. Pawn protection gives a piece a potentially stable foothold, though exchanges can still remove it.
- `v5.position.outpost.enthusiastic.005` · `secondary` · **unapproved**: {observation}. A good foothold matters most if the piece can influence useful squares from it.

### analytical

- `v5.position.outpost.analytical.001` · `primary` · **unapproved**: {observation}. The protected outpost establishes pawn-related stability, not immunity from exchange.
- `v5.position.outpost.analytical.002` · `primary` · **unapproved**: The outpost is described by {observation}. Its strategic value requires assessment of the piece's activity.
- `v5.position.outpost.analytical.003` · `primary` · **unapproved**: {observation}. Pawn protection and the absence of an adjacent attacking pawn distinguish this from a temporary placement.
- `v5.position.outpost.analytical.004` · `primary` · **unapproved**: {observation}. The outpost is resistant to the identified opposing pawn challenge; other attacks remain possible.
- `v5.position.outpost.analytical.005` · `secondary` · **unapproved**: {observation}. Outpost security and piece effectiveness are separate questions.

### uninterested

- `v5.position.outpost.uninterested.001` · `primary` · **unapproved**: {observation}. Protected outpost.
- `v5.position.outpost.uninterested.002` · `primary` · **unapproved**: Outpost: {observation}.
- `v5.position.outpost.uninterested.003` · `primary` · **unapproved**: {observation}. Check possible piece exchanges.
- `v5.position.outpost.uninterested.004` · `primary` · **unapproved**: {observation}. Stable against pawn challenge.
- `v5.position.outpost.uninterested.005` · `secondary` · **unapproved**: {observation}. Check the piece's reach.

### uninterested-but-interested

- `v5.position.outpost.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The knight has a fairly respectable address.
- `v5.position.outpost.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. No immediate pawn eviction; piece exchanges are still on the table.
- `v5.position.outpost.uninterested-but-interested.003` · `primary` · **unapproved**: The knight's accommodation looks interesting: {observation}.
- `v5.position.outpost.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. The accommodation appears fairly secure against pawn challenges.
- `v5.position.outpost.uninterested-but-interested.005` · `primary` · **unapproved**: {observation}. Rather a comfortable address, provided the other pieces don't arrange an eviction.
- `v5.position.outpost.uninterested-but-interested.006` · `secondary` · **unapproved**: {observation}. Lovely square. Now it needs a purpose.

## position.backward-pawn (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.backward-pawn.enthusiastic.001` · `primary` · **unapproved**: Notice {observation}. The pawn's advance and the squares around it are worth inspecting.
- `v5.position.backward-pawn.enthusiastic.002` · `primary` · **unapproved**: {observation}. Look for piece support rather than assuming the pawn must be lost.
- `v5.position.backward-pawn.enthusiastic.003` · `primary` · **unapproved**: Here's a useful structural clue: {observation}. Check whether an advance can become safe later.
- `v5.position.backward-pawn.enthusiastic.004` · `primary` · **unapproved**: {observation}. Advancing a backward pawn may be difficult if the square ahead is controlled and neighbouring support is absent.
- `v5.position.backward-pawn.enthusiastic.005` · `secondary` · **unapproved**: {observation}. An open route for an opposing piece could make the pawn easier to pressure, if the line is available.

### analytical

- `v5.position.backward-pawn.analytical.001` · `primary` · **unapproved**: {observation}. This structural feature constrains the pawn's advance; it does not establish a profitable attack.
- `v5.position.backward-pawn.analytical.002` · `primary` · **unapproved**: The observed backward-pawn feature is {observation}. Assess available support and break opportunities independently.
- `v5.position.backward-pawn.analytical.003` · `primary` · **unapproved**: {observation}. Distinguish the pawn's structural status from its tactical vulnerability.
- `v5.position.backward-pawn.analytical.004` · `primary` · **unapproved**: {observation}. Backwardness concerns the pawn's advance and neighbouring pawn support, not an automatic material loss.
- `v5.position.backward-pawn.analytical.005` · `secondary` · **unapproved**: {observation}. A backward pawn's vulnerability depends on access and its defenders.

### uninterested

- `v5.position.backward-pawn.uninterested.001` · `primary` · **unapproved**: {observation}. Backward pawn.
- `v5.position.backward-pawn.uninterested.002` · `primary` · **unapproved**: {observation}. Check its advance.
- `v5.position.backward-pawn.uninterested.003` · `primary` · **unapproved**: Structural detail: {observation}.
- `v5.position.backward-pawn.uninterested.004` · `primary` · **unapproved**: {observation}. Difficult advance.
- `v5.position.backward-pawn.uninterested.005` · `secondary` · **unapproved**: {observation}. Check access before attacking.

### uninterested-but-interested

- `v5.position.backward-pawn.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. That pawn's neighbours aren't much use for its immediate advance.
- `v5.position.backward-pawn.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. A slightly awkward bit of pawn architecture.
- `v5.position.backward-pawn.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. Not a verdict on the whole position, fortunately.
- `v5.position.backward-pawn.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. That pawn has not been given particularly convenient working conditions.
- `v5.position.backward-pawn.uninterested-but-interested.005` · `primary` · **unapproved**: {observation}. That pawn has been left behind; moving forward may not solve the problem.
- `v5.position.backward-pawn.uninterested-but-interested.006` · `secondary` · **unapproved**: {observation}. It is behind schedule, not necessarily doomed.

## position.king-safety (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.king-safety.enthusiastic.001` · `primary` · **unapproved**: Notice the king's cover: {observation}. Look for actual attacking lines before calling it dangerous.
- `v5.position.king-safety.enthusiastic.002` · `primary` · **unapproved**: {observation}. It's worth checking which enemy pieces can exploit the exposed areas.
- `v5.position.king-safety.enthusiastic.003` · `primary` · **unapproved**: Here's a useful king-safety clue: {observation}. The next question is whether there are concrete threats.
- `v5.position.king-safety.enthusiastic.004` · `primary` · **unapproved**: {observation}. Compare open lines towards the king with the pieces available to defend them.
- `v5.position.king-safety.enthusiastic.005` · `secondary` · **unapproved**: {observation}. Shelter is one part of king safety; concrete checking moves tell us more about immediate danger.

### analytical

- `v5.position.king-safety.analytical.001` · `primary` · **unapproved**: {observation}. Pawn-cover geometry alone does not prove an attack or a mating threat.
- `v5.position.king-safety.analytical.002` · `primary` · **unapproved**: The observed king-safety feature is {observation}. Assess legal checks and attacking access separately.
- `v5.position.king-safety.analytical.003` · `primary` · **unapproved**: {observation}. The structural exposure is distinct from an evaluated tactical risk.
- `v5.position.king-safety.analytical.004` · `primary` · **unapproved**: {observation}. King shelter and attacking access must be evaluated together.
- `v5.position.king-safety.analytical.005` · `secondary` · **unapproved**: {observation}. Pawn cover does not establish whether a legal mating threat exists.

### uninterested

- `v5.position.king-safety.uninterested.001` · `primary` · **unapproved**: {observation}. Check actual threats.
- `v5.position.king-safety.uninterested.002` · `primary` · **unapproved**: King cover: {observation}.
- `v5.position.king-safety.uninterested.003` · `primary` · **unapproved**: {observation}. Not proof of mate.
- `v5.position.king-safety.uninterested.004` · `primary` · **unapproved**: {observation}. Check king cover.
- `v5.position.king-safety.uninterested.005` · `secondary` · **unapproved**: {observation}. No mate claim from shelter alone.

### uninterested-but-interested

- `v5.position.king-safety.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The king's shelter needs inspection, not a premature obituary.
- `v5.position.king-safety.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. The enemy pieces still have to get there.
- `v5.position.king-safety.uninterested-but-interested.003` · `primary` · **unapproved**: The roof is the interesting detail: {observation}. Check for actual leaks.
- `v5.position.king-safety.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. The king's accommodation deserves an inspection, not an eviction notice.
- `v5.position.king-safety.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. An imperfect roof is not evidence of a checkmate.

## position.development (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.development.enthusiastic.001` · `primary` · **unapproved**: {observation}. Bringing pieces into play gives more options; look at the squares the developed piece can influence.
- `v5.position.development.enthusiastic.002` · `primary` · **unapproved**: {observation}. Development is about useful activity, not just leaving the starting square.
- `v5.position.development.enthusiastic.003` · `primary` · **unapproved**: {observation}. Notice the new control and how it may help the remaining pieces join the game.
- `v5.position.development.enthusiastic.004` · `primary` · **unapproved**: {observation}. Bringing pieces into play is useful when their new squares give them a job.
- `v5.position.development.enthusiastic.005` · `secondary` · **unapproved**: {observation}. Activity matters more than simply leaving the starting square.

### analytical

- `v5.position.development.analytical.001` · `primary` · **unapproved**: {observation}. The indicated development changes the piece's available influence.
- `v5.position.development.analytical.002` · `primary` · **unapproved**: {observation}. Evaluate development through mobility and relevant controlled squares.
- `v5.position.development.analytical.003` · `primary` · **unapproved**: {observation}. Moving a piece away from home is useful only insofar as its new placement contributes to the position.
- `v5.position.development.analytical.004` · `primary` · **unapproved**: {observation}. Assess development by the resulting piece activity, not solely the count of moves made.
- `v5.position.development.analytical.005` · `secondary` · **unapproved**: {observation}. Development and effective influence are distinct.

### uninterested

- `v5.position.development.uninterested.001` · `primary` · **unapproved**: {observation}. Development.
- `v5.position.development.uninterested.002` · `primary` · **unapproved**: {observation}. Piece brought into play.
- `v5.position.development.uninterested.003` · `primary` · **unapproved**: {observation}. New activity.
- `v5.position.development.uninterested.004` · `primary` · **unapproved**: {observation}. Piece development.
- `v5.position.development.uninterested.005` · `secondary` · **unapproved**: {observation}. Activity matters.

### uninterested-but-interested

- `v5.position.development.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. Another piece has finally clocked in.
- `v5.position.development.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. The starting rank is gradually losing its tenants.
- `v5.position.development.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. A piece is out doing something. That is the point of development, after all.
- `v5.position.development.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. Someone has joined the game. Let's see what they contribute.
- `v5.position.development.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. Turning up is a start, not the whole assignment.

## position.connected-rooks (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.connected-rooks.enthusiastic.001` · `primary` · **unapproved**: {observation}. The rooks can now support one another along their shared line.
- `v5.position.connected-rooks.enthusiastic.002` · `primary` · **unapproved**: {observation}. With the intervening squares clear, it's easier to coordinate the rooks.
- `v5.position.connected-rooks.enthusiastic.003` · `primary` · **unapproved**: {observation}. Connected rooks are a useful milestone; now look at which files they can contest.
- `v5.position.connected-rooks.enthusiastic.004` · `primary` · **unapproved**: {observation}. With no piece between them, the rooks can support one another along the line.
- `v5.position.connected-rooks.enthusiastic.005` · `secondary` · **unapproved**: {observation}. Connection gives flexibility, but it does not pick the best file for either rook.

### analytical

- `v5.position.connected-rooks.analytical.001` · `primary` · **unapproved**: {observation}. A clear shared line connects the two rooks.
- `v5.position.connected-rooks.analytical.002` · `primary` · **unapproved**: {observation}. The rooks have unobstructed mutual geometric coverage.
- `v5.position.connected-rooks.analytical.003` · `primary` · **unapproved**: {observation}. Their connection permits coordination without establishing a specific tactical gain.
- `v5.position.connected-rooks.analytical.004` · `primary` · **unapproved**: {observation}. Connection permits mutual rook protection along the unobstructed rank or file.
- `v5.position.connected-rooks.analytical.005` · `secondary` · **unapproved**: {observation}. Mutual protection is distinct from effective rook placement.

### uninterested

- `v5.position.connected-rooks.uninterested.001` · `primary` · **unapproved**: {observation}. Rooks connected.
- `v5.position.connected-rooks.uninterested.002` · `primary` · **unapproved**: {observation}. Clear line between rooks.
- `v5.position.connected-rooks.uninterested.003` · `primary` · **unapproved**: {observation}. Mutual coverage.
- `v5.position.connected-rooks.uninterested.004` · `secondary` · **unapproved**: {observation}. Placement still matters.

### uninterested-but-interested

- `v5.position.connected-rooks.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The rooks can finally see each other.
- `v5.position.connected-rooks.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. No pieces left in the way of that conversation.
- `v5.position.connected-rooks.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. Rook-to-rook communications are operational.
- `v5.position.connected-rooks.uninterested-but-interested.004` · `secondary` · **unapproved**: {observation}. They have made contact. The next question is where to go.

## position.limited-king-cover (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.position.limited-king-cover.enthusiastic.001` · `primary` · **unapproved**: {observation}. Notice the gaps in the king's cover; check for real entry squares and forcing checks.
- `v5.position.limited-king-cover.enthusiastic.002` · `primary` · **unapproved**: {observation}. Less pawn shelter makes it especially useful to inspect the opponent's attacking lines.
- `v5.position.limited-king-cover.enthusiastic.003` · `primary` · **unapproved**: {observation}. The king's cover is limited, but the practical danger depends on what can reach it.
- `v5.position.limited-king-cover.enthusiastic.004` · `primary` · **unapproved**: {observation}. Fewer pawn barriers can leave more routes to the king; check whether opposing pieces can use them.
- `v5.position.limited-king-cover.enthusiastic.005` · `secondary` · **unapproved**: {observation}. A king may still be safe if the opponent cannot bring pieces to the exposed lines.

### analytical

- `v5.position.limited-king-cover.analytical.001` · `primary` · **unapproved**: {observation}. The indicated king shelter has limited coverage.
- `v5.position.limited-king-cover.analytical.002` · `primary` · **unapproved**: {observation}. Reduced cover is a structural feature, not proof of a mating attack.
- `v5.position.limited-king-cover.analytical.003` · `primary` · **unapproved**: {observation}. Assess whether the exposed squares are accessible to opposing pieces.
- `v5.position.limited-king-cover.analytical.004` · `primary` · **unapproved**: {observation}. Limited pawn shelter identifies potential access, not a confirmed attack.
- `v5.position.limited-king-cover.analytical.005` · `secondary` · **unapproved**: {observation}. Evaluate actual attacking access before concluding that the reduced cover is dangerous.

### uninterested

- `v5.position.limited-king-cover.uninterested.001` · `primary` · **unapproved**: {observation}. Limited king cover.
- `v5.position.limited-king-cover.uninterested.002` · `primary` · **unapproved**: {observation}. Gaps near the king.
- `v5.position.limited-king-cover.uninterested.003` · `primary` · **unapproved**: {observation}. Check actual threats.
- `v5.position.limited-king-cover.uninterested.004` · `primary` · **unapproved**: {observation}. Sparse shelter.
- `v5.position.limited-king-cover.uninterested.005` · `secondary` · **unapproved**: {observation}. Check attacking access.

### uninterested-but-interested

- `v5.position.limited-king-cover.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The king's shelter has a few missing panels.
- `v5.position.limited-king-cover.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Not much cover there; the attackers still need a way in.
- `v5.position.limited-king-cover.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The king's security arrangements deserve an inspection.
- `v5.position.limited-king-cover.uninterested-but-interested.004` · `primary` · **unapproved**: {observation}. Rather minimalist accommodation for a king.
- `v5.position.limited-king-cover.uninterested-but-interested.005` · `secondary` · **unapproved**: {observation}. Not much shelter, but the visitors still need to get there.

## position.space (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.weak-square (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.pawn-break (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.exchange-decision (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.piece-coordination (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.restricted-piece (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.structural-weakness (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.positional-compensation (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.game-phase (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.king-shelter-destruction (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.weak-bishop (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.strong-bishop (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.knight-bishop-comparison (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.worst-placed-piece (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.minority-attack (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.structural-blockade (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.overextension (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## position.weak-colour-complex (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.opposition (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.endgame.opposition.enthusiastic.001` · `primary` · **unapproved**: {observation}. Notice whose turn it is; in king-and-pawn endings, that can change who has to yield ground.
- `v5.endgame.opposition.enthusiastic.002` · `primary` · **unapproved**: {observation}. The king geometry is important here, but opposition is a means of gaining entry, not an automatic win.
- `v5.endgame.opposition.enthusiastic.003` · `primary` · **unapproved**: {observation}. Whose turn it is can determine which king has to yield a square.
- `v5.endgame.opposition.enthusiastic.004` · `consequence` · **unapproved**: {observation}. If the side to move must give way, the other king may gain access; calculate the available pawn moves first.

### analytical

- `v5.endgame.opposition.analytical.001` · `primary` · **unapproved**: {observation}. Opposition depends on king placement and the side to move.
- `v5.endgame.opposition.analytical.002` · `primary` · **unapproved**: {observation}. Assess the available pawn moves and legal king entries before deriving an outcome from opposition.
- `v5.endgame.opposition.analytical.003` · `primary` · **unapproved**: {observation}. Opposition is a king-placement and move-order relationship; evaluate other legal moves too.
- `v5.endgame.opposition.analytical.004` · `consequence` · **unapproved**: {observation}. Opposition can create access only if the move order and available waiting moves permit it.

### uninterested

- `v5.endgame.opposition.uninterested.001` · `primary` · **unapproved**: {observation}. Opposition.
- `v5.endgame.opposition.uninterested.002` · `primary` · **unapproved**: {observation}. Whose move matters.
- `v5.endgame.opposition.uninterested.003` · `primary` · **unapproved**: {observation}. Turn matters.
- `v5.endgame.opposition.uninterested.004` · `consequence` · **unapproved**: {observation}. Check waiting moves.

### uninterested-but-interested

- `v5.endgame.opposition.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The kings are facing a standoff. Someone has to move first.
- `v5.endgame.opposition.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. In this little staring contest, the legal move list decides who blinks.
- `v5.endgame.opposition.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. A staring contest, except somebody may have to blink.
- `v5.endgame.opposition.uninterested-but-interested.004` · `consequence` · **unapproved**: {observation}. The kings' little dispute may hinge on a pawn move elsewhere.

## endgame.pawn-race (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.endgame.pawn-race.enthusiastic.001` · `primary` · **unapproved**: {observation}. Count tempi to promotion and include checks, captures and the side to move.
- `v5.endgame.pawn-race.enthusiastic.002` · `primary` · **unapproved**: {observation}. A pawn race can turn on a single move. Compare the legal routes rather than guessing from distance.
- `v5.endgame.pawn-race.enthusiastic.003` · `primary` · **unapproved**: {observation}. Count the promotion turns for both sides, including whether a promotion gives check.
- `v5.endgame.pawn-race.enthusiastic.004` · `consequence` · **unapproved**: {observation}. Reaching the last rank first is not always enough; the new piece's immediate threats matter.

### analytical

- `v5.endgame.pawn-race.analytical.001` · `primary` · **unapproved**: {observation}. Promotion timing must be calculated from legal alternating moves.
- `v5.endgame.pawn-race.analytical.002` · `primary` · **unapproved**: {observation}. The race geometry does not alone establish which promotion determines the outcome.
- `v5.endgame.pawn-race.analytical.003` · `primary` · **unapproved**: {observation}. Compare the legal promotion tempi and any forcing moves that change the race.
- `v5.endgame.pawn-race.analytical.004` · `consequence` · **unapproved**: {observation}. Promotion order and resulting forcing moves both affect the outcome.

### uninterested

- `v5.endgame.pawn-race.uninterested.001` · `primary` · **unapproved**: {observation}. Pawn race.
- `v5.endgame.pawn-race.uninterested.002` · `primary` · **unapproved**: {observation}. Count the tempi.
- `v5.endgame.pawn-race.uninterested.003` · `primary` · **unapproved**: {observation}. Count tempi.
- `v5.endgame.pawn-race.uninterested.004` · `consequence` · **unapproved**: {observation}. First promotion isn't proof.

### uninterested-but-interested

- `v5.endgame.pawn-race.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The pawns are racing, and the starting order matters.
- `v5.endgame.pawn-race.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Before awarding a medal, count the actual moves to the finish.
- `v5.endgame.pawn-race.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. A race in which giving check can change the timetable.
- `v5.endgame.pawn-race.uninterested-but-interested.004` · `consequence` · **unapproved**: {observation}. First across the line does not necessarily win the event.

## endgame.rook-behind-passer (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.endgame.rook-behind-passer.enthusiastic.001` · `primary` · **unapproved**: {observation}. A rook behind a passer can maintain contact along its file as the pawn advances, if the line stays clear.
- `v5.endgame.rook-behind-passer.enthusiastic.002` · `primary` · **unapproved**: {observation}. Notice the relationship between rook and passer; the exact checks and captures still need calculation.
- `v5.endgame.rook-behind-passer.enthusiastic.003` · `primary` · **unapproved**: {observation}. A rook behind a passer can keep contact along the file as the pawn advances.
- `v5.endgame.rook-behind-passer.enthusiastic.004` · `consequence` · **unapproved**: {observation}. That placement can support a friendly passer or pressure an enemy passer; check which side owns the pawn.

### analytical

- `v5.endgame.rook-behind-passer.analytical.001` · `primary` · **unapproved**: {observation}. The rook is situated behind the passed pawn relative to its direction of advance.
- `v5.endgame.rook-behind-passer.analytical.002` · `primary` · **unapproved**: {observation}. The shared file can permit long-range support or pressure depending on which side owns the rook.
- `v5.endgame.rook-behind-passer.analytical.003` · `primary` · **unapproved**: {observation}. A rear rook retains line access as the passed pawn moves away from it, subject to intervening pieces.
- `v5.endgame.rook-behind-passer.analytical.004` · `consequence` · **unapproved**: {observation}. The utility of rear placement depends on pawn ownership, obstruction and counterplay.

### uninterested

- `v5.endgame.rook-behind-passer.uninterested.001` · `primary` · **unapproved**: {observation}. Rook behind passer.
- `v5.endgame.rook-behind-passer.uninterested.002` · `primary` · **unapproved**: {observation}. Follow the file.
- `v5.endgame.rook-behind-passer.uninterested.003` · `primary` · **unapproved**: {observation}. Rook behind the pawn.
- `v5.endgame.rook-behind-passer.uninterested.004` · `consequence` · **unapproved**: {observation}. Ownership matters.

### uninterested-but-interested

- `v5.endgame.rook-behind-passer.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The rook is following the pawn from behind.
- `v5.endgame.rook-behind-passer.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Rook and passer are on the same route, with the rook in the rear.
- `v5.endgame.rook-behind-passer.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. For once the rook has chosen to follow rather than get in the way.
- `v5.endgame.rook-behind-passer.uninterested-but-interested.004` · `consequence` · **unapproved**: {observation}. Escort or pursuit? It depends whose pawn that is.

## endgame.opposite-bishops (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.endgame.opposite-bishops.enthusiastic.001` · `primary` · **unapproved**: {observation}. Opposite-coloured bishops cannot contest each other's squares directly; see how that affects the pawn structure.
- `v5.endgame.opposite-bishops.enthusiastic.002` · `primary` · **unapproved**: {observation}. This bishop geometry can offer defensive resources, but it doesn't guarantee a draw.
- `v5.endgame.opposite-bishops.enthusiastic.003` · `primary` · **unapproved**: {observation}. Each bishop operates on squares the opposing bishop cannot directly contest.
- `v5.endgame.opposite-bishops.enthusiastic.004` · `consequence` · **unapproved**: {observation}. Defensive blockades can be strong in some endings, but opposite-coloured bishops alone do not settle the result.

### analytical

- `v5.endgame.opposite-bishops.analytical.001` · `primary` · **unapproved**: {observation}. The remaining bishops operate on opposite square colours.
- `v5.endgame.opposite-bishops.analytical.002` · `primary` · **unapproved**: {observation}. Opposite-coloured bishops cannot directly challenge each other on a square; the outcome depends on the rest of the position.
- `v5.endgame.opposite-bishops.analytical.003` · `primary` · **unapproved**: {observation}. Opposite-coloured bishops cannot directly challenge one another on the same square colour.
- `v5.endgame.opposite-bishops.analytical.004` · `consequence` · **unapproved**: {observation}. A draw tendency in some opposite-bishop endings is not a position-specific result.

### uninterested

- `v5.endgame.opposite-bishops.uninterested.001` · `primary` · **unapproved**: {observation}. Opposite-coloured bishops.
- `v5.endgame.opposite-bishops.uninterested.002` · `primary` · **unapproved**: {observation}. Separate colour complexes.
- `v5.endgame.opposite-bishops.uninterested.003` · `primary` · **unapproved**: {observation}. Bishops on different colours.
- `v5.endgame.opposite-bishops.uninterested.004` · `consequence` · **unapproved**: {observation}. Not an automatic draw.

### uninterested-but-interested

- `v5.endgame.opposite-bishops.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The bishops are working in different departments.
- `v5.endgame.opposite-bishops.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Neither bishop can visit the other's colour. That can make the ending unusual.
- `v5.endgame.opposite-bishops.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The bishops are practically living on different boards.
- `v5.endgame.opposite-bishops.uninterested-but-interested.004` · `consequence` · **unapproved**: {observation}. This is not a draw certificate, however convenient that would be.

## endgame.rook-cutoff (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.endgame.rook-cutoff.enthusiastic.001` · `primary` · **unapproved**: {observation}. The rook's line is worth following because it restricts the king's route.
- `v5.endgame.rook-cutoff.enthusiastic.002` · `primary` · **unapproved**: Look at {observation}. Restricting the opposing king can be useful without proving a winning endgame.
- `v5.endgame.rook-cutoff.enthusiastic.003` · `primary` · **unapproved**: {observation}. The rook's line matters because it restricts the opposing king's route.
- `v5.endgame.rook-cutoff.enthusiastic.004` · `consequence` · **unapproved**: {observation}. Restricted king access can help a passer, but inspect whether the rook can maintain the cutoff.

### analytical

- `v5.endgame.rook-cutoff.analytical.001` · `primary` · **unapproved**: {observation}. The cutoff is a verified restriction on the king's access across the rook's line.
- `v5.endgame.rook-cutoff.analytical.002` · `primary` · **unapproved**: The observed rook-cutoff feature is {observation}. A theoretical outcome requires additional evidence.
- `v5.endgame.rook-cutoff.analytical.003` · `primary` · **unapproved**: {observation}. The cutoff denies crossing squares while the rook maintains control of the relevant line.
- `v5.endgame.rook-cutoff.analytical.004` · `consequence` · **unapproved**: {observation}. The practical effect depends on persistence of the line and alternative king routes.

### uninterested

- `v5.endgame.rook-cutoff.uninterested.001` · `primary` · **unapproved**: {observation}. Rook cutoff.
- `v5.endgame.rook-cutoff.uninterested.002` · `primary` · **unapproved**: Cutoff: {observation}.
- `v5.endgame.rook-cutoff.uninterested.003` · `primary` · **unapproved**: {observation}. King cut off.
- `v5.endgame.rook-cutoff.uninterested.004` · `consequence` · **unapproved**: {observation}. Check if the cutoff holds.

### uninterested-but-interested

- `v5.endgame.rook-cutoff.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The king has a rook-shaped barrier to consider.
- `v5.endgame.rook-cutoff.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. The rook is doing border control, not issuing a winning certificate.
- `v5.endgame.rook-cutoff.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The rook has put up a boundary and the king cannot simply stroll across it.
- `v5.endgame.rook-cutoff.uninterested-but-interested.004` · `consequence` · **unapproved**: {observation}. A useful fence if nobody can take it down.

## endgame.distant-opposition (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.endgame.distant-opposition.enthusiastic.p4-001` · `primary` · **unapproved**: A useful king-ending feature to spot: {observation}. Check whose turn it is before drawing a conclusion.
- `v5.endgame.distant-opposition.enthusiastic.p4-002` · `primary` · **unapproved**: {observation}. Try tracing the unobstructed line between the kings before choosing a route.
- `v5.endgame.distant-opposition.enthusiastic.p4-003` · `consequence` · **unapproved**: {observation}. Think about what happens if the kings approach each other, but check the pawn moves and tempo first.
- `v5.endgame.distant-opposition.enthusiastic.p4-004` · `primary` · **unapproved**: {observation}. Opposition is a way to reason about king access; use it alongside legal pawn moves.

### analytical

- `v5.endgame.distant-opposition.analytical.p4-001` · `primary` · **unapproved**: {observation}. The king spacing is relevant to opposition; the move order determines its practical significance.
- `v5.endgame.distant-opposition.analytical.p4-002` · `primary` · **unapproved**: {observation}. The unobstructed spacing is the observed feature, independent of an exact endgame result.
- `v5.endgame.distant-opposition.analytical.p4-003` · `consequence` · **unapproved**: {observation}. Distant opposition alone does not establish that a particular side can force entry.
- `v5.endgame.distant-opposition.analytical.p4-004` · `primary` · **unapproved**: {observation}. Treat the opposition as a geometrical cue when assessing possible king routes.

### uninterested

- `v5.endgame.distant-opposition.uninterested.p4-001` · `primary` · **unapproved**: {observation}. Distant opposition.
- `v5.endgame.distant-opposition.uninterested.p4-002` · `primary` · **unapproved**: {observation}. Check the spacing.
- `v5.endgame.distant-opposition.uninterested.p4-003` · `consequence` · **unapproved**: {observation}. No result implied.
- `v5.endgame.distant-opposition.uninterested.p4-004` · `primary` · **unapproved**: {observation}. King routes next.

### uninterested-but-interested

- `v5.endgame.distant-opposition.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {observation}. The kings are having an argument from a distance.
- `v5.endgame.distant-opposition.uninterested-but-interested.p4-002` · `primary` · **unapproved**: {observation}. Apparently the space between the kings matters as much as where they stand.
- `v5.endgame.distant-opposition.uninterested-but-interested.p4-003` · `consequence` · **unapproved**: {observation}. A useful arrangement, not an automatic verdict on the ending.
- `v5.endgame.distant-opposition.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {observation}. The next move may be more important than the attractive symmetry.

## endgame.wrong-bishop-rook-pawn (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.endgame.wrong-bishop-rook-pawn.enthusiastic.p4-001` · `primary` · **unapproved**: Important endgame detail: {observation}. The promotion corner is worth checking carefully.
- `v5.endgame.wrong-bishop-rook-pawn.enthusiastic.p4-002` · `primary` · **unapproved**: {observation}. Before judging the ending, see whether the defending king can actually reach the corner.
- `v5.endgame.wrong-bishop-rook-pawn.enthusiastic.p4-003` · `consequence` · **unapproved**: {observation}. This is a warning to examine the promotion route, not proof of a draw.
- `v5.endgame.wrong-bishop-rook-pawn.enthusiastic.p4-004` · `primary` · **unapproved**: {observation}. Compare the corner square with the bishop's colour before calculating promotion.
- `v5.endgame.wrong-bishop-rook-pawn.enthusiastic.p4-005` · `primary` · **unapproved**: {observation}. The bishop cannot cover the promotion corner; check whether the defending king can reach it.

### analytical

- `v5.endgame.wrong-bishop-rook-pawn.analytical.p4-001` · `primary` · **unapproved**: {observation}. The bishop cannot control the rook pawn's promotion square by its colour alone.
- `v5.endgame.wrong-bishop-rook-pawn.analytical.p4-002` · `primary` · **unapproved**: {observation}. Access to the promotion corner and the remaining material must be assessed separately.
- `v5.endgame.wrong-bishop-rook-pawn.analytical.p4-003` · `consequence` · **unapproved**: {observation}. The colour mismatch is geometric; no theoretical outcome follows without the complete position.
- `v5.endgame.wrong-bishop-rook-pawn.analytical.p4-004` · `primary` · **unapproved**: {observation}. The mismatch identifies a limitation on direct bishop control of the corner.

### uninterested

- `v5.endgame.wrong-bishop-rook-pawn.uninterested.p4-001` · `primary` · **unapproved**: {observation}. Wrong-coloured bishop.
- `v5.endgame.wrong-bishop-rook-pawn.uninterested.p4-002` · `primary` · **unapproved**: {observation}. Check king access.
- `v5.endgame.wrong-bishop-rook-pawn.uninterested.p4-003` · `consequence` · **unapproved**: {observation}. Not a draw verdict.
- `v5.endgame.wrong-bishop-rook-pawn.uninterested.p4-004` · `primary` · **unapproved**: {observation}. Corner colour matters.

### uninterested-but-interested

- `v5.endgame.wrong-bishop-rook-pawn.uninterested-but-interested.p4-001` · `primary` · **unapproved**: {observation}. The bishop has drawn the wrong colour for the promotion corner.
- `v5.endgame.wrong-bishop-rook-pawn.uninterested-but-interested.p4-002` · `primary` · **unapproved**: {observation}. The wrong bishop matters, but the defending king still has to do its part.
- `v5.endgame.wrong-bishop-rook-pawn.uninterested-but-interested.p4-003` · `consequence` · **unapproved**: {observation}. The endgame textbook has a relevant chapter, not necessarily the final answer.
- `v5.endgame.wrong-bishop-rook-pawn.uninterested-but-interested.p4-004` · `primary` · **unapproved**: {observation}. The pawn has a destination the bishop cannot directly cover.

## endgame.king-activity (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.endgame.king-activity.enthusiastic.001` · `primary` · **unapproved**: {observation}. In the endgame, the king can be an active piece. Look at the legal entry squares.
- `v5.endgame.king-activity.enthusiastic.002` · `primary` · **unapproved**: {observation}. King activity is useful when it can reach pawns or important squares safely.
- `v5.endgame.king-activity.enthusiastic.003` · `primary` · **unapproved**: {observation}. The king can do useful work in an ending by controlling squares and supporting pawns.
- `v5.endgame.king-activity.enthusiastic.004` · `consequence` · **unapproved**: {observation}. A more active king may help win space, but the concrete pawn and checking threats still matter.

### analytical

- `v5.endgame.king-activity.analytical.001` · `primary` · **unapproved**: {observation}. The king's indicated activity is relevant to access and control in the ending.
- `v5.endgame.king-activity.analytical.002` · `primary` · **unapproved**: {observation}. King placement must be evaluated against legal opposing threats and available routes.
- `v5.endgame.king-activity.analytical.003` · `primary` · **unapproved**: {observation}. King activity concerns legal access and influence in the reduced-material position.
- `v5.endgame.king-activity.analytical.004` · `consequence` · **unapproved**: {observation}. King access alone cannot establish the theoretical result.

### uninterested

- `v5.endgame.king-activity.uninterested.001` · `primary` · **unapproved**: {observation}. Active king.
- `v5.endgame.king-activity.uninterested.002` · `primary` · **unapproved**: {observation}. Check the king's route.
- `v5.endgame.king-activity.uninterested.003` · `consequence` · **unapproved**: {observation}. Activity isn't a win.

### uninterested-but-interested

- `v5.endgame.king-activity.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The king has finally been given an actual job.
- `v5.endgame.king-activity.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Less hiding behind the pawns, more joining the endgame.
- `v5.endgame.king-activity.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The king has finally found a job beyond staying out of trouble.
- `v5.endgame.king-activity.uninterested-but-interested.004` · `consequence` · **unapproved**: {observation}. An energetic king is nice. It still needs a result.

## endgame.king-support (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.endgame.king-support.enthusiastic.001` · `primary` · **unapproved**: {observation}. The king's support matters here; follow the pawn's advance and the squares the king can cover.
- `v5.endgame.king-support.enthusiastic.002` · `primary` · **unapproved**: {observation}. See how the king and pawn can work together, provided the next moves are legal and safe.
- `v5.endgame.king-support.enthusiastic.003` · `primary` · **unapproved**: {observation}. The king's proximity can make a pawn harder to capture or help prepare an advance.
- `v5.endgame.king-support.enthusiastic.004` · `consequence` · **unapproved**: {observation}. Check the square ahead before advancing; protection of the current square isn't enough.

### analytical

- `v5.endgame.king-support.analytical.001` · `primary` · **unapproved**: {observation}. The king supplies the indicated pawn support in the position.
- `v5.endgame.king-support.analytical.002` · `primary` · **unapproved**: {observation}. King support changes the pawn's protection and possible entry squares without proving promotion.
- `v5.endgame.king-support.analytical.003` · `primary` · **unapproved**: {observation}. The king supplies local pawn protection and access to relevant squares.
- `v5.endgame.king-support.analytical.004` · `consequence` · **unapproved**: {observation}. Current king support does not imply control of every promotion square.

### uninterested

- `v5.endgame.king-support.uninterested.001` · `primary` · **unapproved**: {observation}. King supports the pawn.
- `v5.endgame.king-support.uninterested.002` · `primary` · **unapproved**: {observation}. King and pawn coordination.
- `v5.endgame.king-support.uninterested.003` · `consequence` · **unapproved**: {observation}. Check the next square.

### uninterested-but-interested

- `v5.endgame.king-support.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The pawn has a rather senior escort.
- `v5.endgame.king-support.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. The king is helping with the pawn's journey, not just watching from afar.
- `v5.endgame.king-support.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The pawn has acquired royal assistance.
- `v5.endgame.king-support.uninterested-but-interested.004` · `consequence` · **unapproved**: {observation}. Royal company is helpful, not a guarantee of safe passage.

## endgame.endgame-simplification (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {observation}.

### enthusiastic

- `v5.endgame.endgame-simplification.enthusiastic.001` · `primary` · **unapproved**: {observation}. Fewer pieces can make the pawn ending easier to calculate, but check the resulting position before preferring an exchange.
- `v5.endgame.endgame-simplification.enthusiastic.002` · `primary` · **unapproved**: {observation}. Look at what remains after simplification; the new material balance and king activity matter more than the exchange itself.
- `v5.endgame.endgame-simplification.enthusiastic.003` · `primary` · **unapproved**: {observation}. With fewer pieces, the remaining pawn structure and king placement become more important.
- `v5.endgame.endgame-simplification.enthusiastic.004` · `consequence` · **unapproved**: {observation}. Before judging the exchange, check what the new ending actually offers both sides.

### analytical

- `v5.endgame.endgame-simplification.analytical.001` · `primary` · **unapproved**: {observation}. The exchange reduces complexity; the resulting endgame requires independent evaluation.
- `v5.endgame.endgame-simplification.analytical.002` · `primary` · **unapproved**: {observation}. Simplification changes the remaining material and available tactics without automatically favouring either side.
- `v5.endgame.endgame-simplification.analytical.003` · `primary` · **unapproved**: {observation}. Simplification changes the relevant endgame features and requires a fresh evaluation.
- `v5.endgame.endgame-simplification.analytical.004` · `consequence` · **unapproved**: {observation}. Reduced material does not establish whether the exchange improves the outcome.

### uninterested

- `v5.endgame.endgame-simplification.uninterested.001` · `primary` · **unapproved**: {observation}. Simplification.
- `v5.endgame.endgame-simplification.uninterested.002` · `primary` · **unapproved**: {observation}. Evaluate what's left.
- `v5.endgame.endgame-simplification.uninterested.003` · `primary` · **unapproved**: {observation}. Fewer pieces now.
- `v5.endgame.endgame-simplification.uninterested.004` · `consequence` · **unapproved**: {observation}. Reassess the ending.

### uninterested-but-interested

- `v5.endgame.endgame-simplification.uninterested-but-interested.001` · `primary` · **unapproved**: {observation}. The board has been decluttered. That doesn't automatically solve the ending.
- `v5.endgame.endgame-simplification.uninterested-but-interested.002` · `primary` · **unapproved**: {observation}. Fewer pieces to worry about, possibly more important pawns to worry about.
- `v5.endgame.endgame-simplification.uninterested-but-interested.003` · `primary` · **unapproved**: {observation}. The board has cleared up. The problems may not have.
- `v5.endgame.endgame-simplification.uninterested-but-interested.004` · `consequence` · **unapproved**: {observation}. Less furniture, not necessarily a better room.

## endgame.rule-of-square (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.pawns-in-race (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.triangulation (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.zugzwang (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.corresponding-squares (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.key-squares (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.shoulder-block (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.outflanking (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.lucena (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.philidor (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.rook-ending-technique (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.queen-versus-pawn (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.exact-endgame-result (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## endgame.tablebase-result (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {observation}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## lifecycle.available (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.lifecycle.available.enthusiastic.001` · `continuation` · **unapproved**: There is a tactical option with {move}. Follow its continuation before deciding whether to play it.
- `v5.lifecycle.available.enthusiastic.002` · `continuation` · **unapproved**: {move} is an available tactical idea, not something that has necessarily happened in the game.
- `v5.lifecycle.available.enthusiastic.003` · `continuation` · **unapproved**: There's a tactical candidate in {move}; explore it before assuming it has been played.
- `v5.lifecycle.available.enthusiastic.004` · `consequence` · **unapproved**: If the candidate {move} is followed by {reply}, the line gives this result: {payoff}.

### analytical

- `v5.lifecycle.available.analytical.001` · `continuation` · **unapproved**: The tactical option {move} is available from the relevant root position.
- `v5.lifecycle.available.analytical.002` · `continuation` · **unapproved**: {move} is a supported candidate; its availability is distinct from execution.
- `v5.lifecycle.available.analytical.003` · `continuation` · **unapproved**: {move} is available as an option from the position, not an executed move.
- `v5.lifecycle.available.analytical.004` · `consequence` · **unapproved**: The consequence of the available candidate {move} is conditional on {reply}: {payoff}.

### uninterested

- `v5.lifecycle.available.uninterested.001` · `continuation` · **unapproved**: {move} is available.
- `v5.lifecycle.available.uninterested.002` · `continuation` · **unapproved**: Possible tactic: {move}.
- `v5.lifecycle.available.uninterested.003` · `consequence` · **unapproved**: Try {move}; if {reply}, {payoff}.

### uninterested-but-interested

- `v5.lifecycle.available.uninterested-but-interested.001` · `continuation` · **unapproved**: {move} is on the tactical menu. Nobody has ordered it yet.
- `v5.lifecycle.available.uninterested-but-interested.002` · `continuation` · **unapproved**: There's an option with {move}; let's not confuse the preview with the game.
- `v5.lifecycle.available.uninterested-but-interested.003` · `continuation` · **unapproved**: {move} is on the menu, not yet on the board.
- `v5.lifecycle.available.uninterested-but-interested.004` · `consequence` · **unapproved**: The available idea {move} becomes interesting after {reply}: {payoff}.

## lifecycle.created (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.lifecycle.created.enthusiastic.001` · `continuation` · **unapproved**: The move {move} creates a tactical opportunity. Watch how the new board relationship arises.
- `v5.lifecycle.created.enthusiastic.002` · `continuation` · **unapproved**: With {move}, a new tactical possibility appears; the actual payoff still depends on what follows.
- `v5.lifecycle.created.enthusiastic.003` · `continuation` · **unapproved**: The opportunity didn't exist in the same way before {move}; look at the new attacking relationship.
- `v5.lifecycle.created.enthusiastic.004` · `consequence` · **unapproved**: The new idea created by {move} has this possible continuation: if {reply}, {payoff}.

### analytical

- `v5.lifecycle.created.analytical.001` · `continuation` · **unapproved**: {move} establishes a new tactical opportunity.
- `v5.lifecycle.created.analytical.002` · `continuation` · **unapproved**: The tactic associated with {move} was created by the change in position.
- `v5.lifecycle.created.analytical.003` · `continuation` · **unapproved**: {move} creates the identified tactical opportunity through a change in the board.
- `v5.lifecycle.created.analytical.004` · `consequence` · **unapproved**: For the opportunity created by {move}, the legal reply {reply} leads to this bounded consequence: {payoff}.

### uninterested

- `v5.lifecycle.created.uninterested.001` · `continuation` · **unapproved**: Tactic created by {move}.
- `v5.lifecycle.created.uninterested.002` · `continuation` · **unapproved**: {move} opens a new opportunity.
- `v5.lifecycle.created.uninterested.003` · `continuation` · **unapproved**: New tactic after {move}.
- `v5.lifecycle.created.uninterested.004` · `consequence` · **unapproved**: Created by {move}; if {reply}, {payoff}.

### uninterested-but-interested

- `v5.lifecycle.created.uninterested-but-interested.001` · `continuation` · **unapproved**: {move} has put a new tactic into circulation.
- `v5.lifecycle.created.uninterested-but-interested.002` · `continuation` · **unapproved**: Something tactically interesting has appeared after {move}.
- `v5.lifecycle.created.uninterested-but-interested.003` · `continuation` · **unapproved**: The position has acquired another possibility courtesy of {move}.
- `v5.lifecycle.created.uninterested-but-interested.004` · `consequence` · **unapproved**: The new possibility from {move} has a rather interesting follow-up: if {reply}, {payoff}.

## lifecycle.executed (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.lifecycle.executed.enthusiastic.001` · `continuation` · **unapproved**: {move} carries out the detected tactical idea in the game. Follow the recorded sequence to see the effect.
- `v5.lifecycle.executed.enthusiastic.002` · `continuation` · **unapproved**: The tactic is no longer just an option: {move} is part of its actual execution.
- `v5.lifecycle.executed.enthusiastic.003` · `continuation` · **unapproved**: The idea is now part of the played game: {move} carries out the tactical step.
- `v5.lifecycle.executed.enthusiastic.004` · `consequence` · **unapproved**: After the recorded {move}, consider the illustrated reply {reply}: {payoff}.

### analytical

- `v5.lifecycle.executed.analytical.001` · `continuation` · **unapproved**: The recorded move {move} executes the tactic.
- `v5.lifecycle.executed.analytical.002` · `continuation` · **unapproved**: {move} is an actual step in the identified tactical episode, not a hypothetical variation.
- `v5.lifecycle.executed.analytical.003` · `continuation` · **unapproved**: The identified tactical mechanism is executed in the recorded move {move}.
- `v5.lifecycle.executed.analytical.004` · `consequence` · **unapproved**: Execution of {move} is recorded; the consequence in the separate reply line {reply} is this: {payoff}.

### uninterested

- `v5.lifecycle.executed.uninterested.001` · `continuation` · **unapproved**: Tactic executed: {move}.
- `v5.lifecycle.executed.uninterested.002` · `continuation` · **unapproved**: {move} actually carries it out.
- `v5.lifecycle.executed.uninterested.003` · `continuation` · **unapproved**: Played: {move} executes the idea.
- `v5.lifecycle.executed.uninterested.004` · `consequence` · **unapproved**: {move} played; if {reply}, {payoff}.

### uninterested-but-interested

- `v5.lifecycle.executed.uninterested-but-interested.001` · `continuation` · **unapproved**: {move} makes the tactic real rather than theoretical.
- `v5.lifecycle.executed.uninterested-but-interested.002` · `continuation` · **unapproved**: The tactical idea has left the planning stage with {move}.
- `v5.lifecycle.executed.uninterested-but-interested.003` · `continuation` · **unapproved**: No longer hypothetical; {move} has been played.
- `v5.lifecycle.executed.uninterested-but-interested.004` · `consequence` · **unapproved**: We have seen {move}. If {reply} follows, {payoff}.

## lifecycle.missed (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.lifecycle.missed.enthusiastic.001` · `continuation` · **unapproved**: {move} misses the identified tactical opportunity. Compare it with the stronger alternative from the same position.
- `v5.lifecycle.missed.enthusiastic.002` · `continuation` · **unapproved**: There was a meaningful tactical chance here, and {move} didn't preserve it.
- `v5.lifecycle.missed.enthusiastic.003` · `continuation` · **unapproved**: The played {move} passes up a stronger tactical chance; compare the two lines to learn why.
- `v5.lifecycle.missed.enthusiastic.004` · `continuation` · **unapproved**: Pause at {move}: this isn't simply an alternative line; a significant opportunity was lost.
- `v5.lifecycle.missed.enthusiastic.p4-001` · `continuation` · **unapproved**: There was a stronger tactical possibility instead of {move}. Return to the decision point and compare before judging the result.
- `v5.lifecycle.missed.enthusiastic.p4-002` · `consequence` · **unapproved**: The lesson at {move} is about the opportunity available at that moment, not about a combination that was actually played.

### analytical

- `v5.lifecycle.missed.analytical.001` · `continuation` · **unapproved**: {move} is inferior to the supported tactical alternative in the comparable analysis.
- `v5.lifecycle.missed.analytical.002` · `continuation` · **unapproved**: The missed episode associated with {move} requires a verified opportunity and a meaningful outcome difference.
- `v5.lifecycle.missed.analytical.003` · `continuation` · **unapproved**: The missed opportunity is assessed against {move}, the inferior played choice.
- `v5.lifecycle.missed.analytical.004` · `continuation` · **unapproved**: The opportunity not taken by {move} has a meaningful comparative benefit, not just a different continuation.
- `v5.lifecycle.missed.analytical.p4-001` · `continuation` · **unapproved**: The recorded or experimental {move} forgoes an established stronger tactical option; the unplayed line is not an event in the game.
- `v5.lifecycle.missed.analytical.p4-002` · `consequence` · **unapproved**: The missed opportunity at {move} must be assessed from the original root, separately from subsequent moves.

### uninterested

- `v5.lifecycle.missed.uninterested.001` · `continuation` · **unapproved**: Tactic missed with {move}.
- `v5.lifecycle.missed.uninterested.002` · `continuation` · **unapproved**: {move} lets that chance go.
- `v5.lifecycle.missed.uninterested.003` · `continuation` · **unapproved**: {move} missed the chance.
- `v5.lifecycle.missed.uninterested.004` · `continuation` · **unapproved**: Missed tactic at {move}.
- `v5.lifecycle.missed.uninterested.p4-001` · `continuation` · **unapproved**: Tactical chance missed at {move}.
- `v5.lifecycle.missed.uninterested.p4-002` · `consequence` · **unapproved**: {move}. Missed, not played.

### uninterested-but-interested

- `v5.lifecycle.missed.uninterested-but-interested.001` · `continuation` · **unapproved**: {move} has walked past a tactical opportunity. Worth rewinding for that one.
- `v5.lifecycle.missed.uninterested-but-interested.002` · `continuation` · **unapproved**: The tactic was available before {move}; this move didn't collect it.
- `v5.lifecycle.missed.uninterested-but-interested.003` · `continuation` · **unapproved**: There was a better idea available than {move}. It remains unplayed.
- `v5.lifecycle.missed.uninterested-but-interested.004` · `continuation` · **unapproved**: The tactical possibility was there, and {move} did something else.
- `v5.lifecycle.missed.uninterested-but-interested.p4-001` · `continuation` · **unapproved**: The more interesting line was the one not taken at {move}.
- `v5.lifecycle.missed.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: There is a difference between the move {move} and the nicer version we can calculate afterwards.

## lifecycle.allowed (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.lifecycle.allowed.enthusiastic.001` · `continuation` · **unapproved**: {move} allows the opponent a tactical opportunity. Look back at what made the threat possible.
- `v5.lifecycle.allowed.enthusiastic.002` · `continuation` · **unapproved**: The important change after {move} is the new opportunity for the other side.
- `v5.lifecycle.allowed.enthusiastic.003` · `continuation` · **unapproved**: After {move}, the opposing side has a new tactical resource worth studying.
- `v5.lifecycle.allowed.enthusiastic.004` · `consequence` · **unapproved**: The danger after {move} becomes concrete in the line with {reply}: {payoff}.
- `v5.lifecycle.allowed.enthusiastic.p4-001` · `continuation` · **unapproved**: The change with {move} gives the opponent a concrete tactical resource. Try the reply {reply} to see the problem.
- `v5.lifecycle.allowed.enthusiastic.p4-002` · `consequence` · **unapproved**: Rather than just regretting {move}, study the opponent's resource: if {reply}, {payoff}.

### analytical

- `v5.lifecycle.allowed.analytical.001` · `continuation` · **unapproved**: {move} permits the identified opposing tactic in the illustrated line.
- `v5.lifecycle.allowed.analytical.002` · `continuation` · **unapproved**: The opponent's tactical opportunity is enabled by the position change associated with {move}.
- `v5.lifecycle.allowed.analytical.003` · `continuation` · **unapproved**: The position change from {move} enables the opposing tactical mechanism.
- `v5.lifecycle.allowed.analytical.004` · `consequence` · **unapproved**: In the line enabled by {move}, the opponent's {reply} has this consequence: {payoff}.
- `v5.lifecycle.allowed.analytical.p4-001` · `continuation` · **unapproved**: The adverse decision {move} permits the illustrated tactical reply {reply}; the line establishes its relevance.
- `v5.lifecycle.allowed.analytical.p4-002` · `consequence` · **unapproved**: The tactical consequence conceded by {move} in the reply line {reply} is {payoff}.

### uninterested

- `v5.lifecycle.allowed.uninterested.001` · `continuation` · **unapproved**: Tactic allowed by {move}.
- `v5.lifecycle.allowed.uninterested.002` · `continuation` · **unapproved**: {move} opens an opposing chance.
- `v5.lifecycle.allowed.uninterested.003` · `continuation` · **unapproved**: {move} allows a tactic.
- `v5.lifecycle.allowed.uninterested.004` · `consequence` · **unapproved**: After {move}, if {reply}, {payoff}.
- `v5.lifecycle.allowed.uninterested.p4-001` · `continuation` · **unapproved**: {move} allows {reply}.
- `v5.lifecycle.allowed.uninterested.p4-002` · `consequence` · **unapproved**: {move}; if {reply}, {payoff}.

### uninterested-but-interested

- `v5.lifecycle.allowed.uninterested-but-interested.001` · `continuation` · **unapproved**: {move} has handed the opponent an interesting option.
- `v5.lifecycle.allowed.uninterested-but-interested.002` · `continuation` · **unapproved**: The tactical opportunity after {move} belongs to the other side, unfortunately for the mover.
- `v5.lifecycle.allowed.uninterested-but-interested.003` · `continuation` · **unapproved**: {move} has provided the other side with something useful to do.
- `v5.lifecycle.allowed.uninterested-but-interested.004` · `consequence` · **unapproved**: Here is the inconvenient part of {move}: if {reply}, {payoff}.
- `v5.lifecycle.allowed.uninterested-but-interested.p4-001` · `continuation` · **unapproved**: The problem with {move} is not just its label. The other side has {reply} available in the line.
- `v5.lifecycle.allowed.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The price of {move} becomes clearer if the opponent plays {reply}: {payoff}.

## lifecycle.prevented (shared)

Gate: `requires-fixture-before-activation`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.lifecycle.prevented.enthusiastic.001` · `continuation` · **unapproved**: {move} takes away the identified tactical opportunity before it can be used.
- `v5.lifecycle.prevented.enthusiastic.002` · `continuation` · **unapproved**: Good detail to notice with {move}: a specific opposing tactic is no longer available in the comparison.
- `v5.lifecycle.prevented.enthusiastic.003` · `continuation` · **unapproved**: Good defensive work in {move}: the previously identified tactic is no longer available in that scope.
- `v5.lifecycle.prevented.enthusiastic.004` · `consequence` · **unapproved**: The threat prevention by {move} is specific; check other replies separately.
- `v5.lifecycle.prevented.enthusiastic.p4-001` · `continuation` · **unapproved**: Good defensive recognition with {move}: the identified tactical idea is no longer available in the same form.
- `v5.lifecycle.prevented.enthusiastic.p4-002` · `consequence` · **unapproved**: With {move}, the danger addressed is the particular tactic, not every possible attack. Check the remaining threats separately.

### analytical

- `v5.lifecycle.prevented.analytical.001` · `continuation` · **unapproved**: {move} prevents the identified tactical route under the identified conditions.
- `v5.lifecycle.prevented.analytical.002` · `continuation` · **unapproved**: The position change from {move} removes the relevant opposing tactical opportunity.
- `v5.lifecycle.prevented.analytical.003` · `continuation` · **unapproved**: The identified opposing tactical route is removed by {move}.
- `v5.lifecycle.prevented.analytical.004` · `consequence` · **unapproved**: The prevention demonstrated for {move} does not establish that every opposing threat is absent.
- `v5.lifecycle.prevented.analytical.p4-001` · `continuation` · **unapproved**: {move} removes the specific tactical opportunity established at the preceding position.
- `v5.lifecycle.prevented.analytical.p4-002` · `consequence` · **unapproved**: The defensive consequence of {move} is restricted to the identified prevented tactic.

### uninterested

- `v5.lifecycle.prevented.uninterested.001` · `continuation` · **unapproved**: Tactic prevented by {move}.
- `v5.lifecycle.prevented.uninterested.002` · `continuation` · **unapproved**: {move} takes that option away.
- `v5.lifecycle.prevented.uninterested.003` · `continuation` · **unapproved**: {move} prevents the tactic.
- `v5.lifecycle.prevented.uninterested.004` · `consequence` · **unapproved**: That threat stopped by {move}.
- `v5.lifecycle.prevented.uninterested.p4-001` · `consequence` · **unapproved**: {move} stops this idea, not everything.

### uninterested-but-interested

- `v5.lifecycle.prevented.uninterested-but-interested.001` · `continuation` · **unapproved**: {move} has cancelled the opponent's tactical appointment.
- `v5.lifecycle.prevented.uninterested-but-interested.002` · `continuation` · **unapproved**: The tactic had a chance to happen; {move} has put an end to that particular idea.
- `v5.lifecycle.prevented.uninterested-but-interested.003` · `continuation` · **unapproved**: One of the opponent's ideas has been cancelled by {move}.
- `v5.lifecycle.prevented.uninterested-but-interested.004` · `consequence` · **unapproved**: {move} has dealt with one problem. The board may have more.
- `v5.lifecycle.prevented.uninterested-but-interested.p4-001` · `continuation` · **unapproved**: The tactic that was available has lost its route after {move}.
- `v5.lifecycle.prevented.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: One problem has been dealt with by {move}. The board may have others.

## lifecycle.continued (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.lifecycle.continued.enthusiastic.p4-001` · `continuation` · **unapproved**: There's the continuation with {move}! It belongs to the tactical idea that was already under way.
- `v5.lifecycle.continued.enthusiastic.p4-002` · `continuation` · **unapproved**: Now {move} brings the earlier {priorMove} back into focus. Follow the two moves as part of the same idea.
- `v5.lifecycle.continued.enthusiastic.p4-003` · `consequence` · **unapproved**: The follow-through with {move} is what matters here: {payoff}.
- `v5.lifecycle.continued.enthusiastic.p4-004` · `consequence` · **unapproved**: Here is the payoff from the earlier idea at {priorMove}: {move}. {payoff}.
- `v5.lifecycle.continued.enthusiastic.p4-005` · `continuation` · **unapproved**: It's worth revisiting {priorMove} now that {move} has continued the same sequence.
- `v5.lifecycle.continued.enthusiastic.p4-006` · `consequence` · **unapproved**: The earlier idea at {priorMove} has reached {payoffSquare} with {move}.
- `v5.lifecycle.continued.enthusiastic.p4-007` · `continuation` · **unapproved**: Here is how {move} carries the combination forward: {tacticalDetail}
- `v5.lifecycle.continued.enthusiastic.p4-008` · `consequence` · **unapproved**: Rather than treating {move} as an isolated event, count the consequence across the combination: {payoff}.
- `v5.lifecycle.continued.enthusiastic.p4-009` · `consequence` · **unapproved**: The earlier {priorMove} and its payoff {payoffMove} are worth replaying together; the current {move} belongs to that same completed sequence.

### analytical

- `v5.lifecycle.continued.analytical.p4-001` · `continuation` · **unapproved**: {move} advances the previously identified tactical episode along the verified sequence.
- `v5.lifecycle.continued.analytical.p4-002` · `continuation` · **unapproved**: {move} continues the episode associated with {priorMove}.
- `v5.lifecycle.continued.analytical.p4-003` · `consequence` · **unapproved**: At {move}, the established consequence of the continuing episode is this: {payoff}.
- `v5.lifecycle.continued.analytical.p4-004` · `consequence` · **unapproved**: The verified continuation at {move}, linked to {priorMove}, has this consequence: {payoff}.
- `v5.lifecycle.continued.analytical.p4-005` · `continuation` · **unapproved**: To explain {move}, consider its relation to the preceding tactical event at {priorMove}, rather than scoring it as a new tactic.
- `v5.lifecycle.continued.analytical.p4-006` · `consequence` · **unapproved**: {move} is the verified payoff at {payoffSquare} in the episode initiated by {priorMove}.
- `v5.lifecycle.continued.analytical.p4-007` · `continuation` · **unapproved**: The link to the earlier tactical event at {move}: {tacticalDetail}
- `v5.lifecycle.continued.analytical.p4-008` · `consequence` · **unapproved**: Assess the material or positional consequence at {move} within the existing episode: {payoff}.
- `v5.lifecycle.continued.analytical.p4-009` · `consequence` · **unapproved**: The current {move} belongs to the same verified episode as the earlier {priorMove} and the already played payoff {payoffMove}.

### uninterested

- `v5.lifecycle.continued.uninterested.p4-001` · `continuation` · **unapproved**: {move}. Same combination.
- `v5.lifecycle.continued.uninterested.p4-002` · `continuation` · **unapproved**: {move}, following {priorMove}.
- `v5.lifecycle.continued.uninterested.p4-003` · `consequence` · **unapproved**: {move}: {payoff}.
- `v5.lifecycle.continued.uninterested.p4-004` · `consequence` · **unapproved**: {priorMove}, then {move}: {payoff}.
- `v5.lifecycle.continued.uninterested.p4-005` · `continuation` · **unapproved**: {move}. See {priorMove}.
- `v5.lifecycle.continued.uninterested.p4-006` · `consequence` · **unapproved**: {move} on {payoffSquare}, from {priorMove}.
- `v5.lifecycle.continued.uninterested.p4-007` · `continuation` · **unapproved**: {move}. {tacticalDetail}
- `v5.lifecycle.continued.uninterested.p4-008` · `consequence` · **unapproved**: {move}. Net consequence: {payoff}.
- `v5.lifecycle.continued.uninterested.p4-009` · `consequence` · **unapproved**: {move}: same episode as {priorMove} and {payoffMove}.
- `v5.lifecycle.continued.uninterested.p4-010` · `continuation` · **unapproved**: Idea continues: {move}.

### uninterested-but-interested

- `v5.lifecycle.continued.uninterested-but-interested.p4-001` · `continuation` · **unapproved**: {move} is the next part of the combination, not a new discovery.
- `v5.lifecycle.continued.uninterested-but-interested.p4-002` · `continuation` · **unapproved**: Remember {priorMove}? {move} is part of the same story.
- `v5.lifecycle.continued.uninterested-but-interested.p4-003` · `consequence` · **unapproved**: The earlier idea has reached a tangible stage with {move}: {payoff}.
- `v5.lifecycle.continued.uninterested-but-interested.p4-004` · `consequence` · **unapproved**: There is the later instalment of {priorMove}, with {move}: {payoff}.
- `v5.lifecycle.continued.uninterested-but-interested.p4-005` · `continuation` · **unapproved**: The useful explanation of {move} actually starts at {priorMove}.
- `v5.lifecycle.continued.uninterested-but-interested.p4-006` · `consequence` · **unapproved**: The business begun with {priorMove} has reached {payoffSquare} at {move}.
- `v5.lifecycle.continued.uninterested-but-interested.p4-007` · `continuation` · **unapproved**: This is the part that explains why the earlier move mattered. {move}: {tacticalDetail}
- `v5.lifecycle.continued.uninterested-but-interested.p4-008` · `consequence` · **unapproved**: The ledger for this idea belongs to the whole sequence. At {move}, {payoff}.
- `v5.lifecycle.continued.uninterested-but-interested.p4-009` · `consequence` · **unapproved**: The current {move} belongs to the business begun with {priorMove}, including the payoff {payoffMove}.

## lifecycle.refuted (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {move}.

### enthusiastic

- `v5.lifecycle.refuted.enthusiastic.p4-001` · `continuation` · **unapproved**: The apparent idea behind {move} has a concrete answer. Look at {reply} before trusting the tactic.
- `v5.lifecycle.refuted.enthusiastic.p4-002` · `consequence` · **unapproved**: That reply is why the first idea cannot be taken at face value: after {move} and {reply}, {payoff}.
- `v5.lifecycle.refuted.enthusiastic.p4-003` · `continuation` · **unapproved**: The lesson from {move} is to check the opponent's reply before counting the reward of the tactic.
- `v5.lifecycle.refuted.enthusiastic.p4-004` · `continuation` · **unapproved**: Before following the line from {move}, check how {reply} changes the tactical position.
- `v5.lifecycle.refuted.enthusiastic.p4-005` · `consequence` · **unapproved**: Here is the reason the tactic with {move} doesn't work as expected: {tacticalDetail}
- `v5.lifecycle.refuted.enthusiastic.p4-006` · `consequence` · **unapproved**: With {move}, the tested defence is enough to overturn the immediate tactic. It doesn't settle every later possibility.
- `v5.lifecycle.refuted.enthusiastic.p4-007` · `continuation` · **unapproved**: Don't overlook {defender} when calculating the idea with {move}. It matters to the tested refutation.
- `v5.lifecycle.refuted.enthusiastic.p4-008` · `consequence` · **unapproved**: The tested refutation of {move} brings the issue on {payoffSquare} into view with {payoffMove}.

### analytical

- `v5.lifecycle.refuted.analytical.p4-001` · `continuation` · **unapproved**: The immediate tactical claim associated with {move} fails against the illustrated reply {reply}.
- `v5.lifecycle.refuted.analytical.p4-002` · `consequence` · **unapproved**: In the tested line {move} {reply}, the consequence is {payoff}; this refutes the immediate idea.
- `v5.lifecycle.refuted.analytical.p4-003` · `continuation` · **unapproved**: The refutation of the immediate idea at {move} rests on a concrete defensive resource, not on its appearance.
- `v5.lifecycle.refuted.analytical.p4-004` · `continuation` · **unapproved**: {reply} is the demonstrated defensive resource against the immediate tactic with {move}.
- `v5.lifecycle.refuted.analytical.p4-005` · `consequence` · **unapproved**: The scoped refutation of {move}: {tacticalDetail}
- `v5.lifecycle.refuted.analytical.p4-006` · `consequence` · **unapproved**: The bounded refutation of {move} concerns the immediate sequence, not every future continuation.
- `v5.lifecycle.refuted.analytical.p4-007` · `continuation` · **unapproved**: The defensive role of {defender} is relevant to the refutation of {move}.
- `v5.lifecycle.refuted.analytical.p4-008` · `consequence` · **unapproved**: The illustrated refutation of {move} includes {payoffMove}, with the consequence on {payoffSquare}.

### uninterested

- `v5.lifecycle.refuted.uninterested.p4-001` · `continuation` · **unapproved**: {move}? Try {reply}.
- `v5.lifecycle.refuted.uninterested.p4-002` · `consequence` · **unapproved**: {move}, {reply}: {payoff}.
- `v5.lifecycle.refuted.uninterested.p4-003` · `continuation` · **unapproved**: {move}: the tactic fails the reply test.
- `v5.lifecycle.refuted.uninterested.p4-004` · `continuation` · **unapproved**: {reply} answers {move}.
- `v5.lifecycle.refuted.uninterested.p4-005` · `consequence` · **unapproved**: {move}. {tacticalDetail}
- `v5.lifecycle.refuted.uninterested.p4-006` · `consequence` · **unapproved**: {move}. Immediate idea refuted, not every line.
- `v5.lifecycle.refuted.uninterested.p4-007` · `continuation` · **unapproved**: {move}: check {defender}.
- `v5.lifecycle.refuted.uninterested.p4-008` · `consequence` · **unapproved**: {move} refuted in the line with {payoffMove} on {payoffSquare}.
- `v5.lifecycle.refuted.uninterested.p4-009` · `consequence` · **unapproved**: {move}. That line doesn't hold up.

### uninterested-but-interested

- `v5.lifecycle.refuted.uninterested-but-interested.p4-001` · `continuation` · **unapproved**: The tactic with {move} looks less convincing once {reply} enters the conversation.
- `v5.lifecycle.refuted.uninterested-but-interested.p4-002` · `consequence` · **unapproved**: The apparent tactic at {move} comes with an unpleasant footnote. After {reply}, {payoff}.
- `v5.lifecycle.refuted.uninterested-but-interested.p4-003` · `continuation` · **unapproved**: The geometry at {move} may look persuasive. The reply has other opinions.
- `v5.lifecycle.refuted.uninterested-but-interested.p4-004` · `continuation` · **unapproved**: {move} has run into {reply}, which is rather more relevant than the original threat.
- `v5.lifecycle.refuted.uninterested-but-interested.p4-005` · `consequence` · **unapproved**: The idea with {move} has an answer. {tacticalDetail}
- `v5.lifecycle.refuted.uninterested-but-interested.p4-006` · `consequence` · **unapproved**: The immediate tactic with {move} has failed its test. The rest of the game has not been calculated away.
- `v5.lifecycle.refuted.uninterested-but-interested.p4-007` · `continuation` · **unapproved**: The defence has a useful participant in {defender}; the idea with {move} needs to account for it.
- `v5.lifecycle.refuted.uninterested-but-interested.p4-008` · `consequence` · **unapproved**: The idea with {move} comes unstuck in the line with {payoffMove} on {payoffSquare}.

## lifecycle.neutralised (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## lifecycle.attempted-unsuccessfully (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## lifecycle.forced-multi-branch-consequence (unsupported)

Gate: `blocked`. Minimum: 0 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## grade.brilliant (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.brilliant.enthusiastic.001` · `reaction` · **unapproved**: That's a lovely move to have found.
- `v5.grade.brilliant.enthusiastic.002` · `reaction` · **unapproved**: What a find! Worth revisiting this position later.
- `v5.grade.brilliant.enthusiastic.003` · `reaction` · **unapproved**: Excellent work. Take a moment to understand what makes this move exceptional.
- `v5.grade.brilliant.enthusiastic.004` · `reaction` · **unapproved**: There's a move worth adding to your mental collection!
- `v5.grade.brilliant.enthusiastic.005` · `reaction` · **unapproved**: That deserves a closer look. What a striking choice!
- `v5.grade.brilliant.enthusiastic.006` · `reaction` · **unapproved**: Wonderful find. Let's see what makes it stand out.
- `v5.grade.brilliant.enthusiastic.007` · `reaction` · **unapproved**: This is one of the moments worth replaying slowly.
- `v5.grade.brilliant.enthusiastic.p4-001` · `reaction` · **unapproved**: Wonderful find. The grade is a reason to examine the chess behind it, not a substitute for the explanation.

### analytical

- `v5.grade.brilliant.analytical.001` · `reaction` · **unapproved**: An exceptional choice in the position.
- `v5.grade.brilliant.analytical.002` · `reaction` · **unapproved**: The move merits particular attention; study the supporting line.
- `v5.grade.brilliant.analytical.003` · `reaction` · **unapproved**: This is an unusually strong decision.
- `v5.grade.brilliant.analytical.004` · `reaction` · **unapproved**: The move stands out from the ordinary strong choices.
- `v5.grade.brilliant.analytical.005` · `reaction` · **unapproved**: An exceptional decision; the continuation is worth examining in detail.
- `v5.grade.brilliant.analytical.006` · `reaction` · **unapproved**: Brilliant is the classification here; the reason belongs in the accompanying chess explanation.
- `v5.grade.brilliant.analytical.007` · `reaction` · **unapproved**: Study this move against the strongest alternatives, not just its grade.
- `v5.grade.brilliant.analytical.p4-001` · `reaction` · **unapproved**: The classification is Brilliant; its precise mechanism must be established independently.

### uninterested

- `v5.grade.brilliant.uninterested.001` · `reaction` · **unapproved**: Nice.
- `v5.grade.brilliant.uninterested.002` · `reaction` · **unapproved**: Fancy.
- `v5.grade.brilliant.uninterested.003` · `reaction` · **unapproved**: Quite a move.
- `v5.grade.brilliant.uninterested.004` · `reaction` · **unapproved**: Well found.
- `v5.grade.brilliant.uninterested.005` · `reaction` · **unapproved**: Now that's interesting.
- `v5.grade.brilliant.uninterested.006` · `reaction` · **unapproved**: Rather good, that.
- `v5.grade.brilliant.uninterested.007` · `reaction` · **unapproved**: Worth a replay.
- `v5.grade.brilliant.uninterested.008` · `reaction` · **unapproved**: Not bad at all.
- `v5.grade.brilliant.uninterested.009` · `reaction` · **unapproved**: Lovely.
- `v5.grade.brilliant.uninterested.010` · `reaction` · **unapproved**: Some move.
- `v5.grade.brilliant.uninterested.011` · `reaction` · **unapproved**: Fancy that.
- `v5.grade.brilliant.uninterested.012` · `reaction` · **unapproved**: Very good.
- `v5.grade.brilliant.uninterested.p4-001` · `reaction` · **unapproved**: Brilliant. Worth reviewing.

### uninterested-but-interested

- `v5.grade.brilliant.uninterested-but-interested.001` · `reaction` · **unapproved**: Look at that! I would love to pretend I saw it coming.
- `v5.grade.brilliant.uninterested-but-interested.002` · `reaction` · **unapproved**: A brilliant move! I am temporarily very optimistic about this game.
- `v5.grade.brilliant.uninterested-but-interested.003` · `reaction` · **unapproved**: What a move. I may have to revise my expectations upwards.
- `v5.grade.brilliant.uninterested-but-interested.004` · `reaction` · **unapproved**: That deserves an applause break. A very short one; there's still chess to play.
- `v5.grade.brilliant.uninterested-but-interested.005` · `reaction` · **unapproved**: I had not budgeted for a move quite that impressive.
- `v5.grade.brilliant.uninterested-but-interested.006` · `reaction` · **unapproved**: All right, I will concede that was rather special.
- `v5.grade.brilliant.uninterested-but-interested.007` · `reaction` · **unapproved**: I may actually watch that one again.
- `v5.grade.brilliant.uninterested-but-interested.008` · `reaction` · **unapproved**: A brilliant move. I intend to enjoy it without turning this into a seminar.
- `v5.grade.brilliant.uninterested-but-interested.009` · `reaction` · **unapproved**: That was brilliant. My contribution to the analysis is going to be vigorous approval.
- `v5.grade.brilliant.uninterested-but-interested.010` · `reaction` · **unapproved**: Well, that deserves a little ceremony. I wasn't expecting something quite that good.
- `v5.grade.brilliant.uninterested-but-interested.011` · `reaction` · **unapproved**: Brilliant! Finally, something to interrupt my extremely comfortable sitting position.
- `v5.grade.brilliant.uninterested-but-interested.012` · `reaction` · **unapproved**: A brilliant move, no less. Please remember this feeling for the next difficult decision.
- `v5.grade.brilliant.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: That is a move I would actually go back and look at.

## grade.great (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.great.enthusiastic.001` · `reaction` · **unapproved**: A really important move to get right.
- `v5.grade.great.enthusiastic.002` · `reaction` · **unapproved**: Nicely spotted!
- `v5.grade.great.enthusiastic.003` · `reaction` · **unapproved**: That's a strong find at this point in the game.
- `v5.grade.great.enthusiastic.004` · `reaction` · **unapproved**: Excellent decision. Worth studying why this choice matters.
- `v5.grade.great.enthusiastic.005` · `reaction` · **unapproved**: Excellent decision at an important moment.
- `v5.grade.great.enthusiastic.006` · `reaction` · **unapproved**: Take a moment to appreciate this choice before moving on.
- `v5.grade.great.enthusiastic.007` · `reaction` · **unapproved**: That's a standout move in the review.
- `v5.grade.great.enthusiastic.p4-001` · `reaction` · **unapproved**: A particularly strong decision. Revisit the position to see what distinguishes it from ordinary good moves.

### analytical

- `v5.grade.great.analytical.001` · `reaction` · **unapproved**: A particularly strong choice in the position.
- `v5.grade.great.analytical.002` · `reaction` · **unapproved**: The move deserves closer examination against the alternatives.
- `v5.grade.great.analytical.003` · `reaction` · **unapproved**: A significant positive decision.
- `v5.grade.great.analytical.004` · `reaction` · **unapproved**: This is a strong response to the demands of the position.
- `v5.grade.great.analytical.005` · `reaction` · **unapproved**: A high-quality choice deserving particular attention in the comparison.
- `v5.grade.great.analytical.006` · `reaction` · **unapproved**: The grade identifies a particularly strong decision, without implying that no alternative exists.
- `v5.grade.great.analytical.007` · `reaction` · **unapproved**: Review the alternatives to understand the significance of this choice.
- `v5.grade.great.analytical.008` · `reaction` · **unapproved**: The move is strong, though a more specific mechanism is not available.
- `v5.grade.great.analytical.p4-001` · `reaction` · **unapproved**: The grade identifies a notable decision; any claim of tactical necessity requires separate evidence.

### uninterested

- `v5.grade.great.uninterested.001` · `reaction` · **unapproved**: Good find.
- `v5.grade.great.uninterested.002` · `reaction` · **unapproved**: Nice one.
- `v5.grade.great.uninterested.003` · `reaction` · **unapproved**: That was important.
- `v5.grade.great.uninterested.004` · `reaction` · **unapproved**: Well spotted.
- `v5.grade.great.uninterested.005` · `reaction` · **unapproved**: Nicely chosen.
- `v5.grade.great.uninterested.006` · `reaction` · **unapproved**: Very good.
- `v5.grade.great.uninterested.007` · `reaction` · **unapproved**: Great.
- `v5.grade.great.uninterested.008` · `reaction` · **unapproved**: Important one.
- `v5.grade.great.uninterested.p4-001` · `reaction` · **unapproved**: Notably strong.

### uninterested-but-interested

- `v5.grade.great.uninterested-but-interested.001` · `reaction` · **unapproved**: Great move! See, this is why I haven't given up on this game.
- `v5.grade.great.uninterested-but-interested.002` · `reaction` · **unapproved**: What a decision! That has improved my mood considerably.
- `v5.grade.great.uninterested-but-interested.003` · `reaction` · **unapproved**: Great move. We should probably put that somewhere safe before the game gets complicated again.
- `v5.grade.great.uninterested-but-interested.004` · `reaction` · **unapproved**: There we go. A decision worth putting the biscuit down for.
- `v5.grade.great.uninterested-but-interested.005` · `reaction` · **unapproved**: That was worth paying attention to.
- `v5.grade.great.uninterested-but-interested.006` · `reaction` · **unapproved**: I like that. There is no need to make a speech about it.
- `v5.grade.great.uninterested-but-interested.007` · `reaction` · **unapproved**: Somebody has made the next part of this game more interesting.
- `v5.grade.great.uninterested-but-interested.008` · `reaction` · **unapproved**: That is a great move! I am delighted, and I will not be asking for a detailed explanation.
- `v5.grade.great.uninterested-but-interested.009` · `reaction` · **unapproved**: Excellent. I was beginning to wonder if this game was going to give me anything to celebrate.
- `v5.grade.great.uninterested-but-interested.010` · `reaction` · **unapproved**: I approve of that one rather strongly. No follow-up questions, please.
- `v5.grade.great.uninterested-but-interested.011` · `reaction` · **unapproved**: Now there is a move worth making a little fuss about.
- `v5.grade.great.uninterested-but-interested.012` · `reaction` · **unapproved**: Lovely. Can we have a few more decisions of that general standard?
- `v5.grade.great.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: That one deserves rather more attention than the previous ordinary moves.

## grade.best (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.best.enthusiastic.001` · `reaction` · **unapproved**: That's the choice to remember from this position.
- `v5.grade.best.enthusiastic.002` · `reaction` · **unapproved**: Well played. The current assessment finds no meaningful improvement.
- `v5.grade.best.enthusiastic.003` · `reaction` · **unapproved**: Good decision. Keep that quality of calculation going.
- `v5.grade.best.enthusiastic.004` · `reaction` · **unapproved**: Right on target!
- `v5.grade.best.enthusiastic.005` · `reaction` · **unapproved**: Right on target; this is among the leading choices.
- `v5.grade.best.enthusiastic.006` · `reaction` · **unapproved**: Keep that decision in mind when you revisit this position.
- `v5.grade.best.enthusiastic.007` · `reaction` · **unapproved**: A strong candidate, well worth remembering.
- `v5.grade.best.enthusiastic.008` · `reaction` · **unapproved**: No need to overcomplicate that one.
- `v5.grade.best.enthusiastic.p4-001` · `reaction` · **unapproved**: Nicely found. This is among the strongest choices in the current analysis; see what the continuation offers.

### analytical

- `v5.grade.best.analytical.001` · `reaction` · **unapproved**: The move matches the preferred choice or an effectively equivalent one.
- `v5.grade.best.analytical.002` · `reaction` · **unapproved**: No meaningful improvement is established by the available comparison.
- `v5.grade.best.analytical.003` · `reaction` · **unapproved**: The selected move is among the strongest supported choices.
- `v5.grade.best.analytical.004` · `reaction` · **unapproved**: The move meets the criterion for the top choice.
- `v5.grade.best.analytical.005` · `reaction` · **unapproved**: This choice meets the best-move criterion.
- `v5.grade.best.analytical.006` · `reaction` · **unapproved**: The comparison identifies no significant improvement over this choice.
- `v5.grade.best.analytical.007` · `reaction` · **unapproved**: The selected move belongs to the preferred group in this analysis.
- `v5.grade.best.analytical.p4-001` · `reaction` · **unapproved**: The assessment places this move among the leading choices, including near-ties.

### uninterested

- `v5.grade.best.uninterested.001` · `reaction` · **unapproved**: Yep.
- `v5.grade.best.uninterested.002` · `reaction` · **unapproved**: Fine.
- `v5.grade.best.uninterested.003` · `reaction` · **unapproved**: That works.
- `v5.grade.best.uninterested.004` · `reaction` · **unapproved**: Good. Next.
- `v5.grade.best.uninterested.005` · `reaction` · **unapproved**: Among the leading moves.
- `v5.grade.best.uninterested.006` · `reaction` · **unapproved**: No clear improvement.
- `v5.grade.best.uninterested.007` · `reaction` · **unapproved**: Best, or close enough.
- `v5.grade.best.uninterested.008` · `reaction` · **unapproved**: Nothing to add.
- `v5.grade.best.uninterested.009` · `reaction` · **unapproved**: Pretty straightforward.
- `v5.grade.best.uninterested.010` · `reaction` · **unapproved**: Carry on.
- `v5.grade.best.uninterested.011` · `reaction` · **unapproved**: Correct.
- `v5.grade.best.uninterested.012` · `reaction` · **unapproved**: Good.
- `v5.grade.best.uninterested.013` · `reaction` · **unapproved**: That'll do.
- `v5.grade.best.uninterested.014` · `reaction` · **unapproved**: Fine by me.
- `v5.grade.best.uninterested.p4-001` · `reaction` · **unapproved**: Among the best.

### uninterested-but-interested

- `v5.grade.best.uninterested-but-interested.001` · `reaction` · **unapproved**: I like that. Not enough to write an essay about it, but I like it.
- `v5.grade.best.uninterested-but-interested.002` · `reaction` · **unapproved**: Correct! No need to summon a committee about it.
- `v5.grade.best.uninterested-but-interested.003` · `reaction` · **unapproved**: The move selection department has done its job.
- `v5.grade.best.uninterested-but-interested.004` · `reaction` · **unapproved**: That one can stay exactly where it is.
- `v5.grade.best.uninterested-but-interested.005` · `reaction` · **unapproved**: A perfectly sensible use of a turn, for once.
- `v5.grade.best.uninterested-but-interested.006` · `reaction` · **unapproved**: I was going to suggest an improvement. Apparently there isn't a meaningful one.
- `v5.grade.best.uninterested-but-interested.007` · `reaction` · **unapproved**: No complaints from this department.
- `v5.grade.best.uninterested-but-interested.008` · `reaction` · **unapproved**: Excellent business. A perfectly agreeable turn of events.
- `v5.grade.best.uninterested-but-interested.009` · `reaction` · **unapproved**: Excellent, a completely sensible decision. I have very little to complain about, which is a pleasant change.
- `v5.grade.best.uninterested-but-interested.010` · `reaction` · **unapproved**: Best move. It is nice to have one of those without a whole dramatic incident attached.
- `v5.grade.best.uninterested-but-interested.011` · `reaction` · **unapproved**: I like that decision. I will not be putting together a presentation on the subject.
- `v5.grade.best.uninterested-but-interested.012` · `reaction` · **unapproved**: Very nice. I shall enjoy this brief period of not having any concerns.
- `v5.grade.best.uninterested-but-interested.013` · `reaction` · **unapproved**: That was the right move. There, that is the entire lecture.
- `v5.grade.best.uninterested-but-interested.014` · `reaction` · **unapproved**: Good! We have achieved accuracy and I have achieved a moment of contentment.
- `v5.grade.best.uninterested-but-interested.015` · `reaction` · **unapproved**: I was prepared to offer an opinion. Fortunately it is a positive one.
- `v5.grade.best.uninterested-but-interested.016` · `reaction` · **unapproved**: That one can stay exactly where it is. No complaints from this department.
- `v5.grade.best.uninterested-but-interested.017` · `reaction` · **unapproved**: Well played. Apparently the board and I are getting along today.
- `v5.grade.best.uninterested-but-interested.018` · `reaction` · **unapproved**: A proper move. I do enjoy when the proceedings make sense.
- `v5.grade.best.uninterested-but-interested.019` · `reaction` · **unapproved**: That is a nice bit of chess. I refuse to ruin the moment with a lengthy explanation.
- `v5.grade.best.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: One of the strongest choices. Nothing to complain about there.

## grade.excellent (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.excellent.enthusiastic.001` · `reaction` · **unapproved**: Very nicely played. A strong choice.
- `v5.grade.excellent.enthusiastic.002` · `reaction` · **unapproved**: That's a high-quality decision; keep going!
- `v5.grade.excellent.enthusiastic.003` · `reaction` · **unapproved**: Good work, even if there is a marginal refinement available.
- `v5.grade.excellent.enthusiastic.004` · `reaction` · **unapproved**: A move worth being pleased with.
- `v5.grade.excellent.enthusiastic.005` · `reaction` · **unapproved**: Very good! The preferred alternative is only a small improvement.
- `v5.grade.excellent.enthusiastic.006` · `reaction` · **unapproved**: That's a lovely practical choice; compare the slightly more accurate option if curious.
- `v5.grade.excellent.enthusiastic.007` · `reaction` · **unapproved**: A strong move without needing to be absolutely perfect.
- `v5.grade.excellent.enthusiastic.008` · `reaction` · **unapproved**: Excellent play. Keep going.
- `v5.grade.excellent.enthusiastic.p4-001` · `reaction` · **unapproved**: That's a strong choice. It's worth seeing what other good options were available too.

### analytical

- `v5.grade.excellent.analytical.001` · `reaction` · **unapproved**: A strong choice with only a small loss relative to the preferred move.
- `v5.grade.excellent.analytical.002` · `reaction` · **unapproved**: The alternative offers a limited improvement.
- `v5.grade.excellent.analytical.003` · `reaction` · **unapproved**: The move preserves most of the available position value.
- `v5.grade.excellent.analytical.004` · `reaction` · **unapproved**: The comparison supports high move quality despite a small difference.
- `v5.grade.excellent.analytical.005` · `reaction` · **unapproved**: The choice is close to the preferred move in quality.
- `v5.grade.excellent.analytical.006` · `reaction` · **unapproved**: Only a limited improvement is established by the comparison.
- `v5.grade.excellent.analytical.007` · `reaction` · **unapproved**: The remaining opportunity cost is small.
- `v5.grade.excellent.analytical.p4-001` · `reaction` · **unapproved**: The classification indicates a high-quality move, without establishing uniqueness.

### uninterested

- `v5.grade.excellent.uninterested.001` · `reaction` · **unapproved**: Not bad.
- `v5.grade.excellent.uninterested.002` · `reaction` · **unapproved**: Pretty good.
- `v5.grade.excellent.uninterested.003` · `reaction` · **unapproved**: Close enough.
- `v5.grade.excellent.uninterested.004` · `reaction` · **unapproved**: That’ll do nicely.
- `v5.grade.excellent.uninterested.005` · `reaction` · **unapproved**: Excellent, close to best.
- `v5.grade.excellent.uninterested.006` · `reaction` · **unapproved**: Small difference.
- `v5.grade.excellent.uninterested.007` · `reaction` · **unapproved**: Good enough for excellent.
- `v5.grade.excellent.uninterested.008` · `reaction` · **unapproved**: Almost.
- `v5.grade.excellent.uninterested.009` · `reaction` · **unapproved**: Very nice.
- `v5.grade.excellent.uninterested.p4-001` · `reaction` · **unapproved**: Excellent choice.

### uninterested-but-interested

- `v5.grade.excellent.uninterested-but-interested.001` · `reaction` · **unapproved**: Excellent! We can have a small celebration and get on with our lives.
- `v5.grade.excellent.uninterested-but-interested.002` · `reaction` · **unapproved**: The move is very good. The perfectionists can remain seated.
- `v5.grade.excellent.uninterested-but-interested.003` · `reaction` · **unapproved**: That's a respectable bit of chess, and I'm not opening a complaints form.
- `v5.grade.excellent.uninterested-but-interested.004` · `reaction` · **unapproved**: Very nice. A minor refinement is not worth a theatrical crisis.
- `v5.grade.excellent.uninterested-but-interested.005` · `reaction` · **unapproved**: I would not spend the evening regretting that decision.
- `v5.grade.excellent.uninterested-but-interested.006` · `reaction` · **unapproved**: There is a marginally better option, but this is very respectable.
- `v5.grade.excellent.uninterested-but-interested.007` · `reaction` · **unapproved**: An excellent move. I shall resist the temptation to quibble.
- `v5.grade.excellent.uninterested-but-interested.008` · `reaction` · **unapproved**: Very good indeed. That is more than sufficient for my current level of ambition.
- `v5.grade.excellent.uninterested-but-interested.009` · `reaction` · **unapproved**: Almost the best move. I am prepared to be completely normal about this.
- `v5.grade.excellent.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: A rather good choice. No need to pretend it was the only one.

## grade.good (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.good.enthusiastic.001` · `reaction` · **unapproved**: A playable choice. There's still room to refine the decision.
- `v5.grade.good.enthusiastic.002` · `reaction` · **unapproved**: Reasonable move; compare the stronger option when reviewing this position.
- `v5.grade.good.enthusiastic.003` · `reaction` · **unapproved**: That's fine. See whether the preferred line offers something extra.
- `v5.grade.good.enthusiastic.004` · `reaction` · **unapproved**: Keep going; this is a useful position to learn from.
- `v5.grade.good.enthusiastic.005` · `reaction` · **unapproved**: A reasonable decision. See whether the alternative offers something extra.
- `v5.grade.good.enthusiastic.006` · `reaction` · **unapproved**: This is playable; there's no need to turn every small improvement into a crisis.
- `v5.grade.good.enthusiastic.007` · `reaction` · **unapproved**: Solid enough. The comparison is a useful chance to learn something.
- `v5.grade.good.enthusiastic.008` · `reaction` · **unapproved**: That’s workable. On we go.
- `v5.grade.good.enthusiastic.p4-001` · `reaction` · **unapproved**: A reasonable choice. Save the deeper calculation for the positions that really need it.
- `v5.grade.good.enthusiastic.p4-002` · `reaction` · **unapproved**: Solid. Look ahead to the next decision rather than searching for a trophy on every move.

### analytical

- `v5.grade.good.analytical.001` · `reaction` · **unapproved**: A playable move with a modest opportunity cost.
- `v5.grade.good.analytical.002` · `reaction` · **unapproved**: The selected move is reasonable, although the comparison favours an alternative.
- `v5.grade.good.analytical.003` · `reaction` · **unapproved**: The move is not optimal but remains a sound practical choice within this grade.
- `v5.grade.good.analytical.004` · `reaction` · **unapproved**: A stronger candidate exists, but the gap is limited.
- `v5.grade.good.analytical.005` · `reaction` · **unapproved**: The modest difference from the preferred move is worth comparing.
- `v5.grade.good.analytical.006` · `reaction` · **unapproved**: The move is graded Good rather than optimal; no specific error mechanism follows from that alone.
- `v5.grade.good.analytical.007` · `reaction` · **unapproved**: There is room for improvement without the severity of a major mistake.
- `v5.grade.good.analytical.p4-001` · `reaction` · **unapproved**: The move receives a good assessment; no specific tactical claim follows from the grade.
- `v5.grade.good.analytical.p4-002` · `reaction` · **unapproved**: A good move, without necessarily matching the preferred continuation.

### uninterested

- `v5.grade.good.uninterested.001` · `reaction` · **unapproved**: It’ll do.
- `v5.grade.good.uninterested.002` · `reaction` · **unapproved**: Decent.
- `v5.grade.good.uninterested.003` · `reaction` · **unapproved**: Could be worse.
- `v5.grade.good.uninterested.004` · `reaction` · **unapproved**: Fine, I suppose.
- `v5.grade.good.uninterested.005` · `reaction` · **unapproved**: Reasonable choice.
- `v5.grade.good.uninterested.006` · `reaction` · **unapproved**: Fine, not best.
- `v5.grade.good.uninterested.007` · `reaction` · **unapproved**: Could improve.
- `v5.grade.good.uninterested.008` · `reaction` · **unapproved**: Reasonable.
- `v5.grade.good.uninterested.009` · `reaction` · **unapproved**: Okay.
- `v5.grade.good.uninterested.010` · `reaction` · **unapproved**: Fine.
- `v5.grade.good.uninterested.011` · `reaction` · **unapproved**: Fair.
- `v5.grade.good.uninterested.p4-001` · `reaction` · **unapproved**: Good enough.

### uninterested-but-interested

- `v5.grade.good.uninterested-but-interested.001` · `reaction` · **unapproved**: Well, that's perfectly respectable. Nobody needs to write to management.
- `v5.grade.good.uninterested-but-interested.002` · `reaction` · **unapproved**: Not bad at all. I'm enjoying the fact that I have very little to complain about.
- `v5.grade.good.uninterested-but-interested.003` · `reaction` · **unapproved**: A decent move. Hardly the occasion for a parade, but fine.
- `v5.grade.good.uninterested-but-interested.004` · `reaction` · **unapproved**: The move has passed inspection without winning a trophy.
- `v5.grade.good.uninterested-but-interested.005` · `reaction` · **unapproved**: I see the appeal. There was a somewhat better arrangement.
- `v5.grade.good.uninterested-but-interested.006` · `reaction` · **unapproved**: A perfectly adequate turn. The board has not demanded a public inquiry.
- `v5.grade.good.uninterested-but-interested.007` · `reaction` · **unapproved**: Fine by me, though apparently not the engine's favourite.
- `v5.grade.good.uninterested-but-interested.008` · `reaction` · **unapproved**: That is an entirely acceptable use of a turn. I have no strong feelings either way.
- `v5.grade.good.uninterested-but-interested.009` · `reaction` · **unapproved**: Good enough for me. Admittedly my standards for the amount of effort I put into explaining this are fairly low.
- `v5.grade.good.uninterested-but-interested.010` · `reaction` · **unapproved**: A respectable bit of chess. I shall refrain from requesting a commemorative plaque.
- `v5.grade.good.uninterested-but-interested.011` · `reaction` · **unapproved**: Fine! It has not made the situation dramatically worse, and I appreciate that.
- `v5.grade.good.uninterested-but-interested.012` · `reaction` · **unapproved**: A perfectly ordinary good move. I was promised chess and that is precisely what I have received.
- `v5.grade.good.uninterested-but-interested.013` · `reaction` · **unapproved**: That will do. We can postpone the inevitable excitement until another turn.
- `v5.grade.good.uninterested-but-interested.014` · `reaction` · **unapproved**: Not the best thing that has ever happened on this board, but certainly not the worst.
- `v5.grade.good.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: A move that does not need a long explanation to justify its existence.
- `v5.grade.good.uninterested-but-interested.p4-002` · `reaction` · **unapproved**: Perfectly serviceable chess.

## grade.book (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.book.enthusiastic.001` · `reaction` · **unapproved**: Familiar opening territory. Good to know the position as well as the moves.
- `v5.grade.book.enthusiastic.002` · `reaction` · **unapproved**: This follows a recognised opening line. Look at the resulting setup.
- `v5.grade.book.enthusiastic.003` · `reaction` · **unapproved**: We're still in established opening play.
- `v5.grade.book.enthusiastic.004` · `reaction` · **unapproved**: The move matches the opening book; use the position to understand what comes next.
- `v5.grade.book.enthusiastic.005` · `reaction` · **unapproved**: We're following a known opening line here.
- `v5.grade.book.enthusiastic.006` · `reaction` · **unapproved**: A familiar theoretical move. Pay attention to the position that develops.
- `v5.grade.book.enthusiastic.007` · `reaction` · **unapproved**: Recognised opening play; the interesting decisions may come later.
- `v5.grade.book.enthusiastic.008` · `reaction` · **unapproved**: A familiar opening choice.

### analytical

- `v5.grade.book.analytical.001` · `reaction` · **unapproved**: The move matches a recognised opening-book entry.
- `v5.grade.book.analytical.002` · `reaction` · **unapproved**: The current move belongs to established opening theory.
- `v5.grade.book.analytical.003` · `reaction` · **unapproved**: The opening database recognises the position and move.
- `v5.grade.book.analytical.004` · `reaction` · **unapproved**: Book recognition identifies a known line, not a guarantee of optimal play.
- `v5.grade.book.analytical.005` · `reaction` · **unapproved**: The move is recognised in the opening book.
- `v5.grade.book.analytical.006` · `reaction` · **unapproved**: Book recognition identifies the move's history, not its merit in every continuation.
- `v5.grade.book.analytical.007` · `reaction` · **unapproved**: The opening data contains this move in the active history.

### uninterested

- `v5.grade.book.uninterested.001` · `reaction` · **unapproved**: Still book.
- `v5.grade.book.uninterested.002` · `reaction` · **unapproved**: Standard stuff.
- `v5.grade.book.uninterested.003` · `reaction` · **unapproved**: Theory.
- `v5.grade.book.uninterested.004` · `reaction` · **unapproved**: Familiar territory.
- `v5.grade.book.uninterested.005` · `reaction` · **unapproved**: Book move.
- `v5.grade.book.uninterested.006` · `reaction` · **unapproved**: Known theory.
- `v5.grade.book.uninterested.007` · `reaction` · **unapproved**: Still in book.
- `v5.grade.book.uninterested.008` · `reaction` · **unapproved**: Nothing new yet.
- `v5.grade.book.uninterested.009` · `reaction` · **unapproved**: Book.
- `v5.grade.book.uninterested.010` · `reaction` · **unapproved**: Standard.
- `v5.grade.book.uninterested.011` · `reaction` · **unapproved**: As expected.

### uninterested-but-interested

- `v5.grade.book.uninterested-but-interested.001` · `reaction` · **unapproved**: The book has spoken. I'm quite happy to let it do the talking.
- `v5.grade.book.uninterested-but-interested.002` · `reaction` · **unapproved**: Standard opening stuff. I'll be considerably more interested when something unexpected happens.
- `v5.grade.book.uninterested-but-interested.003` · `reaction` · **unapproved**: The opening has come with instructions. How convenient.
- `v5.grade.book.uninterested-but-interested.004` · `reaction` · **unapproved**: Another entry in the book. Eventually we'll need to do some thinking of our own.
- `v5.grade.book.uninterested-but-interested.005` · `reaction` · **unapproved**: This bit of the game has been done before.
- `v5.grade.book.uninterested-but-interested.006` · `reaction` · **unapproved**: Someone has already done a considerable amount of homework on this.
- `v5.grade.book.uninterested-but-interested.007` · `reaction` · **unapproved**: Not an unfamiliar chapter of the opening manual.
- `v5.grade.book.uninterested-but-interested.008` · `reaction` · **unapproved**: We're still following opening theory. Wonderful. Somebody else has done the thinking for us.
- `v5.grade.book.uninterested-but-interested.009` · `reaction` · **unapproved**: We are still in the book. I do appreciate having somebody else prepare the agenda.
- `v5.grade.book.uninterested-but-interested.010` · `reaction` · **unapproved**: A book move! Nothing scandalous has happened to opening theory today.
- `v5.grade.book.uninterested-but-interested.011` · `reaction` · **unapproved**: Very good. The opening has been given a reassuring amount of prior notice.
- `v5.grade.book.uninterested-but-interested.012` · `reaction` · **unapproved**: Still following the script. I have no objections to a predictable first act.
- `v5.grade.book.uninterested-but-interested.013` · `reaction` · **unapproved**: A familiar opening move. The drama can start when it is ready.
- `v5.grade.book.uninterested-but-interested.014` · `reaction` · **unapproved**: This has been done before. Excellent news for anyone who dislikes surprises.

## grade.forced (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.forced.enthusiastic.001` · `reaction` · **unapproved**: Only one legal move here, so the decision is made for us.
- `v5.grade.forced.enthusiastic.002` · `reaction` · **unapproved**: The key is recognising why all the other moves are illegal.
- `v5.grade.forced.enthusiastic.003` · `reaction` · **unapproved**: There's no choice to compare: this is the sole legal move.
- `v5.grade.forced.enthusiastic.004` · `reaction` · **unapproved**: One legal answer. Focus on the next position instead.
- `v5.grade.forced.enthusiastic.005` · `reaction` · **unapproved**: One legal move. A very short multiple-choice question.
- `v5.grade.forced.enthusiastic.006` · `reaction` · **unapproved**: Only one legal move, so this is about understanding why the others aren't possible.
- `v5.grade.forced.enthusiastic.007` · `reaction` · **unapproved**: The position decides this turn for us; there is no other legal reply.
- `v5.grade.forced.enthusiastic.008` · `reaction` · **unapproved**: No need to search for a better legal move here; there's just one.
- `v5.grade.forced.enthusiastic.009` · `reaction` · **unapproved**: No decision to make on that one.

### analytical

- `v5.grade.forced.analytical.001` · `reaction` · **unapproved**: There is exactly one legal move in the position.
- `v5.grade.forced.analytical.002` · `reaction` · **unapproved**: Every alternative is excluded by legality rather than evaluation.
- `v5.grade.forced.analytical.003` · `reaction` · **unapproved**: Move quality is not a choice here because only one move is legal.
- `v5.grade.forced.analytical.004` · `reaction` · **unapproved**: The position imposes a single legal response.
- `v5.grade.forced.analytical.005` · `reaction` · **unapproved**: The position permits the played move and no other legal choice.
- `v5.grade.forced.analytical.006` · `reaction` · **unapproved**: The choice is forced by legality, not by a comparison of alternative legal moves.
- `v5.grade.forced.analytical.007` · `reaction` · **unapproved**: The legal move set has one member.
- `v5.grade.forced.analytical.008` · `reaction` · **unapproved**: This is the unique legal move, independently of its evaluation.

### uninterested

- `v5.grade.forced.uninterested.001` · `reaction` · **unapproved**: Had to.
- `v5.grade.forced.uninterested.002` · `reaction` · **unapproved**: Only legal move.
- `v5.grade.forced.uninterested.003` · `reaction` · **unapproved**: One option.
- `v5.grade.forced.uninterested.004` · `reaction` · **unapproved**: Not much choice.
- `v5.grade.forced.uninterested.005` · `reaction` · **unapproved**: No choice.
- `v5.grade.forced.uninterested.006` · `reaction` · **unapproved**: Compulsory.
- `v5.grade.forced.uninterested.007` · `reaction` · **unapproved**: Only move.

### uninterested-but-interested

- `v5.grade.forced.uninterested-but-interested.001` · `reaction` · **unapproved**: One legal move. A thrilling contest between an option and absolutely nothing.
- `v5.grade.forced.uninterested-but-interested.002` · `reaction` · **unapproved**: Well, that was a short meeting. There was one legal answer.
- `v5.grade.forced.uninterested-but-interested.003` · `reaction` · **unapproved**: The board has supplied a one-item menu. We have selected the item.
- `v5.grade.forced.uninterested-but-interested.004` · `reaction` · **unapproved**: We have not so much chosen a move as complied with a requirement.
- `v5.grade.forced.uninterested-but-interested.005` · `reaction` · **unapproved**: The options meeting has been cancelled for lack of options.
- `v5.grade.forced.uninterested-but-interested.006` · `reaction` · **unapproved**: Not much room for creative interpretation there.
- `v5.grade.forced.uninterested-but-interested.007` · `reaction` · **unapproved**: A decision requiring remarkably little debate.
- `v5.grade.forced.uninterested-but-interested.008` · `reaction` · **unapproved**: A compulsory move. I think even I could have narrowed the choices down.
- `v5.grade.forced.uninterested-but-interested.009` · `reaction` · **unapproved**: One legal move. Even I could conduct an extraordinarily short lesson on this decision.
- `v5.grade.forced.uninterested-but-interested.010` · `reaction` · **unapproved**: There was no choice. I appreciate being spared the decision-making process.
- `v5.grade.forced.uninterested-but-interested.011` · `reaction` · **unapproved**: An impressively straightforward decision, largely because it was not a decision.
- `v5.grade.forced.uninterested-but-interested.012` · `reaction` · **unapproved**: One possibility. The committee has reached a very swift consensus.

## grade.inaccuracy (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.inaccuracy.enthusiastic.001` · `reaction` · **unapproved**: A small slip. Compare the alternatives and see what could be improved.
- `v5.grade.inaccuracy.enthusiastic.002` · `reaction` · **unapproved**: Not quite the most accurate choice, but a useful learning moment.
- `v5.grade.inaccuracy.enthusiastic.003` · `reaction` · **unapproved**: There's a modest improvement available here.
- `v5.grade.inaccuracy.enthusiastic.004` · `reaction` · **unapproved**: Worth revisiting, particularly to see why the stronger move is better.
- `v5.grade.inaccuracy.enthusiastic.005` · `reaction` · **unapproved**: A small slip. Compare the options and see what could have been improved.
- `v5.grade.inaccuracy.enthusiastic.006` · `reaction` · **unapproved**: There's a more precise way to handle this position, but this isn't a disaster.
- `v5.grade.inaccuracy.enthusiastic.007` · `reaction` · **unapproved**: This is a good moment to practise comparing two reasonable candidates.
- `v5.grade.inaccuracy.enthusiastic.p4-001` · `reaction` · **unapproved**: Not the most precise choice, but this is a useful chance to compare the alternatives calmly.

### analytical

- `v5.grade.inaccuracy.analytical.001` · `reaction` · **unapproved**: The move gives up a modest amount of position value.
- `v5.grade.inaccuracy.analytical.002` · `reaction` · **unapproved**: A more accurate alternative is supported by the comparison.
- `v5.grade.inaccuracy.analytical.003` · `reaction` · **unapproved**: The decision has a limited but meaningful cost.
- `v5.grade.inaccuracy.analytical.004` · `reaction` · **unapproved**: The gap to the preferred move is relatively small, but not negligible.
- `v5.grade.inaccuracy.analytical.005` · `reaction` · **unapproved**: The move loses a limited amount of advantage relative to the preferred choice.
- `v5.grade.inaccuracy.analytical.006` · `reaction` · **unapproved**: The error is modest; the grade does not establish its precise cause.
- `v5.grade.inaccuracy.analytical.007` · `reaction` · **unapproved**: The improvement is meaningful but not large enough for a more severe classification.
- `v5.grade.inaccuracy.analytical.p4-001` · `reaction` · **unapproved**: The classification indicates a loss of precision, not necessarily a decisive change.

### uninterested

- `v5.grade.inaccuracy.uninterested.001` · `reaction` · **unapproved**: Slightly off.
- `v5.grade.inaccuracy.uninterested.002` · `reaction` · **unapproved**: Could be better.
- `v5.grade.inaccuracy.uninterested.003` · `reaction` · **unapproved**: Not quite.
- `v5.grade.inaccuracy.uninterested.004` · `reaction` · **unapproved**: Slight slip.
- `v5.grade.inaccuracy.uninterested.005` · `reaction` · **unapproved**: Could be sharper.
- `v5.grade.inaccuracy.uninterested.006` · `reaction` · **unapproved**: Small error.
- `v5.grade.inaccuracy.uninterested.007` · `reaction` · **unapproved**: A little inaccurate.
- `v5.grade.inaccuracy.uninterested.008` · `reaction` · **unapproved**: Could improve.
- `v5.grade.inaccuracy.uninterested.009` · `reaction` · **unapproved**: Hmm.
- `v5.grade.inaccuracy.uninterested.p4-001` · `reaction` · **unapproved**: Less precise.

### uninterested-but-interested

- `v5.grade.inaccuracy.uninterested-but-interested.001` · `reaction` · **unapproved**: A little imprecision. Nothing worth cancelling dinner over.
- `v5.grade.inaccuracy.uninterested-but-interested.002` · `reaction` · **unapproved**: The move is a bit off. I shall register my dissatisfaction in the smallest possible font.
- `v5.grade.inaccuracy.uninterested-but-interested.003` · `reaction` · **unapproved**: Not ideal, but I am not yet preparing a formal complaint.
- `v5.grade.inaccuracy.uninterested-but-interested.004` · `reaction` · **unapproved**: A small wobble. Let's not turn it into a recurring feature.
- `v5.grade.inaccuracy.uninterested-but-interested.005` · `reaction` · **unapproved**: A minor wobble. We need not declare an emergency.
- `v5.grade.inaccuracy.uninterested-but-interested.006` · `reaction` · **unapproved**: Not quite the arrangement I would have preferred.
- `v5.grade.inaccuracy.uninterested-but-interested.007` · `reaction` · **unapproved**: A little untidy. Moving on, preferably more accurately.
- `v5.grade.inaccuracy.uninterested-but-interested.008` · `reaction` · **unapproved**: A slight wobble. I would prefer we avoid making it a regular feature.
- `v5.grade.inaccuracy.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: A small slip. No need to organise a disaster committee yet.

## grade.mistake (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.mistake.enthusiastic.001` · `reaction` · **unapproved**: This decision costs something meaningful. Look at the stronger alternative.
- `v5.grade.mistake.enthusiastic.002` · `reaction` · **unapproved**: An important spot to review: find what the better move preserves.
- `v5.grade.mistake.enthusiastic.003` · `reaction` · **unapproved**: Not the choice we want here. Compare the replies before drawing a lesson.
- `v5.grade.mistake.enthusiastic.004` · `reaction` · **unapproved**: There's a significant improvement available at this decision.
- `v5.grade.mistake.enthusiastic.005` · `reaction` · **unapproved**: That costs something important. Look for the difference in the stronger line.
- `v5.grade.mistake.enthusiastic.006` · `reaction` · **unapproved**: Worth stopping here and reviewing what changed in the position.
- `v5.grade.mistake.enthusiastic.007` · `reaction` · **unapproved**: A meaningful setback, but focus on the cause rather than the label.
- `v5.grade.mistake.enthusiastic.p4-001` · `reaction` · **unapproved**: This decision makes the position less favourable. Work back from the opponent's options to see what could improve.

### analytical

- `v5.grade.mistake.analytical.001` · `reaction` · **unapproved**: The selected move causes a meaningful deterioration relative to the stronger alternative.
- `v5.grade.mistake.analytical.002` · `reaction` · **unapproved**: The comparison identifies a substantial error at this decision.
- `v5.grade.mistake.analytical.003` · `reaction` · **unapproved**: The move relinquishes an important amount of position value.
- `v5.grade.mistake.analytical.004` · `reaction` · **unapproved**: Review the difference between the actual move and the stronger candidate.
- `v5.grade.mistake.analytical.005` · `reaction` · **unapproved**: The comparison identifies a substantial error, not merely a marginally inferior choice.
- `v5.grade.mistake.analytical.006` · `reaction` · **unapproved**: The move causes a significant deterioration; use the specific mechanism if available.
- `v5.grade.mistake.analytical.007` · `reaction` · **unapproved**: The position after the move is significantly less favourable in the analysis.
- `v5.grade.mistake.analytical.p4-001` · `reaction` · **unapproved**: A meaningful deterioration; identify its cause before prescribing a replacement.

### uninterested

- `v5.grade.mistake.uninterested.001` · `reaction` · **unapproved**: Not great.
- `v5.grade.mistake.uninterested.002` · `reaction` · **unapproved**: That costs something.
- `v5.grade.mistake.uninterested.003` · `reaction` · **unapproved**: Hmm. No.
- `v5.grade.mistake.uninterested.004` · `reaction` · **unapproved**: That hurts.
- `v5.grade.mistake.uninterested.005` · `reaction` · **unapproved**: A proper mistake.
- `v5.grade.mistake.uninterested.006` · `reaction` · **unapproved**: Review that one.
- `v5.grade.mistake.uninterested.007` · `reaction` · **unapproved**: Costly.
- `v5.grade.mistake.uninterested.008` · `reaction` · **unapproved**: Hmm.
- `v5.grade.mistake.uninterested.009` · `reaction` · **unapproved**: A mistake.
- `v5.grade.mistake.uninterested.010` · `reaction` · **unapproved**: Not good.
- `v5.grade.mistake.uninterested.p4-001` · `reaction` · **unapproved**: Mistake. Revisit it.

### uninterested-but-interested

- `v5.grade.mistake.uninterested-but-interested.001` · `reaction` · **unapproved**: Well, that was an unfortunate contribution to the proceedings.
- `v5.grade.mistake.uninterested-but-interested.002` · `reaction` · **unapproved**: That move has rather taken the shine off the occasion.
- `v5.grade.mistake.uninterested-but-interested.003` · `reaction` · **unapproved**: I had very reasonable expectations for that turn. They have not been met.
- `v5.grade.mistake.uninterested-but-interested.004` · `reaction` · **unapproved**: The move has added a problem the position did not need.
- `v5.grade.mistake.uninterested-but-interested.005` · `reaction` · **unapproved**: That is an unnecessary complication.
- `v5.grade.mistake.uninterested-but-interested.006` · `reaction` · **unapproved**: I would have liked a different contribution to the position.
- `v5.grade.mistake.uninterested-but-interested.007` · `reaction` · **unapproved**: That was more expensive than it needed to be.
- `v5.grade.mistake.uninterested-but-interested.008` · `reaction` · **unapproved**: Right. That is a proper mistake. I was hoping for something a little more productive.
- `v5.grade.mistake.uninterested-but-interested.009` · `reaction` · **unapproved**: I do not particularly care for that decision. I suspect the board shares the sentiment.
- `v5.grade.mistake.uninterested-but-interested.010` · `reaction` · **unapproved**: A significant error. We have introduced a problem where a perfectly good move was available.
- `v5.grade.mistake.uninterested-but-interested.011` · `reaction` · **unapproved**: I was enjoying that position. This development is not especially welcome.
- `v5.grade.mistake.uninterested-but-interested.012` · `reaction` · **unapproved**: Not the decision I would have wanted to see. I shall try to remain optimistic.
- `v5.grade.mistake.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: This decision deserves a second look, rather than a longer speech about the label.

## grade.miss (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.miss.enthusiastic.001` · `reaction` · **unapproved**: There was a significant chance here. Compare the move with the missed opportunity.
- `v5.grade.miss.enthusiastic.002` · `reaction` · **unapproved**: This is a great position to study again: an important resource was left unused.
- `v5.grade.miss.enthusiastic.003` · `reaction` · **unapproved**: The opportunity was real; look at what the preferred line changes.
- `v5.grade.miss.enthusiastic.004` · `reaction` · **unapproved**: Don't skip this moment in review. Find the chance that the move didn't take.
- `v5.grade.miss.enthusiastic.005` · `reaction` · **unapproved**: There was a significant chance here. Try to find what the better continuation offered.
- `v5.grade.miss.enthusiastic.006` · `reaction` · **unapproved**: A missed opportunity is worth revisiting even when the played move looked natural.
- `v5.grade.miss.enthusiastic.007` · `reaction` · **unapproved**: Go back a move and look for the resource that slipped by.
- `v5.grade.miss.enthusiastic.p4-001` · `reaction` · **unapproved**: There was a worthwhile opportunity here. Go back to the decision point and look for the stronger idea.

### analytical

- `v5.grade.miss.analytical.001` · `reaction` · **unapproved**: A significant supported opportunity was not realised by the selected move.
- `v5.grade.miss.analytical.002` · `reaction` · **unapproved**: The preferred comparison identifies a resource that the played move misses.
- `v5.grade.miss.analytical.003` · `reaction` · **unapproved**: The important distinction is the outcome available before the move and the one retained afterwards.
- `v5.grade.miss.analytical.004` · `reaction` · **unapproved**: The decision fails to exploit a meaningful chance in the position.
- `v5.grade.miss.analytical.005` · `reaction` · **unapproved**: The error is failure to exploit a meaningful opportunity, rather than necessarily creating a new threat.
- `v5.grade.miss.analytical.006` · `reaction` · **unapproved**: The better candidate offers an important outcome that this choice does not retain.
- `v5.grade.miss.analytical.007` · `reaction` · **unapproved**: The key comparison is the opportunity available before the decision and what remains afterwards.
- `v5.grade.miss.analytical.p4-001` · `reaction` · **unapproved**: The move misses an available opportunity; the nature of the opportunity needs its own evidence.

### uninterested

- `v5.grade.miss.uninterested.001` · `reaction` · **unapproved**: Missed it.
- `v5.grade.miss.uninterested.002` · `reaction` · **unapproved**: There was a chance.
- `v5.grade.miss.uninterested.003` · `reaction` · **unapproved**: Opportunity gone.
- `v5.grade.miss.uninterested.004` · `reaction` · **unapproved**: Chance gone.
- `v5.grade.miss.uninterested.005` · `reaction` · **unapproved**: Chance missed.
- `v5.grade.miss.uninterested.006` · `reaction` · **unapproved**: Opportunity passed.
- `v5.grade.miss.uninterested.007` · `reaction` · **unapproved**: Look at the missed chance.
- `v5.grade.miss.uninterested.008` · `reaction` · **unapproved**: Ah well.
- `v5.grade.miss.uninterested.009` · `reaction` · **unapproved**: Oh well.
- `v5.grade.miss.uninterested.p4-001` · `reaction` · **unapproved**: Opportunity missed.

### uninterested-but-interested

- `v5.grade.miss.uninterested-but-interested.001` · `reaction` · **unapproved**: Well, there goes that opportunity. It was nice knowing it.
- `v5.grade.miss.uninterested-but-interested.002` · `reaction` · **unapproved**: Opportunity arrived. Opportunity departed. We were apparently not receiving visitors.
- `v5.grade.miss.uninterested-but-interested.003` · `reaction` · **unapproved**: A chance on the board and nothing to show for it. That is disappointing viewing.
- `v5.grade.miss.uninterested-but-interested.004` · `reaction` · **unapproved**: I had the confetti ready. It can go back in the cupboard.
- `v5.grade.miss.uninterested-but-interested.005` · `reaction` · **unapproved**: There was something rather useful available. Shame about the follow-through.
- `v5.grade.miss.uninterested-but-interested.006` · `reaction` · **unapproved**: I was beginning to get interested in that possibility.
- `v5.grade.miss.uninterested-but-interested.007` · `reaction` · **unapproved**: That was an occasion for action, apparently not taken.
- `v5.grade.miss.uninterested-but-interested.008` · `reaction` · **unapproved**: Well, there was a perfectly good opportunity and it has been left untouched. Remarkable restraint.
- `v5.grade.miss.uninterested-but-interested.009` · `reaction` · **unapproved**: I was preparing to be very excited about that chance. It has gone now.
- `v5.grade.miss.uninterested-but-interested.010` · `reaction` · **unapproved**: The chance has passed by. A small memorial service will be held after the game.
- `v5.grade.miss.uninterested-but-interested.011` · `reaction` · **unapproved**: That was the moment! It has now become a very frustrating moment to watch.
- `v5.grade.miss.uninterested-but-interested.012` · `reaction` · **unapproved**: A missed opportunity. I had already mentally arranged the celebrations.
- `v5.grade.miss.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: The interesting move may be the one that never appeared on the board.

## grade.blunder (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.blunder.enthusiastic.001` · `reaction` · **unapproved**: That's a serious error. Compare the alternatives carefully before moving on.
- `v5.grade.blunder.enthusiastic.002` · `reaction` · **unapproved**: This is a major turning point in the position. Find the concrete reason if the line is available.
- `v5.grade.blunder.enthusiastic.003` · `reaction` · **unapproved**: A costly decision; focus on the missed defence or opportunity rather than the label.
- `v5.grade.blunder.enthusiastic.004` · `reaction` · **unapproved**: Worth stopping on this one. Work out what the stronger move would have retained.
- `v5.grade.blunder.enthusiastic.005` · `reaction` · **unapproved**: That's a serious setback. Find the concrete problem before moving on.
- `v5.grade.blunder.enthusiastic.006` · `reaction` · **unapproved**: Ouch. Don't let the grade be the whole lesson; examine the reply that makes the move so costly.
- `v5.grade.blunder.enthusiastic.007` · `reaction` · **unapproved**: This is an important review moment. Check the opponent's threats from the resulting board.
- `v5.grade.blunder.enthusiastic.p4-001` · `reaction` · **unapproved**: A serious mistake, but also an important review position. Find the first point where the calculation went wrong.

### analytical

- `v5.grade.blunder.analytical.001` · `reaction` · **unapproved**: The move causes a major deterioration in the comparison.
- `v5.grade.blunder.analytical.002` · `reaction` · **unapproved**: A substantial position-value loss is associated with this decision.
- `v5.grade.blunder.analytical.003` · `reaction` · **unapproved**: The difference from the preferred move is severe.
- `v5.grade.blunder.analytical.004` · `reaction` · **unapproved**: The selected move gives up a major part of the position's prospects.
- `v5.grade.blunder.analytical.005` · `reaction` · **unapproved**: The move incurs a major loss relative to the stronger continuation.
- `v5.grade.blunder.analytical.006` · `reaction` · **unapproved**: A severe deterioration requires examination of the opponent's resources.
- `v5.grade.blunder.analytical.007` · `reaction` · **unapproved**: The severity of the error is established; its tactical explanation requires position-specific evidence.
- `v5.grade.blunder.analytical.p4-001` · `reaction` · **unapproved**: A substantial deterioration. The specific cause should take precedence over a generic reaction.

### uninterested

- `v5.grade.blunder.uninterested.001` · `reaction` · **unapproved**: Ouch.
- `v5.grade.blunder.uninterested.002` · `reaction` · **unapproved**: That’s costly.
- `v5.grade.blunder.uninterested.003` · `reaction` · **unapproved**: That was a big one.
- `v5.grade.blunder.uninterested.004` · `reaction` · **unapproved**: Very bad.
- `v5.grade.blunder.uninterested.005` · `reaction` · **unapproved**: Big error.
- `v5.grade.blunder.uninterested.006` · `reaction` · **unapproved**: Not good at all.
- `v5.grade.blunder.uninterested.007` · `reaction` · **unapproved**: Recheck the position.
- `v5.grade.blunder.uninterested.008` · `reaction` · **unapproved**: Oh dear.
- `v5.grade.blunder.uninterested.009` · `reaction` · **unapproved**: Not good.
- `v5.grade.blunder.uninterested.010` · `reaction` · **unapproved**: Right. Wow.
- `v5.grade.blunder.uninterested.p4-001` · `reaction` · **unapproved**: Serious error.

### uninterested-but-interested

- `v5.grade.blunder.uninterested-but-interested.001` · `reaction` · **unapproved**: Good grief. That is not a small hiccup; that is a whole new problem.
- `v5.grade.blunder.uninterested-but-interested.002` · `reaction` · **unapproved**: I have seen the move, and unfortunately I cannot unsee it.
- `v5.grade.blunder.uninterested-but-interested.003` · `reaction` · **unapproved**: What a costly decision. That turn did not need to be quite so eventful.
- `v5.grade.blunder.uninterested-but-interested.004` · `reaction` · **unapproved**: The position did not need that much renovation in a single move.
- `v5.grade.blunder.uninterested-but-interested.005` · `reaction` · **unapproved**: Well, that has made the position considerably less agreeable.
- `v5.grade.blunder.uninterested-but-interested.006` · `reaction` · **unapproved**: I was rather enjoying the position before that happened.
- `v5.grade.blunder.uninterested-but-interested.007` · `reaction` · **unapproved**: A rather expensive way to spend a turn.
- `v5.grade.blunder.uninterested-but-interested.008` · `reaction` · **unapproved**: That is a dreadful move. I am going to need a moment to adjust to this new reality.
- `v5.grade.blunder.uninterested-but-interested.009` · `reaction` · **unapproved**: What was the occasion for that particular decision? It has made the game considerably worse.
- `v5.grade.blunder.uninterested-but-interested.010` · `reaction` · **unapproved**: I have several questions about that move, none of which are complimentary.
- `v5.grade.blunder.uninterested-but-interested.011` · `reaction` · **unapproved**: That is a blunder of considerable ambition. I would have preferred considerably less ambition.
- `v5.grade.blunder.uninterested-but-interested.012` · `reaction` · **unapproved**: Well, that is an excellent way to make the game unnecessarily difficult.
- `v5.grade.blunder.uninterested-but-interested.013` · `reaction` · **unapproved**: Right. I am not offering that decision a standing ovation.
- `v5.grade.blunder.uninterested-but-interested.014` · `reaction` · **unapproved**: That move has really let the entire position down.
- `v5.grade.blunder.uninterested-but-interested.015` · `reaction` · **unapproved**: A truly unfortunate contribution to the board. I would like to register a complaint.
- `v5.grade.blunder.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: This is one of the positions worth reviewing rather than rushing past.

## grade.catastrophe (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.catastrophe.enthusiastic.001` · `reaction` · **unapproved**: A devastating decision. Study the supported mating consequence and the alternative that avoided it.
- `v5.grade.catastrophe.enthusiastic.002` · `reaction` · **unapproved**: This is a particularly severe error. Revisit the position before it happened.
- `v5.grade.catastrophe.enthusiastic.003` · `reaction` · **unapproved**: The position has changed dramatically; this is one of the most important moments to review.
- `v5.grade.catastrophe.enthusiastic.004` · `reaction` · **unapproved**: An enormous loss of prospects in a single turn. Look at the actual continuation.
- `v5.grade.catastrophe.enthusiastic.005` · `reaction` · **unapproved**: A very serious reversal in move quality. Take the time to understand the resulting position.
- `v5.grade.catastrophe.enthusiastic.006` · `reaction` · **unapproved**: This is the sort of decision worth analysing step by step. The grade alone isn't the lesson.
- `v5.grade.catastrophe.enthusiastic.007` · `reaction` · **unapproved**: A huge setback. Work through the concrete alternatives rather than guessing what went wrong.
- `v5.grade.catastrophe.enthusiastic.p4-001` · `reaction` · **unapproved**: This is a very costly decision. Review the position carefully, one verified consequence at a time.

### analytical

- `v5.grade.catastrophe.analytical.001` · `reaction` · **unapproved**: The decision meets the review's most severe error criterion.
- `v5.grade.catastrophe.analytical.002` · `reaction` · **unapproved**: The position deteriorates exceptionally sharply at this move.
- `v5.grade.catastrophe.analytical.003` · `reaction` · **unapproved**: The classification marks a severe adverse transition; the mating details require the associated evidence.
- `v5.grade.catastrophe.analytical.004` · `reaction` · **unapproved**: The move merits separate review because of the scale of the loss.
- `v5.grade.catastrophe.analytical.005` · `reaction` · **unapproved**: The highest-severity error classification calls for a close review of the decisive difference.
- `v5.grade.catastrophe.analytical.006` · `reaction` · **unapproved**: The cost is exceptional; a specific mating or material claim requires its own evidence.
- `v5.grade.catastrophe.analytical.007` · `reaction` · **unapproved**: The move meets the most severe error threshold; examine the comparison and its cause separately.
- `v5.grade.catastrophe.analytical.p4-001` · `reaction` · **unapproved**: The classifier assigns its most severe category; the cause and exact outcome remain separate questions.

### uninterested

- `v5.grade.catastrophe.uninterested.001` · `reaction` · **unapproved**: Rather costly.
- `v5.grade.catastrophe.uninterested.002` · `reaction` · **unapproved**: Disaster.
- `v5.grade.catastrophe.uninterested.003` · `reaction` · **unapproved**: Oh. Wow.
- `v5.grade.catastrophe.uninterested.004` · `reaction` · **unapproved**: Very bad indeed.
- `v5.grade.catastrophe.uninterested.005` · `reaction` · **unapproved**: Exceptionally costly.
- `v5.grade.catastrophe.uninterested.006` · `reaction` · **unapproved**: Major setback.
- `v5.grade.catastrophe.uninterested.007` · `reaction` · **unapproved**: Very severe error.
- `v5.grade.catastrophe.uninterested.008` · `reaction` · **unapproved**: Very bad.
- `v5.grade.catastrophe.uninterested.p4-001` · `reaction` · **unapproved**: Severe error.

### uninterested-but-interested

- `v5.grade.catastrophe.uninterested-but-interested.001` · `reaction` · **unapproved**: Good grief. That was an extraordinary amount of trouble to create in a single turn.
- `v5.grade.catastrophe.uninterested-but-interested.002` · `reaction` · **unapproved**: Well. That is an enormous amount of damage for one move.
- `v5.grade.catastrophe.uninterested-but-interested.003` · `reaction` · **unapproved**: The position has taken a spectacularly unfortunate turn. I did not have that on the itinerary.
- `v5.grade.catastrophe.uninterested-but-interested.004` · `reaction` · **unapproved**: The game just changed genres. That move is the reason.
- `v5.grade.catastrophe.uninterested-but-interested.005` · `reaction` · **unapproved**: That is quite a substantial collapse in the proceedings.
- `v5.grade.catastrophe.uninterested-but-interested.006` · `reaction` · **unapproved**: My previous optimism has been placed under review.
- `v5.grade.catastrophe.uninterested-but-interested.007` · `reaction` · **unapproved**: That has given the review a rather different tone.
- `v5.grade.catastrophe.uninterested-but-interested.008` · `reaction` · **unapproved**: I was expecting a game of chess, not an extremely brief collapse in the proceedings.
- `v5.grade.catastrophe.uninterested-but-interested.009` · `reaction` · **unapproved**: A catastrophic decision. That is not how I imagined this chapter ending.
- `v5.grade.catastrophe.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: A very expensive choice. The explanation had better be more useful than the label.

## grade.unrated (shared)

Gate: `requires-fixture-before-activation`. Minimum: 4 per voice. Required tokens: none.

### enthusiastic

- `v5.grade.unrated.enthusiastic.001` · `reaction` · **unapproved**: No reliable verdict yet, so let's leave the quality of this move open.
- `v5.grade.unrated.enthusiastic.002` · `reaction` · **unapproved**: We need a dependable comparison before drawing a lesson from this move.
- `v5.grade.unrated.enthusiastic.003` · `reaction` · **unapproved**: The position can still be studied, but the move isn't rated reliably.
- `v5.grade.unrated.enthusiastic.004` · `reaction` · **unapproved**: No confident grade here. Better to wait for evidence than guess.
- `v5.grade.unrated.enthusiastic.005` · `reaction` · **unapproved**: Let's leave the verdict open until there is enough analysis.
- `v5.grade.unrated.enthusiastic.006` · `reaction` · **unapproved**: Not every move needs a label immediately. We can still inspect the board.

### analytical

- `v5.grade.unrated.analytical.001` · `reaction` · **unapproved**: The comparison is not sufficiently reliable to assign a grade.
- `v5.grade.unrated.analytical.002` · `reaction` · **unapproved**: Move quality remains undetermined on the available evidence.
- `v5.grade.unrated.analytical.003` · `reaction` · **unapproved**: The available analysis does not establish a stable verdict.
- `v5.grade.unrated.analytical.004` · `reaction` · **unapproved**: No supported classification can be made for this move.
- `v5.grade.unrated.analytical.005` · `reaction` · **unapproved**: The available comparison does not support a reliable grade.
- `v5.grade.unrated.analytical.006` · `reaction` · **unapproved**: No dependable classification is available at present.

### uninterested

- `v5.grade.unrated.uninterested.001` · `reaction` · **unapproved**: No verdict.
- `v5.grade.unrated.uninterested.002` · `reaction` · **unapproved**: Unrated.
- `v5.grade.unrated.uninterested.003` · `reaction` · **unapproved**: Not enough evidence.
- `v5.grade.unrated.uninterested.004` · `reaction` · **unapproved**: Undetermined.
- `v5.grade.unrated.uninterested.005` · `reaction` · **unapproved**: Not rated.

### uninterested-but-interested

- `v5.grade.unrated.uninterested-but-interested.001` · `reaction` · **unapproved**: The verdict is unavailable. I shall refrain from inventing a dramatic one.
- `v5.grade.unrated.uninterested-but-interested.002` · `reaction` · **unapproved**: No reliable rating. Even my complaints require evidence.
- `v5.grade.unrated.uninterested-but-interested.003` · `reaction` · **unapproved**: The jury hasn't got a dependable answer for this one.
- `v5.grade.unrated.uninterested-but-interested.004` · `reaction` · **unapproved**: I have not been given enough information to be impressed or disappointed.
- `v5.grade.unrated.uninterested-but-interested.005` · `reaction` · **unapproved**: I won't invent a strong opinion just to fill the silence.
- `v5.grade.unrated.uninterested-but-interested.006` · `reaction` · **unapproved**: The jury is still out, and for good reason.

## opening.identified (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {openingName}.

### enthusiastic

- `v5.opening.identified.enthusiastic.001` · `opening` · **unapproved**: We've reached {openingName}! Take note of the position, not just the name.
- `v5.opening.identified.enthusiastic.002` · `opening` · **unapproved**: This position has a recognised opening name: {openingName}.
- `v5.opening.identified.enthusiastic.003` · `opening` · **unapproved**: We've reached {openingName}. A useful name to remember when reviewing the game.
- `v5.opening.identified.enthusiastic.004` · `opening` · **unapproved**: The opening has a name now: {openingName} ({eco}).
- `v5.opening.identified.enthusiastic.005` · `opening` · **unapproved**: If this position comes up again, look for {openingName} in your opening study.
- `v5.opening.identified.enthusiastic.p4-001` · `opening` · **unapproved**: There's a useful name for the position we've reached: {openingName}.

### analytical

- `v5.opening.identified.analytical.001` · `opening` · **unapproved**: The current position matches {openingName}.
- `v5.opening.identified.analytical.002` · `opening` · **unapproved**: The opening identified from the current move history is {openingName}.
- `v5.opening.identified.analytical.003` · `opening` · **unapproved**: The active opening history matches {openingName}.
- `v5.opening.identified.analytical.004` · `opening` · **unapproved**: Opening identification: {openingName}, ECO {eco}.
- `v5.opening.identified.analytical.005` · `opening` · **unapproved**: The current opening label is {openingName}; it is an identification rather than a move recommendation.
- `v5.opening.identified.analytical.p4-001` · `opening` · **unapproved**: The current move history identifies {openingName}.

### uninterested

- `v5.opening.identified.uninterested.001` · `opening` · **unapproved**: {openingName}. Familiar territory.
- `v5.opening.identified.uninterested.002` · `opening` · **unapproved**: That's {openingName}.
- `v5.opening.identified.uninterested.003` · `opening` · **unapproved**: {openingName}. Familiar line.
- `v5.opening.identified.uninterested.004` · `opening` · **unapproved**: {openingName}, {eco}.
- `v5.opening.identified.uninterested.005` · `opening` · **unapproved**: Known opening: {openingName}.
- `v5.opening.identified.uninterested.p4-001` · `opening` · **unapproved**: {openingName}.

### uninterested-but-interested

- `v5.opening.identified.uninterested-but-interested.001` · `opening` · **unapproved**: Look at that, {openingName}. The game now has a title.
- `v5.opening.identified.uninterested-but-interested.002` · `opening` · **unapproved**: So the position belongs to {openingName}.
- `v5.opening.identified.uninterested-but-interested.003` · `opening` · **unapproved**: So this is {openingName}. At least the opening has introduced itself.
- `v5.opening.identified.uninterested-but-interested.004` · `opening` · **unapproved**: We have a title and catalogue number: {openingName} ({eco}).
- `v5.opening.identified.uninterested-but-interested.005` · `opening` · **unapproved**: Apparently the opening answers to {openingName}.
- `v5.opening.identified.uninterested-but-interested.p4-001` · `opening` · **unapproved**: Opening recognised: {openingName}. Now the interesting bit is the board.

## opening.variation (shared)

Gate: `fixture-backed`. Minimum: 2 per voice. Required tokens: {openingName}.

### enthusiastic

- `v5.opening.variation.enthusiastic.001` · `opening` · **unapproved**: The opening has narrowed to {openingName}. Nice to recognise the more specific line!
- `v5.opening.variation.enthusiastic.002` · `opening` · **unapproved**: We've reached a more specific opening match: {openingName}.
- `v5.opening.variation.enthusiastic.003` · `opening` · **unapproved**: The line has become more specific: {openingName}.
- `v5.opening.variation.enthusiastic.004` · `opening` · **unapproved**: We can narrow the opening down to {openingName} ({eco}).
- `v5.opening.variation.enthusiastic.005` · `opening` · **unapproved**: That sequence brings us to {openingName}. The full label is useful for finding the line later.
- `v5.opening.variation.enthusiastic.p4-001` · `opening` · **unapproved**: The opening has a more specific label now: {openingName}. Keep the current position in view as the name becomes more detailed.

### analytical

- `v5.opening.variation.analytical.001` · `opening` · **unapproved**: The more precise opening identification is {openingName}.
- `v5.opening.variation.analytical.002` · `opening` · **unapproved**: The active position now matches the variation labelled {openingName}.
- `v5.opening.variation.analytical.003` · `opening` · **unapproved**: The opening match has refined to {openingName}.
- `v5.opening.variation.analytical.004` · `opening` · **unapproved**: The current variation is {openingName}, ECO {eco}.
- `v5.opening.variation.analytical.005` · `opening` · **unapproved**: The current history identifies the more specific variation {openingName}.
- `v5.opening.variation.analytical.p4-001` · `opening` · **unapproved**: The opening identification refines to {openingName}.

### uninterested

- `v5.opening.variation.uninterested.001` · `opening` · **unapproved**: More specifically: {openingName}.
- `v5.opening.variation.uninterested.002` · `opening` · **unapproved**: Now it's {openingName}.
- `v5.opening.variation.uninterested.003` · `opening` · **unapproved**: Variation: {openingName} ({eco}).
- `v5.opening.variation.uninterested.004` · `opening` · **unapproved**: Now {openingName}.
- `v5.opening.variation.uninterested.p4-001` · `opening` · **unapproved**: More precisely: {openingName}.

### uninterested-but-interested

- `v5.opening.variation.uninterested-but-interested.001` · `opening` · **unapproved**: {openingName} now. The opening has acquired a more elaborate name.
- `v5.opening.variation.uninterested-but-interested.002` · `opening` · **unapproved**: We're getting specific: {openingName}. Noted.
- `v5.opening.variation.uninterested-but-interested.003` · `opening` · **unapproved**: The opening has acquired a more detailed name: {openingName}.
- `v5.opening.variation.uninterested-but-interested.004` · `opening` · **unapproved**: A more precise entry in the opening catalogue: {openingName} ({eco}).
- `v5.opening.variation.uninterested-but-interested.005` · `opening` · **unapproved**: The opening description has become considerably more particular: {openingName}.
- `v5.opening.variation.uninterested-but-interested.p4-001` · `opening` · **unapproved**: The label has become more precise: {openingName}. No need to memorise the whole name to play the position.

## opening.opening-plan (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {openingName}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## opening.leaving-theory (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {openingName}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## opening.opening-trap (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: {openingName}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.advantage (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.advantage.enthusiastic.001` · `turning-point` · **unapproved**: {turningMove} is where {beneficiary} gained the upper hand. That's the point worth studying.
- `v5.narrative.advantage.enthusiastic.002` · `turning-point` · **unapproved**: The balance shifted towards {beneficiary} at {turningMove}. Look at how the opportunities changed.
- `v5.narrative.advantage.enthusiastic.003` · `transition` · **unapproved**: From there, the game had a new direction, with {beneficiary} holding the advantage at that stage.
- `v5.narrative.advantage.enthusiastic.004` · `turning-point` · **unapproved**: The first thing to notice at {turningMove} is the improvement for {beneficiary}.
- `v5.narrative.advantage.enthusiastic.005` · `transition` · **unapproved**: From there, {beneficiary} had the better prospects in the position.

### analytical

- `v5.narrative.advantage.analytical.001` · `turning-point` · **unapproved**: {turningMove} marks a meaningful gain in advantage for {beneficiary}.
- `v5.narrative.advantage.analytical.002` · `turning-point` · **unapproved**: The balance of the position shifts in favour of {beneficiary} at {turningMove}.
- `v5.narrative.advantage.analytical.003` · `transition` · **unapproved**: The subsequent position favoured {beneficiary}; the duration of that advantage requires separate evidence.
- `v5.narrative.advantage.analytical.004` · `turning-point` · **unapproved**: The position becomes meaningfully more favourable to {beneficiary} at {turningMove}.
- `v5.narrative.advantage.analytical.005` · `transition` · **unapproved**: The next part of play begins with an advantage for {beneficiary}.

### uninterested

- `v5.narrative.advantage.uninterested.001` · `turning-point` · **unapproved**: {beneficiary} gained the edge at {turningMove}.
- `v5.narrative.advantage.uninterested.002` · `turning-point` · **unapproved**: Advantage changed at {turningMove}, towards {beneficiary}.
- `v5.narrative.advantage.uninterested.003` · `transition` · **unapproved**: {beneficiary} had the edge at this point.
- `v5.narrative.advantage.uninterested.004` · `turning-point` · **unapproved**: {turningMove}: advantage to {beneficiary}.
- `v5.narrative.advantage.uninterested.005` · `transition` · **unapproved**: {beneficiary} ahead from there.

### uninterested-but-interested

- `v5.narrative.advantage.uninterested-but-interested.001` · `turning-point` · **unapproved**: {turningMove}, and suddenly {beneficiary} had the better end of the arrangement.
- `v5.narrative.advantage.uninterested-but-interested.002` · `turning-point` · **unapproved**: The game started looking considerably more appealing for {beneficiary} at {turningMove}.
- `v5.narrative.advantage.uninterested-but-interested.003` · `transition` · **unapproved**: For that stretch of the story, the advantage belonged to {beneficiary}. The ending is another matter.
- `v5.narrative.advantage.uninterested-but-interested.004` · `turning-point` · **unapproved**: At {turningMove}, things begin looking rather better for {beneficiary}.
- `v5.narrative.advantage.uninterested-but-interested.005` · `transition` · **unapproved**: The next chapter begins with {beneficiary} in the more comfortable position.

## narrative.equaliser (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.equaliser.enthusiastic.001` · `turning-point` · **unapproved**: At {turningMove}, {beneficiary} restored the balance. A good moment to revisit!
- `v5.narrative.equaliser.enthusiastic.002` · `turning-point` · **unapproved**: {beneficiary} found the route back to an equal position at {turningMove}.
- `v5.narrative.equaliser.enthusiastic.003` · `transition` · **unapproved**: The earlier advantage did not survive; the game returned to balance.
- `v5.narrative.equaliser.enthusiastic.004` · `turning-point` · **unapproved**: There is an important recovery at {turningMove}: {beneficiary} brings the position back into balance.
- `v5.narrative.equaliser.enthusiastic.005` · `transition` · **unapproved**: The earlier advantage had gone; both sides had a more even position again.

### analytical

- `v5.narrative.equaliser.analytical.001` · `turning-point` · **unapproved**: {turningMove} marks the recovery of balance for {beneficiary}.
- `v5.narrative.equaliser.analytical.002` · `turning-point` · **unapproved**: At {turningMove}, {beneficiary} removed the opposing advantage in the comparison.
- `v5.narrative.equaliser.analytical.003` · `transition` · **unapproved**: The position subsequently returned to a balanced state, rather than to an advantage for the previously worse side.
- `v5.narrative.equaliser.analytical.004` · `turning-point` · **unapproved**: At {turningMove}, the previously worse side, {beneficiary}, restores approximate equality.
- `v5.narrative.equaliser.analytical.005` · `transition` · **unapproved**: The next segment begins from a balanced position rather than the earlier unequal one.

### uninterested

- `v5.narrative.equaliser.uninterested.001` · `turning-point` · **unapproved**: {beneficiary} equalised at {turningMove}.
- `v5.narrative.equaliser.uninterested.002` · `turning-point` · **unapproved**: Back to level at {turningMove}.
- `v5.narrative.equaliser.uninterested.003` · `transition` · **unapproved**: Balance restored.
- `v5.narrative.equaliser.uninterested.004` · `turning-point` · **unapproved**: {beneficiary} equalises at {turningMove}.
- `v5.narrative.equaliser.uninterested.005` · `transition` · **unapproved**: Back to level.

### uninterested-but-interested

- `v5.narrative.equaliser.uninterested-but-interested.001` · `turning-point` · **unapproved**: {turningMove}, and {beneficiary} got back onto level ground.
- `v5.narrative.equaliser.uninterested-but-interested.002` · `turning-point` · **unapproved**: The earlier advantage got cancelled at {turningMove}. {beneficiary} was back in business.
- `v5.narrative.equaliser.uninterested-but-interested.003` · `transition` · **unapproved**: That brought the game back to even terms. Nobody had the upper hand at that point.
- `v5.narrative.equaliser.uninterested-but-interested.004` · `turning-point` · **unapproved**: At {turningMove}, {beneficiary} has managed to get back on level terms.
- `v5.narrative.equaliser.uninterested-but-interested.005` · `transition` · **unapproved**: The board has returned to something resembling a fair contest.

## narrative.reversal (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.reversal.enthusiastic.001` · `turning-point` · **unapproved**: A big reversal at {turningMove}: the advantage passed to {beneficiary}.
- `v5.narrative.reversal.enthusiastic.002` · `turning-point` · **unapproved**: {beneficiary} took over the better position at {turningMove}, turning the earlier balance of power around.
- `v5.narrative.reversal.enthusiastic.003` · `transition` · **unapproved**: The side that had been ahead was now the one under pressure.
- `v5.narrative.reversal.enthusiastic.004` · `turning-point` · **unapproved**: A remarkable change at {turningMove}: instead of merely equalising, {beneficiary} takes over the advantage.
- `v5.narrative.reversal.enthusiastic.005` · `transition` · **unapproved**: After the reversal, {beneficiary} had the better assessed position.

### analytical

- `v5.narrative.reversal.analytical.001` · `turning-point` · **unapproved**: {turningMove} reverses the advantage directly in favour of {beneficiary}.
- `v5.narrative.reversal.analytical.002` · `turning-point` · **unapproved**: The advantage changes hands at {turningMove}, in favour of {beneficiary}.
- `v5.narrative.reversal.analytical.003` · `transition` · **unapproved**: The advantage changed hands rather than merely returning to equality.
- `v5.narrative.reversal.analytical.004` · `turning-point` · **unapproved**: {turningMove} transfers the advantage to {beneficiary} from the opposing side.
- `v5.narrative.reversal.analytical.005` · `transition` · **unapproved**: After the reversal, the position favoured {beneficiary}.

### uninterested

- `v5.narrative.reversal.uninterested.001` · `turning-point` · **unapproved**: Reversal at {turningMove}: {beneficiary} ahead.
- `v5.narrative.reversal.uninterested.002` · `turning-point` · **unapproved**: {beneficiary} took over at {turningMove}.
- `v5.narrative.reversal.uninterested.003` · `transition` · **unapproved**: The lead changed hands.
- `v5.narrative.reversal.uninterested.004` · `turning-point` · **unapproved**: {turningMove}: lead changes to {beneficiary}.
- `v5.narrative.reversal.uninterested.005` · `transition` · **unapproved**: Now {beneficiary} better.

### uninterested-but-interested

- `v5.narrative.reversal.uninterested-but-interested.001` · `turning-point` · **unapproved**: {turningMove} moved the advantage straight into {beneficiary}'s account.
- `v5.narrative.reversal.uninterested-but-interested.002` · `turning-point` · **unapproved**: A rather dramatic change of ownership at {turningMove}, with {beneficiary} now ahead.
- `v5.narrative.reversal.uninterested-but-interested.003` · `transition` · **unapproved**: The previous favourite was suddenly on the wrong side of the story.
- `v5.narrative.reversal.uninterested-but-interested.004` · `turning-point` · **unapproved**: The advantage changes allegiance at {turningMove}, in favour of {beneficiary}.
- `v5.narrative.reversal.uninterested-but-interested.005` · `transition` · **unapproved**: We enter the next part with {beneficiary}, rather than the other side, looking comfortable.

## narrative.reversals (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.reversals.enthusiastic.001` · `character` · **unapproved**: A lively game with the advantage changing hands more than once.
- `v5.narrative.reversals.enthusiastic.002` · `character` · **unapproved**: Neither side kept control throughout; several reversals made the turning points especially important.
- `v5.narrative.reversals.enthusiastic.003` · `transition` · **unapproved**: The advantage switched sides again, so the earlier lead was not decisive by itself.
- `v5.narrative.reversals.enthusiastic.004` · `character` · **unapproved**: The advantage changed hands several times, making this far from a straightforward story.
- `v5.narrative.reversals.enthusiastic.005` · `transition` · **unapproved**: There was another change of fortune before the ending.
- `v5.narrative.reversals.enthusiastic.p4-001` · `character` · **unapproved**: This was a game with several genuine changes of advantage, so it is worth reviewing the turning points in order.
- `v5.narrative.reversals.enthusiastic.p4-002` · `transition` · **unapproved**: The earlier lead did not remain with the same side; the next turning point changed the outlook again.

### analytical

- `v5.narrative.reversals.analytical.001` · `character` · **unapproved**: The advantage changes hands several times during the game.
- `v5.narrative.reversals.analytical.002` · `character` · **unapproved**: The course of play includes more than one direct change of the favoured side.
- `v5.narrative.reversals.analytical.003` · `transition` · **unapproved**: A further reversal changes which side holds the advantage.
- `v5.narrative.reversals.analytical.004` · `character` · **unapproved**: Several direct reversals distinguish this game from one with a single swing.
- `v5.narrative.reversals.analytical.005` · `transition` · **unapproved**: The next significant event is a further reversal of advantage.
- `v5.narrative.reversals.analytical.p4-001` · `character` · **unapproved**: Repeated meaningful reversals characterised the progression.
- `v5.narrative.reversals.analytical.p4-002` · `transition` · **unapproved**: The subsequent reversal superseded the previous advantage.

### uninterested

- `v5.narrative.reversals.uninterested.001` · `character` · **unapproved**: Several changes of lead.
- `v5.narrative.reversals.uninterested.002` · `character` · **unapproved**: Advantage kept changing hands.
- `v5.narrative.reversals.uninterested.003` · `transition` · **unapproved**: Another reversal.
- `v5.narrative.reversals.uninterested.004` · `character` · **unapproved**: Lead changed several times.
- `v5.narrative.reversals.uninterested.p4-001` · `character` · **unapproved**: Several reversals.
- `v5.narrative.reversals.uninterested.p4-002` · `transition` · **unapproved**: Another change of lead.

### uninterested-but-interested

- `v5.narrative.reversals.uninterested-but-interested.001` · `character` · **unapproved**: The advantage spent this game moving house.
- `v5.narrative.reversals.uninterested-but-interested.002` · `character` · **unapproved**: Every time the game acquired a favourite, the board seemed to have other ideas.
- `v5.narrative.reversals.uninterested-but-interested.003` · `transition` · **unapproved**: And there went the lead again, to the other side.
- `v5.narrative.reversals.uninterested-but-interested.004` · `character` · **unapproved**: The advantage appeared to be on a tour of both sides of the board.
- `v5.narrative.reversals.uninterested-but-interested.005` · `transition` · **unapproved**: Apparently one reversal was not sufficient entertainment.
- `v5.narrative.reversals.uninterested-but-interested.p4-001` · `character` · **unapproved**: The favourite changed more than once. A single evaluation snapshot would not tell this story.
- `v5.narrative.reversals.uninterested-but-interested.p4-002` · `transition` · **unapproved**: Just when the game appeared to have picked a direction, the advantage changed hands again.

## narrative.balanced (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.balanced.enthusiastic.001` · `character` · **unapproved**: Much of the game remained competitive and balanced, leaving both sides with chances to make a difference.
- `v5.narrative.balanced.enthusiastic.002` · `character` · **unapproved**: This was a closely contested game for the supported balanced stretch.
- `v5.narrative.balanced.enthusiastic.003` · `transition` · **unapproved**: For that period, neither side established a meaningful advantage.
- `v5.narrative.balanced.enthusiastic.004` · `character` · **unapproved**: For a meaningful stretch, the game stayed competitive with neither side clearly ahead.
- `v5.narrative.balanced.enthusiastic.005` · `transition` · **unapproved**: The following moves kept things fairly level rather than producing an immediate breakthrough.
- `v5.narrative.balanced.enthusiastic.p4-001` · `character` · **unapproved**: For much of the game, neither side had a clear sustained advantage. That makes the individual decisions worth studying.
- `v5.narrative.balanced.enthusiastic.p4-002` · `transition` · **unapproved**: The game returned to an even footing here, with plenty still to play for.

### analytical

- `v5.narrative.balanced.analytical.001` · `character` · **unapproved**: The evaluation history contains a sustained balanced period.
- `v5.narrative.balanced.analytical.002` · `character` · **unapproved**: For the relevant segment, neither side held a significant advantage.
- `v5.narrative.balanced.analytical.003` · `transition` · **unapproved**: The position remained broadly balanced across the ensuing moves.
- `v5.narrative.balanced.analytical.004` · `character` · **unapproved**: A sustained period of approximate equality characterises this part of the game.
- `v5.narrative.balanced.analytical.005` · `transition` · **unapproved**: Approximate equality persists through this segment.
- `v5.narrative.balanced.analytical.p4-001` · `character` · **unapproved**: The evaluations remained broadly balanced across the relevant stretch of play.
- `v5.narrative.balanced.analytical.p4-002` · `transition` · **unapproved**: The subsequent stretch remained broadly balanced.

### uninterested

- `v5.narrative.balanced.uninterested.001` · `character` · **unapproved**: A fairly even game for a while.
- `v5.narrative.balanced.uninterested.002` · `character` · **unapproved**: A sustained balanced stretch.
- `v5.narrative.balanced.uninterested.003` · `transition` · **unapproved**: Neither side pulled ahead there.
- `v5.narrative.balanced.uninterested.004` · `character` · **unapproved**: Fairly even for a while.
- `v5.narrative.balanced.uninterested.005` · `transition` · **unapproved**: Still even.
- `v5.narrative.balanced.uninterested.p4-001` · `character` · **unapproved**: Mostly balanced.
- `v5.narrative.balanced.uninterested.p4-002` · `transition` · **unapproved**: Balance held.

### uninterested-but-interested

- `v5.narrative.balanced.uninterested-but-interested.001` · `character` · **unapproved**: For a good stretch, the board refused to pick a favourite.
- `v5.narrative.balanced.uninterested-but-interested.002` · `character` · **unapproved**: A close contest, without a clear leader for much of the supported segment.
- `v5.narrative.balanced.uninterested-but-interested.003` · `transition` · **unapproved**: Nobody was running away with it yet.
- `v5.narrative.balanced.uninterested-but-interested.004` · `character` · **unapproved**: The board spent a respectable amount of time refusing to pick a favourite.
- `v5.narrative.balanced.uninterested-but-interested.005` · `transition` · **unapproved**: No dramatic change of ownership for the advantage here.
- `v5.narrative.balanced.uninterested-but-interested.p4-001` · `character` · **unapproved**: Neither side got much of a lasting lead for the main stretch of the game.
- `v5.narrative.balanced.uninterested-but-interested.p4-002` · `transition` · **unapproved**: Neither side had much reason to celebrate a lasting edge in the next stretch.

## narrative.conversion (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.conversion.enthusiastic.001` · `transition` · **unapproved**: Once {beneficiary} established the decisive advantage, the lead held through the finish. Well converted.
- `v5.narrative.conversion.enthusiastic.002` · `transition` · **unapproved**: {beneficiary} maintained the winning position during the final stretch rather than letting the advantage slip.
- `v5.narrative.conversion.enthusiastic.003` · `closing` · **unapproved**: The sustained advantage was turned into the recorded win for {beneficiary}.
- `v5.narrative.conversion.enthusiastic.004` · `transition` · **unapproved**: Once {beneficiary} had the winning edge, the later play kept it intact.
- `v5.narrative.conversion.enthusiastic.005` · `closing` · **unapproved**: The important achievement is that {beneficiary} turned the advantage into a win on the record.
- `v5.narrative.conversion.enthusiastic.p4-001` · `character` · **unapproved**: The advantage mattered because it was eventually turned into the recorded result, not merely because it appeared in the analysis.
- `v5.narrative.conversion.enthusiastic.p4-002` · `transition` · **unapproved**: The later play preserved the favourable trajectory through to the result.

### analytical

- `v5.narrative.conversion.analytical.001` · `transition` · **unapproved**: {beneficiary} retained a supported winning advantage through the conversion segment.
- `v5.narrative.conversion.analytical.002` · `transition` · **unapproved**: The late evaluation history remains consistent with the eventual win for {beneficiary}.
- `v5.narrative.conversion.analytical.003` · `closing` · **unapproved**: The recorded result confirms successful conversion by {beneficiary}.
- `v5.narrative.conversion.analytical.004` · `transition` · **unapproved**: {beneficiary} maintains a winning evaluation through the conversion segment.
- `v5.narrative.conversion.analytical.005` · `closing` · **unapproved**: The winning result for {beneficiary} completes the sustained conversion.
- `v5.narrative.conversion.analytical.p4-001` · `character` · **unapproved**: The sustained advantage and compatible final result support a successful conversion.
- `v5.narrative.conversion.analytical.p4-002` · `transition` · **unapproved**: The late position and recorded result corroborate the conversion.

### uninterested

- `v5.narrative.conversion.uninterested.001` · `transition` · **unapproved**: {beneficiary} kept the lead.
- `v5.narrative.conversion.uninterested.002` · `transition` · **unapproved**: Winning advantage maintained by {beneficiary}.
- `v5.narrative.conversion.uninterested.003` · `closing` · **unapproved**: {beneficiary} converted the win.
- `v5.narrative.conversion.uninterested.004` · `transition` · **unapproved**: {beneficiary} keeps the win in sight.
- `v5.narrative.conversion.uninterested.005` · `closing` · **unapproved**: Converted by {beneficiary}.
- `v5.narrative.conversion.uninterested.p4-001` · `character` · **unapproved**: Advantage converted.
- `v5.narrative.conversion.uninterested.p4-002` · `transition` · **unapproved**: Lead carried through.

### uninterested-but-interested

- `v5.narrative.conversion.uninterested-but-interested.001` · `transition` · **unapproved**: Once {beneficiary} had the lead, it finally stayed put.
- `v5.narrative.conversion.uninterested-but-interested.002` · `transition` · **unapproved**: {beneficiary} didn't hand the advantage back. A remarkably useful policy.
- `v5.narrative.conversion.uninterested-but-interested.003` · `closing` · **unapproved**: The win for {beneficiary} is on the record, and the advantage stayed with them through the finish.
- `v5.narrative.conversion.uninterested-but-interested.004` · `transition` · **unapproved**: {beneficiary} has resisted the temptation to donate the advantage back.
- `v5.narrative.conversion.uninterested-but-interested.005` · `closing` · **unapproved**: {beneficiary} actually finished the job. Refreshingly straightforward.
- `v5.narrative.conversion.uninterested-but-interested.p4-001` · `character` · **unapproved**: This time, being ahead did lead somewhere.
- `v5.narrative.conversion.uninterested-but-interested.p4-002` · `transition` · **unapproved**: The advantage survived the remaining business.

## narrative.short-mate (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.short-mate.enthusiastic.001` · `closing` · **unapproved**: A remarkably short game, finished by checkmate!
- `v5.narrative.short-mate.enthusiastic.002` · `closing` · **unapproved**: The decisive checkmate arrived very early; this is a game worth studying for its opening dangers.
- `v5.narrative.short-mate.enthusiastic.003` · `closing` · **unapproved**: {turningMove} delivered checkmate before the game had much time to develop.
- `v5.narrative.short-mate.enthusiastic.004` · `closing` · **unapproved**: A short game with a definite finish: checkmate at {turningMove}.
- `v5.narrative.short-mate.enthusiastic.005` · `character` · **unapproved**: The game reached checkmate unusually quickly; there was little play before the ending.
- `v5.narrative.short-mate.enthusiastic.006` · `closing` · **unapproved**: A short game ends in checkmate before the opening has fully developed.

### analytical

- `v5.narrative.short-mate.analytical.001` · `closing` · **unapproved**: The recorded game ends by checkmate after a short sequence of moves.
- `v5.narrative.short-mate.analytical.002` · `closing` · **unapproved**: The board confirms a short mating game rather than an inferred termination.
- `v5.narrative.short-mate.analytical.003` · `closing` · **unapproved**: Actual checkmate at {turningMove} concludes the short game.
- `v5.narrative.short-mate.analytical.004` · `closing` · **unapproved**: The brief move sequence ends in actual mate at {turningMove}.
- `v5.narrative.short-mate.analytical.005` · `character` · **unapproved**: This is a brief terminal mating game rather than a long conversion.
- `v5.narrative.short-mate.analytical.006` · `closing` · **unapproved**: The standard-start game ends by checkmate within the configured short-game threshold.

### uninterested

- `v5.narrative.short-mate.uninterested.001` · `closing` · **unapproved**: Short game. Checkmate.
- `v5.narrative.short-mate.uninterested.002` · `closing` · **unapproved**: Finished early by mate.
- `v5.narrative.short-mate.uninterested.003` · `closing` · **unapproved**: {turningMove}. Already mate.
- `v5.narrative.short-mate.uninterested.004` · `closing` · **unapproved**: Short mate at {turningMove}.
- `v5.narrative.short-mate.uninterested.005` · `character` · **unapproved**: Quick mating game.
- `v5.narrative.short-mate.uninterested.006` · `closing` · **unapproved**: Quick mate.

### uninterested-but-interested

- `v5.narrative.short-mate.uninterested-but-interested.001` · `closing` · **unapproved**: Well, that was a very short visit to the chessboard. Actual checkmate.
- `v5.narrative.short-mate.uninterested-but-interested.002` · `closing` · **unapproved**: The game barely had time to introduce itself before checkmate arrived.
- `v5.narrative.short-mate.uninterested-but-interested.003` · `closing` · **unapproved**: {turningMove}, and the whole thing is already over. Mate.
- `v5.narrative.short-mate.uninterested-but-interested.004` · `closing` · **unapproved**: There was not much time to settle in before {turningMove} ended the game.
- `v5.narrative.short-mate.uninterested-but-interested.005` · `character` · **unapproved**: A very compact game, complete with an actual finale.
- `v5.narrative.short-mate.uninterested-but-interested.006` · `closing` · **unapproved**: A very compact game of chess. The opening barely had time to introduce itself before the finale.

## narrative.termination-contradiction (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.termination-contradiction.enthusiastic.001` · `closing` · **unapproved**: The recorded result and board evidence conflict, so this finish needs checking before we draw a conclusion.
- `v5.narrative.termination-contradiction.enthusiastic.002` · `closing` · **unapproved**: We can still learn from the moves, but the ending information doesn't agree.
- `v5.narrative.termination-contradiction.enthusiastic.003` · `closing` · **unapproved**: The record says {result}; the board evidence does not support that ending as stated.
- `v5.narrative.termination-contradiction.enthusiastic.004` · `closing` · **unapproved**: There's an inconsistency between the ending evidence and the result {result}. We should leave the cause unresolved.
- `v5.narrative.termination-contradiction.enthusiastic.005` · `closing` · **unapproved**: Before drawing a conclusion about the finish, the contradictory game record needs checking.
- `v5.narrative.termination-contradiction.enthusiastic.p4-001` · `closing` · **unapproved**: There is a conflict between the final position and the recorded result {result}. It is better to leave the ending unresolved than invent an explanation.

### analytical

- `v5.narrative.termination-contradiction.analytical.001` · `closing` · **unapproved**: The supplied result conflicts with the terminal evidence. The termination cannot be resolved from this record alone.
- `v5.narrative.termination-contradiction.analytical.002` · `closing` · **unapproved**: The recorded result {result} is inconsistent with the available ending evidence.
- `v5.narrative.termination-contradiction.analytical.003` · `closing` · **unapproved**: No specific finish can be established until the contradictory record is reconciled.
- `v5.narrative.termination-contradiction.analytical.004` · `closing` · **unapproved**: The result {result} and terminal board information conflict; no consistent ending can be assigned.
- `v5.narrative.termination-contradiction.analytical.005` · `closing` · **unapproved**: A contradiction in terminal evidence prevents a reliable termination description.
- `v5.narrative.termination-contradiction.analytical.p4-001` · `closing` · **unapproved**: The terminal board and recorded {result} are inconsistent; the reason for the discrepancy is not established.

### uninterested

- `v5.narrative.termination-contradiction.uninterested.001` · `closing` · **unapproved**: The ending evidence conflicts.
- `v5.narrative.termination-contradiction.uninterested.002` · `closing` · **unapproved**: Result and board disagree.
- `v5.narrative.termination-contradiction.uninterested.003` · `closing` · **unapproved**: {result} is recorded; the finish needs checking.
- `v5.narrative.termination-contradiction.uninterested.004` · `closing` · **unapproved**: Result {result} conflicts with board.
- `v5.narrative.termination-contradiction.uninterested.005` · `closing` · **unapproved**: Ending inconsistent.
- `v5.narrative.termination-contradiction.uninterested.p4-001` · `closing` · **unapproved**: Ending conflict. Record: {result}.

### uninterested-but-interested

- `v5.narrative.termination-contradiction.uninterested-but-interested.001` · `closing` · **unapproved**: The score sheet and the board are telling different stories. I'm not picking one by guesswork.
- `v5.narrative.termination-contradiction.uninterested-but-interested.002` · `closing` · **unapproved**: There is a disagreement in the ending information, not another chess move to invent.
- `v5.narrative.termination-contradiction.uninterested-but-interested.003` · `closing` · **unapproved**: The record says {result}, but the board hasn't signed off on that account.
- `v5.narrative.termination-contradiction.uninterested-but-interested.004` · `closing` · **unapproved**: The board and the result {result} are telling different stories. I cannot choose a winner from that.
- `v5.narrative.termination-contradiction.uninterested-but-interested.005` · `closing` · **unapproved**: The ending has a paperwork problem we cannot solve from this record.
- `v5.narrative.termination-contradiction.uninterested-but-interested.p4-001` · `closing` · **unapproved**: The board and the score sheet disagree. {result} is what the record says, not a resolution of the contradiction.

## narrative.comeback (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.comeback.enthusiastic.001` · `character` · **unapproved**: A real comeback: the eventual winner recovered from a losing position before turning the game around.
- `v5.narrative.comeback.enthusiastic.002` · `turning-point` · **unapproved**: {turningMove} helped {beneficiary} reverse the earlier losing trajectory. A valuable moment to study.
- `v5.narrative.comeback.enthusiastic.003` · `transition` · **unapproved**: After the earlier difficulties, {beneficiary} recovered and eventually secured the recorded win.
- `v5.narrative.comeback.enthusiastic.004` · `character` · **unapproved**: What a recovery: the eventual winner was in real trouble earlier but came back to win.
- `v5.narrative.comeback.enthusiastic.005` · `turning-point` · **unapproved**: The recovery for {beneficiary} is particularly visible at {turningMove}.
- `v5.narrative.comeback.enthusiastic.p4-001` · `turning-point` · **unapproved**: The game was not settled earlier. At {turningMove}, {beneficiary} began to recover important ground.
- `v5.narrative.comeback.enthusiastic.p4-002` · `transition` · **unapproved**: That recovery changed the shape of the rest of the game, without by itself settling the result.

### analytical

- `v5.narrative.comeback.analytical.001` · `character` · **unapproved**: The eventual winner recovered from a supported losing position and achieved a winning result.
- `v5.narrative.comeback.analytical.002` · `turning-point` · **unapproved**: {turningMove} marks an important recovery for {beneficiary}.
- `v5.narrative.comeback.analytical.003` · `transition` · **unapproved**: The adverse earlier evaluation was followed by a sustained recovery and a compatible winning result for {beneficiary}.
- `v5.narrative.comeback.analytical.004` · `character` · **unapproved**: The eventual winner recovers from a losing evaluation to a sustained improvement and a winning result.
- `v5.narrative.comeback.analytical.005` · `turning-point` · **unapproved**: {turningMove} forms part of {beneficiary}'s recovery from the earlier disadvantage.
- `v5.narrative.comeback.analytical.p4-001` · `turning-point` · **unapproved**: The event at {turningMove} supports the recovery of {beneficiary} from an earlier adverse trajectory.
- `v5.narrative.comeback.analytical.p4-002` · `transition` · **unapproved**: The subsequent play should be assessed from the recovered position rather than the earlier disadvantage.

### uninterested

- `v5.narrative.comeback.uninterested.001` · `character` · **unapproved**: A comeback win.
- `v5.narrative.comeback.uninterested.002` · `turning-point` · **unapproved**: {beneficiary} recovered at {turningMove}.
- `v5.narrative.comeback.uninterested.003` · `transition` · **unapproved**: {beneficiary} came back to win.
- `v5.narrative.comeback.uninterested.004` · `character` · **unapproved**: Comeback win.
- `v5.narrative.comeback.uninterested.005` · `turning-point` · **unapproved**: Recovery at {turningMove} for {beneficiary}.
- `v5.narrative.comeback.uninterested.p4-001` · `transition` · **unapproved**: Recovery changed the game.

### uninterested-but-interested

- `v5.narrative.comeback.uninterested-but-interested.001` · `character` · **unapproved**: The eventual winner had been in real trouble. Apparently the game wasn't finished with its plot twists.
- `v5.narrative.comeback.uninterested-but-interested.002` · `turning-point` · **unapproved**: {beneficiary} started changing the script at {turningMove}.
- `v5.narrative.comeback.uninterested-but-interested.003` · `transition` · **unapproved**: {beneficiary} went from the worse side of the story to the recorded winner.
- `v5.narrative.comeback.uninterested-but-interested.004` · `character` · **unapproved**: The eventual winner spent part of the game looking unlikely to win it. Then came the comeback.
- `v5.narrative.comeback.uninterested-but-interested.005` · `turning-point` · **unapproved**: Things start looking less bleak for {beneficiary} at {turningMove}.
- `v5.narrative.comeback.uninterested-but-interested.p4-001` · `turning-point` · **unapproved**: Reports of a straightforward game were premature. {beneficiary} recovered ground at {turningMove}.
- `v5.narrative.comeback.uninterested-but-interested.p4-002` · `transition` · **unapproved**: The earlier assessment was not the last word after all.

## narrative.failed-conversion (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.failed-conversion.enthusiastic.001` · `character` · **unapproved**: A winning chance was established, but it was not turned into the result. The conversion phase is the key lesson.
- `v5.narrative.failed-conversion.enthusiastic.002` · `turning-point` · **unapproved**: {turningMove} marks the point where the winning prospects slipped away. Compare the choices there.
- `v5.narrative.failed-conversion.enthusiastic.003` · `transition` · **unapproved**: The earlier advantage was real, but it did not produce the corresponding win.
- `v5.narrative.failed-conversion.enthusiastic.004` · `character` · **unapproved**: There was a winning position during this game, but it never became a win on the record.
- `v5.narrative.failed-conversion.enthusiastic.005` · `turning-point` · **unapproved**: The move {turningMove} is a key point where the earlier winning prospects diminished.
- `v5.narrative.failed-conversion.enthusiastic.p4-001` · `character` · **unapproved**: The important lesson is how the advantage slipped away before it became a result.
- `v5.narrative.failed-conversion.enthusiastic.p4-002` · `turning-point` · **unapproved**: The move {turningMove} deserves a second look as part of the lost conversion.

### analytical

- `v5.narrative.failed-conversion.analytical.001` · `character` · **unapproved**: A supported winning advantage was not converted into a winning result.
- `v5.narrative.failed-conversion.analytical.002` · `turning-point` · **unapproved**: The conversion deteriorates materially at {turningMove}.
- `v5.narrative.failed-conversion.analytical.003` · `transition` · **unapproved**: The earlier winning evaluation must be distinguished from the final recorded outcome.
- `v5.narrative.failed-conversion.analytical.004` · `character` · **unapproved**: The game contains a winning advantage followed by a non-winning result for that side.
- `v5.narrative.failed-conversion.analytical.005` · `turning-point` · **unapproved**: The winning advantage deteriorates at {turningMove}, contributing to the failed conversion.
- `v5.narrative.failed-conversion.analytical.p4-001` · `character` · **unapproved**: A sustained favourable position was not converted into the corresponding result.
- `v5.narrative.failed-conversion.analytical.p4-002` · `turning-point` · **unapproved**: The event at {turningMove} is relevant to the failure to convert the earlier advantage.

### uninterested

- `v5.narrative.failed-conversion.uninterested.001` · `character` · **unapproved**: Winning chance, not converted.
- `v5.narrative.failed-conversion.uninterested.002` · `turning-point` · **unapproved**: Conversion slipped at {turningMove}.
- `v5.narrative.failed-conversion.uninterested.003` · `transition` · **unapproved**: The lead didn't become a win.
- `v5.narrative.failed-conversion.uninterested.004` · `character` · **unapproved**: Winning edge not converted.
- `v5.narrative.failed-conversion.uninterested.005` · `turning-point` · **unapproved**: Conversion slips at {turningMove}.
- `v5.narrative.failed-conversion.uninterested.p4-001` · `character` · **unapproved**: Advantage not converted.
- `v5.narrative.failed-conversion.uninterested.p4-002` · `turning-point` · **unapproved**: Review {turningMove}. Conversion slipped.

### uninterested-but-interested

- `v5.narrative.failed-conversion.uninterested-but-interested.001` · `character` · **unapproved**: The game offered a winning position and then declined to put the win on the score sheet.
- `v5.narrative.failed-conversion.uninterested-but-interested.002` · `turning-point` · **unapproved**: {turningMove} is where the conversion started going off the rails.
- `v5.narrative.failed-conversion.uninterested-but-interested.003` · `transition` · **unapproved**: The advantage was there. The result tells us it wasn't enough.
- `v5.narrative.failed-conversion.uninterested-but-interested.004` · `character` · **unapproved**: There was a perfectly good advantage. It did not survive the rest of the game.
- `v5.narrative.failed-conversion.uninterested-but-interested.005` · `turning-point` · **unapproved**: The plans for a straightforward win encounter difficulties at {turningMove}.
- `v5.narrative.failed-conversion.uninterested-but-interested.p4-001` · `character` · **unapproved**: Getting ahead and finishing the job turned out to be two different tasks.
- `v5.narrative.failed-conversion.uninterested-but-interested.p4-002` · `turning-point` · **unapproved**: The conversion has a rather important chapter at {turningMove}, and not a successful one.

## narrative.gradual-advantage (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.gradual-advantage.enthusiastic.001` · `character` · **unapproved**: The advantage built gradually rather than appearing all at once. Look at the sequence of improving decisions.
- `v5.narrative.gradual-advantage.enthusiastic.002` · `transition` · **unapproved**: {beneficiary} developed the upper hand over several moves, making the progression worth studying.
- `v5.narrative.gradual-advantage.enthusiastic.003` · `character` · **unapproved**: A game shaped by a steady accumulation of advantage, not just a single dramatic turn.
- `v5.narrative.gradual-advantage.enthusiastic.004` · `character` · **unapproved**: The advantage grew across a series of decisions rather than arriving with one dramatic blow.
- `v5.narrative.gradual-advantage.enthusiastic.005` · `transition` · **unapproved**: As play developed, {beneficiary} steadily gained the better prospects.
- `v5.narrative.gradual-advantage.enthusiastic.p4-001` · `character` · **unapproved**: The advantage was built through a series of decisions rather than one dramatic moment.
- `v5.narrative.gradual-advantage.enthusiastic.p4-002` · `turning-point` · **unapproved**: By {turningMove}, the earlier improvements had become a more meaningful advantage for {beneficiary}.

### analytical

- `v5.narrative.gradual-advantage.analytical.001` · `character` · **unapproved**: The advantage grew gradually across several moves.
- `v5.narrative.gradual-advantage.analytical.002` · `transition` · **unapproved**: {beneficiary} establishes a meaningful advantage across a series of decisions.
- `v5.narrative.gradual-advantage.analytical.003` · `character` · **unapproved**: The shift is sustained over multiple moves rather than attributable solely to one abrupt swing.
- `v5.narrative.gradual-advantage.analytical.004` · `character` · **unapproved**: The trajectory shows cumulative improvement across several moves.
- `v5.narrative.gradual-advantage.analytical.005` · `transition` · **unapproved**: The next sequence extends the gradual gain in position value for {beneficiary}.
- `v5.narrative.gradual-advantage.analytical.p4-001` · `character` · **unapproved**: The assessment improved progressively across the identified sequence.
- `v5.narrative.gradual-advantage.analytical.p4-002` · `turning-point` · **unapproved**: The gradual trend in favour of {beneficiary} is anchored by the event at {turningMove}.

### uninterested

- `v5.narrative.gradual-advantage.uninterested.001` · `character` · **unapproved**: Advantage built gradually.
- `v5.narrative.gradual-advantage.uninterested.002` · `transition` · **unapproved**: {beneficiary} gained ground over several moves.
- `v5.narrative.gradual-advantage.uninterested.003` · `character` · **unapproved**: A steady shift in the position.
- `v5.narrative.gradual-advantage.uninterested.004` · `character` · **unapproved**: Advantage grew gradually.
- `v5.narrative.gradual-advantage.uninterested.005` · `transition` · **unapproved**: Gradually better for {beneficiary}.
- `v5.narrative.gradual-advantage.uninterested.p4-001` · `character` · **unapproved**: Gradual build-up.
- `v5.narrative.gradual-advantage.uninterested.p4-002` · `turning-point` · **unapproved**: {turningMove}: {beneficiary} further ahead.

### uninterested-but-interested

- `v5.narrative.gradual-advantage.uninterested-but-interested.001` · `character` · **unapproved**: No single explosion required. The advantage arrived in instalments.
- `v5.narrative.gradual-advantage.uninterested-but-interested.002` · `transition` · **unapproved**: {beneficiary} kept adding to the better position until it was worth noticing.
- `v5.narrative.gradual-advantage.uninterested-but-interested.003` · `character` · **unapproved**: The game changed by accumulation rather than one spectacular incident.
- `v5.narrative.gradual-advantage.uninterested-but-interested.004` · `character` · **unapproved**: No single grand entrance for the advantage; it accumulated quietly.
- `v5.narrative.gradual-advantage.uninterested-but-interested.005` · `transition` · **unapproved**: {beneficiary} is making progress without requiring an enormous announcement.
- `v5.narrative.gradual-advantage.uninterested-but-interested.p4-001` · `character` · **unapproved**: The lead was assembled in instalments, not delivered all at once.
- `v5.narrative.gradual-advantage.uninterested-but-interested.p4-002` · `turning-point` · **unapproved**: By {turningMove}, the position was looking rather better for {beneficiary} than it had earlier.

## narrative.decisive-swing (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.decisive-swing.enthusiastic.001` · `turning-point` · **unapproved**: The decisive shift came at {turningMove}, with {beneficiary} gaining the important advantage.
- `v5.narrative.decisive-swing.enthusiastic.002` · `turning-point` · **unapproved**: {turningMove} stands out as the game's critical swing in favour of {beneficiary}.
- `v5.narrative.decisive-swing.enthusiastic.003` · `transition` · **unapproved**: This was the major shift in the supported course of play, not simply a minor fluctuation.
- `v5.narrative.decisive-swing.enthusiastic.004` · `turning-point` · **unapproved**: Mark {turningMove} for review: it is a major shift in the game's course towards {beneficiary}.
- `v5.narrative.decisive-swing.enthusiastic.005` · `transition` · **unapproved**: The later play unfolded in a very different position after that major shift.
- `v5.narrative.decisive-swing.enthusiastic.p4-001` · `turning-point` · **unapproved**: If there is one position to study from this game, begin with {turningMove}, when the prospects changed sharply in favour of {beneficiary}.
- `v5.narrative.decisive-swing.enthusiastic.p4-002` · `transition` · **unapproved**: That was the moment after which the previous assessment no longer told the story.

### analytical

- `v5.narrative.decisive-swing.analytical.001` · `turning-point` · **unapproved**: {turningMove} marks the decisive swing in favour of {beneficiary}.
- `v5.narrative.decisive-swing.analytical.002` · `turning-point` · **unapproved**: The major competitive swing at {turningMove} favours {beneficiary}.
- `v5.narrative.decisive-swing.analytical.003` · `transition` · **unapproved**: The game took a different course after that decisive swing.
- `v5.narrative.decisive-swing.analytical.004` · `turning-point` · **unapproved**: The decisive evaluation swing at {turningMove} favours {beneficiary}.
- `v5.narrative.decisive-swing.analytical.005` · `transition` · **unapproved**: The decisive swing changes the context of subsequent play.
- `v5.narrative.decisive-swing.analytical.p4-001` · `turning-point` · **unapproved**: The decisive change in the evaluation at {turningMove} favoured {beneficiary}; the cause must be linked separately.
- `v5.narrative.decisive-swing.analytical.p4-002` · `transition` · **unapproved**: The following position should be assessed in light of the substantial swing.

### uninterested

- `v5.narrative.decisive-swing.uninterested.001` · `turning-point` · **unapproved**: Decisive swing at {turningMove}.
- `v5.narrative.decisive-swing.uninterested.002` · `turning-point` · **unapproved**: {turningMove} changed the game for {beneficiary}.
- `v5.narrative.decisive-swing.uninterested.003` · `transition` · **unapproved**: That was the major shift.
- `v5.narrative.decisive-swing.uninterested.004` · `turning-point` · **unapproved**: Big swing at {turningMove}, {beneficiary} better.
- `v5.narrative.decisive-swing.uninterested.005` · `transition` · **unapproved**: Different game from there.
- `v5.narrative.decisive-swing.uninterested.p4-001` · `turning-point` · **unapproved**: Main swing: {turningMove}, {beneficiary}.
- `v5.narrative.decisive-swing.uninterested.p4-002` · `transition` · **unapproved**: A different position now.

### uninterested-but-interested

- `v5.narrative.decisive-swing.uninterested-but-interested.001` · `turning-point` · **unapproved**: {turningMove} is the move that made the rest of the story rather different for {beneficiary}.
- `v5.narrative.decisive-swing.uninterested-but-interested.002` · `turning-point` · **unapproved**: If the game has a chapter break, it's at {turningMove}, in {beneficiary}'s favour.
- `v5.narrative.decisive-swing.uninterested-but-interested.003` · `transition` · **unapproved**: That was no little wobble in the game; it was the big change of direction.
- `v5.narrative.decisive-swing.uninterested-but-interested.004` · `turning-point` · **unapproved**: There is a considerable plot change at {turningMove}, and {beneficiary} benefits.
- `v5.narrative.decisive-swing.uninterested-but-interested.005` · `transition` · **unapproved**: The next part of the game has inherited a rather different problem.
- `v5.narrative.decisive-swing.uninterested-but-interested.p4-001` · `turning-point` · **unapproved**: The game acquired a very different outlook at {turningMove}, to the benefit of {beneficiary}.
- `v5.narrative.decisive-swing.uninterested-but-interested.p4-002` · `transition` · **unapproved**: The earlier balance sheet was out of date after that swing.

## narrative.endgame-transition (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.endgame-transition.enthusiastic.001` · `transition` · **unapproved**: The game then entered an endgame, bringing a different set of positional questions into focus.
- `v5.narrative.endgame-transition.enthusiastic.002` · `transition` · **unapproved**: With the endgame reached, the story shifted to the remaining pieces and pawns.
- `v5.narrative.endgame-transition.enthusiastic.003` · `transition` · **unapproved**: The transition into the endgame marks the next phase of this game.
- `v5.narrative.endgame-transition.enthusiastic.004` · `transition` · **unapproved**: Now the game moves into its endgame; the remaining pieces and pawns become the focus.
- `v5.narrative.endgame-transition.enthusiastic.005` · `character` · **unapproved**: The game continued into an endgame rather than ending in the earlier phase.
- `v5.narrative.endgame-transition.enthusiastic.p4-001` · `transition` · **unapproved**: As the game moved into the ending, the earlier position gave way to a different set of practical decisions.
- `v5.narrative.endgame-transition.enthusiastic.p4-002` · `turning-point` · **unapproved**: Revisit {turningMove} as the transition into the ending; it marks a useful change in the game's character.

### analytical

- `v5.narrative.endgame-transition.analytical.001` · `transition` · **unapproved**: Play subsequently entered the endgame phase.
- `v5.narrative.endgame-transition.analytical.002` · `transition` · **unapproved**: The next recorded phase was an endgame; its outcome must be assessed independently.
- `v5.narrative.endgame-transition.analytical.003` · `transition` · **unapproved**: The game moved into an endgame.
- `v5.narrative.endgame-transition.analytical.004` · `transition` · **unapproved**: The subsequent phase is an endgame, requiring a separate assessment of the remaining material.
- `v5.narrative.endgame-transition.analytical.005` · `character` · **unapproved**: The game reaches the endgame phase before termination.
- `v5.narrative.endgame-transition.analytical.p4-001` · `transition` · **unapproved**: The transition to the endgame changed the context of the subsequent evaluation.
- `v5.narrative.endgame-transition.analytical.p4-002` · `turning-point` · **unapproved**: The position at {turningMove} anchors the documented transition to the endgame.

### uninterested

- `v5.narrative.endgame-transition.uninterested.001` · `transition` · **unapproved**: Then the endgame.
- `v5.narrative.endgame-transition.uninterested.002` · `transition` · **unapproved**: The game reached its endgame phase.
- `v5.narrative.endgame-transition.uninterested.003` · `transition` · **unapproved**: Endgame from there.
- `v5.narrative.endgame-transition.uninterested.004` · `transition` · **unapproved**: Into the endgame.
- `v5.narrative.endgame-transition.uninterested.005` · `character` · **unapproved**: An endgame followed.
- `v5.narrative.endgame-transition.uninterested.p4-001` · `turning-point` · **unapproved**: Endgame at {turningMove}.

### uninterested-but-interested

- `v5.narrative.endgame-transition.uninterested-but-interested.001` · `transition` · **unapproved**: Eventually the game became an endgame. Different problems now.
- `v5.narrative.endgame-transition.uninterested-but-interested.002` · `transition` · **unapproved**: The endgame arrived; the remaining pieces had the next assignment.
- `v5.narrative.endgame-transition.uninterested-but-interested.003` · `transition` · **unapproved**: Next chapter: the endgame. Still work to do.
- `v5.narrative.endgame-transition.uninterested-but-interested.004` · `transition` · **unapproved**: The middlegame has concluded. Time for the remaining pieces to earn their keep.
- `v5.narrative.endgame-transition.uninterested-but-interested.005` · `character` · **unapproved**: The game had enough life left for an endgame chapter.
- `v5.narrative.endgame-transition.uninterested-but-interested.p4-001` · `transition` · **unapproved**: The game reached the part where the remaining pieces had to do the work.
- `v5.narrative.endgame-transition.uninterested-but-interested.p4-002` · `turning-point` · **unapproved**: The endgame chapter starts around {turningMove}.

## narrative.tactical-episode (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.tactical-episode.enthusiastic.p4-001` · `character` · **unapproved**: One connected tactical idea deserved particular attention in this game, from its first move to its later effect.
- `v5.narrative.tactical-episode.enthusiastic.p4-002` · `turning-point` · **unapproved**: The move to return to is {turningMove}; its tactical significance became clearer as the sequence unfolded.
- `v5.narrative.tactical-episode.enthusiastic.p4-003` · `transition` · **unapproved**: The follow-through with {payoffMove} on {payoffSquare} belonged to the same tactical idea.
- `v5.narrative.tactical-episode.enthusiastic.p4-004` · `transition` · **unapproved**: The move {payoffMove} put the earlier tactical idea into effect in the recorded sequence.
- `v5.narrative.tactical-episode.enthusiastic.p4-005` · `turning-point` · **unapproved**: Look back at {turningMove} to understand why the later {payoffMove} mattered.
- `v5.narrative.tactical-episode.enthusiastic.p4-006` · `closing` · **unapproved**: The key lesson from this episode is to follow the whole combination, not count its individual moves as separate discoveries.
- `v5.narrative.tactical-episode.enthusiastic.p4-007` · `character` · **unapproved**: The tactical episode was particularly relevant to {beneficiary}'s prospects; the recorded sequence explains the connection.
- `v5.narrative.tactical-episode.enthusiastic.p4-008` · `transition` · **unapproved**: The significance of that earlier move became clearer with the later continuation.
- `v5.narrative.tactical-episode.enthusiastic.p4-009` · `closing` · **unapproved**: Revisit {turningMove} and the replies before the payoff; that is where the useful calculation lesson lies.

### analytical

- `v5.narrative.tactical-episode.analytical.p4-001` · `character` · **unapproved**: A linked tactical episode was a meaningful part of the game's progression.
- `v5.narrative.tactical-episode.analytical.p4-002` · `turning-point` · **unapproved**: The recorded episode associated with {turningMove} provides a useful anchor for the tactical chronology.
- `v5.narrative.tactical-episode.analytical.p4-003` · `transition` · **unapproved**: The consequence at {payoffSquare} through {payoffMove} was part of the existing episode.
- `v5.narrative.tactical-episode.analytical.p4-004` · `transition` · **unapproved**: The later recorded {payoffMove} should be interpreted within that same tactical episode.
- `v5.narrative.tactical-episode.analytical.p4-005` · `turning-point` · **unapproved**: {turningMove} and {payoffMove} belong to the same verified tactical sequence.
- `v5.narrative.tactical-episode.analytical.p4-006` · `closing` · **unapproved**: Assess the episode over the recorded sequence rather than treating the initiating and payoff moves as independent tactics.
- `v5.narrative.tactical-episode.analytical.p4-007` · `character` · **unapproved**: The tactical sequence affecting {beneficiary} is best considered as one linked event.
- `v5.narrative.tactical-episode.analytical.p4-008` · `transition` · **unapproved**: The subsequent moves established the connection to the preceding tactical event.
- `v5.narrative.tactical-episode.analytical.p4-009` · `closing` · **unapproved**: Study the legal recorded path from {turningMove} to the consequence before considering alternate branches.

### uninterested

- `v5.narrative.tactical-episode.uninterested.p4-001` · `character` · **unapproved**: A connected tactic stood out.
- `v5.narrative.tactical-episode.uninterested.p4-002` · `turning-point` · **unapproved**: Tactical episode at {turningMove}.
- `v5.narrative.tactical-episode.uninterested.p4-003` · `transition` · **unapproved**: Same episode: {payoffMove} on {payoffSquare}.
- `v5.narrative.tactical-episode.uninterested.p4-004` · `transition` · **unapproved**: {payoffMove} followed through.
- `v5.narrative.tactical-episode.uninterested.p4-005` · `turning-point` · **unapproved**: {turningMove} led into {payoffMove}.
- `v5.narrative.tactical-episode.uninterested.p4-006` · `closing` · **unapproved**: One combination, not two.
- `v5.narrative.tactical-episode.uninterested.p4-007` · `character` · **unapproved**: A tactical episode for {beneficiary}.
- `v5.narrative.tactical-episode.uninterested.p4-008` · `transition` · **unapproved**: The continuation explained it.
- `v5.narrative.tactical-episode.uninterested.p4-009` · `closing` · **unapproved**: Revisit the line from {turningMove}.

### uninterested-but-interested

- `v5.narrative.tactical-episode.uninterested-but-interested.p4-001` · `character` · **unapproved**: The game's interesting bit was a sequence, rather than just a spectacular-looking move.
- `v5.narrative.tactical-episode.uninterested-but-interested.p4-002` · `turning-point` · **unapproved**: The explanation of this episode starts at {turningMove}, not at its last move.
- `v5.narrative.tactical-episode.uninterested-but-interested.p4-003` · `transition` · **unapproved**: The later {payoffMove} on {payoffSquare} finished that piece of business rather than starting another.
- `v5.narrative.tactical-episode.uninterested-but-interested.p4-004` · `transition` · **unapproved**: {payoffMove} made the earlier idea rather easier to appreciate.
- `v5.narrative.tactical-episode.uninterested-but-interested.p4-005` · `turning-point` · **unapproved**: The two moves to look at together are {turningMove} and {payoffMove}.
- `v5.narrative.tactical-episode.uninterested-but-interested.p4-006` · `closing` · **unapproved**: One episode deserves one entry in the tactical ledger.
- `v5.narrative.tactical-episode.uninterested-but-interested.p4-007` · `character` · **unapproved**: {beneficiary}'s part of the story makes more sense when the combination is viewed as a whole.
- `v5.narrative.tactical-episode.uninterested-but-interested.p4-008` · `transition` · **unapproved**: The earlier move got its explanation a little later in the game.
- `v5.narrative.tactical-episode.uninterested-but-interested.p4-009` · `closing` · **unapproved**: If there is one sequence worth replaying, start with {turningMove}, not just the final capture.
- `v5.narrative.tactical-episode.uninterested-but-interested.p4-010` · `turning-point` · **unapproved**: The important sequence around {turningMove} has more than one move worth revisiting.

## narrative.resignation (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.resignation.enthusiastic.001` · `closing` · **unapproved**: The game ended by recorded resignation, rather than a checkmate played on the board.
- `v5.narrative.resignation.enthusiastic.002` · `closing` · **unapproved**: Resignation is the documented finish; the final position is still worth studying on its own merits.
- `v5.narrative.resignation.enthusiastic.003` · `closing` · **unapproved**: The recorded resignation confirms the game's finish: {result}.
- `v5.narrative.resignation.enthusiastic.004` · `closing` · **unapproved**: The record ends by resignation, so there is no need to invent a final mating move.
- `v5.narrative.resignation.enthusiastic.005` · `closing` · **unapproved**: The final result is {result}, with resignation listed as the reason for the finish.

### analytical

- `v5.narrative.resignation.analytical.001` · `closing` · **unapproved**: The supplied termination metadata identifies resignation.
- `v5.narrative.resignation.analytical.002` · `closing` · **unapproved**: The result {result} was recorded by resignation; checkmate is not inferred.
- `v5.narrative.resignation.analytical.003` · `closing` · **unapproved**: The ending is determined by the documented resignation, not by a presumed final mating move.
- `v5.narrative.resignation.analytical.004` · `closing` · **unapproved**: Resignation is the documented cause of the result, independent of the final board's evaluation.
- `v5.narrative.resignation.analytical.005` · `closing` · **unapproved**: Result {result} follows the documented resignation.

### uninterested

- `v5.narrative.resignation.uninterested.001` · `closing` · **unapproved**: Ended by resignation.
- `v5.narrative.resignation.uninterested.002` · `closing` · **unapproved**: Recorded resignation. No inferred mate.
- `v5.narrative.resignation.uninterested.003` · `closing` · **unapproved**: Resignation; result {result}.
- `v5.narrative.resignation.uninterested.004` · `closing` · **unapproved**: Resignation.
- `v5.narrative.resignation.uninterested.005` · `closing` · **unapproved**: {result}, resignation.
- `v5.narrative.resignation.uninterested.006` · `closing` · **unapproved**: Resigned. Done.

### uninterested-but-interested

- `v5.narrative.resignation.uninterested-but-interested.001` · `closing` · **unapproved**: The record confirms resignation. The board didn't need another move for the result to stand.
- `v5.narrative.resignation.uninterested-but-interested.002` · `closing` · **unapproved**: That is where the game stopped: recorded resignation, not a checkmate we need to invent.
- `v5.narrative.resignation.uninterested-but-interested.003` · `closing` · **unapproved**: The final entry is resignation, with {result} on the score sheet.
- `v5.narrative.resignation.uninterested-but-interested.004` · `closing` · **unapproved**: And we have a resignation. No need for a ceremonial extra move.
- `v5.narrative.resignation.uninterested-but-interested.005` · `closing` · **unapproved**: The ending was settled by resignation, rather than an additional move.
- `v5.narrative.resignation.uninterested-but-interested.006` · `closing` · **unapproved**: The record gives us {result} by resignation. That is the ending we have.
- `v5.narrative.resignation.uninterested-but-interested.007` · `closing` · **unapproved**: We have a resignation. That is the end of this particular adventure.

## narrative.timeout (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.timeout.enthusiastic.001` · `closing` · **unapproved**: The clock decided the recorded finish. The final position can still tell us something about the chess.
- `v5.narrative.timeout.enthusiastic.002` · `closing` · **unapproved**: The game ended by documented time forfeit; the board evaluation is a separate matter.
- `v5.narrative.timeout.enthusiastic.003` · `closing` · **unapproved**: A recorded timeout ends the game with {result}.
- `v5.narrative.timeout.enthusiastic.004` · `closing` · **unapproved**: The clock decided the ending; the board's evaluation is a separate matter.
- `v5.narrative.timeout.enthusiastic.005` · `closing` · **unapproved**: The recorded outcome is {result} by time expiry, not a finish we can infer from the position alone.
- `v5.narrative.timeout.enthusiastic.006` · `closing` · **unapproved**: The clock decides the result rather than a terminal board position.
- `v5.narrative.timeout.enthusiastic.p4-001` · `closing` · **unapproved**: The documented ending was on time, with the result recorded as {result}. Keep that separate from the position's evaluation.

### analytical

- `v5.narrative.timeout.analytical.001` · `closing` · **unapproved**: The source establishes time expiry as the termination mechanism.
- `v5.narrative.timeout.analytical.002` · `closing` · **unapproved**: The recorded time-based ending produces the result {result}.
- `v5.narrative.timeout.analytical.003` · `closing` · **unapproved**: The result follows the documented clock event rather than an inferred mating sequence.
- `v5.narrative.timeout.analytical.004` · `closing` · **unapproved**: The documented time expiry determines the result irrespective of the prior evaluation.
- `v5.narrative.timeout.analytical.005` · `closing` · **unapproved**: Time expiry is documented for result {result}.
- `v5.narrative.timeout.analytical.p4-001` · `closing` · **unapproved**: The recorded timeout accounts for the ending; the result is {result}, independent of the final board assessment.

### uninterested

- `v5.narrative.timeout.uninterested.001` · `closing` · **unapproved**: Recorded timeout.
- `v5.narrative.timeout.uninterested.002` · `closing` · **unapproved**: The clock ended it.
- `v5.narrative.timeout.uninterested.003` · `closing` · **unapproved**: Timeout; {result}.
- `v5.narrative.timeout.uninterested.004` · `closing` · **unapproved**: Ended on time.
- `v5.narrative.timeout.uninterested.005` · `closing` · **unapproved**: {result}, time expiry.
- `v5.narrative.timeout.uninterested.006` · `closing` · **unapproved**: Time. Game over.

### uninterested-but-interested

- `v5.narrative.timeout.uninterested-but-interested.001` · `closing` · **unapproved**: The clock had the final word, according to the record.
- `v5.narrative.timeout.uninterested-but-interested.002` · `closing` · **unapproved**: Time expiry is the official ending here; the position doesn't get to overrule it.
- `v5.narrative.timeout.uninterested-but-interested.003` · `closing` · **unapproved**: The clock called the finish, and the record says {result}.
- `v5.narrative.timeout.uninterested-but-interested.004` · `closing` · **unapproved**: And time is up. That is a rather different ending from checkmate.
- `v5.narrative.timeout.uninterested-but-interested.005` · `closing` · **unapproved**: The clock has had the final word.
- `v5.narrative.timeout.uninterested-but-interested.006` · `closing` · **unapproved**: {result} is the result on the record, courtesy of the clock.
- `v5.narrative.timeout.uninterested-but-interested.007` · `closing` · **unapproved**: The chess was not finished, but the clock had other plans. That is how the result was decided.
- `v5.narrative.timeout.uninterested-but-interested.p4-001` · `closing` · **unapproved**: The clock supplied the ending. The result was {result}, whatever the board assessment suggested.

## narrative.agreed-draw (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.agreed-draw.enthusiastic.001` · `closing` · **unapproved**: Both sides agreed to a draw, according to the recorded ending.
- `v5.narrative.agreed-draw.enthusiastic.002` · `closing` · **unapproved**: The documented agreement concludes the game; the final evaluation is a separate question.
- `v5.narrative.agreed-draw.enthusiastic.003` · `closing` · **unapproved**: This game ends with a confirmed draw agreement, not an inferred board-rule draw.
- `v5.narrative.agreed-draw.enthusiastic.004` · `closing` · **unapproved**: The sides agreed to a draw; that is how this game finished.
- `v5.narrative.agreed-draw.enthusiastic.005` · `closing` · **unapproved**: The half-point ending comes from agreement, not an inferred repetition or stalemate.
- `v5.narrative.agreed-draw.enthusiastic.006` · `closing` · **unapproved**: Both players agree to a draw. Half a point each.

### analytical

- `v5.narrative.agreed-draw.analytical.001` · `closing` · **unapproved**: The source records a draw by agreement.
- `v5.narrative.agreed-draw.analytical.002` · `closing` · **unapproved**: Draw agreement is the identified termination mechanism.
- `v5.narrative.agreed-draw.analytical.003` · `closing` · **unapproved**: The recorded half-point result follows explicit agreement rather than an automatic draw condition.
- `v5.narrative.agreed-draw.analytical.004` · `closing` · **unapproved**: An explicit agreement establishes the draw termination.
- `v5.narrative.agreed-draw.analytical.005` · `closing` · **unapproved**: The draw is attributed to agreement rather than a board-terminal rule.
- `v5.narrative.agreed-draw.analytical.006` · `closing` · **unapproved**: The recorded result is a draw by agreement, rather than a board-imposed terminal result.

### uninterested

- `v5.narrative.agreed-draw.uninterested.001` · `closing` · **unapproved**: Agreed draw.
- `v5.narrative.agreed-draw.uninterested.002` · `closing` · **unapproved**: Draw by agreement.
- `v5.narrative.agreed-draw.uninterested.003` · `closing` · **unapproved**: Both sides agreed to stop.
- `v5.narrative.agreed-draw.uninterested.004` · `closing` · **unapproved**: Draw agreed.

### uninterested-but-interested

- `v5.narrative.agreed-draw.uninterested-but-interested.001` · `closing` · **unapproved**: The sides agreed to call it a draw. The record confirms it.
- `v5.narrative.agreed-draw.uninterested-but-interested.002` · `closing` · **unapproved**: Both sides agreed to half a point.
- `v5.narrative.agreed-draw.uninterested-but-interested.003` · `closing` · **unapproved**: The paperwork says agreed draw. No need to invent a stalemate.
- `v5.narrative.agreed-draw.uninterested-but-interested.004` · `closing` · **unapproved**: Both sides reached agreement, if not necessarily a final answer on the board.
- `v5.narrative.agreed-draw.uninterested-but-interested.005` · `closing` · **unapproved**: No need to invent a rule-based ending: the players agreed to it.
- `v5.narrative.agreed-draw.uninterested-but-interested.006` · `closing` · **unapproved**: Negotiations have concluded successfully. Half a point each, and no more chess on the agenda.

## narrative.recorded-abandonment (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.recorded-abandonment.enthusiastic.001` · `closing` · **unapproved**: The source records abandonment as the finish. We can review the chess up to that point.
- `v5.narrative.recorded-abandonment.enthusiastic.002` · `closing` · **unapproved**: The documented abandonment ends the record; it does not establish why play stopped.
- `v5.narrative.recorded-abandonment.enthusiastic.003` · `closing` · **unapproved**: The official ending is abandonment, with the recorded result {result}.
- `v5.narrative.recorded-abandonment.enthusiastic.004` · `closing` · **unapproved**: The record names abandonment as the reason for the finish. We don't know more than that.
- `v5.narrative.recorded-abandonment.enthusiastic.005` · `closing` · **unapproved**: The final result {result} is recorded with abandonment as the ending.
- `v5.narrative.recorded-abandonment.enthusiastic.006` · `closing` · **unapproved**: The source records an abandoned game, not a board-imposed ending.

### analytical

- `v5.narrative.recorded-abandonment.analytical.001` · `closing` · **unapproved**: Termination is explicitly recorded as abandonment.
- `v5.narrative.recorded-abandonment.analytical.002` · `closing` · **unapproved**: The source attributes {result} to an abandonment event.
- `v5.narrative.recorded-abandonment.analytical.003` · `closing` · **unapproved**: Abandonment is documented; resignation, disconnection or time expiry cannot be inferred independently.
- `v5.narrative.recorded-abandonment.analytical.004` · `closing` · **unapproved**: Abandonment is the stated termination, without an independently established cause such as time expiry.
- `v5.narrative.recorded-abandonment.analytical.005` · `closing` · **unapproved**: The documented abandonment accompanies result {result}.

### uninterested

- `v5.narrative.recorded-abandonment.uninterested.001` · `closing` · **unapproved**: Recorded abandonment.
- `v5.narrative.recorded-abandonment.uninterested.002` · `closing` · **unapproved**: Ended by abandonment.
- `v5.narrative.recorded-abandonment.uninterested.003` · `closing` · **unapproved**: Abandonment; {result} recorded.
- `v5.narrative.recorded-abandonment.uninterested.004` · `closing` · **unapproved**: Abandonment recorded.
- `v5.narrative.recorded-abandonment.uninterested.005` · `closing` · **unapproved**: {result}, abandonment.
- `v5.narrative.recorded-abandonment.uninterested.006` · `closing` · **unapproved**: Game abandoned.

### uninterested-but-interested

- `v5.narrative.recorded-abandonment.uninterested-but-interested.001` · `closing` · **unapproved**: The game ended with abandonment in the record. No extra backstory supplied.
- `v5.narrative.recorded-abandonment.uninterested-but-interested.002` · `closing` · **unapproved**: The source calls it abandonment. I won't invent a reason for the departure.
- `v5.narrative.recorded-abandonment.uninterested-but-interested.003` · `closing` · **unapproved**: Abandonment closes the record at {result}; that's all we know about the finish.
- `v5.narrative.recorded-abandonment.uninterested-but-interested.004` · `closing` · **unapproved**: The record says abandonment. The rest of the explanation has not been supplied.
- `v5.narrative.recorded-abandonment.uninterested-but-interested.005` · `closing` · **unapproved**: The result is {result}, and abandonment is all the record tells us about the finish.
- `v5.narrative.recorded-abandonment.uninterested-but-interested.006` · `closing` · **unapproved**: The game has ended by recorded abandonment. Not the finale I had imagined, but there it is.

## narrative.recorded-adjudication (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.recorded-adjudication.enthusiastic.001` · `closing` · **unapproved**: The source confirms an adjudicated result. Treat that separately from the board's final position.
- `v5.narrative.recorded-adjudication.enthusiastic.002` · `closing` · **unapproved**: The documented ruling concludes the game with {result}.
- `v5.narrative.recorded-adjudication.enthusiastic.003` · `closing` · **unapproved**: The game result comes from adjudication rather than a presumed board ending.
- `v5.narrative.recorded-adjudication.enthusiastic.004` · `closing` · **unapproved**: The game ended with an adjudicated result rather than a board finish we can assume.
- `v5.narrative.recorded-adjudication.enthusiastic.005` · `closing` · **unapproved**: The source gives {result} by adjudication. The position's evaluation remains separate.
- `v5.narrative.recorded-adjudication.enthusiastic.006` · `closing` · **unapproved**: The game result is set by recorded adjudication rather than the final board alone.

### analytical

- `v5.narrative.recorded-adjudication.analytical.001` · `closing` · **unapproved**: The recorded result is determined by adjudication.
- `v5.narrative.recorded-adjudication.analytical.002` · `closing` · **unapproved**: The source confirms an adjudicated outcome of {result}.
- `v5.narrative.recorded-adjudication.analytical.003` · `closing` · **unapproved**: An adjudication is documented; terminal board status is a separate fact.
- `v5.narrative.recorded-adjudication.analytical.004` · `closing` · **unapproved**: Adjudication determines the documented result; the board alone cannot establish the process.
- `v5.narrative.recorded-adjudication.analytical.005` · `closing` · **unapproved**: Result {result} is attributed to adjudication.

### uninterested

- `v5.narrative.recorded-adjudication.uninterested.001` · `closing` · **unapproved**: Result adjudicated.
- `v5.narrative.recorded-adjudication.uninterested.002` · `closing` · **unapproved**: Recorded adjudication.
- `v5.narrative.recorded-adjudication.uninterested.003` · `closing` · **unapproved**: Adjudicated result: {result}.
- `v5.narrative.recorded-adjudication.uninterested.004` · `closing` · **unapproved**: Adjudicated result.
- `v5.narrative.recorded-adjudication.uninterested.005` · `closing` · **unapproved**: {result}, adjudicated.
- `v5.narrative.recorded-adjudication.uninterested.006` · `closing` · **unapproved**: Adjudicated.

### uninterested-but-interested

- `v5.narrative.recorded-adjudication.uninterested-but-interested.001` · `closing` · **unapproved**: The record has an adjudication, not an extra move hiding somewhere.
- `v5.narrative.recorded-adjudication.uninterested-but-interested.002` · `closing` · **unapproved**: The ruling supplies the ending. The board position is a different question.
- `v5.narrative.recorded-adjudication.uninterested-but-interested.003` · `closing` · **unapproved**: The official decision is {result}, by adjudication.
- `v5.narrative.recorded-adjudication.uninterested-but-interested.004` · `closing` · **unapproved**: The final decision came by adjudication.
- `v5.narrative.recorded-adjudication.uninterested-but-interested.005` · `closing` · **unapproved**: The result {result} has been settled outside the sequence of moves.
- `v5.narrative.recorded-adjudication.uninterested-but-interested.006` · `closing` · **unapproved**: The result was settled away from the board. A slightly unexpected closing procedure.

## narrative.unknown-ending (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.unknown-ending.enthusiastic.001` · `closing` · **unapproved**: The game record gives {result}, but doesn't establish exactly how play ended.
- `v5.narrative.unknown-ending.enthusiastic.002` · `closing` · **unapproved**: The moves are useful to study, even though the precise ending isn't known.
- `v5.narrative.unknown-ending.enthusiastic.003` · `closing` · **unapproved**: The termination is unspecified, so we shouldn't assume resignation, time expiry or agreement.
- `v5.narrative.unknown-ending.enthusiastic.004` · `closing` · **unapproved**: We can review the moves, but the record doesn't establish exactly how the game ended.
- `v5.narrative.unknown-ending.enthusiastic.005` · `closing` · **unapproved**: The record says {result}; it doesn't tell us the exact termination.
- `v5.narrative.unknown-ending.enthusiastic.p4-001` · `closing` · **unapproved**: The recorded result is {result}. We can learn from the play without guessing why the game ended.

### analytical

- `v5.narrative.unknown-ending.analytical.001` · `closing` · **unapproved**: The record does not establish how the game ended.
- `v5.narrative.unknown-ending.analytical.002` · `closing` · **unapproved**: Result metadata records {result}; the precise cause of termination is unknown.
- `v5.narrative.unknown-ending.analytical.003` · `closing` · **unapproved**: The evidence does not support a more specific ending claim.
- `v5.narrative.unknown-ending.analytical.004` · `closing` · **unapproved**: The cause of termination is undetermined.
- `v5.narrative.unknown-ending.analytical.005` · `closing` · **unapproved**: The supplied result is {result}, without a reliable termination mechanism.
- `v5.narrative.unknown-ending.analytical.p4-001` · `closing` · **unapproved**: The result {result} is recorded, but no verified termination is available.

### uninterested

- `v5.narrative.unknown-ending.uninterested.001` · `closing` · **unapproved**: Ending unspecified.
- `v5.narrative.unknown-ending.uninterested.002` · `closing` · **unapproved**: {result} recorded; reason unknown.
- `v5.narrative.unknown-ending.uninterested.003` · `closing` · **unapproved**: No confirmed termination mechanism.
- `v5.narrative.unknown-ending.uninterested.004` · `closing` · **unapproved**: Finish unclear.
- `v5.narrative.unknown-ending.uninterested.005` · `closing` · **unapproved**: {result}; ending unknown.

### uninterested-but-interested

- `v5.narrative.unknown-ending.uninterested-but-interested.001` · `closing` · **unapproved**: The record stopped without giving us the full ending explanation.
- `v5.narrative.unknown-ending.uninterested-but-interested.002` · `closing` · **unapproved**: We have {result} on the sheet, not a reliable account of how it came about.
- `v5.narrative.unknown-ending.uninterested-but-interested.003` · `closing` · **unapproved**: The final bit of the story is missing. I am not filling it in with guesswork.
- `v5.narrative.unknown-ending.uninterested-but-interested.004` · `closing` · **unapproved**: The moves stop, and the explanation for why is missing.
- `v5.narrative.unknown-ending.uninterested-but-interested.005` · `closing` · **unapproved**: We have a result, {result}, but not the last piece of the story.
- `v5.narrative.unknown-ending.uninterested-but-interested.p4-001` · `closing` · **unapproved**: The score sheet gives {result}. It is less forthcoming about how the game stopped.

## narrative.draw-offer (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.draw-offer.enthusiastic.001` · `transition` · **unapproved**: A recorded draw offer was made at this stage; play had not necessarily ended.
- `v5.narrative.draw-offer.enthusiastic.002` · `transition` · **unapproved**: The game included an explicit offer of a draw, separate from its eventual outcome.
- `v5.narrative.draw-offer.enthusiastic.003` · `transition` · **unapproved**: The offer introduced the possibility of an agreed finish, but the response determines whether it was accepted.
- `v5.narrative.draw-offer.enthusiastic.004` · `transition` · **unapproved**: A draw was offered at this stage, but that alone didn't decide the game.
- `v5.narrative.draw-offer.enthusiastic.005` · `transition` · **unapproved**: The offer adds a detail to the game history; keep it separate from what the board later shows.

### analytical

- `v5.narrative.draw-offer.analytical.001` · `transition` · **unapproved**: A nonterminal draw offer is documented in the event history.
- `v5.narrative.draw-offer.analytical.002` · `transition` · **unapproved**: The recorded offer is not itself evidence of a draw result.
- `v5.narrative.draw-offer.analytical.003` · `transition` · **unapproved**: An explicit draw offer occurs at this point in the chronology.
- `v5.narrative.draw-offer.analytical.004` · `transition` · **unapproved**: The offer is documented as a nonterminal event.
- `v5.narrative.draw-offer.analytical.005` · `transition` · **unapproved**: A draw offer is a distinct chronological event and does not establish acceptance.

### uninterested

- `v5.narrative.draw-offer.uninterested.001` · `transition` · **unapproved**: Draw offered.
- `v5.narrative.draw-offer.uninterested.002` · `transition` · **unapproved**: Recorded draw offer; no result implied.
- `v5.narrative.draw-offer.uninterested.003` · `transition` · **unapproved**: There was an offer to draw.
- `v5.narrative.draw-offer.uninterested.004` · `transition` · **unapproved**: Offer only.

### uninterested-but-interested

- `v5.narrative.draw-offer.uninterested-but-interested.001` · `transition` · **unapproved**: A draw was offered. That is a proposal, not the final score.
- `v5.narrative.draw-offer.uninterested-but-interested.002` · `transition` · **unapproved**: The sides had a draw offer to deal with at this point.
- `v5.narrative.draw-offer.uninterested-but-interested.003` · `transition` · **unapproved**: The half-point option was put on the table; the offer alone didn't settle it.
- `v5.narrative.draw-offer.uninterested-but-interested.004` · `transition` · **unapproved**: A draw offer! Someone has opened negotiations. Nothing has been signed yet.
- `v5.narrative.draw-offer.uninterested-but-interested.005` · `transition` · **unapproved**: A proposal for peace appears here. It is not a result by itself.
- `v5.narrative.draw-offer.uninterested-but-interested.006` · `transition` · **unapproved**: The offer has been made. No reason to declare the game over on that basis.

## narrative.draw-acceptance (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.draw-acceptance.enthusiastic.001` · `closing` · **unapproved**: A valid draw offer was accepted and the recorded game ended drawn.
- `v5.narrative.draw-acceptance.enthusiastic.002` · `closing` · **unapproved**: The acceptance is documented, so the game concludes by agreement.
- `v5.narrative.draw-acceptance.enthusiastic.003` · `closing` · **unapproved**: The offer became the final result when it was accepted.
- `v5.narrative.draw-acceptance.enthusiastic.004` · `closing` · **unapproved**: Both players agree to end it here.
- `v5.narrative.draw-acceptance.enthusiastic.005` · `closing` · **unapproved**: The draw offer was accepted, bringing the game to a documented draw.
- `v5.narrative.draw-acceptance.enthusiastic.006` · `closing` · **unapproved**: Both the acceptance event and the result agree: the game ended in a draw.
- `v5.narrative.draw-acceptance.enthusiastic.007` · `closing` · **unapproved**: A recorded draw offer is accepted, bringing the game to a mutual conclusion.

### analytical

- `v5.narrative.draw-acceptance.analytical.001` · `closing` · **unapproved**: Explicit acceptance of a valid draw offer confirms the recorded draw.
- `v5.narrative.draw-acceptance.analytical.002` · `closing` · **unapproved**: The draw acceptance occurs at the documented terminal boundary.
- `v5.narrative.draw-acceptance.analytical.003` · `closing` · **unapproved**: The result is consistent with the recorded acceptance event.
- `v5.narrative.draw-acceptance.analytical.004` · `closing` · **unapproved**: Explicit acceptance completes the draw agreement.
- `v5.narrative.draw-acceptance.analytical.005` · `closing` · **unapproved**: The recorded acceptance is consistent with the final draw result.
- `v5.narrative.draw-acceptance.analytical.006` · `closing` · **unapproved**: An explicit offer and acceptance establish the agreed draw.

### uninterested

- `v5.narrative.draw-acceptance.uninterested.001` · `closing` · **unapproved**: Draw accepted.
- `v5.narrative.draw-acceptance.uninterested.002` · `closing` · **unapproved**: Offer accepted. Draw.
- `v5.narrative.draw-acceptance.uninterested.003` · `closing` · **unapproved**: Accepted draw offer ends play.
- `v5.narrative.draw-acceptance.uninterested.004` · `closing` · **unapproved**: Acceptance ends play.

### uninterested-but-interested

- `v5.narrative.draw-acceptance.uninterested-but-interested.001` · `closing` · **unapproved**: The draw offer was accepted. Half a point each.
- `v5.narrative.draw-acceptance.uninterested-but-interested.002` · `closing` · **unapproved**: The draw proposal became the actual finish when it was accepted.
- `v5.narrative.draw-acceptance.uninterested-but-interested.003` · `closing` · **unapproved**: No further negotiation needed: the recorded draw offer was accepted.
- `v5.narrative.draw-acceptance.uninterested-but-interested.004` · `closing` · **unapproved**: The proposal was accepted. That settles the ending.
- `v5.narrative.draw-acceptance.uninterested-but-interested.005` · `closing` · **unapproved**: Agreement reached; there is no further chess required.
- `v5.narrative.draw-acceptance.uninterested-but-interested.006` · `closing` · **unapproved**: A draw offer was made, accepted, and the proceedings concluded in a remarkably civilised manner.

## narrative.draw-decline (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.draw-decline.enthusiastic.001` · `transition` · **unapproved**: The recorded draw offer was declined, leaving the game to continue.
- `v5.narrative.draw-decline.enthusiastic.002` · `transition` · **unapproved**: A draw was offered and explicitly declined; the subsequent chess determines what happened next.
- `v5.narrative.draw-decline.enthusiastic.003` · `transition` · **unapproved**: The rejection of the offer is part of the game's chronology, not evidence of a player's motives.
- `v5.narrative.draw-decline.enthusiastic.004` · `transition` · **unapproved**: No agreement; the game continues.
- `v5.narrative.draw-decline.enthusiastic.005` · `transition` · **unapproved**: The draw offer was declined, so the game continued.
- `v5.narrative.draw-decline.enthusiastic.006` · `transition` · **unapproved**: Rather than ending by agreement at that point, the game moved on after the recorded decline.

### analytical

- `v5.narrative.draw-decline.analytical.001` · `transition` · **unapproved**: The source documents a declined draw offer.
- `v5.narrative.draw-decline.analytical.002` · `transition` · **unapproved**: The offer did not terminate the game because it was explicitly rejected.
- `v5.narrative.draw-decline.analytical.003` · `transition` · **unapproved**: The recorded decline precedes the subsequent course of play.
- `v5.narrative.draw-decline.analytical.004` · `transition` · **unapproved**: The recorded rejection leaves the offer nonterminal.
- `v5.narrative.draw-decline.analytical.005` · `transition` · **unapproved**: The subsequent chronology follows the rejection of the draw offer.

### uninterested

- `v5.narrative.draw-decline.uninterested.001` · `transition` · **unapproved**: Draw declined.
- `v5.narrative.draw-decline.uninterested.002` · `transition` · **unapproved**: Offer rejected; play continued.
- `v5.narrative.draw-decline.uninterested.003` · `transition` · **unapproved**: A documented decline.
- `v5.narrative.draw-decline.uninterested.004` · `transition` · **unapproved**: Play continued after decline.

### uninterested-but-interested

- `v5.narrative.draw-decline.uninterested-but-interested.001` · `transition` · **unapproved**: The draw offer got a no. More chess followed.
- `v5.narrative.draw-decline.uninterested-but-interested.002` · `transition` · **unapproved**: The half-point proposal was turned down, according to the record.
- `v5.narrative.draw-decline.uninterested-but-interested.003` · `transition` · **unapproved**: The offer didn't end the story. It was explicitly declined.
- `v5.narrative.draw-decline.uninterested-but-interested.004` · `transition` · **unapproved**: The invitation to finish early was politely or otherwise declined. Play continued.
- `v5.narrative.draw-decline.uninterested-but-interested.005` · `transition` · **unapproved**: No agreement there. On to the next chapter.

## narrative.rare-move (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.narrative.rare-move.enthusiastic.001` · `turning-point` · **unapproved**: {turningMove} is an unusual recorded move worth revisiting, whether or not it was the strongest choice.
- `v5.narrative.rare-move.enthusiastic.002` · `turning-point` · **unapproved**: There's an interesting rare event at {turningMove}; look at the legal board feature that makes it unusual.
- `v5.narrative.rare-move.enthusiastic.003` · `transition` · **unapproved**: The game included an uncommon legal move, a useful study point distinct from the result.
- `v5.narrative.rare-move.enthusiastic.004` · `turning-point` · **unapproved**: An unusual legal move at {turningMove} is worth noting, separate from whether it was strong.
- `v5.narrative.rare-move.enthusiastic.005` · `transition` · **unapproved**: That unusual moment adds some character to the game; its consequences need their own analysis.

### analytical

- `v5.narrative.rare-move.analytical.001` · `turning-point` · **unapproved**: The recorded move {turningMove} exhibits the identified rare-move feature.
- `v5.narrative.rare-move.analytical.002` · `turning-point` · **unapproved**: The unusual legal mechanism occurs at {turningMove}; its rarity does not establish move quality.
- `v5.narrative.rare-move.analytical.003` · `transition` · **unapproved**: The rare move is a separate recorded event, not necessarily a cause of the final outcome.
- `v5.narrative.rare-move.analytical.004` · `turning-point` · **unapproved**: The rare move event at {turningMove} does not itself establish a change in evaluation.
- `v5.narrative.rare-move.analytical.005` · `transition` · **unapproved**: The rare move is a notable event rather than sufficient evidence of causation.

### uninterested

- `v5.narrative.rare-move.uninterested.001` · `turning-point` · **unapproved**: Unusual move at {turningMove}.
- `v5.narrative.rare-move.uninterested.002` · `turning-point` · **unapproved**: {turningMove} is worth a look.
- `v5.narrative.rare-move.uninterested.003` · `transition` · **unapproved**: A rare legal move occurred.
- `v5.narrative.rare-move.uninterested.004` · `turning-point` · **unapproved**: Unusual move: {turningMove}.
- `v5.narrative.rare-move.uninterested.005` · `transition` · **unapproved**: Rare, not necessarily decisive.

### uninterested-but-interested

- `v5.narrative.rare-move.uninterested-but-interested.001` · `turning-point` · **unapproved**: {turningMove} is one for the collection. Not every game has an unusual move like that.
- `v5.narrative.rare-move.uninterested-but-interested.002` · `turning-point` · **unapproved**: The rules have produced something interesting at {turningMove}.
- `v5.narrative.rare-move.uninterested-but-interested.003` · `transition` · **unapproved**: A rare move made an appearance. Its quality is another matter entirely.
- `v5.narrative.rare-move.uninterested-but-interested.004` · `turning-point` · **unapproved**: At {turningMove}, the game has provided something out of the ordinary.
- `v5.narrative.rare-move.uninterested-but-interested.005` · `transition` · **unapproved**: An entertaining detail, not automatically the explanation for the result.

## narrative.walkout (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.walkout-return (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.opening-disaster (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.middle-collapse (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.endgame-collapse (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.early-domination (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.one-decisive-mistake (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.accumulated-errors (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.missed-win (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.missed-draw (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.game-ended-unclear (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.final-eval-result-disagree (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.sustained-pressure (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## narrative.successful-defence (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## delivery.quiet-evidence (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.delivery.quiet-evidence.enthusiastic.001` · `reaction` · **unapproved**: A quiet moment. No need to invent a tactic where there isn't one established.
- `v5.delivery.quiet-evidence.enthusiastic.002` · `primary` · **unapproved**: The useful board detail here is {payoff}
- `v5.delivery.quiet-evidence.enthusiastic.003` · `reaction` · **unapproved**: Keep an eye on the position as it develops.
- `v5.delivery.quiet-evidence.enthusiastic.004` · `reaction` · **unapproved**: Nothing forcing needs a long explanation here; let's keep an eye on how the position develops.
- `v5.delivery.quiet-evidence.enthusiastic.005` · `primary` · **unapproved**: One useful thing to notice in the position: {payoff}.
- `v5.delivery.quiet-evidence.enthusiastic.p4-001` · `reaction` · **unapproved**: A good moment to take stock: which pieces have useful squares for the next move?
- `v5.delivery.quiet-evidence.enthusiastic.p4-002` · `reaction` · **unapproved**: Try looking at the other side's options before settling on the next move.
- `v5.delivery.quiet-evidence.enthusiastic.p4-003` · `reaction` · **unapproved**: For a quieter position, start with the pieces that have the fewest useful options.

### analytical

- `v5.delivery.quiet-evidence.analytical.001` · `primary` · **unapproved**: The concrete effect: {payoff}
- `v5.delivery.quiet-evidence.analytical.002` · `reaction` · **unapproved**: There is no specific tactical explanation to add here.
- `v5.delivery.quiet-evidence.analytical.003` · `reaction` · **unapproved**: Assess the position as it stands before choosing a plan.
- `v5.delivery.quiet-evidence.analytical.004` · `reaction` · **unapproved**: No specific tactical mechanism is established here.
- `v5.delivery.quiet-evidence.analytical.005` · `primary` · **unapproved**: The position-specific consequence is this: {payoff}.
- `v5.delivery.quiet-evidence.analytical.p4-001` · `reaction` · **unapproved**: Consider the current piece activity before choosing a continuation.
- `v5.delivery.quiet-evidence.analytical.p4-002` · `reaction` · **unapproved**: Examine the opponent's available replies before planning another move.
- `v5.delivery.quiet-evidence.analytical.p4-003` · `reaction` · **unapproved**: Assess mobility and current restrictions before looking for a concrete plan.

### uninterested

- `v5.delivery.quiet-evidence.uninterested.001` · `reaction` · **unapproved**: Right.
- `v5.delivery.quiet-evidence.uninterested.002` · `primary` · **unapproved**: {payoff}
- `v5.delivery.quiet-evidence.uninterested.003` · `reaction` · **unapproved**: On we go.
- `v5.delivery.quiet-evidence.uninterested.004` · `reaction` · **unapproved**: Nothing special to add.
- `v5.delivery.quiet-evidence.uninterested.p4-001` · `reaction` · **unapproved**: Next position.
- `v5.delivery.quiet-evidence.uninterested.p4-002` · `reaction` · **unapproved**: Check the replies.
- `v5.delivery.quiet-evidence.uninterested.p4-003` · `reaction` · **unapproved**: Check mobility.

### uninterested-but-interested

- `v5.delivery.quiet-evidence.uninterested-but-interested.001` · `reaction` · **unapproved**: A quiet turn. The dramatic commentary can wait.
- `v5.delivery.quiet-evidence.uninterested-but-interested.002` · `primary` · **unapproved**: Here's the detail worth noticing: {payoff}
- `v5.delivery.quiet-evidence.uninterested-but-interested.003` · `reaction` · **unapproved**: Nothing to announce just yet. Carry on.
- `v5.delivery.quiet-evidence.uninterested-but-interested.004` · `reaction` · **unapproved**: For once, we need not make a great event out of a move.
- `v5.delivery.quiet-evidence.uninterested-but-interested.005` · `primary` · **unapproved**: There is one detail worth mentioning: {payoff}.
- `v5.delivery.quiet-evidence.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: No need to give every move a grand title. What does the board offer next?
- `v5.delivery.quiet-evidence.uninterested-but-interested.p4-002` · `reaction` · **unapproved**: The other side gets a turn as well. Worth bearing in mind.
- `v5.delivery.quiet-evidence.uninterested-but-interested.p4-003` · `reaction` · **unapproved**: Some moves deserve a simple look at the board, not a fanfare.

## delivery.first-move-purpose (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.delivery.first-move-purpose.enthusiastic.001` · `primary` · **unapproved**: The useful point of {move} is {payoff}
- `v5.delivery.first-move-purpose.enthusiastic.002` · `primary` · **unapproved**: Look beyond the notation of {move}: {payoff}
- `v5.delivery.first-move-purpose.enthusiastic.003` · `primary` · **unapproved**: After {move}, here's the feature to study: {payoff}
- `v5.delivery.first-move-purpose.enthusiastic.004` · `primary` · **unapproved**: Here's what {move} changes on the board: {payoff}.
- `v5.delivery.first-move-purpose.enthusiastic.005` · `primary` · **unapproved**: The next thing to examine after {move} is its concrete effect: {payoff}.

### analytical

- `v5.delivery.first-move-purpose.analytical.001` · `primary` · **unapproved**: Here is what {move} changes: {payoff}
- `v5.delivery.first-move-purpose.analytical.002` · `primary` · **unapproved**: The relevant board feature associated with {move} is {payoff}
- `v5.delivery.first-move-purpose.analytical.003` · `primary` · **unapproved**: {move} changes the position in the following supported respect: {payoff}
- `v5.delivery.first-move-purpose.analytical.004` · `primary` · **unapproved**: The important effect of {move} is this: {payoff}.
- `v5.delivery.first-move-purpose.analytical.005` · `primary` · **unapproved**: The effect associated with {move} can be described directly: {payoff}.

### uninterested

- `v5.delivery.first-move-purpose.uninterested.001` · `primary` · **unapproved**: {move}: {payoff}
- `v5.delivery.first-move-purpose.uninterested.002` · `primary` · **unapproved**: The point of {move}: {payoff}
- `v5.delivery.first-move-purpose.uninterested.003` · `primary` · **unapproved**: Note after {move}: {payoff}
- `v5.delivery.first-move-purpose.uninterested.004` · `primary` · **unapproved**: After {move}, {payoff}.

### uninterested-but-interested

- `v5.delivery.first-move-purpose.uninterested-but-interested.001` · `primary` · **unapproved**: {move} has a point worth noticing: {payoff}
- `v5.delivery.first-move-purpose.uninterested-but-interested.002` · `primary` · **unapproved**: The interesting part of {move} isn't the notation. It's this: {payoff}
- `v5.delivery.first-move-purpose.uninterested-but-interested.003` · `primary` · **unapproved**: What has {move} actually contributed? {payoff}
- `v5.delivery.first-move-purpose.uninterested-but-interested.004` · `primary` · **unapproved**: The useful detail of {move} is this: {payoff}.
- `v5.delivery.first-move-purpose.uninterested-but-interested.005` · `primary` · **unapproved**: Rather than making speeches about {move}, consider this: {payoff}.

## delivery.tactical-connection (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {tacticalDetail}.

### enthusiastic

- `v5.delivery.tactical-connection.enthusiastic.001` · `primary` · **unapproved**: Look at how these ideas fit together: {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.002` · `primary` · **unapproved**: The point is how the moves fit together: {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.003` · `primary` · **unapproved**: Follow the combination rather than counting the first move alone. {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.004` · `primary` · **unapproved**: Study the change in the position, then follow the reply. {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.005` · `primary` · **unapproved**: This is the part of the combination to study. {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.p4-001` · `primary` · **unapproved**: The useful part is how the moves depend on each other. {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.p4-002` · `primary` · **unapproved**: Let's follow the tactical sequence before judging its first move. {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.p4-003` · `primary` · **unapproved**: Here's the chess detail that makes this position interesting: {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.p4-004` · `primary` · **unapproved**: A good calculation exercise is to reconstruct this connection from the board: {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.p4-005` · `primary` · **unapproved**: Remember {priorMove}? Here's where that earlier idea comes back into the picture: {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.p4-006` · `primary` · **unapproved**: The earlier {priorMove} is worth another look in light of this continuation. {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.p4-007` · `primary` · **unapproved**: Follow this particular reply rather than assuming it is forced. {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.p4-008` · `primary` · **unapproved**: This is a useful line to calculate all the way through before deciding whether the idea works. {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.p4-009` · `primary` · **unapproved**: Focus on {payoffSquare} as the illustrated sequence develops. {tacticalDetail}
- `v5.delivery.tactical-connection.enthusiastic.p4-010` · `primary` · **unapproved**: The move to follow in this continuation is {payoffMove}. {tacticalDetail}

### analytical

- `v5.delivery.tactical-connection.analytical.001` · `primary` · **unapproved**: {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.002` · `primary` · **unapproved**: The chess explanation: {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.003` · `primary` · **unapproved**: The connection is this: {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.004` · `primary` · **unapproved**: The relevant tactical fact: {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.005` · `primary` · **unapproved**: Consider the linked sequence. {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.p4-001` · `primary` · **unapproved**: The relevant tactical sequence: {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.p4-002` · `primary` · **unapproved**: Focus on the change in the board and the resulting reply: {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.p4-003` · `primary` · **unapproved**: Assess the relationship in the following sequence: {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.p4-004` · `primary` · **unapproved**: Revisit {priorMove} for the origin of the connection. {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.p4-005` · `primary` · **unapproved**: The connection to the earlier move {priorMove} explains the present event: {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.p4-006` · `primary` · **unapproved**: The illustrated branch, not all possible replies, is the scope of this explanation. {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.p4-007` · `primary` · **unapproved**: The consequence must be assessed within the specified reply sequence. {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.p4-008` · `primary` · **unapproved**: The consequence square {payoffSquare} is relevant to the following illustrated mechanism: {tacticalDetail}
- `v5.delivery.tactical-connection.analytical.p4-009` · `primary` · **unapproved**: For the illustrated consequence at {payoffMove}, the relevant mechanism is: {tacticalDetail}

### uninterested

- `v5.delivery.tactical-connection.uninterested.001` · `primary` · **unapproved**: The link: {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.002` · `primary` · **unapproved**: Here's the tactic. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.003` · `primary` · **unapproved**: Note the follow-up: {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.004` · `primary` · **unapproved**: {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.005` · `primary` · **unapproved**: The line: {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.p4-001` · `primary` · **unapproved**: Here's why. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.p4-002` · `primary` · **unapproved**: The important part: {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.p4-003` · `primary` · **unapproved**: Follow the line. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.p4-004` · `primary` · **unapproved**: From {priorMove}: {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.p4-005` · `primary` · **unapproved**: See {priorMove}. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.p4-006` · `primary` · **unapproved**: One branch. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.p4-007` · `primary` · **unapproved**: Calculate the full line. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.p4-008` · `primary` · **unapproved**: Watch {payoffSquare}. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested.p4-009` · `primary` · **unapproved**: Look for {payoffMove}. {tacticalDetail}

### uninterested-but-interested

- `v5.delivery.tactical-connection.uninterested-but-interested.001` · `primary` · **unapproved**: Now this is worth following. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.002` · `primary` · **unapproved**: There's more to this than the first move suggests. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.003` · `primary` · **unapproved**: The first move is not the whole explanation. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.004` · `primary` · **unapproved**: Here is the interesting bit: {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.005` · `primary` · **unapproved**: I think this deserves a closer look. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.p4-001` · `primary` · **unapproved**: There is a reason to look beyond the first move. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.p4-002` · `primary` · **unapproved**: The first move doesn't tell the whole story. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.p4-003` · `primary` · **unapproved**: Rather more interesting than the notation alone suggests. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.p4-004` · `primary` · **unapproved**: The move earns an explanation rather than another reaction. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.p4-005` · `primary` · **unapproved**: We have unfinished business from {priorMove}. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.p4-006` · `primary` · **unapproved**: The move {priorMove} rather deserves a second look now. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.p4-007` · `primary` · **unapproved**: There is a catch, and it belongs to this line. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.p4-008` · `primary` · **unapproved**: Best not to stop the calculation halfway through this one. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.p4-009` · `primary` · **unapproved**: The action on {payoffSquare} deserves a closer look. {tacticalDetail}
- `v5.delivery.tactical-connection.uninterested-but-interested.p4-010` · `primary` · **unapproved**: The interesting part of this line includes {payoffMove}. {tacticalDetail}

## delivery.alternative-line (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {best}.

### enthusiastic

- `v5.delivery.alternative-line.enthusiastic.001` · `comparison` · **unapproved**: Have a look at {best} from this same position; compare what changes.
- `v5.delivery.alternative-line.enthusiastic.002` · `comparison` · **unapproved**: Another line to study starts with {best}.
- `v5.delivery.alternative-line.enthusiastic.003` · `comparison` · **unapproved**: Try examining {best} before returning to the recorded move.
- `v5.delivery.alternative-line.enthusiastic.004` · `comparison` · **unapproved**: Try {best} from the same position and see how the continuation differs.
- `v5.delivery.alternative-line.enthusiastic.005` · `comparison` · **unapproved**: Take a closer look at {best}; the rest of that line may help explain the difference.
- `v5.delivery.alternative-line.enthusiastic.p4-001` · `comparison` · **unapproved**: Try {best} from the same position and compare the resulting threats, rather than memorising just the notation.
- `v5.delivery.alternative-line.enthusiastic.p4-002` · `comparison` · **unapproved**: With {best}, replay a few legal replies to see why the alternative is relevant.

### analytical

- `v5.delivery.alternative-line.analytical.001` · `comparison` · **unapproved**: The same-root alternative begins with {best}.
- `v5.delivery.alternative-line.analytical.002` · `comparison` · **unapproved**: Compare the recorded move with the supported candidate {best}.
- `v5.delivery.alternative-line.analytical.003` · `comparison` · **unapproved**: The alternative continuation to inspect is initiated by {best}.
- `v5.delivery.alternative-line.analytical.004` · `comparison` · **unapproved**: Compare the alternative beginning with {best} from the original decision point.
- `v5.delivery.alternative-line.analytical.005` · `comparison` · **unapproved**: {best} is the alternative to examine; its precise benefit requires line evidence.
- `v5.delivery.alternative-line.analytical.p4-001` · `comparison` · **unapproved**: Examine the legal continuation after {best} to understand the engine-supported alternative.
- `v5.delivery.alternative-line.analytical.p4-002` · `comparison` · **unapproved**: Compare the consequences of {best} from the original root; do not infer forced replies.

### uninterested

- `v5.delivery.alternative-line.uninterested.001` · `comparison` · **unapproved**: Try {best}.
- `v5.delivery.alternative-line.uninterested.002` · `comparison` · **unapproved**: Alternative: {best}.
- `v5.delivery.alternative-line.uninterested.003` · `comparison` · **unapproved**: Compare {best}.
- `v5.delivery.alternative-line.uninterested.004` · `comparison` · **unapproved**: Try {best} instead.
- `v5.delivery.alternative-line.uninterested.p4-001` · `comparison` · **unapproved**: Review {best}.

### uninterested-but-interested

- `v5.delivery.alternative-line.uninterested-but-interested.001` · `comparison` · **unapproved**: There's another route to investigate: {best}.
- `v5.delivery.alternative-line.uninterested-but-interested.002` · `comparison` · **unapproved**: {best} is worth a look before we close the case.
- `v5.delivery.alternative-line.uninterested-but-interested.003` · `comparison` · **unapproved**: Put {best} on the board in the variation, not in the game record.
- `v5.delivery.alternative-line.uninterested-but-interested.004` · `comparison` · **unapproved**: There is another route available, starting with {best}.
- `v5.delivery.alternative-line.uninterested-but-interested.005` · `comparison` · **unapproved**: Before we move on, there is the small matter of {best}.
- `v5.delivery.alternative-line.uninterested-but-interested.p4-001` · `comparison` · **unapproved**: The alternative {best} deserves a look beyond its place in the analysis.
- `v5.delivery.alternative-line.uninterested-but-interested.p4-002` · `comparison` · **unapproved**: There is more to {best} than the recommendation. Follow a reply.

## delivery.ending-close (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.delivery.ending-close.enthusiastic.001` · `closing` · **unapproved**: The game ends at {move}. The recorded finish is the one to use.
- `v5.delivery.ending-close.enthusiastic.002` · `closing` · **unapproved**: That concludes the recorded play with {move}; a good time to review the key decisions.
- `v5.delivery.ending-close.enthusiastic.003` · `closing` · **unapproved**: {move} is the final recorded move. Look at the identified ending for the result.
- `v5.delivery.ending-close.enthusiastic.004` · `closing` · **unapproved**: That brings the recorded moves to an end at {move}; the reason for the finish depends on the ending evidence.
- `v5.delivery.ending-close.enthusiastic.005` · `closing` · **unapproved**: We reach the end of the recorded sequence with {move}.

### analytical

- `v5.delivery.ending-close.analytical.001` · `closing` · **unapproved**: {move} is the final recorded move; the termination evidence determines the finish.
- `v5.delivery.ending-close.analytical.002` · `closing` · **unapproved**: The recorded move sequence concludes with {move}.
- `v5.delivery.ending-close.analytical.003` · `closing` · **unapproved**: The game record ends after {move}; the result is established separately.
- `v5.delivery.ending-close.analytical.004` · `closing` · **unapproved**: The final recorded move is {move}, distinct from the documented termination.
- `v5.delivery.ending-close.analytical.005` · `closing` · **unapproved**: No further recorded move follows {move}.

### uninterested

- `v5.delivery.ending-close.uninterested.001` · `closing` · **unapproved**: Last move: {move}.
- `v5.delivery.ending-close.uninterested.002` · `closing` · **unapproved**: The record ends at {move}.
- `v5.delivery.ending-close.uninterested.003` · `closing` · **unapproved**: Finished at {move}, according to the record.
- `v5.delivery.ending-close.uninterested.004` · `closing` · **unapproved**: Record ends at {move}.

### uninterested-but-interested

- `v5.delivery.ending-close.uninterested-but-interested.001` · `closing` · **unapproved**: {move} is the last entry in the move list. The ending has its own evidence.
- `v5.delivery.ending-close.uninterested-but-interested.002` · `closing` · **unapproved**: And the recorded chess stops at {move}. No bonus moves required.
- `v5.delivery.ending-close.uninterested-but-interested.003` · `closing` · **unapproved**: That's the end of the move list with {move}; the result belongs to the record.
- `v5.delivery.ending-close.uninterested-but-interested.004` · `closing` · **unapproved**: The move list stops at {move}. It need not tell us why.
- `v5.delivery.ending-close.uninterested-but-interested.005` · `closing` · **unapproved**: And that is as far as the record takes us: {move}.

## delivery.contextual-reaction (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.delivery.contextual-reaction.enthusiastic.001` · `reaction` · **unapproved**: {move}. A moment to look at the resulting position before going on.
- `v5.delivery.contextual-reaction.enthusiastic.002` · `reaction` · **unapproved**: After {move}, check what has changed in the position.
- `v5.delivery.contextual-reaction.enthusiastic.003` · `reaction` · **unapproved**: After {move}, keep the next decision in mind.
- `v5.delivery.contextual-reaction.enthusiastic.004` · `reaction` · **unapproved**: Take another look at the position after {move} before choosing the next idea.
- `v5.delivery.contextual-reaction.enthusiastic.005` · `reaction` · **unapproved**: A moment to take stock after {move}; the position will tell us more than a generic verdict.
- `v5.delivery.contextual-reaction.enthusiastic.p4-001` · `reaction` · **unapproved**: After {move}, try identifying the most important change in the position before moving on.
- `v5.delivery.contextual-reaction.enthusiastic.p4-002` · `reaction` · **unapproved**: With {move} on the board, look at the opposing side's options next.

### analytical

- `v5.delivery.contextual-reaction.analytical.001` · `reaction` · **unapproved**: The position after {move} is the relevant context for the next comparison.
- `v5.delivery.contextual-reaction.analytical.002` · `reaction` · **unapproved**: Review the board following {move} before assigning a strategic explanation.
- `v5.delivery.contextual-reaction.analytical.003` · `reaction` · **unapproved**: Review the new position after {move} before judging the next decision.
- `v5.delivery.contextual-reaction.analytical.004` · `reaction` · **unapproved**: Consider the resulting position after {move}.
- `v5.delivery.contextual-reaction.analytical.005` · `reaction` · **unapproved**: The next assessment should start from the board after {move}.
- `v5.delivery.contextual-reaction.analytical.p4-001` · `reaction` · **unapproved**: Review the changes in piece activity following {move}.
- `v5.delivery.contextual-reaction.analytical.p4-002` · `reaction` · **unapproved**: The legal replies following {move} provide the next decision point.

### uninterested

- `v5.delivery.contextual-reaction.uninterested.001` · `reaction` · **unapproved**: {move}. Right.
- `v5.delivery.contextual-reaction.uninterested.002` · `reaction` · **unapproved**: {move}. Carry on.
- `v5.delivery.contextual-reaction.uninterested.003` · `reaction` · **unapproved**: After {move}, next position.
- `v5.delivery.contextual-reaction.uninterested.004` · `reaction` · **unapproved**: After {move}, carry on.
- `v5.delivery.contextual-reaction.uninterested.005` · `reaction` · **unapproved**: Review after {move}.
- `v5.delivery.contextual-reaction.uninterested.p4-001` · `reaction` · **unapproved**: {move}. Take stock.
- `v5.delivery.contextual-reaction.uninterested.p4-002` · `reaction` · **unapproved**: Replies to {move}.

### uninterested-but-interested

- `v5.delivery.contextual-reaction.uninterested-but-interested.001` · `reaction` · **unapproved**: {move}. The game continues its business.
- `v5.delivery.contextual-reaction.uninterested-but-interested.002` · `reaction` · **unapproved**: Right, {move}. I'm reserving the dramatic commentary for a more eventful turn.
- `v5.delivery.contextual-reaction.uninterested-but-interested.003` · `reaction` · **unapproved**: {move}. On to the next decision.
- `v5.delivery.contextual-reaction.uninterested-but-interested.004` · `reaction` · **unapproved**: The board after {move} is the next thing to worry about.
- `v5.delivery.contextual-reaction.uninterested-but-interested.005` · `reaction` · **unapproved**: No speech required for {move}; the board is still available for inspection.
- `v5.delivery.contextual-reaction.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: The board has changed with {move}. That is where the next question starts.
- `v5.delivery.contextual-reaction.uninterested-but-interested.p4-002` · `reaction` · **unapproved**: The next move after {move} is the other side's problem to solve.

## delivery.optional-humour (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.delivery.optional-humour.enthusiastic.001` · `reaction` · **unapproved**: {move}. Not every turn needs its own lecture.
- `v5.delivery.optional-humour.enthusiastic.002` · `reaction` · **unapproved**: {move}. A brief interlude before the next decision.
- `v5.delivery.optional-humour.enthusiastic.003` · `reaction` · **unapproved**: We'll let {move} go by without a trumpet fanfare.
- `v5.delivery.optional-humour.enthusiastic.004` · `reaction` · **unapproved**: On we go from {move}; let's see what the position brings.
- `v5.delivery.optional-humour.enthusiastic.005` · `reaction` · **unapproved**: After {move}, there is still plenty to discover in the game.

### analytical

- `v5.delivery.optional-humour.analytical.001` · `reaction` · **unapproved**: {move}. No additional interpretation is necessary here.
- `v5.delivery.optional-humour.analytical.002` · `reaction` · **unapproved**: Continue from the position after {move}.
- `v5.delivery.optional-humour.analytical.003` · `reaction` · **unapproved**: The current move is {move}; no further claim is warranted.
- `v5.delivery.optional-humour.analytical.004` · `reaction` · **unapproved**: Continue the review after {move}.
- `v5.delivery.optional-humour.analytical.005` · `reaction` · **unapproved**: The next position follows {move}.

### uninterested

- `v5.delivery.optional-humour.uninterested.001` · `reaction` · **unapproved**: {move}. Fine.
- `v5.delivery.optional-humour.uninterested.002` · `reaction` · **unapproved**: {move}. No speech.
- `v5.delivery.optional-humour.uninterested.003` · `reaction` · **unapproved**: {move}. Next.
- `v5.delivery.optional-humour.uninterested.004` · `reaction` · **unapproved**: Continue after {move}.

### uninterested-but-interested

- `v5.delivery.optional-humour.uninterested-but-interested.001` · `reaction` · **unapproved**: {move}. I have elected not to convene a press conference.
- `v5.delivery.optional-humour.uninterested-but-interested.002` · `reaction` · **unapproved**: {move}. The commentary department is operating on reduced hours.
- `v5.delivery.optional-humour.uninterested-but-interested.003` · `reaction` · **unapproved**: {move}. I shall save the exclamation marks for something that needs them.
- `v5.delivery.optional-humour.uninterested-but-interested.004` · `reaction` · **unapproved**: I have no particularly grand announcement to make about {move}.
- `v5.delivery.optional-humour.uninterested-but-interested.005` · `reaction` · **unapproved**: {move}. Not every turn requires a commentary panel discussion.

## delivery.role-aware-actor (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## delivery.coaching-absence (legacy)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.enter (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.variation.enter.enthusiastic.001` · `primary` · **unapproved**: Great, let's explore a separate line! The recorded game stays exactly as it was.
- `v5.variation.enter.enthusiastic.002` · `primary` · **unapproved**: Try a move here and see what the analysis reveals in this temporary branch.
- `v5.variation.enter.enthusiastic.003` · `primary` · **unapproved**: This is your chance to experiment with the position without changing the original review.
- `v5.variation.enter.enthusiastic.004` · `primary` · **unapproved**: You're in a temporary variation now. Try an idea without changing the game you reviewed.
- `v5.variation.enter.enthusiastic.005` · `continuation` · **unapproved**: From here, play either colour to explore how the idea might develop.
- `v5.variation.enter.enthusiastic.006` · `reaction` · **unapproved**: Time to explore! The original review will still be there.

### analytical

- `v5.variation.enter.analytical.001` · `primary` · **unapproved**: A temporary variation is active; subsequent moves belong to this branch.
- `v5.variation.enter.analytical.002` · `primary` · **unapproved**: Explore legal continuations independently of the recorded game.
- `v5.variation.enter.analytical.003` · `primary` · **unapproved**: The original review is retained while this experimental position is analysed.
- `v5.variation.enter.analytical.004` · `primary` · **unapproved**: The board is now in a temporary analysis branch; the original game is retained.
- `v5.variation.enter.analytical.005` · `continuation` · **unapproved**: Both sides can be played in this branch; new moves are experimental, not original game moves.
- `v5.variation.enter.analytical.006` · `reaction` · **unapproved**: Temporary exploration is independent of the saved review.

### uninterested

- `v5.variation.enter.uninterested.001` · `primary` · **unapproved**: Variation mode.
- `v5.variation.enter.uninterested.002` · `primary` · **unapproved**: Separate line. Original stays put.
- `v5.variation.enter.uninterested.003` · `primary` · **unapproved**: Try a move here.
- `v5.variation.enter.uninterested.004` · `continuation` · **unapproved**: Try either colour.
- `v5.variation.enter.uninterested.005` · `reaction` · **unapproved**: Explore away.

### uninterested-but-interested

- `v5.variation.enter.uninterested-but-interested.001` · `primary` · **unapproved**: An alternate timeline, with the original safely out of the way.
- `v5.variation.enter.uninterested-but-interested.002` · `primary` · **unapproved**: Go ahead, make this position somebody else's problem. The recorded game stays unchanged.
- `v5.variation.enter.uninterested-but-interested.003` · `primary` · **unapproved**: Experimental chess department is open. Nothing here rewrites the game.
- `v5.variation.enter.uninterested-but-interested.004` · `primary` · **unapproved**: A little alternate history, with the original safely left alone.
- `v5.variation.enter.uninterested-but-interested.005` · `continuation` · **unapproved**: Both sides are available for experimentation. No historical revision required.
- `v5.variation.enter.uninterested-but-interested.006` · `reaction` · **unapproved**: The game has acquired a small side project.

## variation.retry-original (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.variation.retry-original.enthusiastic.001` · `primary` · **unapproved**: Here's the position before the recorded move. Try another idea and compare it when the evidence is ready.
- `v5.variation.retry-original.enthusiastic.002` · `primary` · **unapproved**: You can replay this moment with a different legal move, without altering the original game.
- `v5.variation.retry-original.enthusiastic.003` · `primary` · **unapproved**: Back to the decision point! Explore an alternative from the same position.
- `v5.variation.retry-original.enthusiastic.004` · `primary` · **unapproved**: Try the decision again from just before the original move.
- `v5.variation.retry-original.enthusiastic.005` · `continuation` · **unapproved**: Look for a different move here, or replay the original to examine it more closely.
- `v5.variation.retry-original.enthusiastic.006` · `reaction` · **unapproved**: Here's another chance to investigate the position, with no change to the original result.

### analytical

- `v5.variation.retry-original.analytical.001` · `primary` · **unapproved**: The retry begins before the selected recorded move.
- `v5.variation.retry-original.analytical.002` · `primary` · **unapproved**: The original move's starting position is restored for a temporary replay.
- `v5.variation.retry-original.analytical.003` · `primary` · **unapproved**: This branch shares the original decision point; comparison still requires comparable analysis.
- `v5.variation.retry-original.analytical.004` · `primary` · **unapproved**: This retry restores the original decision position, before its recorded move.
- `v5.variation.retry-original.analytical.005` · `continuation` · **unapproved**: The replay can begin with the recorded choice or a different legal candidate from this position.
- `v5.variation.retry-original.analytical.006` · `reaction` · **unapproved**: Any retry remains separate from the original game analysis.

### uninterested

- `v5.variation.retry-original.uninterested.001` · `primary` · **unapproved**: Retry from before the move.
- `v5.variation.retry-original.uninterested.002` · `primary` · **unapproved**: Same decision point.
- `v5.variation.retry-original.uninterested.003` · `primary` · **unapproved**: Original move not changed.
- `v5.variation.retry-original.uninterested.004` · `continuation` · **unapproved**: Try the original or another move.
- `v5.variation.retry-original.uninterested.005` · `reaction` · **unapproved**: Try again.

### uninterested-but-interested

- `v5.variation.retry-original.uninterested-but-interested.001` · `primary` · **unapproved**: Back to the fork in the road. Try the other direction.
- `v5.variation.retry-original.uninterested-but-interested.002` · `primary` · **unapproved**: A second draft of the move, not a rewrite of history.
- `v5.variation.retry-original.uninterested-but-interested.003` · `primary` · **unapproved**: Same board before the decision. Different move, perhaps?
- `v5.variation.retry-original.uninterested-but-interested.004` · `primary` · **unapproved**: A second attempt at the same decision, without rewriting the first.
- `v5.variation.retry-original.uninterested-but-interested.005` · `continuation` · **unapproved**: You can repeat history or see what else it could have done.
- `v5.variation.retry-original.uninterested-but-interested.006` · `reaction` · **unapproved**: The original decision is not being erased. Merely interrogated.

## variation.continue-board (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.variation.continue-board.enthusiastic.001` · `primary` · **unapproved**: Start from the position you can see and explore what happens next!
- `v5.variation.continue-board.enthusiastic.002` · `primary` · **unapproved**: This branch continues from the displayed board. Try a legal continuation.
- `v5.variation.continue-board.enthusiastic.003` · `primary` · **unapproved**: Follow the current position wherever the next moves take it; the recorded game stays separate.
- `v5.variation.continue-board.enthusiastic.004` · `primary` · **unapproved**: Keep exploring from the position you can see; this continues the temporary line.
- `v5.variation.continue-board.enthusiastic.005` · `continuation` · **unapproved**: Play the next move for either colour and see what the position offers.
- `v5.variation.continue-board.enthusiastic.006` · `continuation` · **unapproved**: After {move}, we can keep exploring this variation from the resulting board.
- `v5.variation.continue-board.enthusiastic.p4-001` · `continuation` · **unapproved**: From the board as it stands, try the next move and see what changes. The original game remains available separately.
- `v5.variation.continue-board.enthusiastic.p4-002` · `primary` · **unapproved**: In this variation, look at the new tactical detail: {tacticalDetail}

### analytical

- `v5.variation.continue-board.analytical.001` · `primary` · **unapproved**: The continuation starts from the displayed board position.
- `v5.variation.continue-board.analytical.002` · `primary` · **unapproved**: Subsequent moves extend this temporary line from the visible position.
- `v5.variation.continue-board.analytical.003` · `primary` · **unapproved**: Use this position as the root of the continuation; do not attribute its new moves to the recorded game.
- `v5.variation.continue-board.analytical.004` · `primary` · **unapproved**: The current visible board is the starting point for the new continuation.
- `v5.variation.continue-board.analytical.005` · `continuation` · **unapproved**: Subsequent user moves extend the current branch, not the recorded PGN.
- `v5.variation.continue-board.analytical.006` · `continuation` · **unapproved**: {move} is part of the temporary continuation; further play remains in that branch.
- `v5.variation.continue-board.analytical.p4-001` · `continuation` · **unapproved**: Continue from the visible position; the following moves belong to the temporary branch.
- `v5.variation.continue-board.analytical.p4-002` · `primary` · **unapproved**: The relevant tactical fact in the current experiment: {tacticalDetail}

### uninterested

- `v5.variation.continue-board.uninterested.001` · `primary` · **unapproved**: Continue from this board.
- `v5.variation.continue-board.uninterested.002` · `primary` · **unapproved**: New moves go into the variation.
- `v5.variation.continue-board.uninterested.003` · `primary` · **unapproved**: Current position. Your next move.
- `v5.variation.continue-board.uninterested.004` · `primary` · **unapproved**: Continue from here.
- `v5.variation.continue-board.uninterested.005` · `continuation` · **unapproved**: Your next experimental move.
- `v5.variation.continue-board.uninterested.006` · `continuation` · **unapproved**: Continue after {move}.
- `v5.variation.continue-board.uninterested.p4-001` · `primary` · **unapproved**: In this line: {tacticalDetail}

### uninterested-but-interested

- `v5.variation.continue-board.uninterested-but-interested.001` · `primary` · **unapproved**: The displayed board is the launchpad. Off we go, separately from the original.
- `v5.variation.continue-board.uninterested-but-interested.002` · `primary` · **unapproved**: Continue here. No need to edit the historical record.
- `v5.variation.continue-board.uninterested-but-interested.003` · `primary` · **unapproved**: This is the board we're working with now, not an invitation to rewrite the game.
- `v5.variation.continue-board.uninterested-but-interested.004` · `primary` · **unapproved**: No need to go back to the beginning. Carry on from this board.
- `v5.variation.continue-board.uninterested-but-interested.005` · `continuation` · **unapproved**: The position awaits its next hypothetical development.
- `v5.variation.continue-board.uninterested-but-interested.006` · `continuation` · **unapproved**: There is more alternate history available after {move}.
- `v5.variation.continue-board.uninterested-but-interested.p4-001` · `continuation` · **unapproved**: This is the visible board's next chapter, not a rewrite of the game.
- `v5.variation.continue-board.uninterested-but-interested.p4-002` · `primary` · **unapproved**: The experiment has something of its own to explain. {tacticalDetail}

## variation.from-engine-demonstration (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.variation.from-engine-demonstration.enthusiastic.001` · `primary` · **unapproved**: You've reached an illustrated engine position; now you can explore your own continuation from it.
- `v5.variation.from-engine-demonstration.enthusiastic.002` · `primary` · **unapproved**: The engine's example is the starting point, not a compulsory script. Try a legal move from here.
- `v5.variation.from-engine-demonstration.enthusiastic.003` · `primary` · **unapproved**: Let's see what happens when you extend this demonstrated line yourself.
- `v5.variation.from-engine-demonstration.enthusiastic.004` · `primary` · **unapproved**: We've reached the displayed position through an engine example. Now you can explore your own continuation.
- `v5.variation.from-engine-demonstration.enthusiastic.005` · `continuation` · **unapproved**: Try a different reply from here; the preceding engine moves were an example, not what happened in the game.
- `v5.variation.from-engine-demonstration.enthusiastic.006` · `reaction` · **unapproved**: A useful way to see what happens beyond the engine's example.
- `v5.variation.from-engine-demonstration.enthusiastic.p4-001` · `continuation` · **unapproved**: The illustrated line is now a starting point for your own exploration; try a legal move and see how the position changes.
- `v5.variation.from-engine-demonstration.enthusiastic.p4-002` · `primary` · **unapproved**: The board has reached the demonstrated position. From here you can test an alternative instead of assuming the rest of the line is forced.

### analytical

- `v5.variation.from-engine-demonstration.analytical.001` · `primary` · **unapproved**: The temporary branch includes the engine demonstration's applicable prefix.
- `v5.variation.from-engine-demonstration.analytical.002` · `primary` · **unapproved**: The displayed engine line supplies the starting position for further user-entered moves.
- `v5.variation.from-engine-demonstration.analytical.003` · `primary` · **unapproved**: Treat the preceding example as an engine illustration, not as recorded play or a forced sequence.
- `v5.variation.from-engine-demonstration.analytical.004` · `primary` · **unapproved**: The engine line provides the prefix of this branch; subsequent user moves are a separate experimental continuation.
- `v5.variation.from-engine-demonstration.analytical.005` · `continuation` · **unapproved**: User play starts from the displayed engine-line position, without changing the earlier illustration or original record.
- `v5.variation.from-engine-demonstration.analytical.006` · `reaction` · **unapproved**: The engine demonstration is not a claim that all its moves are forced.
- `v5.variation.from-engine-demonstration.analytical.p4-001` · `continuation` · **unapproved**: The current branch continues from the engine demonstration. Subsequent user moves are experimental, not part of the illustrated search line.
- `v5.variation.from-engine-demonstration.analytical.p4-002` · `primary` · **unapproved**: The demonstrated moves lead to this position, but the next move can be a different legal continuation.

### uninterested

- `v5.variation.from-engine-demonstration.uninterested.001` · `primary` · **unapproved**: Continue from the engine example.
- `v5.variation.from-engine-demonstration.uninterested.002` · `primary` · **unapproved**: Engine prefix retained. Your move next.
- `v5.variation.from-engine-demonstration.uninterested.003` · `primary` · **unapproved**: Illustrated line, then your continuation.
- `v5.variation.from-engine-demonstration.uninterested.004` · `primary` · **unapproved**: Engine example, then your moves.
- `v5.variation.from-engine-demonstration.uninterested.005` · `continuation` · **unapproved**: Continue the example.
- `v5.variation.from-engine-demonstration.uninterested.006` · `reaction` · **unapproved**: Example, not compulsory.
- `v5.variation.from-engine-demonstration.uninterested.p4-001` · `continuation` · **unapproved**: Continue from the demonstration.
- `v5.variation.from-engine-demonstration.uninterested.p4-002` · `primary` · **unapproved**: New branch from here.

### uninterested-but-interested

- `v5.variation.from-engine-demonstration.uninterested-but-interested.001` · `primary` · **unapproved**: The engine provided the opening act of this little experiment. The next move is yours.
- `v5.variation.from-engine-demonstration.uninterested-but-interested.002` · `primary` · **unapproved**: Stockfish has handed over the board from its example line. No obligation to follow the script.
- `v5.variation.from-engine-demonstration.uninterested-but-interested.003` · `primary` · **unapproved**: The example got us here; the rest is your experiment.
- `v5.variation.from-engine-demonstration.uninterested-but-interested.004` · `primary` · **unapproved**: The engine has supplied the opening act. The rest is up for exploration.
- `v5.variation.from-engine-demonstration.uninterested-but-interested.005` · `continuation` · **unapproved**: The engine has made a suggestion, not issued a binding instruction.
- `v5.variation.from-engine-demonstration.uninterested-but-interested.006` · `reaction` · **unapproved**: The suggested line is not a script everyone has signed.
- `v5.variation.from-engine-demonstration.uninterested-but-interested.p4-001` · `continuation` · **unapproved**: The engine supplied the starting line. The next chapter is an experiment.
- `v5.variation.from-engine-demonstration.uninterested-but-interested.p4-002` · `primary` · **unapproved**: The demonstration is a route to this board, not a contract for the next move.

## variation.stronger (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {originalMove}.

### enthusiastic

- `v5.variation.stronger.enthusiastic.001` · `comparison` · **unapproved**: Nice improvement! At this depth, your {variantMove} is stronger than the recorded {originalMove}.
- `v5.variation.stronger.enthusiastic.002` · `comparison` · **unapproved**: This alternative is stronger than {originalMove} at the same depth. Follow the line to see why.
- `v5.variation.stronger.enthusiastic.003` · `comparison` · **unapproved**: This is a stronger option than {originalMove} in the current comparison. Have a look at what changes in the line.
- `v5.variation.stronger.enthusiastic.004` · `comparison` · **unapproved**: Nice improvement! In this analysis, {variantMove} gives better prospects than the game's {originalMove}.
- `v5.variation.stronger.enthusiastic.005` · `comparison` · **unapproved**: The original move was {originalMove}; this alternative comes out ahead in the comparison.
- `v5.variation.stronger.enthusiastic.006` · `comparison` · **unapproved**: That alternative is worth studying: the review finds a meaningful improvement on {originalMove}.
- `v5.variation.stronger.enthusiastic.p4-001` · `comparison` · **unapproved**: Compare the alternatives from the same decision point: the new {variantMove} offers better prospects than {originalMove} in this analysis.
- `v5.variation.stronger.enthusiastic.p4-002` · `comparison` · **unapproved**: This is a useful reason to explore a variation: the search finds a meaningful improvement on {originalMove}, not merely a different move.

### analytical

- `v5.variation.stronger.analytical.001` · `comparison` · **unapproved**: At this depth, the analysis favours {variantMove} over the recorded {originalMove}.
- `v5.variation.stronger.analytical.002` · `comparison` · **unapproved**: In the current analysis, the alternative is stronger than {originalMove}.
- `v5.variation.stronger.analytical.003` · `comparison` · **unapproved**: From the same position and at the same depth, this move improves on {originalMove}.
- `v5.variation.stronger.analytical.004` · `comparison` · **unapproved**: Compared from the same decision point, {variantMove} improves on {originalMove} in the current analysis.
- `v5.variation.stronger.analytical.005` · `comparison` · **unapproved**: The current comparison supports an improvement over the recorded choice {originalMove}.
- `v5.variation.stronger.analytical.006` · `comparison` · **unapproved**: The comparison favours this candidate over {originalMove}; the reason requires its own line evidence.
- `v5.variation.stronger.analytical.p4-001` · `comparison` · **unapproved**: The experimental {variantMove} gives the mover a better assessed position than the original {originalMove}.
- `v5.variation.stronger.analytical.p4-002` · `comparison` · **unapproved**: The difference from {originalMove} is a supported improvement, although it does not establish a unique best move.

### uninterested

- `v5.variation.stronger.uninterested.001` · `comparison` · **unapproved**: Stronger than {originalMove} at this depth.
- `v5.variation.stronger.uninterested.002` · `comparison` · **unapproved**: {variantMove} improves on {originalMove} in this comparison.
- `v5.variation.stronger.uninterested.003` · `comparison` · **unapproved**: This comparison favours the alternative to {originalMove}.
- `v5.variation.stronger.uninterested.004` · `comparison` · **unapproved**: {variantMove} improves on {originalMove}.
- `v5.variation.stronger.uninterested.005` · `comparison` · **unapproved**: Better than {originalMove}.
- `v5.variation.stronger.uninterested.006` · `comparison` · **unapproved**: Improvement on {originalMove}.
- `v5.variation.stronger.uninterested.p4-001` · `comparison` · **unapproved**: {variantMove} fares better than {originalMove}.
- `v5.variation.stronger.uninterested.p4-002` · `comparison` · **unapproved**: Meaningful improvement on {originalMove}.

### uninterested-but-interested

- `v5.variation.stronger.uninterested-but-interested.001` · `comparison` · **unapproved**: Well, the experimental branch has found an upgrade on {originalMove} in this search.
- `v5.variation.stronger.uninterested-but-interested.002` · `comparison` · **unapproved**: The search favours {variantMove} over {originalMove} at the same depth.
- `v5.variation.stronger.uninterested-but-interested.003` · `comparison` · **unapproved**: The alternative has made a better case than {originalMove} in the comparison. Worth a look.
- `v5.variation.stronger.uninterested-but-interested.004` · `comparison` · **unapproved**: The alternate version with {variantMove} has rather more to recommend it than {originalMove}.
- `v5.variation.stronger.uninterested-but-interested.005` · `comparison` · **unapproved**: History chose {originalMove}. This version looks better.
- `v5.variation.stronger.uninterested-but-interested.006` · `comparison` · **unapproved**: An improvement on {originalMove}. A nice reason to experiment.
- `v5.variation.stronger.uninterested-but-interested.p4-001` · `comparison` · **unapproved**: History's {originalMove} is not the stronger version of this decision; the experiment favours {variantMove}.
- `v5.variation.stronger.uninterested-but-interested.p4-002` · `comparison` · **unapproved**: An alternative to {originalMove} that actually improves the position. The detour was worth something.

## variation.near-equivalent (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: {originalMove}.

### enthusiastic

- `v5.variation.near-equivalent.enthusiastic.001` · `comparison` · **unapproved**: Both options are close at this depth! Try comparing the ideas behind this move and {originalMove}.
- `v5.variation.near-equivalent.enthusiastic.002` · `comparison` · **unapproved**: The analysis puts {variantMove} and {originalMove} close together. There may be different ways to handle the position.
- `v5.variation.near-equivalent.enthusiastic.003` · `comparison` · **unapproved**: Your alternative is close to {originalMove} in this comparison; explore how the continuations differ.
- `v5.variation.near-equivalent.enthusiastic.004` · `comparison` · **unapproved**: Both {variantMove} and the original {originalMove} hold up similarly in the current analysis.
- `v5.variation.near-equivalent.enthusiastic.005` · `comparison` · **unapproved**: This gives you another reasonable option to compare with {originalMove}, rather than an obvious improvement.
- `v5.variation.near-equivalent.enthusiastic.006` · `comparison` · **unapproved**: A different choice from {originalMove}, with very similar prospects in this comparison.
- `v5.variation.near-equivalent.enthusiastic.p4-001` · `comparison` · **unapproved**: Both the original {originalMove} and the experimental {variantMove} deserve a look. The search sees little difference in their value.
- `v5.variation.near-equivalent.enthusiastic.p4-002` · `comparison` · **unapproved**: The alternative to {originalMove} may lead to a different kind of position without a meaningful change in the assessed prospects.

### analytical

- `v5.variation.near-equivalent.analytical.001` · `comparison` · **unapproved**: {variantMove} and {originalMove} are near-equivalent at the matched depth.
- `v5.variation.near-equivalent.analytical.002` · `comparison` · **unapproved**: The comparison finds little separation between this move and {originalMove}.
- `v5.variation.near-equivalent.analytical.003` · `comparison` · **unapproved**: At the current depth, the alternative is close to {originalMove}; identical outcomes are not established.
- `v5.variation.near-equivalent.analytical.004` · `comparison` · **unapproved**: There is little difference in evaluated quality between {variantMove} and {originalMove} at this depth.
- `v5.variation.near-equivalent.analytical.005` · `comparison` · **unapproved**: The analysis does not establish a meaningful quality gap from {originalMove}.
- `v5.variation.near-equivalent.analytical.006` · `comparison` · **unapproved**: The current comparison places this alternative near the recorded {originalMove}; the continuations may differ.
- `v5.variation.near-equivalent.analytical.p4-001` · `comparison` · **unapproved**: At the compared depth, {variantMove} and {originalMove} have approximately equivalent assessments.
- `v5.variation.near-equivalent.analytical.p4-002` · `comparison` · **unapproved**: The near-equivalent comparison with {originalMove} does not imply identical continuations or tactical details.

### uninterested

- `v5.variation.near-equivalent.uninterested.001` · `comparison` · **unapproved**: Close to {originalMove} at this depth.
- `v5.variation.near-equivalent.uninterested.002` · `comparison` · **unapproved**: {variantMove} and {originalMove}: near-equivalent here.
- `v5.variation.near-equivalent.uninterested.003` · `comparison` · **unapproved**: Little difference from {originalMove} in this comparison.
- `v5.variation.near-equivalent.uninterested.004` · `comparison` · **unapproved**: {variantMove}, {originalMove}: close.
- `v5.variation.near-equivalent.uninterested.005` · `comparison` · **unapproved**: Close to {originalMove}.
- `v5.variation.near-equivalent.uninterested.006` · `comparison` · **unapproved**: Similar quality to {originalMove}.
- `v5.variation.near-equivalent.uninterested.p4-001` · `comparison` · **unapproved**: {variantMove} and {originalMove}: close.
- `v5.variation.near-equivalent.uninterested.p4-002` · `comparison` · **unapproved**: Close to {originalMove}; different line possible.

### uninterested-but-interested

- `v5.variation.near-equivalent.uninterested-but-interested.001` · `comparison` · **unapproved**: {variantMove} and {originalMove} are practically neighbours in this comparison.
- `v5.variation.near-equivalent.uninterested-but-interested.002` · `comparison` · **unapproved**: The alternative hasn't opened much of a gap on {originalMove} at this depth.
- `v5.variation.near-equivalent.uninterested-but-interested.003` · `comparison` · **unapproved**: Different move, very similar assessment to {originalMove} in this search. That's interesting too.
- `v5.variation.near-equivalent.uninterested-but-interested.004` · `comparison` · **unapproved**: Two different moves, {variantMove} and {originalMove}, without much separating them in the analysis.
- `v5.variation.near-equivalent.uninterested-but-interested.005` · `comparison` · **unapproved**: I was expecting a clearer winner between this and {originalMove}. Not much in it.
- `v5.variation.near-equivalent.uninterested-but-interested.006` · `comparison` · **unapproved**: Different route from {originalMove}, much the same verdict for now.
- `v5.variation.near-equivalent.uninterested-but-interested.p4-001` · `comparison` · **unapproved**: Two different choices, not much to separate them. {variantMove} versus {originalMove}.
- `v5.variation.near-equivalent.uninterested-but-interested.p4-002` · `comparison` · **unapproved**: The experiment changes the move {originalMove}, not appreciably the assessment.

## variation.return-original (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.variation.return-original.enthusiastic.001` · `primary` · **unapproved**: Back to the recorded game! The review returns to the point you left.
- `v5.variation.return-original.enthusiastic.002` · `primary` · **unapproved**: Your experiment stays separate; we're back at the original review anchor.
- `v5.variation.return-original.enthusiastic.003` · `primary` · **unapproved**: Ready to continue the original review from the saved position.
- `v5.variation.return-original.enthusiastic.004` · `primary` · **unapproved**: Back to the original game, just where the review was left.
- `v5.variation.return-original.enthusiastic.005` · `reaction` · **unapproved**: The experiment is separate; your original game review is unchanged.
- `v5.variation.return-original.enthusiastic.006` · `continuation` · **unapproved**: Carry on reviewing the recorded game from the saved position.

### analytical

- `v5.variation.return-original.analytical.001` · `primary` · **unapproved**: The original review anchor has been restored.
- `v5.variation.return-original.analytical.002` · `primary` · **unapproved**: The recorded game is active again; its history and completed analysis are unchanged.
- `v5.variation.return-original.analytical.003` · `primary` · **unapproved**: Navigation returns to the saved position and display state of the original review.
- `v5.variation.return-original.analytical.004` · `primary` · **unapproved**: The saved original review position and display state are restored.
- `v5.variation.return-original.analytical.005` · `reaction` · **unapproved**: The temporary line does not alter the original game or its completed review.
- `v5.variation.return-original.analytical.006` · `continuation` · **unapproved**: Further navigation now follows the original review, not the experimental branch.

### uninterested

- `v5.variation.return-original.uninterested.001` · `primary` · **unapproved**: Original review resumed.
- `v5.variation.return-original.uninterested.002` · `primary` · **unapproved**: Back at the original anchor.
- `v5.variation.return-original.uninterested.003` · `primary` · **unapproved**: Recorded game again.
- `v5.variation.return-original.uninterested.004` · `primary` · **unapproved**: Original game restored.
- `v5.variation.return-original.uninterested.005` · `reaction` · **unapproved**: Back to the game.
- `v5.variation.return-original.uninterested.006` · `continuation` · **unapproved**: Resume original review.

### uninterested-but-interested

- `v5.variation.return-original.uninterested-but-interested.001` · `primary` · **unapproved**: Back to the main timeline. The experiment didn't rewrite it.
- `v5.variation.return-original.uninterested-but-interested.002` · `primary` · **unapproved**: Alternate history can stay in its own session. Original review resumed.
- `v5.variation.return-original.uninterested-but-interested.003` · `primary` · **unapproved**: The recorded game is back where we left it.
- `v5.variation.return-original.uninterested-but-interested.004` · `primary` · **unapproved**: Back to the version of events that actually occurred.
- `v5.variation.return-original.uninterested-but-interested.005` · `reaction` · **unapproved**: Alternate history has been put away. The original is intact.
- `v5.variation.return-original.uninterested-but-interested.006` · `continuation` · **unapproved**: We can return to examining what actually happened.

## variation.insufficient-evidence (shared)

Gate: `requires-fixture-before-activation`. Minimum: 3 per voice. Required tokens: {move}.

### enthusiastic

- `v5.variation.insufficient-evidence.enthusiastic.001` · `primary` · **unapproved**: We can explore {move}, but the comparison isn't reliable enough yet to call it better or worse.
- `v5.variation.insufficient-evidence.enthusiastic.002` · `primary` · **unapproved**: {move} is part of your variation. The available evidence doesn't support a dependable comparison.
- `v5.variation.insufficient-evidence.enthusiastic.003` · `primary` · **unapproved**: No firm verdict on {move} from this comparison; let's keep the position and the uncertainty separate.
- `v5.variation.insufficient-evidence.enthusiastic.004` · `comparison` · **unapproved**: Let's hold off on calling {move} better or worse until the comparison is ready.
- `v5.variation.insufficient-evidence.enthusiastic.005` · `reaction` · **unapproved**: We can look at the board after {move}, but there isn't a dependable comparative verdict yet.
- `v5.variation.insufficient-evidence.enthusiastic.006` · `continuation` · **unapproved**: Keep {move} in mind and revisit the comparison when both lines can be assessed properly.
- `v5.variation.insufficient-evidence.enthusiastic.p4-001` · `reaction` · **unapproved**: We can explore the board after {move}, but there's not enough comparable analysis to decide whether it improves the original yet.
- `v5.variation.insufficient-evidence.enthusiastic.p4-002` · `continuation` · **unapproved**: Try studying the legal replies to {move} while leaving the original comparison undecided.

### analytical

- `v5.variation.insufficient-evidence.analytical.001` · `primary` · **unapproved**: The comparison for {move} lacks compatible evidence for a directional verdict.
- `v5.variation.insufficient-evidence.analytical.002` · `primary` · **unapproved**: The available search results do not establish the relative quality of {move}.
- `v5.variation.insufficient-evidence.analytical.003` · `primary` · **unapproved**: A dependable comparison for {move} cannot be drawn from the current evidence.
- `v5.variation.insufficient-evidence.analytical.004` · `comparison` · **unapproved**: The current analysis cannot establish the relative quality of {move} reliably.
- `v5.variation.insufficient-evidence.analytical.005` · `reaction` · **unapproved**: There is insufficient comparable analysis for a directional conclusion about {move}.
- `v5.variation.insufficient-evidence.analytical.006` · `continuation` · **unapproved**: Reassess {move} when comparable results become available; no improvement claim is established now.
- `v5.variation.insufficient-evidence.analytical.p4-001` · `reaction` · **unapproved**: The assessment of {move} cannot be compared reliably with the original on the available analysis.
- `v5.variation.insufficient-evidence.analytical.p4-002` · `continuation` · **unapproved**: The legal position following {move} can be explored independently of an unresolved evaluation comparison.

### uninterested

- `v5.variation.insufficient-evidence.uninterested.001` · `primary` · **unapproved**: No reliable comparison for {move}.
- `v5.variation.insufficient-evidence.uninterested.002` · `primary` · **unapproved**: {move}: verdict unresolved.
- `v5.variation.insufficient-evidence.uninterested.003` · `primary` · **unapproved**: Insufficient evidence to rank {move} here.
- `v5.variation.insufficient-evidence.uninterested.004` · `comparison` · **unapproved**: No reliable comparison for {move}.
- `v5.variation.insufficient-evidence.uninterested.005` · `reaction` · **unapproved**: Verdict pending for {move}.
- `v5.variation.insufficient-evidence.uninterested.006` · `continuation` · **unapproved**: Recheck {move} later.
- `v5.variation.insufficient-evidence.uninterested.p4-001` · `reaction` · **unapproved**: {move}. Comparison unresolved.
- `v5.variation.insufficient-evidence.uninterested.p4-002` · `continuation` · **unapproved**: Explore {move}; no verdict.

### uninterested-but-interested

- `v5.variation.insufficient-evidence.uninterested-but-interested.001` · `primary` · **unapproved**: {move} can stay on the board; the verdict can't stay on guesswork.
- `v5.variation.insufficient-evidence.uninterested-but-interested.002` · `primary` · **unapproved**: The evidence for {move} isn't strong enough to hand out a comparison badge.
- `v5.variation.insufficient-evidence.uninterested-but-interested.003` · `primary` · **unapproved**: {move}: interesting experiment, not a reliable ranking yet.
- `v5.variation.insufficient-evidence.uninterested-but-interested.004` · `comparison` · **unapproved**: I am not awarding {move} a medal on incomplete information.
- `v5.variation.insufficient-evidence.uninterested-but-interested.005` · `reaction` · **unapproved**: The verdict on {move} is not ready. I can live with that.
- `v5.variation.insufficient-evidence.uninterested-but-interested.006` · `continuation` · **unapproved**: No rush to decide whether {move} was an improvement.
- `v5.variation.insufficient-evidence.uninterested-but-interested.p4-001` · `reaction` · **unapproved**: {move} may be interesting. There isn't a fair comparison to judge it by yet.
- `v5.variation.insufficient-evidence.uninterested-but-interested.p4-002` · `continuation` · **unapproved**: The board after {move} is available even if the comparison isn't ready.

## variation.find-preferred (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.variation.find-preferred.enthusiastic.p4-001` · `primary` · **unapproved**: Nice find! The unrestricted comparison puts this move first at the current depth.
- `v5.variation.find-preferred.enthusiastic.p4-002` · `comparison` · **unapproved**: The experiment with {variantMove} has found the search's leading option. Now explore why it works.
- `v5.variation.find-preferred.enthusiastic.p4-003` · `reaction` · **unapproved**: That's a rewarding result from the experiment. You can now study the leading line without treating it as the only good choice.
- `v5.variation.find-preferred.enthusiastic.p4-004` · `continuation` · **unapproved**: The leading move {variantMove} is worth exploring from here: {tacticalDetail}
- `v5.variation.find-preferred.enthusiastic.p4-005` · `comparison` · **unapproved**: The experiment has found the top-ranked move. Compare its continuation with the one that actually occurred in the game.
- `v5.variation.find-preferred.enthusiastic.p4-006` · `reaction` · **unapproved**: Good work exploring the position rather than assuming the original move was the only possibility.
- `v5.variation.find-preferred.enthusiastic.p4-007` · `continuation` · **unapproved**: After {variantMove}, try the illustrated reply {reply}. It's one way to study the preferred line.

### analytical

- `v5.variation.find-preferred.analytical.p4-001` · `primary` · **unapproved**: This move ranks first in the unrestricted search at the current depth.
- `v5.variation.find-preferred.analytical.p4-002` · `comparison` · **unapproved**: {variantMove} is first in the unrestricted comparison at this depth.
- `v5.variation.find-preferred.analytical.p4-003` · `reaction` · **unapproved**: First-ranked does not necessarily mean unique; comparable alternatives may remain.
- `v5.variation.find-preferred.analytical.p4-004` · `continuation` · **unapproved**: For the preferred experimental move {variantMove}, the relevant cause is: {tacticalDetail}
- `v5.variation.find-preferred.analytical.p4-005` · `comparison` · **unapproved**: The preferred move in this branch is established by the unrestricted root comparison, not a restricted alternative search.
- `v5.variation.find-preferred.analytical.p4-006` · `reaction` · **unapproved**: The experiment identifies the currently preferred candidate; ranking is specific to this analysis.
- `v5.variation.find-preferred.analytical.p4-007` · `continuation` · **unapproved**: For {variantMove}, {reply} is a legal illustrative continuation, not necessarily forced.

### uninterested

- `v5.variation.find-preferred.uninterested.p4-001` · `primary` · **unapproved**: First choice in the search.
- `v5.variation.find-preferred.uninterested.p4-002` · `comparison` · **unapproved**: {variantMove}: preferred.
- `v5.variation.find-preferred.uninterested.p4-003` · `reaction` · **unapproved**: Top choice, not necessarily unique.
- `v5.variation.find-preferred.uninterested.p4-004` · `continuation` · **unapproved**: {variantMove}. {tacticalDetail}
- `v5.variation.find-preferred.uninterested.p4-005` · `comparison` · **unapproved**: Preferred move found.
- `v5.variation.find-preferred.uninterested.p4-006` · `reaction` · **unapproved**: Search preference found.
- `v5.variation.find-preferred.uninterested.p4-007` · `continuation` · **unapproved**: Try {reply} after {variantMove}.
- `v5.variation.find-preferred.uninterested.p4-008` · `comparison` · **unapproved**: {move}: first in the unrestricted search.

### uninterested-but-interested

- `v5.variation.find-preferred.uninterested-but-interested.p4-001` · `primary` · **unapproved**: Well, that is the move the unrestricted search prefers at this depth.
- `v5.variation.find-preferred.uninterested-but-interested.p4-002` · `comparison` · **unapproved**: {variantMove} has come out at the top of the list. Worth finding out why.
- `v5.variation.find-preferred.uninterested-but-interested.p4-003` · `reaction` · **unapproved**: First place is nice. It doesn't mean all other moves belong in the bin.
- `v5.variation.find-preferred.uninterested-but-interested.p4-004` · `continuation` · **unapproved**: The preferred move {variantMove} has a chess explanation, not just a place on a list. {tacticalDetail}
- `v5.variation.find-preferred.uninterested-but-interested.p4-005` · `comparison` · **unapproved**: The experiment has produced the leading option, not merely the best of a hand-picked few.
- `v5.variation.find-preferred.uninterested-but-interested.p4-006` · `reaction` · **unapproved**: There was a reason to revisit the position after all.
- `v5.variation.find-preferred.uninterested-but-interested.p4-007` · `continuation` · **unapproved**: Now that {variantMove} leads the search, {reply} is one possible next chapter.

## variation.repeat-original-error (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.variation.repeat-original-error.enthusiastic.p4-001` · `primary` · **unapproved**: This experiment has reached the same error as the original game. It's a useful position to revisit without changing the record.
- `v5.variation.repeat-original-error.enthusiastic.p4-002` · `comparison` · **unapproved**: Both versions use {originalMove}, and the comparison still identifies the same problem.
- `v5.variation.repeat-original-error.enthusiastic.p4-003` · `continuation` · **unapproved**: Let's look at the reason the original {originalMove} still causes trouble here: {tacticalDetail}
- `v5.variation.repeat-original-error.enthusiastic.p4-004` · `comparison` · **unapproved**: Try {best} from that same position instead of repeating {originalMove}; it is the identified alternative.
- `v5.variation.repeat-original-error.enthusiastic.p4-005` · `reaction` · **unapproved**: This is the advantage of experimenting: you can return to the decision and look for a different answer.
- `v5.variation.repeat-original-error.enthusiastic.p4-006` · `continuation` · **unapproved**: See what happens if {reply} answers the repeated {originalMove}; that is the line to examine before retrying.
- `v5.variation.repeat-original-error.enthusiastic.p4-007` · `comparison` · **unapproved**: The recorded and experimental choices coincide, and the adverse assessment survives the comparison.

### analytical

- `v5.variation.repeat-original-error.analytical.p4-001` · `primary` · **unapproved**: The experimental move reproduces the comparably adverse original decision.
- `v5.variation.repeat-original-error.analytical.p4-002` · `comparison` · **unapproved**: The replay of {originalMove} reproduces the adverse original decision under comparable analysis.
- `v5.variation.repeat-original-error.analytical.p4-003` · `continuation` · **unapproved**: The same decision {originalMove} has the following relevant consequence in this branch: {tacticalDetail}
- `v5.variation.repeat-original-error.analytical.p4-004` · `comparison` · **unapproved**: Compare the repeated {originalMove} with the distinct checked alternative {best}.
- `v5.variation.repeat-original-error.analytical.p4-005` · `reaction` · **unapproved**: The original error and the experimental repetition are separate events at the same decision point.
- `v5.variation.repeat-original-error.analytical.p4-006` · `continuation` · **unapproved**: The illustrated reply {reply} to {originalMove} is relevant to reviewing the repeated error.
- `v5.variation.repeat-original-error.analytical.p4-007` · `comparison` · **unapproved**: Repeating the original move qualifies here because its adverse evaluation is comparable, not simply because the notation matches.

### uninterested

- `v5.variation.repeat-original-error.uninterested.p4-001` · `primary` · **unapproved**: Same error as the game.
- `v5.variation.repeat-original-error.uninterested.p4-002` · `comparison` · **unapproved**: {originalMove}. Same error.
- `v5.variation.repeat-original-error.uninterested.p4-003` · `continuation` · **unapproved**: {originalMove}. {tacticalDetail}
- `v5.variation.repeat-original-error.uninterested.p4-004` · `comparison` · **unapproved**: Compare {originalMove} with {best}.
- `v5.variation.repeat-original-error.uninterested.p4-005` · `reaction` · **unapproved**: Same choice, same issue.
- `v5.variation.repeat-original-error.uninterested.p4-006` · `continuation` · **unapproved**: {originalMove}; try {reply}.
- `v5.variation.repeat-original-error.uninterested.p4-007` · `comparison` · **unapproved**: Replayed the adverse move.

### uninterested-but-interested

- `v5.variation.repeat-original-error.uninterested-but-interested.p4-001` · `primary` · **unapproved**: History has repeated itself in the variation, including the unfortunate part.
- `v5.variation.repeat-original-error.uninterested-but-interested.p4-002` · `comparison` · **unapproved**: {originalMove} has made a second appearance, and the problem came along with it.
- `v5.variation.repeat-original-error.uninterested-but-interested.p4-003` · `continuation` · **unapproved**: Repeating {originalMove} has not changed the tactical explanation. {tacticalDetail}
- `v5.variation.repeat-original-error.uninterested-but-interested.p4-004` · `comparison` · **unapproved**: Perhaps give {best} a turn rather than asking {originalMove} to produce a different result.
- `v5.variation.repeat-original-error.uninterested-but-interested.p4-005` · `reaction` · **unapproved**: Fortunately, the temporary branch is a good place for a second look.
- `v5.variation.repeat-original-error.uninterested-but-interested.p4-006` · `continuation` · **unapproved**: The next useful question is what {reply} does after {originalMove}.
- `v5.variation.repeat-original-error.uninterested-but-interested.p4-007` · `comparison` · **unapproved**: The notation is identical; unfortunately so is the problem in the current analysis.
- `v5.variation.repeat-original-error.uninterested-but-interested.p4-008` · `reaction` · **unapproved**: {move} has taken the experiment straight back to the original problem. Alternate timeline, identical pothole.

## variation.improve-on-blunder (shared)

Gate: `fixture-backed`. Minimum: 3 per voice. Required tokens: none.

### enthusiastic

- `v5.variation.improve-on-blunder.enthusiastic.p4-001` · `primary` · **unapproved**: That's a step in the right direction! The experiment improves on the original blunder, though the new move still deserves scrutiny.
- `v5.variation.improve-on-blunder.enthusiastic.p4-002` · `comparison` · **unapproved**: With {variantMove}, the experiment has improved on {originalMove}. Keep checking for an even stronger solution.
- `v5.variation.improve-on-blunder.enthusiastic.p4-003` · `reaction` · **unapproved**: Progress matters here. Now ask whether the revised position still contains a serious weakness.
- `v5.variation.improve-on-blunder.enthusiastic.p4-004` · `continuation` · **unapproved**: The reason to study the new {variantMove} is the chess itself: {tacticalDetail}
- `v5.variation.improve-on-blunder.enthusiastic.p4-005` · `comparison` · **unapproved**: The improvement over the original blunder is real, but the new move's assessment is still {grade}.
- `v5.variation.improve-on-blunder.enthusiastic.p4-006` · `continuation` · **unapproved**: Compare the improved {variantMove} with {best} as well. The strongest available option may teach a different lesson.
- `v5.variation.improve-on-blunder.enthusiastic.p4-007` · `comparison` · **unapproved**: The original move set a difficult starting point. This alternative reduces the damage without proving the problem is solved.

### analytical

- `v5.variation.improve-on-blunder.analytical.p4-001` · `primary` · **unapproved**: The experimental choice improves on the recorded blunder; relative improvement does not establish a sound position.
- `v5.variation.improve-on-blunder.analytical.p4-002` · `comparison` · **unapproved**: {variantMove} is superior to the recorded blunder {originalMove} under the comparable search.
- `v5.variation.improve-on-blunder.analytical.p4-003` · `reaction` · **unapproved**: Relative improvement should be distinguished from the absolute quality of the alternative.
- `v5.variation.improve-on-blunder.analytical.p4-004` · `continuation` · **unapproved**: The relevant tactical detail for the alternative {variantMove}: {tacticalDetail}
- `v5.variation.improve-on-blunder.analytical.p4-005` · `comparison` · **unapproved**: The alternative is an improvement relative to the original blunder; its own classification is {grade}.
- `v5.variation.improve-on-blunder.analytical.p4-006` · `continuation` · **unapproved**: The alternative {variantMove} improves on the original blunder; the distinct checked option {best} provides a further comparison.
- `v5.variation.improve-on-blunder.analytical.p4-007` · `comparison` · **unapproved**: The move reduces the adverse effect of the original blunder, but no recovery or equality is implied.
- `v5.variation.improve-on-blunder.analytical.p4-008` · `comparison` · **unapproved**: The experimental {move} improves on the recorded blunder without necessarily being best.

### uninterested

- `v5.variation.improve-on-blunder.uninterested.p4-001` · `primary` · **unapproved**: Better than the blunder. Not necessarily good.
- `v5.variation.improve-on-blunder.uninterested.p4-002` · `comparison` · **unapproved**: {variantMove} improves on {originalMove}.
- `v5.variation.improve-on-blunder.uninterested.p4-003` · `reaction` · **unapproved**: Improvement. Keep checking.
- `v5.variation.improve-on-blunder.uninterested.p4-004` · `continuation` · **unapproved**: {variantMove}. {tacticalDetail}
- `v5.variation.improve-on-blunder.uninterested.p4-005` · `comparison` · **unapproved**: Improved; still classified {grade}.
- `v5.variation.improve-on-blunder.uninterested.p4-006` · `continuation` · **unapproved**: Compare {variantMove} with {best}.
- `v5.variation.improve-on-blunder.uninterested.p4-007` · `comparison` · **unapproved**: Less damage, not a verdict.

### uninterested-but-interested

- `v5.variation.improve-on-blunder.uninterested-but-interested.p4-001` · `primary` · **unapproved**: An improvement on the original blunder. A low bar, perhaps, but a useful one to clear.
- `v5.variation.improve-on-blunder.uninterested-but-interested.p4-002` · `comparison` · **unapproved**: {variantMove} has made a better case than {originalMove}; that does not automatically make it a masterpiece.
- `v5.variation.improve-on-blunder.uninterested-but-interested.p4-003` · `reaction` · **unapproved**: Better is not always the same as good. Still, it is better.
- `v5.variation.improve-on-blunder.uninterested-but-interested.p4-004` · `continuation` · **unapproved**: There is a reason the alternative {variantMove} is worth a closer look. {tacticalDetail}
- `v5.variation.improve-on-blunder.uninterested-but-interested.p4-005` · `comparison` · **unapproved**: The experiment has moved in the right direction. The label now reads {grade}.
- `v5.variation.improve-on-blunder.uninterested-but-interested.p4-006` · `continuation` · **unapproved**: The experiment improved the original, and now {best} deserves a look beside {variantMove}.
- `v5.variation.improve-on-blunder.uninterested-but-interested.p4-007` · `comparison` · **unapproved**: The position may still have problems. At least this version is an improvement.

## variation.different-error (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.defend-threat (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.find-combination (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.miss-tactic (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.allow-counterplay (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.sound-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.unsound-sacrifice (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.find-saving-move (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.alternative-win (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.continue-several-moves (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.

## variation.recover-after-error (partial)

Gate: `requires-detector-contract`. Minimum: 0 per voice. Required tokens: none.

No canonical candidates. See pending-contracts.json and proposed-coach-state.json where relevant.
