"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useDragControls,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import { AddToCartButton } from "@/components/shared/AddToCartButton";
import { FavoriteButton } from "@/components/shared/FavoriteButton";
import { ProductPrice } from "@/components/shared/ProductPrice";
import { StockBadge } from "@/components/shared/StockBadge";
import { Price } from "@/components/shared/TomanIcon";
import { getRelatedProducts } from "@/data/products";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

const SHEET_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ProductDetailSheetProps {
  product: Product | null;
  onSelectProduct: (product: Product) => void;
  onClose: () => void;
}

interface ProductSheetBodyProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

function ProductSheetBody({
  product,
  onSelectProduct,
}: ProductSheetBodyProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeImage = product.gallery[selectedIndex] ?? product.gallery[0];
  const isOutOfStock = product.stockQuantity <= 0;
  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-3 overflow-hidden p-4">
      {/* Main Content: Product Images + Product Description */}
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden lg:grid lg:grid-cols-12 lg:gap-5">
        {/* Product Images */}
        <div className="flex min-h-0 flex-1 flex-col gap-2 lg:col-span-5">
          <div className="relative min-h-0 flex-1 w-full overflow-hidden rounded-2xl bg-surface">
            {activeImage ? (
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className={cn(
                  "object-contain p-4",
                  isOutOfStock && "opacity-60 grayscale"
                )}
              />
            ) : null}

            <div className="pointer-events-none absolute right-2.5 top-2.5">
              <StockBadge stockQuantity={product.stockQuantity} />
            </div>
          </div>

          {product.gallery.length > 1 ? (
            <div className="flex shrink-0 items-center justify-center gap-2">
              {product.gallery.map((image, index) => {
                const isSelected = selectedIndex === index;
                return (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`نمایش تصویر ${index + 1} از ${product.name}`}
                    aria-pressed={isSelected}
                    className={cn(
                      "relative h-11 w-11 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-lg bg-surface p-1 transition-colors cursor-pointer",
                      isSelected
                        ? "ring-2 ring-brand bg-canvas"
                        : "opacity-75 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="56px"
                      className="object-contain p-1"
                    />
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Product Description & Quick Action */}
        <div className="flex shrink-0 flex-col justify-between gap-2.5 overflow-hidden lg:col-span-7 lg:min-h-0">
          <div className="flex min-h-0 flex-col gap-1.5 overflow-hidden text-center sm:text-start">
            <h3 className="line-clamp-2 text-sm sm:text-xl font-extrabold leading-snug text-ink">
              {product.name}
            </h3>
            <p className="line-clamp-3 sm:line-clamp-5 lg:line-clamp-6 text-xs sm:text-sm leading-5 sm:leading-7 text-ink-secondary">
              {product.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 rounded-2xl bg-surface p-4">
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
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 ? (
        <section className="shrink-0 border-t border-line pt-3">
          <h3 className="mb-2 text-center sm:text-start text-xs sm:text-sm font-bold text-ink">
            محصولات مشابه
          </h3>

          <div className="scrollbar-none flex flex-nowrap gap-2 overflow-x-auto sm:grid sm:grid-cols-4 sm:overflow-visible">
            {relatedProducts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item)}
                className="flex w-[62vw] max-w-[220px] shrink-0 items-center gap-2.5 rounded-2xl bg-surface p-2 text-start transition-colors hover:bg-surface-strong sm:w-auto sm:max-w-none cursor-pointer"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-canvas">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-xs font-bold text-ink">
                    {item.name}
                  </p>
                  <Price
                    amount={item.discountedPrice ?? item.price}
                    className="mt-0.5 text-xs font-extrabold text-brand"
                    iconClassName="size-3.5 mb-0.5"
                  />
                </div>
              </button>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export function ProductDetailSheet({
  product,
  onSelectProduct,
  onClose,
}: ProductDetailSheetProps) {
  const headingId = useId();
  const dragControls = useDragControls();
  const reduceMotion = useReducedMotion();

  // Lock page scroll & support Escape key while sheet is open
  useEffect(() => {
    if (!product) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  function handleDragEnd(
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) {
    if (info.offset.y > 110 || info.velocity.y > 500) {
      onClose();
    }
  }

  return (
    <AnimatePresence>
      {product ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby={headingId}
        >
          {/* Dimmed Backdrop */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          {/* Non-Scrolling Full-Height (-48px) Bottom Sheet */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { y: "100%" }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { y: "100%" }}
            transition={{ duration: reduceMotion ? 0 : 0.34, ease: SHEET_EASE }}
            drag={reduceMotion ? false : "y"}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.45 }}
            onDragEnd={handleDragEnd}
            className="relative z-10 flex h-[calc(100dvh-48px)] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl bg-canvas shadow-2xl"
          >
            {/* Drag Handle & Sheet Top Bar */}
            <div
              onPointerDown={(event) => dragControls.start(event)}
              className="flex shrink-0 cursor-grab flex-col border-b border-line bg-canvas px-4 pt-2.5 pb-2.5 active:cursor-grabbing touch-none"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-surface-tertiary"
              />

              <div className="flex items-center justify-between gap-3">
                <h2
                  id={headingId}
                  className="truncate text-sm sm:text-base font-extrabold text-ink"
                >
                  {product.name}
                </h2>

                <button
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={onClose}
                  aria-label="بستن جزئیات محصول"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-ink transition-colors hover:bg-dark hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <ProductSheetBody
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
            />
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
