import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rompete Una Pierna",
  description: "Productora y escuela de teatro musical. Obras, convocatorias, clases y dirección.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0908",
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="es">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,700;1,6..96,500&family=Jost:wght@400;500&family=Bebas+Neue&display=swap"
      />
    </head>
    <body>{children}</body>
  </html>
);

export default RootLayout;
