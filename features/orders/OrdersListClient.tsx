"use client";

import { useMemo, useState } from "react";
import { Package } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { OrderCard } from "@/components/shared/OrderCard";
import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";
import type { Order } from "@/types/order";

type OrderFilterTab = "all" | "active" | "delivered" | "issues";

const ORDER_TABS: readonly { id: OrderFilterTab; label: string }[] = [
  { id: "all", label: "همه سفارش‌ها" },
  { id: "active", label: "جاری و در حال پردازش" },
  { id: "delivered", label: "تحویل‌شده" },
  { id: "issues", label: "لغوشده و پرداخت ناموفق" },
];

function matchesTab(order: Order, tab: OrderFilterTab): boolean {
  switch (tab) {
    case "active":
      return (
        order.status === "awaiting_payment" ||
        order.status === "registered_paid" ||
        order.status === "preparing" ||
        order.status === "ready_for_delivery" ||
        order.status === "out_for_delivery"
      );
    case "delivered":
      return order.status === "delivered";
    case "issues":
      return (
        order.status === "cancelled" || order.status === "payment_failed"
      );
    case "all":
    default:
      return true;
  }
}

export function OrdersListClient() {
  const { orders } = useStore();
  const [activeTab, setActiveTab] = useState<OrderFilterTab>("all");

  const filteredOrders = useMemo(
    () => orders.filter((order) => matchesTab(order, activeTab)),
    [orders, activeTab]
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink">سفارش‌های من</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          وضعیت سفارش‌های ثبت‌شده، جزئیات پرداخت و مراحل ارسال را پیگیری کنید.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {ORDER_TABS.map((tab) => {
          const count = orders.filter((order) => matchesTab(order, tab.id)).length;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                isActive
                  ? "bg-dark text-white"
                  : "bg-surface text-ink-secondary hover:bg-surface-strong hover:text-ink"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 text-[11px] font-bold",
                  isActive
                    ? "bg-white/15 text-white"
                    : "bg-canvas text-ink-muted"
                )}
              >
                {toPersianDigits(count)}
              </span>
            </button>
          );
        })}
      </div>

      {filteredOrders.length === 0 ? (
        <EmptyState
          icon={<Package className="h-7 w-7" aria-hidden="true" />}
          title="سفارشی در این بخش وجود ندارد"
          description="در این دسته‌بندی هنوز سفارشی ثبت نشده است."
          actionLabel="مشاهده محصولات فروشگاه"
          actionHref="/products"
        />
      ) : (
        <div className="flex flex-col gap-4">
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
