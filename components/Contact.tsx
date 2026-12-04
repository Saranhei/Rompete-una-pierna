"use client";

import { useState, type FormEvent } from "react";

const INSTAGRAM_URL = "https://www.instagram.com/rompeteunapiernaprod/";

// Adónde se envía el formulario (por ejemplo un formulario de Formspree, que
// reenvía cada mensaje por mail). Se configura como variable del repo en GitHub,
// no en el código. Sin esa variable el formulario avisa que escriban por Instagram.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

type Status = "idle" | "sending" | "sent" | "error" | "unavailable";

const MESSAGES: Record<Exclude<Status, "idle">, string> = {
  sending: "Enviando…",
  sent: "¡Gracias! Recibimos tu mensaje y te vamos a contactar.",
  error: "No se pudo enviar. Probá de nuevo o escribinos por Instagram.",
  unavailable: "El formulario todavía no está conectado. Mientras tanto, escribinos por Instagram.",
};

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

export const Contact = () => {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!FORM_ENDPOINT) {
      setStatus("unavailable");
      return;
    }
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`Formulario: respuesta ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="band contacto" id="contacto">
      <div className="wrap cgrid">
        <div>
          <h2 style={{ fontSize: "clamp(34px,4.6vw,52px)" }}>Contacto</h2>
          <p>Audiciones, clases, funciones o prensa: escribinos por Instagram, o dejanos tus datos y te contactamos.</p>
          <a className="ig-btn" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            <InstagramIcon />
            Escribinos por Instagram
          </a>
          <p className="ig-handle">@rompeteunapiernaprod</p>
        </div>
        <form onSubmit={onSubmit}>
          <p className="form-title">Dejanos tus datos</p>
          <label htmlFor="f-n">
            Nombre
            <input id="f-n" name="nombre" autoComplete="name" required maxLength={120} />
          </label>
          <label htmlFor="f-e">
            Email
            <input id="f-e" name="email" type="email" autoComplete="email" required maxLength={200} />
          </label>
          <label htmlFor="f-t">
            <span>
              Teléfono <span className="optional">(opcional)</span>
            </span>
            <input id="f-t" name="telefono" type="tel" autoComplete="tel" inputMode="tel" maxLength={40} />
          </label>
          <label htmlFor="f-m">
            Mensaje
            <textarea id="f-m" name="mensaje" required maxLength={2000} />
          </label>
          {/* Campo trampa para bots: las personas no lo ven ni lo completan. */}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
          <button type="submit" disabled={status === "sending"}>
            Enviar
          </button>
          <p id="fmsg" role="status">
            {status === "idle" ? "" : MESSAGES[status]}
          </p>
        </form>
      </div>
    </section>
  );
};
