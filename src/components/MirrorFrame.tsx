import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { PaperShadow, useSvgId } from "./svg";

const W = 960;
const H = 400;
// the glass sits inside the frame
const G = { x: 40, y: 70, w: 880, h: 290, r: 120 };

/** The road behind: towns, fields and a truck, all already travelled. Drawn in glass coordinates. */
function RoadBehind() {
  const hx = G.x + G.w / 2; // vanishing point
  const hy = G.y + 130;
  const bottom = G.y + G.h;
  return (
    <g>
      <rect x={G.x} y={G.y} width={G.w} height={G.h} fill="var(--stage-slate)" />
      {/* dawn glow low on the horizon */}
      <circle cx={hx + 220} cy={hy + 6} r={46} fill="var(--marigold)" opacity={0.85} />
      {/* far hills, then near fields */}
      <path d={`M${G.x} ${hy + 10} Q ${G.x + 200} ${hy - 50} ${G.x + 380} ${hy} T ${G.x + 700} ${hy - 10} T ${G.x + G.w} ${hy} V ${bottom} H ${G.x} Z`} fill="var(--cream)" opacity={0.12} />
      <path d={`M${G.x} ${hy + 40} Q ${G.x + 260} ${hy + 10} ${G.x + 460} ${hy + 30} T ${G.x + G.w} ${hy + 24} V ${bottom} H ${G.x} Z`} fill="var(--teal)" />
      {/* little paper houses and trees on both sides */}
      {[
        [G.x + 110, hy + 22, 1],
        [G.x + 190, hy + 30, 0.8],
        [G.x + 640, hy + 24, 0.9],
        [G.x + 720, hy + 30, 1.1],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x={-22} y={-26} width={44} height={30} fill="var(--cream)" />
          <path d="M-28 -24 L0 -46 L28 -24 Z" fill="var(--deep-slate)" />
          <rect x={-6} y={-12} width={12} height={16} fill="var(--stage-slate)" />
        </g>
      ))}
      {[
        [G.x + 290, hy + 36],
        [G.x + 560, hy + 34],
        [G.x + 820, hy + 44],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 3} y={y - 10} width={6} height={18} fill="var(--deep-slate)" />
          <circle cx={x} cy={y - 22} r={18} fill="var(--teal)" stroke="var(--deep-slate)" strokeWidth={3} />
        </g>
      ))}
      {/* the road shrinking back to where we came from */}
      <path d={`M${hx - 260} ${bottom} L${hx - 8} ${hy + 30} L${hx + 8} ${hy + 30} L${hx + 260} ${bottom} Z`} fill="var(--deep-slate)" />
      <path d={`M${hx - 260} ${bottom} L${hx - 8} ${hy + 30} M${hx + 8} ${hy + 30} L${hx + 260} ${bottom}`} stroke="var(--cream)" strokeWidth={4} />
      <path d={`M${hx} ${bottom} L${hx} ${hy + 34}`} stroke="var(--cream)" strokeWidth={5} strokeDasharray="18 16" opacity={0.7} />
      {/* a truck we already passed */}
      <g transform={`translate(${hx + 40} ${hy + 72})`}>
        <rect x={-26} y={-30} width={44} height={30} rx={4} fill="var(--cream)" />
        <rect x={18} y={-20} width={18} height={20} rx={3} fill="var(--chilli)" />
        <circle cx={-14} cy={2} r={6} fill="var(--deep-slate)" />
        <circle cx={24} cy={2} r={6} fill="var(--deep-slate)" />
      </g>
    </g>
  );
}

interface MirrorFrameProps {
  /** Something else to show in the glass, drawn in the 960x400 frame's coordinates. Defaults to the road behind. */
  children?: ReactNode;
  style?: CSSProperties;
}

/**
 * A car's rearview mirror: AI learns from the past. It sees the road already travelled,
 * never the road ahead.
 */
export function MirrorFrame({ children, style }: MirrorFrameProps) {
  const shadow = useSvgId("mirror-shadow");
  const clip = useSvgId("mirror-glass");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block", overflow: "visible", ...style }} role="img" aria-label="A rearview mirror showing the road behind">
      <defs>
        <PaperShadow id={shadow} dy={10} blur={10} />
        <clipPath id={clip}>
          <rect x={G.x} y={G.y} width={G.w} height={G.h} rx={G.r} />
        </clipPath>
      </defs>
      {/* mount on the windscreen */}
      <rect x={W / 2 - 22} y={0} width={44} height={60} rx={10} fill="var(--deep-slate)" />
      <rect x={W / 2 - 60} y={-6} width={120} height={22} rx={8} fill="var(--deep-slate)" />
      {/* frame */}
      <rect x={G.x - 24} y={G.y - 24} width={G.w + 48} height={G.h + 48} rx={G.r + 24} fill="var(--deep-slate)" filter={`url(#${shadow})`} />
      <motion.g clipPath={`url(#${clip})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
        {children ?? <RoadBehind />}
        {/* a sheen across the glass */}
        <path d={`M${G.x + 120} ${G.y} L${G.x + 260} ${G.y} L${G.x + 120} ${G.y + G.h} L${G.x - 20} ${G.y + G.h} Z`} fill="var(--cream)" opacity={0.08} />
      </motion.g>
      <rect x={G.x} y={G.y} width={G.w} height={G.h} rx={G.r} fill="none" stroke="var(--muted)" strokeWidth={4} opacity={0.5} />
    </svg>
  );
}
