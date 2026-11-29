// Activity 1: Would You Trust AI With Your Future? (scenes 13 and 14). Hand-raise only.

export type TrustChoice = "ai" | "suggest" | "out";

export const trustOptions: { id: TrustChoice; label: string; side: "ai" | "human" | "paper" }[] = [
  { id: "ai", label: "Let AI decide", side: "ai" },
  { id: "suggest", label: "AI suggests, human decides", side: "human" },
  { id: "out", label: "Keep AI out", side: "paper" },
];

/**
 * Shown on scene 14 only when no hand votes were recorded (for rehearsal), always labelled as an example.
 * It follows the usual pattern: trust in AI falls as the stakes rise.
 */
export const exampleVotes: TrustChoice[] = ["ai", "ai", "suggest", "suggest", "suggest", "out", "out"];

/** Seven steps, lowest stakes first. */
export const trustSteps: { question: string; short: string }[] = [
  { question: "Should AI pick the songs for your playlist?", short: "Your playlist" },
  { question: "Should AI plan your study timetable for the board exams?", short: "Study timetable" },
  { question: "Should AI check your maths homework?", short: "Maths homework" },
  { question: "Should AI mark your board exam answer sheet?", short: "Board exam marks" },
  { question: "Should AI read a patient's X-ray and say what is wrong?", short: "A patient's X-ray" },
  { question: "Should AI choose who gets a job?", short: "Who gets a job" },
  { question: "Should AI choose who gets a scholarship?", short: "Who gets a scholarship" },
];
