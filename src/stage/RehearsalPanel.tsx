import { motion } from "motion/react";
import { acts, rehearsalText as tx } from "../content/script";
import { spentIn, useRehearsal } from "./rehearsal";
import { formatTime, useNow } from "./timer";
import type { Scene } from "./types";

const MIN = 60_000;

/** Over the plan: cream on chilli. Chilli text on slate would be too low in contrast. */
function Actual({ ms, plan }: { ms: number; plan: number }) {
  const over = plan > 0 && ms > plan;
  return (
    <span
      style={{
        fontVariantNumeric: "tabular-nums",
        fontWeight: 700,
        padding: "0 12px",
        borderRadius: 10,
        background: over ? "var(--chilli)" : "transparent",
        color: "var(--cream)",
      }}
    >
      {formatTime(ms)}
    </span>
  );
}

/**
 * Rehearsal mode (key R): time spent in each act against the planned minutes from every scene file.
 * It sits over the right side of the stage and never changes the show.
 */
export function RehearsalPanel({ scenes, current }: { scenes: Scene[]; current: number }) {
  const r = useRehearsal();
  const now = useNow(r.visible, 1000);
  if (!r.visible) return null;

  const scene = scenes[current];
  const rows = acts.map((a) => {
    const inAct = scenes.filter((s) => s.act === a.n);
    return {
      n: a.n,
      title: a.title,
      plan: inAct.reduce((sum, s) => sum + s.minutes, 0) * MIN,
      spent: inAct.reduce((sum, s) => sum + spentIn(r, s.id, now), 0),
    };
  });
  const show = rows.filter((x) => x.n > 0);
  const totalPlan = show.reduce((s, x) => s + x.plan, 0);
  const totalSpent = show.reduce((s, x) => s + x.spent, 0);

  const cell = { display: "grid", gridTemplateColumns: "1fr 120px 150px", gap: 16, alignItems: "center" } as const;

  return (
    <motion.aside
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      style={{
        position: "absolute",
        top: 40,
        right: 40,
        width: 860,
        zIndex: 60,
        background: "rgba(17,24,33,0.95)",
        border: "2px solid rgba(250,246,236,0.2)",
        borderRadius: 28,
        padding: "32px 40px",
        display: "grid",
        gap: 12,
        fontSize: "var(--size-body-min)",
        boxShadow: "var(--paper-shadow)",
      }}
    >
      <div style={{ ...cell, fontSize: "var(--size-caption)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)" }}>
        <span>{tx.title}</span>
        <span>{tx.planned}</span>
        <span>{tx.actual}</span>
      </div>
      {rows.map((x) => (
        <div
          key={x.n}
          style={{
            ...cell,
            padding: "4px 12px",
            margin: "0 -12px",
            borderRadius: 12,
            outline: x.n === scene.act ? "3px solid var(--marigold)" : "none",
          }}
        >
          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontWeight: 600 }}>
            {x.n === 0 ? x.title : `${x.n}. ${x.title}`}
          </span>
          <span style={{ fontVariantNumeric: "tabular-nums", color: "var(--muted)" }}>{formatTime(x.plan)}</span>
          <Actual ms={x.spent} plan={x.plan} />
        </div>
      ))}
      <div style={{ ...cell, borderTop: "2px solid rgba(250,246,236,0.2)", paddingTop: 12, fontWeight: 800 }}>
        <span>{tx.total}</span>
        <span style={{ fontVariantNumeric: "tabular-nums", color: "var(--muted)" }}>{formatTime(totalPlan)}</span>
        <Actual ms={totalSpent} plan={totalPlan} />
      </div>
      <div style={{ ...cell }}>
        <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {tx.thisScene}: {scene.title}
        </span>
        <span style={{ fontVariantNumeric: "tabular-nums", color: "var(--muted)" }}>{formatTime(scene.minutes * MIN)}</span>
        <Actual ms={spentIn(r, scene.id, now)} plan={scene.minutes * MIN} />
      </div>
      <p style={{ fontSize: "var(--size-caption)", color: "var(--muted)" }}>{tx.hint}</p>
    </motion.aside>
  );
}
