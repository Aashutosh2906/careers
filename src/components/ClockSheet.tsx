import { motion } from "motion/react";
import { script } from "../content/script";
import { PaperShadow, useSvgId } from "./svg";

const t = script.spreadsheet;

/** A wall clock whose hands sweep once from 9 am to 5 pm: a whole working day of sums. */
function Clock({ size = 300 }: { size?: number }) {
  const shadow = useSvgId("clock-shadow");
  const r = 130;
  return (
    <svg viewBox="-150 -150 300 300" width={size} height={size} role="img" aria-label={t.clockLabel}>
      <defs>
        <PaperShadow id={shadow} />
      </defs>
      <circle r={r + 12} fill="var(--deep-slate)" filter={`url(#${shadow})`} />
      <circle r={r} fill="var(--cream)" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={-4} y={-r + 10} width={8} height={i % 3 ? 14 : 26} rx={3} fill="var(--stage-slate)" transform={`rotate(${i * 30})`} />
      ))}
      {/* Hour hand: 9 o'clock to 5 o'clock. Minute hand: eight full turns. Plays once. */}
      <motion.g initial={{ rotate: 270 }} animate={{ rotate: 510 }} transition={{ duration: 4, ease: "easeInOut" }}>
        {/* Invisible full-size circle: centres the group, so it turns round the middle of the clock */}
        <circle r={120} fill="none" />
        <rect x={-7} y={-72} width={14} height={80} rx={7} fill="var(--stage-slate)" />
      </motion.g>
      <motion.g initial={{ rotate: 0 }} animate={{ rotate: 360 * 8 }} transition={{ duration: 4, ease: "easeInOut" }}>
        <circle r={120} fill="none" />
        <rect x={-4.5} y={-108} width={9} height={116} rx={4.5} fill="var(--stage-slate)" />
      </motion.g>
      <circle r={11} fill="var(--stage-slate)" />
    </svg>
  );
}

const COLS = [150, 100, 120, 130];
const ROW_H = 52;

/** A small spreadsheet. With `run`, every cell fills in at once, in about a second. */
function Sheet({ run }: { run: boolean }) {
  const shadow = useSvgId("sheet-shadow");
  const w = COLS.reduce((a, b) => a + b, 0);
  const h = t.sheet.length * ROW_H;
  const xs = COLS.map((_, i) => COLS.slice(0, i).reduce((a, b) => a + b, 0));
  let n = 0;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label={t.sheetLabel} style={{ overflow: "visible" }}>
      <defs>
        <PaperShadow id={shadow} />
      </defs>
      <rect width={w} height={h} rx={14} fill="var(--cream)" filter={`url(#${shadow})`} />
      {/* Header row in ultramarine: the machine's side */}
      <path d={`M0 14 a14 14 0 0 1 14 -14 H${w - 14} a14 14 0 0 1 14 14 V${ROW_H} H0 z`} fill="var(--ultramarine)" />
      {t.sheet.map((_, ri) =>
        ri === 0 ? null : <line key={`r${ri}`} x1={0} x2={w} y1={ri * ROW_H} y2={ri * ROW_H} stroke="var(--stage-slate)" strokeOpacity={0.2} strokeWidth={2} />,
      )}
      {xs.slice(1).map((x) => (
        <line key={`c${x}`} x1={x} x2={x} y1={0} y2={h} stroke="var(--stage-slate)" strokeOpacity={0.2} strokeWidth={2} />
      ))}
      {t.sheet.map((row, ri) =>
        row.map((cell, ci) => {
          if (!cell) return null;
          const head = ri === 0;
          const last = ri === t.sheet.length - 1;
          const right = ci > 0;
          const i = n++;
          return (
            <motion.text
              key={`${ri}-${ci}`}
              x={right ? xs[ci] + COLS[ci] - 16 : xs[ci] + 16}
              y={ri * ROW_H + ROW_H / 2 + 11}
              textAnchor={right ? "end" : "start"}
              initial={false}
              animate={{ opacity: head || run ? 1 : 0 }}
              transition={{ duration: 0.15, delay: run && !head ? 0.15 + i * 0.04 : 0 }}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 32,
                fontWeight: head || last ? 800 : 600,
                fontVariantNumeric: "tabular-nums",
                fill: head ? "var(--cream)" : "var(--stage-slate)",
              }}
            >
              {cell}
            </motion.text>
          );
        }),
      )}
    </svg>
  );
}

/**
 * Scene 7: the clerk's day on a clock, then the "Run spreadsheet" button and a sheet that fills
 * in at once. `run` is true from the reveal click.
 */
export function ClockSheet({ run }: { run: boolean }) {
  const caption = { fontSize: "var(--size-body-min)", fontWeight: 600, textAlign: "center" } as const;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 72 }}>
      <div style={{ display: "grid", justifyItems: "center", gap: 18 }}>
        <Clock />
        <p style={caption}>{t.clockLabel}</p>
      </div>
      <motion.div
        aria-hidden
        initial={false}
        animate={run ? { scale: [1, 0.92, 1], opacity: 1 } : { scale: 1, opacity: 0.85 }}
        transition={{ duration: 0.35 }}
        style={{
          padding: "20px 34px",
          borderRadius: 18,
          background: "var(--ultramarine)",
          color: "var(--cream)",
          fontSize: "var(--size-body)",
          fontWeight: 700,
          whiteSpace: "nowrap",
          boxShadow: run ? "inset 0 4px 10px rgba(0,0,0,0.35)" : "var(--paper-shadow)",
        }}
      >
        {"▶"} {t.button}
      </motion.div>
      <div style={{ display: "grid", justifyItems: "center", gap: 18 }}>
        <Sheet run={run} />
        <motion.p initial={false} animate={{ opacity: run ? 1 : 0 }} transition={{ duration: 0.35, delay: run ? 0.9 : 0 }} style={caption}>
          {t.sheetLabel}
        </motion.p>
      </div>
    </div>
  );
}
