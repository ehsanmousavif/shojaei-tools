import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/LoginForm";

export const metadata: Metadata = {
  title: "ورود یا ثبت‌نام",
  description: "ورود به حساب کاربری مشتریان فروشگاه ابزار شجاعی",
};

export default function LoginPage() {
  return <LoginForm />;
}
