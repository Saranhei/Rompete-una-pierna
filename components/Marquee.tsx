"use client";

import { useEffect, useRef, useState } from "react";
import { PAST_PLAYS, UPCOMING } from "@/lib/content";
import { SCENES, asset, regionStyle } from "@/lib/scenes";
import type { CSSVars } from "@/lib/motion";

const FLIP_MS = 700;

// Una línea de la marquesina: cada letra es una placa que gira al cambiar,
// como cuando se cambiaban las letras a mano en los teatros de antes.
const BoardLine = ({ text, size }: { text: string; size: "sm" | "lg" }) => (
  <span className={`board-line ${size}`} aria-hidden="true">
    {Array.from(text).map((char, index) => (
      <span key={`${index}-${char}`} className={char === " " ? "tile gap" : "tile"} style={{ "--i": index } as CSSVars}>
        {char === " " ? " " : char}
      </span>
    ))}
  </span>
);

const ArrowLeft = () => (
  <svg viewBox="0 0 44 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M3 12h34M10 5 3 12l7 7" />
    <path d="M37 12l3-3 3 3-3 3z" fill="currentColor" />
    <path d="M15 12c3-6 9-6 10 0" strokeWidth="1" />
  </svg>
);

const ArrowRight = () => (
  <svg viewBox="0 0 44 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M41 12H7M34 5l7 7-7 7" />
    <path d="M7 12 4 9 1 12l3 3z" fill="currentColor" />
    <path d="M29 12c-3-6-9-6-10 0" strokeWidth="1" />
  </svg>
);

// Obras: el frente de un teatro con la marquesina. Con las flechitas se
// cambia la obra que anuncia el letrero. Debajo, las obras pasadas.
export const Marquee = () => {
  const [current, setCurrent] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const timer = useRef(0);
  const play = UPCOMING[current];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const go = (direction: 1 | -1) => {
    if (flipping) return;
    setFlipping(true);
    // A mitad del giro (placas de canto) se cambia el texto.
    timer.current = window.setTimeout(() => {
      setCurrent((index) => (index + direction + UPCOMING.length) % UPCOMING.length);
      timer.current = window.setTimeout(() => setFlipping(false), FLIP_MS / 2);
    }, FLIP_MS / 2);
  };

  if (!play) return null;

  return (
    <section className="obras-front" id="obras" aria-label="Obras">
      <div className="facade">
        <div className="scene">
          <img className="scene-img" src={asset(SCENES.facade.src)} alt={SCENES.facade.alt} loading="lazy" draggable={false} />
          <div className={flipping ? "board flipping" : "board"} style={regionStyle(SCENES.facade.board)}>
            <BoardLine text={play.status.toUpperCase()} size="sm" />
            <BoardLine text={play.title.toUpperCase()} size="lg" />
            <BoardLine text={play.detail.toUpperCase()} size="sm" />
          </div>
        </div>
        <div className="facade-shade" />

        <div className="facade-ui">
          <h2 className="facade-title">Obras</h2>
          <div className="facade-controls">
            <button type="button" className="arrow-btn" aria-label="Obra anterior" onClick={() => go(-1)}>
              <ArrowLeft />
            </button>
            <div className="facade-card" aria-live="polite">
              <p className="facade-status">{play.status}</p>
              <h3>{play.title}</h3>
              <p>{play.text}</p>
              {play.cta ? (
                <a className="ticket-cta" href={play.cta.href}>
                  {play.cta.label}
                </a>
              ) : (
                <p className="facade-detail">{play.detail}</p>
              )}
            </div>
            <button type="button" className="arrow-btn" aria-label="Obra siguiente" onClick={() => go(1)}>
              <ArrowRight />
            </button>
          </div>
          <p className="facade-count">
            {current + 1} / {UPCOMING.length}
          </p>
        </div>
      </div>

      <div className="band past-band">
        <div className="wrap">
          <h3 className="past-title">Obras pasadas</h3>
          <ul className="past">
            {PAST_PLAYS.map((past) => (
              <li key={past.slug}>
                <a href={asset(`/obras/${past.slug}/`)}>
                  <span className="past-name">{past.title}</span>
                  <span className="past-go">{past.year ?? "Ver sala de ensayo"} →</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
