"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { TIMING } from "@/lib/motion";

export type Direction = 1 | -1;

const EXIT_CLASS: Record<Direction, string> = { 1: "exit-l", [-1]: "exit-r" };
const ENTER_CLASS: Record<Direction, string> = { 1: "enter-r", [-1]: "enter-l" };

// Carrusel del escenario: el slide que sale cruza hacia un costado y queda
// detrás de las patas del telón; el que entra sale de atrás del otro lado.
// Las clases de animación se ponen directo en el DOM para poder forzar el
// punto de partida (sin transición) antes de animar.
export const useCarousel = (
  slideRefs: RefObject<(HTMLDivElement | null)[]>,
  count: number,
  firstTextOn: boolean,
  // Se llama cuando el texto que sale llega a la tela, para que se mueva.
  onReachWings?: (direction: Direction) => void,
) => {
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  const busy = useRef(false);

  useEffect(() => {
    if (firstTextOn) slideRefs.current[0]?.classList.add("on");
  }, [firstTextOn, slideRefs]);

  const show = useCallback(
    (next: number, direction: Direction) => {
      const from = currentRef.current;
      if (busy.current || next === from) return;
      const leaving = slideRefs.current[from];
      const entering = slideRefs.current[next];
      if (!leaving || !entering) return;

      busy.current = true;
      // Con "Reducir movimiento" el CSS acorta el recorrido, pero no lo saltea.
      const instant = false;

      leaving.classList.remove("on");
      leaving.classList.add(EXIT_CLASS[direction]);

      entering.classList.add("notr", ENTER_CLASS[direction]);
      void entering.offsetWidth; // fija la posición inicial antes de animar
      entering.classList.remove("notr", ENTER_CLASS[direction]);
      entering.classList.add("act");

      window.setTimeout(() => entering.classList.add("on"), instant ? 0 : TIMING.slideReveal);
      if (onReachWings) window.setTimeout(() => onReachWings(direction), instant ? 0 : TIMING.slideWings);
      window.setTimeout(() => {
        leaving.classList.remove("act", "exit-l", "exit-r");
        busy.current = false;
      }, instant ? 0 : TIMING.slideTravel);

      currentRef.current = next;
      setCurrent(next);
    },
    [slideRefs, onReachWings],
  );

  const step = useCallback(
    (direction: Direction) => show((currentRef.current + direction + count) % count, direction),
    [show, count],
  );

  const goTo = useCallback(
    (index: number) => show(index, index > currentRef.current ? 1 : -1),
    [show],
  );

  return { current, step, goTo };
};
