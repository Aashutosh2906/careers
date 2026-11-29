import { motion } from "motion/react";
import { Intern } from "../../components/Intern";
import { script } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.preShow;

function PreShow(_: SceneProps) {
  return (
    <div style={{ position: "absolute", inset: 0, padding: "100px 140px", display: "grid", gridTemplateColumns: "1fr auto", gap: 80, alignItems: "center" }}>
      <div style={{ display: "grid", gap: 48 }}>
        <p style={{ fontSize: "var(--size-body-min)", fontWeight: 600, color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{t.kicker}</p>
        <h1 style={{ fontSize: 128, lineHeight: 1.02, color: "var(--marigold)" }}>{t.headline}</h1>
        <div style={{ display: "grid", gap: 16 }}>
          {/* The pre-show is the one screen allowed to loop forever. */}
          <motion.p
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 72, lineHeight: 1 }}
          >
            {t.soon}
          </motion.p>
          <p style={{ fontSize: "var(--size-body)", color: "var(--muted)" }}>{t.waiting}</p>
        </div>
      </div>
      <Intern pose="eager" size={560} />
    </div>
  );
}

export const scene: Scene = {
  id: "00-pre-show",
  act: 0,
  title: t.title,
  minutes: 0,
  builds: 0,
  timer: null,
  notes: t.notes,
  Component: PreShow,
};
