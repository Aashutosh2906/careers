import { useState } from "react";
import { Rich } from "../../components/Rich";
import { script, show } from "../../content/script";
import type { Scene, SceneProps } from "../../stage/types";

const t = script.thankYou;

// Drop the logo in public/brand as logo.svg (best) or logo.png. A light or white version suits the dark stage.
const LOGOS = ["brand/logo.svg", "brand/logo.png"];

/** The ThinkHumanly logo, if the file is there. With no file, nothing shows: no empty box on stage. */
function Logo() {
  const [i, setI] = useState(0);
  if (i >= LOGOS.length) return null;
  return (
    <img
      src={import.meta.env.BASE_URL + LOGOS[i]}
      alt={show.brand}
      onError={() => setI((n) => n + 1)}
      style={{ height: 120, width: "auto", maxWidth: 560, objectFit: "contain", objectPosition: "left center", display: "block" }}
    />
  );
}

function ThankYou(_: SceneProps) {
  return (
    <div style={{ position: "absolute", inset: 0, padding: "120px 160px", display: "grid", gap: 56, alignContent: "center" }}>
      <h1 style={{ fontSize: 96, lineHeight: 1.1, maxWidth: 1500 }}>
        <Rich text={t.line} />
      </h1>
      <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 72, color: "var(--cream)" }}>{t.thanks}</p>
      <Logo />
    </div>
  );
}

export const scene: Scene = {
  id: "30-thank-you",
  act: 7,
  title: t.title,
  minutes: 2,
  builds: 0,
  timer: null,
  notes: t.notes,
  Component: ThankYou,
};
