import { motion } from "motion/react";
import type { CSSProperties } from "react";
import type { TrustChoice } from "../content/trust";
import { trustOptions } from "../content/trust";
import { HandGlyph, PaperShadow, useSvgId } from "./svg";

const W = 1000;
const H = 700;
const BAR_H = 72;
const RISE = 92;
const RUN = 46;
const HAND_R = 28;

/** Fill and glyph colour for each option: blue = AI, teal = human, cream = keep AI out. */
export const optionColours: Record<TrustChoice, { bg: string; fg: string }> = {
  ai: { bg: "var(--ultramarine)", fg: "var(--cream)" },
  suggest: { bg: "var(--teal)", fg: "var(--cream)" },
  out: { bg: "var(--cream)", fg: "var(--stage-slate)" },
};

const barY = (i: number) => H - 20 - BAR_H - i * RISE;
const barX = (i: number) => i * RUN;
const handX = (k: number) => W - 36 - (2 - k) * 72;

interface TrustStaircaseProps {
  steps: { short: string }[];
  /** Step being asked now, 1 to 7. 0 means none lit yet. */
  active?: number;
  /** The room's majority for each step, or null. */
  markers: (TrustChoice | null)[];
  /** Scene 14: zoom out and join the markers into one line. */
  zoomOut?: boolean;
  style?: CSSProperties;
}

/**
 * The trust staircase: seven decisions, lowest stakes at the bottom. Each step has three hand icons
 * (Let AI decide, AI suggests and human decides, Keep AI out). A marigold marker drops onto the
 * room's majority. In zoom-out mode the markers join into a line.
 */
export function TrustStaircase({ steps, active = 0, markers, zoomOut = false, style }: TrustStaircaseProps) {
  const shadow = useSvgId("stairs-shadow");
  const order = trustOptions.map((o) => o.id);
  const points = markers
    .map((m, i) => (m ? { x: handX(order.indexOf(m)), y: barY(i) + BAR_H / 2 } : null))
    .filter((p): p is { x: number; y: number } => p !== null);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block", overflow: "visible", ...style }} role="img" aria-label="The trust staircase">
      <defs>
        <PaperShadow id={shadow} />
      </defs>
      <motion.g
        initial={zoomOut ? { scale: 1.12, opacity: 0.6 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ originX: 0.5, originY: 0.5 }}
      >
        {steps.map((s, i) => {
          const isActive = !zoomOut && active === i + 1;
          const reached = zoomOut || i + 1 <= active || markers[i] !== null;
          const y = barY(i);
          const x = barX(i);
          return (
            <g key={s.short}>
              <rect
                x={x}
                y={y}
                width={W - x}
                height={BAR_H}
                rx={14}
                fill={isActive ? "var(--cream)" : reached ? "rgba(250,246,236,0.16)" : "rgba(250,246,236,0.06)"}
                stroke={isActive ? "var(--marigold)" : "none"}
                strokeWidth={5}
                filter={`url(#${shadow})`}
                style={{ transition: "fill 350ms" }}
              />
              <text
                x={x + 24}
                y={y + BAR_H / 2 + 11}
                fontFamily="var(--font-body)"
                fontWeight={isActive ? 800 : 600}
                fontSize={32}
                fill={isActive ? "var(--stage-slate)" : "var(--cream)"}
                opacity={reached ? 1 : 0.45}
              >
                {s.short}
              </text>
              {order.map((id, k) => {
                const c = optionColours[id];
                const chosen = markers[i] === id;
                const dim = zoomOut ? !chosen : !isActive && !chosen;
                return (
                  <g key={id} transform={`translate(${handX(k)} ${y + BAR_H / 2})`} opacity={dim ? 0.3 : 1} style={{ transition: "opacity 350ms" }}>
                    <circle r={HAND_R} fill={c.bg} stroke={id === "out" ? "var(--stage-slate)" : "none"} strokeWidth={2} />
                    <HandGlyph size={34} fill={c.fg} />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* the line the room drew */}
        {zoomOut && points.length > 1 && (
          <motion.polyline
            points={points.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="var(--marigold)"
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.6, ease: "easeInOut" }}
          />
        )}

        {/* majority markers drop onto the chosen hand */}
        {markers.map((m, i) =>
          m ? (
            <motion.g
              key={`${i}-${m}`}
              initial={{ y: -320, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <circle cx={handX(order.indexOf(m))} cy={barY(i) + BAR_H / 2} r={HAND_R + 10} fill="none" stroke="var(--marigold)" strokeWidth={7} filter={`url(#${shadow})`} />
            </motion.g>
          ) : null,
        )}
      </motion.g>
    </svg>
  );
}
