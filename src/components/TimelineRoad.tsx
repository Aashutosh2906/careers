import { AnimatePresence, motion } from "motion/react";
import type { CSSProperties } from "react";
import { PaperShadow, textWidth, useSvgId } from "./svg";

const W = 1640;
const H = 480;
const ROAD_TOP = 300; // road band runs from here...
const ROAD_BOTTOM = 384; // ...to here

interface Milestone {
  name: string;
  when: string;
}

interface TimelineRoadProps {
  milestones: Milestone[];
  /**
   * "overview" shows the whole road with its signposts.
   * A number zooms in on that era (0 = machines, 1 = computers and internet, 2 = AI).
   */
  view: "overview" | number;
  /** Overview: how many signposts are up so far. */
  shown?: number;
  /** Era view: tasks sitting on the road. */
  tasks?: string[];
  /** Era view: true once the tasks have fallen off the road. */
  fallen?: boolean;
  /** Era view: new jobs that sprout beside the road. */
  jobs?: string[];
  /** Era view: true once the jobs have grown. */
  grown?: boolean;
  /** Era view: soft fog over the road ahead, with a question mark sprout. */
  fog?: boolean;
  style?: CSSProperties;
}

const SPRING = { type: "spring", stiffness: 260, damping: 18 } as const;

function Signpost({ x, m, ai, delay = 0 }: { x: number; m: Milestone; ai: boolean; delay?: number }) {
  const size = 34;
  const w = Math.max(textWidth(m.name, size), textWidth(m.when, 26, 500)) + 56;
  return (
    <motion.g
      initial={{ scaleY: 0, opacity: 0 }}
      animate={{ scaleY: 1, opacity: 1 }}
      exit={{ scaleY: 0, opacity: 0 }}
      transition={{ ...SPRING, delay }}
      style={{ originX: 0.5, originY: 1 }}
    >
      <rect x={x - 7} y={150} width={14} height={ROAD_TOP - 150 + 6} rx={4} fill="var(--cream)" />
      <rect x={x - w / 2} y={96} width={w} height={108} rx={18} fill={ai ? "var(--ultramarine)" : "var(--cream)"} />
      <text x={x} y={146} textAnchor="middle" fontFamily="var(--font-body)" fontWeight={800} fontSize={size} fill={ai ? "var(--cream)" : "var(--stage-slate)"}>
        {m.name}
      </text>
      <text x={x} y={184} textAnchor="middle" fontFamily="var(--font-body)" fontWeight={500} fontSize={26} fill={ai ? "var(--cream)" : "var(--stage-slate)"} opacity={0.8}>
        {m.when}
      </text>
    </motion.g>
  );
}

/** A tile on the road. When the era turns, it tips and falls off the road. */
function TaskTile({ x, text, fallen, i }: { x: number; text: string; fallen: boolean; i: number }) {
  const w = textWidth(text, 32, 600) + 56;
  return (
    <motion.g
      initial={false}
      animate={fallen ? { y: 260, rotate: i % 2 ? 16 : -14, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }}
      transition={fallen ? { duration: 0.9, ease: [0.5, 0, 0.9, 0.6], delay: i * 0.18 } : { duration: 0.35 }}
      style={{ originX: 0.5, originY: 0.5 }}
    >
      <rect x={x - w / 2} y={ROAD_TOP + 6} width={w} height={70} rx={14} fill="var(--cream)" />
      <text x={x} y={ROAD_TOP + 52} textAnchor="middle" fontFamily="var(--font-body)" fontWeight={600} fontSize={32} fill="var(--stage-slate)">
        {text}
      </text>
    </motion.g>
  );
}

/** A new job growing beside the road: a teal stem and leaves, with a label tag on top. */
function Sprout({ x, text, tall, i, question = false }: { x: number; text: string; tall: boolean; i: number; question?: boolean }) {
  const stem = tall ? 210 : 120;
  const topY = ROAD_TOP - stem;
  const w = textWidth(text, 32) + 44;
  const d = 0.12 * i;
  return (
    <g>
      <motion.g
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        exit={{ scaleY: 0, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: d }}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path d={`M${x} ${ROAD_TOP} C ${x - 14} ${ROAD_TOP - stem * 0.5}, ${x + 14} ${topY + stem * 0.3}, ${x} ${topY + 30}`} stroke="var(--teal)" strokeWidth={10} fill="none" strokeLinecap="round" />
        <ellipse cx={x - 26} cy={ROAD_TOP - stem * 0.45} rx={28} ry={13} fill="var(--teal)" transform={`rotate(-30 ${x - 26} ${ROAD_TOP - stem * 0.45})`} />
        <ellipse cx={x + 26} cy={ROAD_TOP - stem * 0.65} rx={28} ry={13} fill="var(--teal)" transform={`rotate(30 ${x + 26} ${ROAD_TOP - stem * 0.65})`} />
      </motion.g>
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ ...SPRING, delay: d + 0.45 }}
        style={{ originX: 0.5, originY: 1 }}
      >
        {question ? (
          <text x={x} y={topY + 34} textAnchor="middle" fontFamily="var(--font-display)" fontWeight={800} fontSize={130} fill="var(--marigold)">
            ?
          </text>
        ) : (
          <>
            <rect x={x - w / 2} y={topY - 38} width={w} height={62} rx={31} fill="var(--teal)" stroke="var(--cream)" strokeWidth={3} />
            <text x={x} y={topY + 3} textAnchor="middle" fontFamily="var(--font-body)" fontWeight={700} fontSize={32} fill="var(--cream)">
              {text}
            </text>
          </>
        )}
      </motion.g>
    </g>
  );
}

