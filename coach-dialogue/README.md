# BestMove coach dialogue

The v4.1 Markdown Bible and companion JSON replace the v3 bank. They contain 343 scenario and detail pools, 2,467 variants and 195 registered fields. Game Review offers Enthusiastic, Analytical, Uninterested, and Uninterested but Interested. Enthusiastic is the default.

## Updating the live catalogue

- Update the Bible and companion JSON together. The builder checks IDs, persona coverage, registered fields and counts.
- Review new claims against the facts and variant guards the site can verify. Update `approved-variants.txt` and its source checksum. Unsupported guards and numerical evaluation fields are excluded from the production build.
- Run `npm run coach:build` and `npm test`. The published catalogue is an evidence-gated subset. Adding a pool to the authoring source alone does not activate it.

## Selection

Game Review classifies each completed ply before choosing how to talk about it. Enthusiastic can use literal observations, reactions and scheduled deadpan on quiet moves. Analytical uses concrete chess facts. Uninterested gives brief responses. Uninterested but Interested uses authored spectator reactions, with the mover and result taken from the actual game.

A deterministic ledger judges recent wording across scenario IDs, including aliased lines and optional sentences. Rendering rejects report-like fragments and raw evaluation numbers. Unsupported uniqueness claims and guarded scenarios stay dormant.

The missed-gift reaction checks the previous actual opponent move and both continuations. The preceding mistake must newly allow an immediate mate or a materially profitable capture, and the played response must substantially lose the opportunity. Available evidence is reused from the completed review.
