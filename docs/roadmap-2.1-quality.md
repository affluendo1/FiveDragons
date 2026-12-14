# BestMove 2.1 application quality and state management

The quality workstream starts with the baseline. It can ship into the future 2.1 development line independently of history, grading or new copy. Home and Profile should use the same view lifecycle tests. [Development programme](ROADMAP-2.1.md)

## Initial issue inventory

| Issue and status | Evidence or reproduction | Severity and owner | Proposed resolution and close condition |
| --- | --- | --- | --- |
| Temporary variation remains active at its root. **Confirmed in source and model probe** | Open a review at a nonterminal recorded ply. Play another legal move. Step back with Previous. `dealer.js:seek` sends `trial.start` to `visitVariation`. `ReviewVariations.seek` clamps there and leaves `active` set. Probe with recorded `e4` and experimental `c5` returned cursor 1, start 1, active true after seek | High. Review model and navigation | Exit automatically through one restore operation on backward navigation to the unsaved root. Cancel search, restore exact recorded state, discard temporary continuation. Close with browser and model fixtures |
| Stale review UI after mobile tab switch. **Reported and awaiting mobile reproduction** | Enter a completed review on mobile, use Move/Graph/Overview and start a preview or experiment. Switch repeatedly among Game Review, Analyse and Play during search or playback. Capture which element, action, viewport, pane and timing leak. Source audit found DOM relocation and shared state, which are candidates for investigation. A local mobile playwright attempt could not start because the Chromium wrapper lacked its binary | High pending triage. View lifecycle and mobile layout | Reproduce and capture mode, ownership, portal location, focus and callback sequence first. Fix the responsible transition or stale publication and add a regression from the confirmed sequence |
| Unmatched verification incentive. **Confirmed sign asymmetry**, workload impact open | Matched context in the engine audit. The synthetic inferior played score misses the bonus. Verify independently via a real review trace | Engine quality | Use the verification workstream to compare candidate policies and prevent an unmeasured scheduler change. [Engine audit](roadmap-2.1-engine.md) |
| Lichess list availability. **Documented 2.0 provider limitation** | Some public username calls returned 404 for the browser in release testing, while an identified diagnostic got a response | High for proposed Home. Provider adapter | Establish supported browser or identified service path and graceful fallbacks without credentials. [Profile design](roadmap-2.1-profiles.md) |

Keep a reproducible inventory with environment and exact build, expected/actual, step capture, frequency, severity, owner, known scope, source or trace witness, root-cause hypothesis, fix branch, regression fixture and close evidence. Check for duplicate reports. Prioritise data loss, stale engine results and unusable core actions. Ship with no known release-blocking issue or critical state-management regression. Document lower-severity leftovers and their impact.

## Variation boundary and restoration

- Inspect `beginVariation`, `visitVariation`, `seek` and `resumeVariation` in `pavilion/dealer.js` and `draft/seek/leave/cancel` in `review-variation.js`. Current drafts contain copied rooted move prefixes and a session list capped at 24. `leave` cancels and clears `active` but leaves the registered item. Distinguish resuming from discarding. Add an explicit unsaved-versus-saved ownership check before any removal.
- Store one immutable anchor with original game/report identity, recorded ply, review pane, visible source, demonstration step if relevant, orientation, focus/scroll restoration key and settings revision. The recorded board is the destination on automatic exit. A trial created from Show line or Explain may carry its own engine prefix and needs an explicit recorded anchor. Restore the recorded board and its commentary, matching evaluation, arrows, move selection and navigation in one commit. Regular Return can preserve its explicit demonstration semantics.
- Use the effective target clamped to the legal range. For Previous (including keyboard and touch controls) and equivalent backward jumps to the unsaved original boundary, issue a single exit. A nested branch should expose its correct parent path while it remains inside an unsaved experiment, then exit when it reaches the original fork. Repeated exits become no-ops. Remove discarded temporary continuation and dependent transient selections, entries and teaching ledgers. Keep other unrelated saved review data and intentionally saved studies.
- Abort branch search, playback and stale callbacks before publishing restoration. Tag asynchronous completion with review identity, branch, position, view generation and cancellation state. Results after exit, replacing an alternative, Resume, closing the game or tab switch must fail eligibility. Reuse compatible original report data without regrading or restoring old experimental prose.

