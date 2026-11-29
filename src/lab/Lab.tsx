import { MotionConfig } from "motion/react";
import { Intern, type InternPose } from "../components/Intern";
import { Stage } from "../stage/Stage";

const poses: InternPose[] = ["eager", "fast", "confused", "confidentlyWrong", "waiting"];

/**
 * Dev-only graphics lab: open http://localhost:5173/?lab to see the signature graphics on the
 * 1920x1080 stage, outside the show. Not included in production builds.
 */
export default function Lab() {
  return (
    <MotionConfig reducedMotion="user">
      <Stage>
        <div style={{ position: "absolute", inset: 0, padding: 80, display: "flex", flexWrap: "wrap", gap: 60, alignItems: "end" }}>
          {poses.map((p) => (
            <div key={p} style={{ display: "grid", justifyItems: "center", gap: 12 }}>
              <Intern pose={p} size={300} />
              <span style={{ fontSize: 32 }}>{p}</span>
            </div>
          ))}
        </div>
      </Stage>
    </MotionConfig>
  );
}
