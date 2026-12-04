"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "@/hooks/useSeatScroll";
import { PAST_PLAYS, UPCOMING } from "@/lib/content";
import { SCENES, asset, regionStyle } from "@/lib/scenes";

// Tiempos del cambio de obra, en ms: el título sale de costado, se apaga el
// teatro, entra el título nuevo a oscuras y las luces vuelven titilando.
const CHANGE = { lightsOff: 260, swap: 420, lightsOn: 900, done: 1700 } as const;

type Direction = 1 | -1;
type Motion = "" | "out-l" | "out-r" | "from-l" | "from-r" | "entering";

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

type PosterProps = { title: string; status: string; side: "posterLeft" | "posterRight" };

// Afiche de la obra en los marcos de los costados de la puerta.
const Poster = ({ title, status, side }: PosterProps) => (
  <div className="poster" style={regionStyle(SCENES.facade[side])} aria-hidden="true">
    <span className="poster-brand">Rompete Una Pierna</span>
    <span className="poster-title">{title}</span>
    <span className="poster-status">{status}</span>
  </div>
);

// Obras: el frente de un teatro con la marquesina. Con las flechitas cambia
// la obra que anuncia el cartel. Debajo, las obras pasadas.
export const Marquee = () => {
  const [current, setCurrent] = useState(0);
  const [motion, setMotion] = useState<Motion>("");
  const [lights, setLights] = useState<"on" | "off" | "relight">("on");
  const busy = useRef(false);
  const timers = useRef<number[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);
  const play = UPCOMING[current];
  useScrollProgress(trackRef, "--q");

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  const at = (delay: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, delay));
  };

  const go = (direction: Direction) => {
    if (busy.current) return;
    busy.current = true;
    setMotion(direction === 1 ? "out-l" : "out-r");
    at(CHANGE.lightsOff, () => setLights("off"));
    at(CHANGE.swap, () => {
      setCurrent((index) => (index + direction + UPCOMING.length) % UPCOMING.length);
      setMotion(direction === 1 ? "from-r" : "from-l");
      // Dos frames después, para que el título nuevo arranque desde el costado.
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => setMotion("entering")));
    });
    at(CHANGE.lightsOn, () => setLights("relight"));
    at(CHANGE.done, () => {
      setLights("on");
      setMotion("");
      busy.current = false;
    });
  };

  if (!play) return null;

  return (
    <section className="obras-front" aria-label="Obras">
      {/* Salida de la sala: al bajar, la cámara retrocede detrás de las butacas,
          cruza el hall de la boletería y sale a la calle, frente al teatro. */}
      <div className="exit-track" ref={trackRef}>
      <div id="obras" className="exit-anchor" />
      <div className={`facade lights-${lights}`}>
        <div className="exit-layer exit-seats" aria-hidden="true">
          <img src={asset(SCENES.seats.src)} alt="" loading="lazy" draggable={false} />
        </div>
        <div className="exit-layer exit-lobby" aria-hidden="true">
          <div className="scene">
            <img className="scene-img" src={asset(SCENES.lobby.src)} alt="" loading="lazy" draggable={false} />
          </div>
        </div>
        <div className="scene facade-scene">
          <img className="scene-img" src={asset(SCENES.facade.src)} alt={SCENES.facade.alt} loading="lazy" draggable={false} />
          <div className="board" style={regionStyle(SCENES.facade.board)} aria-hidden="true">
            <div className={`board-text ${motion}`}>
              <span className="board-title">{play.title.toUpperCase()}</span>
              <span className="board-sub">
                <span>{play.status.toUpperCase()}</span>
                <span>{play.detail.toUpperCase()}</span>
              </span>
            </div>
          </div>
          <Poster title={play.title} status={play.status} side="posterLeft" />
          <Poster title={play.title} status={play.status} side="posterRight" />
        </div>
        <div className="facade-shade" />

        <h2 className="facade-title">Obras</h2>
        <div className="facade-ui">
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
