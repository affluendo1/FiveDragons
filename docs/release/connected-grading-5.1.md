# BestMove 2.1 grading evidence

**Candidate policy** `5.1-connected-resources` in [df0f390](https://github.com/affluendo1/FiveDragons/commit/df0f390b4278ad186a13f0f9e676d30ea6914bf1). The development classifier uses these changes. Main retains 2.0. The evidence consists of legal replay, engineering checks and independent Stockfish searches. No independent human grading labels or population precision and recall estimates are available.

## Direct decision replay

The same 879 decision inputs ran through the [pre-proof implementation](https://github.com/affluendo1/FiveDragons/tree/9229ee99466c862700193f118a1c68cc24eafed5), [2.0](https://github.com/affluendo1/FiveDragons/tree/5087eb865561c2da293573866842a80b03fe198c) and the new classifier. This compares rateLedger before subsequent recorded mate-run processing. It includes 460 frozen, 222 game-disjoint, 44 sensitivity and 153 historical positions. The 44 include known comparative positions. Most inputs are depth 14 and the frozen extended games use depth 15. None can demonstrate a new depth-16 award.

| Grade | Pre-proof | 2.0 | 2.1 |
| --- | ---: | ---: | ---: |
| Brilliant | 1 | 1 | 1 |
| Great | 43 | 2 | 2 |
| Best | 355 | 396 | 396 |
| Excellent | 158 | 153 | 153 |
| Good | 94 | 89 | 89 |
| Book | 55 | 55 | 55 |
| Forced | 13 | 13 | 13 |
| Inaccuracy | 56 | 52 | 52 |
| Mistake | 33 | 33 | 33 |
| Miss | 10 | 14 | 14 |
| Blunder | 61 | 62 | 67 |
| Catastrophe | 0 | 9 | 4 |

Only five labels changed against 2.0. All five were immediate mating losses from a baseline below .12 expected score. The changes persisted across the prior .08, .12 and .16 sensitivity cutoffs. Four share a single game. The threshold is a guard against a second collapse in lost positions. It is not a calibrated win probability. The accuracy and performance formulas and numerical losses are unchanged. Six alternating local runs of the same 879 cached inputs took median 2,463 ms on 2.0 and 2,270 ms on 2.1. These measurements include JavaScript replay, exclude engine time and ran alongside other testing. They do not establish a general speed improvement.

## Independent engine checks

The [42-row reference](../../tests/fixtures/connected-coach/amendment-reference.json) covers [21 probes](../../tests/fixtures/connected-coach/amendment-probes.json) at depth 18 and 1.5 million nodes, one thread, Stockfish 18 Full WASM with 32 MiB hash cleared per search. MultiPV 3 is unrestricted. A missing played root uses a separate two-move comparison, which cannot establish uniqueness. The six comparative positions also ran at depth 18, 500,000 and 1.5 million nodes. The additional reference probes include synthetic positives and controls selected to exercise the mechanisms. These examples supply no unbiased frequency estimate.

- **Brilliant.** The change at `5a50368` narrowed the prior 85 cp and .06 expected-score loss limits to 35 cp and .04, required reliable matched verification and specific compensation, and stopped accepting checks alone. Those protections stay. The added witness requires a checking sacrifice with at least three units committed, exactly one legal reply by the king taking the offered piece, no mate already in one, and a legally replayed slider mate on the next move. The unrestricted top move must have a complete reliable same-depth comparison at depth 16 or above and a cp runner below +350. In the constructed decoy, Qxh7+ Kxh7 Rh3# is exact. Both searches returned mate in two against +147 and +122. The labels were Great, Best, Brilliant in date order. Another immediate mating route, an available escape and an unsound queen offer do not qualify.
- **Borderlines.** Historical Qxf6+ at analysis-benchmark ply 43 was Brilliant before the proof changes and remains Best. Full returns an even line with repeated checks after the king takes a different piece. The checks alone establish no forced recovery. Nd3+ at intelligence/nd3 ply 22 was historically Brilliant on the Full comparisons and remains Good at losses of 83 and 77 cp. The Opera Game clearance remains sensitive to the existing runner threshold (+351 versus +340). Its two searches yield Best and Brilliant respectively. Broader compensation claims lack independent validation.
- **Great.** A new non-checking capture of a minor piece or rook must avoid immediate recapture, create a direct attack on the queen and uncover a second slider attack. Skip recorded recaptures, book, forced, decided, partial and constrained cases. Require a reliable unrestricted comparison at depth 16 or higher, at least 125 cp and .12 expected-score separation, and at least .42 baseline. Comparative ply 35 Nxc5 changes from Best to Great at all three achieved depths of 18, 16 and 19 (+437/+89, +439/+112 and +426/+83). The new attacks do not guarantee a queen win. The separate Nxf6 discovery probe likewise changes from Best to Great (+47/−234 and +39/−277). The recapturable check and winning-alternative controls remain Best. Qd4 fork geometry alone does not change Miss.
- **Catastrophe.** The frozen bxc6 at phase62/qe6 ply 20 and Re7, Kd8, Na5 and Nb7 at analysis-stress plies 114, 136, 138 and 144 change to Blunder. The depth-18 comparative baselines are −584, −939, −1304, −1240 and −598 cp. The node-limited searches already found forced losses at three stress positions. Mate-distance deterioration stays on its existing path. The immediate mate fact remains available. Qe6 at ply 18 and the viable Fool’s Mate error still qualify. Recorded short mating runs also reject provisional, unmatched and low-chance baselines and preserve prior exceptional grades.

The [tests](../../tests/connected-amendments.test.js) replay roots and prefixes, invert colours, enumerate the decoy reply and reject stale, partial, shallow and incompatible alternatives. Independent editorial review of the resulting dialogue remains required. The sample is too small for population false-positive or false-negative rates.

## Reproduction

Run from the repository root with Node 24. Generate the three independent score files with `node scripts/phase62-search.mjs` using `--language-holdout`, `--rc-holdout` and `--closure-holdout` followed by a separate output path each. The review ZIP includes the exact score files. Run each classifier on the identical input tuples returned by `review(name, false, undefined, undefined, scores)` from [phase62-games](../../scripts/phase62-games.mjs). Use the default scores for the frozen set. The Full reference comparison uses neutral rating 1200. The historical trials apply to the pre-amendment checkout.

```sh
node scripts/connected-reference.mjs > /tmp/comparative.json
node scripts/connected-reference.mjs --amendments > /tmp/amendments.json
node scripts/connected-calibration.mjs /tmp/comparative.json --holdout /tmp/holdout.json
node --test tests/connected-amendments.test.js tests/intelligence-phase62.test.js
```
