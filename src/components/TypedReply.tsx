import { useEffect, useState, type CSSProperties } from "react";
import { aiText } from "../content/script";
import { Card } from "./Card";

const reduceMotion = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};

interface TypedReplyProps {
  /** The pre-written answer. Newlines are kept. */
  text: string;
  label?: string;
  /** Thinking time before typing starts, in ms (FX.reply's "think"). */
  think?: number;
  /** ms between typing ticks (FX.type's "speed"). */
  speed?: number;
  /** Skip the animation and show the whole answer, like FX.show. */
  instant?: boolean;
  style?: CSSProperties;
}

/**
 * An AI reply that shows thinking dots, then types itself out (a port of FX.reply and FX.type).
 * The full answer is laid out from the start with the untyped part invisible, so the card never
 * changes size while it types. With reduced motion it appears at once.
 */
export function TypedReply({ text, label = aiText.replyLabel, think = 750, speed = 16, instant = false, style }: TypedReplyProps) {
  const skip = instant || reduceMotion();
  const [phase, setPhase] = useState<"think" | "type" | "done">(skip ? "done" : "think");
  const [shown, setShown] = useState(skip ? text.length : 0);

  useEffect(() => {
    if (skip) return;
    // Same pacing as FX.type: bigger steps for longer text.
    const step = text.length > 420 ? 4 : text.length > 220 ? 3 : 2;
    let i = 0;
    let tick: number | undefined;
    const start = window.setTimeout(() => {
      setPhase("type");
      tick = window.setInterval(() => {
        i = Math.min(text.length, i + step);
        setShown(i);
        if (i >= text.length) {
          window.clearInterval(tick);
          setPhase("done");
        }
      }, speed);
    }, think);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(tick);
    };
  }, [text, think, speed, skip]);

  return (
    <Card tone="ai" label={label} style={{ fontSize: "var(--size-body-min)", whiteSpace: "pre-line", position: "relative", ...style }}>
      <div style={{ position: "relative" }}>
        {/* the typed part, then the rest held invisible so the card keeps its final size */}
        <span>{text.slice(0, shown)}</span>
        {phase === "type" && <span className="typing-cursor" aria-hidden />}
        <span style={{ visibility: "hidden" }} aria-hidden>
          {text.slice(shown)}
        </span>
        {phase === "think" && (
          <span className="think-dots" aria-label="Thinking" style={{ position: "absolute", left: 0, top: 0 }}>
            <i />
            <i />
            <i />
          </span>
        )}
      </div>
    </Card>
  );
}
