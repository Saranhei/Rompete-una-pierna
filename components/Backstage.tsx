"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { BACKSTAGE_TABS, PEOPLE, TAB_LABELS, isBackstageTab, type BackstageTab } from "@/lib/content";
import { SCENES, asset, focusOn, regionStyle } from "@/lib/scenes";
import { prefersReducedMotion } from "@/lib/motion";
import { useViewport } from "@/hooks/useViewport";

const RETURN_HASH = "inicio";

// Recorrido: zoom al escenario → pasillo → se abre la puerta → camerino → espejo.
type Phase = "off" | "corridor" | "door" | "walk" | "room" | "mirror";

// Momentos del recorrido, en ms desde que se toca Dirección o Elenco.
const ENTRY = {
  stageZoom: 0,
  blackout: 800,
  corridor: 1200,
  door: 1700,
  walk: 2500,
  room: 3900,
  mirror: 4700,
} as const;

const TIMING_LEAVE = { fade: 600, settle: 1500 } as const;

const REDUCED_ENTRY = { blackout: 0, room: 500, mirror: 700 } as const;

const PERSON_SCROLL = 0.7; // cuánto scroll (en altos de pantalla) pasa a la persona siguiente
const MIRROR_FILL = 0.92;
const DOOR_ZOOM_FILL = 1.6;

const initials = (name: string): string =>
  name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("");

const setPageLocked = (locked: boolean) => {
  const root = document.documentElement;
  root.style.overflow = locked ? "hidden" : "";
  if (locked) root.dataset.backstage = "open";
  else delete root.dataset.backstage;
};

const isAfter = (phase: Phase, ...phases: Phase[]) => phases.includes(phase);

