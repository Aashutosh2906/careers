import { Card } from "../../components/Card";
import { GraphicBox } from "../../components/GraphicBox";
import { SceneFrame } from "../../components/SceneFrame";
import { SourceLine } from "../../components/SourceLine";
import { spreadsheet } from "../../content/research";
import { actKicker, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.spreadsheet;

const Big = ({ v }: { v: string }) => <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 120, lineHeight: 1 }}>{v}</span>;

function Spreadsheet({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(2)} title={t.headline}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>
        <Card tone="ghost" label={t.before.label}>
          <Big v={t.before.value} />
        </Card>
        <Build at={1} build={build}>
          <Card tone="point" label={t.after.label} style={{ height: "100%" }}>
            <Big v={t.after.value} />
          </Card>
        </Build>
      </div>
      {build < 2 && (
        <GraphicBox
          name="Clock spinning through 8 hours, then the Run spreadsheet button"
          note={`The presenter clicks "${t.button}" for the reveal.`}
          style={{ flex: 1 }}
        />
      )}
      <Build at={2} build={build}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>
          <Card tone="ghost" label={t.fewer.label} style={{ opacity: 0.6 }}>
            {t.fewer.text}
          </Card>
          <Card tone="human" label={t.more.label}>
            {t.more.text}
          </Card>
        </div>
      </Build>
      <Build at={3} build={build}>
        <SourceLine item={spreadsheet} />
      </Build>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "07-spreadsheet",
  act: 2,
  title: t.title,
  minutes: 1.5,
  builds: 3,
  timer: null,
  notes: t.notes,
  Component: Spreadsheet,
};
