import { Card } from "../../components/Card";
import { Intern } from "../../components/Intern";
import { SceneFrame } from "../../components/SceneFrame";
import { actKicker, labels, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.cantKnow;

function ThingsAICantKnow({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(5, 2)} title={t.headline}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40, flex: 1, minHeight: 0 }}>
        {t.questions.map((q, i) => (
          <Build key={q.q} at={i + 1} build={build} style={{ display: "grid", gap: 24, alignContent: "start" }}>
            <Card tone="human" label={labels.askRoom} style={{ fontSize: "var(--size-body-min)", minHeight: 190 }}>
              {q.q}
            </Card>
            <Intern pose="confused" size={170} still style={{ justifySelf: "center" }} />
            <Card tone="ai" label={labels.intern} style={{ fontSize: "var(--size-body-min)" }}>
              {t.internReply}
            </Card>
          </Build>
        ))}
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "19-things-ai-cant-know",
  act: 5,
  title: t.title,
  minutes: 2,
  builds: t.questions.length,
  timer: null,
  notes: t.notes,
  Component: ThingsAICantKnow,
};
