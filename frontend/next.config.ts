import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  // Le dice a Next.js que la app vive en /blog
  basePath: "/blog",

  // Fuerza a que el CSS y JS se busquen en la ruta correcta
  assetPrefix: "/blog/",

  // Crea carpetas con un archivo index.html adentro, lo cual es mucho más compatible con servidores Apache
  trailingSlash: true,

  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["192.168.1.68"],
};

export default nextConfig;
