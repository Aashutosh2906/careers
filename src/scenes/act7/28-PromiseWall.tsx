import { motion } from "motion/react";
import { Card } from "../../components/Card";
import { SceneFrame } from "../../components/SceneFrame";
import { actKicker, script } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.promiseWall;

// A fixed, hand-placed scatter so the wall looks the same in every photo.
const TILT = [-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5, -1];
const DROP = [0, 10, 4, 12, 2, 8, 0, 12, 4];

/** One sample promise on a paper note, with a strip of tape at the top. */
function Note({ text, i, show }: { text: string; i: number; show: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={show ? { opacity: 1, y: DROP[i % DROP.length], rotate: TILT[i % TILT.length] } : { opacity: 0, y: -60, rotate: 0 }}
      transition={{ duration: 0.5, delay: show ? i * 0.12 : 0, ease: "easeOut" }}
      style={{
        position: "relative",
        background: "var(--cream)",
        color: "var(--stage-slate)",
        borderRadius: 10,
        padding: "30px 26px 20px",
        fontSize: "var(--size-body-min)",
        fontWeight: 600,
        lineHeight: 1.25,
        boxShadow: "var(--paper-shadow)",
      }}
    >
      <span
        aria-hidden
        style={{ position: "absolute", top: -12, left: "50%", width: 110, height: 28, translate: "-50% 0", background: "rgba(159,176,198,0.55)", borderRadius: 4 }}
      />
      {text}
    </motion.div>
  );
}

/**
 * The promise wall: a still, photo-ready wall. The sentence to copy at the top, and sample promises
 * landing as paper notes on the next click. Students write their own on paper cards.
 */
function PromiseWall({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(7)} title={t.headline} bodyStyle={{ gap: 32 }}>
      <Card tone="paper" style={{ fontSize: "var(--size-body-lg)", fontWeight: 700, alignSelf: "start" }}>
        {t.template}
      </Card>
      <div aria-label={t.samplesLabel} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "26px 56px", alignContent: "start" }}>
        {t.samples.map((s, i) => (
          <Note key={s} text={s} i={i} show={build >= 1} />
        ))}
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "28-promise-wall",
  act: 7,
  title: t.title,
  minutes: 3,
  builds: 1,
  timer: null,
  notes: t.notes,
  Component: PromiseWall,
};
