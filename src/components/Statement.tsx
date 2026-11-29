import type { ReactNode } from "react";
import { Rich } from "./Rich";

/** A full-screen "line to say" scene. The marigold part is the point. */
export function Statement({ line, children }: { line: string; children?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, padding: "120px 180px", display: "grid", alignContent: "center", justifyItems: "center", gap: 72, textAlign: "center" }}>
      <h1 style={{ fontSize: 104, lineHeight: 1.1, maxWidth: 1560 }}>
        <Rich text={line} />
      </h1>
      {children}
    </div>
  );
}
