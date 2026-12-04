# Rompete Una Pierna

Web de la productora y escuela de teatro Rompete Una Pierna, hecha con Next.js (exportación estática) y publicada en GitHub Pages:
https://saranhei.github.io/Rompete-una-pierna/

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
  Theatre.tsx      Escenario: telón, luz, carrusel y butacas
  RevealText.tsx   Texto que aparece palabra por palabra
  Backstage.tsx    Camerinos (Dirección y Elenco) con el zoom de entrada
  Contact.tsx      Formulario de contacto (todavía no envía)
  Sections.tsx     Menú, Obras, Escuela, Detrás de escena y pie
hooks/
  useStageIntro.ts Secuencia de apertura: telón, luz y primer texto
  useCarousel.ts   Cambio de slides hacia bambalinas
  useSeatScroll.ts Progreso del scroll y subida de las butacas
lib/
  content.ts       Todos los textos y datos (editar acá)
  motion.ts        Tiempos de animación y utilidades
```

Paleta de marca: negro `#0d0908`, rojo `#c63d2f`, naranja `#e2792f`, crema `#f2e8d2`. Tipografías: Bodoni Moda (títulos) y Jost (texto).

## Casos de uso

| Quién | Qué hace | Qué pasa |
|---|---|---|
| Visitante | Entra a la web | Se abre el telón, se prende la luz cenital y aparece el texto del primer slide. |
| Visitante | Toca una flechita, un punto o desliza el dedo | El slide sale por un costado, detrás del telón, y entra el siguiente. También funciona con ← y →. |
| Visitante | Baja con el scroll | El escenario se aleja y suben las butacas vistas desde atrás. Después siguen Obras, Escuela, Detrás de escena y Contacto. |
| Visitante | Toca Dirección o Elenco | Zoom al escenario, fundido a negro y entrada a camerinos. Se puede compartir el link directo con `#direccion` o `#elenco`. |
| Visitante | Toca "Volver a la sala" o Escape | Fundido y zoom de vuelta al escenario. |
| Visitante | Envía el formulario | Ve un aviso de que es una vista previa: todavía no se envía nada. |
| Quien administra | Cambia obras, clases o elenco | Edita `lib/content.ts` y hace push: se publica solo. |

Si el dispositivo tiene activado "Reducir movimiento", las animaciones se saltean y todo aparece directo.

## Pendiente

- Reemplazar los dibujos por fotos reales (telón, escenario, butacas, camerino, espejo).
- Nuevo carrusel con patas de telón al frente, y un elenco presentado de a uno en un espejo con luces.
- Logo real.
- Conectar el formulario a un servicio de envío.
- Cargar los datos reales: obras, clases, elenco y contacto.

## Seguridad

- No hay credenciales en el código. Si se conecta el formulario, las claves van en **Settings → Secrets** de GitHub y se leen desde el workflow, nunca en el repo. `.env*` está en `.gitignore`.
- Los textos se renderizan con React, que escapa el contenido; no se usa `dangerouslySetInnerHTML`.
- El workflow pide solo los permisos que necesita (`contents: read`, `pages: write`, `id-token: write`).
