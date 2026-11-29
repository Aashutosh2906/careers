import { AnimatePresence, motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

interface BuildProps {
  /** Show this element from build step `at` onward. */
  at: number;
  /** The scene's current build (from SceneProps). */
  build: number;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}

/**
 * One build step inside a scene: 350ms ease-out entrance with a small rise.
 * Steps going backwards fade away again. Place Builds in reading order.
 */
export function Build({ at, build, children, style, className }: BuildProps) {
  return (
    <AnimatePresence initial={false}>
      {build >= at && (
        <motion.div
          className={className}
          style={style}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
