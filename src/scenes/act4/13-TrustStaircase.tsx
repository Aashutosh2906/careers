import { SceneFrame } from "../../components/SceneFrame";
import { TrustStaircase } from "../../components/TrustStaircase";
import { actKicker, script } from "../../content/script";
import { trustOptions, trustSteps } from "../../content/trust";
import { setTrustVote, useTrustVotes } from "../../stage/trustVotes";
import type { Scene, SceneProps } from "../../stage/types";
import { TrustOption } from "./TrustOption";

const t = script.trustStaircase;

function TrustStaircaseScene({ build }: SceneProps) {
  const votes = useTrustVotes();
  const step = build > 0 ? trustSteps[build - 1] : null;
  return (
    <SceneFrame kicker={actKicker(4, 1)} title={t.headline}>
      <div style={{ display: "grid", gridTemplateColumns: "1000px 1fr", gap: 48, flex: 1, minHeight: 0 }}>
        <TrustStaircase steps={trustSteps} active={build} markers={votes} />
        <div style={{ display: "grid", gap: 28, alignContent: "center" }}>
          {/* Keyed on the step, so each new question fades in fresh. */}
          <p key={build} style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 52, lineHeight: 1.15, animation: "fadeUp 350ms ease-out" }}>
            {step ? step.question : t.intro}
          </p>
          {trustOptions.map((o) => (
            <TrustOption
              key={o.id}
              id={o.id}
              label={o.label}
              chosen={build > 0 && votes[build - 1] === o.id}
              onClick={build > 0 ? () => setTrustVote(build - 1, o.id) : undefined}
            />
          ))}
        </div>
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "13-trust-staircase",
  act: 4,
  title: t.title,
  minutes: 4,
  builds: trustSteps.length,
  timer: null,
  notes: t.notes,
  Component: TrustStaircaseScene,
};
