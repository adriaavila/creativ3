import Link from "next/link";
import { WordmarkSvg } from "@/components/ak/Brand";
import { penFonts } from "@/components/pen/fonts";
import Soundtrack from "@/components/showroom/Soundtrack";
import "@/components/pen/pen.css";
import styles from "@/components/showroom/showroom.module.css";

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`pen-surface ${penFonts} ${styles.gallery}`}>
      <header className={styles.galleryBar}>
        <div>
          <Link className={styles.skip} href="/gallery#works">Skip to work index</Link>
          <nav aria-label="Gallery navigation">
            <Link className={styles.logo} href="/" aria-label="allok, home"><WordmarkSvg /></Link>
            <Link className={styles.indexLink} href="/gallery#works">Work index</Link>
          </nav>
          <Soundtrack />
        </div>
      </header>
      {children}
    </div>
  );
}
