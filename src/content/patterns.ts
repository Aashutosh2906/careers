// Activity 2, Round 1: Finish the pattern (scene 18), drawn by NextWordBars.tsx.
// The percentages are a made-up illustration of how a model ranks next words, not real model output.

export interface PatternRound {
  prompt: string;
  /** [word, percent] from most to least likely. */
  options: [string, number][];
  /** Index of the word the AI picks. */
  pick: number;
  /** True when the AI's pick is wrong for this room. */
  wrong: boolean;
  note: string;
}

export const patternRounds: PatternRound[] = [
  {
    prompt: "Twinkle, twinkle, little",
    options: [["star", 92], ["bat", 3], ["light", 2]],
    pick: 0,
    wrong: false,
    note: "Easy. The AI has seen this line millions of times.",
  },
  {
    prompt: "Better late than",
    options: [["never", 89], ["sorry", 4], ["early", 2]],
    pick: 0,
    wrong: false,
    note: "It picks what *usually* comes next.",
  },
  {
    prompt: "The best snack in our school canteen is",
    options: [["pizza", 31], ["samosa", 24], ["chips", 18]],
    pick: 0,
    wrong: true,
    note: "Wrong! It doesn't know *your* canteen. It only knows what is common.",
  },
];
