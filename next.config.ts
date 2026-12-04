import type { NextConfig } from "next";

// En GitHub Pages el sitio vive en /rompete-una-pierna. El workflow pasa esa ruta
// en PAGES_BASE_PATH; en local queda vacío y el sitio se sirve desde la raíz.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // Disponible en el navegador para armar las rutas de las imágenes de public/.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
