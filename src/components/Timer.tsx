import type { CSSProperties } from "react";
import { timerText } from "../content/script";
import { formatTime, remaining, useNow, useTimer } from "../stage/timer";

const WARN_MS = 30_000;

/**
 * The big activity countdown. Press T to start or pause (or use the Notes window).
 * Cream while there is time, chilli in the last 30 seconds, and "Time's up!" at zero.
 */
export function Timer({ style }: { style?: CSSProperties }) {
  const t = useTimer();
  const now = useNow(t.running);
  if (!t.duration) return null;

  const left = remaining(t, now);
  const done = left <= 0;
  const warn = left <= WARN_MS;
  const paused = !t.running && left < t.duration && !done;
  const progress = t.duration ? left / t.duration : 0;

  return (
    <div
      role="timer"
      aria-live="off"
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr",
        alignItems: "center",
        gap: 32,
        padding: "20px 36px",
        borderRadius: 28,
        background: warn ? "var(--chilli)" : "rgba(250,246,236,0.08)",
        border: warn ? "none" : "2px solid rgba(250,246,236,0.18)",
        color: "var(--cream)",
        transition: "background 400ms",
        boxShadow: warn ? "var(--paper-shadow)" : "none",
        ...style,
      }}
    >
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: done ? 72 : 120, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
        {done ? timerText.done : formatTime(left)}
      </span>
      <div style={{ display: "grid", gap: 12 }}>
        {/* a bar that empties as time runs out */}
        <span style={{ height: 16, borderRadius: 99, background: "rgba(250,246,236,0.18)", overflow: "hidden" }}>
          <span
            style={{
              display: "block",
              height: "100%",
              width: `${progress * 100}%`,
              background: warn ? "var(--cream)" : "var(--marigold)",
              borderRadius: 99,
              transition: "width 250ms linear",
            }}
          />
        </span>
        {paused && <span style={{ fontSize: "var(--size-body-min)", fontWeight: 700, opacity: 0.85 }}>{timerText.paused}</span>}
      </div>
    </div>
  );
}
