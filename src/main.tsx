import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/global.css";
import App from "./App";

// Dev only: ?lab shows the graphics lab instead of the show.
const Lab = import.meta.env.DEV ? lazy(() => import("./lab/Lab")) : null;
const showLab = Lab && new URLSearchParams(location.search).has("lab");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {showLab && Lab ? (
      <Suspense fallback={null}>
        <Lab />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
