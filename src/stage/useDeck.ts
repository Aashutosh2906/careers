import { useCallback, useEffect, useRef, useState } from "react";
import { rehearsal } from "./rehearsal";
import { VIDEO_TOGGLE } from "./sync";
import { timer } from "./timer";
import type { Scene } from "./types";

export interface DeckPosition {
  index: number;
  build: number;
}

export interface Deck extends DeckPosition {
  scene: Scene;
  /** +1 when the last move went forward, -1 when it went back. */
  direction: 1 | -1;
  blackout: boolean;
  next: () => void;
  back: () => void;
  goTo: (index: number, build?: number) => void;
  jumpToAct: (act: number) => void;
  toggleBlackout: () => void;
  toggleFullscreen: () => void;
  /** The contents menu (key M). While it is open, deck keys are paused. */
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Hash format: #<scene-id>/<build>, for example #02-the-question/1. */
function readHash(scenes: Scene[]): DeckPosition | null {
  const raw = decodeURIComponent(window.location.hash.replace(/^#\/?/, ""));
  if (!raw) return null;
  const [id, buildStr] = raw.split("/");
  let index = scenes.findIndex((s) => s.id === id);
  // Also accept a bare storyboard number, like #13
  if (index < 0 && /^\d+$/.test(id)) index = scenes.findIndex((s) => parseInt(s.id, 10) === parseInt(id, 10));
  if (index < 0) return null;
  const build = clamp(parseInt(buildStr ?? "0", 10) || 0, 0, scenes[index].builds);
  return { index, build };
}

function writeHash(scenes: Scene[], pos: DeckPosition) {
  const hash = `#${scenes[pos.index].id}${pos.build ? `/${pos.build}` : ""}`;
  if (window.location.hash !== hash) history.replaceState(null, "", hash);
}

function toggleFullscreen() {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen?.().catch(() => {});
}

/** Open (or focus) the presenter's Notes window. Called from a key press, so popup blockers allow it. */
export function openNotes() {
  window.open(import.meta.env.BASE_URL + "notes.html", "careers-notes", "popup,width=1280,height=800");
}

const NEXT_KEYS = new Set(["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"]);
const BACK_KEYS = new Set(["ArrowLeft", "ArrowUp", "PageUp", "Backspace"]);

/**
 * The deck engine: where we are in the show and how to move through it.
 * Keyboard: Right, Down, Space, Enter, PageDown = next build or scene.
 * Left, Up, PageUp, Backspace = back. Home, End = first, last scene.
 * 1 to 7 = start of that act (0 = pre-show). B or . = blackout. F = fullscreen. M = contents menu.
 * T = start or pause the activity timer. N = open the Notes window. V = play or pause a video.
 * R = rehearsal panel (Shift+R starts its count again).
 * PageUp and PageDown are what most USB clickers send.
 */
export function useDeck(scenes: Scene[]): Deck {
  const [pos, setPos] = useState<DeckPosition>(() => readHash(scenes) ?? { index: 0, build: 0 });
  const [direction, setDirection] = useState<1 | -1>(1);
  const [blackout, setBlackout] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Keep a ref so key handlers always see fresh state without re-binding.
  const state = useRef({ pos, blackout, menuOpen });
  state.current = { pos, blackout, menuOpen };

  const goTo = useCallback(
    (index: number, build = 0) => {
      const i = clamp(index, 0, scenes.length - 1);
      const b = clamp(build, 0, scenes[i].builds);
      const cur = state.current.pos;
      setDirection(i > cur.index || (i === cur.index && b >= cur.build) ? 1 : -1);
      setPos({ index: i, build: b });
    },
    [scenes],
  );

  const next = useCallback(() => {
    // While blacked out, the first press only brings the screen back.
    if (state.current.blackout) return setBlackout(false);
    const { index, build } = state.current.pos;
    if (build < scenes[index].builds) goTo(index, build + 1);
    else if (index < scenes.length - 1) goTo(index + 1, 0);
  }, [scenes, goTo]);

  const back = useCallback(() => {
    if (state.current.blackout) return setBlackout(false);
    const { index, build } = state.current.pos;
    if (build > 0) goTo(index, build - 1);
    // Like Keynote: stepping back into a scene lands on its fully built state.
    else if (index > 0) goTo(index - 1, scenes[index - 1].builds);
  }, [scenes, goTo]);

  const jumpToAct = useCallback(
    (act: number) => {
      const i = scenes.findIndex((s) => s.act === act);
      if (i >= 0) {
        setBlackout(false);
        goTo(i, 0);
      }
    },
    [scenes, goTo],
  );

  const toggleBlackout = useCallback(() => setBlackout((b) => !b), []);

  // Keyboard and clicker
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      // Let buttons inside a scene handle their own Space and Enter.
      if (t?.tagName === "BUTTON" && (e.key === " " || e.key === "Enter")) return;

      const key = e.key;
      if (key === "m" || key === "M") {
        setMenuOpen((o) => !o);
        setBlackout(false);
        e.preventDefault();
        return;
      }
      // The contents menu handles its own keys while it is open.
      if (state.current.menuOpen) {
        if (key === "Escape") {
          setMenuOpen(false);
          e.preventDefault();
        }
        return;
      }
      if (NEXT_KEYS.has(key) && !(key === " " && e.shiftKey)) next();
      else if (BACK_KEYS.has(key) || (key === " " && e.shiftKey)) back();
      else if (key === "Home") goTo(0, 0);
      else if (key === "End") goTo(scenes.length - 1, 0);
      else if (/^[0-7]$/.test(key)) jumpToAct(Number(key));
      else if (key === "b" || key === "B" || key === ".") toggleBlackout();
      else if (key === "f" || key === "F") toggleFullscreen();
      else if (key === "t" || key === "T") timer.toggle();
      else if (key === "n" || key === "N") openNotes();
      else if (key === "v" || key === "V") window.dispatchEvent(new Event(VIDEO_TOGGLE));
      else if (key === "r" || key === "R") {
        if (e.shiftKey) rehearsal.reset();
        else rehearsal.toggle();
      }
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, back, goTo, jumpToAct, toggleBlackout, scenes.length]);

  // Position to URL hash
  useEffect(() => writeHash(scenes, pos), [scenes, pos]);

  // URL hash to position (typing a hash or pressing back in the browser)
  useEffect(() => {
    const onHash = () => {
      const p = readHash(scenes);
      const cur = state.current.pos;
      if (p && (p.index !== cur.index || p.build !== cur.build)) goTo(p.index, p.build);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [scenes, goTo]);

  const scene = scenes[pos.index];
  useEffect(() => {
    document.title = `${scene.title} · Careers in AI`;
  }, [scene]);

  return { ...pos, scene, direction, blackout, next, back, goTo, jumpToAct, toggleBlackout, toggleFullscreen, menuOpen, setMenuOpen };
}
