import { motion } from "motion/react";
import { graphics } from "../content/script";
import { Intern } from "./Intern";
import { PaperShadow, useSvgId } from "./svg";

type Who = "m" | "w";

/** A simple paper person: head and shoulders. Long hair marks the women's CVs. */
function Person({ who, x, y, s = 1 }: { who: Who; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="var(--stage-slate)">
      {who === "w" && <path d="M-17 -8 Q-18 -30 0 -30 Q18 -30 17 -8 L17 10 L-17 10 Z" />}
      <circle cx={0} cy={-12} r={12} fill={who === "w" ? "var(--muted)" : "var(--stage-slate)"} />
      {who === "m" && <path d="M-12 -16 Q0 -30 12 -16 Z" />}
      <path d="M-22 22 Q-22 2 0 2 Q22 2 22 22 Z" />
    </g>
  );
}

const PAST: Who[] = ["m", "m", "w", "m", "m", "m"];
const NEW: Who[] = ["w", "m", "w", "m", "m", "w"];

/**
 * Scene 15, the hiring tool. step 1: a stack of past CVs, mostly men. step 2: they feed the Intern,
 * which starts sorting new CVs. step 3: the women's CVs slide to the bottom.
 */
export function CVSort({ step }: { step: number }) {
  const shadow = useSvgId("cv-shadow");
  // rank of each new CV once the AI has "learned": men first, then women
  const sorted = NEW.map((w, i) => ({ w, i })).sort((a, b) => (a.w === b.w ? a.i - b.i : a.w === "m" ? -1 : 1));
  const rankOf = (i: number) => sorted.findIndex((r) => r.i === i);

  return (
    <svg viewBox="0 0 760 640" width="100%" style={{ display: "block", overflow: "visible" }} role="img" aria-label="A hiring AI learning from past CVs">
      <defs>
        <PaperShadow id={shadow} />
      </defs>

      {/* past CVs, fanned like a pile of paper */}
      <motion.g initial={false} animate={{ opacity: step >= 1 ? 1 : 0.15 }} filter={`url(#${shadow})`}>
        {PAST.map((w, i) => (
          <g key={i} transform={`translate(${40 + i * 12} ${110 + i * 46}) rotate(${(i % 2 ? 3 : -3) + i})`}>
            <rect width={150} height={110} rx={10} fill="var(--cream)" stroke="var(--deep-slate)" strokeOpacity={0.15} strokeWidth={2} />
            <Person who={w} x={40} y={52} />
            {[34, 56, 78].map((y) => (
              <rect key={y} x={76} y={y} width={56} height={8} rx={4} fill="var(--stage-slate)" opacity={0.22} />
            ))}
          </g>
        ))}
        <text x={120} y={630} textAnchor="middle" fontFamily="var(--font-body)" fontWeight={700} fontSize={34} fill="var(--cream)">
          {graphics.cvPast}
        </text>
      </motion.g>

      {/* the Intern in the middle, sorting at speed */}
      <g transform="translate(236 180)">
        <Intern pose={step >= 2 ? "fast" : "waiting"} size={250} still />
      </g>

      {/* new CVs as sorted by the AI */}
      <motion.g initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }} transition={{ duration: 0.4 }}>
        <text x={600} y={60} textAnchor="middle" fontFamily="var(--font-body)" fontWeight={700} fontSize={34} fill="var(--cream)">
          {graphics.cvNew}
        </text>
        {NEW.map((w, i) => {
          const slot = step >= 3 ? rankOf(i) : i;
          const flagged = step >= 3 && w === "w";
          return (
            <motion.g key={i} initial={false} animate={{ y: 90 + slot * 88 }} transition={{ type: "spring", stiffness: 140, damping: 20, delay: step >= 3 ? 0.08 * i : 0 }}>
              <rect x={450} width={300} height={72} rx={12} fill="var(--cream)" stroke={flagged ? "var(--chilli)" : "none"} strokeWidth={6} opacity={flagged ? 0.75 : 1} filter={`url(#${shadow})`} />
              <Person who={w} x={492} y={38} s={0.8} />
              {[24, 44].map((y) => (
                <rect key={y} x={530} y={y} width={180 - (y === 44 ? 50 : 0)} height={8} rx={4} fill="var(--stage-slate)" opacity={0.22} />
              ))}
            </motion.g>
          );
        })}
      </motion.g>
    </svg>
  );
}
