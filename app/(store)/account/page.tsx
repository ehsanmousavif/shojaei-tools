import type { Metadata } from "next";
import { AccountOverviewClient } from "@/features/account/AccountOverviewClient";

export const metadata: Metadata = {
  title: "حساب کاربری",
  description: "نمای کلی حساب کاربری، سفارش‌ها و نشانی‌های مشتری در فروشگاه ابزار شجاعی",
};

export default function AccountPage() {
  return <AccountOverviewClient />;
}
