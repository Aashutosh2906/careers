import type { CSSProperties } from "react";
import { HandGlyph } from "../../components/svg";
import { optionColours } from "../../components/TrustStaircase";
import type { TrustChoice } from "../../content/trust";

interface TrustOptionProps {
  id: TrustChoice;
  label: string;
  chosen?: boolean;
  onClick?: () => void;
  compact?: boolean;
}

/** One of the three hand-raise choices: hand icon plus word label, so colour is never the only cue. */
export function TrustOption({ id, label, chosen = false, onClick, compact = false }: TrustOptionProps) {
  const c = optionColours[id];
  const style: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 24,
    width: "100%",
    font: "inherit",
    fontSize: compact ? "var(--size-body-min)" : "var(--size-body)",
    fontWeight: 700,
    textAlign: "left",
    lineHeight: 1.2,
    color: c.fg,
    background: c.bg,
    border: chosen ? "6px solid var(--marigold)" : "6px solid transparent",
    borderRadius: 24,
    padding: compact ? "14px 24px" : "24px 28px",
    boxShadow: "var(--paper-shadow)",
    cursor: onClick ? "pointer" : "default",
  };
  const icon = (
    <svg width={56} height={56} viewBox="-28 -28 56 56" style={{ flex: "none" }}>
      <circle r={27} fill="black" opacity={0.12} />
      <HandGlyph size={36} fill={c.fg} />
    </svg>
  );
  return onClick ? (
    <button
      type="button"
      style={style}
      onClick={(e) => {
        onClick();
        e.currentTarget.blur(); // give the keyboard back to the deck
      }}
    >
      {icon}
      {label}
    </button>
  ) : (
    <div style={style}>
      {icon}
      {label}
    </div>
  );
}
