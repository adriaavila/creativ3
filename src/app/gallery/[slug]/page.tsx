import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SkyDriver from "@/components/rig/SkyDriver";
import TypeWeather from "@/components/lab/TypeWeather";
import { works } from "@/components/showroom/works";
import styles from "@/components/showroom/showroom.module.css";

const exhibits = works.filter(work => work.slug !== "your-move");

export function generateStaticParams() {
  return exhibits.map(({ slug }) => ({ slug }));
}

function getExhibit(slug: string) {
  return exhibits.find(work => work.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/gallery/[slug]">): Promise<Metadata> {
  const work = getExhibit((await params).slug);
  if (!work) notFound();
  const url = `/gallery/${work.slug}`;
  const title = `${work.title} · Adrián Avila`;
  const images = [{ url: `/showroom/${work.image}.webp`, alt: work.alt }];
  return {
    title: { absolute: title }, description: work.alt, alternates: { canonical: url },
    openGraph: { title, description: work.alt, url, images, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description: work.alt, images },
  };
}

export default async function ExhibitPage({ params }: PageProps<"/gallery/[slug]">) {
  const work = getExhibit((await params).slug);
  if (!work) notFound();
  const typography = work.slug === "type-weather";
  return (
    <main className={`${styles.exhibit} ${typography ? "rig" : ""}`}>
      <div className={styles.exhibitBar}>
        <Link href={`/gallery#${work.slug}`}><span aria-hidden="true">←</span> Gallery</Link>
        <span>{work.medium}</span>
      </div>
      {typography ? (
        <>
          <SkyDriver />
          <h1 className={styles.exhibitTitle}>{work.title}</h1>
          <TypeWeather />
        </>
      ) : (
        <>
          <h1 className="sr-only">{work.title}</h1>
          <iframe className={styles.artwork} title={`${work.title}, interactive artwork`} src={`/showroom/${work.image}.html`} />
        </>
      )}
    </main>
  );
}
