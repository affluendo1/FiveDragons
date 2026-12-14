# BestMove 2.1 coaching communication

Fluency, accessibility and teaching value are the first requirements of the coaching card. Evidence sets the boundaries of what can be said. A player should usually get one useful idea in one or two sentences. An additional fact earns space when it makes the main point easier to understand. [Development programme](ROADMAP-2.1.md)

## Presentation contracts

| Tier | Responsibility | Where precision belongs |
| --- | --- | --- |
| Ordinary coaching | Say what matters and why, in natural player-relative language. Use a brief reaction where it helps the voice | **Zero algebraic move notation**, across all personalities and fallback paths. Leave square coordinates to the board and explicitly labelled evidence |
| Detailed Explain | Add causal reasoning, actual or possible exchanges, alternatives and useful history in fluent prose | Put necessary notation in separate, labelled evidence or variation elements, with clear played versus hypothetical context |
| Technical | Display full variations, evaluations, exact moves, coordinates, PGN and provenance | Use the shared decision and report revision. Technical controls and move headings can retain notation |

Treat commentary spoken by assistive technology and commentary in the experiment card as ordinary output. Keep notation boundaries in the DOM and accessibility tree. Do not hide notation with CSS or rely on moving it into a tooltip attached to an otherwise incomplete sentence. Clearly label “Played line”, “Possible reply” and “Engine alternative” when providing evidence. A beginner must be able to explain the mistake correctly after reading the ordinary card alone.

## Audit the rendered route

Start with the existing comparative case, the controlled and stress sets, terminal positions, quiet decisions and variation states. Sample each voice across White, Black and neutral viewpoints. Capture the actual displayed and announced text with the view, source component or fallback, composed spans, substitutions, final score provenance and board state. Record the lesson a reader can infer. Attribute failures to the first stage that introduced them and keep trace output local and off by default.

| Stage | Audit question |
| --- | --- |
| Canonical and approved text | Does the line stand naturally as a full sentence? Does the approved derivative have a different claim or perspective? Reconcile the package fingerprints before sampling |
| `coach-tactical.js`, `coach-plan.js` and `coach-review-facts.js` | Is the primary lesson the move's material, threat or defence? Where do SAN-led strings such as `payoff` or numbered history overwrite semantic roles? |
| `coach-routes.js`, `coach-compose.js` and `coach-wording.js` | Which slots require notation or fully formed clauses? Test unresolved optional slots, punctuation, ownership, clause combination, and fallback from a rejected component |
| `coach-dialogue.js`, `coach-decision.js`, `coach-observe.js` and `ledger.js` | Trace ordinary early returns, local castle/capture observers, grade-reason text, rare/terminal/fallback wording, reactions and temporary variation text, including Unrated or unresolved searches |
| `coach-explain.js` and `review-narrative.js` | Distinguish permitted technical evidence from conversational prose. Audit history and summary composition, avoiding earlier position and outcome leaking from a different branch |
| `review-screen.js` and `dealer.js` | Validate text at the actual render boundary, including grade reasons, empty/loading transitions, live-region text and messages assembled from several elements |

## Deterministic vocabulary and realisation

1. Select a single pedagogical purpose from proof-bound propositions. Prefer concrete danger, compensation or a useful opportunity. Allow a short correct observation under uncertainty. Keep a second proposition only if it completes or clarifies the first. The bishop capture in `18.Nxc5` may stand on its own. “You won a bishop and put their queen under pressure” can add the main consequence when both facts hold. Detailed Explain can demonstrate the two attackers in labelled evidence.
2. Resolve actor, beneficiary, viewer, participant, role at the moment, number, tense, temporal scope and modal force. Use typed slots for noun phrases, finite verbs, determiner and possession, conjunction, reaction and proof qualifiers. Keep raw SAN/LAN/UCI, coordinates and legacy free text outside conversational slots. Select “your knight”, “their queen”, “the rook you just attacked” or a verified relationship. If two identical pieces remain ambiguous, choose another supported focus or highlight the piece separately. Avoid coordinate descriptions in words.
3. Choose phrasing from domain vocabulary with proof constraints. Distinguish an undefended piece from one that a pinned defender cannot recapture. A threat requires an attainable consequence and a forcing claim needs checked alternatives at its scope. A recovered advantage requires compatible evaluations or clear material evidence. A favourable exchange depends on the whole supported transaction. Avoid mind reading. Mark possible lines and alternatives with “could”, “if” or comparably clear grammar.
4. Realise person, agreement, pronoun antecedent and conditional context. Allow conversational reactions, warmth or dry humour matched to the voice, with grammatical joining and variation in length. Keep short praise and constructive criticism specific. Demote filler like “there is a concrete idea here” when it adds no meaning. Keep deterministic seed and per-view state for semantic repetition. Allow deliberate reinforcement for unchanged urgent risks. Require no new search for wording.
5. Fall back to a validated natural sentence from the strongest supported proposition, or a truthful brief uncertainty message. Missing fields, accidental notation, inapplicable templates and duplicate material should never force the player to read a technical transcript.

