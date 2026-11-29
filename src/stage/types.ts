import type { ComponentType } from "react";

/** Props every scene component receives from the deck engine. */
export interface SceneProps {
  /** Current build step, from 0 (scene just arrived) up to scene.builds. */
  build: number;
}

/** The scene contract (BLUEPRINT.md section 6). Every scene file exports one of these as `scene`. */
export interface Scene {
  /** Storyboard number plus a slug, for example "13-trust-staircase". Also used in the URL hash. */
  id: string;
  /** Act number, 0 to 7. Keys 1 to 7 jump to the first scene of an act. */
  act: number;
  title: string;
  /** Planned minutes, for rehearsal mode. */
  minutes: number;
  /** Clicks inside this scene before Next moves on. 0 means the scene has no builds. */
  builds: number;
  /** Minutes for the activity timer, or null. */
  timer: number | null;
  /** True for the five video scenes, so Notes can show a play button. */
  video?: boolean;
  /** Presenter notes. Index i belongs to build i. */
  notes: string[];
  Component: ComponentType<SceneProps>;
}
