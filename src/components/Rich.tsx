/** Renders script text, turning *stars* into marigold key words (marigold = the point). */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <span key={i} style={{ color: "var(--marigold)" }}>
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}
