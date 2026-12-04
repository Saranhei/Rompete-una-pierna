"use client";

import { useCallback, useEffect, useRef, type PointerEvent } from "react";
import { SLIDES } from "@/lib/content";
import { SCENES, asset, coverSize, regionStyle } from "@/lib/scenes";
import type { CSSVars } from "@/lib/motion";
import { useStageIntro } from "@/hooks/useStageIntro";
import { useSeatScroll } from "@/hooks/useSeatScroll";
import { useViewport } from "@/hooks/useViewport";
import { useCarousel, type Direction } from "@/hooks/useCarousel";
import { RevealText, wordCount } from "./RevealText";

const SWIPE_THRESHOLD = 50;
// Cuánto del ancho de la pantalla ocupa cada pata del telón abierto.
const WING_SHARE = 0.11;
const MIN_GATHER = 0.18;

const isBackstageOpen = () => document.documentElement.dataset.backstage === "open";

// Cuánto se junta cada mitad del telón al abrirse, para que en cualquier
// pantalla quede una pata visible a cada lado (donde se esconde el texto).
const curtainGather = (viewportW: number, viewportH: number) => {
  const scene = coverSize(viewportW, viewportH);
  const visible = viewportW / scene.width;
  const { left, width } = SCENES.curtain.leftPanel;
  const visibleLeft = 50 - visible * 50;
  const target = visibleLeft + WING_SHARE * visible * 100;
  const gather = Math.min(0.9, Math.max(MIN_GATHER, (target - left) / width));
  // Borde interno de cada pata: el texto del carrusel se recorta ahí,
  // así parece que se mete detrás de la tela.
  const inner = left + width * gather - 0.6;
  return { visible, gather, inner };
};

type PanelProps = { side: "l" | "r"; panelRef: (node: HTMLDivElement | null) => void };

// Una mitad del telón: recorta la misma foto para que calce justo encima.
const CurtainPanel = ({ side, panelRef }: PanelProps) => {
  const region = side === "l" ? SCENES.curtain.leftPanel : SCENES.curtain.rightPanel;
  const imageStyle = {
    width: `${(100 / region.width) * 100}%`,
    left: `${(-region.left / region.width) * 100}%`,
    height: `${(100 / region.height) * 100}%`,
  };
  return (
    <div className={`panel ${side}`} style={regionStyle(region)} ref={panelRef} aria-hidden="true">
      <img src={asset(SCENES.curtain.src)} alt="" style={imageStyle} draggable={false} />
    </div>
  );
};

// Primera pantalla: telón real que se abre, luz cenital, carrusel que sale
// por bambalinas y, al bajar, las butacas vistas desde atrás.
export const Theatre = () => {
  const theatreRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const panels = useRef<{ l: HTMLDivElement | null; r: HTMLDivElement | null }>({ l: null, r: null });
  const swipeStart = useRef<number | null>(null);

  const viewport = useViewport();
  const { visible, gather, inner } = curtainGather(viewport.width, viewport.height);
  const { open, lit, firstTextOn } = useStageIntro();
  useSeatScroll(theatreRef);

  const swayCurtain = useCallback((direction: Direction) => {
    const panel = direction === 1 ? panels.current.l : panels.current.r;
    if (!panel) return;
    panel.classList.remove("sway");
    void panel.offsetWidth;
    panel.classList.add("sway");
  }, []);

  const { current, step, goTo } = useCarousel(slideRefs, SLIDES.length, firstTextOn, swayCurtain);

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
  const stageVars = { "--vis": visible.toFixed(4), "--gather": gather.toFixed(3), "--inner": `${inner.toFixed(2)}%` } as CSSVars;

  return (
    <section className="theatre" id="inicio" aria-label="Escenario" ref={theatreRef}>
      <div className={stageClass} style={stageVars}>
        <div className="house" id="house">
          <div className="scene">
            <img className="scene-img" src={asset(SCENES.curtain.src)} alt={SCENES.curtain.alt} draggable={false} />
            <div className="void" style={regionStyle({ ...SCENES.curtain.leftPanel, width: 89 })}>
              <div className="beam" />
              <div className="pool" />
            </div>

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
            </div>

            <CurtainPanel side="l" panelRef={(node) => { panels.current.l = node; }} />
            <CurtainPanel side="r" panelRef={(node) => { panels.current.r = node; }} />
          </div>
        </div>

        <div className="controls">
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

        <div className="seats" aria-hidden="true">
          <img src={asset(SCENES.seats.src)} alt="" draggable={false} />
        </div>
        <div className="note">
          <p>La sala está lista. Que empiece la función.</p>
        </div>
        <div className="hint">Bajá a la sala</div>
      </div>
    </section>
  );
};
