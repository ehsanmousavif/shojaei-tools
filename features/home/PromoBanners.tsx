import { ArrowLeft, Percent, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SHIPPING_CONFIG } from "@/constants/store";
import { formatPrice } from "@/lib/format";

export function PromoBanners() {
  return (
    <section className="bg-canvas py-10 sm:py-14">
      <Container>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Banner 1: Workshop Discount Code */}
          <div className="flex flex-col justify-between gap-6 rounded-xl bg-dark p-6 sm:p-8 text-white">
            <div className="flex flex-col gap-3">
              <div className="inline-flex w-fit items-center gap-1.5 rounded-md bg-brand px-2.5 py-1 text-xs font-bold text-white">
                <Percent className="h-3.5 w-3.5" aria-hidden="true" />
                <span>تخفیف تجهیز کارگاه</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                تا ۱۰ درصد تخفیف بیشتر با کد{" "}
                <span dir="ltr" className="font-mono text-brand-on-dark">
                  SHUJAEI10
                </span>
              </h2>
              <p className="max-w-md text-sm leading-6 text-white/75">
                برای سفارش‌های بالای ۲ میلیون تومان، کد تخفیف را در مرحله تسویه
                حساب وارد کنید و بلافاصله از تخفیف نقدی بهره‌مند شوید.
              </p>
            </div>
            <div>
              <ButtonLink href="/products?discounted=true" variant="primary" size="md">
                <span>مشاهده کالاهای تخفیف‌دار</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          {/* Banner 2: Free Shipping & Genuine Guarantee */}
          <div className="flex flex-col justify-between gap-6 rounded-xl bg-surface p-6 sm:p-8">
            <div className="flex flex-col gap-3">
              <div className="inline-flex w-fit items-center gap-1.5 rounded-md bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>خرید مطمئن صنعتی</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-snug text-ink">
                ارسال رایگان سفارش‌های بالای{" "}
                {formatPrice(SHIPPING_CONFIG.freeShippingThreshold)}
              </h2>
              <p className="max-w-md text-sm leading-6 text-ink-secondary">
                تمامی ابزارهای برقی و اندازه‌گیری پیش از ارسال توسط واحد کنترل
                کیفیت بررسی شده و با بسته‌بندی ایمن به دست شما می‌رسند.
              </p>
            </div>
            <div>
              <ButtonLink href="/categories/power-tools" variant="secondary" size="md">
                <span>مشاهده ابزارهای برقی و شارژی</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
