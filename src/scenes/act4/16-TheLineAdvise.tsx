import { Statement } from "../../components/Statement";
import { script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.lineAdvise;

function TheLineAdvise({ build }: SceneProps) {
  return (
    <Statement line={t.line}>
      <Build at={1} build={build}>
        <div style={{ display: "grid", gap: 12, fontSize: "var(--size-body-min)", color: "var(--cream)", opacity: 0.9 }}>
          <p>{t.care}</p>
          <p style={{ color: "var(--muted)" }}>{t.helpline}</p>
        </div>
      </Build>
    </Statement>
  );
}

export const scene: Scene = {
  id: "16-line-humans-decide",
  act: 4,
  title: t.title,
  minutes: 0.5,
  builds: 1,
  timer: null,
  notes: t.notes,
  Component: TheLineAdvise,
};
