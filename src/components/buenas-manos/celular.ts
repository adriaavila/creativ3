import { atributo, imagen, programa, textura } from "./gl";
import { rot3, type Colocacion } from "./mano";

/** El celular: una caja redondeada con pantalla, marco de metal y una espalda donde va el sticker. */
export const CEL = { w: 71.6, h: 147.6, d: 8, r: 11 };

const VS = `
in vec3 aPos; in vec3 aNor; uniform mat3 uRot; uniform vec3 uTras; uniform float uEsc; uniform vec3 uCam; uniform vec2 uCentro;
out vec3 vN; out vec3 vP; out vec2 vL; out float vCara;
void main(){ vec3 p=uRot*(aPos*uEsc)+uTras; vN=uRot*aNor; vP=p; vL=aPos.xy; vCara=aNor.z;
  float k=uCam.z/(uCam.z-p.z); vec2 s=(p.xy-uCentro)*k+uCentro;
  gl_Position=vec4(s.x/uCam.x*2.-1.,1.-s.y/uCam.y*2.,-p.z*.0004,1.); }`;

const FS = `
in vec3 vN; in vec3 vP; in vec2 vL; in float vCara; out vec4 o;
uniform sampler2D uTex; uniform sampler2D uEspalda; uniform vec3 uCol; uniform float uEnc; uniform vec2 uMedio; uniform float uAlfa; uniform vec2 uCentro;
float caja(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
void main(){
  vec3 N=normalize(vN); vec3 V=normalize(vec3((uCentro-vP.xy)*.35,1400.-vP.z)); vec3 R=reflect(-V,N);
  // un estudio imaginado: dos ventanas largas de luz
  float v1=smoothstep(.16,.0,abs(R.y+.62-R.x*.25))*smoothstep(-.2,.5,R.z+.4);
  float v2=smoothstep(.07,.0,abs(R.y-.45+R.x*.2));
  vec3 c;
  if(vCara>.5){
    float s=caja(vL,uMedio-vec2(2.6),8.6); float aa=max(fwidth(s),.02); // en el eje el borde es simétrico y fwidth da 0
    vec2 uv=(vL+uMedio-vec2(2.6))/(2.*(uMedio-vec2(2.6)));
    vec3 p=texture(uTex,uv).rgb*uEnc;
    c=mix(p,vec3(.012,.013,.016),smoothstep(-aa,aa,s));
    float isla=caja(vL-vec2(0.,-uMedio.y+8.4),vec2(9.6,2.5),2.5); c=mix(vec3(.004),c,smoothstep(-aa,aa,isla));
    float f=pow(1.-max(0.,dot(N,V)),4.); c+=vec3(.85,.92,1.)*(v1*.16+v2*.05)*(.35+f*3.)+f*.12;
  } else if(vCara<-.5){
    vec2 uv=(vec2(-vL.x,vL.y)+uMedio)/(2.*uMedio); uv.x=1.-uv.x; uv=vec2(vL.x/(2.*uMedio.x)+.5,.5-vL.y/(2.*uMedio.y));
    vec4 t=texture(uEspalda,uv); float l=max(0.,dot(N,normalize(vec3(-.35,-.6,.9))));
    c=t.rgb*(.34+.8*l)+(v1*.12+v2*.04);
  } else {
    float l=max(0.,dot(N,normalize(vec3(-.2,-.8,.5)))); c=vec3(.16,.17,.19)*(.35+l*1.4)+vec3(.9,.95,1.)*(v1*.7+v2*.35)+uCol*.10*uEnc;
  }
  o=vec4(c*uAlfa,uAlfa);
}`;

