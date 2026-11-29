import { useSyncExternalStore } from "react";
import type { TrustChoice } from "../content/trust";
import { trustSteps } from "../content/trust";

/**
 * The hand-raise majority for each staircase step (scene 13), read again by scene 14.
 * Kept for this browser tab only, so a reload mid-show keeps the room's answers.
 * The Notes window sends these over BroadcastChannel (trust:majority).
 */
const KEY = "careers.trustVotes";
type Votes = (TrustChoice | null)[];

function load(): Votes {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (Array.isArray(v) && v.length === trustSteps.length) return v;
  } catch {
    /* storage blocked: start empty */
  }
  return trustSteps.map(() => null);
}

let votes: Votes = load();
const listeners = new Set<() => void>();

function save() {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(votes));
  } catch {
    /* fine: votes still live in memory */
  }
  listeners.forEach((l) => l());
}

export function setTrustVote(step: number, choice: TrustChoice) {
  votes = votes.map((v, i) => (i === step ? choice : v));
  save();
}

export function clearTrustVotes() {
  votes = trustSteps.map(() => null);
  save();
}

export function useTrustVotes(): Votes {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => votes,
  );
}
