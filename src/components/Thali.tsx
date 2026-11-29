import { motion } from "motion/react";
import type { CSSProperties } from "react";
import type { Ingredient } from "../content/stories";
import { PaperShadow, useSvgId } from "./svg";

const KATORIS: { id: Ingredient; x: number; y: number; fill: string }[] = [
  { id: "ai", x: 270, y: 285, fill: "var(--ultramarine)" }, // AI skill: blue
  { id: "subject", x: 530, y: 285, fill: "var(--cream)" }, // subject expertise: cream
  { id: "human", x: 400, y: 515, fill: "var(--teal)" }, // human touch: teal
];
const BOWL = 118;
const INNER = 98;

interface ThaliProps {
  /** Fill level of each katori, 0 to 1. */
  fills: Record<Ingredient, number>;
  /** Dim the whole plate (one katori is empty, so the meal fails). */
  dim?: boolean;
  /** Ring this katori in chilli: the missing ingredient. */
  flash?: Ingredient | null;
  /** Height on stage. */
  size?: number;
  style?: CSSProperties;
}

/**
 * The career thali: a steel plate with three katoris. AI skill (blue), subject expertise (cream)
 * and human touch (teal). They multiply, so one empty katori dims the whole plate.
 */
export function Thali({ fills, dim = false, flash = null, size = 600, style }: ThaliProps) {
  const shadow = useSvgId("thali-shadow");
  return (
    <svg viewBox="0 0 800 800" width={size} height={size} style={{ display: "block", overflow: "visible", ...style }} role="img" aria-label="A thali with three katoris">
      <defs>
        <PaperShadow id={shadow} dy={8} blur={8} />
      </defs>
      <motion.g
        initial={false}
        animate={{ opacity: dim ? 0.38 : 1 }}
        transition={{ duration: 0.8 }}
        style={{ filter: dim ? "grayscale(0.8)" : "none", transition: "filter 800ms" }}
      >
        {/* steel plate with a raised rim */}
        <circle cx={400} cy={400} r={385} fill="var(--muted)" filter={`url(#${shadow})`} />
        <circle cx={400} cy={400} r={385} fill="none" stroke="var(--cream)" strokeWidth={6} opacity={0.45} />
        <circle cx={400} cy={400} r={335} fill="black" opacity={0.08} />

        {/* roti and rice, for a real-looking plate */}
        <g filter={`url(#${shadow})`}>
          <circle cx={170} cy={560} r={78} fill="var(--cream)" />
          {[
            [150, 540],
            [195, 575],
            [160, 600],
            [200, 530],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={9} fill="var(--deep-slate)" opacity={0.18} />
          ))}
          {[
            [620, 560, 40],
            [660, 590, 34],
            [600, 600, 32],
            [645, 530, 30],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="var(--cream)" />
          ))}
        </g>

        {KATORIS.map((k) => {
          const level = Math.max(0, Math.min(1, fills[k.id] ?? 0));
          return (
            <g key={k.id} filter={`url(#${shadow})`}>
              <circle cx={k.x} cy={k.y} r={BOWL} fill="var(--muted)" />
              <circle cx={k.x} cy={k.y} r={BOWL} fill="none" stroke="var(--cream)" strokeWidth={8} opacity={0.5} />
              <circle cx={k.x} cy={k.y} r={INNER} fill="var(--deep-slate)" />
              <motion.circle
                cx={k.x}
                cy={k.y}
                initial={false}
                animate={{ r: level > 0 ? INNER * (0.3 + 0.7 * level) : 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                fill={k.fill}
              />
            </g>
          );
        })}
      </motion.g>

      {/* the missing ingredient, ringed in chilli. It stays bright while the plate dims. */}
      {flash &&
        KATORIS.filter((k) => k.id === flash).map((k) => (
          <motion.circle
            key={k.id}
            cx={k.x}
            cy={k.y}
            r={BOWL + 14}
            fill="none"
            stroke="var(--chilli)"
            strokeWidth={14}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.3, 1, 0.3, 1] }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
        ))}
    </svg>
  );
}
