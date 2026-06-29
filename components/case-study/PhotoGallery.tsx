import Image from "next/image";
import { GalleryPhoto } from "@/types";

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  if (!photos.length) {
    return null;
  }

  return (
    <section className="stack-lg">
      <div className="stack-sm">
        <p className="eyebrow">Gallery</p>
        <h2 className="section-title">A few moments from the project</h2>
      </div>

      <div className="split-grid">
        {photos.map((photo, index) => (
          <figure key={`${photo.src}-${index}`} className="surface-card">
            <div className="image-frame image-frame--landscape image-frame--bleed">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {photo.caption ? (
              <figcaption className="surface-card__body caption-text">
                {photo.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </section>
  );
}
