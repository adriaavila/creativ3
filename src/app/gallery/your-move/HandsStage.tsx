"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Manos from "@/components/vitrina/Manos";
import styles from "./exhibition.module.css";

export default function HandsStage({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const [take, setTake] = useState(0);

  useEffect(() => {
    if (take > 0) stage.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [take]);

  return (
    <div className={styles.stage} ref={stage}>
      <Manos key={take} autoClose={false}>{children}</Manos>
      <button className={styles.replay} type="button" onClick={() => setTake(take + 1)}>
        <span aria-hidden="true">↺</span> Replay
      </button>
    </div>
  );
}
