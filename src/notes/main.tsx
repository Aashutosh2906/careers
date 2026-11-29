import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../styles/fonts.css";
import "../styles/tokens.css";
import "../styles/global.css";
import NotesApp from "./NotesApp";

// The Notes page is a normal scrolling page, not the fixed stage.
document.documentElement.style.overflow = "auto";
document.body.style.overflow = "auto";
document.getElementById("root")!.style.height = "auto";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <NotesApp />
  </StrictMode>,
);
