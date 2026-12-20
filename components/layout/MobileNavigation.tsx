"use client";

import Link from "next/link";
import {
  ChevronLeft,
  LayoutGrid,
  Package,
  Phone,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { SearchBar } from "@/components/shared/SearchBar";
import { STORE_INFO } from "@/constants/store";
import { CATEGORIES } from "@/data/categories";
import { toPersianDigits } from "@/lib/format";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  cartItemCount: number;
  isAuthenticated: boolean;
}

export function MobileNavigation({
  isOpen,
  onClose,
  cartItemCount,
  isAuthenticated,
}: MobileNavigationProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="منوی فروشگاه"
    >
      <div
        className="fixed inset-0 bg-dark/50"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-canvas">
        <div className="flex items-center justify-between bg-dark px-4 py-4 text-white">
          <div className="flex flex-col">
            <span className="text-base font-extrabold">{STORE_INFO.name}</span>
            <span className="text-[11px] text-white/70">
              ابزارآلات صنعتی و کارگاهی
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن منو"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-dark-elevated text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 border-b border-line">
          <SearchBar onAfterNavigate={onClose} />
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-5 grid grid-cols-2 gap-2">
            <Link
              href={isAuthenticated ? "/account" : "/auth/login"}
              onClick={onClose}
              className="flex items-center justify-center gap-2 rounded-lg bg-surface px-3 py-3 text-xs font-semibold text-ink"
            >
              <User className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>{isAuthenticated ? "حساب کاربری" : "ورود / ثبت‌نام"}</span>
            </Link>
            <Link
              href="/cart"
              onClick={onClose}
              className="flex items-center justify-center gap-2 rounded-lg bg-surface px-3 py-3 text-xs font-semibold text-ink"
            >
              <ShoppingCart className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>سبد خرید ({toPersianDigits(cartItemCount)})</span>
            </Link>
          </div>

          <div className="flex flex-col gap-1">
            <Link
              href="/products"
              onClick={onClose}
              className="flex items-center justify-between rounded-lg bg-dark px-3.5 py-3 text-sm font-bold text-white"
            >
              <span className="inline-flex items-center gap-2">
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                همه محصولات فروشگاه
              </span>
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Link>

            <p className="mt-4 mb-2 px-1 text-xs font-bold text-ink-muted">
              دسته‌بندی ابزارها
            </p>

            {CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="rounded-lg bg-surface p-3 mb-2"
              >
                <Link
                  href={`/categories/${category.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between text-sm font-bold text-ink"
                >
                  <span>{category.name}</span>
                  <ChevronLeft className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </Link>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {category.subcategories.map((sub) => (
                    <Link
                      key={sub.id}
                      href={`/categories/${category.slug}?subcategory=${sub.slug}`}
                      onClick={onClose}
                      className="rounded-md bg-canvas px-2.5 py-1 text-xs text-ink-secondary"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <Link
              href="/account/orders"
              onClick={onClose}
              className="mt-2 flex items-center justify-between rounded-lg bg-surface px-3.5 py-3 text-sm font-semibold text-ink"
            >
              <span className="inline-flex items-center gap-2">
                <Package className="h-4 w-4 text-brand" aria-hidden="true" />
                پیگیری سفارش‌ها
              </span>
              <ChevronLeft className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="border-t border-line bg-surface p-4">
          <a
            href={STORE_INFO.phoneHref}
            className="flex items-center justify-between text-xs font-semibold text-ink"
          >
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
              مشاوره خرید و پشتیبانی
            </span>
            <span dir="ltr">{STORE_INFO.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
