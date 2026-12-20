import type { Metadata } from "next";
import { OrdersListClient } from "@/features/orders/OrdersListClient";

export const metadata: Metadata = {
  title: "سفارش‌های من",
  description: "فهرست و پیگیری سفارش‌های مشتری در فروشگاه ابزار شجاعی",
};

export default function AccountOrdersPage() {
  return <OrdersListClient />;
}
