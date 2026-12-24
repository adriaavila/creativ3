import Image from "next/image";

/** Las manos con el símbolo, en foto: lo que se ve sin WebGL, con ahorro de datos o con movimiento reducido. */
export default function ManosQuietas() {
  return (
    <>
      <Image className="bm-quieta bm-ancha" src="/hero/manos/quieta-ancha.webp" alt="" width={1920} height={1147} sizes="100vw" />
      <Image className="bm-quieta bm-alta" src="/hero/manos/quieta-alta.webp" alt="" width={780} height={1560} sizes="100vw" />
    </>
  );
}
