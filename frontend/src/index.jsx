/* VAULT React app v4.0.0 — entry point. The bundle is built with
   esbuild (frontend/build.sh) into frontend/dist/bundle.js and
   served by the FastAPI backend — no separate server, no Node
   runtime in production. */
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
