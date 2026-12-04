"use client";

import { useState, type FormEvent } from "react";

// El formulario todavía no envía nada: el sitio es estático (GitHub Pages).
// Para conectarlo hace falta un servicio de formularios o una función propia,
// con sus claves en secretos de GitHub, nunca en el código.
export const Contact = () => {
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("Gracias. Esta es una vista previa: el formulario todavía no envía mensajes.");
  };

  return (
    <section className="band contacto" id="contacto">
      <div className="wrap cgrid">
        <div>
          <h2 style={{ fontSize: "clamp(34px,4.6vw,52px)" }}>Contacto</h2>
          <p>Funciones privadas, inscripciones o prensa: escribinos.</p>
          <dl>
            <dt>Dirección</dt>
            <dd>A completar</dd>
            <dt>Instagram</dt>
            <dd>
              <a href="https://www.instagram.com/rompeteunapiernaprod/" rel="noopener noreferrer" target="_blank">
                @rompeteunapiernaprod
              </a>
            </dd>
            <dt>Email</dt>
            <dd>A completar</dd>
          </dl>
        </div>
        <form onSubmit={onSubmit}>
          <label htmlFor="f-n">
            Nombre
            <input id="f-n" name="nombre" autoComplete="name" required />
          </label>
          <label htmlFor="f-e">
            Email
            <input id="f-e" name="email" type="email" autoComplete="email" required />
          </label>
          <label htmlFor="f-m">
            Mensaje
            <textarea id="f-m" name="mensaje" required />
          </label>
          <button type="submit">Enviar</button>
          <p id="fmsg" role="status">
            {message}
          </p>
        </form>
      </div>
    </section>
  );
};
