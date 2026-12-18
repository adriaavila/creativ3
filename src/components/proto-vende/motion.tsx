"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Lo mínimo de la skill d3motion-pro para este prototipo: el resorte que sigue
// al puntero (semi-implícito de Euler, con sub-pasos de 1/120 s) y dos ganchos
// para arrancar las escenas solo cuando se ven.

export type SpringPreset = { k: number; c: number };
export const FOLLOW: SpringPreset = { k: 900, c: 50 };
export const SETTLE: SpringPreset = { k: 280, c: 22 };

export function stepSpring(s: { x: number; v: number }, target: number, p: SpringPreset, dt: number) {
  const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
  const h = dt / steps;
  for (let i = 0; i < steps; i++) {
    const f = -p.k * (s.x - target) - p.c * s.v;
    s.v += f * h;
    s.x += s.v * h;
  }
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** true desde la primera vez que el elemento entra en pantalla. */
export function useSeen<T extends Element>(margin = "0px 0px -15% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, margin]);
  return [ref, seen] as const;
}

/** Un botón que se deja atraer por el puntero (resorte `follow`) y vuelve con `settle`. */
export function Magnetic({ href, className, children, external }: { href: string; className: string; children: ReactNode; external?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sx = { x: 0, v: 0 };
    const sy = { x: 0, v: 0 };
    let tx = 0;
    let ty = 0;
    let preset = SETTLE;
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      stepSpring(sx, tx, preset, dt);
      stepSpring(sy, ty, preset, dt);
      el.style.transform = `translate3d(${sx.x * 0.35}px, ${sy.x * 0.35}px, 0)`;
      if (label.current) label.current.style.transform = `translate3d(${sx.x * 0.15}px, ${sy.x * 0.15}px, 0)`;
      const rest = Math.abs(sx.x - tx) + Math.abs(sy.x - ty) + Math.abs(sx.v) + Math.abs(sy.v) < 0.05;
      raf = rest ? 0 : requestAnimationFrame(tick);
      if (rest) last = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - (r.left + r.width / 2);
      ty = e.clientY - (r.top + r.height / 2);
      preset = FOLLOW;
      kick();
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      preset = SETTLE;
      kick();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <a ref={ref} href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span ref={label} className="vx-mag-label">
        {children}
      </span>
    </a>
  );
}

/** Un número que rueda dígito por dígito, de izquierda a derecha, con `tabular-nums`. */
export function Odometer({ value, className }: { value: string; className?: string }) {
  return (
    <span className={`vx-odo ${className ?? ""}`} aria-label={value}>
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="vx-odo-col" aria-hidden="true" style={{ ["--d" as string]: ch, ["--i" as string]: i }}>
            <span className="vx-odo-reel">
              {"0123456789".split("").map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
