import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  containerClassName?: string;
}

export function Input({
  id,
  label,
  error,
  hint,
  className,
  containerClassName,
  ...rest
}: InputProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", containerClassName)}>
      {label ? (
        <label
          htmlFor={id}
          className="text-sm font-medium text-ink"
        >
          {label}
        </label>
      ) : null}
      <input
        id={id}
        aria-invalid={Boolean(error) || undefined}
        className={cn(
          "h-11 w-full rounded-lg border bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted transition-colors",
          error
            ? "border-danger focus:border-danger"
            : "border-line focus:border-brand",
          "disabled:bg-surface disabled:text-ink-muted disabled:cursor-not-allowed",
          className
        )}
        {...rest}
      />
      {error ? (
        <p className="text-xs font-medium text-danger" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-ink-muted">{hint}</p>
      ) : null}
    </div>
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  containerClassName?: string;
}

export function Textarea({
  id,
  label,
  error,
  hint,
  className,
  containerClassName,
  rows = 3,
  ...rest
}: TextareaProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", containerClassName)}>
      {label ? (
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
        </label>
      ) : null}
      <textarea
        id={id}
        rows={rows}
        aria-invalid={Boolean(error) || undefined}
        className={cn(
          "w-full rounded-lg border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors resize-y",
          error
            ? "border-danger focus:border-danger"
            : "border-line focus:border-brand",
          "disabled:bg-surface disabled:text-ink-muted disabled:cursor-not-allowed",
          className
        )}
        {...rest}
      />
      {error ? (
        <p className="text-xs font-medium text-danger" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-ink-muted">{hint}</p>
      ) : null}
    </div>
  );
}
