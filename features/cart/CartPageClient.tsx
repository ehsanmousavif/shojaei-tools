"use client";

import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import { CartItem } from "@/components/shared/CartItem";
import { CartSummary } from "@/components/shared/CartSummary";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button, ButtonLink } from "@/components/ui/Button";
import { PRODUCTS_BY_ID } from "@/data/products";
import { toPersianDigits } from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";

export function CartPageClient() {
  const {
    cartItems,
    totals,
    appliedDiscount,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const resolvedItems = cartItems
    .map((item) => {
      const product = PRODUCTS_BY_ID.get(item.productId);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  if (resolvedItems.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingCart className="h-7 w-7" aria-hidden="true" />}
        title="سبد خرید شما در حال حاضر خالی است"
        description="برای شروع خرید، ابزارآلات مورد نیاز خود را از میان دسته‌بندی‌های فروشگاه انتخاب کرده و به سبد خرید اضافه کنید."
        actionLabel="مشاهده محصولات فروشگاه"
        actionHref="/products"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      {/* Cart Items List */}
      <div className="flex flex-col gap-4 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink-secondary">
            {toPersianDigits(resolvedItems.length)} نوع کالا (مجموعاً{" "}
            {toPersianDigits(totals.itemCount)} عدد) در سبد خرید شما
          </p>
          <Button variant="ghost" size="sm" onClick={clearCart} className="text-danger hover:bg-danger-bg hover:text-danger">
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>خالی کردن سبد خرید</span>
          </Button>
        </div>

        <div className="flex flex-col gap-3">
          {resolvedItems.map(({ product, quantity }) => (
            <CartItem
              key={product.id}
              product={product}
              quantity={quantity}
              onQuantityChange={(nextQty) =>
                updateCartQuantity(product.id, nextQty)
              }
              onRemove={() => removeFromCart(product.id)}
            />
          ))}
        </div>

        <div className="pt-2">
          <ButtonLink href="/products" variant="subtle" size="md">
            <span>ادامه خرید و افزودن ابزارهای بیشتر</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>

      {/* Cart Summary Sidebar */}
      <div className="lg:col-span-4 lg:sticky lg:top-28">
        <CartSummary totals={totals} appliedDiscount={appliedDiscount}>
          <ButtonLink href="/checkout" variant="primary" size="lg" fullWidth>
            <span>ادامه و تسویه حساب</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/products" variant="outline" size="md" fullWidth>
            ادامه خرید در فروشگاه
          </ButtonLink>
        </CartSummary>
      </div>
    </div>
  );
}
