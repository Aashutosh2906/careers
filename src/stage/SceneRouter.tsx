import { AnimatePresence, motion } from "motion/react";
import type { Scene } from "./types";

const DRIFT = 24; // stage pixels of upward drift
const ease = [0.2, 0.8, 0.2, 1] as const;

interface SceneRouterProps {
  scene: Scene;
  build: number;
}

/**
 * Renders the current scene. Scene change is a 500ms cross-fade with a slight upward drift:
 * the old scene fades out while rising a little, the new one fades in while rising into place.
 * With reduced motion turned on (MotionConfig reducedMotion="user"), only the fade remains.
 */
export function SceneRouter({ scene, build }: SceneRouterProps) {
  const { Component } = scene;
  return (
    <AnimatePresence initial={false}>
      <motion.section
        key={scene.id}
        aria-label={scene.title}
        initial={{ opacity: 0, y: DRIFT }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -DRIFT }}
        transition={{ duration: 0.5, ease }}
        style={{ position: "absolute", inset: 0 }}
      >
        <Component build={build} />
      </motion.section>
    </AnimatePresence>
  );
}
