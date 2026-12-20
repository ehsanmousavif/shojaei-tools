"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/format";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="صفحه‌بندی محصولات"
      className={cn("mt-8 flex items-center justify-center gap-2", className)}
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="صفحه قبلی"
        className="inline-flex h-10 items-center gap-1 rounded-lg bg-surface px-3 text-sm font-medium text-ink transition-colors hover:bg-surface-strong disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">قبلی</span>
      </button>

      <div className="flex items-center gap-1.5">
        {pages.map((page) => {
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg text-sm font-semibold transition-colors cursor-pointer",
                isActive
                  ? "bg-dark text-white"
                  : "bg-surface text-ink-secondary hover:bg-surface-strong hover:text-ink"
              )}
            >
              {toPersianDigits(page)}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="صفحه بعدی"
        className="inline-flex h-10 items-center gap-1 rounded-lg bg-surface px-3 text-sm font-medium text-ink transition-colors hover:bg-surface-strong disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
      >
        <span className="hidden sm:inline">بعدی</span>
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
