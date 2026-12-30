"use client";

import Link from "next/link";
import {
  ChevronLeft,
  MapPin,
  Package,
  ShoppingCart,
  UserCheck,
} from "lucide-react";
import { OrderCard } from "@/components/shared/OrderCard";
import { ButtonLink } from "@/components/ui/Button";
import { formatPhoneDisplay, toPersianDigits } from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";

export function AccountOverviewClient() {
  const { customer, addresses, orders, totals } = useStore();

  const defaultAddress =
    addresses.find((addr) => addr.isDefault) ?? addresses[0];
  const activeOrdersCount = orders.filter(
    (order) =>
      order.status !== "delivered" &&
      order.status !== "cancelled" &&
      order.status !== "payment_failed"
  ).length;
  const recentOrders = orders.slice(0, 2);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">
            سلام، {customer.firstName} {customer.lastName}
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            خلاصه وضعیت سفارش‌ها، نشانی‌ها و اطلاعات حساب کاربری شما
          </p>
        </div>
        <ButtonLink href="/products" variant="primary" size="md">
          مشاهده فروشگاه
        </ButtonLink>
      </div>

      {/* Quick KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          href="/account/orders"
          className="flex items-center gap-4 rounded-2xl bg-surface p-4 transition-colors hover:bg-surface-strong"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Package className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-ink-muted">سفارش‌های جاری</p>
            <p className="mt-0.5 text-xl font-extrabold text-ink">
              {toPersianDigits(activeOrdersCount)} سفارش
            </p>
          </div>
        </Link>

        <Link
          href="/account/addresses"
          className="flex items-center gap-4 rounded-2xl bg-surface p-4 transition-colors hover:bg-surface-strong"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-canvas text-ink">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-ink-muted">نشانی‌های ذخیره‌شده</p>
            <p className="mt-0.5 text-xl font-extrabold text-ink">
              {toPersianDigits(addresses.length)} نشانی
            </p>
          </div>
        </Link>

        <Link
          href="/cart"
          className="flex items-center gap-4 rounded-2xl bg-surface p-4 transition-colors hover:bg-surface-strong"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-canvas text-ink">
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-ink-muted">کالا در سبد خرید</p>
            <p className="mt-0.5 text-xl font-extrabold text-ink">
              {toPersianDigits(totals.itemCount)} قلم
            </p>
          </div>
        </Link>
      </div>

      {/* Customer Info + Default Address */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="flex flex-col justify-between gap-4 rounded-2xl bg-surface p-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <UserCheck className="h-4 w-4 text-brand" aria-hidden="true" />
                اطلاعات مشتری
              </h2>
              <Link
                href="/account/profile"
                className="text-xs font-semibold text-brand hover:text-brand-hover"
              >
                ویرایش پروفایل
              </Link>
            </div>

            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">نام و نام خانوادگی</dt>
                <dd className="font-semibold text-ink">
                  {customer.firstName} {customer.lastName}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">شماره موبایل</dt>
                <dd dir="ltr" className="font-semibold text-ink">
                  {formatPhoneDisplay(customer.phone)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">تاریخ عضویت</dt>
                <dd className="font-medium text-ink">{customer.joinedAt}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="flex flex-col justify-between gap-4 rounded-2xl bg-surface p-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                نشانی پیش‌فرض ارسال
              </h2>
              <Link
                href="/account/addresses"
                className="text-xs font-semibold text-brand hover:text-brand-hover"
              >
                مدیریت نشانی‌ها
              </Link>
            </div>

            {defaultAddress ? (
              <div className="flex flex-col gap-1.5 text-sm">
                <p className="font-bold text-ink">{defaultAddress.title}</p>
                <p className="text-xs leading-6 text-ink-secondary">
                  {defaultAddress.province}، {defaultAddress.city}،{" "}
                  {defaultAddress.fullAddress}
                </p>
                <p className="text-xs text-ink-muted">
                  گیرنده: {defaultAddress.recipientName} — کد پستی:{" "}
                  <span dir="ltr">{toPersianDigits(defaultAddress.postalCode)}</span>
                </p>
              </div>
            ) : (
              <p className="text-xs text-ink-muted">
                هنوز نشانی پیش‌فرضی ثبت نشده است.
              </p>
            )}
          </div>
        </section>
      </div>

      {/* Latest Orders */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink">آخرین سفارش‌های شما</h2>
          <Link
            href="/account/orders"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-hover"
          >
            <span>مشاهده همه سفارش‌ها</span>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          {recentOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      </section>
    </div>
  );
}
