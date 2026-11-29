import { ProfessionGrid } from "../../components/ProfessionGrid";
import { SceneFrame } from "../../components/SceneFrame";
import { professions } from "../../content/professions";
import { actKicker, script } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.jobsSplit;

function HowJobsSplit(_: SceneProps) {
  return (
    <SceneFrame kicker={actKicker(6, 3)} title={t.headline}>
      <p style={{ fontSize: "var(--size-body)", marginTop: -16 }}>{t.hint}</p>
      <ProfessionGrid professions={professions} columns={t.columns} />
    </SceneFrame>
  );
}

export const scene: Scene = {
  id: "25-how-jobs-split",
  act: 6,
  title: t.title,
  minutes: 3,
  builds: 0,
  timer: null,
  notes: t.notes,
  Component: HowJobsSplit,
};
