import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { HandGlyph } from "../components/svg";
import { optionColours } from "../components/TrustStaircase";
import { notesUi as ui } from "../content/script";
import { trustOptions, trustSteps } from "../content/trust";
import { scenes } from "../scenes";
import { openChannel, type Command, type ShowState } from "../stage/sync";
import { MAX_PIN_LENGTH, MAX_PINS } from "../stage/pins";
import { formatTime, remaining, timer, useNow, useTimer } from "../stage/timer";

const TRUST_SCENE = "13-trust-staircase";
const MASHUP_SCENE = "20-mashup-machine";

/** Scene 20: type a student's idea and press Enter to pin it on the Stage. */
function PinBox({ pins, send }: { pins: string[]; send: (c: Command) => void }) {
  const [text, setText] = useState("");
  const full = pins.length >= MAX_PINS;
  return (
    <Panel title={ui.pins}>
      <p style={{ color: "var(--muted)" }}>{full ? ui.pinFull(MAX_PINS) : ui.pinHint}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim() || full) return;
          send({ type: "pin:add", text: text.trim() });
          setText("");
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && e.currentTarget.blur()}
          disabled={full}
          maxLength={MAX_PIN_LENGTH}
          placeholder={ui.pinPlaceholder}
          aria-label={ui.pinPlaceholder}
          style={{ width: "100%", font: "inherit", fontSize: 22, padding: "14px 16px", borderRadius: 12, border: "2px solid var(--marigold)", background: "var(--deep-slate)", color: "var(--cream)", opacity: full ? 0.5 : 1 }}
        />
      </form>
      <span style={{ color: "var(--muted)", fontSize: 14 }}>
        {text.length} / {MAX_PIN_LENGTH}
      </span>
      {pins.length ? (
        <ol style={{ margin: 0, paddingLeft: 24, display: "grid", gap: 8 }}>
          {pins.map((p, i) => (
            <li key={p + i}>
              <span style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
                <span>{p}</span>
                <Btn onClick={() => send({ type: "pin:remove", index: i })}>{ui.pinRemove}</Btn>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p style={{ color: "var(--muted)" }}>{ui.pinNone}</p>
      )}
      {pins.length > 0 && (
        <div>
          <Btn onClick={() => send({ type: "pin:clear" })}>{ui.pinClear}</Btn>
        </div>
      )}
    </Panel>
  );
}

function Panel({ title, children, style }: { title?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <section style={{ background: "rgba(250,246,236,0.06)", border: "1px solid rgba(250,246,236,0.12)", borderRadius: 18, padding: 20, display: "grid", gap: 14, alignContent: "start", ...style }}>
      {title && <h2 style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)" }}>{title}</h2>}
      {children}
    </section>
  );
}

function Btn({ children, onClick, tone = "ghost", big = false, disabled = false }: { children: ReactNode; onClick: () => void; tone?: "ghost" | "point" | "warn"; big?: boolean; disabled?: boolean }) {
  const bg = tone === "point" ? "var(--marigold)" : tone === "warn" ? "var(--chilli)" : "rgba(250,246,236,0.1)";
  const fg = tone === "point" ? "var(--stage-slate)" : "var(--cream)";
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        onClick();
        e.currentTarget.blur(); // keep the keyboard shortcuts working
      }}
      style={{ font: "inherit", fontSize: big ? 22 : 16, fontWeight: 700, color: fg, background: bg, border: 0, borderRadius: 12, padding: big ? "16px 26px" : "10px 16px", cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.4 : 1 }}
    >
      {children}
    </button>
  );
}

/**
 * The presenter's Notes window (notes.html), for the laptop screen. It mirrors the Stage over
 * BroadcastChannel and sends it commands, so either window can move the show.
 */
