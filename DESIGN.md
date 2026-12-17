# BestMove interface

BestMove is a working chessboard for play, position analysis and game review. The board owns the first viewport and the tools follow its current position.

## Layout

Desktop keeps its navigation in the header and sizes a square board against the available viewport height. The adjacent analysis, review or game controls scroll independently. Below 736px, the board precedes settings and coaching in a single column. The mode rail stays within reach at the bottom, with safe-area spacing reserved for review actions.

## Visual system

Slate surfaces and a soft blue interaction accent frame the existing board palettes. Dark and light modes use the same hierarchy and each has its own contrast tokens. The shared UI uses Inter with tabular figures for scores and clocks. Dividers separate work areas. Selected tabs use a short underline, selected moves use a tint, and the board itself remains square.

Board art, move arrows and grade icons convey chess evidence. They belong on the board or next to the move they describe. Coaching and review summaries use the same surface and type scale as the rest of the workspace.

## Dialogs and actions

Dialogs use one surface with a compact heading, a visible focus ring and an undistorted page behind the scrim. Phone dialogs are full-width sheets, with the promotion choice centred near the board. Destructive confirmations start on Cancel. Review completion makes the annotated export the primary action.

The board toolbar keeps move navigation visible and groups infrequent commands in Board tools. Settings show common choices first, with board and preview details behind a disclosure. Guided review keeps Next prominent and gives Show line and Explain quiet text treatments.
