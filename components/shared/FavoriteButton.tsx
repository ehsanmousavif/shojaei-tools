"use client";

import { useState, type MouseEvent } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/cn";

interface FavoriteButtonProps {
  productName: string;
  className?: string;
}

export function FavoriteButton({
  productName,
  className,
}: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  function handleToggle(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsFavorite((prev) => !prev);
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isFavorite}
      aria-label={
        isFavorite
          ? `حذف ${productName} از علاقه‌مندی‌ها`
          : `افزودن ${productName} به علاقه‌مندی‌ها`
      }
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-150 cursor-pointer",
        isFavorite
          ? "border-brand bg-brand text-white"
          : "border-line bg-canvas text-ink-secondary hover:border-brand/40 hover:text-brand",
        className,
      )}
    >
      <Heart
        className={cn("h-4 w-4 sm:h-5 sm:w-5", isFavorite && "fill-current")}
        strokeWidth={1.9}
        aria-hidden="true"
      />
    </button>
  );
}
