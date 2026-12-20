import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { CartPageClient } from "@/features/cart/CartPageClient";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "بررسی اقلام انتخاب‌شده و ادامه فرآیند خرید در فروشگاه ابزار شجاعی",
};

export default function CartPage() {
  return (
    <div className="py-8 sm:py-10">
      <Container>
        <Breadcrumbs
          items={[
            { label: "صفحه اصلی", href: "/" },
            { label: "سبد خرید" },
          ]}
        />

        <h1 className="mb-8 text-2xl sm:text-3xl font-extrabold text-ink">
          سبد خرید شما
        </h1>

        <CartPageClient />
      </Container>
    </div>
  );
}
