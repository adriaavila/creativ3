import type { Mk as MkText } from "@/lib/pen-site";

/**
 * Un texto con sus dos versiones: la del modo marketing y la llana. Van las
 * dos en el HTML y el CSS muestra una según `data-mk` en la raíz `.pen`, así
 * el interruptor no espera a React y lo que se lee nunca salta.
 */
export default function Mk({ m }: { m: MkText }) {
  if (m.on === m.off) return <>{m.on}</>;
  return (
    <>
      <span className="mk-on">{m.on}</span>
      <span className="mk-off">{m.off}</span>
    </>
  );
}
