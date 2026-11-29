import { Card } from "../../components/Card";
import { LoopCircle } from "../../components/LoopCircle";
import { SceneFrame } from "../../components/SceneFrame";
import { actKicker, labels, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.managersLoop;

function ManagersLoop({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(3)} title={t.headline}>
      <p style={{ fontSize: "var(--size-body-lg)", fontWeight: 600, marginTop: -16 }}>{t.sub}</p>
      <div style={{ display: "grid", gridTemplateColumns: "780px 1fr", gap: 40, alignItems: "center", flex: 1, minHeight: 0 }}>
        <LoopCircle stops={t.stops.map((s) => s.word)} lit={build} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          {t.stops.map((s, i) => (
            <Build key={s.word} at={i + 1} build={build}>
              <Card tone="human" label={`${labels.stop} ${i + 1}`} style={{ height: "100%", padding: "28px 36px", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 56, lineHeight: 1 }}>{s.word}</span>
                <span style={{ fontSize: "var(--size-body-min)" }}>{s.line}</span>
              </Card>
            </Build>
          ))}
        </div>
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
