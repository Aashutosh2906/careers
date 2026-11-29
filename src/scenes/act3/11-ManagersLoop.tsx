import { Card } from "../../components/Card";
import { GraphicBox } from "../../components/GraphicBox";
import { SceneFrame } from "../../components/SceneFrame";
import { actKicker, labels, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.managersLoop;

function ManagersLoop({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(3)} title={t.headline}>
      <p style={{ fontSize: "var(--size-body-lg)", fontWeight: 600, marginTop: -16 }}>{t.sub}</p>
      <GraphicBox name="Loop circle" note="Four stops round a circle. A dot travels round as each one lights up." style={{ flex: 1, minHeight: 120 }} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 36, minHeight: 250 }}>
        {t.stops.map((s, i) => (
          <Build key={s.word} at={i + 1} build={build}>
            <Card tone="human" label={`${labels.stop} ${i + 1}`} style={{ height: "100%" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 60, lineHeight: 1 }}>{s.word}</span>
              <span style={{ fontSize: "var(--size-body-min)" }}>{s.line}</span>
            </Card>
          </Build>
        ))}
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "11-managers-loop",
  act: 3,
  title: t.title,
  minutes: 1,
  builds: 4,
  timer: null,
  notes: t.notes,
  Component: ManagersLoop,
};
