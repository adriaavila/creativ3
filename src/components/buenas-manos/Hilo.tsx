/** El tramo de la línea que pasa detrás de cada captura. Entra y sale por el centro: muchos tramos, una sola línea. */
export default function Hilo({ i }: { i: number }) {
  return (
    <svg className="bm-hilo-linea" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={i % 2 ? "M50 0 C50 26 26 14 26 50 S50 74 50 100" : "M50 0 C50 26 74 14 74 50 S50 74 50 100"} />
    </svg>
  );
}
