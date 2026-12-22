import { atributo, imagen, programa, textura } from "./gl";

/**
 * Una mano fotografiada con esqueleto. La foto está partida en capas (cada dedo, la base y el
 * pulgar), cada capa es una malla con pesos y la GPU la dobla. El volumen sale de un mapa de
 * profundidad y las normales dejan que la pantalla del celular la ilumine.
 */
type Datos = {
  w: number;
  h: number;
  tip: [number, number];
  huesos: [string, number, number, number][];
  capas: [string, number, number][];
  pos: number[];
  uv: number[];
  peso: number[];
  hueso: number[];
  tri: number[];
};

export type Angulos = Record<string, number>;
export type Colocacion = { x: number; y: number; z: number; escala: number; rz: number; ry: number; rx: number };
export type Luz = { centro: [number, number, number]; normal: [number, number, number]; medio: [number, number]; color: [number, number, number]; fuerza: number; base: number };

const VS = `
in vec3 aPos; in vec2 aUv; in vec4 aPeso; in uvec4 aHueso;
uniform mat3 uHueso[16]; uniform vec2 uTip; uniform mat3 uRot; uniform vec3 uTras; uniform float uEsc; uniform vec2 uAtlas; uniform vec3 uCam; uniform vec2 uCentro;
out vec2 vUv; out vec3 vP; out mat2 vGiro;
void main(){
  vec3 h=vec3(aPos.xy*.25,1.);
  mat3 m=uHueso[aHueso.x]*aPeso.x+uHueso[aHueso.y]*aPeso.y+uHueso[aHueso.z]*aPeso.z+uHueso[aHueso.w]*aPeso.w;
  vec2 q=(m*h).xy-uTip;
  vec3 p=uRot*(vec3(q,(aPos.z*.01-.5)*84.)*uEsc)+uTras;
  vP=p; vUv=aUv/uAtlas; vGiro=mat2(m);
  float k=uCam.z/(uCam.z-p.z);
  vec2 s=(p.xy-uCentro)*k+uCentro;
  gl_Position=vec4(s.x/uCam.x*2.-1.,1.-s.y/uCam.y*2.,0.,1.);
}`;

const FS = `
in vec2 vUv; in vec3 vP; in mat2 vGiro; out vec4 o;
uniform sampler2D uFoto; uniform sampler2D uNor; uniform mat3 uRot;
uniform vec3 uLc; uniform vec3 uLn; uniform vec2 uLm; uniform vec3 uLcol; uniform float uLf; uniform float uBase; uniform float uAlfa; uniform float uMetal;
void main(){
  vec4 t=texture(uFoto,vUv,-.55); if(t.a<.004) discard;
  vec3 c=t.rgb/t.a; // la foto va guardada en raíz: así las sombras no se pierden al comprimir
  vec2 g=texture(uNor,vUv).rg*2.-1.; g=vGiro*g;
  vec3 N=uRot*normalize(vec3(g,sqrt(max(.02,1.-dot(g,g)))));
  // punto más cercano de la pantalla: la luz es un rectángulo, no un foco
  vec3 u=vec3(1.,0.,0.); vec3 w=normalize(cross(uLn,u));
  vec3 d=vP-uLc; vec3 q=uLc+u*clamp(dot(d,u),-uLm.x,uLm.x)+w*clamp(dot(d,w),-uLm.y,uLm.y)+uLn*26.;
  vec3 L=q-vP; float r=length(L); L/=max(r,1.);
  float sale=.38+.62*smoothstep(-.35,.8,dot(uLn,normalize(vP-uLc+uLn*70.)));
  float cae=1./(1.+pow(r/120.,1.7));
  float lam=max(0.,dot(N,L)*.72+.28);
  vec3 foto=c*c;
  // la luz del estudio cae de arriba y a la izquierda: marca nudillos y tendones, gire como gire la mano
  float k=dot(N,normalize(vec3(-.22,-.78,.58)));
  vec3 col=foto*uBase*(.80+.42*smoothstep(-.1,.95,k));
  col+=foto*vec3(1.,.97,.93)*pow(max(0.,k),22.)*mix(.22,.55,uMetal)*uBase;
  vec3 alb=mix(foto*1.25+c*.10,vec3(dot(foto,vec3(.33)))*1.5+.03,uMetal);
  col+=alb*uLcol*(lam*cae*sale*uLf);
  vec3 H=normalize(L+vec3(0.,0.,1.));
  col+=uLcol*pow(max(0.,dot(N,H)),mix(26.,70.,uMetal))*cae*sale*uLf*mix(.07,.6,uMetal);
  float a=t.a*uAlfa; o=vec4(col*a,a);
}`;

