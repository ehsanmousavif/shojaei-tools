"use client";

import Image from "next/image";
import { AddToCartButton } from "@/components/shared/AddToCartButton";
import { FavoriteButton } from "@/components/shared/FavoriteButton";
import { ProductPrice } from "@/components/shared/ProductPrice";
import { StockBadge } from "@/components/shared/StockBadge";
import { cn } from "@/lib/cn";
import { useProductSheet } from "@/providers/ProductSheetProvider";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { openProductSheet } = useProductSheet();
  const isOutOfStock = product.stockQuantity <= 0;

  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-3xl bg-primary/5 p-3 sm:p-4 border-0 shadow-none",
        className,
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-canvas">
        <button
          type="button"
          onClick={() => openProductSheet(product)}
          aria-label={`مشاهده جزئیات ${product.name}`}
          className="relative block h-full w-full cursor-pointer"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              "object-contain p-3 sm:p-4 transition-transform duration-300 ease-out group-hover:scale-[1.06]",
              isOutOfStock && "opacity-55 grayscale",
            )}
          />
        </button>

        {/* Top-Right Stock Indicator */}
        <div className="pointer-events-none absolute right-1.5 top-1.5 sm:right-3 sm:top-3">
          <StockBadge
            stockQuantity={product.stockQuantity}
            className="px-1.5 py-0.5 text-[9px] sm:px-2.5 sm:py-1 sm:text-xs"
          />
        </div>
      </div>

      <div className="mt-2 flex flex-1 flex-col justify-between">
        <div>
          <button
            type="button"
            onClick={() => openProductSheet(product)}
            className="line-clamp-2 w-full text-start text-xs sm:text-[15px] lg:text-base font-extrabold leading-5 sm:leading-6 text-ink transition-colors hover:text-brand cursor-pointer"
          >
            {product.name}
          </button>
        </div>

        {/* Bottom Price + Counter Above Buy & Favorite Actions */}
        <div className="mt-3 sm:mt-4 flex flex-col gap-2.5 sm:gap-3">
          <ProductPrice
            price={product.price}
            discountedPrice={product.discountedPrice}
            size="md"
          />

          <AddToCartButton
            productId={product.id}
            stockQuantity={product.stockQuantity}
            showQuantitySelector
            trailingAction={<FavoriteButton productName={product.name} />}
            appearance="pill"
          />
        </div>
      </div>
    </article>
  );
}
