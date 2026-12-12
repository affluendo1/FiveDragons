# BestMove Coach Dialogue Bible v5 authoring specification

This specification describes the writing contract for the future Bible. The v4.2 Markdown, JSON and approved runtime catalogue remain canonical until a completed v5 bank is supplied, verified and activated. The development branch uses a small set of transitional position and opening lines where the architecture needs a real rendering path.

Start with [the scenario manifest](v5-scenario-manifest.json). It lists the full requested inventory, evidence status and the scenarios you can investigate next. The shorter [concept inventory](v5-concepts.json) is the editable source for the matrix. The [bank schema](v5-bank.schema.json) describes the exchange format. Validate drafts with `npm run coach:v5:check -- path/to/bank.json`.

## Which rows to write first

| Status | Meaning | Writing priority |
| --- | --- | --- |
| Shared | A shared detector, grade, or new presentation path exists. Check the scenario’s fixture and actual consumer before writing to its full potential. | Write the fixture-backed scenarios first. |
| Legacy | A v4.2 code path or specific proof exists. Its scenario IDs and fields may differ from the new contract. | Port the best existing lines after mapping and verifying the route. |
| Partial | Related evidence exists, but some important cases, legal branches or claims remain unverified. | Draft conditionally only after separating the supported subtype. |
| Unsupported | There is no sufficient detector or proof path for the claim. | Leave unapproved pending evidence and fixtures. |

The manifest distinguishes a shared observation from a complete system. For example, a knight can visibly attack two pieces while one can escape, exchange or give a stronger check. A fork card can describe the targets on that board. A material-winning claim has a higher evidence requirement. An evidence field in the schema is an authoring contract. Only the paths documented as wired can deliver it today.

## Write from evidence

| Claim | Required evidence | Safe framing |
| --- | --- | --- |
| A piece attacks another | Geometric relationship with the actual piece and square | “The knight on d3 attacks the bishop on c1.” |
| A reply is legal | Replay from the exact resulting position | “White can play Bxd3.” |
| A line recovers material | Legal acceptance branch and running material balance | “If White plays Bxd3, Bxg1 recovers the knight on a different square.” |
| A pinned piece cannot recapture | Legal recapture checked on the resulting board | Use the relevant move and square. |
| A tactic works after any reply | Complete bounded reply coverage, with its verified scope | State exactly what is guaranteed, such as an immediate capture after every legal response. |
| The engine reports mate | Valid same-root mate score without a bound and a legal illustration | “The analysis finds a mating sequence.” Give an example separately when useful. |
| Actual checkmate or draw | Terminal board plus consistent result or supported claim metadata | Use the exact ending and omit speculation about resignation or time. |
| A better option | Comparative engine depth, root identity, supported outcome gap | Name the move and what the line changes. Keep evaluation numbers in the UI. |
| Named opening or variation | Match for active move history, legal position and source | Name it once and offer a relevant study cue if desired. |
| A player took the advantage | Comparable evaluation before and after, meaningful swing, corroboration when available | Give the move and beneficiary. A single brief spike is weak evidence. |

Use each placeholder in the form documented in the manifest. `{move}` and `{reply}` are SAN. `{turningMove}` is numbered SAN. `{attacker}` and `{targets}` are human-readable pieces with squares. `{tacticalDetail}` is already a complete explanation. `{observation}` is an observed feature, not an instruction. `{payoff}` comes with a confidence level and a scope. `{finish}` is supplied only when verified. If a field is missing, use a variant with fewer fields. Avoid constructions that add the same article or verb already in the placeholder.

Suppress “e4 moves the pawn from e2 to e4,” generic descriptions of checks and captures, and “look at the numbers.” Use a capture square when it matters to a sacrifice or material recovery. Use move notation when the user needs to compare legal options. Skip strategic intent unless the resulting board or checked comparison supports it.

## Write for four voices

