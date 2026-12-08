import type { ReactNode } from "react";
import type { StockPhotoAsset } from "@/data/stock-photos";

export function StockPhoto({
  photo,
}: {
  photo: StockPhotoAsset;
}): ReactNode {
  return (
    <figure className="overflow-hidden border border-border bg-card">
      <a
        href={photo.source}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Открыть исходную стоковую фотографию: ${photo.photographer}`}
        className="block overflow-hidden"
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.025]"
        />
      </a>
      <figcaption className="flex flex-col gap-2 p-4">
        <div>
          <p className="editorial-eyebrow text-turquoise">Иллюстрация формата</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground/90">{photo.caption}</p>
        </div>
        <a
          href={photo.source}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground underline decoration-border underline-offset-4 hover:text-primary"
        >
          Фото: {photo.photographer} / Pexels
        </a>
      </figcaption>
    </figure>
  );
}
