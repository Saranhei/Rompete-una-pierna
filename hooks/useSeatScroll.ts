"use client";

import { useEffect, type RefObject } from "react";
import { clamp01 } from "@/lib/motion";

export type SeatRow = { bottomVh: number; heightVh: number; offset: number; brightness: number };

// Filas de butacas, de la más cercana al escenario (0) a la más cercana al público.
export const SEAT_ROWS: readonly SeatRow[] = [
  { bottomVh: 24, heightVh: 10, offset: 0, brightness: 0.45 },
  { bottomVh: 17, heightVh: 14, offset: 42, brightness: 0.6 },
  { bottomVh: 10, heightVh: 18, offset: 0, brightness: 0.75 },
  { bottomVh: 3, heightVh: 23, offset: 42, brightness: 0.88 },
  { bottomVh: -5, heightVh: 29, offset: 0, brightness: 1 },
];

const ROW_START = 0.06;
const ROW_STAGGER = 0.09;
const ROW_SPAN = 0.34;

// Lee cuánto se bajó dentro del teatro (0 a 1), lo deja en --p para el CSS
// y sube cada fila de butacas escalonada. Se escribe en el DOM, no en estado de React,
// para no re-renderizar en cada frame de scroll.
export const useSeatScroll = (
  theatreRef: RefObject<HTMLElement | null>,
  rowRefs: RefObject<(HTMLDivElement | null)[]>,
) => {
  useEffect(() => {
    const theatre = theatreRef.current;
    if (!theatre) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = theatre.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const progress = travel > 0 ? clamp01(-rect.top / travel) : 0;
      theatre.style.setProperty("--p", progress.toFixed(4));
      rowRefs.current.forEach((row, index) => {
        const seat = SEAT_ROWS[index];
        if (!row || !seat) return;
        const shown = clamp01((progress - ROW_START - index * ROW_STAGGER) / ROW_SPAN);
        const hiddenBy = seat.bottomVh + seat.heightVh + 4;
        row.style.transform = `translateY(${((1 - shown) * hiddenBy).toFixed(2)}vh)`;
      });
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
  }, [theatreRef, rowRefs]);
};
