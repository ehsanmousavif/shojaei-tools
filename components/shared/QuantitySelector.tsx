"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/format";

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max: number;
  unitLabel?: string;
  onChange: (nextValue: number) => void;
  disabled?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function QuantitySelector({
  value,
  min = 1,
  max,
  unitLabel,
  onChange,
  disabled = false,
  size = "md",
  className,
}: QuantitySelectorProps) {
  const canDecrease = !disabled && value > min;
  const canIncrease = !disabled && value < max;

  const buttonDim = size === "sm" ? "h-9 w-9" : "h-11 w-11";

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg bg-surface-strong p-1",
        disabled && "opacity-50",
        className
      )}
      role="group"
      aria-label="انتخاب تعداد"
    >
      <button
        type="button"
        onClick={() => canIncrease && onChange(value + 1)}
        disabled={!canIncrease}
        aria-label="افزایش تعداد"
        className={cn(
          "flex items-center justify-center rounded-md bg-canvas text-ink transition-colors hover:bg-brand hover:text-white disabled:opacity-40 disabled:hover:bg-canvas disabled:hover:text-ink cursor-pointer disabled:cursor-not-allowed",
          buttonDim
        )}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="flex min-w-12 flex-col items-center justify-center px-2 text-center">
        <span className="text-sm font-bold text-ink leading-none">
          {toPersianDigits(value)}
        </span>
        {unitLabel ? (
          <span className="mt-0.5 text-[10px] text-ink-muted leading-none">
            {unitLabel}
          </span>
        ) : null}
      </div>

      <button
        type="button"
        onClick={() => canDecrease && onChange(value - 1)}
        disabled={!canDecrease}
        aria-label="کاهش تعداد"
        className={cn(
          "flex items-center justify-center rounded-md bg-canvas text-ink transition-colors hover:bg-dark hover:text-white disabled:opacity-40 disabled:hover:bg-canvas disabled:hover:text-ink cursor-pointer disabled:cursor-not-allowed",
          buttonDim
        )}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
