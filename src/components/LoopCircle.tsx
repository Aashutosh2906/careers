import { motion } from "motion/react";
import { PaperShadow, useSvgId } from "./svg";

const R = 170;
/** Stops sit at the top, right, bottom and left, in that order (clockwise). */
const ANGLES = [0, 90, 180, 270];
const pos = (deg: number, r = R) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r };
};

interface LoopCircleProps {
  /** The four stop words, clockwise from the top. */
  stops: string[];
  /** How many stops are lit: 0 to 4. The dot sits on the last lit stop. */
  lit: number;
}

/**
 * Scene 11: the Manager's Loop. A circle with four stops; each lights up in teal (the human side)
 * as a marigold ring travels round to it.
 */
export function LoopCircle({ stops, lit }: LoopCircleProps) {
  const shadow = useSvgId("loop-shadow");
  // Word positions just outside each stop.
  const labels = [
    { x: 0, y: -R - 68, anchor: "middle" as const },
    { x: R + 66, y: 15, anchor: "start" as const },
    { x: 0, y: R + 98, anchor: "middle" as const },
    { x: -R - 66, y: 15, anchor: "end" as const },
  ];
  return (
    <svg viewBox="-390 -285 780 570" width={780} height={570} role="img" aria-label={stops.join(", ")} style={{ overflow: "visible" }}>
      <defs>
        <PaperShadow id={shadow} />
      </defs>
      <circle r={R} fill="none" stroke="var(--cream)" strokeOpacity={0.3} strokeWidth={10} />
      {/* Chevrons between the stops show the loop runs clockwise. */}
      {ANGLES.map((a) => {
        const p = pos(a + 45);
        return (
          <path key={a} d="M-10 -14 L8 0 L-10 14" fill="none" stroke="var(--cream)" strokeOpacity={0.55} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${p.x} ${p.y}) rotate(${a + 45})`} />
        );
      })}
      {stops.map((word, i) => {
        const p = pos(ANGLES[i]);
        const on = i < lit;
        const l = labels[i];
        return (
          <g key={word}>
            <motion.circle
              cx={p.x}
              cy={p.y}
              r={34}
              initial={false}
              animate={{ fill: on ? "var(--teal)" : "var(--deep-slate)" }}
              transition={{ duration: 0.35 }}
              stroke="var(--cream)"
              strokeOpacity={on ? 0.9 : 0.35}
              strokeWidth={5}
              filter={`url(#${shadow})`}
            />
            <text x={p.x} y={p.y + 12} textAnchor="middle" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 34, fill: "var(--cream)", opacity: on ? 1 : 0.5 }}>
              {i + 1}
            </text>
            <motion.text
              x={l.x}
              y={l.y}
              textAnchor={l.anchor}
              initial={false}
              animate={{ opacity: on ? 1 : 0.45 }}
              transition={{ duration: 0.35 }}
              style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 44, fill: "var(--cream)" }}
            >
              {word}
            </motion.text>
          </g>
        );
      })}
      {/* The travelling marker: a marigold ring that rides the circle to the newest stop. */}
      <motion.g
        initial={false}
        animate={{ rotate: ANGLES[Math.max(0, lit - 1)], opacity: lit > 0 ? 1 : 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        {/* Invisible full-size circle: centres the group, so it turns round the middle of the loop */}
        <circle r={R + 47} fill="none" />
        <circle cx={0} cy={-R} r={47} fill="none" stroke="var(--marigold)" strokeWidth={7} />
      </motion.g>
    </svg>
  );
}
