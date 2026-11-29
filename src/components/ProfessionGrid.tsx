import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import type { Profession } from "../content/professions";
import { Card, List, type Tone } from "./Card";

type Column = "ai" | "subject" | "human";
const COLS: { key: Column; tone: Tone }[] = [
  { key: "ai", tone: "ai" },
  { key: "subject", tone: "paper" },
  { key: "human", tone: "human" },
];

interface ProfessionGridProps {
  professions: Profession[];
  columns: Record<Column, string>;
}

/**
 * Nine job tiles. Click one and the grid slides into a list on the left while the job splits into
 * three columns: what AI handles, the subject expertise, and the human skills. Click again to close.
 */
export function ProfessionGrid({ professions, columns }: ProfessionGridProps) {
  const [open, setOpen] = useState<number | null>(null);
  const p = open != null ? professions[open] : null;

  return (
    <LayoutGroup>
      <div style={{ position: "relative", display: "grid", gridTemplateColumns: p ? "380px 1fr" : "1fr", gap: 40, flex: 1, minHeight: 0 }}>
        <motion.div layout style={{ display: "grid", gridTemplateColumns: p ? "1fr" : "repeat(3, 1fr)", gap: p ? 10 : 24, alignContent: "start" }}>
          {professions.map((job, i) => {
            const on = open === i;
            return (
              <motion.button
                layout
                key={job.name}
                type="button"
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
                onClick={(e) => {
                  setOpen(on ? null : i);
                  e.currentTarget.blur(); // give the keyboard back to the deck
                }}
                style={{
                  font: "inherit",
                  fontFamily: p ? "var(--font-body)" : "var(--font-display)",
                  fontSize: p ? "var(--size-body-min)" : 44,
                  fontWeight: 800,
                  textAlign: "left",
                  cursor: "pointer",
                  border: 0,
                  borderRadius: 22,
                  padding: p ? "11px 24px" : "44px 36px",
                  color: on ? "var(--stage-slate)" : p ? "var(--cream)" : "var(--stage-slate)",
                  background: on ? "var(--marigold)" : p ? "rgba(250,246,236,0.08)" : "var(--cream)",
                  boxShadow: p ? "none" : "var(--paper-shadow)",
                }}
              >
                <motion.span layout="position" style={{ display: "inline-block" }}>
                  {job.name}
                </motion.span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* popLayout lifts the closing columns out of the grid, so they never wrap under the list */}
        <AnimatePresence mode="popLayout">
          {p && (
            <motion.div key={p.name} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, alignContent: "start" }}>
              {COLS.map((c, i) => (
                <motion.div
                  key={c.key}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.35, ease: "easeOut", delay: 0.15 + i * 0.12 }}
                >
                  <Card tone={c.tone} label={columns[c.key]} style={{ minHeight: 300 }}>
                    <List items={p[c.key]} />
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
