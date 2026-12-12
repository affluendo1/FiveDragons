# Phase 6.2 · BestMove 2.0 release candidate

**Decision — ready for independent review. Publication remains blocked.** The public site remains at 1.12.0. See [release controls, approvals and rollback](release-readiness.md). This branch adds no controls, clock commentary or language services.

## Reproduction and scope

The first fetch found a clean development branch at the requested `9229ee99466c862700193f118a1c68cc24eafed5`, 15 commits ahead of main with no intervening changes. Main was `ebc85135ca02fd0c2a33d052095681d2e368452f`. The implementation commit is `5a5036813bc126deee45251e710acd537e37be87` with tree `192dfec700188e8a57c903bf1dd04c1e47fa8b70`. The following documentation and verification commit includes the engine-picker, drop and graph checks. Version 2.0.0 is provisional.

The old runner-up gap could reward trivial captures and converted mates automatically promoted the last mating move. An eight-ply balance could stop halfway through an unrelated later exchange. A verification search could also lose a decisive mate witness to a slightly deeper provisional reading. The classifier now separates legal evidence, comparative quality and recognition of a specific idea. Both the original review and experiments use `rateLedger`. Analyse uses the same accepted-investment checks for confirmation. No rating, accuracy, performance or grade quotas changed.

## Order of decisions

1. Preserve Forced when there is only one legal response. Treat terminal mate as exact. A simple mate is Best. A verified terminal draw supplies the actual score, subject to ordinary comparison. Leave insufficient readings Unrated.
2. Enumerate replies to a voluntary nonterminal move. For a new Catastrophe, the alternative must be a legal, different first choice at depth 10 or more, finite CP or a winning mate, with no immediate mate against it. Reject bound, provisional or malformed evidence. Check the actual move and legal mating reply again. The opponent need never play it. A legal mate can replace a missing or incorrect estimate for the played branch, flagged as legal proof and excluded from matched CP comparisons. Finite CP is evidence at the stated depth, never proof against every deeper mate.
3. Do not issue a new Catastrophe when the best continuation is already a forced mating loss. Same-sign mate delays or accelerations retain distance grading. The separate retrospective rule still requires conversion of a two- or three-move mate from within 125 cp. It respects forced replies and no longer awards Great to the finisher.
4. For Brilliant require a verified direct same-depth comparison of at least 15, sound expected scores (both at least .42, difference at most .04) and at most 35 cp loss. For a first-ranked offer require a meaningful unrestricted alternative gap. Require an accepted investment of at least two material units and a proved mechanism. Recognised cases include a checking offer opening a recovery ray, forced clearance into mate, and certain accepted sacrifices with a legally completed mating line. Evaluate recovery through the immediate response. Repeated checks, a hanging piece and a score alone are insufficient. The approach will miss speculative positional sacrifices, declined offers and longer compensation.
5. Great needs a reliable unrestricted runner-up at the same depth of at least 14, major expected-score separation or survival evidence, plus a recognised board resource. These include checking forks with a safe follow-up, an intermediate check winning an interposing queen, covering an immediate mating threat and creating a defence of a valuable target. A large gap alone is insufficient. Promotions, ordinary exchanges, forced recaptures and finishing mate receive no automatic distinction. Supported ideas are deliberately narrow. Some difficult quiet moves will remain Best.
6. Best includes the existing near-tie rule. Miss requires verified alternatives with matching depth of at least 13. A missed immediate mate requires a legal reply that leaves no immediate mate and a finite played assessment. A slower retained forced mate does not qualify. Missed mates in two to five require replay to mate and a sufficiently diminished result. Material requires a safe direct gain, a checking fork, or an attacked slider escaping with a new attack on the same major piece it later takes. Count the transaction and reply, reject immediate recaptures, equivalent gains and unrelated later captures. The minimum gain is three units, with at least two units difference, a favourable best score of at least 120 cp and a gap of at least 150 cp. Stalemate and a supported repeating check line can identify missed drawing chances. A repeating analysis line is conditional. A fresh decisive collapse can take Blunder precedence, and a newly conceded immediate mate takes Catastrophe precedence.
7. Excellent, Good, Inaccuracy, Mistake and Blunder retain the expected-score bands at .03, .064, .115 and .28 with existing material and conversion adjustments. Book applies only to ordinary good choices in the separate starter book. Recognition of an opening or a transposition confers no grade. Decided-position weighting remains in the accuracy calculation. It cannot hide the new mate grade or remove Catastrophe or Miss from pivotal candidates.

