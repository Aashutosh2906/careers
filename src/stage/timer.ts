import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * The activity timer. The Stage owns it; the Notes window mirrors it over BroadcastChannel.
 * Times are wall-clock milliseconds, so both windows on the same laptop agree without ticking messages.
 */
export interface TimerState {
  /** Full length in ms. 0 means this scene has no timer. */
  duration: number;
  running: boolean;
  /** When a running timer reaches zero (Date.now() based). */
  endsAt: number | null;
  /** Time left while paused. */
  left: number;
}

let state: TimerState = { duration: 0, running: false, endsAt: null, left: 0 };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const timer = {
  get: () => state,
  /** Set up the timer for a scene: minutes, or null for none. Always starts paused and full. */
  load(minutes: number | null) {
    const d = minutes ? Math.round(minutes * 60_000) : 0;
    state = { duration: d, running: false, endsAt: null, left: d };
    emit();
  },
  toggle() {
    if (!state.duration) return;
    if (state.running) {
      state = { ...state, running: false, endsAt: null, left: remaining(state, Date.now()) };
    } else {
      const left = state.left > 0 ? state.left : state.duration;
      state = { ...state, running: true, endsAt: Date.now() + left, left };
    }
    emit();
  },
  reset() {
    state = { ...state, running: false, endsAt: null, left: state.duration };
    emit();
  },
  /** Notes window: copy the Stage's timer. */
  mirror(s: TimerState) {
    state = s;
    emit();
  },
};

// Handy for rehearsal checks from the browser console, in dev only.
if (import.meta.env.DEV) (window as unknown as { __timer: typeof timer }).__timer = timer;

export const remaining = (s: TimerState, now: number) => (s.running && s.endsAt != null ? Math.max(0, s.endsAt - now) : s.left);

export function useTimer(): TimerState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}

/** Re-render every `ms` while `active`, for countdown displays. */
export function useNow(active: boolean, ms = 200) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    setNow(Date.now());
    if (!active) return;
    const id = window.setInterval(() => setNow(Date.now()), ms);
    return () => window.clearInterval(id);
  }, [active, ms]);
  return now;
}

export const formatTime = (ms: number) => {
  const total = Math.ceil(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};
