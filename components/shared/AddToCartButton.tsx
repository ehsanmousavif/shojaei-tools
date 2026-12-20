"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { Button, type ButtonSize } from "@/components/ui/Button";
import { toPersianDigits } from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";

interface AddToCartButtonProps {
  productId: string;
  stockQuantity: number;
  quantity?: number;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export function AddToCartButton({
  productId,
  stockQuantity,
  quantity = 1,
  size = "md",
  fullWidth = true,
  className,
}: AddToCartButtonProps) {
  const { addToCart, getCartQuantity } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const isOutOfStock = stockQuantity <= 0;
  const inCartCount = getCartQuantity(productId);
  const reachedMaxStock = !isOutOfStock && inCartCount >= stockQuantity;

  function handleAdd() {
    if (isOutOfStock || reachedMaxStock) return;
    addToCart(productId, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  }

  if (isOutOfStock) {
    return (
      <Button
        variant="subtle"
        size={size}
        fullWidth={fullWidth}
        disabled
        className={className}
      >
        ناموجود
      </Button>
    );
  }

  return (
    <Button
      variant={justAdded ? "secondary" : "primary"}
      size={size}
      fullWidth={fullWidth}
      disabled={reachedMaxStock}
      onClick={handleAdd}
      className={className}
    >
      {justAdded ? (
        <>
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>به سبد خرید اضافه شد</span>
        </>
      ) : reachedMaxStock ? (
        <span>حداکثر موجودی در سبد ({toPersianDigits(inCartCount)})</span>
      ) : inCartCount > 0 ? (
        <>
          <ShoppingCart className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>افزودن مجدد ({toPersianDigits(inCartCount)} در سبد)</span>
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>افزودن به سبد خرید</span>
        </>
      )}
    </Button>
  );
}
