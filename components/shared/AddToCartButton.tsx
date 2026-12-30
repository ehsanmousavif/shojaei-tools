"use client";

import { useRef, useState, type ReactNode } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { FoldSend } from "@/components/shared/FoldSend";
import { type ButtonSize } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";

const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface AddToCartButtonProps {
  productId: string;
  stockQuantity: number;
  showQuantitySelector?: boolean;
  trailingAction?: ReactNode;
  size?: ButtonSize;
  fullWidth?: boolean;
  appearance?: "default" | "pill";
  className?: string;
}

export function AddToCartButton({
  productId,
  stockQuantity,
  showQuantitySelector = false,
  trailingAction,
  size = "md",
  fullWidth = true,
  appearance = "default",
  className,
}: AddToCartButtonProps) {
  const { addToCart, getCartQuantity } = useStore();
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const pendingQuantityRef = useRef(1);

  const isOutOfStock = stockQuantity <= 0;
  const inCartCount = getCartQuantity(productId);
  const remainingStock = Math.max(0, stockQuantity - inCartCount);
  const reachedMaxStock = !isOutOfStock && remainingStock <= 0;
  const buttonHeight = size === "lg" ? 48 : appearance === "pill" ? 40 : 44;

  const clampedQuantity = Math.min(
    Math.max(1, selectedQuantity),
    Math.max(1, remainingStock),
  );

  if (isOutOfStock) {
    return (
      <div
        className={cn(
          "flex items-center gap-1.5 sm:gap-2",
          fullWidth && "w-full",
          className,
        )}
      >
        <div className="min-w-0 flex-1">
          <FoldSend
            disabled
            idleIcon={
              <ShoppingCart
                className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            }
            label="ناموجود"
            background="#e4e4e7"
            color="#71717a"
            height={buttonHeight}
            radius={12}
            width="100%"
          />
        </div>
        {trailingAction}
      </div>
    );
  }

  const isCompactCard = appearance === "pill";
  const idleButtonLabel = reachedMaxStock
    ? isCompactCard
      ? "تکمیل"
      : "حداکثر موجودی"
    : isCompactCard
      ? "خرید"
      : inCartCount > 0
        ? "افزودن مجدد"
        : "افزودن به سبد خرید";

  const buttonBackground =
    inCartCount > 0 || !isCompactCard ? "#8E1523" : "#000000";

  const confirmLabel =
    showQuantitySelector && isSelecting ? "تایید نهایی" : idleButtonLabel;
  const successLabel = isCompactCard ? "ثبت شد" : "به سبد اضافه شد";

  return (
    <div className={cn("flex flex-col", fullWidth && "w-full", className)}>
      <AnimatePresence initial={false}>
        {showQuantitySelector && isSelecting ? (
          <motion.div
            key="quantity-picker"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: REVEAL_EASE }}
            className="w-full overflow-hidden"
          >
            <div className="pb-1.5 sm:pb-2">
              <div
                className={cn(
                  "flex items-center justify-between rounded-xl bg-canvas px-1.5 sm:px-2",
                  size === "lg" ? "h-11" : "h-9 sm:h-10",
                )}
                role="group"
                aria-label="انتخاب تعداد"
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedQuantity((prev) =>
                      Math.min(remainingStock, prev + 1),
                    )
                  }
                  disabled={clampedQuantity >= remainingStock}
                  aria-label="افزایش تعداد"
                  className={cn(
                    "flex items-center justify-center rounded-md bg-surface text-ink transition-colors hover:bg-brand hover:text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed",
                    size === "lg" ? "h-8 w-8" : "h-7 w-7",
                  )}
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <span
                  className={cn(
                    "text-center font-bold text-ink",
                    size === "lg" ? "min-w-7 text-sm" : "min-w-5 text-xs",
                  )}
                >
                  {toPersianDigits(clampedQuantity)}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    if (clampedQuantity <= 1) {
                      setIsSelecting(false);
                      return;
                    }
                    setSelectedQuantity((prev) => Math.max(1, prev - 1));
                  }}
                  aria-label={
                    clampedQuantity <= 1 ? "انصراف از انتخاب" : "کاهش تعداد"
                  }
                  className={cn(
                    "flex items-center justify-center rounded-md bg-surface text-ink transition-colors hover:bg-dark hover:text-white cursor-pointer",
                    size === "lg" ? "h-8 w-8" : "h-7 w-7",
                  )}
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <div className="min-w-0 flex-1">
          <FoldSend
            disabled={reachedMaxStock}
            idleIcon={
              <ShoppingCart
                className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            }
            label={confirmLabel}
            pendingLabel="افزودن"
            successLabel={successLabel}
            retryLabel="تلاش مجدد"
            background={buttonBackground}
            color="#ffffff"
            successColor="#8cd8b6"
            height={buttonHeight}
            radius={12}
            width="100%"
            onBeforeSend={() => {
              if (showQuantitySelector && !isSelecting) {
                setSelectedQuantity(1);
                setIsSelecting(true);
                return false;
              }
              pendingQuantityRef.current = clampedQuantity;
              return true;
            }}
            onSuccess={() => {
              addToCart(productId, pendingQuantityRef.current);
            }}
            onReset={() => {
              setSelectedQuantity(1);
              setIsSelecting(false);
            }}
          />
        </div>

        {trailingAction}
      </div>
    </div>
  );
}
