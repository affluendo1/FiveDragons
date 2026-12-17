# Bible 5.2 additional holdout gate

Add the fifth owner game and sixth original production review to the private regression set. The cumulative owner set has 309 unique half-moves and 358 original rendered decisions. This game remains outside threshold selection. The contained changes below provide new fallback evidence and a regression baseline for integration. The incoming 5.2 catalogue still requires independent exact-fingerprint review of its actual rendered claims and permitted uses.

## Comparable engine replay

All 78 plies were searched using Stockfish 19 Full WASM, depth 17, one thread, 32 MiB hash, and a fresh hash per root. The replay uses unrestricted MultiPV 3 when available and pairs the initial preferred root with the played root when necessary. Scores below are White-centric and display best available → played. The production export was a timed browser run. Where the played move is already the best move, one evaluation is shown.

| Ply | Production 2.1.1 | Amended 5.2 | Integration check |
| --- | --- | --- | --- |
| 5...Nxe4 | Mistake, +0.31 → +1.95 | Mistake, +0.11 → +1.80 | It gives White the favourable opportunity found on the next root. |
| 6.Bc4 | Blunder, +2.18 → −0.09 | Miss, +2.11 → −0.02 | The searched Qe2 line can win a knight. The played move gives up the opportunity without creating a decisively lost position. |
| 7.Nxf7 | Blunder, +1.21 → −4.43 | Blunder, +1.35 → −3.92 | Geometric queen-and-rook fork. The recorded knight capture stops it. The fresh played-root continuation starts with a queen check instead. |
| 12...Na5 | Blunder, −5.87 → +0.60 | Miss, −5.85 → +0.96 | Black lost a substantial winning position without moving into a decisively lost one. |
| 13.Qe2 | Blunder, +1.15 → −8.09 | Blunder, +1.07 → −8.07 | The rook captures the queen. This is a new material vulnerability and a decisive loss. |
| 16.Re8+ | Best, −7.63 | Best, −7.77 | Useful local resource. If the queen takes the checking rook, the other rook can recapture the queen. Competing defences and overall standing remain separate. |
| 17.Rxe8+ | Best, −7.71 | Best, −7.58 | Completes the favourable transaction while White is still losing. |

## Required wording and replay checks

- Keep fork geometry, recorded refutation, and the preferred sampled engine reply separate. At 7.Nxf7 the actual answer is ...Nxf7. The sampled queen check is ...Qe7+. Only the actual move belongs in the recorded transaction.
- Credit each maximal consecutive same-square exchange on its closing ply. At 8...Kxf7, White has taken a pawn and knight and lost a knight and bishop for **−2**. At 14.Rxe2, White has taken a rook and lost a queen for **−4**. At 17.Rxe8+, White has taken a queen and lost a rook for **+4**. These are local White-relative deltas. Test against stale links and later recaptures. Keep prospective bounded engine samples separate.
- Explain 16.Re8+ as a conditional rook-for-queen resource with a legal recapture. Keep any mating or forced-response claim inactive unless a separate route proves it. The player's intention is unavailable to the runtime.
- Put the passed pawn’s progress, the actual queen promotion at 36...b1=Q, and the subsequent searched mating lines ahead of generic central control. At 39...Qg4#, the bishop protects the checking queen on the terminal board. The king cannot take the queen. This is a queen-and-bishop mate. Re-run this position against the incoming editorial bank, including a negative geometry control.
- The fallback replay exercised 12 combinations of personality and viewing side, 936 ordinary/Explain decisions. There were zero exact ordinary/Explain repetitions and zero notation leaks, with four same-proposition flags per configuration. The tags are a semantic proxy and do not replace editorial review. Some quiet approaches in the conversion still lack specific consequences. Interrupted, multi-square or otherwise unsettled transactions, an inference of intent and universal claims about the opponent’s defence remain outside this adapter.
- In the final release report, compare the approved candidate's actual Coach and Explain strings with the production and amended evidence. Report recorded-material correctness, ineffective-tactic separation, mating geometry, exact repetition, manually assessed semantic redundancy, and unresolved claims. Require the current publication safeguards and independent approval.
