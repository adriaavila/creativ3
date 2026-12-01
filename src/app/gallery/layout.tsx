import Link from "next/link";
import { WordmarkSvg } from "@/components/ak/Brand";
import Soundtrack from "@/components/showroom/Soundtrack";
import styles from "@/components/showroom/showroom.module.css";

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className={styles.galleryBar}>
        <Link className={styles.skip} href="/gallery#works">Skip to work index</Link>
        <nav aria-label="Gallery navigation">
          <Link className={styles.logo} href="/" aria-label="allok, home"><WordmarkSvg /></Link>
          <Link href="/gallery#works">Work index</Link>
        </nav>
        <Soundtrack />
      </header>
      {children}
    </>
  );
}
