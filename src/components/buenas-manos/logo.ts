import { atributo, programa } from "./gl";
import { rot3, type Colocacion } from "./mano";

/**
 * El símbolo de allok como objeto: el mismo trazo de `MarkSvg` (radio 24, grosor 12, abierto de 5° a
 * 85°, punto a 45°) inflado a tubo. El aro es loza clara; el punto está encendido con el color de
 * la marca y es la luz que cae sobre las yemas.
 */
const U = 50 / 30; // unidades del dibujo a milímetros: el aro mide 100 mm de lado a lado
export const LOGO = { medio: 50, punto: [16.97 * U, 16.97 * U] as const, rp: 6 * U };

const VS = `
in vec3 aPos; in vec3 aNor; in float aPunto; uniform mat3 uRot; uniform vec3 uTras; uniform float uEsc; uniform vec3 uCam; uniform vec2 uCentro;
out vec3 vN; out vec3 vP; out float vPunto; out vec3 vL;
void main(){ vec3 p=uRot*(aPos*uEsc)+uTras; vN=uRot*aNor; vP=p; vL=aPos; vPunto=aPunto;
  float k=uCam.z/(uCam.z-p.z); vec2 s=(p.xy-uCentro)*k+uCentro;
  gl_Position=vec4(s.x/uCam.x*2.-1.,1.-s.y/uCam.y*2.,-p.z*.0004,1.); }`;

const FS = `
in vec3 vN; in vec3 vP; in vec3 vL; in float vPunto; out vec4 o;
uniform vec3 uCol; uniform float uLuz; uniform vec2 uCentro; uniform float uAlfa; uniform vec2 uPunto;
void main(){
  vec3 N=normalize(vN); vec3 V=normalize(vec3((uCentro-vP.xy)*.35,1400.-vP.z)); vec3 R=reflect(-V,N);
  float f=pow(1.-max(0.,dot(N,V)),3.);
  // el mismo estudio del celular: una ventana grande arriba, otra fina abajo
  float v1=smoothstep(.34,.0,abs(R.y+.62-R.x*.25))*smoothstep(-.3,.5,R.z+.4);
  float v2=smoothstep(.09,.0,abs(R.y-.5+R.x*.2));
  vec3 c;
  if(vPunto>.5){
    float d=max(0.,dot(N,V)); c=uCol*(.35+.95*uLuz)*(.72+.5*d)+vec3(1.)*(v1*.22+pow(d,14.)*.22*uLuz);
  } else {
    float l=max(0.,dot(N,normalize(vec3(-.35,-.75,.6)))); float s=.5-.5*N.y;
    c=vec3(.93,.94,.93)*(.10+.62*l+.16*s)+vec3(1.)*(v1*.42+v2*.16)+vec3(.8,.88,1.)*f*.16;
    vec2 q=uPunto-vL.xy; float r=length(q); // el punto alumbra el aro por dentro
    c+=uCol*uLuz*(1.5/(1.+r*r*.0032))*max(0.,dot(normalize(vec3(q,6.)),normalize(vec3(vL.xy-normalize(vL.xy)*40.,vL.z))));
  }
  o=vec4(min(c,vec3(1.))*uAlfa,uAlfa);
}`;

function geometria() {
  const pos: number[] = [];
  const nor: number[] = [];
  const pun: number[] = [];
  const [R, r] = [24 * U, 6 * U];
  const cara = (q: number[][], e: number) => {
    for (const i of [0, 1, 2, 0, 2, 3]) {
      pos.push(...q[i]!.slice(0, 3));
      nor.push(...q[i]!.slice(3));
      pun.push(e);
    }
  };
  const [de, a, N, M] = [(85 * Math.PI) / 180, (365 * Math.PI) / 180, 120, 28];
  const tubo = (i: number, j: number) => {
    const t = de + ((a - de) * i) / N;
    const s = (j / M) * Math.PI * 2;
    const n = [Math.cos(t) * Math.cos(s), Math.sin(t) * Math.cos(s), Math.sin(s)];
    return [Math.cos(t) * R + n[0]! * r, Math.sin(t) * R + n[1]! * r, n[2]! * r, ...n];
  };
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) cara([tubo(i, j), tubo(i + 1, j), tubo(i + 1, j + 1), tubo(i, j + 1)], 0);
  const bola = (x: number, y: number, e: number) => {
    const p = (i: number, j: number) => {
      const [t, s] = [(i / 20) * Math.PI, (j / 32) * Math.PI * 2];
      const n = [Math.sin(t) * Math.cos(s), Math.sin(t) * Math.sin(s), Math.cos(t)];
      return [x + n[0]! * r, y + n[1]! * r, n[2]! * r, ...n];
    };
    for (let i = 0; i < 20; i++) for (let j = 0; j < 32; j++) cara([p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)], e);
  };
  bola(Math.cos(de) * R, Math.sin(de) * R, 0);
  bola(Math.cos(a) * R, Math.sin(a) * R, 0);
  bola(LOGO.punto[0], LOGO.punto[1], 1);
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), pun: new Float32Array(pun), n: pun.length };
}

export function crearLogo(gl: WebGL2RenderingContext) {
  const { p, u } = programa(gl, VS, FS);
  const g = geometria();
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  atributo(gl, p, "aPos", g.pos, 3, gl.FLOAT);
  atributo(gl, p, "aNor", g.nor, 3, gl.FLOAT);
  atributo(gl, p, "aPunto", g.pun, 1, gl.FLOAT);
  gl.bindVertexArray(null);
  return {
    pintar(c: Colocacion, color: number[], luz: number, vista: { w: number; h: number; f: number; cx: number; cy: number }, alfa = 1) {
      gl.useProgram(p);
      gl.enable(gl.DEPTH_TEST);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix3fv(u.uRot!, false, rot3(c.rx, c.ry, c.rz));
      gl.uniform3f(u.uTras!, c.x, c.y, c.z);
      gl.uniform1f(u.uEsc!, c.escala);
      gl.uniform3f(u.uCam!, vista.w, vista.h, vista.f);
      gl.uniform2f(u.uCentro!, vista.cx, vista.cy);
      gl.uniform2f(u.uPunto!, LOGO.punto[0], LOGO.punto[1]);
      gl.uniform3fv(u.uCol!, color);
      gl.uniform1f(u.uLuz!, luz);
      gl.uniform1f(u.uAlfa!, alfa);
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLES, 0, g.n);
      gl.bindVertexArray(null);
      gl.disable(gl.DEPTH_TEST);
    },
  };
}
