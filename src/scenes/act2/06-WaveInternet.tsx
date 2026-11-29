import { script } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";
import { WaveLayout } from "./WaveLayout";

const t = script.waveInternet;

function WaveInternet({ build }: SceneProps) {
  return <WaveLayout t={t} build={build} era={1} />;
}

export const scene: Scene = {
  id: "06-wave-internet",
  act: 2,
  title: t.title,
  minutes: 1.5,
  builds: 3,
  timer: null,
  notes: t.notes,
  Component: WaveInternet,
};
