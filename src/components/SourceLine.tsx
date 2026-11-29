import type { ResearchItem } from "../content/research";

/** The source under a number or claim. Unverified sources show in chilli so they get fixed before a show. */
export function SourceLine({ item }: { item: ResearchItem }) {
  const ok = item.verified && item.source;
  return (
    <p style={{ fontSize: "var(--size-caption)", fontWeight: 400, color: ok ? "var(--muted)" : "var(--chilli)" }}>
      {ok ? `Source: ${item.source}` : `Source to confirm${item.source ? `: ${item.source}` : ""}`}
    </p>
  );
}
