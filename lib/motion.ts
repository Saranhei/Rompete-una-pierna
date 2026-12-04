import type { CSSProperties } from "react";

// Tiempos de la puesta en escena, en milisegundos.
export const TIMING = {
  curtainOpen: 350,
  lightsOn: 1700,
  firstText: 2100,
  slideTravel: 1250,
  slideReveal: 600,
  slideWings: 520,
  fade: 600,
} as const;

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

// Permite pasar variables CSS (--i, --p) en style sin perder el tipado.
export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;
