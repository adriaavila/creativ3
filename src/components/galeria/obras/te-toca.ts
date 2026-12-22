import { acerca, type Montar } from "../lienzo";

/** Te toca: una mano de piel y otra de metal, a un dedo de encontrarse. Falta quien las junte. */
const FOTO = { w: 1280, h: 600 };
/** La yema de cada índice, dentro de su foto. */
const YEMA = { humana: [1181, 152], maquina: [89, 147] } as const;
const SEPARA = 330;

export const teToca: Montar = (pen, { quieto, avisa }) => {
  const foto = (cual: string) => {
    const i = new Image();
    i.onload = avisa;
    i.src = `/hero/mano-${cual}${pen.canvas.clientWidth * Math.min(devicePixelRatio, 2) < 1000 ? "-768" : ""}.webp`;
    return i;
  };
  const [humana, maquina] = [foto("humana"), foto("maquina")];
  // El trazo del logo, con su centro en el origen.
  const arco = new Path2D("M23.909 2.092A24 24 0 1 0 2.092 23.909");
  let [w, h, k] = [1, 1, 0.5];
  let [junta, quiere, lazo, mx, my, qx, qy, t, suelta] = [0, 0, 0, 0, 0, 0, 0, 0, 0];

  const rayo = (de: number, a: number, y0: number, y1: number) => {
    pen.beginPath();
    pen.moveTo(de, y0);
    for (let i = 1; i < 7; i++) pen.lineTo(de + ((a - de) * i) / 7, y0 + ((y1 - y0) * i) / 7 + (Math.random() - 0.5) * 52);
    pen.lineTo(a, y1);
    pen.stroke();
  };
  const pinta = () => {
    pen.fillStyle = "#0b0d0e";
    pen.fillRect(0, 0, w, h);
    pen.save();
    pen.translate(w / 2, h * 0.42);
    pen.scale(k, k);
    const respira = quieto ? 0 : Math.sin(t * 1.1) * 12 * (1 - junta);
    const medio = (SEPARA / 2) * (1 - junta) + 5 + respira;
    const sube = 26 * (1 - junta);
    const luz = pen.createRadialGradient(0, 0, 0, 0, 0, 620);
    luz.addColorStop(0, `rgba(77,116,255,${0.12 + 0.6 * lazo})`);
    luz.addColorStop(0.3, `rgba(31,75,255,${0.06 + 0.26 * lazo})`);
    luz.addColorStop(1, "rgba(31,75,255,0)");
    pen.fillStyle = luz;
    pen.fillRect(-620, -620, 1240, 1240);
    const mano = (i: HTMLImageElement, yema: readonly [number, number], lado: 1 | -1) => {
      if (!i.naturalWidth) return;
      pen.drawImage(i, medio * lado - yema[0] + mx * 26 * lado, -sube * lado - yema[1] + my * 18, FOTO.w, FOTO.h);
    };
    mano(humana, YEMA.humana, -1);
    mano(maquina, YEMA.maquina, 1);
    if (junta > 0.12 && junta < 0.985 && quiere) {
      pen.lineJoin = "round";
      pen.strokeStyle = "rgba(77,116,255,.5)";
      pen.lineWidth = 9;
      rayo(-medio, medio, sube, -sube);
      pen.strokeStyle = "#e6ecff";
      pen.lineWidth = 2.6;
      rayo(-medio, medio, sube, -sube);
    }
    // Donde se tocan se cierra el logo de allok: la línea da la vuelta y el punto la completa.
    if (lazo > 0.01) {
      pen.scale(4.6, 4.6);
      pen.lineCap = "round";
      pen.strokeStyle = "#fff";
      pen.lineWidth = 5.5;
      pen.setLineDash([114 * lazo, 400]);
      pen.stroke(arco);
      pen.setLineDash([]);
      pen.fillStyle = "#4d74ff";
      pen.beginPath();
      pen.arc(16.971, 16.971, 4.4 * Math.min(1, lazo * 1.4), 0, 7);
      pen.fill();
    }
    pen.restore();
  };
  return {
    mide(a, b) {
      [w, h] = [a, b];
      k = Math.max(w / 2350, Math.min(h / 1100, w / 1300));
    },
    cuadro(dt) {
      t += dt;
      if (suelta > 0 && (suelta -= dt) <= 0) quiere = 0;
      junta = quieto ? quiere : acerca(junta, quiere, dt, quiere ? 4.2 : 3);
      const cierra = junta > 0.94 ? 1 : 0;
      lazo = quieto ? quiere : acerca(lazo, cierra, dt, cierra ? 4 : 12);
      [mx, my] = [acerca(mx, qx, dt, 4), acerca(my, qy, dt, 4)];
      pinta();
      return !quieto;
    },
    toca(p) {
      if (!quieto && p.fase !== "sale") [qx, qy] = [p.x - 0.5, p.y - 0.5];
      if (p.fase === "baja") [quiere, suelta] = [1, 0];
      // Un toque corto también alcanza a verlas juntas.
      if (p.fase === "sube" && quiere) suelta = 1.6;
    },
    tecla(k) {
      if (k !== " " && k !== "Enter") return false;
      [quiere, suelta] = [1, 2.2];
      return true;
    },
  };
};
