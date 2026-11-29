import { AnimatePresence, MotionConfig } from "motion/react";
import { useCallback, useEffect } from "react";
import { scenes } from "./scenes";
import { ContentsMenu } from "./stage/ContentsMenu";
import { rehearsal } from "./stage/rehearsal";
import { RehearsalPanel } from "./stage/RehearsalPanel";
import { SceneRouter } from "./stage/SceneRouter";
import { Stage } from "./stage/Stage";
import { timer } from "./stage/timer";
import { useDeck } from "./stage/useDeck";
import { useShowSync } from "./stage/useShowSync";

export default function App() {
  const deck = useDeck(scenes);
  useShowSync(deck);
  const progress = scenes.length > 1 ? deck.index / (scenes.length - 1) : 1;
  const { goTo, setMenuOpen } = deck;

  // Each scene starts with its own timer, full and paused (or none).
  const sceneTimer = deck.scene.timer;
  useEffect(() => timer.load(sceneTimer), [deck.scene.id, sceneTimer]);
  // Rehearsal mode counts the time spent in every scene.
  useEffect(() => rehearsal.enter(deck.scene.id), [deck.scene.id]);

  const pick = useCallback(
    (i: number) => {
      goTo(i, 0);
      setMenuOpen(false);
    },
    [goTo, setMenuOpen],
  );

  return (
    <MotionConfig reducedMotion="user">
      <Stage blackout={deck.blackout} progress={progress}>
        <SceneRouter scene={deck.scene} build={deck.build} />
        <RehearsalPanel scenes={scenes} current={deck.index} />
        <AnimatePresence>{deck.menuOpen && <ContentsMenu key="menu" scenes={scenes} current={deck.index} onPick={pick} />}</AnimatePresence>
      </Stage>
    </MotionConfig>
  );
}
