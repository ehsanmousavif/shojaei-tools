"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  variant?: "light" | "dark";
  className?: string;
  onAfterNavigate?: () => void;
}

export function SearchBar({
  initialQuery = "",
  placeholder = "جستجوی ابزار، برند یا کد کالا (مثلاً دریل، فرز، ترکمتر)...",
  variant = "light",
  className,
  onAfterNavigate,
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [isFocused, setIsFocused] = useState(false);

  const isDark = variant === "dark";

  const suggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (trimmed.length < 2) return [];
    return PRODUCTS.filter((product) =>
      `${product.name} ${product.brand} ${product.sku}`
        .toLowerCase()
        .includes(trimmed)
    ).slice(0, 5);
  }, [query]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    setIsFocused(false);
    onAfterNavigate?.();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/search");
    }
  }

  return (
    <div className={cn("relative w-full", className)}>
      <form onSubmit={handleSubmit} role="search" className="relative flex items-center">
        <Search
          className={cn(
            "pointer-events-none absolute right-3.5 h-4 w-4",
            isDark ? "text-white/55" : "text-ink-muted"
          )}
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => window.setTimeout(() => setIsFocused(false), 180)}
          placeholder={placeholder}
          aria-label="جستجوی محصولات"
          className={cn(
            "h-11 w-full rounded-lg pr-10 pl-20 text-sm transition-colors",
            isDark
              ? "bg-white/10 text-white placeholder:text-white/55 focus:bg-white/15 focus:ring-2 focus:ring-brand/60"
              : "bg-surface text-ink placeholder:text-ink-muted focus:bg-canvas focus:ring-2 focus:ring-brand/30"
          )}
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="پاک کردن متن جستجو"
            className={cn(
              "absolute left-14 flex h-7 w-7 items-center justify-center rounded-md cursor-pointer",
              isDark
                ? "text-white/60 hover:text-white"
                : "text-ink-muted hover:text-ink"
            )}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
        <button
          type="submit"
          className={cn(
            "absolute left-1.5 h-8 rounded-md px-3 text-xs font-semibold text-white transition-colors cursor-pointer",
            isDark
              ? "bg-brand hover:bg-brand-hover"
              : "bg-dark hover:bg-brand"
          )}
        >
          جستجو
        </button>
      </form>

      {isFocused && suggestions.length > 0 ? (
        <div
          className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-line bg-canvas p-2 text-ink"
          role="listbox"
          aria-label="پیشنهادهای جستجو"
        >
          {suggestions.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.slug}`}
              onClick={() => {
                setIsFocused(false);
                onAfterNavigate?.();
              }}
              className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-surface"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">{item.name}</p>
                <p className="text-xs text-ink-muted">{item.brand}</p>
              </div>
              <span className="shrink-0 text-xs font-bold text-brand">
                {formatPrice(item.discountedPrice ?? item.price)}
              </span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
