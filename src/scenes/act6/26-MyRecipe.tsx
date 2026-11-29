import { Card, List } from "../../components/Card";
import { SceneFrame } from "../../components/SceneFrame";
import { Timer } from "../../components/Timer";
import { actKicker, labels, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.myRecipe;
const TIMER = 3;

function MyRecipe({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(6, 3)} title={t.headline}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, flex: 1, minHeight: 0 }}>
        {build < 2 ? (
          <>
            <Card tone="paper" label={labels.recipeCard} style={{ alignSelf: "start" }}>
              {t.card.map((line) => (
                <div key={line} style={{ fontSize: "var(--size-body-min)", borderBottom: "3px dotted rgba(27,36,48,0.35)", paddingBottom: 14 }}>
                  {line}
                </div>
              ))}
            </Card>
            <div style={{ display: "grid", gap: 28, alignContent: "start" }}>
              <p style={{ fontSize: "var(--size-body)", fontWeight: 600 }}>{t.paperHint}</p>
              <Build at={1} build={build}>
                <Timer />
              </Build>
            </div>
          </>
        ) : (
          <>
            <Card tone="human" label={t.tips.junior.label} style={{ alignSelf: "start", animation: "fadeUp 350ms ease-out" }}>
              <List items={t.tips.junior.items} />
            </Card>
            <Card tone="human" label={t.tips.senior.label} style={{ alignSelf: "start", animation: "fadeUp 350ms ease-out" }}>
              <List items={t.tips.senior.items} />
            </Card>
          </>
        )}
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "26-my-recipe",
  act: 6,
  title: t.title,
  minutes: 3,
  builds: 2,
  timer: TIMER,
  notes: t.notes,
  Component: MyRecipe,
};
