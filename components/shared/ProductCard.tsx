import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/shared/AddToCartButton";
import { ProductPrice } from "@/components/shared/ProductPrice";
import { StockBadge } from "@/components/shared/StockBadge";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const isOutOfStock = product.stockQuantity <= 0;
  const productHref = `/products/${product.slug}`;

  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between rounded-xl bg-surface p-4 transition-colors duration-150 hover:bg-surface-strong/70",
        className
      )}
    >
      <div className="flex flex-col">
        <Link
          href={productHref}
          className="relative mb-4 block aspect-square w-full overflow-hidden rounded-lg bg-surface"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={cn(
              "object-contain p-2 transition-transform duration-200 group-hover:scale-[1.03]",
              isOutOfStock && "opacity-55 grayscale"
            )}
          />
          <div className="absolute right-2.5 top-2.5">
            <StockBadge stockQuantity={product.stockQuantity} />
          </div>
        </Link>

        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="font-medium">{product.brand}</span>
          <span dir="ltr" className="font-mono text-[11px]">
            {product.sku}
          </span>
        </div>

        <Link
          href={productHref}
          className="line-clamp-2 min-h-[2.75rem] text-sm font-bold leading-6 text-ink transition-colors hover:text-brand"
        >
          {product.name}
        </Link>
      </div>

      <div className="mt-4 flex flex-col gap-3 pt-3 border-t border-line/70">
        <div className="flex items-end justify-between gap-2">
          <ProductPrice
            price={product.price}
            discountedPrice={product.discountedPrice}
            size="md"
          />
          <span className="text-xs text-ink-muted">/ {product.salesUnit}</span>
        </div>

        <AddToCartButton
          productId={product.id}
          stockQuantity={product.stockQuantity}
          size="md"
        />
      </div>
    </article>
  );
}
