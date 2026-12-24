import { REDES } from "@/lib/buenas-manos-cliente";
import Icono from "./Iconos";

/** Las redes, solo en iconos de línea. El nombre queda para quien navega sin ver. */
export default function Redes() {
  return (
    <ul className="bm-redes">
      {REDES.map((r) => (
        <li key={r.nombre}>
          <a href={r.href} aria-label={r.nombre} title={r.nombre} {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer me" } : {})}>
            <Icono nombre={r.icono} />
          </a>
        </li>
      ))}
    </ul>
  );
}
