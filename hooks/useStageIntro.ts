"use client";

import { useEffect, useState } from "react";
import { TIMING, prefersReducedMotion } from "@/lib/motion";

export type StagePhase = { open: boolean; lit: boolean; firstTextOn: boolean };

// Secuencia de entrada: se abre el telón, se prende la luz y aparece el primer texto.
export const useStageIntro = (): StagePhase => {
  const [phase, setPhase] = useState<StagePhase>({ open: false, lit: false, firstTextOn: false });

  useEffect(() => {
    const instant = prefersReducedMotion();
    const at = (delay: number) => (instant ? 0 : delay);
    const timers = [
      window.setTimeout(() => setPhase((p) => ({ ...p, open: true })), at(TIMING.curtainOpen)),
      window.setTimeout(() => setPhase((p) => ({ ...p, lit: true })), at(TIMING.lightsOn)),
      window.setTimeout(() => setPhase((p) => ({ ...p, firstTextOn: true })), at(TIMING.firstText)),
    ];
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  return phase;
};
