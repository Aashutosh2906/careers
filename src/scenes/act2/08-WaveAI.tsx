import { Rich } from "../../components/Rich";
import { SceneFrame } from "../../components/SceneFrame";
import { TimelineRoad } from "../../components/TimelineRoad";
import { actKicker, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.waveAI;

function WaveAI({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(2)} title={t.headline} bodyStyle={{ gap: 24 }}>
      <TimelineRoad milestones={script.road.milestones} view={2} fog />
      <Build at={1} build={build}>
        <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 60, textAlign: "center", lineHeight: 1.1, textWrap: "balance" }}>
          <Rich text={t.line} />
        </p>
      </Build>
      <Build at={2} build={build}>
        <p style={{ fontSize: "var(--size-body-lg)", fontWeight: 600, textAlign: "center" }}>{t.ask}</p>
      </Build>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "08-wave-ai",
  act: 2,
  title: t.title,
  minutes: 0.5,
  builds: 2,
  timer: null,
  notes: t.notes,
  Component: WaveAI,
};
