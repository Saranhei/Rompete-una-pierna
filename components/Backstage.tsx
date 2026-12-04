"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BACKSTAGE_TABS, PEOPLE, TAB_LABELS, isBackstageTab, type BackstageTab } from "@/lib/content";
import { TIMING, prefersReducedMotion, type CSSVars } from "@/lib/motion";

const RETURN_HASH = "inicio";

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

// Camerinos (Dirección y Elenco). Se abren con #direccion o #elenco:
// la cámara hace zoom al escenario, funde a negro y aparecen los espejos.
export const Backstage = () => {
  const [tab, setTab] = useState<BackstageTab>("direccion");
  const [open, setOpen] = useState(false);
  const [lit, setLit] = useState(false);
  const openRef = useRef(false);
  const fadeRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, delay: number) => {
    timers.current.push(window.setTimeout(fn, delay));
  };

  const relight = useCallback(() => {
    setLit(false);
    later(() => setLit(true), TIMING.mirrorLights);
  }, []);

  const enter = useCallback(
    (nextTab: BackstageTab, animate: boolean) => {
      setTab(nextTab);
      if (openRef.current) {
        relight();
        return;
      }
      openRef.current = true;
      const body = document.body;
      const fade = fadeRef.current;

      if (!animate || prefersReducedMotion() || !fade) {
        body.classList.add("zoom");
        setOpen(true);
        setLit(true);
        setPageLocked(true);
        return;
      }

      window.scrollTo(0, 0);
      window.dispatchEvent(new Event("rompete:rescroll"));
      body.classList.add("travel", "zoom");
      later(() => fade.classList.add("on"), TIMING.zoomFadeOut);
      later(() => {
        body.classList.remove("travel");
        setOpen(true);
        setPageLocked(true);
        fade.classList.remove("on");
        backRef.current?.focus();
        later(() => setLit(true), TIMING.mirrorLights);
      }, TIMING.zoomArrive);
    },
    [relight],
  );

  const leave = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    const body = document.body;
    const fade = fadeRef.current;

    if (prefersReducedMotion() || !fade) {
      setOpen(false);
      setLit(false);
      setPageLocked(false);
      body.classList.remove("zoom");
      return;
    }

    fade.classList.add("on");
    later(() => {
      setOpen(false);
      setLit(false);
      setPageLocked(false);
      body.classList.add("travel");
      body.classList.remove("zoom");
      fade.classList.remove("on");
      later(() => body.classList.remove("travel"), TIMING.zoomArrive);
    }, TIMING.fade);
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
    const pending = timers.current;
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("keydown", onKey);
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, [enter, leave]);

  const camClass = ["cam", open && "open", lit && "lit"].filter(Boolean).join(" ");

  return (
    <>
      <div className="fade" ref={fadeRef} />
      <div className={camClass} role="dialog" aria-modal="true" aria-labelledby="cam-t" hidden={!open}>
        <div className="camin">
          <div className="cambar">
            <h2 id="cam-t">Camerinos</h2>
            <div className="tabs" role="tablist" aria-label="Camerinos">
              {BACKSTAGE_TABS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="tab"
                  role="tab"
                  id={`t-${item}`}
                  aria-controls="mirrors"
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
              ref={backRef}
              onClick={() => {
                window.location.hash = RETURN_HASH;
              }}
            >
              Volver a la sala
            </button>
          </div>
          <div className="mirrors" id="mirrors" role="tabpanel" aria-labelledby={`t-${tab}`}>
            {PEOPLE[tab].map((person, index) => (
              <article key={person.name} className="mirror" style={{ "--i": index } as CSSVars}>
                <span className="bulbs" />
                <div className="glass">
                  <div className="mono">{initials(person.name)}</div>
                </div>
                <h3>{person.name}</h3>
                <p className="r">{person.role}</p>
                <p className="b">{person.bio}</p>
              </article>
            ))}
          </div>
          <p className="sample">Nombres y textos de ejemplo: se reemplazan por el elenco real.</p>
        </div>
      </div>
    </>
  );
};
