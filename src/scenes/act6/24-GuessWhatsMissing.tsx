import { Card } from "../../components/Card";
import { Thali } from "../../components/Thali";
import { SceneFrame } from "../../components/SceneFrame";
import { actKicker, script } from "../../content/script";
import { ingredientNames, stories } from "../../content/stories";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.guessMissing;

// Two builds per story: read the story, then reveal the missing katori.
function GuessWhatsMissing({ build }: SceneProps) {
  if (build === 0) {
    return (
      <SceneFrame kicker={actKicker(6, 3)} title={t.headline}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 28, flex: 1, minHeight: 0 }}>
          {stories.map((s) => (
            <Card key={s.name} tone="ghost" label={s.job} style={{ justifyContent: "end" }}>
              {s.name}
            </Card>
          ))}
        </div>
      </SceneFrame>
    );
  }
  const s = stories[Math.floor((build - 1) / 2)];
  const revealed = build % 2 === 0;
  return (
    <SceneFrame kicker={actKicker(6, 3)} title={t.headline}>
      <div key={s.name} style={{ display: "grid", gridTemplateColumns: "460px 1fr", gap: 64, flex: 1, minHeight: 0, animation: "fadeUp 350ms ease-out" }}>
        {/* Full plate while the class guesses. On the reveal the missing katori empties and flashes chilli. */}
        <Thali
          size={460}
          fills={{ ai: 1, subject: 1, human: 1, [s.missing]: revealed ? 0 : 1 }}
          dim={revealed}
          flash={revealed ? s.missing : null}
        />
        <div style={{ display: "grid", gap: 32, alignContent: "start" }}>
          <Card tone="paper" label={`${s.name}, ${s.job}`}>
            {s.story}
          </Card>
          {revealed && (
            <div style={{ animation: "fadeUp 350ms ease-out", display: "grid", gap: 20 }}>
              <Card tone="warn" label={t.revealLabel} style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 64 }}>
                {ingredientNames[s.missing]}
              </Card>
              <p style={{ fontSize: "var(--size-body)", fontWeight: 600 }}>{s.reveal}</p>
            </div>
          )}
        </div>
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "24-guess-whats-missing",
  act: 6,
  title: t.title,
  minutes: 4,
  builds: stories.length * 2,
  timer: null,
  notes: t.notes,
  Component: GuessWhatsMissing,
};
