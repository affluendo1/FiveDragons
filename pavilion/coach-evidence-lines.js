// Transitional lines for evidence that v4.2 could not express. The v5 bank can replace these pools.
export const evidenceLines = {
  'opening-identified': {
    enthusiastic: ['There it is, the {openingName}.', 'We’ve reached the {openingName}. See how the opening takes shape from here.'],
    analytical: ['The position identifies the {openingName}.', 'The move order has reached the {openingName}.'],
    uninterested: ['The {openingName}.', 'This is the {openingName}. We can carry on.'],
    'uninterested-but-interested': ['Oh, we’ve reached the {openingName}. All right, I’m watching.', 'The opening has a name now. The {openingName}, if you were wondering.'],
  },
  'opening-variation': {
    enthusiastic: ['That gives us the {openingName}. The opening’s getting more specific!', 'Now we’re in the {openingName}. This is the variation to look up if you study the game later.'],
    analytical: ['The opening can now be identified as the {openingName}.', 'The position has reached the {openingName}, a more specific match.'],
    uninterested: ['More specifically, the {openingName}.', 'The {openingName}, if we’re going into variations.'],
    'uninterested-but-interested': ['Oh, it’s the {openingName} now. I was paying attention.', 'We’ve narrowed it down to the {openingName}. Fine, I’ll admit I was curious.'],
  },
  'tactical-connection': {
    enthusiastic: ['{tacticalDetail}', '{tacticalDetail} Watch both squares in the line.'],
    analytical: ['{tacticalDetail}', '{tacticalDetail} The reply in the line matters here.'],
    uninterested: ['{tacticalDetail}', '{tacticalDetail} That’s the idea.'],
    'uninterested-but-interested': ['Hang on. {tacticalDetail}', '{tacticalDetail} All right, I see it now.'],
  },
  'variation-stronger': {
    enthusiastic: ['This improves on the game’s {originalMove}.'],
    analytical: ['On the same search depth, this improves on the recorded {originalMove}.'],
    uninterested: ['Better than the recorded {originalMove}.'],
    'uninterested-but-interested': ['I’d take this over the game’s {originalMove}.'],
  },
  'variation-near-equivalent': {
    enthusiastic: ['Another viable choice alongside the game’s {originalMove}.'],
    analytical: ['At this depth, the result is close to the recorded {originalMove}.'],
    uninterested: ['About as strong as the game’s {originalMove}.'],
    'uninterested-but-interested': ['The game’s {originalMove} holds up about as well.'],
  },
  'quiet-evidence': {
    enthusiastic: ['Let’s see what the next move brings.', 'There’s more to learn from how the position develops.'],
    analytical: ['The next reply gives more context.', 'Watch how the position develops from here.'],
    uninterested: ['On to the next move.', 'We can move on.'],
    'uninterested-but-interested': ['I’m still here. Let’s see the reply.', 'All right, what happens next?'],
  },
};
