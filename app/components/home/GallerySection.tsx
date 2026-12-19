import Image from "next/image";
import { galleryPhotos, type GalleryPhoto } from "@/lib/content/homepage";
import { SectionHeading } from "./UnityPrimitives";
import styles from "./home.module.css";

export default function GallerySection({ photos = galleryPhotos }: { photos?: readonly GalleryPhoto[] }) {
  if (!photos.length) return null;
  return <section id="gallery" aria-labelledby="gallery-title" className={`${styles.gallerySection} ${styles.sectionAnchor}`}>
    <div className={styles.container}>
      <SectionHeading id="gallery-title" eyebrow="Gallery" title="Photos from our events" />
      <div className={styles.galleryGrid}>{photos.map((photo, index) => <figure key={photo.id} className={styles.galleryFigure}>
        <div className={styles.galleryMedia}>
          {photo.src ? <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 719px) calc(100vw - 32px), (max-width: 1264px) calc((100vw - 112px) / 3), 384px" style={{ objectFit: "cover", objectPosition: photo.objectPosition ?? "center" }} />
            : <div className={styles.photoPlaceholder} aria-hidden="true"><svg viewBox="0 0 120 90"><circle cx="86" cy="24" r="9" /><path d="M8 78 40 36 62 64 78 46 112 78Z" /></svg><span>PINUS / {String(index + 1).padStart(2, "0")}</span></div>}
        </div><figcaption><span className={styles.photoIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{photo.caption}</figcaption>
      </figure>)}</div>
    </div>
  </section>;
}