type M3 = [number, number, number, number, number, number, number, number, number];
/** Afín 2D (a b c d tx ty) guardada por columnas. */
type Afin = [number, number, number, number, number, number];
const mul = (m: Afin, n: Afin): Afin => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];
const gira = (a: number, x: number, y: number): Afin => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [c, s, -s, c, x - c * x + s * y, y - s * x - c * y];
};

export function rot3(rx: number, ry: number, rz: number): M3 {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];
  // Ry * Rx * Rz, por columnas
  return [cy * cz + sy * sx * sz, cx * sz, -sy * cz + cy * sx * sz, -cy * sz + sy * sx * cz, cx * cz, sy * sz + cy * sx * cz, sy * cx, -sx, cy * cx];
}

export async function crearMano(gl: WebGL2RenderingContext, base: string, metal: number) {
  const [d, foto, nor] = await Promise.all([
    fetch(`${base}.json`).then((r) => (r.ok ? (r.json() as Promise<Datos>) : Promise.reject(new Error(`${base}: ${r.status}`)))),
    imagen(`${base}-1x.webp`),
    imagen(`${base}-n.webp`),
  ]);
  const { p, u } = programa(gl, VS, FS);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  atributo(gl, p, "aPos", new Int16Array(d.pos), 3, gl.SHORT);
  atributo(gl, p, "aUv", new Int16Array(d.uv), 2, gl.SHORT);
  atributo(gl, p, "aPeso", new Uint8Array(d.peso), 4, gl.UNSIGNED_BYTE, true);
  const loc = gl.getAttribLocation(p, "aHueso");
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(d.hueso), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribIPointer(loc, 4, gl.UNSIGNED_BYTE, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(d.tri), gl.STATIC_DRAW);
  gl.bindVertexArray(null);
  let tFoto = textura(gl, foto);
  const tNor = textura(gl, nor, false);

  const mats: Afin[] = [[1, 0, 0, 1, 0, 0]];
  const plano = new Float32Array(16 * 9);
  const ultimo = d.huesos.reduce((k, h, i) => (h[0].startsWith("base") ? i + 1 : k), 0);

  return {
    /** Cambia la foto por la del doble de tamaño. Se pide cuando la mano ya se está moviendo. */
    async afinar() {
      const grande = await imagen(`${base}-2x.webp`);
      if (gl.isContextLost()) return;
      gl.deleteTexture(tFoto);
      tFoto = textura(gl, grande);
    },
    pintar(ang: Angulos, c: Colocacion, l: Luz, vista: { w: number; h: number; f: number; cx: number; cy: number }, alfa = 1) {
      d.huesos.forEach(([n, padre, x, y], i) => {
        mats[i + 1] = mul(mats[padre]!, gira(ang[n] ?? 0, x, y));
      });
      mats.forEach((m, i) => plano.set([m[0], m[1], 0, m[2], m[3], 0, m[4], m[5], 1], i * 9));
      const m = mats[ultimo]!;
      // La yema del índice manda: se dobla el dedo y la mano se acomoda detrás, sin soltar el celular.
      const tx = m[0] * d.tip[0] + m[2] * d.tip[1] + m[4];
      const ty = m[1] * d.tip[0] + m[3] * d.tip[1] + m[5];
      gl.useProgram(p);
      gl.uniformMatrix3fv(u.uHueso!, false, plano);
      gl.uniform2f(u.uTip!, tx, ty);
      gl.uniformMatrix3fv(u.uRot!, false, rot3(c.rx, c.ry, c.rz));
      gl.uniform3f(u.uTras!, c.x, c.y, c.z);
      gl.uniform1f(u.uEsc!, c.escala);
      gl.uniform2f(u.uAtlas!, d.w, d.h);
      gl.uniform3f(u.uCam!, vista.w, vista.h, vista.f);
      gl.uniform2f(u.uCentro!, vista.cx, vista.cy);
      gl.uniform3fv(u.uLc!, l.centro);
      gl.uniform3fv(u.uLn!, l.normal);
      gl.uniform2fv(u.uLm!, l.medio);
      gl.uniform3fv(u.uLcol!, l.color);
      gl.uniform1f(u.uLf!, l.fuerza);
      gl.uniform1f(u.uBase!, l.base);
      gl.uniform1f(u.uAlfa!, alfa);
      gl.uniform1f(u.uMetal!, metal);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tFoto);
      gl.uniform1i(u.uFoto!, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tNor);
      gl.uniform1i(u.uNor!, 1);
      gl.bindVertexArray(vao);
      gl.drawElements(gl.TRIANGLES, d.tri.length, gl.UNSIGNED_SHORT, 0);
      gl.bindVertexArray(null);
    },
  };
}
export type Mano = Awaited<ReturnType<typeof crearMano>>;
