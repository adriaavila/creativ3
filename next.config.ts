import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Empaqueta el servidor y sólo las dependencias que realmente usa, para
  // correr con `node server.js` sin node_modules. Es lo que hace viable una
  // imagen chica en el VPS; `next start` exigiría instalar todo el árbol.
  output: "standalone",
  async redirects() {
    return [
      { source: "/privacidad", destination: "/es/privacidad", permanent: true },
      { source: "/terminos", destination: "/es/terminos", permanent: true },
      { source: "/pago/exito", destination: "/es/pago/exito", permanent: true },
      { source: "/pago/cancelado", destination: "/es/pago/cancelado", permanent: true },
      // The agency site became the portfolio; these had live inbound links.
      { source: "/projects", destination: "/work", permanent: true },
      // 2026-11-27, «todo en inglés»: el archivo de la vitrina pasó de /trabajo a /work y el
      // portafolio viejo (/portfolio) se jubiló. Los /work/<id> de antes siguen vivos.
      { source: "/trabajo", destination: "/work", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/whatsapp", destination: "/agente-whatsapp", permanent: true },
      // `/crm` y la página del producto vendían lo mismo con dos rejillas de
      // precio. Desde 2026-10 el producto vive en /agente-whatsapp y la
      // portada vende proyectos; esto se queda por los enlaces vivos.
      { source: "/crm", destination: "/agente-whatsapp", permanent: true },
      { source: "/cotizar", destination: "/#contacto", permanent: false },
      // allok Desk fue el producto anterior; /desk daba 404 y /es/desk seguía vivo.
      { source: "/desk", destination: "/agente-whatsapp", permanent: true },
      { source: "/:locale(es|en)/desk", destination: "/agente-whatsapp", permanent: true },
      // «I never lift the pen» pasó de página de prueba a portada el 2026-11-27.
      // Desde el 2026-12-06 la portada es el producto y el cuaderno de Adrián vive en /adrian.
      { source: "/pen", destination: "/adrian", permanent: false },
      // La pieza de las manos se llama en inglés desde el mismo día.
      { source: "/te-toca", destination: "/your-move", permanent: true },
      // 2026-12-09: Adrián aprobó el sitio de producto. Los prototipos que pasaron a
      // ser páginas de verdad llevan a ellas («Empieza gratis» sigue en prueba).
      { source: "/prototipos/sitio", destination: "/", permanent: false },
      // 2026-12-20: la web de agencia se lanzó; sus prototipos llevan a lo publicado.
      // 2026-12-22: la variante de las manos pasó a ser la portada.
      { source: "/prototipos/buenas-manos", destination: "/", permanent: false },
      { source: "/prototipos/agencia", destination: "/", permanent: false },
      { source: "/prototipos/agencia/:opcion(archivo|historia|estudio|lanzar)", destination: "/", permanent: false },
      { source: "/prototipos/agencia/ofertas", destination: "/productos", permanent: false },
      { source: "/prototipos/agencia/ofertas/agente", destination: "/agente-whatsapp", permanent: false },
      { source: "/prototipos/agencia/ofertas/a-medida", destination: "/a-medida", permanent: false },
      { source: "/prototipos/cuanto-cuesta", destination: "/precio", permanent: false },
      { source: "/prototipos/alternativa-a-kommo", destination: "/alternativa-a/kommo", permanent: false },
    ];
  },
  outputFileTracingIncludes: {
    "/ops": ["./apps/growth-agent/agent/**/*.md"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.convex.cloud",
        pathname: "/api/storage/**",
      },
    ],
  },
};

export default nextConfig;
