import { Card } from "../../components/Card";
import { SceneFrame } from "../../components/SceneFrame";
import { TypedReply } from "../../components/TypedReply";
import { actKicker, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.vagueClear;

type Side = typeof t.vague;

function Column({ side, build, first }: { side: Side; build: number; first: number }) {
  return (
    <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
      <h2 style={{ fontSize: 48 }}>{side.label}</h2>
      <Build at={first} build={build}>
        <Card tone="human" label={t.briefLabel} style={{ fontSize: "var(--size-body-min)" }}>
          {side.brief}
        </Card>
      </Build>
      <Build at={first + 1} build={build}>
        {/* The pre-written answer thinks, then types itself out when this build arrives. */}
        <TypedReply text={side.answer} label={t.answerLabel} />
      </Build>
    </div>
  );
}

function VagueClearBoss({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(3)} title={t.headline} bodyStyle={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
      <Column side={t.vague} build={build} first={1} />
      <Column side={t.clear} build={build} first={3} />
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "12-vague-clear-boss",
  act: 3,
  title: t.title,
  minutes: 2,
  builds: 4,
  timer: null,
  notes: t.notes,
  Component: VagueClearBoss,
};
