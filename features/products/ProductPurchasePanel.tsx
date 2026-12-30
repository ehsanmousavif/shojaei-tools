import { Box, ShieldCheck, ShoppingCart, Truck } from "lucide-react";
import { AddToCartButton } from "@/components/shared/AddToCartButton";
import { ProductPrice } from "@/components/shared/ProductPrice";
import { StockBadge } from "@/components/shared/StockBadge";
import { Price } from "@/components/shared/TomanIcon";
import { ButtonLink } from "@/components/ui/Button";
import { SHIPPING_CONFIG } from "@/constants/store";
import type { Product } from "@/types/product";

interface ProductPurchasePanelProps {
  product: Product;
  onNavigate?: () => void;
}

export function ProductPurchasePanel({
  product,
  onNavigate,
}: ProductPurchasePanelProps) {
  const isOutOfStock = product.stockQuantity <= 0;

  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-surface p-4">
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

      {isOutOfStock ? (
        <div className="rounded-xl bg-danger-bg p-4 text-xs leading-5 text-danger">
          این کالا در حال حاضر در انبار موجود نیست و امکان افزودن آن به سبد
          خرید وجود ندارد.
        </div>
      ) : null}

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
        <AddToCartButton
          productId={product.id}
          stockQuantity={product.stockQuantity}
          size="lg"
          showQuantitySelector
          className="sm:flex-1"
        />

        <ButtonLink
          href="/cart"
          variant="outline"
          size="lg"
          onClick={onNavigate}
          className="w-full shrink-0 sm:w-auto"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          <span>مشاهده سبد خرید</span>
        </ButtonLink>
      </div>

      <ul className="flex flex-col gap-2.5 border-t border-line pt-4 text-xs text-ink-secondary">
        <li className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <span>ضمانت اصالت کالا و کنترل فنی پیش از ارسال</span>
        </li>
        <li className="flex items-center gap-2">
          <Truck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <span>
            {SHIPPING_CONFIG.estimatedDeliveryLabel} — ارسال رایگان بالای{" "}
            <Price
              amount={SHIPPING_CONFIG.freeShippingThreshold}
              iconClassName="size-3.5 mb-0.5"
            />
          </span>
        </li>
      </ul>
    </div>
  );
}
