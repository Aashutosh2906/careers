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
 * Scene 22: US labour demand, 2025 to 2035, in millions of full-time equivalent jobs.
 * Checked on 29 Nov 2026 against the report's "At a glance" page, which carries Exhibit 7:
 * about 36M reduced, 41M created; 25M net out within the same occupations; 11M must move across
 * occupations; 16M openings filled from outside, including about 5M new labour market entrants;
 * more than 70% of workers need some reinvention because new tasks may take over 15% of their time.
 */
export const laborDemand = {
  reduced: 36,
  created: 41,
  /** Lost demand absorbed by growth inside the same occupations (both sides of the chart). */
  sameOccupation: 25,
  /** Workers who need to move to a different occupation. */
  switchOccupation: 11,
  /** New openings filled from outside the occupation (created minus sameOccupation). */
  fromOutside: 16,
  /** Part of fromOutside that goes to new entrants to the workforce. */
  newEntrants: 5,
  /** Share of workers who may need some reinvention, in percent ("more than"). */
  reinventShare: 70,
  /** New tasks may take more than this share of their time, in percent. */
  newTaskShare: 15,
};

export const laborDemandSource: ResearchItem = {
  label: "Change in US labour demand, 2025 to 2035",
  source:
    "McKinsey Global Institute, Workforce in motion: Skills and pathways to future jobs in the United States, Sept 2026 (Exhibit 7 and At a glance). US figures, full-time equivalent workers.",
  verified: true,
};
