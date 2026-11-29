import { Card } from "../../components/Card";
import { SceneFrame } from "../../components/SceneFrame";
import { actKicker, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.threeQuestions;

// Each card rises in on its build.
function ThreeQuestions({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(7)} title={t.headline}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48, flex: 1, minHeight: 0, alignContent: "center" }}>
        {t.questions.map((q, i) => (
          <Build key={q} at={i + 1} build={build}>
            <Card tone="human" label={`${i + 1}`} style={{ minHeight: 360, justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 60, lineHeight: 1.15 }}>
              {q}
            </Card>
          </Build>
        ))}
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "27-three-questions",
  act: 7,
  title: t.title,
  minutes: 2,
  builds: 3,
  timer: null,
  notes: t.notes,
  Component: ThreeQuestions,
};
