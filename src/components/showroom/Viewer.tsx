"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { works } from "./works";
import styles from "./showroom.module.css";

const ordinal = (n: number) => String(n).padStart(2, "0");

export default function Viewer() {
  const [index, setIndex] = useState(0);
  const work = works[index];

  useEffect(() => {
    // Return links identify a work so that the next Tab reaches its neighbor.
    const slug = window.location.hash.slice(1);
    if (works.some(item => item.slug === slug)) {
      document.getElementById(slug)?.focus();
    }
  }, []);

  function advance(step: number) {
    setIndex(current => (current + step + works.length) % works.length);
  }

  return (
    <section className={styles.viewer} aria-label="Featured works">
      <div className={styles.frame} data-work={work.image}>
        <Image key={work.image} src={`/showroom/${work.image}.webp`} alt={work.alt}
          fill sizes="(max-width: 1384px) 94vw, 1240px" priority={index === 0} unoptimized />
      </div>
      <div className={styles.caption}>
        <div className={styles.identity} aria-live="polite" aria-atomic="true">
          <p>{work.medium}</p>
          <h2>{work.title}</h2>
        </div>
        <Link className={styles.enter} href={`/gallery/${work.slug}`} aria-label={`Open ${work.title}. ${work.action}`}>
          Open work <ArrowUpRight size={16} />
        </Link>
        <div className={styles.pager}>
          <span>{ordinal(index + 1)} <i>/</i> {ordinal(works.length)}</span>
          <button type="button" aria-label="Previous work" onClick={() => advance(-1)}><ArrowLeft /></button>
          <button type="button" aria-label="Next work" onClick={() => advance(1)}><ArrowRight /></button>
        </div>
      </div>
    </section>
  );
}
