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
  Backstage.tsx    Camerino: pasillo, puerta, zoom al espejo y elenco de a uno
  Contact.tsx      Formulario de contacto (todavía no envía)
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
| Visitante | Baja con el scroll | El escenario se aleja y suben las butacas vistas desde atrás. Después siguen Obras, Escuela, Detrás de escena y Contacto. |
| Visitante | Toca Dirección o Elenco | Zoom al escenario, fundido, pasillo del backstage, se abre la puerta, entra al camerino y la cámara se acerca al espejo. Se puede compartir el link directo con `#direccion` o `#elenco`. |
| Visitante | Hace scroll en el camerino | En el espejo aparece la persona siguiente (foto o iniciales, nombre y rol). |
| Visitante | Toca "Volver a la sala" o Escape | Fundido y zoom de vuelta al escenario. |
| Visitante | Envía el formulario | Ve un aviso de que es una vista previa: todavía no se envía nada. |
| Quien administra | Cambia obras, clases o elenco | Edita `lib/content.ts` y hace push: se publica solo. |

Con "Reducir movimiento" activado las animaciones se ven igual (el telón, el texto, el espejo) pero más cortas, y el recorrido al camerino salta el pasillo.

## Fotos

- `logo.webp` (versión con cajas: menú, sticker del espejo e ícono) y `logo-lineas.webp` (versión de líneas sin fondo: pie de página): logo de la productora.
- `butacas.webp`: foto de Paolo Chiabrando en Unsplash (licencia Unsplash, uso comercial libre).
- `telon.webp`, `pasillo.webp`, `camerino.webp`: generadas con Canva para este sitio.
- Las zonas (mitades del telón, puerta, espejo) están medidas en `lib/scenes.ts`. Si se cambia una foto, hay que volver a medirlas.
- Para sumar la foto de alguien del elenco: guardarla en `public/img/elenco/` y poner la ruta en `photo` dentro de `lib/content.ts`.

## Pendiente

- Fotos del elenco.
- Conectar el formulario a un servicio de envío.
- Cargar los datos reales: obras, clases, elenco y contacto.

## Seguridad

- No hay credenciales en el código. Si se conecta el formulario, las claves van en **Settings → Secrets** de GitHub y se leen desde el workflow, nunca en el repo. `.env*` está en `.gitignore`.
- Los textos se renderizan con React, que escapa el contenido; no se usa `dangerouslySetInnerHTML`.
- El workflow pide solo los permisos que necesita (`contents: read`, `pages: write`, `id-token: write`).
