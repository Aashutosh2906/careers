import { useEffect, useRef } from "react";
import { openChannel, VIDEO_TOGGLE, type Command, type ShowState } from "./sync";
import { timer, useTimer } from "./timer";
import { addPin, clearPins, removePin, usePins } from "./pins";
import { rehearsal } from "./rehearsal";
import { clearTrustVotes, setTrustVote, useTrustVotes } from "./trustVotes";
import type { Deck } from "./useDeck";

/**
 * Stage side of the Stage and Notes link. Broadcasts the show state whenever it changes,
 * and carries out commands sent from the Notes window.
 */
export function useShowSync(deck: Deck) {
  const votes = useTrustVotes();
  const pins = usePins();
  const t = useTimer();
  const state: ShowState = { index: deck.index, build: deck.build, blackout: deck.blackout, votes, pins, timer: t };

  const latest = useRef({ deck, state });
  latest.current = { deck, state };
  const channel = useRef<ReturnType<typeof openChannel>>(null);

  useEffect(() => {
    const ch = openChannel((m) => {
      if (m.kind !== "command") return;
      const { deck: d, state: s } = latest.current;
      const c: Command = m.command;
      switch (c.type) {
        case "next":
          return d.next();
        case "back":
          return d.back();
        case "goto":
          return d.goTo(c.index, c.build ?? 0);
        case "blackout":
          return d.toggleBlackout();
        case "timer":
          return c.action === "toggle" ? timer.toggle() : timer.reset();
        case "trust:majority":
          return setTrustVote(c.step, c.choice);
        case "trust:clear":
          return clearTrustVotes();
        case "pin:add":
          return addPin(c.text);
        case "pin:remove":
          return removePin(c.index);
        case "pin:clear":
          return clearPins();
        case "video":
          // VideoScene listens for this, the same as pressing V on the Stage.
          return window.dispatchEvent(new Event(VIDEO_TOGGLE));
        case "rehearsal":
          return rehearsal.toggle();
        case "hello":
          return ch?.post({ kind: "state", state: s });
      }
    });
    channel.current = ch;
    return () => ch?.close();
  }, []);

  // Broadcast every change. JSON keeps the dependency simple and the message small.
  const json = JSON.stringify(state);
  useEffect(() => {
    channel.current?.post({ kind: "state", state: JSON.parse(json) });
  }, [json]);
}
