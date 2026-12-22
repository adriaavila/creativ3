import { socialLinks } from "@/lib/producto";
import LineIcon from "./LineIcon";

/** Las redes en iconos de línea, como en la portada. Solo las que tienen enlace. */
export default function SocialIcons({ label }: { label: string }) {
  const redes = socialLinks();
  if (!redes.length) return null;
  return (
    <ul className="pd-redes" aria-label={label}>
      {redes.map((r) => (
        <li key={r.net}>
          <a href={r.href} aria-label={r.name} title={r.name} target="_blank" rel="noopener noreferrer me">
            <LineIcon name={r.net} />
          </a>
        </li>
      ))}
    </ul>
  );
}
