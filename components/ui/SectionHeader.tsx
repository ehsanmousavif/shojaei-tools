import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  actionHref,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-4 mb-6",
        className
      )}
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
          {title}
        </h2>
        {subtitle ? (
          <p className="text-sm text-ink-secondary">{subtitle}</p>
        ) : null}
      </div>
      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
        >
          <span>{actionLabel}</span>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
