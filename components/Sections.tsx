import { COURSES, PLAYS } from "@/lib/content";

export const Nav = () => (
  <nav className="nav" aria-label="Principal">
    <a className="logo" href="#inicio" aria-label="Rompete Una Pierna, inicio">
      <i aria-hidden="true">
        <b style={{ background: "var(--naranja)" }} />
        <b style={{ background: "var(--crema)" }} />
        <b style={{ background: "var(--rojo)" }} />
      </i>
      Rompete Una Pierna
    </a>
    <div className="links">
      <a href="#obras">Obras</a>
      <a href="#escuela">Escuela</a>
      <a href="#direccion">Dirección</a>
      <a href="#elenco">Elenco</a>
      <a href="#contacto">Contacto</a>
    </div>
  </nav>
);

export const Plays = () => (
  <section className="band obras" id="obras">
    <div className="wrap">
      <div className="head">
        <h2>Obras en cartel</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elegí función y reservá tu butaca.</p>
      </div>
      <div className="tickets">
        {PLAYS.map((play) => (
          <article key={play.title} className="ticket">
            <div className="body">
              <h3>{play.title}</h3>
              <p>{play.synopsis}</p>
              <span className="when">{play.when}</span>
            </div>
            <div className="stub">
              <b>{play.day}</b>
              <span>{play.month}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="sample">Obras, fechas y textos de ejemplo.</p>
    </div>
  </section>
);

export const School = () => (
  <section className="band escuela" id="escuela">
    <div className="wrap">
      <div className="head">
        <h2>Escuela de teatro musical</h2>
        <p>Actuación, canto y baile para todas las edades, del primer ensayo al estreno de fin de año.</p>
      </div>
      <ul className="clases">
        {COURSES.map((course) => (
          <li key={course.title}>
            <h3>{course.title}</h3>
            <span>{course.level}</span>
            <span className="d">{course.schedule}</span>
          </li>
        ))}
      </ul>
      <p className="sample">Clases y horarios de ejemplo.</p>
    </div>
  </section>
);

export const BackstageDoors = () => (
  <section className="band back" id="detras">
    <h2>Detrás de escena</h2>
    <p>Atravesá el escenario y pasá a camerinos: ahí te esperan quienes dirigen y quienes suben a escena.</p>
    <div className="doors">
      <a className="door-link" href="#direccion">
        Dirección
      </a>
      <a className="door-link" href="#elenco">
        Elenco
      </a>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="band" style={{ paddingBlock: 32, fontSize: 14, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8 }}>
    <span>Rompete Una Pierna · Productora y escuela de teatro musical</span>
    <span>Buenos Aires, Argentina</span>
  </footer>
);
