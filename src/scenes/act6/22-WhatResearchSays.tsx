import { motion } from "motion/react";
import { SceneFrame } from "../../components/SceneFrame";
import { SourceLine } from "../../components/SourceLine";
import { laborDemand, laborDemandSource } from "../../content/research";
import { actKicker, script } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";
import { DemandChart, useCountUp } from "./DemandChart";

const t = script.research;
const fade = { duration: 0.35, ease: "easeOut" } as const;

/** A total in a coloured pill (cream text: teal and chilli are too dark to be text on slate), then its words. */
function Total({ value, bg, label }: { value: string; bg: string; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <span style={{ background: bg, color: "var(--cream)", borderRadius: 16, padding: "2px 22px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 60, lineHeight: 1.15, fontVariantNumeric: "tabular-nums", minWidth: 190, textAlign: "center" }}>
        {value}
      </span>
      <span style={{ fontSize: "var(--size-body-min)", fontWeight: 600 }}>{label}</span>
    </div>
  );
}

/** Build 4: jobs lost first, new jobs later, and the gap between them. */
function TimingStrip({ show }: { show: boolean }) {
  const dot = (bg: string) => <span aria-hidden style={{ width: 28, height: 28, borderRadius: "50%", background: bg, flex: "none" }} />;
  const end = { display: "flex", alignItems: "center", gap: 14, fontSize: "var(--size-body-min)", fontWeight: 700, whiteSpace: "nowrap" } as const;
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 16 }}
      transition={fade}
      style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: 20 }}
    >
      <span style={end}>
        {dot("var(--chilli)")}
        {t.timeline.lost}
      </span>
      <span
        style={{
          height: 68,
          display: "grid",
          placeItems: "center",
          borderRadius: 14,
          border: "3px dashed rgba(250,246,236,0.45)",
          background: "repeating-linear-gradient(135deg, rgba(226,58,46,0.28) 0 18px, rgba(226,58,46,0.16) 18px 36px)",
          fontSize: "var(--size-body-min)",
          fontWeight: 600,
          whiteSpace: "nowrap",
        }}
      >
        {t.timeline.gap}
      </span>
      <span style={end}>
        {t.timeline.created}
        {dot("var(--teal)")}
      </span>
    </motion.div>
  );
}

/** Build 5: the big point, over the faded chart. */
function Reinvent({ show }: { show: boolean }) {
  const n = useCountUp(laborDemand.reinventShare, show);
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0 }}
      transition={fade}
      style={{
        position: "absolute",
        inset: "-20px -140px",
        display: "grid",
        alignContent: "center",
        justifyItems: "center",
        gap: 20,
        textAlign: "center",
        pointerEvents: "none",
        // A soft slate glow behind the words keeps them clear of the faded chart.
        background: "radial-gradient(ellipse 62% 60% at 50% 50%, rgba(27,36,48,0.97) 0%, rgba(27,36,48,0.9) 60%, rgba(27,36,48,0) 100%)",
      }}
    >
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "var(--size-number)", lineHeight: 0.9, color: "var(--marigold)", fontVariantNumeric: "tabular-nums" }}>
        {n}%+
      </span>
      <span style={{ fontSize: "var(--size-body-lg)", fontWeight: 700 }}>{t.reinvent.label}</span>
      <span style={{ fontSize: "var(--size-body-min)", fontWeight: 500, color: "var(--muted)" }}>{t.reinvent.detail}</span>
      <span style={{ marginTop: 24, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 52, lineHeight: 1.15, maxWidth: 1500, textWrap: "balance" }}>{t.reinvent.keyLine}</span>
    </motion.div>
  );
}

function WhatResearchSays({ build }: SceneProps) {
  const statement = build >= 4;
  const reduced = useCountUp(laborDemand.reduced, true);
  const created = useCountUp(laborDemand.created, true);
  return (
    <>
      <SceneFrame kicker={actKicker(6)} title={t.headline} smallTitle bodyStyle={{ gap: 0, position: "relative" }}>
        <motion.div initial={false} animate={{ opacity: statement ? 0.3 : 1 }} transition={fade} style={{ display: "grid", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 32 }}>
            <Total value={`−${reduced}M`} bg="var(--chilli)" label={t.reducedLabel} />
            <Total value={`+${created}M`} bg="var(--teal)" label={t.createdLabel} />
          </div>
          <DemandChart step={build} />
          <p style={{ fontSize: "var(--size-caption)", color: "var(--muted)", textAlign: "center" }}>{t.chartLabel}</p>
          <motion.p
            initial={false}
            animate={{ opacity: build >= 1 ? 1 : 0 }}
            transition={fade}
            style={{ fontSize: "var(--size-body-min)", fontWeight: 600, textAlign: "center" }}
          >
            {t.sameCaption}
          </motion.p>
          <TimingStrip show={build >= 3} />
        </motion.div>
        <Reinvent show={statement} />
      </SceneFrame>
      {/* The source stays on every build, bottom left. */}
      <div style={{ position: "absolute", left: 140, right: 140, bottom: 20 }}>
        <SourceLine item={laborDemandSource} />
      </div>
    </>
  );
}

export const scene: Scene = {
  id: "22-what-research-says",
  act: 6,
  title: t.title,
  minutes: 4,
  builds: 4,
  timer: null,
  notes: t.notes,
  Component: WhatResearchSays,
};
