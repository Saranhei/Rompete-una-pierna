"use client";

import { useEffect, useState } from "react";

export type Viewport = { width: number; height: number };

// Tamaño de la ventana, actualizado al girar o achicar la pantalla.
export const useViewport = (): Viewport => {
  const [viewport, setViewport] = useState<Viewport>({ width: 1280, height: 800 });

  useEffect(() => {
    const measure = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return viewport;
};