Proof is local and bounded. The engine still uses the existing verification share. New mate threats, potentially decisive gaps and saturated gains can change which decisions receive that budget. The extra work is legal enumeration and replay of at most ten PV plies per selected witness. It adds no coaching searches. If a depth or line is unavailable the rare grade can be absent. The raw analysis key, PGN identity and IndexedDB schema are unchanged. The classification version is `5.0-decision-proof`. A compatible `4.1-variation-evidence` snapshot re-enters review and reuses the raw cache. Missing raw results can require searches. Different settings and malformed records keep the existing recovery path. No batch rewrite runs on opening the library.

## The two player games

[Qe6 PGN](../tests/fixtures/phase62/qe6.pgn) is the supplied game. [Pyriproxifen PGN](../tests/fixtures/phase62/complete.pgn) uses the recovered recorded score through 37...Kxh4. It replays legally for 74 plies. The recovery came from the earlier supplied score. No provider verification is implied. [Frozen depth-18 searches](../tests/fixtures/phase62/stockfish.json) use single-threaded Stockfish 18 Lite, fresh hash, UCI WDL, three roots where available and paired restricted searches for a missing played root. Scores below are from the mover's perspective.

| Decision | Evidence | Grade |
|---|---|---|
| 9...Qe6 | Unrestricted f6 −142 cp. Paired f6 −127 versus Qe6 −M1. Qd8# is legal even though White declined. | Catastrophe |
| 10.Bxc6+ | Qd8# M1 versus +570 cp with Bd7. White still has an advantage and has given up the immediate mating opportunity. | Miss |
| 10...bxc6 | Legal choices Bd7, Qd7, Qxc6, bxc6. Top three Bd7 −567, Qd7 −803, bxc6 −M1. Bd7 prevents immediate mate. The search found no forced mating loss after it. | Catastrophe |
| 11.Qd8# | The legal position is checkmate. | Best |
| 11...Nd3+ | Nxg4 +422, Nxe4 +389, Nd3+ +336. The 86 cp gap fails the soundness test despite real compensation. | Good |
| 15...Rxf5 | Bd4 +315 versus −128. Bd4 saves the bishop and attacks a1. In the line Rf1 Rxf5 Rxf5 Bxa1 Be3 the net gain is three. Rxf5 immediately allows Rxg1 instead. | Miss |
| 16.Rxg1 | +101 versus −384. A large gap for an available bishop. | Best |
| 17.Rxg7+ | −391 versus Nc3 +212. Kxg7 takes the rook. | Blunder |
| 20.Nd2 | −369 versus Be3 −360. The new defence of c4 is used in the recorded game. | Best |
| 20...Rxc4 and 21.Nxc4 | −220 versus Ne6 +361, then Nxc4 +252. The new defender takes back. | Blunder, Best |
| 22...Rxc1+ | −440 versus Rc3 −81. After Rxc1 Black has exchanged a rook for a bishop. | Blunder |

The frozen old Nd3+ reading (+344 versus +417) also stays Good. A deliberately synthetic +360 versus +382 test on the same offer qualifies as Brilliant. In the actual Opera Game at depth 15, 16.Qb8+ forces Nxb8, vacating d7 for Rd8#. That gets Brilliant, Forced and Best in order. The old Brilliant at 22.Qxf6+ in the long benchmark had a drawn evaluation with Kxh7 taking a different piece. Checks and the subsequent repetition alone do not prove an exceptional investment. The two Great witnesses in the wider sample were Bb4+ forcing the queen interposition in the displayed line and Ke2 guarding the promotion square when immediate promotion permits Kxf1.

