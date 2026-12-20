"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  Phone,
  ShoppingCart,
  Truck,
  User,
  Wrench,
} from "lucide-react";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { SearchBar } from "@/components/shared/SearchBar";
import { SHIPPING_CONFIG, STORE_INFO } from "@/constants/store";
import { formatPrice, toPersianDigits } from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";

export function StoreHeader() {
  const { totals, isAuthenticated, customer } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-40 bg-dark text-white">
      {/* Top Industrial Utility Bar */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 truncate">
            <Truck
              className="h-3.5 w-3.5 shrink-0 text-brand-on-dark"
              aria-hidden="true"
            />
            <span className="truncate text-white/85">
              ارسال رایگان برای سفارش‌های بالای{" "}
              {formatPrice(SHIPPING_CONFIG.freeShippingThreshold)}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 shrink-0 text-white/75">
            <span>ضمانت اصالت و سلامت فیزیکی ابزار</span>
            <span className="h-3 w-px bg-white/15" aria-hidden="true" />
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-on-dark transition-colors"
            >
              <Phone
                className="h-3.5 w-3.5 text-brand-on-dark"
                aria-hidden="true"
              />
              <span dir="ltr">{STORE_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Black Header Row */}
      <div className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="باز کردن منوی ناوبری"
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/15 lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand text-white">
              <Wrench className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-white leading-tight">
                {STORE_INFO.name}
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-white/60">
                تجهیزات و ابزارآلات تخصصی
              </span>
            </div>
          </Link>
        </div>

        <div className="hidden md:block flex-1 max-w-xl">
          <SearchBar variant="dark" />
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href={isAuthenticated ? "/account" : "/auth/login"}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-white/10 px-3 sm:px-4 text-sm font-semibold text-white transition-colors hover:bg-white/15"
          >
            <User className="h-4 w-4 text-white/80" aria-hidden="true" />
            <span className="hidden sm:inline">
              {isAuthenticated
                ? `${customer.firstName} ${customer.lastName}`
                : "ورود / ثبت‌نام"}
            </span>
          </Link>

          <Link
            href="/cart"
            aria-label={`سبد خرید با ${toPersianDigits(totals.itemCount)} کالا`}
            className="relative inline-flex h-11 items-center gap-2 rounded-lg bg-brand px-3.5 sm:px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">سبد خرید</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-white px-1.5 text-xs font-bold text-black">
              {toPersianDigits(totals.itemCount)}
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="px-4 pb-3 md:hidden">
        <SearchBar variant="dark" />
      </div>

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        cartItemCount={totals.itemCount}
        isAuthenticated={isAuthenticated}
      />
    </header>
  );
}
