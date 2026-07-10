import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { createMinecraftThemeVariables } from "./core/tokens";
import "./index.css";

Object.entries(createMinecraftThemeVariables()).forEach(([property, value]) => {
  document.documentElement.style.setProperty(property, String(value));
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
