import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { CheckoutClient } from "@/features/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "تسویه حساب و ثبت سفارش",
  description: "انتخاب نشانی تحویل، اعمال کد تخفیف و تایید نهایی سفارش در فروشگاه ابزار شجاعی",
};

export default function CheckoutPage() {
  return (
    <div className="py-8 sm:py-10">
      <Container>
        <Breadcrumbs
          items={[
            { label: "صفحه اصلی", href: "/" },
            { label: "سبد خرید", href: "/cart" },
            { label: "تسویه حساب" },
          ]}
        />

        <h1 className="mb-8 text-2xl sm:text-3xl font-extrabold text-ink">
          تسویه حساب و تایید سفارش
        </h1>

        <CheckoutClient />
      </Container>
    </div>
  );
}
