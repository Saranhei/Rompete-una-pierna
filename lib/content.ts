// Contenido del sitio. Todo lo que hay acá es de ejemplo hasta tener los datos reales:
// para cambiar obras, clases o elenco solo hace falta editar este archivo.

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

// Obras que ya se hicieron.
export type PastPlay = { title: string; year: string };

export type Course = { title: string; level: string; schedule: string };

// photo: ruta dentro de public/ (por ejemplo "/img/elenco/julieta.webp"). Sin foto se muestran las iniciales.
export type Person = { name: string; role: string; photo?: string };

export type BackstageTab = "direccion" | "elenco";

export const BACKSTAGE_TABS: readonly BackstageTab[] = ["direccion", "elenco"];

export const isBackstageTab = (value: string): value is BackstageTab =>
  BACKSTAGE_TABS.some((tab) => tab === value);

export const SLIDES: readonly Slide[] = [
  {
    kicker: "Productora y escuela de teatro musical",
    title: "Rómpete Una Pierna",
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

// Completar con las obras reales (están en el Instagram de la productora).
export const PAST_PLAYS: readonly PastPlay[] = [
  { title: "Obra pasada", year: "2026" },
  { title: "Obra pasada", year: "2025" },
  { title: "Obra pasada", year: "2024" },
];

export const COURSES: readonly Course[] = [
  { title: "Comedia musical adultos", level: "Inicial e intermedio", schedule: "Martes 19 h" },
  { title: "Comedia musical adolescentes", level: "De 13 a 17 años", schedule: "Sábados 11 h" },
  { title: "Canto para musicales", level: "Técnica vocal e interpretación", schedule: "Miércoles 19 h" },
  { title: "Danza y coreografía", level: "Jazz y teatro musical", schedule: "Jueves 20 h" },
];

export const PEOPLE: Record<BackstageTab, readonly Person[]> = {
  direccion: [
    { name: "Lucía Ferrante", role: "Dirección general" },
    { name: "Martín Ocampo", role: "Dirección musical" },
    { name: "Sofía Arana", role: "Coreografía" },
  ],
  elenco: [
    { name: "Julieta Romano", role: "Protagonista" },
    { name: "Tomás Herrera", role: "Actor" },
    { name: "Camila Ríos", role: "Actriz" },
    { name: "Nicolás Vega", role: "Actor" },
    { name: "Valentina Sosa", role: "Actriz" },
    { name: "Bruno Méndez", role: "Actor y cantante" },
  ],
};

export const TAB_LABELS: Record<BackstageTab, string> = {
  direccion: "Dirección",
  elenco: "Elenco",
};
