"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { works } from "./works";
import s from "./showroom.module.css";

const ordinal = (n: number) => String(n).padStart(2, "0");

export default function Viewer() {
  const [index, setIndex] = useState(0);
  const work = works[index];
  useEffect(() => {
    // Keep project sheets shared from the former homepage reachable.
    const openStudioSheet = () => {
      if (location.hash.startsWith("#pieza=")) location.replace("/trabajo" + location.hash);
    };
    openStudioSheet();
    window.addEventListener("hashchange", openStudioSheet);
    return () => window.removeEventListener("hashchange", openStudioSheet);
  }, []);
  function advance(step: number) {
    setIndex(current => (current + step + works.length) % works.length);
  }
  return (
    <section className={s.viewer} aria-label="Featured works">
      <a data-work={work.image} className={s.frame} href={work.href} aria-label={`Open ${work.title}. ${work.action}`}>
        <Image key={work.image} src={`/showroom/${work.image}.webp`} alt={work.alt}
          fill sizes="100vw" priority={index === 0} unoptimized />
        <span className={s.enter}>Open piece <ArrowUpRight size={18} /></span>
      </a>
      <div className={s.caption}>
        <div className={s.identity} aria-live="polite" aria-atomic="true">
          <h2>{work.title}</h2>
          <p>{work.medium}<span>{work.action}</span></p>
        </div>
        <div className={s.pager}>
          <span>{ordinal(index + 1)} <i>/</i> {ordinal(works.length)}</span>
          <button aria-label="Previous work" onClick={() => advance(-1)}><ArrowLeft /></button>
          <button aria-label="Next work" onClick={() => advance(1)}><ArrowRight /></button>
        </div>
      </div>
    </section>
  );
}
