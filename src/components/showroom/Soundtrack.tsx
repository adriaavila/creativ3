"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./showroom.module.css";

const title = "Between Works";

export default function Soundtrack() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const track = audio.current;
    const pause = () => track?.pause();
    window.addEventListener("pagehide", pause);
    return () => {
      window.removeEventListener("pagehide", pause);
      pause();
    };
  }, []);

  async function toggle() {
    const track = audio.current;
    if (!track) return;
    if (!track.paused) {
      track.pause();
      return;
    }
    setFailed(false);
    if (track.error) track.load();
    try {
      await track.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
    }
  }

  return (
    <div className={styles.soundtrack}>
      <audio ref={audio} src="/showroom/between-works.mp3" preload="none" loop
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true); }} />
      <button type="button" className={styles.soundControl} data-playing={playing} onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} ${title}`}>
        <span className={styles.soundIcon} aria-hidden="true">
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </span>
        <span>
          <strong>{title}</strong>
          <small>{playing ? "Pause ambient audio" : "Play ambient audio"}</small>
        </span>
      </button>
      {failed && <p role="status" className={styles.soundError}>Audio unavailable. Try again.</p>}
    </div>
  );
}
