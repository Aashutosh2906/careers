import type { CSSProperties, ReactNode } from "react";

/** ai = blue, human = teal, point = marigold, warn = chilli, paper = cream, ghost = outline on slate. */
export type Tone = "ai" | "human" | "point" | "warn" | "paper" | "ghost";

const tones: Record<Tone, CSSProperties> = {
  ai: { background: "var(--ultramarine)", color: "var(--cream)" },
  human: { background: "var(--teal)", color: "var(--cream)" },
  point: { background: "var(--marigold)", color: "var(--stage-slate)" },
  warn: { background: "var(--chilli)", color: "var(--cream)" },
  paper: { background: "var(--cream)", color: "var(--stage-slate)" },
  ghost: { background: "rgba(250,246,236,0.06)", color: "var(--cream)", border: "2px solid rgba(250,246,236,0.18)", boxShadow: "none" },
};

interface CardProps {
  tone?: Tone;
  /** Small uppercase label. AI and human cards should always have one, so colour is never the only cue. */
  label?: string;
  children?: ReactNode;
  style?: CSSProperties;
}

/** A paper-cut card for the dark stage. Body text is 40px. */
export function Card({ tone = "paper", label, children, style }: CardProps) {
  return (
    <div
      style={{
        borderRadius: 28,
        padding: "36px 44px",
        boxShadow: "var(--paper-shadow)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        fontSize: "var(--size-body)",
        fontWeight: 600,
        lineHeight: 1.3,
        ...tones[tone],
        ...style,
      }}
    >
      {label && (
        <span style={{ fontSize: "var(--size-body-min)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.9 }}>
          {label}
        </span>
      )}
      {children}
    </div>
  );
}

/** A plain list inside a card. */
export function List({ items, size = "var(--size-body-min)" }: { items: string[]; size?: string }) {
  return (
    <ul style={{ margin: 0, paddingLeft: "1.1em", display: "grid", gap: 10, fontSize: size }}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
