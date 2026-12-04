# Rompete Una Pierna

Web de la productora y escuela de teatro musical Rompete Una Pierna, hecha con Next.js (exportación estática) y publicada en GitHub Pages:
https://saranhei.github.io/Rompete-una-pierna/ (pasa a minúscula si se renombra el repo)

## Cómo correrla

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # revisa los tipos
npm run build      # genera el sitio estático en out/
```

## Deploy

Cada push a `main` dispara `.github/workflows/deploy.yml`:

1. Instala dependencias con `npm ci`.
2. Corre el chequeo de tipos.
3. Compila con `PAGES_BASE_PATH=/<nombre del repo>`, porque en Pages el sitio vive en esa subcarpeta (respeta mayúsculas).
4. Sube `out/` y lo publica.

En el repo, **Settings → Pages → Source** tiene que estar en **GitHub Actions**.

## Estructura

```
app/
  layout.tsx       HTML base, metadatos y fuentes
  page.tsx         Arma la página con las secciones
  globals.css      Todos los estilos (paleta de marca en :root)
components/
  Theatre.tsx      Escenario: telón real que se abre, luz, carrusel y butacas
  RevealText.tsx   Texto que aparece palabra por palabra
  Backstage.tsx    Camerino: pasillo, puerta, zoom al espejo y la dirección de a una persona
  Contact.tsx      Botón a Instagram y formulario de contacto
  Marquee.tsx      Salida por el hall y frente del teatro con la marquesina (Obras)
  Sections.tsx     Menú, Obras, Escuela, Detrás de escena y pie
hooks/
  useStageIntro.ts Secuencia de apertura: telón, luz y primer texto
  useCarousel.ts   Cambio de slides hacia bambalinas
  useSeatScroll.ts Progreso del scroll (--p) para alejar el escenario
  useViewport.ts   Tamaño de pantalla para encuadrar las escenas
lib/
  content.ts       Todos los textos y datos (editar acá)
  scenes.ts        Fotos de escena, zonas medidas sobre cada foto y encuadres
  motion.ts        Tiempos de animación y utilidades
public/img/        Fotos en WebP
```

Paleta de marca: negro `#0d0908`, rojo `#c63d2f`, naranja `#e2792f`, crema `#f2e8d2`. Tipografías: Bodoni Moda (títulos) y Jost (texto).

## Casos de uso

| Quién | Qué hace | Qué pasa |
|---|---|---|
| Visitante | Entra a la web | Se abre el telón, se prende la luz cenital y aparece el texto del primer slide. |
| Visitante | Toca una flechita, un punto o desliza el dedo | El texto camina hacia un costado y se mete detrás de la tela, que se mueve; el siguiente sale del otro lado. También funciona con ← y →. |
| Visitante | Baja con el scroll | El escenario se aleja y suben las butacas vistas desde atrás. Si sigue bajando, la cámara sale por la puerta de la sala, retrocede por el hall de la boletería y sale a la calle frente al teatro (Obras). Después siguen Escuela, Detrás de escena y Contacto. |
| Visitante | Toca las flechitas de Obras | El título de la marquesina sale de costado, se apaga el teatro y vuelve a encenderse con la otra obra (convocatorias y obras en producción). |
| Visitante | Toca una obra pasada | Abre su página `/obras/<slug>/`: sala de ensayo con el título y las fotos. |
| Visitante | Toca Dirección | Zoom al escenario que se desenfoca mientras aparece el pasillo, del backstage, se abre la puerta, entra al camerino y la cámara se acerca al espejo. Link directo: `#direccion` (el viejo `#elenco` lleva al mismo lugar). |
| Visitante | Hace scroll en el camerino | En el espejo aparece la persona siguiente (foto o iniciales, nombre y rol). |
| Visitante | Toca "Volver a la sala" o Escape | Fundido y zoom de vuelta al escenario. |
| Visitante | Toca "Escribinos por Instagram" | Se abre el Instagram de la productora. |
| Visitante | Envía el formulario (nombre, email, teléfono opcional, mensaje) | Se manda al servicio configurado en `FORM_ENDPOINT` y la productora lo recibe por mail. Si no está configurado, se le pide que escriba por Instagram. |
| Quien administra | Cambia obras, clases o dirección | Edita `lib/content.ts` y hace push: se publica solo. |

Con "Reducir movimiento" activado las animaciones se ven igual (el telón, el texto, el espejo) pero más cortas, y el recorrido al camerino salta el pasillo.

## Fotos

- `logo.webp` (versión con cajas: menú, sticker del espejo e ícono) y `logo-lineas.webp` (versión de líneas sin fondo: pie de página): logo de la productora.
- `frente.webp` (frente del teatro), `hall.webp` (hall con la boletería) y `ensayo.webp` (sala de ensayo, provisoria): generadas con Canva.
- `butacas.webp`: foto de Paolo Chiabrando en Unsplash (licencia Unsplash, uso comercial libre).
- `telon.webp`, `pasillo.webp`, `camerino.webp`: generadas con Canva para este sitio.
- Las zonas (mitades del telón, puerta, espejo) están medidas en `lib/scenes.ts`. Si se cambia una foto, hay que volver a medirlas.
- Para sumar la foto de alguien del elenco: guardarla en `public/img/elenco/` y poner la ruta en `photo` dentro de `lib/content.ts`.

## Pendiente

- Fotos del elenco.
- Conectar el formulario: crear un formulario en un servicio como Formspree con el mail de la productora y cargar su dirección en GitHub, en **Settings → Secrets and variables → Actions → Variables**, con el nombre `FORM_ENDPOINT`.
- Cargar los años de las obras pasadas y las clases reales.

## Seguridad

- No hay credenciales en el código. La dirección del formulario se carga como variable del repo en GitHub y el workflow la pasa al build. `.env*` está en `.gitignore`.
- El formulario tiene un campo trampa oculto (`_gotcha`) para frenar bots y límites de largo en cada campo.
- Los textos se renderizan con React, que escapa el contenido; no se usa `dangerouslySetInnerHTML`.
- El workflow pide solo los permisos que necesita (`contents: read`, `pages: write`, `id-token: write`).
