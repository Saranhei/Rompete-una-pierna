// Contenido del sitio. Todo lo que hay acá es de ejemplo hasta tener los datos reales:
// para cambiar obras, clases o dirección solo hace falta editar este archivo.

export type Slide = {
  kicker: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
};

// Obras que se están armando ahora: convocatoria abierta o en producción.
export type Upcoming = {
  status: "Convocatoria abierta" | "En producción";
  title: string;
  text: string;
  detail: string;
  cta?: { label: string; href: string };
};

// Obras que ya se hicieron. slug arma la dirección de su página (/obras/<slug>/).
// photos: rutas dentro de public/ (por ejemplo "/img/obras/aladin/1.webp").
export type PastPlay = { slug: string; title: string; year?: string; photos: readonly string[] };

export type Course = { title: string; level: string; schedule: string };

// photo: ruta dentro de public/ (por ejemplo "/img/direccion/shoel.webp"). Sin foto se muestran las iniciales.
export type Person = { name: string; role: string; photo?: string };

// Direcciones que abren el camerino. "elenco" queda por los links viejos:
// el elenco cambia en cada obra, así que el camerino muestra solo la dirección.
export const BACKSTAGE_HASHES: readonly string[] = ["direccion", "elenco"];

export const SLIDES: readonly Slide[] = [
  {
    kicker: "Productora y escuela de teatro musical",
    title: "Rompete Una Pierna",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    cta: { label: "Ver obras en cartel", href: "#obras" },
  },
  {
    kicker: "Convocatoria abierta",
    title: "Audiciones para La Bohème",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    cta: { label: "Quiero audicionar", href: "#contacto" },
  },
  {
    kicker: "Escuela",
    title: "Inscripciones abiertas",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    cta: { label: "Ver clases", href: "#escuela" },
  },
];

export const UPCOMING: readonly Upcoming[] = [
  {
    status: "Convocatoria abierta",
    title: "La Bohème",
    text: "Estamos buscando elenco. Si cantás, actuás y querés ser parte, escribinos para audicionar.",
    detail: "Audiciones abiertas",
    cta: { label: "Quiero audicionar", href: "#contacto" },
  },
  {
    status: "En producción",
    title: "La Odisea",
    text: "Ya estamos ensayando nuestra próxima obra de teatro musical.",
    detail: "Estreno en julio de 2027",
  },
];

// Obras que ya hizo la productora. Sumar el año cuando se sepa.
export const PAST_PLAYS: readonly PastPlay[] = [
  { slug: "aladin", title: "Aladín", photos: [] },
  { slug: "soy-real", title: "Soy Real", photos: [] },
  { slug: "hamilton", title: "Hamilton", photos: [] },
];

export const COURSES: readonly Course[] = [
  { title: "Comedia musical adultos", level: "Inicial e intermedio", schedule: "Martes 19 h" },
  { title: "Comedia musical adolescentes", level: "De 13 a 17 años", schedule: "Sábados 11 h" },
  { title: "Canto para musicales", level: "Técnica vocal e interpretación", schedule: "Miércoles 19 h" },
  { title: "Danza y coreografía", level: "Jazz y teatro musical", schedule: "Jueves 20 h" },
];

export const DIRECTION: readonly Person[] = [
  { name: "Shoel Sardi", role: "Dirección general" },
  { name: "Sofía Manazza", role: "Dirección general y coreografía" },
];

