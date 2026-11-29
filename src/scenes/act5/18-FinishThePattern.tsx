import { NextWordBars } from "../../components/NextWordBars";
import { SceneFrame } from "../../components/SceneFrame";
import { patternRounds } from "../../content/patterns";
import { actKicker, script } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.finishPattern;

// Two builds per round: the half-phrase (the class shouts), then the AI's guess.
function FinishThePattern({ build }: SceneProps) {
  const roundIndex = Math.min(Math.floor(build / 2), patternRounds.length - 1);
  return (
    <SceneFrame kicker={actKicker(5, 2)} title={t.headline}>
      {/* Keyed on the round, so the phrase stays put while its bars play, and each new round fades in. */}
      <div key={roundIndex} style={{ animation: "fadeUp 350ms ease-out" }}>
        <NextWordBars round={patternRounds[roundIndex]} revealed={build % 2 === 1} />
      </div>
      <p style={{ fontSize: "var(--size-caption)", color: "var(--muted)", marginTop: "auto" }}>{t.caption}</p>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "18-finish-the-pattern",
  act: 5,
  title: t.title,
  minutes: 2,
  builds: patternRounds.length * 2 - 1,
  timer: null,
  notes: t.notes,
  Component: FinishThePattern,
};
