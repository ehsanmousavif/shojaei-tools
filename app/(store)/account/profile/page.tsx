import type { Metadata } from "next";
import { ProfileForm } from "@/features/account/ProfileForm";

export const metadata: Metadata = {
  title: "ویرایش اطلاعات حساب کاربری",
  description: "مدیریت نام، نام خانوادگی و اطلاعات تماس مشتری",
};

export default function AccountProfilePage() {
  return <ProfileForm />;
}
