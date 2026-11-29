import { motion } from "motion/react";
import { Card } from "../../components/Card";
import { CVSort } from "../../components/CVSort";
import { SceneFrame } from "../../components/SceneFrame";
import { SourceLine } from "../../components/SourceLine";
import { hiringTool } from "../../content/research";
import { actKicker, labels, script } from "../../content/script";
import { Build } from "../../stage/Build";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.hiringTool;

function HiringTool({ build }: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(4, 1)} title={t.headline}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 56, flex: 1, minHeight: 0 }}>
        <div style={{ position: "relative", display: "grid" }}>
          <CVSort step={build} />
          {build >= 4 && (
            <motion.div
              initial={{ scale: 2.4, opacity: 0, rotate: -8 }}
              animate={{ scale: 1, opacity: 1, rotate: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                translate: "-50% -50%",
                border: "8px solid var(--chilli)",
                color: "var(--chilli)",
                background: "rgba(27,36,48,0.85)",
                borderRadius: 16,
                padding: "8px 40px",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 112,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {t.stamp}
            </motion.div>
          )}
        </div>
        <div style={{ display: "grid", gap: 28, alignContent: "start" }}>
          {t.steps.map((s, i) => (
            <Build key={s} at={i + 1} build={build}>
              <Card tone={i === 2 ? "warn" : "ai"} label={`${labels.step} ${i + 1}`} style={{ fontSize: "var(--size-body-min)" }}>
                {s}
              </Card>
            </Build>
          ))}
        </div>
      </div>
      <Build at={4} build={build}>
        <SourceLine item={hiringTool} />
      </Build>
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "15-hiring-tool",
  act: 4,
  title: t.title,
  minutes: 1.5,
  builds: 4,
  timer: null,
  notes: t.notes,
  Component: HiringTool,
};
