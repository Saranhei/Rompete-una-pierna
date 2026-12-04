// Contenido del sitio. Todo lo que hay acá es de ejemplo hasta tener los datos reales:
// para cambiar obras, clases o elenco solo hace falta editar este archivo.

export type Slide = {
  kicker: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
};

export type Play = {
  title: string;
  synopsis: string;
  when: string;
  day: string;
  month: string;
};

export type Course = { title: string; level: string; schedule: string };

export type Person = { name: string; role: string; bio: string };

export type BackstageTab = "direccion" | "elenco";

export const BACKSTAGE_TABS: readonly BackstageTab[] = ["direccion", "elenco"];

export const isBackstageTab = (value: string): value is BackstageTab =>
  BACKSTAGE_TABS.some((tab) => tab === value);

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.";

export const SLIDES: readonly Slide[] = [
  {
    kicker: "Productora y escuela de teatro",
    title: "Rompete Una Pierna",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    cta: { label: "Ver obras en cartel", href: "#obras" },
  },
  {
    kicker: "Estreno de temporada",
    title: "Lorem ipsum en tres actos",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    cta: { label: "Comprar entradas", href: "#obras" },
  },
  {
    kicker: "Escuela",
    title: "Inscripciones abiertas",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    cta: { label: "Ver clases", href: "#escuela" },
  },
];

export const PLAYS: readonly Play[] = [
  { title: "La casa de los ecos", synopsis: "Una familia, un caserón y un secreto que nadie quiere nombrar.", when: "Sábados 20 h · Sala principal", day: "14", month: "Dic" },
  { title: "Ensayo general", synopsis: "Comedia sobre una compañía que estrena mañana y no sabe el final.", when: "Viernes 21 h · Sala principal", day: "20", month: "Dic" },
  { title: "Muestra de fin de año", synopsis: "Los grupos de la escuela suben a escena con sus trabajos del año.", when: "Domingo 18 h · Entrada libre", day: "22", month: "Dic" },
];

export const COURSES: readonly Course[] = [
  { title: "Teatro para adultos", level: "Inicial e intermedio", schedule: "Martes 19 h" },
  { title: "Teatro adolescentes", level: "De 13 a 17 años", schedule: "Sábados 11 h" },
  { title: "Comedia musical", level: "Actuación, canto y movimiento", schedule: "Miércoles 19 h" },
  { title: "Entrenamiento actoral", level: "Con experiencia previa", schedule: "Jueves 20 h" },
];

export const PEOPLE: Record<BackstageTab, readonly Person[]> = {
  direccion: [
    { name: "Lucía Ferrante", role: "Dirección general", bio: LOREM },
    { name: "Martín Ocampo", role: "Dirección musical", bio: LOREM },
    { name: "Sofía Arana", role: "Coreografía", bio: LOREM },
  ],
  elenco: [
    { name: "Julieta Romano", role: "Protagonista", bio: LOREM },
    { name: "Tomás Herrera", role: "Actor", bio: LOREM },
    { name: "Camila Ríos", role: "Actriz", bio: LOREM },
    { name: "Nicolás Vega", role: "Actor", bio: LOREM },
    { name: "Valentina Sosa", role: "Actriz", bio: LOREM },
    { name: "Bruno Méndez", role: "Actor y cantante", bio: LOREM },
  ],
};

export const TAB_LABELS: Record<BackstageTab, string> = {
  direccion: "Dirección",
  elenco: "Elenco",
};
