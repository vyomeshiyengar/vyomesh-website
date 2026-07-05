import Image from "next/image";
import { GalleryPhoto } from "@/types";

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  if (!photos.length) return null;

  return (
    <section className="stack-lg">
      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <figure key={`${photo.src}-${index}`} className="gallery-item">
            {photo.width && photo.height ? (
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                style={{ width: "100%", height: "auto", display: "block", borderRadius: "0.25rem" }}
                sizes="(max-width: 1024px) 100vw, 70vw"
              />
            ) : (
              <div className="image-frame image-frame--landscape image-frame--bleed">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
            )}
            {photo.caption ? (
              <figcaption className="caption-text mt-2">{photo.caption}</figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </section>
  );
}
