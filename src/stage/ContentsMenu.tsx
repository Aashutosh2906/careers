import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { acts, contents } from "../content/script";
import type { Scene } from "./types";

interface ContentsMenuProps {
  scenes: Scene[];
  current: number;
  onPick: (index: number) => void;
}

/**
 * The contents menu (key M): every scene grouped by act.
 * Up and Down move, Enter goes, M or Escape closes. Clicking a scene goes there too.
 */
export function ContentsMenu({ scenes, current, onPick }: ContentsMenuProps) {
  const [hi, setHi] = useState(current);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") setHi((h) => Math.min(scenes.length - 1, h + 1));
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") setHi((h) => Math.max(0, h - 1));
      else if (e.key === "Home") setHi(0);
      else if (e.key === "End") setHi(scenes.length - 1);
      else if (e.key === "Enter" || e.key === " ") onPick(hi);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hi, scenes.length, onPick]);

  return (
    <motion.div
      role="dialog"
      aria-label={contents.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      style={{ position: "absolute", inset: 0, zIndex: 50, background: "rgba(17,24,33,0.97)", padding: "64px 110px", display: "flex", flexDirection: "column", gap: 32 }}
    >
      <header style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <h2 style={{ fontSize: 64 }}>{contents.title}</h2>
        <p style={{ fontSize: "var(--size-caption)", color: "var(--muted)" }}>{contents.hint}</p>
      </header>
      <div style={{ columnCount: 3, columnGap: 64, flex: 1, minHeight: 0 }}>
        {acts.map((act) => {
          const items = scenes.map((s, i) => ({ s, i })).filter(({ s }) => s.act === act.n);
          if (!items.length) return null;
          return (
            <section key={act.n} style={{ breakInside: "avoid", marginBottom: 28 }}>
              <h3 style={{ fontSize: "var(--size-body-min)", color: "var(--marigold)", marginBottom: 6 }}>
                {act.n === 0 ? act.title : `${act.n}. ${act.title}`}
              </h3>
              {items.map(({ s, i }) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onPick(i)}
                  onMouseEnter={() => setHi(i)}
                  style={{
                    display: "flex",
                    gap: 16,
                    width: "100%",
                    border: 0,
                    borderLeft: `6px solid ${i === current ? "var(--marigold)" : "transparent"}`,
                    borderRadius: 8,
                    padding: "3px 12px",
                    textAlign: "left",
                    cursor: "pointer",
                    font: "inherit",
                    fontSize: "var(--size-body-min)",
                    lineHeight: 1.25,
                    color: "var(--cream)",
                    background: i === hi ? "rgba(250,246,236,0.14)" : "transparent",
                  }}
                >
                  <span style={{ color: "var(--muted)", fontVariantNumeric: "tabular-nums", minWidth: 40 }}>{String(parseInt(s.id, 10)).padStart(2, "0")}</span>
                  <span>{s.title}</span>
                </button>
              ))}
            </section>
          );
        })}
      </div>
    </motion.div>
  );
}
