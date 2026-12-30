import { cn } from "@/lib/cn";

interface LoadingStateProps {
  variant?: "grid" | "list" | "page";
  count?: number;
  label?: string;
  className?: string;
}

export function LoadingState({
  variant = "grid",
  count = 4,
  label = "در حال بارگذاری اطلاعات...",
  className,
}: LoadingStateProps) {
  if (variant === "page") {
    return (
      <div
        className={cn("flex flex-col gap-6 py-8", className)}
        role="status"
        aria-label={label}
      >
        <div className="h-8 w-56 rounded-xl bg-surface-strong animate-pulse" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="h-64 rounded-2xl bg-surface animate-pulse lg:col-span-2" />
          <div className="h-64 rounded-2xl bg-surface animate-pulse" />
        </div>
        <span className="sr-only">{label}</span>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div
        className={cn("flex flex-col gap-4", className)}
        role="status"
        aria-label={label}
      >
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="h-24 w-full rounded-2xl bg-surface animate-pulse"
          />
        ))}
        <span className="sr-only">{label}</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4",
        className
      )}
      role="status"
      aria-label={label}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col gap-3 rounded-3xl bg-surface p-4 animate-pulse"
        >
          <div className="aspect-square w-full rounded-3xl bg-surface-strong" />
          <div className="h-4 w-3/4 rounded-xl bg-surface-strong" />
          <div className="h-4 w-1/2 rounded-xl bg-surface-strong" />
          <div className="mt-2 h-10 w-full rounded-xl bg-surface-strong" />
        </div>
      ))}
      <span className="sr-only">{label}</span>
    </div>
  );
}