- **Enthusiastic** wants to show what worked and why. Energy belongs on real tactical or narrative turns. A quiet observation can be brief.
- **Analytical** gives the mechanism or legal constraint in precise language. Use plain language before technical names. Explain the board and the scope of certainty without score narration.
- **Uninterested** is concise and dry. Preserve the established departure, six-ply absence and return. Rare extras should be deterministic, gated to genuinely quiet plies, and subordinate to terminal and critical evidence.
- **Uninterested but Interested** reacts like a spectator who unexpectedly finds the game interesting. The joke can follow an accurate observation. Factual claims and game results are shared with the other three voices.

## Compose without repeating

Use one primary fact, optionally one linked motif, one conditional response and one useful consequence. Combine only claims with the same initiating position, beneficiary and accepted branch. A different branch must start with an explicit distinction such as “If White tries Kd2 instead.” A reaction is optional. Every component should contribute new information. Keep viewpoint, tense and ownership consistent. Use “could” for a conditional future and “did” for recorded play.

Order the slots as primary, secondary, continuation, consequence and optional reaction. A fallback or a play-by-play description should never displace a specific mechanism. Opening acknowledgements defer to significant tactics or endings. A missed tactic needs a materially inferior played move, not merely an unplayed line.

Use two opening acknowledgements per voice for both discovery and variation refinement. The reusable discovery pool covers all 3,865 source rows with 30,920 row-and-voice combinations. A row may match by transposition, so opening lines should avoid naming a move order unless it was verified. Bespoke writing can use a curated evidence record in a future revision.

## Write a summary as a sequence of events

Use one character statement where it adds something, up to two turning points tied to actual moves, a supported conversion or recovery, and the documented finish when available. Preserve temporal order. A rare occurrence can get a separate clause if it changed the result. A short mating game may need a single closing line. A contradictory record needs a qualified ending and should not invent a reason.

Use these boundaries when connecting clauses.

- **Advantage gained** requires a meaningful before-and-after shift. **Held** requires sustained readings. **Converted** requires a compatible result and corroborated late advantage.
- **Reversal** is a direct move from one side’s advantage to the other’s. **Recovered** is supported by a later event changing the same trajectory. A side that restored balance has not necessarily won.
- **Missed chance** is an engine-supported option, not an event that happened. Tie it to the relevant move and compare only checked branches.
- **Termination** comes from the board or explicit, consistent metadata. Draw claims, agreement, timeout, resignation and abandonment have separate gates.

## Coverage and activation

| Family | Minimum per relevant voice | Why |
| --- | ---: | --- |
| Common tactical, positional and reaction routes | 3–4 | Vary which verified detail is foregrounded, sentence structure or the coaching cue. |
| Rare verified mechanisms and endings | 2 | Keep alternate phrasing without sacrificing specificity. |
| Opening acknowledgement | 2 for discovery and 2 for variation | Small shared pools cover the catalogue while allowing different feedback as the name refines. |
| Narrative slots | 3 per supported event family | A story should have natural transitions across different preceding and following events. |
| Pending detector or proof | 0 approved | Require positive and negative examples before activation. |

Use exact IDs from the manifest. Add fixture references for positive, negative and near-miss cases. The validator rejects missing required placeholders, malformed tokens, undeclared slots, duplicate IDs, duplicate normalized templates and approval on blocked scenarios. The runtime still needs an explicit evidence bridge and fixture for each new approved route. A valid schema does not establish the truth of prose.

Report authored, approved, compiled, eligible and observed variants separately. Also count independent scenarios, compatible compositions, opening combinations and narrative combinations. Audit absent routes before raising quotas. When multiple variants are comparably suitable, variation should come from deterministic choice and recent-message penalties. A run that calls a renderer directly does not establish that a normal review can reach a line.

When the Bible is supplied, validate the source, map scenario evidence and authoring IDs, run positive and negative fixtures through normal review and all four perspectives, compare eligible and observed coverage, review redundancy and contrast on mobile, and activate only the approved and verified routes. Preserve the v4.2 baseline for comparison.

