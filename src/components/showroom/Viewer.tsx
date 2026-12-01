"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { works } from "./works";
import s from "./showroom.module.css";

const ordinal = (n: number) => String(n).padStart(2, "0");

export default function Viewer() {
  const [index, setIndex] = useState(0);
  const work = works[index];
  useEffect(() => {
    // The return link identifies the exact work. Put the next Tab before its neighbor.
    const slug = window.location.hash.slice(1);
    if (works.some(work => work.slug === slug)) {
      document.getElementById(slug)?.focus();
    }
  }, []);
  function advance(step: number) {
    setIndex(current => (current + step + works.length) % works.length);
  }
  return (
    <section className={s.viewer} aria-label="Featured works">
      <Link data-work={work.image} className={s.frame} href={`/gallery/${work.slug}`} aria-label={`Open ${work.title}. ${work.action}`}>
        <Image key={work.image} src={`/showroom/${work.image}.webp`} alt={work.alt}
          fill sizes="100vw" priority={index === 0} unoptimized />
        <span className={s.enter}>Open piece <ArrowUpRight size={18} /></span>
      </Link>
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