**Depth matters.** At depth 14 the defence to Bd4 switches to Bxh7+ and the displayed rook payoff is absent. Rxf5 receives Blunder there. One timed depth-15 run also gave Blunder and a browser run gave Miss. Even without the payoff the board can justify explaining the attack on a1. The user-reported public grade Good for bxc6 was not reproduced on every historical search. The earlier runtime returned Inaccuracy on the frozen comparison. The new local mate proof resolves the specific saturation problem.

## Controlled classification audit

[Per-ply differences, scores, focused examples and corpus](phase6.2/classifications.json) come from three real source trees on the same inputs. The 460 decisions comprise ten existing opening, defence, attack and ending fixtures plus the two player games at depth 14, the historical Opera Game and a 148-ply lower-rated benchmark at depth 15. The curated opening lines exercise stronger and quieter play without assigning invented ratings. Each decision is compared at one depth. The depth-18 checks above are separate. Only the synthetic unit tests inject hypothetical scores. This diagnostic set has no independent population labels.

| Grade | v1.12.0 | Phase 6.1 | Candidate |
|---|---:|---:|---:|
| Brilliant | 2 | 1 | 1 |
| Great | 29 | 31 | 2 |
| Best | 209 | 208 | 237 |
| Excellent | 62 | 62 | 62 |
| Good | 47 | 47 | 47 |
| Book | 46 | 46 | 46 |
| Forced | 10 | 10 | 10 |
| Inaccuracy | 22 | 22 | 20 |
| Mistake | 13 | 13 | 13 |
| Miss | 2 | 2 | 1 |
| Blunder | 17 | 17 | 18 |
| Catastrophe | 1 | 1 | 3 |
| Unrated | 0 | 0 | 0 |

## Coaching and authorisation

[Before and after](phase6.2/examples.json) covers both games, all four voices, three perspectives, 192 position comparisons and eight summaries. v1.12.0 had no Explain. The baseline replays use actual historical code with frozen scores. The 6.2 renders use the restricted test resolver. For example the old Analytical Rxf5 line recited eight plies. Ordinary coaching now says “Bd4 escapes attack and hits the rook on a1. After Rxf5, Rxg1 is possible.” Explain can demonstrate Bxa1. Rxg1 identifies the earlier bishop only with uninterrupted identity on g1. The renewed-mate summary distinguishes the missed mate from the actual finish. These local decisions use common wording across some voices. Short reactions, jokes and the seeded walkout remain in their existing lanes.

[Grade-related legacy pools](phase6.2/legacy-grades.json) preserve v4.2. Immediate Catastrophes bypass old even-game and conversion templates. A proved Miss pre-empts generic adverse commentary. The original [Bible](../coach-dialogue/phase5/dialogue-library-v5.json), manifest, schema and 61-revision overlay remain intact. No new authoring contract or v5 wording changed. [The complete technical review](phase6.2/review.json) replays a positive and negative for each of 1,127 guarded uses. Its reserve and language screening are technical triage. They convey no human approval. The proposed set was selected explicitly by ID for concrete facts, legible voice, safe chronology and useful alternatives. It includes 37 of the revised lines. All its example compositions use only nominated v5 IDs. The remaining 816 include 66 exceptional reactions held back, 22 vocabulary flags, 180 broader composition holds and 548 outside the first scope. [The sidecar](phase6.2/sidecar.json) rebinds the fixture digest. Older approval keys are invalid.

See [benchmark results](intelligence-benchmarks.md), [commands, release checks and known gaps](release-readiness.md), and the [311-item independent review packet](phase6.2/recommendations.json).
