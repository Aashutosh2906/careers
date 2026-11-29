import { JobSplit } from "../../components/JobSplit";
import { SceneFrame } from "../../components/SceneFrame";
import { SourceLine } from "../../components/SourceLine";
import { counters } from "../../content/research";
import { actKicker, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.research;

function WhatResearchSays({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(6)} title={t.headline} bodyStyle={{ gap: 32 }}>
      <JobSplit title={t.jobCard} tasks={t.tasks} split={build >= 1} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48, flex: 1, minHeight: 0 }}>
        {counters.map((c, i) => (
          <Build key={c.value} at={i + 2} build={build} style={{ display: "grid", gap: 8, alignContent: "start" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 180, lineHeight: 0.95, color: "var(--marigold)" }}>{c.value}</span>
            <span style={{ fontSize: "var(--size-body-min)", fontWeight: 600 }}>{c.label}</span>
            <SourceLine item={c} />
          </Build>
        ))}
      </div>
      <Build at={5} build={build}>
        <p style={{ fontSize: "var(--size-body-lg)", fontWeight: 700, textAlign: "center" }}>{t.final}</p>
      </Build>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "22-what-research-says",
  act: 6,
  title: t.title,
  minutes: 4,
  builds: 5,
  timer: null,
  notes: t.notes,
  Component: WhatResearchSays,
};
