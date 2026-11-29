import { useEffect, useState } from "react";
import { Card, List } from "../../components/Card";
import { Intern } from "../../components/Intern";
import { SceneFrame } from "../../components/SceneFrame";
import { SlotMachine } from "../../components/SlotMachine";
import { Timer } from "../../components/Timer";
import { mashups } from "../../content/mashups";
import { actKicker, script } from "../../content/script";
import { Build } from "../../stage/Build";
import { usePins } from "../../stage/pins";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.mashup;
const TIMER = 6;

const randomPair = (not?: number) => {
  let i = Math.floor(Math.random() * mashups.length);
  if (mashups.length > 1 && i === not) i = (i + 1) % mashups.length;
  return i;
};

function MashupMachine({ build }: SceneProps) {
  // The reels spin when build 1 arrives. Going back to build 0 clears them for a fresh spin.
  const [spin, setSpin] = useState<{ pair: number; n: number } | null>(null);
  useEffect(() => {
    if (build >= 1 && !spin) setSpin({ pair: randomPair(), n: 1 });
    if (build === 0 && spin) setSpin(null);
  }, [build, spin]);
  const pair = spin ? mashups[spin.pair] : null;
  // Typed into the Notes window by the presenter, one student idea at a time.
  const pins = usePins();

  return (
    <SceneFrame kicker={actKicker(5, 2)} title={t.headline} bodyStyle={{ gap: 36 }}>
      <SlotMachine
        pairs={mashups}
        pair={spin?.pair ?? null}
        spinKey={spin?.n ?? 0}
        onRespin={build < 4 ? () => setSpin((s) => ({ pair: randomPair(s?.pair), n: (s?.n ?? 0) + 1 })) : undefined}
      />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, flex: 1, minHeight: 0 }}>
        <div style={{ display: "grid", gap: 28, alignContent: "start" }}>
          {build < 3 ? (
            <>
              <p style={{ fontSize: "var(--size-body)", fontWeight: 600 }}>{t.task}</p>
              <Build at={2} build={build}>
                <Timer />
              </Build>
            </>
          ) : (
            <Card tone="human" label={t.pinnedLabel} style={{ animation: "fadeUp 350ms ease-out" }}>
              {pins.length ? (
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 18, fontSize: "var(--size-body-min)" }}>
                  {pins.map((p, i) => (
                    <li key={p + i} style={{ display: "grid", gridTemplateColumns: "48px 1fr", gap: 12, animation: "fadeUp 350ms ease-out" }}>
                      <span style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}>{i + 1}.</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <span style={{ fontSize: "var(--size-body-min)", opacity: 0.85 }}>{t.pinnedEmpty}</span>
              )}
            </Card>
          )}
        </div>
        <div style={{ display: "grid", gap: 28, alignContent: "start" }}>
          {build < 4 ? (
            // The intern waits with its own ideas, revealed on the next click.
            build === 3 && (
              <div style={{ display: "grid", justifyItems: "center", animation: "fadeUp 350ms ease-out" }}>
                <Intern pose="waiting" size={300} />
              </div>
            )
          ) : (
            pair && (
              <Card tone="ai" label={t.aiLabel} style={{ animation: "fadeUp 350ms ease-out" }}>
                <List items={pair.aiIdeas} />
              </Card>
            )
          )}
        </div>
      </div>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "20-mashup-machine",
  act: 5,
  title: t.title,
  minutes: 7,
  builds: 4,
  timer: TIMER,
  notes: t.notes,
  Component: MashupMachine,
};
