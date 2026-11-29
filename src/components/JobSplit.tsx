import { motion } from "motion/react";
import { Intern } from "./Intern";
import { PaperShadow, useSvgId } from "./svg";

interface JobSplitProps {
  title: string;
  tasks: { text: string; ai: boolean }[];
  /** false: all tasks sit inside the job card. true: the AI tasks slide over to the Intern. */
  split: boolean;
}

const TILE_W = 320;
const TILE_H = 76;
const CARD_X = 0;
const CARD_W = 1048;

/**
 * Scene 22: a job card that is really a bundle of task tiles. On the split, some tiles slide to
 * the Intern and turn blue (AI does this); the rest stay and turn teal (people keep these).
 */
export function JobSplit({ title, tasks, split }: JobSplitProps) {
  const shadow = useSvgId("job-shadow");
  let aiRow = 0;
  return (
    <svg viewBox="0 0 1640 300" width="100%" style={{ display: "block", overflow: "visible" }} role="img" aria-label={title}>
      <defs>
        <PaperShadow id={shadow} />
      </defs>
      <rect x={CARD_X} y={0} width={CARD_W} height={290} rx={26} fill="var(--cream)" opacity={0.1} filter={`url(#${shadow})`} />
      <text x={CARD_X + 28} y={50} fontFamily="var(--font-body)" fontWeight={700} fontSize={34} fill="var(--cream)">
        {title}
      </text>

      <g transform="translate(1440 40)">
        <Intern pose="waiting" size={250} still />
      </g>

      {tasks.map((t, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const home = { x: CARD_X + 24 + col * (TILE_W + 16), y: 80 + row * (TILE_H + 24) };
        const away = t.ai ? { x: 1100, y: 10 + aiRow++ * (TILE_H + 18) } : home;
        const at = split ? away : home;
        const fill = !split ? "var(--cream)" : t.ai ? "var(--ultramarine)" : "var(--teal)";
        const ink = !split ? "var(--stage-slate)" : "var(--cream)";
        return (
          <motion.g key={t.text} initial={false} animate={{ x: at.x, y: at.y }} transition={{ type: "spring", stiffness: 120, damping: 18, delay: split && t.ai ? 0.15 * i : 0 }}>
            <rect width={TILE_W} height={TILE_H} rx={14} fill={fill} filter={`url(#${shadow})`} style={{ transition: "fill 500ms" }} />
            <text x={TILE_W / 2} y={TILE_H / 2 + 11} textAnchor="middle" fontFamily="var(--font-body)" fontWeight={600} fontSize={32} fill={ink} style={{ transition: "fill 500ms" }}>
              {t.text}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
