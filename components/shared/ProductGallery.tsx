"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Video } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import type { ProductImage } from "@/types/product";

interface ProductGalleryProps {
  productName: string;
  images: readonly ProductImage[];
  hasVideo?: boolean;
  videoTitle?: string;
  videoDuration?: string;
  isOutOfStock?: boolean;
}

export function ProductGallery({
  productName,
  images,
  hasVideo = false,
  videoTitle,
  videoDuration,
  isOutOfStock = false,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [showingVideo, setShowingVideo] = useState<boolean>(false);

  const activeImage = images[selectedIndex] ?? images[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface">
        {showingVideo && hasVideo ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-dark p-6 text-center text-white">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white">
              <Play className="h-7 w-7 fill-current" aria-hidden="true" />
            </div>
            <Badge tone="brand" className="mb-3">
              پیش‌نمایش ویدیوی محصول
            </Badge>
            <h3 className="max-w-sm text-base font-bold leading-7">
              {videoTitle ?? `بررسی فنی ${productName}`}
            </h3>
            {videoDuration ? (
              <p className="mt-2 text-xs text-white/70">
                مدت زمان ویدیو: {videoDuration}
              </p>
            ) : null}
            <p className="mt-4 max-w-xs text-xs leading-6 text-white/60">
              پخش‌کننده ویدیوی محصول پس از اتصال به سرویس رسانه فروشگاه فعال
              خواهد شد.
            </p>
          </div>
        ) : activeImage ? (
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 48vw"
            className={cn(
              "object-contain p-4 sm:p-8",
              isOutOfStock && "opacity-60 grayscale"
            )}
          />
        ) : null}
      </div>

      {!showingVideo && activeImage?.caption ? (
        <p className="text-xs text-ink-muted">{activeImage.caption}</p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2.5">
        {images.map((image, index) => {
          const isSelected = !showingVideo && selectedIndex === index;
          return (
            <button
              key={image.id}
              type="button"
              onClick={() => {
                setShowingVideo(false);
                setSelectedIndex(index);
              }}
              aria-label={`نمایش تصویر ${index + 1} از ${productName}`}
              aria-pressed={isSelected}
              className={cn(
                "relative h-18 w-18 sm:h-20 sm:w-20 overflow-hidden rounded-lg bg-surface p-1.5 transition-colors cursor-pointer",
                isSelected
                  ? "ring-2 ring-brand bg-canvas"
                  : "hover:bg-surface-strong"
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="80px"
                className="object-contain p-1"
              />
            </button>
          );
        })}

        {hasVideo ? (
          <button
            type="button"
            onClick={() => setShowingVideo(true)}
            aria-label="نمایش ویدیوی معرفی محصول"
            aria-pressed={showingVideo}
            className={cn(
              "flex h-18 w-20 sm:h-20 sm:w-24 flex-col items-center justify-center gap-1 rounded-lg px-2 text-center transition-colors cursor-pointer",
              showingVideo
                ? "bg-dark text-white ring-2 ring-brand"
                : "bg-surface-strong text-ink hover:bg-dark hover:text-white"
            )}
          >
            <Video className="h-5 w-5" aria-hidden="true" />
            <span className="text-[11px] font-semibold">ویدیوی محصول</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
