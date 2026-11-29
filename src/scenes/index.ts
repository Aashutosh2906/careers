import type { Scene } from "../stage/types";

// Every file in an act folder whose name starts with its storyboard number (like 13-TrustStaircase.tsx)
// is a scene. They are picked up automatically and sorted by that number.
const modules = import.meta.glob<{ scene: Scene }>("./act*/[0-9]*.tsx", { eager: true });

export const scenes: Scene[] = Object.values(modules)
  .map((m) => m.scene)
  .sort((a, b) => parseInt(a.id, 10) - parseInt(b.id, 10));

// Contract checks while developing, so mistakes show in the console straight away.
if (import.meta.env.DEV) {
  // Handy for checking the show from the browser console.
  (window as unknown as { __scenes: unknown }).__scenes = scenes.map((s) => ({ id: s.id, builds: s.builds }));
  const seen = new Set<string>();
  for (const s of scenes) {
    if (seen.has(s.id)) console.warn(`[scenes] Duplicate scene id: ${s.id}`);
    seen.add(s.id);
    if (s.notes.length !== s.builds + 1) {
      console.warn(`[scenes] ${s.id}: has ${s.builds} builds, so it needs ${s.builds + 1} notes (one per build), but has ${s.notes.length}.`);
    }
  }
}