| Concept | Example phrasing subject to proof |
| --- | --- |
| Undefended piece or threatened queen | “Your opponent can take your queen here.” Check legal attack and meaningful threat before choosing |
| Missed opportunity and favourable exchange | “You could have traded rooks and kept the extra pawn.” Confirm reply and endpoint in the named line |
| Exposed king and developing attack | “Your opponent has opened a line toward your king.” Use an actual ray or clear tactical route. A castle flag alone does not prove safety |
| Defensive resource and forcing move | “You blocked the check and kept your rook covered.” Claim no alternative if every other relevant reply fails at the established scope |
| Combination and recovered advantage | “The check gave you time to win your piece back.” Require the tempo and recovery evidence in the same line |
| Previously discussed threat | “That threat is gone now. Your knight can finally move.” Require demonstrated neutralisation and changed legal mobility |

## Absolute rendered-output gate

- Enforce two layers. The typed template and resolver layer prevents technical strings from entering ordinary clauses, including strings carrying embedded notation. A common final validator checks all rendered ordinary text regardless of producer. Normalise case only where needed, Unicode spaces and dashes, zero-width characters, figurine pieces, punctuation, HTML entities and text split across nodes. Cover SAN, LAN, UCI, castling with O or zero, check/mate suffixes, promotion with or without equals, capture separators, optional move numbers and standalone move sequences. Detect coordinate descriptions in the same boundary and send them to editorial review or natural re-realisation. Do not strip offending substrings from a sentence or count removed sentences as successes.
- Test detector true positives and negatives, e.g. `Nxd3+`, `Qh5#`, `e2e4`, `Ng1-f3`, `0–0–0`, `exd8=Q+`, `e7e8q`, `1.… Nf6 2. e5`, figurines and a token split by markup. Test ordinary “a pawn”, “one move”, “best of three” and “checkmate” as natural words, headings and line cards as excluded technical surfaces. Context-aware checks must avoid treating substrings in names as SAN. Avoid injecting user display names into ordinary analysis. Use provenance and language-specific token tests plus human audits to catch accidental gaps.
- Run the gate for every approved route, including composed templates with adversarial placeholder values, and every fallback, narrator, special personality and missing-evidence state that feeds the ordinary surface. Test DOM, accessible name and live-region outputs under normal, resumed, cached, experimental, imported and swapped-view states. Collect violations by route, voice and field, including any guard-triggered fallback. A pre-release violation blocks the offending route until a natural fallback or approved derivative passes. Production fallback must itself meet the contract.
- Blind paired evaluation should include beginners and intermediates, mixing quiet and tactical cases and testing comprehension with questions in plain English. Measure whether users can identify the threatened/captured piece, purpose, actor and whether an outcome was actual, forced or conditional. Compare factual error, time to comprehension, lesson recall, naturalness, relevance, concision, accessibility, distinct voices and anonymised reviewer preferences. Target preference or tie ≥80% with win-only reported. Report ordinary separately from Explain; preserve a denominator for missing/unhelpful content.

## Editorial decision and rollback

Keep immutable Bible submissions, the approved package and its audit trail. Try a focused v5 derivative for wording-specific failures, plus typed vocabulary and the deterministic realiser where placeholders or routing cause systemic failures. A substantial grammar overhaul can change the slot contract even with reused prose. Consider a new version only if the measured contract and migration evaluation show v5 versioning cannot support the required output cleanly. Base commissioning on uncovered natural lessons. Approve the exact changed derivatives, use guards and labelled examples before activating anything. A route rollback within a 2.1 candidate must use a tested clean fallback. Full rollback restores the matching pre-2.1 release as a separate version. [Runtime contract](coach-v5-runtime-contract.md) · [History and Bible inventory](roadmap-2.1-history.md)

## Future clock-aware lessons

A time observation requires a source-bound clock sample or verified elapsed derivation, a relevant time control and a proven chess outcome. Keep timing subordinate to the main teaching point and avoid psychological inference or causal claims about an error. Use the notation-free renderer and existing approval controls. [Clock intelligence](roadmap-2.1-spectate.md#time-management-lessons)
