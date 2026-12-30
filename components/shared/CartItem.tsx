"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { ProductPrice } from "@/components/shared/ProductPrice";
import { QuantitySelector } from "@/components/shared/QuantitySelector";
import { Price } from "@/components/shared/TomanIcon";
import { getEffectivePrice } from "@/lib/catalog";
import { useProductSheet } from "@/providers/ProductSheetProvider";
import type { Product } from "@/types/product";

interface CartItemProps {
  product: Product;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

export function CartItem({
  product,
  quantity,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  const { openProductSheet } = useProductSheet();
  const unitPrice = getEffectivePrice(product);
  const lineTotal = unitPrice * quantity;

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <button
          type="button"
          onClick={() => openProductSheet(product)}
          aria-label={`مشاهده جزئیات ${product.name}`}
          className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-canvas cursor-pointer"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="96px"
            className="object-contain p-4"
          />
        </button>

        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span>{product.brand}</span>
            <span>•</span>
            <span dir="ltr" className="font-mono">
              {product.sku}
            </span>
          </div>
          <button
            type="button"
            onClick={() => openProductSheet(product)}
            className="text-start text-sm sm:text-base font-bold leading-6 text-ink hover:text-brand transition-colors cursor-pointer"
          >
            {product.name}
          </button>
          <div className="flex items-center gap-2 text-xs text-ink-secondary">
            <span>قیمت واحد ({product.salesUnit}):</span>
            <ProductPrice
              price={product.price}
              discountedPrice={product.discountedPrice}
              size="sm"
              className="flex-row items-center gap-2"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-3 sm:border-t-0 sm:pt-0 sm:justify-end">
        <QuantitySelector
          value={quantity}
          min={1}
          max={Math.max(1, product.stockQuantity)}
          unitLabel={product.salesUnit}
          onChange={onQuantityChange}
          size="sm"
        />

        <div className="flex flex-col items-end min-w-32">
          <span className="text-xs text-ink-muted">جمع ردیف</span>
          <Price
            amount={lineTotal}
            className="text-base font-extrabold text-ink"
            iconClassName="size-4 mb-0.5"
          />
        </div>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`حذف ${product.name} از سبد خرید`}
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-canvas text-ink-muted transition-colors hover:bg-danger-bg hover:text-danger cursor-pointer"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