export default function NotesApp() {
  const [show, setShow] = useState<ShowState | null>(null);
  const [lastSeen, setLastSeen] = useState(0);
  const channel = useRef<ReturnType<typeof openChannel>>(null);
  const t = useTimer();
  const now = useNow(true, 500);

  useEffect(() => {
    const ch = openChannel((m) => {
      if (m.kind !== "state") return;
      setShow(m.state);
      setLastSeen(Date.now());
      timer.mirror(m.state.timer);
    });
    channel.current = ch;
    // Ask the Stage for its state now, and keep asking so we notice if it closes.
    const hello = () => ch?.post({ kind: "command", command: { type: "hello" } });
    hello();
    const id = window.setInterval(hello, 2500);
    return () => {
      window.clearInterval(id);
      ch?.close();
    };
  }, []);

  const send = (command: Command) => channel.current?.post({ kind: "command", command });
  const connected = show !== null && now - lastSeen < 6000;

  // The same keys as the Stage, forwarded to it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;
      const k = e.key;
      let c: Command | null = null;
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(k)) c = { type: "next" };
      else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(k)) c = { type: "back" };
      else if (k === "b" || k === "B" || k === ".") c = { type: "blackout" };
      else if (k === "t" || k === "T") c = { type: "timer", action: "toggle" };
      else if (k === "v" || k === "V") c = { type: "video" };
      else if ((k === "r" || k === "R") && !e.shiftKey) c = { type: "rehearsal" };
      if (!c) return;
      e.preventDefault();
      channel.current?.post({ kind: "command", command: c });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scene = show ? scenes[show.index] : null;
  const build = show?.build ?? 0;
  const nextScene = show ? scenes[show.index + 1] : undefined;

  return (
    <div style={{ minHeight: "100vh", padding: 24, display: "grid", gap: 18, alignContent: "start", fontSize: 18 }}>
      {/* top bar */}
      <header style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: connected ? "var(--teal)" : "var(--chilli)" }} />
        <span style={{ color: "var(--muted)", fontWeight: 600 }}>{connected ? ui.connected : ui.waiting}</span>
        <span style={{ flex: 1 }} />
        {show && (
          <select
            value={show.index}
            onChange={(e) => {
              send({ type: "goto", index: Number(e.target.value) });
              e.currentTarget.blur();
            }}
            style={{ font: "inherit", fontSize: 16, padding: "8px 10px", borderRadius: 10, background: "var(--deep-slate)", color: "var(--cream)", border: "1px solid rgba(250,246,236,0.2)" }}
          >
            {scenes.map((s, i) => (
              <option key={s.id} value={i}>
                {parseInt(s.id, 10)}. {s.title}
              </option>
            ))}
          </select>
        )}
        <Btn onClick={() => send({ type: "back" })} disabled={!connected}>
          {ui.back}
        </Btn>
        <Btn onClick={() => send({ type: "blackout" })} tone={show?.blackout ? "warn" : "ghost"} disabled={!connected}>
          {show?.blackout ? ui.blackoutOn : ui.blackout}
        </Btn>
        <Btn onClick={() => send({ type: "next" })} tone="point" big disabled={!connected}>
          {ui.next}
        </Btn>
      </header>

      {scene && (
        <>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 20px" }}>
            <h1 style={{ fontSize: 40 }}>
              {parseInt(scene.id, 10)}. {scene.title}
            </h1>
            <span style={{ color: "var(--muted)", fontWeight: 600 }}>
              {ui.sceneOf(show!.index, scenes.length - 1)} · {ui.buildOf(build, scene.builds)}
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.6fr) minmax(320px, 1fr)", gap: 18, alignItems: "start" }}>
            <div style={{ display: "grid", gap: 18 }}>
              <Panel title={ui.sayNow} style={{ borderColor: "var(--marigold)" }}>
                <p style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.35 }}>{scene.notes[build] ?? ""}</p>
              </Panel>

              {scene.id === TRUST_SCENE && (
                <Panel title={ui.trust}>
                  {build === 0 ? (
                    <p style={{ color: "var(--muted)" }}>{ui.trustWait}</p>
                  ) : (
                    <>
                      <p style={{ fontSize: 22, fontWeight: 700 }}>{trustSteps[build - 1].question}</p>
                      <p style={{ color: "var(--muted)" }}>{ui.trustHint}</p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                        {trustOptions.map((o) => {
                          const c = optionColours[o.id];
                          const on = show!.votes[build - 1] === o.id;
                          return (
                            <button
                              key={o.id}
                              type="button"
                              onClick={(e) => {
                                send({ type: "trust:majority", step: build - 1, choice: o.id });
                                e.currentTarget.blur();
                              }}
                              style={{
                                font: "inherit",
                                fontSize: 22,
                                fontWeight: 800,
                                minHeight: 120,
                                display: "grid",
                                justifyItems: "center",
                                alignContent: "center",
                                gap: 10,
                                padding: 14,
                                borderRadius: 16,
                                cursor: "pointer",
                                color: c.fg,
                                background: c.bg,
                                border: on ? "6px solid var(--marigold)" : "6px solid transparent",
                              }}
                            >
                              <svg width={44} height={44} viewBox="-22 -22 44 44">
                                <HandGlyph size={34} fill={c.fg} />
                              </svg>
                              {o.label}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                    <span style={{ color: "var(--muted)", fontWeight: 600 }}>{ui.steps}:</span>
                    {trustSteps.map((s, i) => {
                      const v = show!.votes[i];
                      return (
                        <span key={s.short} style={{ fontSize: 14, padding: "4px 10px", borderRadius: 99, background: v ? optionColours[v].bg : "rgba(250,246,236,0.08)", color: v ? optionColours[v].fg : "var(--muted)" }}>
                          {i + 1}. {s.short}
                        </span>
                      );
                    })}
                    <Btn onClick={() => send({ type: "trust:clear" })}>{ui.clearVotes}</Btn>
                  </div>
                </Panel>
              )}

              {scene.id === MASHUP_SCENE && <PinBox pins={show!.pins ?? []} send={send} />}

              <Panel title={ui.allNotes}>
                <ol style={{ margin: 0, paddingLeft: 24, display: "grid", gap: 8 }}>
                  {scene.notes.map((n, i) => (
                    <li key={i} style={{ color: i === build ? "var(--marigold)" : i < build ? "var(--muted)" : "var(--cream)", fontWeight: i === build ? 700 : 500 }}>
                      {n}
                    </li>
                  ))}
                </ol>
              </Panel>
            </div>

            <div style={{ display: "grid", gap: 18 }}>
              {t.duration > 0 && (
                <Panel title={ui.timer} style={{ background: remaining(t, now) <= 30_000 ? "var(--chilli)" : undefined }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 72, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{formatTime(remaining(t, now))}</span>
                  <div style={{ display: "flex", gap: 10 }}>
                    <Btn onClick={() => send({ type: "timer", action: "toggle" })} tone="point" big>
                      {t.running ? ui.pause : ui.start}
                    </Btn>
                    <Btn onClick={() => send({ type: "timer", action: "reset" })} big>
                      {ui.reset}
                    </Btn>
                  </div>
                </Panel>
              )}

              {scene.video && (
                <Panel title={ui.video}>
                  <p style={{ color: "var(--muted)" }}>{ui.videoHint}</p>
                  <div>
                    <Btn onClick={() => send({ type: "video" })} tone="point" big>
                      {ui.videoToggle}
                    </Btn>
                  </div>
                </Panel>
              )}

              <Panel title={ui.nextUp}>
                {build < scene.builds ? (
                  <>
                    <span style={{ color: "var(--muted)", fontWeight: 600 }}>{ui.nextClick}</span>
                    <p style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.35 }}>{scene.notes[build + 1]}</p>
                  </>
                ) : nextScene ? (
                  <>
                    <span style={{ color: "var(--muted)", fontWeight: 600 }}>{ui.nextScene}</span>
                    <p style={{ fontSize: 26, fontWeight: 800 }}>
                      {parseInt(nextScene.id, 10)}. {nextScene.title}
                    </p>
                    <p style={{ fontSize: 18, lineHeight: 1.35, color: "var(--muted)" }}>{nextScene.notes[0]}</p>
                  </>
                ) : (
                  <p style={{ fontSize: 22, fontWeight: 700 }}>{ui.end}</p>
                )}
              </Panel>

              <p style={{ color: "var(--muted)", fontSize: 14 }}>{ui.keys}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
