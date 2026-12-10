/* VAULT v4.0.0 — React wrapper for the cinematic 3D scene.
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
    let scene = null;
    try {
      scene = new CinematicScene(ref.current);
      sceneRef.current = scene;
      scene.setMode(mode);
      scene.start();
    } catch {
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
