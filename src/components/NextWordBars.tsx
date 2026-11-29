import { useEffect, useState } from "react";
import type { PatternRound } from "../content/patterns";
import { aiText } from "../content/script";
import { Rich } from "./Rich";

const reduceMotion = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};

interface NextWordBarsProps {
  round: PatternRound;
  /** false: just the half-phrase and a blank. true: the AI guesses (bars grow, pick types in, note appears). */
  revealed: boolean;
}

type Phase = "idle" | "bars" | "typing" | "done";

/**
 * "Guess the next word", a port of FX.guesser. Probability bars grow one after another, the
 * most likely word is picked and typed into the blank, a wrong pick turns chilli and shakes,
 * then the note appears. Blue bars because these are the AI's guesses.
 */
export function NextWordBars({ round, revealed }: NextWordBarsProps) {
  const skip = reduceMotion();
  const pickWord = round.options[round.pick][0];
  const [phase, setPhase] = useState<Phase>(revealed && skip ? "done" : "idle");
  const [typed, setTyped] = useState(revealed && skip ? pickWord.length : 0);

  useEffect(() => {
    if (!revealed) {
      setPhase("idle");
      setTyped(0);
      return;
    }
    if (skip) {
      setPhase("done");
      setTyped(pickWord.length);
      return;
    }
    const timers: number[] = [];
    // next frame: start the bars, so the width transition runs from zero
    timers.push(window.setTimeout(() => setPhase("bars"), 30));
    // same timing as FX.guesser: wait for the bars, then type the pick
    timers.push(
      window.setTimeout(() => {
        setPhase("typing");
        let i = 0;
        const tick = window.setInterval(() => {
          i += 1;
          setTyped(i);
          if (i >= pickWord.length) {
            window.clearInterval(tick);
            setPhase("done");
          }
        }, 70);
        timers.push(tick);
      }, 1100 + round.options.length * 160),
    );
    return () => timers.forEach((t) => (window.clearTimeout(t), window.clearInterval(t)));
  }, [revealed, round, pickWord, skip]);

  const grown = phase !== "idle";
  const picked = phase === "typing" || phase === "done";
  const wrong = phase === "done" && round.wrong;
  const blankColour = wrong ? "var(--chilli)" : "var(--marigold)";

  return (
    <div style={{ display: "grid", gap: 44 }}>
      <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 80, lineHeight: 1.15 }}>
        {round.prompt}{" "}
        <span
          className={wrong ? "fx-shake" : undefined}
          style={{ display: "inline-block", minWidth: 260, borderBottom: `6px dashed ${blankColour}`, color: blankColour, textAlign: "center", transition: "color 300ms" }}
        >
          {picked ? pickWord.slice(0, typed) : "?"}
          {phase === "typing" && <span className="typing-cursor" aria-hidden />}
        </span>
      </p>

      {revealed && (
        <div style={{ display: "grid", gap: 20, maxWidth: 1300 }}>
          <span style={{ fontSize: "var(--size-body-min)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)" }}>
            {aiText.guessLabel}
          </span>
          {round.options.map(([word, pct], k) => {
            const isPick = picked && k === round.pick;
            return (
              <div key={word} style={{ display: "grid", gridTemplateColumns: "220px 1fr 120px", gap: 28, alignItems: "center", fontSize: "var(--size-body)" }}>
                <span style={{ fontWeight: isPick ? 800 : 500 }}>{word}</span>
                <span style={{ height: 36, borderRadius: 99, background: "rgba(250,246,236,0.08)", overflow: "hidden" }}>
                  <span
                    style={{
                      display: "block",
                      height: "100%",
                      borderRadius: 99,
                      width: grown ? `${pct}%` : 0,
                      background: isPick ? "var(--ultramarine)" : "rgba(39,67,196,0.5)",
                      transition: skip ? "none" : `width 900ms cubic-bezier(.2,.8,.2,1) ${k * 160}ms, background 300ms`,
                    }}
                  />
                </span>
                <span style={{ textAlign: "right", fontVariantNumeric: "tabular-nums", opacity: grown ? 1 : 0, transition: "opacity 400ms 500ms" }}>{pct}%</span>
              </div>
            );
          })}
          <p style={{ fontSize: "var(--size-body-lg)", fontWeight: 600, marginTop: 12, minHeight: 56, opacity: phase === "done" ? 1 : 0, transition: "opacity 350ms" }}>
            <Rich text={round.note} />
          </p>
        </div>
      )}
    </div>
  );
}
