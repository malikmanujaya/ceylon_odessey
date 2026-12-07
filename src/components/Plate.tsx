import type { Photo } from "@/data/places";

type Props = {
  photo: Photo;
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

// A captioned photograph ("plate"). Plain <img> with a two-step srcset: the
// site is a static export, so there is no image server to resize on request.
export default function Plate({ photo, label, className, sizes = "(min-width: 1024px) 60vw, 100vw", priority }: Props) {
  return (
    <figure className={`plate ${className ?? ""}`}>
      <div className="plate-frame" style={{ aspectRatio: `${photo.w} / ${photo.h}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/photos/${photo.src}.webp`}
          srcSet={`/photos/${photo.src}-sm.webp 800w, /photos/${photo.src}.webp ${photo.w}w`}
          sizes={sizes}
          width={photo.w}
          height={photo.h}
          alt={photo.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      <figcaption>
        {label && <span className="plate-label">{label}</span>}
        <span className="plate-caption">{photo.caption}</span>
        <span className="plate-credit">
          {photo.credit} / {photo.source}
        </span>
      </figcaption>
    </figure>
  );
}
