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
      // `/crm` llevaba a /agente-whatsapp desde 2026-10. El 2026-12-22 Adrián
      // pidió que la página de producto sea allok CRM: /crm vuelve a ser una
      // página (src/app/crm) y la dirección de prueba, /producto, lleva a ella.
      { source: "/producto", destination: "/crm", permanent: false },
      { source: "/en/product", destination: "/en/crm", permanent: false },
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
