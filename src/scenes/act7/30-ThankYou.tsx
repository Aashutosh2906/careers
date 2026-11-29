import { GraphicBox } from "../../components/GraphicBox";
import { Rich } from "../../components/Rich";
import { script } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.thankYou;

function ThankYou(_: SceneProps) {
  return (
    <div style={{ position: "absolute", inset: 0, padding: "120px 160px", display: "grid", gap: 56, alignContent: "center" }}>
      <h1 style={{ fontSize: 96, lineHeight: 1.1, maxWidth: 1500 }}>
        <Rich text={t.line} />
      </h1>
      <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 72, color: "var(--cream)" }}>{t.thanks}</p>
      <GraphicBox name="ThinkHumanly logo" style={{ minHeight: 120, width: 520 }} />
    </div>
  );
}

export const scene: Scene = {
  id: "30-thank-you",
  act: 7,
  title: t.title,
  minutes: 2,
  builds: 0,
  timer: null,
  notes: t.notes,
  Component: ThankYou,
};
