import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans/standard.css";
import App from "./App";
import "./styles.css";
import "./print.css";

const root = document.getElementById("root")!;
const profile = <StrictMode><App /></StrictMode>;

if (root.hasChildNodes()) {
  hydrateRoot(root, profile);
} else {
  createRoot(root).render(profile);
}
