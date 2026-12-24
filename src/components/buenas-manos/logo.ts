import { programa } from "./gl";
import { rot3, type Colocacion } from "./mano";

/**
 * El símbolo de allok, plano y blanco como en el sitio: el mismo trazo de `MarkSvg` (radio 24, grosor
 * 12, abierto de 5° a 85°, punto de radio 6 a 45°) con su resplandor. Se dibuja en la GPU para que
 * gire con las manos y para que el punto pueda irse: es la punta del lápiz.
 */
export const LOGO = { radio: 30, punto: [16.97, 16.97] as const, rp: 6 };
const LADO = 150;

const VS = `
in vec2 aPos; uniform mat3 uRot; uniform vec3 uTras; uniform float uEsc; uniform vec3 uCam; uniform vec2 uCentro; out vec2 vL; 
void main(){ vec3 p=uRot*vec3(aPos*uEsc,0.)+uTras; vL=aPos;
  float k=uCam.z/(uCam.z-p.z); vec2 s=(p.xy-uCentro)*k+uCentro; gl_Position=vec4(s.x/uCam.x*2.-1.,1.-s.y/uCam.y*2.,0.,1.); }`;
const FS = `
in vec2 vL; out vec4 o; uniform vec3 uCol; uniform float uLuz; uniform float uAlfa; uniform float uPunto; uniform float uPx;
void main(){
  float r=length(vL); float a=atan(vL.y,vL.x);
  float arco=abs(r-24.)-6.; vec2 p1=vec2(cos(.0873),sin(.0873))*24.; vec2 p2=vec2(cos(1.4835),sin(1.4835))*24.;
  float s=(a>.0873&&a<1.4835)?min(length(vL-p1),length(vL-p2))-6.:arco;
  float m=1.-smoothstep(-uPx,uPx,s); float q=(1.-smoothstep(-uPx,uPx,length(vL-vec2(16.97))-6.))*uPunto;
  float blanco=max(m,q);
  float h=exp(-r*r/2600.)*.42+exp(-r*r/9000.)*.12; h*=smoothstep(150.,90.,r)*uLuz;
  h+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.008*step(.004,h);
  vec3 c=mix(uCol*h,vec3(.965,.97,.98),blanco); o=vec4(c,max(blanco,h*.55))*uAlfa;
}`;

export function crearLogo(gl: WebGL2RenderingContext) {
  const { p, u } = programa(gl, VS, FS);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1].map((v) => v * LADO)), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(p, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  return {
    /** `punto`: 1 si el punto está en su sitio, 0 si ya se fue a dibujar. */
    pintar(c: Colocacion, color: readonly number[], luz: number, vista: { w: number; h: number; f: number; cx: number; cy: number }, dpr: number, alfa: number, punto: number) {
      if (alfa < 0.01) return;
      gl.useProgram(p);
      gl.uniformMatrix3fv(u.uRot!, false, rot3(c.rx, c.ry, c.rz));
      gl.uniform3f(u.uTras!, c.x, c.y, c.z);
      gl.uniform1f(u.uEsc!, c.escala);
      gl.uniform3f(u.uCam!, vista.w, vista.h, vista.f);
      gl.uniform2f(u.uCentro!, vista.cx, vista.cy);
      gl.uniform3f(u.uCol!, color[0]!, color[1]!, color[2]!);
      gl.uniform1f(u.uLuz!, luz);
      gl.uniform1f(u.uAlfa!, alfa);
      gl.uniform1f(u.uPunto!, punto);
      gl.uniform1f(u.uPx!, 0.75 / (c.escala * dpr));
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.bindVertexArray(null);
    },
  };
}
