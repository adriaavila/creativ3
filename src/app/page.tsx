import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { WordmarkSvg } from "@/components/ak/Brand";
import Viewer from "@/components/showroom/Viewer";
import { works } from "@/components/showroom/works";
import { CONTACT_EMAIL } from "@/lib/contact";
import "@/styles/allok/tokens.css";
import s from "@/components/showroom/showroom.module.css";

const title = "Showroom · Adrián Avila";
const description = "Interactive works by Adrián Avila. Explore landscapes, drawings, sculpture and type made with code.";
const images = [{ url: "/showroom/distancia.webp", alt: works[0].alt }];

export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: "/" },
  openGraph: { title, description, images, url: "/", siteName: "allok", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Home() {
  return (
    <div className={`ak ${s.room}`} lang="en" id="top">
      <a className={s.skip} href="#contenido">Skip to works</a>
      <header className={s.bar}>
        <Link className={s.logo} href="/" aria-label="allok, home"><WordmarkSvg /></Link>
        <nav aria-label="Main">
          <a href="#obras">Work index <ArrowDown size={15} /></a>
          <Link href="/trabajo">Studio <ArrowUpRight size={15} /></Link>
        </nav>
      </header>
      <main id="contenido">
        <div className={s.intro}>
          <h1>Showroom</h1>
          <p>Art made with code. <br />By Adrián Avila.</p>
        </div>
        <Viewer />
        <section id="obras" className={s.collection} aria-labelledby="index-title" tabIndex={-1}>
          <h2 id="index-title">Work index <sup>({works.length})</sup></h2>
          <div className={s.grid}>
            {works.map(work => (
              <a key={work.image} href={work.href} className={s.card}>
                <div><Image src={`/showroom/${work.image}.webp`} alt="" width={420} height={270} sizes="(max-width: 650px) 47vw, 24vw" /></div>
                <h3>{work.title}<ArrowUpRight size={19} /></h3>
                <p>{work.medium}</p>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer id="contacto" className={s.footer}>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <nav aria-label="Studio links"><Link href="/trabajo">Studio projects</Link><Link id="agente" href="/agente-whatsapp">WhatsApp agent</Link></nav>
      </footer>
    </div>
  );
}