/**
 * The road of work: a paper-cut road across three eras. Old tasks fall off it and new jobs sprout beside it.
 * Drawn on a 1640x480 canvas, so at full content width 1 unit = 1 stage pixel.
 */
export function TimelineRoad({ milestones, view, shown = 3, tasks = [], fallen = false, jobs = [], grown = false, fog = false, style }: TimelineRoadProps) {
  const shadow = useSvgId("road-shadow");
  const clip = useSvgId("road-clip");
  const blur = useSvgId("road-fog");
  const era = view === "overview" ? null : view;

  // Spread sprouts across the space right of the signpost, alternating tall and short so labels don't touch.
  const sproutX = (i: number, n: number) => 560 + ((W - 660) * (i + 0.5)) / n;
  const taskX = (i: number, n: number) => 640 + ((W - 760) * (i + 0.5)) / n;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block", overflow: "visible", ...style }} role="img" aria-label="The road of work">
      <defs>
        <PaperShadow id={shadow} />
        <clipPath id={clip}>
          <motion.rect x={0} y={-200} height={H + 400} initial={{ width: view === "overview" ? 0 : W }} animate={{ width: W }} transition={{ duration: 1.2, ease: "easeInOut" }} />
        </clipPath>
        <filter id={blur} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="36" />
        </filter>
      </defs>

      {/* paper hills behind the road, two layers of cream tint on slate */}
      <g filter={`url(#${shadow})`}>
        <path d={`M0 ${ROAD_TOP - 40} C 200 ${ROAD_TOP - 150}, 420 ${ROAD_TOP - 60}, 640 ${ROAD_TOP - 120} S 1080 ${ROAD_TOP - 60}, 1300 ${ROAD_TOP - 140} S 1560 ${ROAD_TOP - 70}, ${W} ${ROAD_TOP - 110} L ${W} ${ROAD_TOP + 20} L 0 ${ROAD_TOP + 20} Z`} fill="var(--cream)" opacity={0.05} />
        <path d={`M0 ${ROAD_TOP - 10} C 260 ${ROAD_TOP - 80}, 520 ${ROAD_TOP - 20}, 820 ${ROAD_TOP - 70} S 1300 ${ROAD_TOP - 10}, ${W} ${ROAD_TOP - 60} L ${W} ${ROAD_TOP + 20} L 0 ${ROAD_TOP + 20} Z`} fill="var(--cream)" opacity={0.07} />
        <path d={`M0 ${ROAD_BOTTOM} L ${W} ${ROAD_BOTTOM - 10} L ${W} ${H} L 0 ${H} Z`} fill="var(--deep-slate)" opacity={0.6} />
      </g>

      {/* the road itself draws in from the left */}
      <g clipPath={`url(#${clip})`} filter={`url(#${shadow})`}>
        <path d={`M0 ${ROAD_TOP - 8} C 500 ${ROAD_TOP - 24}, 1100 ${ROAD_TOP + 8}, ${W} ${ROAD_TOP - 12} L${W} ${ROAD_BOTTOM + 12} C 1100 ${ROAD_BOTTOM + 28}, 500 ${ROAD_BOTTOM - 4}, 0 ${ROAD_BOTTOM + 8} Z`} fill="var(--cream)" />
        <path d={`M0 ${ROAD_TOP} C 500 ${ROAD_TOP - 16}, 1100 ${ROAD_TOP + 16}, ${W} ${ROAD_TOP - 4} L${W} ${ROAD_BOTTOM + 4} C 1100 ${ROAD_BOTTOM + 20}, 500 ${ROAD_BOTTOM + 4}, 0 ${ROAD_BOTTOM} Z`} fill="var(--deep-slate)" />
        <path d={`M0 ${(ROAD_TOP + ROAD_BOTTOM) / 2} C 500 ${(ROAD_TOP + ROAD_BOTTOM) / 2 - 16}, 1100 ${(ROAD_TOP + ROAD_BOTTOM) / 2 + 16}, ${W} ${(ROAD_TOP + ROAD_BOTTOM) / 2}`} stroke="var(--cream)" strokeWidth={6} strokeDasharray="34 26" fill="none" opacity={0.7} />
      </g>

      <g filter={`url(#${shadow})`}>
        <AnimatePresence>
          {era === null
            ? milestones.slice(0, shown).map((m, i) => <Signpost key={m.name} x={260 + i * 560} m={m} ai={i === 2} />)
            : milestones[era] && <Signpost key={milestones[era].name} x={230} m={milestones[era]} ai={era === 2} />}
        </AnimatePresence>

        {era !== null && (
          <>
            <AnimatePresence>
              {grown && jobs.map((j, i) => <Sprout key={j} x={sproutX(i, jobs.length)} text={j} tall={i % 2 === 0} i={i} />)}
            </AnimatePresence>
            {tasks.map((t, i) => (
              <TaskTile key={t} x={taskX(i, tasks.length)} text={t} fallen={fallen} i={i} />
            ))}
          </>
        )}
      </g>

      {/* the road ahead into the unknown */}
      {fog && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4 }}>
          <Sprout x={1060} text="?" tall={false} i={2} question />
          <g filter={`url(#${blur})`} fill="var(--cream)">
            <ellipse cx={1280} cy={320} rx={460} ry={90} opacity={0.14} />
            <ellipse cx={1500} cy={250} rx={260} ry={130} opacity={0.12} />
            <ellipse cx={1120} cy={360} rx={300} ry={50} opacity={0.12} />
            <ellipse cx={1440} cy={350} rx={200} ry={80} opacity={0.14} />
          </g>
        </motion.g>
      )}
    </svg>
  );
}