function geometria() {
  const { w, h, d, r } = CEL;
  const borde: [number, number, number, number][] = [];
  for (let e = 0; e < 4; e++)
    for (let i = 0; i <= 10; i++) {
      const a = (e + i / 10) * (Math.PI / 2);
      const [c, s] = [Math.cos(a), Math.sin(a)];
      const cx = (e === 0 || e === 3 ? 1 : -1) * (w / 2 - r);
      const cy = (e < 2 ? 1 : -1) * (h / 2 - r);
      borde.push([cx + c * r, cy + s * r, c, s]);
    }
  const pos: number[] = [];
  const nor: number[] = [];
  const n = borde.length;
  const v = (p: number[], q: number[]) => (pos.push(...p), nor.push(...q));
  const cha = 1.3; // el canto matado: ahí se ve el brillo del metal
  const anillo: [number, number][] = [[-d / 2, cha], [-d / 2 + cha, 0], [d / 2 - cha, 0], [d / 2, cha]];
  for (let i = 0; i < n; i++) {
    const a = borde[i]!;
    const b = borde[(i + 1) % n]!;
    const m = (q: typeof a, e: number, z: number) => [q[0] - q[2] * e, q[1] - q[3] * e, z];
    v([0, 0, d / 2], [0, 0, 1]); v(m(a, cha, d / 2), [0, 0, 1]); v(m(b, cha, d / 2), [0, 0, 1]);
    v([0, 0, -d / 2], [0, 0, -1]); v(m(b, cha, -d / 2), [0, 0, -1]); v(m(a, cha, -d / 2), [0, 0, -1]);
    for (let k = 0; k < 3; k++) {
      const [z0, e0] = anillo[k]!;
      const [z1, e1] = anillo[k + 1]!;
      const nz = k === 0 ? -0.49 : k === 2 ? 0.49 : 0;
      const l = Math.hypot(1, nz);
      const na = [a[2] / l, a[3] / l, nz / l];
      const nb = [b[2] / l, b[3] / l, nz / l];
      v(m(a, e0, z0), na); v(m(b, e0, z0), nb); v(m(b, e1, z1), nb);
      v(m(a, e0, z0), na); v(m(b, e1, z1), nb); v(m(a, e1, z1), na);
    }
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), n: pos.length / 3 };
}

export async function crearCelular(gl: WebGL2RenderingContext, pantallas: string[], espalda: string) {
  const { p, u } = programa(gl, VS, FS);
  const g = geometria();
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  atributo(gl, p, "aPos", g.pos, 3, gl.FLOAT);
  atributo(gl, p, "aNor", g.nor, 3, gl.FLOAT);
  gl.bindVertexArray(null);
  const tex: (WebGLTexture | null)[] = pantallas.map(() => null);
  let vivo = true;
  const [primera, atras] = await Promise.all([imagen(pantallas[0]!), imagen(espalda)]);
  tex[0] = textura(gl, primera, false);
  const tEsp = textura(gl, atras, false);
  // Las demás pantallas se piden cuando la escena ya arrancó, para no quitarle red a las manos.
  const pedirResto = () => Promise.all(
    pantallas.slice(1).map(async (s, i) => {
      const im = await imagen(s);
      if (vivo) tex[i + 1] = textura(gl, im, false);
    }),
  ).catch(() => undefined);
  return {
    pedirResto,
    soltar: () => void (vivo = false),
    pintar(c: Colocacion, i: number, color: number[], encendida: number, vista: { w: number; h: number; f: number; cx: number; cy: number }, alfa = 1) {
      gl.useProgram(p);
      gl.enable(gl.DEPTH_TEST);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix3fv(u.uRot!, false, rot3(c.rx, c.ry, c.rz));
      gl.uniform3f(u.uTras!, c.x, c.y, c.z);
      gl.uniform1f(u.uEsc!, c.escala);
      gl.uniform3f(u.uCam!, vista.w, vista.h, vista.f);
      gl.uniform2f(u.uCentro!, vista.cx, vista.cy);
      gl.uniform3fv(u.uCol!, color);
      gl.uniform1f(u.uEnc!, encendida);
      gl.uniform2f(u.uMedio!, CEL.w / 2, CEL.h / 2);
      gl.uniform1f(u.uAlfa!, alfa);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex[i] ?? tex[0]!);
      gl.uniform1i(u.uTex!, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tEsp);
      gl.uniform1i(u.uEspalda!, 1);
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLES, 0, g.n);
      gl.bindVertexArray(null);
      gl.disable(gl.DEPTH_TEST);
    },
  };
}
