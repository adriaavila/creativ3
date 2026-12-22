"use client";

import { useRef, useState } from "react";

/** El sonido de la sala: suena solo si alguien lo pide. */
export default function Sonido({ pon, quita }: { pon: string; quita: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [suena, setSuena] = useState(false);
  return (
    <>
      <button
        type="button"
        className="gal-sonido"
        aria-pressed={suena}
        onClick={() => {
          const a = audio.current!;
          a.volume = 0.5;
          if (suena) a.pause();
          else a.play().catch(() => setSuena(false));
        }}
      >
        <i aria-hidden="true">
          <b />
          <b />
          <b />
        </i>
        {suena ? quita : pon}
      </button>
      <audio ref={audio} src="/galeria/sala.mp3" loop preload="none" onPlay={() => setSuena(true)} onPause={() => setSuena(false)} />
    </>
  );
}
