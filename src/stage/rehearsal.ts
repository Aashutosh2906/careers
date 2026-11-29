import { useSyncExternalStore } from "react";

/**
 * Rehearsal mode (key R): how long you have spent in each scene, to compare with the planned minutes.
 * Time is counted all the time; R only shows or hides the panel. Shift+R starts the count again.
 * Kept for this browser tab, so a reload in the middle of a rehearsal keeps the times.
 */
const KEY = "careers.rehearsal";

interface RehearsalState {
  visible: boolean;
  /** Milliseconds already spent in each scene, by scene id. */
  spent: Record<string, number>;
  /** The scene on screen now, and when it arrived (Date.now()). */
  current: string | null;
  since: number;
}

function load(): RehearsalState {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (v && typeof v.spent === "object" && typeof v.since === "number") return { visible: !!v.visible, spent: v.spent, current: v.current ?? null, since: v.since };
  } catch {
    /* storage blocked: start fresh */
  }
  return { visible: false, spent: {}, current: null, since: Date.now() };
}

let state = load();
const listeners = new Set<() => void>();

function set(next: RehearsalState) {
  state = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* fine: times still live in memory */
  }
  listeners.forEach((l) => l());
}

export const rehearsal = {
  /** Call when a scene arrives on the Stage. */
  enter(id: string) {
    if (state.current === id) return;
    const now = Date.now();
    const spent = { ...state.spent };
    if (state.current) spent[state.current] = (spent[state.current] ?? 0) + (now - state.since);
    set({ ...state, spent, current: id, since: now });
  },
  toggle() {
    set({ ...state, visible: !state.visible });
  },
  reset() {
    set({ ...state, spent: {}, since: Date.now() });
  },
};

/** Time spent in a scene so far, including the live part if it is on screen now. */
export const spentIn = (s: RehearsalState, id: string, now: number) => (s.spent[id] ?? 0) + (s.current === id ? now - s.since : 0);

export function useRehearsal(): RehearsalState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}
