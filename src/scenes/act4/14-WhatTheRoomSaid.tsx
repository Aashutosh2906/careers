import { Rich } from "../../components/Rich";
import { SceneFrame } from "../../components/SceneFrame";
import { TrustStaircase } from "../../components/TrustStaircase";
import { actKicker, graphics, script } from "../../content/script";
import { exampleVotes, trustOptions, trustSteps } from "../../content/trust";
import { Build } from "../../stage/Build";
import { useTrustVotes } from "../../stage/trustVotes";
import type { Scene, SceneProps } from "../../stage/types";
import { TrustOption } from "./TrustOption";

const t = script.roomSaid;

function WhatTheRoomSaid({ build }: SceneProps) {
  const votes = useTrustVotes();
  const recorded = votes.some((v) => v !== null);
  return (
    <SceneFrame kicker={actKicker(4, 1)} title={t.headline}>
      <div style={{ display: "grid", gridTemplateColumns: "1000px 1fr", gap: 48, flex: 1, minHeight: 0 }}>
        <TrustStaircase steps={trustSteps} markers={recorded ? votes : exampleVotes} zoomOut />
        <div style={{ display: "grid", gap: 20, alignContent: "center" }}>
          {trustOptions.map((o) => (
            <TrustOption key={o.id} id={o.id} label={o.label} compact />
          ))}
          <Build at={2} build={build}>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 52, lineHeight: 1.15, marginTop: 24 }}>
              <Rich text={t.line} />
            </p>
          </Build>
          {!recorded && <p style={{ fontSize: "var(--size-caption)", color: "var(--chilli)" }}>{graphics.trustExample}</p>}
        </div>
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "14-what-the-room-said",
  act: 4,
  title: t.title,
  minutes: 1,
  builds: 2,
  timer: null,
  notes: t.notes,
  Component: WhatTheRoomSaid,
};
