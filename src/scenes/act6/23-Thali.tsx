import { Card, type Tone } from "../../components/Card";
import { Rich } from "../../components/Rich";
import { SceneFrame } from "../../components/SceneFrame";
import { Thali as ThaliGraphic } from "../../components/Thali";
import { actKicker, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.thali;
const tones: Record<string, Tone> = { ai: "ai", subject: "paper", human: "human" };

function Thali({ build }: SceneProps) {
  const dimmed = build >= 5;
  return (
    <SceneFrame kicker={actKicker(6, 3)} title={t.headline}>
      <div style={{ display: "grid", gridTemplateColumns: "580px 1fr", gap: 72, flex: 1, minHeight: 0, alignItems: "center" }}>
        {/* Katoris fill one per build. On the last build the human touch empties and the plate dims. */}
        <ThaliGraphic
          size={580}
          fills={{ ai: build >= 1 ? 1 : 0, subject: build >= 2 ? 1 : 0, human: build >= 3 && !dimmed ? 1 : 0 }}
          dim={dimmed}
          flash={dimmed ? "human" : null}
        />
        <div style={{ display: "grid", gap: 18, alignContent: "center" }}>
          {t.katoris.map((k, i) => (
            <Build key={k.id} at={i + 1} build={build}>
              <Card
                tone={tones[k.id]}
                label={k.name}
                style={{ fontSize: "var(--size-body-min)", padding: "24px 40px", opacity: dimmed && k.id === "human" ? 0.3 : 1, transition: "opacity 600ms" }}
              >
                {k.desc}
              </Card>
            </Build>
          ))}
          <Build at={4} build={build}>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 52, color: "var(--marigold)", marginTop: 8, whiteSpace: "nowrap" }}>{t.formula}</p>
          </Build>
          <Build at={5} build={build}>
            <p style={{ fontSize: "var(--size-body-lg)", fontWeight: 600 }}>
              <Rich text={t.empty} />
            </p>
          </Build>
        </div>
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "23-thali",
  act: 6,
  title: t.title,
  minutes: 3,
  builds: 5,
  timer: null,
  notes: t.notes,
  Component: Thali,
};