| Regression | Assertions |
| --- | --- |
| One-ply then multi-ply experiment, Previous via touch/button/keyboard | Continue in experiment until boundary; at boundary automatic restore with exact recorded board, text, scores, arrows, selected move and focus. Continue forward on original game |
| First/seek, repeated Previous at boundary, rapid alternating moves | One deterministic transition. No stale replay, duplicate history branch, wasted repeat engine start or stuck disabled control |
| Nested branch, recorded and engine demo roots, transposed final FEN | Preserve exact prefix and original anchor. Never compare by final board alone |
| Resolve engine promise before/after exit, ignored abort, stale error | Only current view and branch can receive data. Original score and report remain unchanged |
| View change, new import, reload and restored saved review | No mutation to PGN, library row or snapshot. Remove only the scoped unsaved continuation and preserve any saved analogue |
| Legacy manual Resume, Return, Escape, promotion dialog | Preserve intended control semantics, modal/focus restoration and correct legal root |

## Mobile lifecycle

Source audit starts at `setMode` and `displayReviewWorkspace`. `syncReviewLayout` moves the card, evaluation rail, history and transport between DOM parents at the compact breakpoint. Review state also uses timers, playback, reveal transitions, review selection and worker controllers. Reproduce on current 2.0, gather DOM parents and computed visibility for those elements, inspect open dialogs, focus and keyboard handlers, report revisions and pending callbacks. Check the compact media-query callback, pane transitions, review loading/unavailable state, restoration and initial navigation. Keep the issue at reported status until the trace identifies the failing transition.

Propose explicit enter/leave ownership and one render of a state snapshot per accepted navigation. On leave persist a valid recorded cursor and pane, end temporary playback or variation as appropriate, return shared DOM to its destination parent, hide review-only nodes and menus, restore focus and apply the destination scroll policy. Release view-owned timers, subscriptions and worker callbacks, preserving reusable report caches. On return, restore a compatible recorded snapshot or an honest loading state. Keep workbench (Analyse, Play, Review) state independent of the Home/Profile shell view. Inactive mode completions may populate a keyed cache when intentional but may never repaint or overwrite active interaction state.

Run on 320, 390, 844-landscape and 1366 CSS pixels, real iOS Safari and Android Chrome where available, plus desktop Chromium/Firefox/WebKit. Exercise rapid alternating tabs, rotation, back/forward, background/resume, slow worker and network, open dialogs, reduction of motion, touch gestures, modal Escape and keyboard controls. Use paused or delayed requests to make race ordering reproducible. Assert hidden/inert/DOM ownership and accessibility-tree state rather than only screenshots. Record first useful paint, long tasks, memory retention and search/callback counts across repeated mode transitions.

## Site-wide verification

| Area | Required coverage |
| --- | --- |
| Navigation and layout | Header, mobile bottom nav, Home/Profile routing, responsive/sticky layout, zoom, overflow, focus, pointer and keyboard controls, orientation and safe areas |
| Game Review | Imports and exact exports, file drop and manual PGN, scorecard, graph/grade consistency, arrows, move history and Explain/Show line/Return/Resume, loading/error/empty states, old snapshots and deduplication |
| Analyse and Play | Legal moves/setup, opening identification, line/spectrum/tactic overlays, engine start/cancel, changing strength, clock and terminal states, share/export |
| Settings and accessibility | Themes and palette, piece styles, language/screen-reader announcements, contrast, reduced motion, dialog focus traps, touch target size and options persistence |
| Providers and storage | Local and guest mode, both providers, malformed/restricted/unavailable responses, offline, quotas, corrupt cache, privacy controls and cross-platform identity isolation |
| Performance and reliability | Cold/warm loads, slow devices, cancellation stress, storage reopen/repair, worker memory, large games, long sessions and network isolation |

Extend `scripts/review-library-interface.py`, `importer-interface.py`, `release-interface.py` and worker tests using small deterministic fixtures plus separate live provider smoke tests. Add visual comparisons for hardest layout states and use assertions for state. Gate by reproducibility and severity before release. Scope rollback by independent commits where possible and rehearse restoring a coherent older shell and its assets. Confirm review storage, PGNs and method versions remain readable after either rollout direction.

## Future clock and feed regressions

Restore clocks at the exact recorded anchor with commentary and board state. Include delayed feeds, reconnects, wrong stream generation, duplicate final events, late archival completion and suspended worker resumption. Keep separate guest/manual review tests when all provider flags are off. [Spectate design](roadmap-2.1-spectate.md)
