import { programa } from "./gl";

/**
 * Líneas con luz: los rayos que salen de las yemas y el trazo del lápiz. Cada tramo es un rectángulo
 * con su núcleo y su resplandor. Se mezclan con MAX, así las uniones no se ven más brillantes.
 */
type RGB = readonly [number, number, number];
export type Tinta = { nucleo: number; ancho: number; halo: number; color: RGB };

const N = 10; // números por vértice

const VS = `
in vec2 aPos; in vec4 aForma; in vec4 aColor; uniform vec2 uCam; out vec4 vF; out vec4 vC;
void main(){ vF=aForma; vC=aColor; gl_Position=vec4(aPos.x/uCam.x*2.-1.,1.-aPos.y/uCam.y*2.,0.,1.); }`;
const FS = `
in vec4 vF; in vec4 vC; out vec4 o; uniform vec3 uAcento; uniform float uPx;
void main(){
  float d=length(vF.xy)*vF.z; float n=1.-smoothstep(vF.w-uPx,vF.w+uPx,d);
  float h=vC.a*exp(-d*d/(vF.z*vF.z*.13))*step(length(vF.xy),1.);
  vec3 c=max(vC.rgb*n,uAcento*h); o=vec4(c,max(c.r,max(c.g,c.b)));
}`;

export function crearCinta(gl: WebGL2RenderingContext, max = 1600) {
  const { p, u } = programa(gl, VS, FS);
  const datos = new Float32Array(max * 6 * N);
  const vao = gl.createVertexArray();
  const buf = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, datos.byteLength, gl.DYNAMIC_DRAW);
  for (const [nombre, n, desde] of [["aPos", 2, 0], ["aForma", 4, 2], ["aColor", 4, 6]] as const) {
    const loc = gl.getAttribLocation(p, nombre);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, n, gl.FLOAT, false, N * 4, desde * 4);
  }
  gl.bindVertexArray(null);
  let k = 0;

  const vertice = (x: number, y: number, lado: number, largo: number, t: Tinta, f: number) => {
    datos[k++] = x;
    datos[k++] = y;
    datos[k++] = lado;
    datos[k++] = largo;
    datos[k++] = t.ancho;
    datos[k++] = t.nucleo;
    datos[k++] = t.color[0] * f;
    datos[k++] = t.color[1] * f;
    datos[k++] = t.color[2] * f;
    datos[k++] = t.halo * f;
  };
  return {
    /** Un tramo recto. `f` lo atenúa entero. */
    tramo(ax: number, ay: number, bx: number, by: number, t: Tinta, f = 1) {
      if (k + 6 * N > datos.length || f < 0.01) return;
      const l = Math.hypot(bx - ax, by - ay) || 1;
      const [dx, dy] = [(bx - ax) / l, (by - ay) / l];
      const [ex, ey] = [dx * t.nucleo * 0.8, dy * t.nucleo * 0.8];
      const [nx, ny] = [-dy * t.ancho, dx * t.ancho];
      const v = (s: number, fin: boolean) => vertice((fin ? bx + ex : ax - ex) + nx * s, (fin ? by + ey : ay - ey) + ny * s, s, 0, t, f);
      v(-1, false); v(1, false); v(1, true); v(-1, false); v(1, true); v(-1, true);
    },
    punto(x: number, y: number, t: Tinta, f = 1) {
      if (k + 6 * N > datos.length || f < 0.01) return;
      const v = (a: number, b: number) => vertice(x + a * t.ancho, y + b * t.ancho, a, b, t, f);
      v(-1, -1); v(1, -1); v(1, 1); v(-1, -1); v(1, 1); v(-1, 1);
    },
    pintar(w: number, h: number, dpr: number, acento: RGB) {
      if (!k) return;
      gl.useProgram(p);
      gl.blendEquation(gl.MAX);
      gl.uniform2f(u.uCam!, w, h);
      gl.uniform1f(u.uPx!, 0.75 / dpr);
      gl.uniform3f(u.uAcento!, acento[0], acento[1], acento[2]);
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, datos, 0, k);
      gl.drawArrays(gl.TRIANGLES, 0, k / N);
      gl.bindVertexArray(null);
      gl.blendEquation(gl.FUNC_ADD);
      k = 0;
    },
  };
}
export type Cinta = ReturnType<typeof crearCinta>;

type P = readonly [number, number];
/** El mismo rayo de la portada anterior: el punto medio se corre a un lado, tres veces. */
export function rayo(a: P, b: P, amplitud: number, azar = Math.random): P[] {
  let pts: P[] = [a, b];
  for (let n = 0; n < 3; n++) {
    const sig: P[] = [pts[0]!];
    for (let i = 0; i < pts.length - 1; i++) {
      const [p, q] = [pts[i]!, pts[i + 1]!];
      const d = (azar() - 0.5) * amplitud;
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      sig.push([(p[0] + q[0]) / 2 - ((q[1] - p[1]) / l) * d, (p[1] + q[1]) / 2 + ((q[0] - p[0]) / l) * d], q);
    }
    pts = sig;
    amplitud *= 0.55;
  }
  return pts;
}