// Camerino: se entra por el pasillo, se abre la puerta y la cámara se acerca
// al espejo. Con scroll vertical van apareciendo las personas en el espejo.
export const Backstage = () => {
  const [tab, setTab] = useState<BackstageTab>("direccion");
  const [phase, setPhase] = useState<Phase>("off");
  const [index, setIndex] = useState(0);
  const viewport = useViewport();
  const openRef = useRef(false);
  const fadeRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };
  const at = (delay: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, delay));
  };
  const fade = (on: boolean) => fadeRef.current?.classList.toggle("on", on);

  const enter = useCallback((nextTab: BackstageTab, animate: boolean) => {
    setTab(nextTab);
    setIndex(0);
    scrollRef.current?.scrollTo({ top: 0 });
    if (openRef.current) return;
    openRef.current = true;
    clearTimers();
    const body = document.body;

    if (!animate) {
      body.classList.add("zoom");
      setPageLocked(true);
      setPhase("mirror");
      return;
    }

    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("rompete:rescroll"));
    body.classList.add("travel", "zoom");

    if (prefersReducedMotion()) {
      at(REDUCED_ENTRY.blackout, () => fade(true));
      at(REDUCED_ENTRY.room, () => {
        body.classList.remove("travel");
        setPageLocked(true);
        setPhase("mirror");
        fade(false);
      });
      return;
    }

    at(ENTRY.blackout, () => fade(true));
    at(ENTRY.corridor, () => {
      body.classList.remove("travel");
      setPageLocked(true);
      setPhase("corridor");
      fade(false);
    });
    at(ENTRY.door, () => setPhase("door"));
    at(ENTRY.walk, () => setPhase("walk"));
    at(ENTRY.room, () => setPhase("room"));
    at(ENTRY.mirror, () => {
      setPhase("mirror");
      scrollRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const leave = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    clearTimers();
    const body = document.body;
    fade(true);
    at(TIMING_LEAVE.fade, () => {
      setPhase("off");
      setPageLocked(false);
      body.classList.add("travel");
      body.classList.remove("zoom");
      fade(false);
      at(TIMING_LEAVE.settle, () => body.classList.remove("travel"));
    });
  }, []);

  useEffect(() => {
    const route = (animate: boolean) => {
      const hash = window.location.hash.slice(1);
      if (isBackstageTab(hash)) enter(hash, animate);
      else leave();
    };
    const onHashChange = () => route(true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && openRef.current) window.location.hash = RETURN_HASH;
    };
    route(false);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("keydown", onKey);
      clearTimers();
    };
  }, [enter, leave]);

  // Precarga las fotos del recorrido para que no aparezcan a medias.
  useEffect(() => {
    const id = window.setTimeout(() => {
      [SCENES.corridor.src, SCENES.dressingRoom.src].forEach((src) => {
        const image = new Image();
        image.src = asset(src);
      });
    }, 2500);
    return () => window.clearTimeout(id);
  }, []);

  const people = PEOPLE[tab];
  const onScroll = () => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    const next = Math.round(scroller.scrollTop / (window.innerHeight * PERSON_SCROLL));
    setIndex(Math.min(people.length - 1, Math.max(0, next)));
  };

  // En pantallas angostas la puerta queda fuera de cuadro: se encuadra antes de caminar.
  const corridorTransform = focusOn(
    SCENES.corridor.doorway,
    viewport.width,
    viewport.height,
    isAfter(phase, "walk", "room", "mirror") ? DOOR_ZOOM_FILL : 0,
  );
  const roomTransform = focusOn(
    SCENES.dressingRoom.mirrorFrame,
    viewport.width,
    viewport.height,
    phase === "mirror" ? MIRROR_FILL : 0,
  );

  const shown = (on: boolean) => (on ? "layer show" : "layer");
  const person = people[index];

  return (
    <>
      <div className="fade" ref={fadeRef} />
      <div
        className={`bs phase-${phase}`}
        role="dialog"
        aria-modal="true"
        aria-label={`Camerino: ${TAB_LABELS[tab]}`}
        hidden={phase === "off"}
      >
        <div className={shown(isAfter(phase, "corridor", "door", "walk"))} aria-hidden="true">
          <div className="bs-scene walk" style={{ transform: corridorTransform } as CSSProperties}>
            <img src={asset(SCENES.corridor.src)} alt="" draggable={false} />
            <div className="door" style={regionStyle(SCENES.corridor.doorway)} />
            <div className="spill" />
          </div>
        </div>

        <div className={shown(isAfter(phase, "room", "mirror"))}>
          <div className="bs-scene zoom-in" style={{ transform: roomTransform } as CSSProperties}>
            <img src={asset(SCENES.dressingRoom.src)} alt={SCENES.dressingRoom.alt} draggable={false} />
            <div className="glass" style={regionStyle(SCENES.dressingRoom.mirrorGlass)}>
              <div className="sticker" aria-hidden="true">
                <i>
                  <b />
                  <b />
                  <b />
                </i>
                Rompete Una Pierna
              </div>
              {person ? (
                <div className="who" key={`${tab}-${index}`} aria-live="polite">
                  <div className="photo">
                    {person.photo ? <img src={asset(person.photo)} alt="" /> : <span>{initials(person.name)}</span>}
                  </div>
                  <p className="name">{person.name}</p>
                  <p className="role">{person.role}</p>
                </div>
              ) : null}
              <p className="count">
                {index + 1} / {people.length}
              </p>
            </div>
          </div>
        </div>

        <div
          className="bs-scroll"
          ref={scrollRef}
          tabIndex={-1}
          onScroll={onScroll}
          aria-label={`${TAB_LABELS[tab]}: deslizá para ver a cada persona`}
        >
          <div style={{ height: `calc(100vh + ${(people.length - 1) * PERSON_SCROLL * 100}vh)` }} />
        </div>

        <div className="bs-bar">
          <div className="tabs" role="tablist" aria-label="Camerino">
            {BACKSTAGE_TABS.map((item) => (
              <button
                key={item}
                type="button"
                className="tab"
                role="tab"
                aria-selected={item === tab}
                onClick={() => {
                  window.location.hash = item;
                }}
              >
                {TAB_LABELS[item]}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn"
            onClick={() => {
              window.location.hash = RETURN_HASH;
            }}
          >
            Volver a la sala
          </button>
        </div>
        <p className="bs-hint">Deslizá para ver a cada persona</p>
        <p className="bs-sample">Nombres de ejemplo</p>
      </div>
    </>
  );
};
