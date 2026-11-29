import { SceneFrame } from "../../components/SceneFrame";
import { TimelineRoad } from "../../components/TimelineRoad";
import { actKicker, script } from "../../content/script";
import { Build } from "../../stage/Build";

interface WaveText {
  headline: string;
  fell: string[];
  grew: string[];
  grewNote: string;
  ask: string;
}

/**
 * Shared layout for scenes 4 and 6: the road zoomed in on one era.
 * Build 1: old tasks fall off the road. Build 2: new jobs sprout. Build 3: the question.
 */
export function WaveLayout({ t, build, era }: { t: WaveText; build: number; era: number }) {
  return (
    <SceneFrame kicker={actKicker(2)} title={t.headline} bodyStyle={{ gap: 28 }}>
      <TimelineRoad milestones={script.road.milestones} view={era} tasks={t.fell} fallen={build >= 1} jobs={t.grew} grown={build >= 2} />
      <div style={{ display: "grid", gap: 16, textAlign: "center" }}>
        <Build at={2} build={build}>
          <p style={{ fontSize: "var(--size-body)", fontWeight: 600 }}>{t.grewNote}</p>
        </Build>
        <Build at={3} build={build}>
          <p style={{ fontSize: "var(--size-body-lg)", fontWeight: 700, color: "var(--marigold)" }}>{t.ask}</p>
        </Build>
      </div>
    </SceneFrame>
  );
}
