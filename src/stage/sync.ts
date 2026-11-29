import type { TrustChoice } from "../content/trust";
import type { TimerState } from "./timer";

/**
 * Stage and Notes talk over a BroadcastChannel on the same laptop, so they never need the internet.
 * The Stage is the single source of truth: Notes sends commands, the Stage applies them and
 * broadcasts its full state back.
 */
export const CHANNEL = "careers-show";

/** Window event that plays or pauses the current local video (key V, or the Notes button). */
export const VIDEO_TOGGLE = "careers:video-toggle";

export interface ShowState {
  index: number;
  build: number;
  blackout: boolean;
  votes: (TrustChoice | null)[];
  /** Scene 20: student ideas pinned from Notes. */
  pins: string[];
  timer: TimerState;
}

export type Command =
  | { type: "next" }
  | { type: "back" }
  | { type: "goto"; index: number; build?: number }
  | { type: "blackout" }
  | { type: "timer"; action: "toggle" | "reset" }
  | { type: "trust:majority"; step: number; choice: TrustChoice }
  | { type: "trust:clear" }
  | { type: "pin:add"; text: string }
  | { type: "pin:remove"; index: number }
  | { type: "pin:clear" }
  | { type: "video" }
  | { type: "rehearsal" }
  | { type: "hello" };

export type Message = { kind: "state"; state: ShowState } | { kind: "command"; command: Command };

/** Open the channel, or null in a browser without BroadcastChannel (the Stage still works alone). */
export function openChannel(onMessage: (m: Message) => void): { post: (m: Message) => void; close: () => void } | null {
  if (typeof BroadcastChannel === "undefined") return null;
  const ch = new BroadcastChannel(CHANNEL);
  ch.onmessage = (e: MessageEvent<Message>) => onMessage(e.data);
  return { post: (m) => ch.postMessage(m), close: () => ch.close() };
}
