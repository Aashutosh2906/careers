import { motion } from "motion/react";
import type { CSSProperties } from "react";
import { graphics } from "../content/script";
import { PaperShadow, useSvgId } from "./svg";

export type InternPose = "eager" | "fast" | "confused" | "confidentlyWrong" | "waiting";

interface InternProps {
  pose?: InternPose;
  /** Height on stage, in stage pixels. Width follows. */
  size?: number;
  /** Turn off the idle bob, for small repeated Interns. */
  still?: boolean;
  /** confidentlyWrong only: the wrong answer it is proud of. */
  answer?: string;
  style?: CSSProperties;
}

/** Arm angles in degrees from hanging straight down: [left, right]. Positive turns clockwise on screen. */
const ARMS: Record<InternPose, [number, number]> = {
  eager: [18, -150],
  fast: [55, 50],
  confused: [14, -132],
  confidentlyWrong: [16, -142],
  waiting: [-30, 30],
};

const SHOULDER_L = { x: 66, y: 156 };
const SHOULDER_R = { x: 174, y: 156 };

function Arm({ x, y, angle, thumb = false, wave = false }: { x: number; y: number; angle: number; thumb?: boolean; wave?: boolean }) {
  const shape = (
    <>
      <rect x={-12} y={-6} width={24} height={62} rx={12} fill="var(--ultramarine)" stroke="var(--deep-slate)" strokeWidth={3} />
      {thumb && <rect x={-5} y={66} width={10} height={24} rx={5} fill="var(--ultramarine)" stroke="var(--deep-slate)" strokeWidth={3} />}
      <circle cx={0} cy={62} r={15} fill="var(--ultramarine)" stroke="var(--deep-slate)" strokeWidth={3} />
      <circle cx={0} cy={62} r={15} fill="black" opacity={0.18} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      {wave ? (
        // A short wave, three times, then it rests. Motion explains, never decorates.
        <motion.g animate={{ rotate: [0, 18, -6, 18, 0] }} transition={{ duration: 1.6, repeat: 2, repeatDelay: 1.2, ease: "easeInOut" }} style={{ originX: "0px", originY: "0px" }}>
          {shape}
        </motion.g>
      ) : (
        shape
      )}
    </g>
  );
}

/**
 * The Intern: the mascot for AI. A small, rounded, friendly ultramarine robot with glowing eyes,
 * a cream lanyard and an INTERN badge. Five poses, and a gentle idle bob.
 */
export function Intern({ pose = "eager", size = 300, still = false, answer, style }: InternProps) {
  const shadow = useSvgId("intern-shadow");
  const glow = useSvgId("intern-glow");
  const [armL, armR] = ARMS[pose];
  const hasAnswer = pose === "confidentlyWrong";
  const vbW = hasAnswer ? 480 : 240;
  const eyeY = pose === "waiting" ? 88 : 94;
  const eyeR: [number, number] = pose === "confused" ? [12, 7] : [12, 12];
  const eyeRy = pose === "fast" ? 7 : undefined;

  return (
    <svg viewBox={`0 0 ${vbW} 300`} height={size} width={(size * vbW) / 300} style={{ overflow: "visible", ...style }} role="img" aria-label={`The Intern, ${pose}`}>
      <defs>
        <PaperShadow id={shadow} />
        <filter id={glow} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ground shadow stays put while the body bobs */}
      <ellipse cx={120} cy={288} rx={64} ry={9} fill="black" opacity={0.28} />

      <motion.g
        animate={still ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <g transform={pose === "fast" ? "rotate(10 120 270)" : undefined} filter={`url(#${shadow})`}>
          {/* speed lines */}
          {pose === "fast" &&
            [130, 165, 200].map((y, i) => <rect key={y} x={-30 + i * 12} y={y} width={60 - i * 10} height={8} rx={4} fill="var(--cream)" opacity={0.7 - i * 0.15} />)}

          {/* left arm sits behind the body */}
          <Arm x={SHOULDER_L.x} y={SHOULDER_L.y} angle={armL} />

          {/* body */}
          <rect x={58} y={128} width={124} height={140} rx={50} fill="var(--ultramarine)" />
          <rect x={58} y={198} width={124} height={70} rx={40} fill="black" opacity={0.14} />
          {/* little wheels */}
          <rect x={78} y={258} width={30} height={20} rx={10} fill="var(--deep-slate)" />
          <rect x={132} y={258} width={30} height={20} rx={10} fill="var(--deep-slate)" />

          {/* head */}
          <g transform={pose === "confused" ? "rotate(-8 120 120)" : undefined}>
            <line x1={120} y1={42} x2={120} y2={16} stroke="var(--ultramarine)" strokeWidth={7} strokeLinecap="round" />
            <circle cx={120} cy={14} r={9} fill="var(--cream)" />
            <rect x={38} y={78} width={14} height={36} rx={7} fill="var(--ultramarine)" />
            <rect x={188} y={78} width={14} height={36} rx={7} fill="var(--ultramarine)" />
            <rect x={46} y={38} width={148} height={110} rx={50} fill="var(--ultramarine)" />
            <rect x={66} y={58} width={108} height={72} rx={34} fill="var(--deep-slate)" />
            <g filter={`url(#${glow})`} fill="var(--cream)">
              <ellipse cx={100} cy={eyeY} rx={eyeR[0]} ry={eyeRy ?? eyeR[0]} />
              <ellipse cx={140} cy={eyeY} rx={eyeR[1]} ry={eyeRy ?? eyeR[1]} />
            </g>
            {pose === "eager" || pose === "confidentlyWrong" ? (
              <path d="M106 114 Q120 124 134 114" stroke="var(--cream)" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
            ) : null}
          </g>

          {/* lanyard and badge */}
          <path d="M94 134 L120 192 L146 134" stroke="var(--cream)" strokeWidth={6} fill="none" strokeLinejoin="round" />
          <rect x={86} y={188} width={68} height={40} rx={6} fill="var(--cream)" />
          <text x={120} y={214} textAnchor="middle" fontFamily="var(--font-body)" fontWeight={800} fontSize={15} letterSpacing={1} fill="var(--stage-slate)">
            {graphics.internBadge}
          </text>

          {/* blank clipboard for "waiting for instructions" */}
          {pose === "waiting" && (
            <g>
              <rect x={78} y={176} width={84} height={100} rx={8} fill="var(--cream)" />
              <rect x={102} y={168} width={36} height={16} rx={5} fill="var(--deep-slate)" />
            </g>
          )}

          {/* right arm in front */}
          <Arm x={SHOULDER_R.x} y={SHOULDER_R.y} angle={armR} thumb={pose === "confidentlyWrong"} wave={pose === "eager"} />

          {/* question mark */}
          {pose === "confused" && (
            <text x={214} y={56} fontFamily="var(--font-display)" fontWeight={800} fontSize={72} fill="var(--cream)">
              ?
            </text>
          )}
        </g>
      </motion.g>

      {/* the wrong answer it is so sure about */}
      {hasAnswer && (
        <g filter={`url(#${shadow})`}>
          <rect x={256} y={40} width={210} height={110} rx={18} fill="var(--cream)" />
          <path d="M262 150 L250 176 L290 150 Z" fill="var(--cream)" />
          <text x={361} y={110} textAnchor="middle" fontFamily="var(--font-display)" fontWeight={800} fontSize={40} fill="var(--stage-slate)">
            {answer ?? graphics.internWrongAnswer}
          </text>
          <path d="M420 58 l10 12 l20 -26" stroke="var(--ultramarine)" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}
