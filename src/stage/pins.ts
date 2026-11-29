import { useSyncExternalStore } from "react";

/**
 * Scene 20: the student ideas the presenter types into the Notes window.
 * The Stage owns the list (kept for this browser tab, so a reload keeps it); Notes sends pin commands.
 */
const KEY = "careers.pins";
/** The board fits this many ideas at 32px. */
export const MAX_PINS = 4;
/** Longest idea, in characters. Keeps each one to two lines on the board. */
export const MAX_PIN_LENGTH = 80;

function load(): string[] {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (Array.isArray(v)) return v.filter((x) => typeof x === "string").slice(0, MAX_PINS);
  } catch {
    /* storage blocked: start empty */
  }
  return [];
}

let pins: string[] = load();
const listeners = new Set<() => void>();

function save() {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(pins));
  } catch {
    /* fine: pins still live in memory */
  }
  listeners.forEach((l) => l());
}

export function addPin(text: string) {
  const t = text.trim().slice(0, MAX_PIN_LENGTH);
  if (!t || pins.length >= MAX_PINS) return;
  pins = [...pins, t];
  save();
}

export function removePin(index: number) {
  pins = pins.filter((_, i) => i !== index);
  save();
}

export function clearPins() {
  pins = [];
  save();
}

export function usePins(): string[] {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => pins,
  );
}
