# BestMove development roadmap

Planning only. The next release prioritises openings. The full opening database is pending, so implementation starts when the agreed database and its format are available. The tactics and analytics overhaul is a later project. Easter egg ideas are provisional.

## Next release · Openings

### Import the complete database

- Import **every opening and variation in the supplied database**, including uncommon lines and alternate names. Keep the source, version, attribution and release date. Record source totals, imported totals, aliases, collisions and rejected rows. A full import only passes once every source row is represented or a real data error is resolved and documented.
- Generate the lookup data at build time. Validate all move sequences by legal replay. Preserve source IDs and ECO codes where supplied. Deduplicate lookup keys without deleting distinct openings or aliases from the catalogue. Keep the generated index compact enough for phones and measure lookup latency with the full dataset.
- Start with the existing `pavilion/flower-book.js` lookup and its use in `pavilion/four-winds.js`. Check whether one position and move can have several valid names before choosing the new representation. Separate opening identification from the review's `Book` grade. Expanding name coverage should not silently change which moves are graded Book.

### Name the opening above every board

- Show the verified opening in the board heading in **Play, Analyse and Game Review**, including their sub-tabs. Show it as soon as the moves identify one. A new game or unmatched custom position has no named opening until there is evidence for one.
- Refine the heading from the opening family to the deepest verified variation as play develops. Carry forward the last verified name after the game leaves theory. Resolve transpositions using legal-position keys and use the move sequence to break ties where it genuinely distinguishes names. Match position identity with side to move, castling rights and only legally effective en passant rights.
- Base the name on the currently displayed game or branch. Rewinding before a variation was reached should show the earlier name or clear it. An engine preview or played side variation must not leak its opening name into the main game. Test PGN import, custom starts, transpositions, branching, navigation and narrow mobile headings.

### Give each coach two opening lines

- Add an opening acknowledgement section to the Coach Bible and its canonical JSON. Every imported opening must have **two selectable lines in each of the four voices**, eight combinations per opening. Allow optional bespoke lines for common openings. Generate coverage from reusable personality templates and verified opening names, families and moves so authors do not need to hand-write thousands of nearly identical lines.
- Keep the voices distinct. Enthusiastic can explain a verified idea, Analytical can name the key moves or structural choice, Uninterested can keep it short, and Uninterested but Interested can react to the situation. If an opening only has a verified name, both lines must work with that name alone. A label does not prove a plan, tactical threat or that someone left theory.
- Prefer one acknowledgement when the opening becomes identifiable and optionally one when a distinct variation is reached. Suppress repeats while switching tabs or scrubbing. Keep the result deterministic, and give important tactics and actual endings precedence when choosing the move's coaching line. Use the existing compiler and template-based runtime.

### Put more of the existing Bible into circulation

- Audit the canonical Bible, `coach-dialogue/approved-variants.txt`, the generated catalogue and runtime routing together. For each pool and voice, distinguish missing approval, missing evidence, missing fields, unreachable routing, selection priority and repetition suppression. A line being compiled does not prove a real game can reach it.
- Prioritise useful dormant lines already supported by real position data, then implement and test missing evidence for high-value pools. Use legal PGNs to prove that new paths actually render in the normal review UI across all voices. Keep unsupported claims gated. Report reachable pools and actually rendered variants separately in a benchmark against the current release.

## Later · Tactics and analytics overhaul

- **Share the evidence across the site.** Audit `pavilion/coach-tactics.js`, `pavilion/coach-review-facts.js` and the detection and display paths in `pavilion/four-winds.js` and `pavilion/dealer.js`. Reuse one structured evidence model in Analyse, Game Review and coaching. Record which side benefits, the triggering move, targets and squares, the exact game or engine branch, legal defences, a short demonstration, and the resulting payoff or uncertainty.
- **Improve detection and explanations.** Begin with forks, pins, skewers, discovered attacks, removal of defenders, intermediate moves, back-rank threats and mating nets. Compare what changed across the move, recognise tactics created, missed, allowed or stopped, and distinguish actual play from candidate replies. Test false positives involving pinned pieces, superficial forks, defended captures, alternative defences and apparent threats with no payoff. A sample engine line can demonstrate a possibility. Claims of a forced or unique outcome need stronger proof.
- **Redesign Tactics.** Lead with the most consequential verified threat or opportunity and let the user replay it on the board. Make the affected pieces and squares visually obvious. Separate immediate threats from ideas that depend on a reply. Reduce duplicated cards and support clear loading, empty and uncertain states.
- **Redesign the analytics surfaces.** Treat Analyse's Lines and Spectrum and Game Review's Graph and Summary as related surfaces. Establish a clear typographic hierarchy, use space consistently, and let the user navigate from a critical point on the graph to the move, board evidence and alternatives. Show the essential information first and keep deeper detail easy to expand. Check contrast, keyboard use, mobile layout and review latency with real games.
- Benchmark detection, false positives, review time and rendering on a fixed set of games before widening rollout. Keep this overhaul out of the openings release unless explicitly reprioritised.

## Idea backlog · Uninterested Easter eggs

Rates below are candidates **per eligible reviewed ply**, subject to design and testing. Keep the existing walkout as a separate event. Make new rolls deterministic per game and ply, independent of scrubbing, and gate them to Uninterested.

| Candidate chance | Working idea |
| --- | --- |
| 0.1% | The coach briefly becomes invested in a quiet move, then remembers the job description. |
| 0.1% | The coach tries to give the board a five-star review and abandons the sentence halfway through. |
| 0.01% | A one-off handwritten-looking sticky note appears. “I was paying attention for that one.” |
| 0.01% | A tiny end-credit line thanks a verified piece from the move for “doing all the work.” |

Try caps and cooldowns so events cannot pile up or interrupt real board instructions, important explanations or terminal results. Keep them free of fake chess moves and external calls. Add separate Bible entries for the final ideas and test them with forced rolls, then confirm the odds with a seeded simulation.
