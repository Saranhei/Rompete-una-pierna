import { COURSES } from "@/lib/content";
import { asset } from "@/lib/scenes";

// home: "" en la página principal; en otras páginas, la dirección de inicio,
// así los links llevan de vuelta a cada sección.
export const Nav = ({ home = "" }: { home?: string }) => (
  <nav className="nav" aria-label="Principal">
    <a className="logo" href={`${home}#inicio`} aria-label="Rompete Una Pierna, inicio">
      <img src={asset("/img/logo.webp")} alt="" width={28} height={40} />
      Rompete Una Pierna
    </a>
    <div className="links">
      <a href={`${home}#obras`}>Obras</a>
      <a href={`${home}#escuela`}>Escuela</a>
      <a href={`${home}#direccion`}>Dirección</a>
      <a href={`${home}#contacto`}>Contacto</a>
    </div>
  </nav>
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
    <p>Atravesá el escenario y pasá al camerino: ahí te espera la dirección de la productora.</p>
    <div className="doors">
      <a className="door-link" href="#direccion">
        Pasar al camerino
      </a>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="band footer">
    <img src={asset("/img/logo-lineas.webp")} alt="Rompete Una Pierna" width={124} height={200} />
    <div>
      <p>Productora y escuela de teatro musical</p>
      <p>Buenos Aires, Argentina</p>
    </div>
  </footer>
);
