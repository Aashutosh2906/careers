import type { CSSProperties } from "react";

interface GraphicBoxProps {
  /** The component this box will become, for example "Thali.tsx". */
  name: string;
  /** What the graphic will show. */
  note?: string;
  style?: CSSProperties;
}

/** A labelled placeholder for a graphic still to come. */
export function GraphicBox({ name, note, style }: GraphicBoxProps) {
  return (
    <div
      style={{
        border: "3px dashed rgba(159,176,198,0.45)",
        borderRadius: 28,
        padding: 32,
        display: "grid",
        placeContent: "center",
        justifyItems: "center",
        gap: 12,
        textAlign: "center",
        background: "rgba(17,24,33,0.35)",
        minHeight: 160,
        ...style,
      }}
    >
      <span style={{ fontSize: "var(--size-caption)", fontWeight: 700, color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        Graphic coming
      </span>
      <span style={{ fontSize: "var(--size-body-min)", fontWeight: 600, color: "var(--cream)" }}>{name}</span>
      {note && <span style={{ fontSize: "var(--size-caption)", color: "var(--muted)", maxWidth: 900, lineHeight: 1.4 }}>{note}</span>}
    </div>
  );
}
