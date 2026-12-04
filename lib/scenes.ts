// Fotos de las escenas y las zonas de cada una, en % del ancho y alto de la foto.
// Si se cambia una foto, hay que volver a medir estas zonas.

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Antepone la ruta de GitHub Pages a los archivos de public/.
export const asset = (path: string): string => `${BASE_PATH}${path}`;

// Las tres fotos de escena miden 2576 × 1455.
export const SCENE_RATIO = 2576 / 1455;

export type Region = { left: number; top: number; width: number; height: number };

export const SCENES = {
  curtain: {
    src: "/img/telon.webp",
    alt: "Telón rojo cerrado sobre el escenario de madera",
    // Cada mitad del telón (incluye los flecos).
    leftPanel: { left: 5.6, top: 0, width: 44.5, height: 73.4 },
    rightPanel: { left: 50.1, top: 0, width: 44.5, height: 73.4 },
  },
  seats: {
    src: "/img/butacas.webp",
    alt: "Butacas rojas vistas desde atrás, frente al escenario",
  },
  corridor: {
    src: "/img/pasillo.webp",
    alt: "Pasillo del backstage con la puerta del camerino entreabierta",
    doorway: { left: 63, top: 7, width: 7.3, height: 69 },
  },
  dressingRoom: {
    src: "/img/camerino.webp",
    alt: "Camerino con espejo de lamparitas, maquillaje, máscaras, vestuario y un libreto",
    mirrorFrame: { left: 30.5, top: 4.7, width: 41.9, height: 45.7 },
    mirrorGlass: { left: 33.6, top: 10, width: 35.7, height: 35.6 },
  },
  facade: {
    src: "/img/frente.webp",
    alt: "Frente de un teatro antiguo de noche, con la marquesina iluminada",
    // Letrero blanco de la marquesina, donde van los títulos.
    board: { left: 20, top: 33.1, width: 59.8, height: 14.2 },
    // Marcos de los afiches a los costados de las puertas.
    posterLeft: { left: 10.4, top: 61, width: 6.95, height: 18.6 },
    posterRight: { left: 83.1, top: 61, width: 6.9, height: 18.6 },
  },
  lobby: {
    src: "/img/hall.webp",
    alt: "Hall del teatro con la boletería al costado y la puerta de la Sala Principal al fondo",
    // Puerta de la sala: la cámara sale por acá y retrocede por el hall.
    salaDoor: { left: 41.7, top: 34.4, width: 13.4, height: 28.2 },
  },
  rehearsal: {
    src: "/img/ensayo.webp",
    alt: "Sala de ensayo con piso de madera, sillas y fotos de obras en la pared",
  },
} as const;

export const regionStyle = (region: Region) => ({
  left: `${region.left}%`,
  top: `${region.top}%`,
  width: `${region.width}%`,
  height: `${region.height}%`,
});

// Tamaño en px de una escena que cubre la pantalla (como object-fit: cover).
export const coverSize = (viewportW: number, viewportH: number) => {
  const width = Math.max(viewportW, viewportH * SCENE_RATIO);
  return { width, height: width / SCENE_RATIO };
};

const clampShift = (shift: number, sceneSize: number, viewportSize: number) => {
  const limit = Math.max(0, (sceneSize - viewportSize) / 2);
  return Math.min(limit, Math.max(-limit, shift));
};

// Transform que acerca la cámara a una zona: la centra en pantalla y la agranda
// hasta que ocupe `fill` del lado más ajustado (fill 0 = sin zoom, solo encuadre).
// Nunca deja ver bordes negros: si centrar la zona los mostraría, se corre lo justo.
export const focusOn = (region: Region, viewportW: number, viewportH: number, fill: number): string => {
  const scene = coverSize(viewportW, viewportH);
  const regionW = (region.width / 100) * scene.width;
  const regionH = (region.height / 100) * scene.height;
  const scale = fill > 0 ? Math.max(1, Math.min((viewportW * fill) / regionW, (viewportH * fill) / regionH)) : 1;
  const centerX = ((region.left + region.width / 2) / 100 - 0.5) * scene.width;
  const centerY = ((region.top + region.height / 2) / 100 - 0.5) * scene.height;
  const x = clampShift(-centerX * scale, scene.width * scale, viewportW);
  const y = clampShift(-centerY * scale, scene.height * scale, viewportH);
  return `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
};
