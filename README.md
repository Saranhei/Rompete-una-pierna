# Rompete Una Pierna

Web de la productora y escuela de teatro Rompete Una Pierna.

Se publica con GitHub Pages en https://saranhei.github.io/rompete-una-pierna/

## Estado

Primera versión de prueba: una sola página (`index.html`) con HTML, CSS y JavaScript, sin dependencias ni pasos de build.

- **Telón:** se abre al cargar, se prende la luz cenital y el texto aparece palabra por palabra.
- **Carrusel:** se pasa con las flechas, los puntos, las flechas del teclado o deslizando con el dedo. El slide sale por un costado, detrás de las patas del telón.
- **Sala:** al bajar, el escenario se aleja y suben las filas de butacas vistas desde atrás.
- **Camerinos:** se abren con `#direccion` o `#elenco`. Hay un zoom al escenario y un espejo con luces para cada persona.
- **Contenido de ejemplo:** obras, clases, nombres y datos de contacto son de ejemplo. El formulario todavía no envía mensajes.

## Próximos pasos

- Reemplazar los dibujos por fotos reales (telón, escenario, butacas, camerino, espejo).
- Pasar el sitio a Next.js con exportación estática y deploy automático a GitHub Pages.

## Seguridad

No hay credenciales en el código. Cuando el formulario se conecte a un servicio, las claves van en variables de entorno o secretos de GitHub, nunca en el repo.
