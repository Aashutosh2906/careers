import { script } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";
import { WaveLayout } from "./WaveLayout";

const t = script.waveMachines;

function WaveMachines({ build }: SceneProps) {
  return <WaveLayout t={t} build={build} era={0} />;
}

export const scene: Scene = {
  id: "05-wave-machines",
  act: 2,
  title: t.title,
  minutes: 1.5,
  builds: 3,
  timer: null,
  notes: t.notes,
  Component: WaveMachines,
};
