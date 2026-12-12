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
    enthusiastic: ['{tacticalDetail}', 'There’s a concrete idea here. {tacticalDetail}'],
    analytical: ['{tacticalDetail}'],
    uninterested: ['{tacticalDetail}'],
    'uninterested-but-interested': ['Oh, that matters. {tacticalDetail}', 'Now I see it. {tacticalDetail}'],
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
  'variation-weaker': {
    enthusiastic: ['The recorded {originalMove} holds up better here.'],
    analytical: ['The recorded {originalMove} keeps a better position.'],
    uninterested: ['The game’s {originalMove} was stronger.'],
    'uninterested-but-interested': ['I’d go back to the game’s {originalMove} here.'],
  },
  'variation-repeat-original-error': {
    enthusiastic: ['That repeats the game’s error. Check the reply before trying again.'],
    analytical: ['This repeats the recorded error from the same position.'],
    uninterested: ['Same move, same problem.'],
    'uninterested-but-interested': ['We’ve been here before. The reply is still there.'],
  },
  'variation-improve-on-blunder': {
    enthusiastic: ['Better than the game’s {originalMove}. There’s still a stronger option to find.'],
    analytical: ['This improves on {originalMove}, though a stronger continuation remains.'],
    uninterested: ['An improvement on {originalMove}. There’s a better move.'],
    'uninterested-but-interested': ['Better than {originalMove}. I’m still leaving the board out for another try.'],
  },
  'variation-find-preferred': {
    enthusiastic: ['You found a stronger move than {originalMove}, and it led the search.'],
    analytical: ['This improves on {originalMove} and leads the lines compared here.'],
    uninterested: ['Better than {originalMove}. Top choice here.'],
    'uninterested-but-interested': ['I’d take this over {originalMove}. It leads the search, too.'],
  },
  'quiet-evidence': {
    enthusiastic: ['Let’s see what the next move brings.', 'There’s more to learn from how the position develops.'],
    analytical: ['The next reply gives more context.', 'Watch how the position develops from here.'],
    uninterested: ['On to the next move.', 'We can move on.'],
    'uninterested-but-interested': ['I’m still here. Let’s see the reply.', 'All right, what happens next?'],
  },
};
