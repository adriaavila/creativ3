import type { NextConfig } from "next";
import { CRM_APP_URL } from "./src/lib/crm-app";

/** Las fichas de /work que hoy se cuentan como historia. */
const FICHAS = {
  vistacampo: "vistacampo",
  "almacen-vc": "vistacampo",
  soapy: "soapy",
  mistica: "mistica",
  samer: "samer",
  santorini: "samer",
  "taller-samer": "samer",
  "rei-fm": "rei",
  "ainetworking-canada": "ainetworking-canada",
  integra: "integra",
  shopea: "shopea",
};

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
      { source: "/projects", destination: "/casos", permanent: false },
      // 2026-11-27, «todo en inglés»: el archivo de la vitrina pasó de /trabajo a /work y el
      // portafolio viejo (/portfolio) se jubiló. Los /work/<id> de antes siguen vivos.
      { source: "/trabajo", destination: "/casos", permanent: false },
      { source: "/portfolio", destination: "/casos", permanent: false },
      { source: "/whatsapp", destination: "/agente-whatsapp", permanent: true },
      // `/crm` llevaba a /agente-whatsapp desde 2026-10. El 2026-12-22 Adrián
      // pidió que la página de producto sea allok CRM: /crm vuelve a ser una
      // página (src/app/crm) y la dirección de prueba, /producto, lleva a ella.
      { source: "/producto", destination: "/crm", permanent: false },
      // 2026-12-25: los planes y los cobros viven solo en /crm (Adrián: «allok.fun es aparte»).
      { source: "/precio", destination: "/crm#planes", permanent: false },
      // Entrar y registrarse con direcciones propias de allok.fun (Adrián, 2026-12-22: «con mente en
      // tener todo ordenado cuando tenga dominio propio»). Los botones del sitio apuntan aquí; si la app
      // cambia de dominio, solo cambia CRM_APP_URL. La consulta (?plan=, utm…) pasa tal cual.
      { source: "/login", destination: `${CRM_APP_URL}/login`, permanent: false },
      { source: "/signup", destination: `${CRM_APP_URL}/register`, permanent: false },
      { source: "/en/product", destination: "/en/crm", permanent: false },
      { source: "/cotizar", destination: "/#contacto", permanent: false },
      // allok Desk fue el producto anterior; /desk daba 404 y /es/desk seguía vivo.
      { source: "/desk", destination: "/agente-whatsapp", permanent: true },
      { source: "/:locale(es|en)/desk", destination: "/agente-whatsapp", permanent: true },
      // «I never lift the pen» pasó de página de prueba a portada el 2026-11-27.
      // Desde el 2026-12-06 la portada es el producto y el cuaderno de Adrián vive en /adrian.
      // Desde el 2026-12-22, con el sitio en los dos idiomas, el cuaderno es /cuaderno y /en/notebook.
      ...["/pen", "/adrian"].map((source) => ({ source, destination: "/cuaderno", permanent: false })),
      { source: "/pen/ideas/:slug", destination: "/en/notebook/:slug", permanent: false },
      { source: "/writing", destination: "/en/notebook", permanent: false },
      { source: "/writing/:slug", destination: "/en/notebook/:slug", permanent: false },
      // El laboratorio y las manos se mudaron a la galería.
      { source: "/lab", destination: "/en/gallery", permanent: false },
      { source: "/lab/type-weather", destination: "/en/gallery/type-weather", permanent: false },
      { source: "/lab/sky-machine", destination: "/en/gallery/one-day", permanent: false },
      { source: "/lab/:slug", destination: "/en/gallery", permanent: false },
      { source: "/your-move", destination: "/en/gallery/your-move", permanent: false },
      // 2026-12-22, un solo orden: «Cómo trabajo» reemplaza a la agencia vieja y al «a medida» de Vocero; REI ya no es el
      // agente de WhatsApp para inmobiliarias (es la app de edificios de reiprop.tech); y Mística se cuenta en su historia.
      ...["/agencia", "/vocero"].map((source) => ({ source, destination: "/a-medida", permanent: false })),
      { source: "/rei", destination: "/whatsapp-para/inmobiliarias", permanent: false },
      { source: "/projects/mistica", destination: "/casos/mistica", permanent: false },
      // El trabajo vive en las historias. La ficha vieja de cada proyecto lleva a la suya si la tiene.
      { source: "/historia", destination: "/casos", permanent: false },
      { source: "/work", destination: "/en/stories", permanent: false },
      ...Object.entries(FICHAS).map(([de, a]) => ({ source: `/work/${de}`, destination: `/en/stories/${a}`, permanent: false })),
      { source: "/work/:slug", destination: "/en/stories#all", permanent: false },
      // La pieza de las manos se llama en inglés desde el mismo día.
      { source: "/te-toca", destination: "/galeria/te-toca", permanent: false },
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
      { source: "/prototipos/cuanto-cuesta", destination: "/crm#planes", permanent: false },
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
