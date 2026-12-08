import { useState } from "react";
import { ImageOff } from "lucide-react";
import type { ReactNode } from "react";
import type { StockPhotoAsset } from "@/data/stock-photos";

export function StockPhoto({ photo }: { photo: StockPhotoAsset }): ReactNode {
  const [failed, setFailed] = useState(false);
  const imageSrc = `${import.meta.env.BASE_URL}${photo.src}`;
  const image = failed ? (
    <div role="img" aria-label={photo.alt}
      className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 bg-stone-warm px-5 text-center text-muted-foreground">
      <ImageOff className="h-6 w-6" aria-hidden="true" />
      <span className="text-sm">Фотография временно недоступна</span>
    </div>
  ) : (
    <img src={imageSrc} alt={photo.alt} width={1440} height={1080} sizes="(min-width: 768px) 33vw, 100vw"
      loading="lazy" decoding="async" fetchPriority="low" onError={() => setFailed(true)}
      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.025]" />
  );
  return (
    <figure data-stock-photo={photo.key} className="overflow-hidden border border-border bg-card">
      {photo.source ? (
        <a href={photo.source} target="_blank" rel="noopener noreferrer"
          aria-label={`Открыть исходную стоковую фотографию: ${photo.photographer ?? "автор не указан"}`} className="block overflow-hidden">
          {image}
        </a>
      ) : (
        <div className="block overflow-hidden">{image}</div>
      )}
      <figcaption className="flex flex-col gap-2 p-4">
        <div>
          <p className="editorial-eyebrow text-turquoise">Иллюстрация формата</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground/90">{photo.caption}</p>
        </div>
        {photo.source && photo.photographer ? (
          <a href={photo.source} target="_blank" rel="noopener noreferrer"
            className="text-xs text-muted-foreground underline decoration-border underline-offset-4 hover:text-primary">
            Фото: {photo.photographer} / Pexels
          </a>
        ) : photo.credit ? (
          <p className="text-xs text-muted-foreground">{photo.credit}</p>
        ) : null}
      </figcaption>
    </figure>
  );
}
