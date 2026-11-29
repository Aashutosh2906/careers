import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { PaperShadow, useSvgId } from "../../components/svg";
import { laborDemand as d } from "../../content/research";
import { script } from "../../content/script";

const t = script.research;

// Canvas: 1 unit is about 1 stage pixel.
const W = 1640;
const H = 326;
const CX = W / 2;
/** Stage pixels per million jobs. */
const K = 17;
const BAR_Y = 126;
const BAR_H = 84;
const BAR_BOTTOM = BAR_Y + BAR_H;

const EASE = [0.22, 0.8, 0.3, 1] as const;

/** Counts from 0 to `to` over 1.2s (instantly with reduced motion). */
export function useCountUp(to: number, run: boolean) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(run && reduced ? to : 0);
  useEffect(() => {
    if (!run) return setN(0);
    if (reduced) return setN(to);
    const c = animate(0, to, { duration: 1.2, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [to, run, reduced]);
  return n;
}

/** One bar segment, from x0 to x1 in millions measured out from the centre line. */
function Segment({ from, to, side, fill, label, labelFill, showLabel }: { from: number; to: number; side: -1 | 1; fill: string; label: string; labelFill: string; showLabel: boolean }) {
  const reduced = useReducedMotion();
  const a = CX + side * from * K;
  const b = CX + side * to * K;
  const x = Math.min(a, b);
  const w = Math.abs(b - a);
  return (
    <g>
      <motion.rect
        y={BAR_Y}
        height={BAR_H}
        initial={reduced ? { x, width: w, opacity: 0 } : { x: CX, width: 0 }}
        animate={{ x, width: w, opacity: 1, fill }}
        transition={reduced ? { duration: 0.35 } : { duration: 0.9, ease: EASE }}
      />
      <motion.text
        x={x + w / 2}
        y={BAR_Y + BAR_H / 2 + 13}
        textAnchor="middle"
        initial={{ opacity: 0 }}
        animate={{ opacity: showLabel ? 1 : 0 }}
        transition={{ duration: 0.35, delay: showLabel && !reduced ? 0.5 : 0 }}
        style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 38, fill: labelFill }}
      >
        {label}
      </motion.text>
    </g>
  );
}

/** A thin slate cut that splits a bar, at `at` millions from the centre. */
function Cut({ at, side, show }: { at: number; side: -1 | 1; show: boolean }) {
  const x = CX + side * at * K;
  return (
    <motion.line
      x1={x}
      x2={x}
      y1={BAR_Y - 4}
      y2={BAR_BOTTOM + 4}
      stroke="var(--stage-slate)"
      strokeWidth={8}
      initial={false}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.35 }}
    />
  );
}

/** A curved arrow that draws itself in (fades in with reduced motion). */
function Arrow({ d: path, show, marker }: { d: string; show: boolean; marker: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.path
      d={path}
      fill="none"
      stroke="var(--cream)"
      strokeWidth={6}
      strokeLinecap="round"
      markerEnd={`url(#${marker})`}
      initial={false}
      animate={reduced ? { opacity: show ? 1 : 0 } : { pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }}
      transition={{ duration: reduced ? 0.35 : 0.8, ease: "easeInOut", opacity: { duration: 0.2 } }}
    />
  );
}

function Fade({ show, delay = 0, children }: { show: boolean; delay?: number; children: ReactNode }) {
  return (
    <motion.g initial={false} animate={{ opacity: show ? 1 : 0 }} transition={{ duration: 0.35, delay: show ? delay : 0 }}>
      {children}
    </motion.g>
  );
}

/**
 * Scene 22: the diverging bar chart of US labour demand (the totals row sits above it, in the scene). Chilli = jobs reduced, teal = new demand,
 * marigold = the 5M for new entrants. `step` is the scene build: 0 bars, 1 the 25M split,
 * 2 the 11M switch and the 5M, 3 and 4 keep everything (the timeline and statement live outside).
 */
