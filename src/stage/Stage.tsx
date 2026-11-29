import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

export const STAGE_W = 1920;
export const STAGE_H = 1080;

function useFitScale() {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return scale;
}

/** Hide the mouse pointer after a short pause, so it never sits on the projector image. */
function useIdleCursor(ms = 2000) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let t = window.setTimeout(() => setIdle(true), ms);
    const wake = () => {
      setIdle(false);
      window.clearTimeout(t);
      t = window.setTimeout(() => setIdle(true), ms);
    };
    window.addEventListener("mousemove", wake);
    window.addEventListener("mousedown", wake);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("mousemove", wake);
      window.removeEventListener("mousedown", wake);
    };
  }, [ms]);
  return idle;
}

interface StageProps {
  children: ReactNode;
  blackout?: boolean;
  /** 0 to 1, drawn as a thin marigold line along the bottom of the stage. */
  progress?: number;
}

/**
 * A fixed 1920x1080 canvas, scaled to fit the window and letterboxed on stage slate.
 * Everything inside is laid out in stage pixels, so it looks the same on any screen.
 */
export function Stage({ children, blackout = false, progress }: StageProps) {
  const scale = useFitScale();
  const idle = useIdleCursor();

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "var(--stage-slate)",
        overflow: "hidden",
        cursor: idle ? "none" : "default",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: STAGE_W,
          height: STAGE_H,
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: "center center",
          background: "var(--stage-slate)",
          overflow: "hidden",
        }}
      >
        {children}

        {progress != null && (
          <div aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 6, background: "rgba(250,246,236,0.06)" }}>
            <motion.div
              initial={false}
              animate={{ scaleX: Math.max(0, Math.min(1, progress)) }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{ height: "100%", background: "var(--marigold)", transformOrigin: "left center" }}
            />
          </div>
        )}
      </div>

      {/* Blackout covers the whole window, letterbox included. */}
      <AnimatePresence>
        {blackout && (
          <motion.div
            key="blackout"
            aria-label="Screen blacked out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ position: "absolute", inset: 0, background: "var(--deep-slate)", zIndex: 100 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
