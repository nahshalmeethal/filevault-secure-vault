/* VAULT v5.0.0 — React wrapper for the cinematic 3D scene.
   Mounts one fixed full-screen WebGL canvas behind the app.
   If WebGL is unavailable (or the scene fails to start), the
   canvas simply renders nothing and the CSS gradient behind it
   takes over — the vault keeps working either way. */
import React, { useEffect, useRef, useState } from "react";
import { CinematicScene } from "./cinema";

export function CinemaCanvas({ mode }) {
  const ref = useRef(null);
  const sceneRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    /* v5 performance: skip WebGL entirely for reduced-motion
       users and data-saver connections — the CSS gold gradient
       is the backdrop and the app is identical. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches
        || (navigator.connection && navigator.connection.saveData)) {
      setFailed(true);
      return undefined;
    }
    let scene = null;
    try {
      scene = new CinematicScene(ref.current);
      sceneRef.current = scene;
      scene.setMode(mode);
      scene.start();
    } catch (err) {
      /* Log it: a silent fallback hides real regressions (the
         scene is the whole point of the design). */
      console.error("Cinematic scene failed to start:", err);
      setFailed(true);
    }
    return () => {
      if (scene) scene.dispose();
      sceneRef.current = null;
    };
    // Mount once: the mode is applied by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (sceneRef.current) sceneRef.current.setMode(mode);
  }, [mode]);

  if (failed) return null;
  return (
    <canvas
      id="cinemaCanvas"
      ref={ref}
      className="cinema-canvas"
      aria-hidden="true"
    />
  );
}
