import type { Metadata } from "next";
import { AddressesManager } from "@/features/account/AddressesManager";

export const metadata: Metadata = {
  title: "مدیریت نشانی‌ها",
  description: "ثبت، ویرایش و انتخاب نشانی پیش‌فرض ارسال در فروشگاه ابزار شجاعی",
};

export default function AccountAddressesPage() {
  return <AddressesManager />;
}
