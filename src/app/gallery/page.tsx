import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Viewer from "@/components/showroom/Viewer";
import { works } from "@/components/showroom/works";
import { CONTACT_EMAIL } from "@/lib/contact";
import styles from "@/components/showroom/showroom.module.css";

const title = "Gallery · Adrián Ávila";
const description = "Interactive landscapes, drawings and typography made with code by Adrián Ávila.";
const featured = works[0];
const images = [{ url: `/showroom/${featured.image}.webp`, alt: featured.alt }];

export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: "/gallery" },
  openGraph: { title, description, images, url: "/gallery", siteName: "allok", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Gallery() {
  return (
    <div className={styles.room}>
      <main>
        <div className={styles.intro}>
          <h1>Gallery</h1>
          <p>Landscapes, light and type you can play.<br />By Adrián Ávila.</p>
        </div>
        <Viewer />
        <section id="works" className={styles.collection} aria-labelledby="index-title" tabIndex={-1}>
          <h2 id="index-title">Work index</h2>
          <div className={styles.grid}>
            {works.map(work => (
              <Link id={work.slug} key={work.slug} href={`/gallery/${work.slug}`} className={styles.card}>
                <div className={styles.cardImage}>
                  <Image src={`/showroom/${work.image}.webp`} alt="" width={620} height={400}
                    sizes="(max-width: 760px) 46vw, 560px" />
                </div>
                <div className={styles.cardLabel}>
                  <div>
                    <h3>{work.title}</h3>
                    <p>{work.medium}</p>
                  </div>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <Link href="/work">Client work</Link>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </footer>
    </div>
  );
}
