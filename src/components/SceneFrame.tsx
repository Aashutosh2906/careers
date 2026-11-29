import type { CSSProperties, ReactNode } from "react";
import { Rich } from "./Rich";

interface SceneFrameProps {
  kicker?: string;
  /** Headline from script.ts. *stars* become marigold. */
  title?: string;
  children?: ReactNode;
  /** Style for the content area under the headline. */
  bodyStyle?: CSSProperties;
  /** Use the smaller headline size (96px) for long two-line headlines. */
  smallTitle?: boolean;
}

/** The standard scene layout: small kicker, big headline, content area filling the rest. */
export function SceneFrame({ kicker, title, children, bodyStyle, smallTitle = false }: SceneFrameProps) {
  return (
    <div style={{ position: "absolute", inset: 0, padding: "80px 140px 88px", display: "flex", flexDirection: "column", gap: 48 }}>
      {(kicker || title) && (
        <header style={{ display: "grid", gap: 16 }}>
          {kicker && (
            <p style={{ fontSize: "var(--size-body-min)", fontWeight: 600, color: "var(--muted)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              {kicker}
            </p>
          )}
          {title && (
            <h1 style={{ fontSize: smallTitle ? "var(--size-headline-sm)" : "var(--size-headline)" }}>
              <Rich text={title} />
            </h1>
          )}
        </header>
      )}
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 40, ...bodyStyle }}>{children}</div>
    </div>
  );
}
