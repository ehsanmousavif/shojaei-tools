import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "subtle"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-hover disabled:bg-surface-strong disabled:text-ink-muted",
  secondary:
    "bg-dark text-white hover:bg-dark-elevated disabled:bg-surface-strong disabled:text-ink-muted",
  subtle:
    "bg-surface text-ink hover:bg-surface-strong disabled:opacity-50",
  outline:
    "bg-canvas text-ink border border-line hover:bg-surface disabled:opacity-50",
  ghost:
    "bg-transparent text-ink-secondary hover:bg-surface hover:text-ink disabled:opacity-50",
  danger:
    "bg-danger-bg text-danger hover:bg-danger hover:text-white disabled:opacity-50",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-xs font-semibold gap-1.5 rounded-lg",
  md: "h-11 px-4 text-sm font-semibold gap-2 rounded-lg",
  lg: "h-12 px-6 text-sm sm:text-base font-bold gap-2 rounded-lg",
};

export function getButtonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}): string {
  return cn(
    "inline-flex items-center justify-center whitespace-nowrap transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && "w-full",
    className
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  disabled,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={getButtonClasses({ variant, size, fullWidth, className })}
      {...rest}
    >
      {isLoading ? (
        <span
          className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : null}
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  onClick,
  children,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={getButtonClasses({ variant, size, fullWidth, className })}
    >
      {children}
    </Link>
  );
}