export function DemandChart({ step }: { step: number }) {
  const shadow = useSvgId("demand-shadow");
  const head = useSvgId("demand-head");

  const split = step >= 1;
  const entrants = step >= 2;
  const same = d.sameOccupation;
  const sw = d.switchOccupation;

  // Arrow from the middle of the left 25M to the middle of the right 25M, arching over the centre.
  const sameL = CX - (same / 2) * K;
  const sameR = CX + (same / 2) * K;
  const arcSame = `M ${sameL} ${BAR_Y - 10} Q ${CX} ${BAR_Y - 70} ${sameR - 6} ${BAR_Y - 14}`;
  // Arrow under the bars, from the left 11M to the 11M part of the right 16M.
  const swL = CX - (same + sw / 2) * K;
  const swR = CX + (same + sw / 2) * K;
  const arcSwitch = `M ${swL} ${BAR_BOTTOM + 10} Q ${CX} ${BAR_BOTTOM + 120} ${swR - 6} ${BAR_BOTTOM + 14}`;
  const entrantsX = CX + (d.created - d.newEntrants / 2) * K;

  const body = { fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 32, fill: "var(--cream)" };
  const big = { fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 38 };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ display: "block", overflow: "visible" }} role="img" aria-label={t.chartLabel}>
      <defs>
        <PaperShadow id={shadow} />
        <marker id={head} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--cream)" />
        </marker>
      </defs>

      <g filter={`url(#${shadow})`}>
        {/* Solid base bars under the segments, so no hairline seams show between them */}
        <Segment from={0} to={d.reduced} side={-1} fill="var(--chilli)" label="" labelFill="none" showLabel={false} />
        <Segment from={0} to={d.created} side={1} fill="var(--teal)" label="" labelFill="none" showLabel={false} />
        {/* Left: jobs reduced (chilli). 25M nearest the centre, then 11M. */}
        <Segment from={0} to={same} side={-1} fill="var(--chilli)" label={`${same}M`} labelFill="var(--cream)" showLabel={split} />
        <Segment from={same} to={d.reduced} side={-1} fill="var(--chilli)" label={`${sw}M`} labelFill="var(--cream)" showLabel={split} />
        {/* Right: new demand (teal). 25M, then 11M of the 16M, then the 5M for new entrants. */}
        <Segment from={0} to={same} side={1} fill="var(--teal)" label={`${same}M`} labelFill="var(--cream)" showLabel={split} />
        <Segment from={same} to={d.created - d.newEntrants} side={1} fill="var(--teal)" label={`${d.fromOutside - d.newEntrants}M`} labelFill="var(--cream)" showLabel={entrants} />
        <Segment
          from={d.created - d.newEntrants}
          to={d.created}
          side={1}
          fill={entrants ? "var(--marigold)" : "var(--teal)"}
          label={`${d.newEntrants}M`}
          labelFill="var(--stage-slate)"
          showLabel={entrants}
        />
      </g>

      {/* Whole-bar numbers before the split */}
      <Fade show={!split} delay={0.6}>
        <text x={CX - (d.reduced / 2) * K} y={BAR_Y + BAR_H / 2 + 13} textAnchor="middle" style={{ ...big, fill: "var(--cream)" }}>
          {d.reduced}M
        </text>
        <text x={CX + (d.created / 2) * K} y={BAR_Y + BAR_H / 2 + 13} textAnchor="middle" style={{ ...big, fill: "var(--cream)" }}>
          {d.created}M
        </text>
      </Fade>
      {/* The 16M (outside the occupation) before it splits into 11M + 5M */}
      <Fade show={split && !entrants}>
        <text x={CX + (same + d.fromOutside / 2) * K} y={BAR_Y + BAR_H / 2 + 13} textAnchor="middle" style={{ ...big, fill: "var(--cream)" }}>
          {d.fromOutside}M
        </text>
      </Fade>

      <Cut at={same} side={-1} show={split} />
      <Cut at={same} side={1} show={split} />
      <Cut at={d.created - d.newEntrants} side={1} show={entrants} />
      <line x1={CX} x2={CX} y1={BAR_Y - 24} y2={BAR_BOTTOM + 24} stroke="var(--cream)" strokeWidth={4} />

      {/* Build 2: same kind of job */}
      <Arrow d={arcSame} show={split} marker={head} />
      <Fade show={split} delay={0.4}>
        <text x={CX} y={46} textAnchor="middle" style={body}>
          {t.sameLabel}
        </text>
      </Fade>

      {/* Build 3: switch occupation, and the 5M for new entrants */}
      <Arrow d={arcSwitch} show={entrants} marker={head} />
      <Fade show={entrants} delay={0.5}>
        <text x={CX} y={BAR_BOTTOM + 108} textAnchor="middle" style={body}>
          {t.switchLabel}
        </text>
      </Fade>
      <Fade show={entrants} delay={0.3}>
        <line x1={entrantsX} x2={entrantsX} y1={94} y2={BAR_Y - 6} stroke="var(--marigold)" strokeWidth={4} />
        <text x={W} y={46} textAnchor="end" style={{ ...body, fontWeight: 700, fill: "var(--marigold)" }}>
          {t.entrantsLabel.map((line, i) => (
            <tspan key={line} x={W} dy={i ? 38 : 0}>
              {line}
            </tspan>
          ))}
        </text>
      </Fade>
    </svg>
  );
}
