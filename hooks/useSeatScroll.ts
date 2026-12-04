"use client";

import { useEffect, type RefObject } from "react";
import { clamp01 } from "@/lib/motion";

// Lee cuánto se bajó dentro del teatro (0 a 1) y lo deja en la variable CSS --p.
// El CSS usa --p para alejar el escenario y subir las butacas. Se escribe en el
// DOM y no en estado de React para no re-renderizar en cada frame de scroll.
// La sala termina su animación una pantalla antes de soltarse (hold 1): esa
// pantalla extra queda fija mientras el hall aparece encima en un fundido.
export const useSeatScroll = (theatreRef: RefObject<HTMLElement | null>) => useScrollProgress(theatreRef, "--p", 1);

// Igual que arriba para cualquier tramo con contenido sticky: deja en `variable`
// el avance del scroll dentro del elemento (0 al entrar, 1 al terminar).
export const useScrollProgress = (
  theatreRef: RefObject<HTMLElement | null>,
  variable: `--${string}`,
  // Pantallas al final del tramo que quedan fijas con el avance ya en 1.
  holdViewports = 0,
) => {
  useEffect(() => {
    const theatre = theatreRef.current;
    if (!theatre) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = theatre.getBoundingClientRect();
      const travel = rect.height - window.innerHeight * (1 + holdViewports);
      const progress = travel > 0 ? clamp01(-rect.top / travel) : 0;
      theatre.style.setProperty(variable, progress.toFixed(4));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("rompete:rescroll", update);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("rompete:rescroll", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [theatreRef, variable, holdViewports]);
};
