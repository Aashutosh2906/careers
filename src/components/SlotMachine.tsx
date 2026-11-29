import { motion } from "motion/react";
import type { Mashup } from "../content/mashups";
import { aiText } from "../content/script";

const ITEM_H = 150;
const CYCLES = 5;

/** One reel: a strip of words that spins and lands on `target`. */
function Reel({ words, target, spinKey, duration }: { words: string[]; target: number | null; spinKey: number; duration: number }) {
  const strip = target == null ? ["?"] : [...Array.from({ length: CYCLES }, () => words).flat(), words[target]];
  const end = -(strip.length - 1) * ITEM_H;
  return (
    <div
      style={{
        width: 400,
        height: ITEM_H,
        overflow: "hidden",
        borderRadius: 24,
        background: "var(--cream)",
        boxShadow: "inset 0 14px 18px -10px rgba(0,0,0,0.45), inset 0 -14px 18px -10px rgba(0,0,0,0.45)",
      }}
    >
      <motion.div
        key={spinKey}
        initial={{ y: 0 }}
        animate={{ y: end }}
        transition={{ duration, ease: [0.12, 0.6, 0.2, 1] }}
      >
        {strip.map((w, i) => (
          <div
            key={i}
            style={{
              height: ITEM_H,
              display: "grid",
              placeItems: "center",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 64,
              color: "var(--stage-slate)",
            }}
          >
            {w}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

interface SlotMachineProps {
  pairs: Mashup[];
  /** Which pair to land on, or null before the first spin (reels show "?"). */
  pair: number | null;
  /** Change this to spin again. */
  spinKey: number;
  /** Shows a small "Spin again" button when given. */
  onRespin?: () => void;
}

/**
 * The mash-up machine: two reels spin through the worlds in mashups.ts and land on one pair.
 * The right reel stops a beat after the left, like a real slot machine.
 */
export function SlotMachine({ pairs, pair, spinKey, onRespin }: SlotMachineProps) {
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 28,
          padding: 24,
          borderRadius: 40,
          background: "var(--deep-slate)",
          border: "4px solid rgba(250,246,236,0.18)",
          boxShadow: "var(--paper-shadow)",
        }}
      >
        <Reel words={pairs.map((p) => p.a)} target={pair} spinKey={spinKey} duration={1.8} />
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 96, color: "var(--marigold)", lineHeight: 1 }}>+</span>
        <Reel words={pairs.map((p) => p.b)} target={pair} spinKey={spinKey} duration={2.5} />
      </div>
      {onRespin && pair != null && (
        <button
          type="button"
          onClick={(e) => {
            onRespin();
            e.currentTarget.blur(); // give the keyboard back to the deck
          }}
          style={{
            position: "absolute",
            right: 0,
            top: "50%",
            translate: "0 -50%",
            font: "inherit",
            fontSize: "var(--size-caption)",
            fontWeight: 700,
            color: "var(--muted)",
            background: "transparent",
            border: "2px solid rgba(159,176,198,0.4)",
            borderRadius: 99,
            padding: "10px 22px",
            cursor: "pointer",
          }}
        >
          {aiText.spinAgain}
        </button>
      )}
    </div>
  );
}
