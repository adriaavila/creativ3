import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/ak/Shell";
import ManosTrazo from "@/components/vitrina/ManosTrazo";
import HandsStage from "./HandsStage";
import styles from "./exhibition.module.css";

const title = "Your Move · Adrián Avila";
const description = "One hand is drawn in fibers, the other in circuits. Your touch closes the loop between them.";
const image = { url: "/showroom/te-toca.webp", width: 1200, height: 490, alt: "A hand made of fine white threads reaches toward a blue wireframe hand." };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/gallery/your-move" },
  openGraph: { title, description, url: "/gallery/your-move", images: [image], locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function TeToca() {
  return (
    <Shell>
      <main className={styles.room} data-theme="ink" lang="en" aria-labelledby="artwork-title">
        <header className={styles.bar}>
          <Link className={styles.back} href="/gallery#your-move"><span aria-hidden="true">←</span> Gallery</Link>
          <span>Adrián Avila</span>
        </header>
        <HandsStage><ManosTrazo /></HandsStage>
        <footer className={styles.label}>
          <div>
            <p className={styles.medium}>Interactive drawing · 2026</p>
            <h1 id="artwork-title">Your Move</h1>
          </div>
          <p className={styles.note}>{description}</p>
        </footer>
      </main>
    </Shell>
  );
}
