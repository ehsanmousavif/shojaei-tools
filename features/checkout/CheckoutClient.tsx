"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  MapPin,
  Plus,
  ShoppingBag,
  Tag,
  X,
} from "lucide-react";
import { AddressCard } from "@/components/shared/AddressCard";
import { AddressForm } from "@/components/shared/AddressForm";
import { CartSummary } from "@/components/shared/CartSummary";
import { EmptyState } from "@/components/shared/EmptyState";
import { Price } from "@/components/shared/TomanIcon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SHIPPING_CONFIG } from "@/constants/store";
import { PRODUCTS_BY_ID } from "@/data/products";
import { getEffectivePrice } from "@/lib/catalog";
import { toPersianDigits } from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";
import type { AddressFormValues } from "@/types/customer";

export function CheckoutClient() {
  const router = useRouter();
  const {
    cartItems,
    totals,
    appliedDiscount,
    addresses,
    addAddress,
    applyDiscountCode,
    removeDiscountCode,
    placeSimulatedOrder,
  } = useStore();

  const defaultAddrId =
    addresses.find((addr) => addr.isDefault)?.id ?? addresses[0]?.id ?? "";

  const [selectedAddressId, setSelectedAddressId] = useState<string>(defaultAddrId);
  const [isAddingAddress, setIsAddingAddress] = useState<boolean>(
    addresses.length === 0
  );
  const [couponInput, setCouponInput] = useState<string>("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [confirmedTerms, setConfirmedTerms] = useState<boolean>(true);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const effectiveSelectedId =
    addresses.some((addr) => addr.id === selectedAddressId)
      ? selectedAddressId
      : defaultAddrId;

  const selectedAddress = addresses.find(
    (addr) => addr.id === effectiveSelectedId
  );

  const resolvedItems = cartItems
    .map((item) => {
      const product = PRODUCTS_BY_ID.get(item.productId);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  if (resolvedItems.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag className="h-7 w-7" aria-hidden="true" />}
        title="سبد خرید شما برای تسویه حساب خالی است"
        description="ابتدا ابزارآلات مورد نظر خود را به سبد خرید اضافه کنید، سپس برای انتخاب نشانی و ثبت نهایی به این صفحه بازگردید."
        actionLabel="مشاهده محصولات فروشگاه"
        actionHref="/products"
      />
    );
  }

  function handleAddNewAddress(values: AddressFormValues) {
    const created = addAddress(values);
    setSelectedAddressId(created.id);
    setIsAddingAddress(false);
    setCheckoutError(null);
  }

  function handleApplyCoupon(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = applyDiscountCode(couponInput);
    setCouponFeedback(result);
    if (result.ok) {
      setCouponInput("");
    }
  }

  function handleCheckoutAction(outcome: "success" | "failed") {
    if (!selectedAddress) {
      setCheckoutError("لطفاً ابتدا یک نشانی برای تحویل سفارش انتخاب یا ثبت کنید.");
      return;
    }

    if (!confirmedTerms) {
      setCheckoutError("لطفاً تاییدیه اطلاعات سفارش و مبلغ نهایی را فعال کنید.");
      return;
    }

    setCheckoutError(null);
    setIsSubmitting(true);

    window.setTimeout(() => {
      const order = placeSimulatedOrder({
        addressId: selectedAddress.id,
        outcome,
      });

      if (!order) {
        setIsSubmitting(false);
        setCheckoutError("امکان ثبت سفارش آزمایشی وجود ندارد. سبد خرید را بررسی کنید.");
        return;
      }

      const target =
        outcome === "success"
          ? `/payment/success?orderId=${encodeURIComponent(order.id)}`
          : `/payment/failed?orderId=${encodeURIComponent(order.id)}`;
      router.push(target);
    }, 700);
  }

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      {/* Main Checkout Steps */}
      <div className="flex flex-col gap-6 lg:col-span-8">
        {/* Step 1: Delivery Address */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-dark text-xs font-bold text-white">
                ۱
              </span>
              <h2 className="text-lg font-bold text-ink">
                انتخاب نشانی تحویل سفارش
              </h2>
            </div>

            {!isAddingAddress ? (
              <Button
                variant="subtle"
                size="sm"
                onClick={() => setIsAddingAddress(true)}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>افزودن نشانی جدید</span>
              </Button>
            ) : null}
          </div>

          {isAddingAddress ? (
            <AddressForm
              submitLabel="ثبت و انتخاب این نشانی"
              onSubmit={handleAddNewAddress}
              onCancel={
                addresses.length > 0
                  ? () => setIsAddingAddress(false)
                  : undefined
              }
            />
          ) : null}

          {addresses.length > 0 ? (
            <div className="grid grid-cols-1 gap-3">
              {addresses.map((address) => (
                <AddressCard
                  key={address.id}
                  address={address}
                  selectable
                  selected={address.id === effectiveSelectedId}
                  onSelect={(id) => {
                    setSelectedAddressId(id);
                    setCheckoutError(null);
                  }}
                />
              ))}
            </div>
          ) : null}
        </section>

        {/* Step 2: Review Ordered Items */}
        <section className="flex flex-col gap-4 rounded-2xl bg-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-dark text-xs font-bold text-white">
                ۲
              </span>
              <h2 className="text-lg font-bold text-ink">
                مرور اقلام سفارش ({toPersianDigits(totals.itemCount)} کالا)
              </h2>
            </div>
            <Link
              href="/cart"
              className="text-xs font-semibold text-brand hover:text-brand-hover"
            >
              ویرایش سبد خرید
            </Link>
          </div>

          <ul className="divide-y divide-line">
            {resolvedItems.map(({ product, quantity }) => {
              const effectiveUnitPrice = getEffectivePrice(product);
              return (
                <li
                  key={product.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-0"
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-canvas p-1">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="64px"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-ink">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        تعداد: {toPersianDigits(quantity)} {product.salesUnit} ×{" "}
                        <Price
                          amount={effectiveUnitPrice}
                          iconClassName="size-3.5 mb-0.5"
                        />
                      </p>
                    </div>
                  </div>

                  <Price
                    amount={effectiveUnitPrice * quantity}
                    className="text-sm font-extrabold text-ink"
                    iconClassName="size-3.5 mb-0.5"
                  />
                </li>
              );
            })}
          </ul>
        </section>

        {/* Step 3: Discount Code */}
        <section className="flex flex-col gap-4 rounded-2xl bg-surface p-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-dark text-xs font-bold text-white">
              ۳
            </span>
            <h2 className="text-lg font-bold text-ink">کد تخفیف</h2>
          </div>

          {appliedDiscount ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-success-bg p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-success">
                <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{appliedDiscount.title}</span>
                <Badge tone="success">
                  <span dir="ltr">{appliedDiscount.code}</span>
                </Badge>
              </div>
              <button
                type="button"
                onClick={() => {
                  removeDiscountCode();
                  setCouponFeedback(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-danger hover:underline cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>حذف کد</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleApplyCoupon}
              className="flex flex-col gap-3 sm:flex-row sm:items-start"
            >
              <Input
                id="checkout-coupon"
                placeholder="کد تخفیف (مثلاً SHUJAEI10 یا ABZAR500)"
                dir="ltr"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                containerClassName="flex-1"
              />
              <Button type="submit" variant="secondary" size="md">
                اعمال کد تخفیف
              </Button>
            </form>
          )}

          {couponFeedback ? (
            <p
              role="status"
              className={`text-xs font-medium ${
                couponFeedback.ok ? "text-success" : "text-danger"
              }`}
            >
              {couponFeedback.message}
            </p>
          ) : (
            <p className="text-xs text-ink-muted">
              کدهای نمونه قابل آزمایش:{" "}
              <span dir="ltr" className="font-mono font-semibold text-ink">
                SHUJAEI10
              </span>{" "}
              (۱۰٪) و{" "}
              <span dir="ltr" className="font-mono font-semibold text-ink">
                ABZAR500
              </span>{" "}
              (۵۰۰ هزار تومان)
            </p>
          )}
        </section>

        {/* Step 4: Final Confirmation */}
        <section className="flex flex-col gap-4 rounded-2xl bg-surface p-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-dark text-xs font-bold text-white">
              ۴
            </span>
            <h2 className="text-lg font-bold text-ink">تایید نهایی سفارش</h2>
          </div>

          {selectedAddress ? (
            <div className="flex items-start gap-3 rounded-xl bg-canvas p-4 text-xs sm:text-sm text-ink-secondary">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-bold text-ink">
                  ارسال به: {selectedAddress.title} ({selectedAddress.recipientName})
                </p>
                <p>
                  {selectedAddress.province}، {selectedAddress.city}،{" "}
                  {selectedAddress.fullAddress}
                </p>
                <p className="text-xs text-ink-muted">
                  زمان تقریبی تحویل: {SHIPPING_CONFIG.estimatedDeliveryLabel}
                </p>
              </div>
            </div>
          ) : null}

          <label className="flex items-start gap-2.5 text-sm text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={confirmedTerms}
              onChange={(e) => {
                setConfirmedTerms(e.target.checked);
                if (e.target.checked) setCheckoutError(null);
              }}
              className="mt-1 h-4 w-4 accent-brand cursor-pointer"
            />
            <span className="leading-6">
              اطلاعات اقلام سفارش، نشانی تحویل و مبلغ نهایی{" "}
              <strong className="font-extrabold text-ink">
                <Price
                  amount={totals.payableTotal}
                  iconClassName="size-3.5 mb-0.5"
                />
              </strong>{" "}
              را بررسی و تایید می‌کنم.
            </span>
          </label>

          {checkoutError ? (
            <p role="alert" className="text-xs font-semibold text-danger">
              {checkoutError}
            </p>
          ) : null}
        </section>
      </div>

      {/* Checkout Sticky Summary & Payment CTA */}
      <div className="lg:col-span-4 lg:sticky lg:top-28">
        <CartSummary
          totals={totals}
          appliedDiscount={appliedDiscount}
          title="جزئیات پرداخت نهایی"
        >
          <Button
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isSubmitting}
            onClick={() => handleCheckoutAction("success")}
          >
            <CreditCard className="h-4 w-4" aria-hidden="true" />
            <span className="inline-flex items-center gap-1">
              <span>پرداخت نهایی</span>
              <span>(</span>
              <Price amount={totals.payableTotal} iconClassName="size-4 mb-0.5" />
              <span>)</span>
            </span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            fullWidth
            disabled={isSubmitting}
            onClick={() => handleCheckoutAction("failed")}
          >
            پیش‌نمایش صفحه پرداخت ناموفق
          </Button>

          <p className="flex items-start gap-1.5 pt-1 text-[11px] leading-5 text-ink-muted">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
            <span>
              در این فاز اتصال واقعی به درگاه بانکی فعال نیست و نتیجه پرداخت
              برای بررسی رابط کاربری شبیه‌سازی می‌شود.
            </span>
          </p>
        </CartSummary>
      </div>
    </div>
  );
}
