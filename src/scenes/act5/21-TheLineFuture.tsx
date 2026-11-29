import { MirrorFrame } from "../../components/MirrorFrame";
import { Rich } from "../../components/Rich";
import { graphics, script } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.lineFuture;

function TheLineFuture(_: SceneProps) {
  return (
    <div style={{ position: "absolute", inset: 0, padding: "90px 180px 100px", display: "grid", alignContent: "center", justifyItems: "center", gap: 56, textAlign: "center" }}>
      <div style={{ width: 880, display: "grid", gap: 16 }}>
        <MirrorFrame />
        <p style={{ fontSize: "var(--size-caption)", color: "var(--muted)" }}>{graphics.mirrorBehind}</p>
      </div>
      <h1 style={{ fontSize: 88, lineHeight: 1.1, maxWidth: 1560, textWrap: "balance" }}>
        <Rich text={t.line} />
      </h1>
    </div>
  );
}

export const scene: Scene = {
  id: "21-line-invent-the-future",
  act: 5,
  title: t.title,
  minutes: 0.5,
  builds: 0,
  timer: null,
  notes: t.notes,
  Component: TheLineFuture,
};
