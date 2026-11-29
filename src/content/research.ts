// Every number or research claim shown on stage lives here, with its source line.
// verified: false means the source still needs checking before the show. The stage then shows
// "Source to confirm" in chilli, so it is impossible to miss in rehearsal.

export interface ResearchItem {
  /** What appears on stage. */
  value?: string;
  label: string;
  /** The source line shown under it. null means no source yet. */
  source: string | null;
  verified: boolean;
}

/** Scene 7: the spreadsheet story. */
export const spreadsheet: ResearchItem = {
  label: "When spreadsheets arrived, jobs adding up numbers by hand shrank. Jobs explaining what the numbers mean grew.",
  source: "McKinsey Global Institute, Jobs lost, jobs gained (2017)",
  verified: false,
};

/** Scene 15: the hiring tool. */
export const hiringTool: ResearchItem = {
  label: "A hiring tool that learned from past CVs pushed women's CVs down the list. The company stopped using it.",
  source: "Reported by Reuters, October 2018",
  verified: true,
};

/**
 * Scene 22: the three counters. The blueprint gives the numbers but not what each one measures
 * or where it comes from. Fill in label and source before the first school.
 */
export const counters: ResearchItem[] = [
  { value: "11M", label: "What this number measures goes here", source: null, verified: false },
  { value: "70%+", label: "What this number measures goes here", source: null, verified: false },
  { value: "11x", label: "What this number measures goes here", source: null, verified: false },
];
