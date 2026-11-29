import { Card, List } from "../../components/Card";
import { Intern } from "../../components/Intern";
import { SceneFrame } from "../../components/SceneFrame";
import { actKicker, graphics, labels, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.internProfile;

function InternProfile({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(3)} title={t.headline}>
      <div style={{ display: "grid", gridTemplateColumns: "460px 1fr 1.4fr", gap: 40, flex: 1, minHeight: 0, alignItems: "start" }}>
        <Card tone="ai" label={labels.jobProfile}>
          <div style={{ display: "grid", placeItems: "center", background: "rgba(17,24,33,0.3)", borderRadius: 20, padding: "20px 0 8px" }}>
            <Intern pose={build >= 2 ? "confidentlyWrong" : "eager"} size={240} answer={build >= 2 ? graphics.internWrongAnswer : undefined} style={{ maxWidth: "100%", height: "auto" }} />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 56 }}>{t.name}</span>
          <span style={{ fontSize: "var(--size-body-min)" }}>{t.role}</span>
        </Card>
        <Build at={1} build={build}>
          <Card tone="ghost" label={t.strengthsLabel}>
            <List items={t.strengths} />
          </Card>
        </Build>
        <Build at={2} build={build}>
          <Card tone="warn" label={t.watchLabel}>
            <List items={t.watch} />
          </Card>
        </Build>
      </div>
      <Build at={2} build={build}>
        <p style={{ fontSize: "var(--size-body-lg)", fontWeight: 700, color: "var(--marigold)", textAlign: "center" }}>{t.ask}</p>
      </Build>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "10-intern-profile",
  act: 3,
  title: t.title,
  minutes: 2,
  builds: 2,
  timer: null,
  notes: t.notes,
  Component: InternProfile,
};
