"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingCart, User, Wrench } from "lucide-react";
import { CardNav, type CardNavItem } from "@/components/shared/CardNav";
import { STORE_INFO } from "@/constants/store";
import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";

export function StoreHeader() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const { totals, isAuthenticated, customer } = useStore();

  const navItems = useMemo<CardNavItem[]>(
    () => [
      {
        label: "دسته‌بندی ابزارها",
        description: "ابزارآلات تخصصی کارگاهی، ساختمانی و صنعتی",
        bgColor: "#8E1523",
        textColor: "#ffffff",
        links: [
          { label: "ابزار برقی و شارژی", href: "/categories/power-tools" },
          { label: "ابزار دستی صنعتی", href: "/categories/hand-tools" },
          { label: "اندازه‌گیری و لیزری", href: "/categories/measuring-tools" },
          { label: "جوشکاری، کارگاه و بادی", href: "/categories/welding-cutting" },
        ],
      },
      {
        label: "فروشگاه و جستجو",
        description: "مرور محصولات، پیشنهادهای ویژه و سبد خرید",
        bgColor: "#171719",
        textColor: "#f4f4f5",
        links: [
          { label: "همه محصولات فروشگاه", href: "/products" },
          { label: "پیشنهادهای شگفت‌انگیز", href: "/products?discounted=true" },
          { label: "جستجوی ابزار و کد کالا", href: "/search" },
          {
            label: `سبد خرید (${toPersianDigits(totals.itemCount)})`,
            href: "/cart",
          },
        ],
      },
      {
        label: "حساب کاربری و سفارش‌ها",
        description: isAuthenticated
          ? `${customer.firstName} ${customer.lastName} — مدیریت حساب و پیگیری سفارش`
          : "ورود به حساب کاربری و پیگیری وضعیت سفارش‌ها",
        bgColor: "#0c0c0e",
        textColor: "#f4f4f5",
        links: [
          { label: "نمای کلی حساب", href: "/account" },
          { label: "سفارش‌های من", href: "/account/orders" },
          { label: "نشانی‌های ثبت‌شده", href: "/account/addresses" },
          {
            label: isAuthenticated ? "ویرایش پروفایل" : "ورود / ثبت‌نام",
            href: isAuthenticated ? "/account/profile" : "/auth/login",
          },
        ],
      },
    ],
    [customer.firstName, customer.lastName, isAuthenticated, totals.itemCount]
  );

  return (
    <header
      className={cn(
        "z-40 bg-transparent px-4 pt-4 pb-3 sm:px-6",
        isHomePage ? "absolute inset-x-0 top-0" : "relative"
      )}
    >
      <CardNav
        logo={
          <span className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-white">
              <Wrench className="h-4 w-4" aria-hidden="true" />
            </span>
            <span
              className={cn(
                "text-sm sm:text-base font-extrabold tracking-tight",
                isHomePage ? "text-white" : "text-ink"
              )}
            >
              {STORE_INFO.name}
            </span>
          </span>
        }
        logoAlt={STORE_INFO.name}
        logoHref="/"
        items={navItems}
        theme={isHomePage ? "dark" : "light"}
        surface="transparent"
        bordered
        cardEffect="rise"
        accentColor="#8E1523"
        maxWidth={960}
        cardHeight={196}
        linkComponent={Link}
        trailingActions={
          <>
            <Link
              href="/search"
              aria-label="جستجوی محصولات"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg transition-colors",
                isHomePage
                  ? "text-white/75 hover:bg-white/10 hover:text-white"
                  : "text-ink/75 hover:bg-black/5 hover:text-ink"
              )}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={isAuthenticated ? "/account" : "/auth/login"}
              aria-label={isAuthenticated ? "حساب کاربری" : "ورود و ثبت‌نام"}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg transition-colors",
                isHomePage
                  ? "text-white/75 hover:bg-white/10 hover:text-white"
                  : "text-ink/75 hover:bg-black/5 hover:text-ink"
              )}
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        }
        cta={{
          href: "/cart",
          ariaLabel: `سبد خرید با ${toPersianDigits(totals.itemCount)} کالا`,
          label: (
            <>
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              <span>سبد خرید</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-xl bg-white px-1.5 text-xs font-bold text-black">
                {toPersianDigits(totals.itemCount)}
              </span>
            </>
          ),
        }}
      />
    </header>
  );
}
