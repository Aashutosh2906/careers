import { Card } from "../../components/Card";
import { SceneFrame } from "../../components/SceneFrame";
import { actKicker, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.theQuestion;

function TheQuestion({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(1)} title={t.headline}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, marginTop: 40 }}>
        <Build at={1} build={build}>
          <Card tone="warn" label={t.loud.label} style={{ fontSize: "var(--size-body-lg)" }}>{t.loud.text}</Card>
        </Build>
        <Build at={2} build={build}>
          <Card tone="human" label={t.honest.label} style={{ fontSize: "var(--size-body-lg)" }}>{t.honest.text}</Card>
        </Build>
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "02-the-question",
  act: 1,
  title: t.title,
  minutes: 2,
  builds: 2,
  timer: null,
  notes: t.notes,
  Component: TheQuestion,
};
