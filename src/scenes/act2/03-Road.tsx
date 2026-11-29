import { SceneFrame } from "../../components/SceneFrame";
import { TimelineRoad } from "../../components/TimelineRoad";
import { actKicker, script } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.road;

// The road draws in from the left, then one signpost goes up per build.
function Road({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(2)} title={t.headline} bodyStyle={{ justifyContent: "center" }}>
      <TimelineRoad milestones={t.milestones} view="overview" shown={build} />
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "03-road-of-work",
  act: 2,
  title: t.title,
  minutes: 1,
  builds: 3,
  timer: null,
  notes: t.notes,
  Component: Road,
};
