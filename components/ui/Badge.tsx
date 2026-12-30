import type { ReactNode } from "react";
import type { SemanticTone } from "@/constants/order-status";
import { cn } from "@/lib/cn";

export type BadgeTone = SemanticTone | "brand" | "brand-solid" | "dark";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-surface-strong text-ink-secondary",
  info: "bg-info-bg text-info",
  warning: "bg-warning-bg text-warning",
  success: "bg-success-bg text-success",
  danger: "bg-danger-bg text-danger",
  brand: "bg-brand-soft text-brand",
  "brand-solid": "bg-brand text-white",
  dark: "bg-dark text-white",
};

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = "neutral", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold leading-none whitespace-nowrap",
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
