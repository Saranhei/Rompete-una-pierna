import type { NextConfig } from "next";

// En GitHub Pages el sitio vive en /rompete-una-pierna. El workflow pasa esa ruta
// en PAGES_BASE_PATH; en local queda vacío y el sitio se sirve desde la raíz.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
