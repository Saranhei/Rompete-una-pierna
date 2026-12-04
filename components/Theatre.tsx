"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { SLIDES } from "@/lib/content";
import { useStageIntro } from "@/hooks/useStageIntro";
import { useSeatScroll, SEAT_ROWS } from "@/hooks/useSeatScroll";
import { useCarousel } from "@/hooks/useCarousel";
import { RevealText, wordCount } from "./RevealText";

const SWIPE_THRESHOLD = 50;
const SEAT_SPACING = 84;
const ROW_WIDTH = 1260;

const seatPositions = (offset: number): number[] => {
  const positions: number[] = [];
  for (let x = offset - SEAT_SPACING; x < ROW_WIDTH; x += SEAT_SPACING) positions.push(x);
  return positions;
};

const isBackstageOpen = () => document.documentElement.dataset.backstage === "open";

// Primera pantalla: escenario con telón, luz cenital, carrusel y, al bajar,
// las butacas vistas desde atrás mientras el escenario se aleja.
export const Theatre = () => {
  const theatreRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const swipeStart = useRef<number | null>(null);

  const { open, lit, firstTextOn } = useStageIntro();
  useSeatScroll(theatreRef, rowRefs);
  const { current, step, goTo } = useCarousel(slideRefs, SLIDES.length, firstTextOn);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (isBackstageOpen()) return;
      if (event.target instanceof HTMLElement && event.target.closest("input, textarea")) return;
      const theatre = theatreRef.current;
      if (!theatre || theatre.getBoundingClientRect().bottom < window.innerHeight * 0.5) return;
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const onPointerDown = (event: PointerEvent) => {
    swipeStart.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) > SWIPE_THRESHOLD) step(distance < 0 ? 1 : -1);
  };

  const stageClass = ["sticky", open && "open", lit && "lit"].filter(Boolean).join(" ");

  return (
    <section className="theatre" id="inicio" aria-label="Escenario" ref={theatreRef}>
      <div className={stageClass}>
        <div className="house" id="house">
          <div className="wall" />
          <div className="floor" />
          <div className="pool" />
          <div className="beam" />
          <div className="lamp" aria-hidden="true" />

          <div
            className="stagec"
            role="region"
            aria-roledescription="carrusel"
            aria-label="Destacados"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            {SLIDES.map((slide, index) => {
              const Heading = index === 0 ? "h1" : "h2";
              return (
                <div
                  key={slide.title}
                  ref={(node) => {
                    slideRefs.current[index] = node;
                  }}
                  className={index === 0 ? "slide act" : "slide"}
                  aria-roledescription="diapositiva"
                  aria-label={`${index + 1} de ${SLIDES.length}`}
                  aria-hidden={index !== current}
                >
                  <div className="card">
                    <p className="kick">{slide.kicker}</p>
                    <Heading>
                      <RevealText text={slide.title} />
                    </Heading>
                    <p className="t">
                      <RevealText text={slide.text} startIndex={wordCount(slide.title)} />
                    </p>
                    <a className="cta" href={slide.cta.href}>
                      {slide.cta.label}
                    </a>
                  </div>
                </div>
              );
            })}
            <div className="dots">
              {SLIDES.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  aria-label={`Ir a la diapositiva ${index + 1}`}
                  aria-current={index === current}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
          </div>

          <button type="button" className="arrow prev" aria-label="Anterior" onClick={() => step(-1)}>
            <svg viewBox="0 0 44 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M3 12h34M10 5 3 12l7 7" />
              <path d="M37 12l3-3 3 3-3 3z" fill="currentColor" />
              <path d="M15 12c3-6 9-6 10 0" strokeWidth="1" />
            </svg>
          </button>
          <button type="button" className="arrow next" aria-label="Siguiente" onClick={() => step(1)}>
            <svg viewBox="0 0 44 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M41 12H7M34 5l7 7-7 7" />
              <path d="M7 12 4 9 1 12l3 3z" fill="currentColor" />
              <path d="M29 12c-3-6-9-6-10 0" strokeWidth="1" />
            </svg>
          </button>

          <div className="cur l" aria-hidden="true" />
          <div className="cur r" aria-hidden="true" />
          <div className="valance" aria-hidden="true" />
          <div className="lip" aria-hidden="true" />
          <div className="house-dim" />
        </div>

        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <symbol id="seat" viewBox="0 0 80 110">
            <path d="M6 110V34Q6 4 40 4t34 30v76z" fill="#5e150e" />
            <path d="M14 110V36q0-22 26-22t26 22v74z" fill="#8a2417" />
            <path d="M10 30Q12 8 40 8" stroke="#d65a43" strokeWidth="2" fill="none" opacity=".7" />
          </symbol>
        </svg>
        <div className="rows" aria-hidden="true">
          {SEAT_ROWS.map((row, index) => (
            <div
              key={index}
              ref={(node) => {
                rowRefs.current[index] = node;
              }}
              className="row"
              style={{ bottom: `${row.bottomVh}vh`, height: `${row.heightVh}vh`, filter: `brightness(${row.brightness})` }}
            >
              <svg viewBox="0 0 1200 110" preserveAspectRatio="xMidYMax slice">
                {seatPositions(row.offset).map((x) => (
                  <use key={x} href="#seat" x={x} y={0} width={80} height={110} />
                ))}
              </svg>
            </div>
          ))}
        </div>
        <div className="note">
          <p>La sala está lista. Que empiece la función.</p>
        </div>
        <div className="hint">Bajá a la sala</div>
      </div>
    </section>
  );
};
