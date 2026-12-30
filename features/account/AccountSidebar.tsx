"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  LogOut,
  MapPin,
  Package,
  User,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { formatPhoneDisplay } from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";

const ACCOUNT_NAV_ITEMS = [
  { href: "/account", label: "نمای کلی حساب", icon: LayoutDashboard, exact: true },
  { href: "/account/orders", label: "سفارش‌های من", icon: Package, exact: false },
  { href: "/account/addresses", label: "نشانی‌های ثبت‌شده", icon: MapPin, exact: false },
  { href: "/account/profile", label: "اطلاعات حساب کاربری", icon: User, exact: false },
] as const;

export function AccountSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { customer, signOut } = useStore();

  function handleSignOut() {
    signOut();
    router.push("/auth/login");
  }

  return (
    <aside className="flex flex-col gap-4">
      {/* Customer Card */}
      <div className="flex items-center gap-3.5 rounded-2xl bg-dark p-4 text-white">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-base font-extrabold text-white">
          {customer.firstName.slice(0, 1)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-bold text-white">
            {customer.firstName} {customer.lastName}
          </p>
          <p dir="ltr" className="mt-0.5 text-right text-xs text-white/70">
            {formatPhoneDisplay(customer.phone)}
          </p>
        </div>
      </div>

      {/* Navigation Links (horizontal scrollable on mobile, stacked on desktop) */}
      <nav
        aria-label="منوی حساب کاربری"
        className="flex flex-row gap-1.5 overflow-x-auto rounded-2xl bg-surface p-4 lg:flex-col"
      >
        {ACCOUNT_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors",
                isActive
                  ? "bg-canvas text-brand"
                  : "text-ink-secondary hover:bg-surface-strong hover:text-ink"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleSignOut}
          className="flex shrink-0 items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-danger transition-colors hover:bg-danger-bg cursor-pointer lg:mt-2 lg:border-t lg:border-line lg:pt-3"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>خروج از حساب</span>
        </button>
      </nav>
    </aside>
  );
}
