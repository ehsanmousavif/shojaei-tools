"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Percent } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { cn } from "@/lib/cn";

export function MainNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="منوی اصلی دسته‌بندی‌ها"
      className="hidden lg:block bg-surface border-t border-line/70"
    >
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 overflow-x-auto">
          <Link
            href="/products"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap",
              pathname === "/products"
                ? "bg-dark text-white"
                : "text-ink hover:bg-surface-strong"
            )}
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span>همه محصولات</span>
          </Link>

          <span className="mx-1 h-4 w-px bg-line" aria-hidden="true" />

          {CATEGORIES.map((category) => {
            const href = `/categories/${category.slug}`;
            const isActive = pathname === href;
            return (
              <Link
                key={category.id}
                href={href}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-brand-soft font-semibold text-brand"
                    : "text-ink-secondary hover:bg-surface-strong hover:text-ink"
                )}
              >
                {category.name}
              </Link>
            );
          })}
        </div>

        <Link
          href="/products?discounted=true"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-bold text-brand transition-colors hover:bg-brand hover:text-white"
        >
          <Percent className="h-3.5 w-3.5" aria-hidden="true" />
          <span>پیشنهادهای ویژه</span>
        </Link>
      </div>
    </nav>
  );
}