## Interactive Game Review

Variations are user-entered, session-scoped branches. Use **branchOrigin** to distinguish a retry of the selected recorded move, a continuation from the visible board, and play continuing from an engine demonstration. A temporary move has **variantMove**. Use “in this variation” when a comparison could otherwise sound like a claim about the original game. Conditional moves shown by the engine are examples. A user move and a suggested reply describe different events.

**originalMove** is only exposed to the comparison lane when the complete rooted history and engine settings match, both moves have exact centipawn scores at the same depth of at least 13, and both entries are matched and non-provisional. The current stronger band starts at a 50-centipawn improvement. The near-equivalent band is within 20 centipawns. Intermediate differences remain unresolved, and mate counts are excluded from these two prose routes. Phrase an equivalence as “close at this depth.” Leave the numbers to the evaluation controls.

| Scenario | Safe writing direction |
| --- | --- |
| Retry, board continuation, engine continuation, Resume | Describe which position the user is exploring. Resume returns to the original anchor. |
| Stronger and near-equivalent | Use originalMove in a concise comparison. Pair with a separate supported tactical detail where useful. |
| Insufficient evidence | Offer another search or a brief neutral observation. The analysis card owns loading and failure messages. |
| Preferred move, tactical resource, error or sacrifice | Confirm the move and consequence on the branch. Scope the reply to the compared engine line unless broader verification exists. |
| Recovered after an experimental error, repeated mistake, alternative win | Preserve the branch sequence and proof. These scenarios need dedicated evidence and routing fixtures before activation. |

The future catalogue should cover each of the routes in the variation family. A shared entry has a code path within its declared scope. Fixture-backed entries are the immediate priority. The use of an ordinary v4.2 coaching route on a branch does not mean all the corresponding new comparison scenarios can be activated. Keep criticism focused on the chess and avoid assuming the user represents either original player.

## Phase 3 tactical relationships

Use the [Phase 2 to Phase 3 migration record](v5-phase2-to-phase3-delta.json) to check existing drafts. All 315 IDs, required fields and composition slot names retain their Phase 2 meanings. The new optional fields identify the mechanism, defensive duty, proof scope, payoff SAN and square, and a prior move in the same recorded or experimental line. The existing `payoff` field still expects a phrase. Use `payoffMove` when the sentence needs SAN.

A linked explanation should move from the initiating move through the reply to its payoff. For the Nd3+ fixture, the knight check reveals a bishop attack. The illustrative reply Bxd3 accepts the knight offer, and Bxg1 restores material elsewhere. In the recorded line both captures occurred. In a preview or new experiment, keep Bxd3 and Bxg1 conditional until both have been played in that branch. A reply that changes even one move in the route voids a continuation reference.

An error may leave a specifically identified piece without a recapture. Name the defender and the exposed square if the branch proves both. Only say that a stronger alternative preserves the recapture when the same opposing capture was legally replayed after that alternative and the recapture was legally available. A fork or offer refuted by taking the attacker may have one concrete answer even when other branches are unresolved. Never generalise the refutation beyond its mechanism or searched comparison.

The mating geometry entries cover completed positions with assigned checking and support roles. Opposite-coloured bishops, for example, are insufficient to name a two-bishop finish by themselves. Shared scenarios use deliberately bounded definitions. A sparse material pattern, such as a wrong-coloured bishop and rook pawn, allows a factual observation about the promotion square. The current runtime supplies no tablebase claim.

For an experiment, repeating the game’s move only repeats its error when comparably scored and adverse. Improving on a blunder can still leave a mistake. A best-found statement requires an unrestricted root search with the played move first at the compared depth. Keep these comparison reactions separate from explanation of what works. Prioritise a specific tactic before any comparison sentence and keep the distinction between moves played in the game and moves tried in Review.
