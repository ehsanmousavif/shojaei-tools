"use client";

import { useState } from "react";
import { Box, ShieldCheck, Truck } from "lucide-react";
import { AddToCartButton } from "@/components/shared/AddToCartButton";
import { ProductPrice } from "@/components/shared/ProductPrice";
import { QuantitySelector } from "@/components/shared/QuantitySelector";
import { StockBadge } from "@/components/shared/StockBadge";
import { SHIPPING_CONFIG } from "@/constants/store";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";

interface ProductPurchasePanelProps {
  product: Product;
}

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const isOutOfStock = product.stockQuantity <= 0;

  return (
    <div className="flex flex-col gap-5 rounded-xl bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <StockBadge stockQuantity={product.stockQuantity} showCount />
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
          <Box className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          <span>واحد فروش: {product.salesUnit}</span>
        </div>
      </div>

      <div className="border-y border-line py-4">
        <ProductPrice
          price={product.price}
          discountedPrice={product.discountedPrice}
          size="lg"
        />
      </div>

      {!isOutOfStock ? (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm font-semibold text-ink">تعداد سفارش:</span>
          <QuantitySelector
            value={quantity}
            min={1}
            max={product.stockQuantity}
            unitLabel={product.salesUnit}
            onChange={setQuantity}
          />
        </div>
      ) : (
        <div className="rounded-lg bg-danger-bg px-4 py-3 text-xs leading-5 text-danger">
          این کالا در حال حاضر در انبار موجود نیست و امکان افزودن آن به سبد خرید
          وجود ندارد.
        </div>
      )}

      <AddToCartButton
        productId={product.id}
        stockQuantity={product.stockQuantity}
        quantity={quantity}
        size="lg"
      />

      <ul className="flex flex-col gap-2.5 border-t border-line pt-4 text-xs text-ink-secondary">
        <li className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <span>ضمانت اصالت کالا و کنترل فنی پیش از ارسال</span>
        </li>
        <li className="flex items-center gap-2">
          <Truck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <span>
            {SHIPPING_CONFIG.estimatedDeliveryLabel} — ارسال رایگان بالای{" "}
            {formatPrice(SHIPPING_CONFIG.freeShippingThreshold)}
          </span>
        </li>
      </ul>
    </div>
  );
}
