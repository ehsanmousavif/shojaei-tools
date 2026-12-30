import { ArrowLeft, Percent, ShieldCheck } from "lucide-react";
import { Price } from "@/components/shared/TomanIcon";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SHIPPING_CONFIG } from "@/constants/store";

export function PromoBanners() {
  return (
    <section className="bg-canvas py-10 sm:py-14">
      <Container>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Banner 1: Workshop Discount Code */}
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-brand p-4 text-center text-white sm:items-start sm:text-start">
            <div className="flex flex-col items-center gap-3 sm:items-start">
              <div className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-white/15 px-2.5 py-1 text-xs font-bold text-white">
                <Percent className="h-3.5 w-3.5" aria-hidden="true" />
                <span>تخفیف تجهیز کارگاه</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-snug text-white">
                تا ۱۰ درصد تخفیف بیشتر با کد{" "}
                <span
                  dir="ltr"
                  className="rounded-lg bg-white/15 px-2 py-0.5 font-mono text-white"
                >
                  SHUJAEI10
                </span>
              </h2>
              <p className="max-w-md text-sm leading-6 text-white">
                برای سفارش‌های بالای ۲ میلیون تومان، کد تخفیف را در مرحله تسویه
                حساب وارد کنید و بلافاصله از تخفیف نقدی بهره‌مند شوید.
              </p>
            </div>
            <div>
              <ButtonLink
                href="/products?discounted=true"
                variant="outline"
                size="md"
                className="border-transparent bg-white text-ink hover:bg-white/90"
              >
                <span>مشاهده کالاهای تخفیف‌دار</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          {/* Banner 2: Free Shipping & Genuine Guarantee */}
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-brand p-4 text-center text-white sm:items-start sm:text-start">
            <div className="flex flex-col items-center gap-3 sm:items-start">
              <div className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-white/15 px-2.5 py-1 text-xs font-bold text-white">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>خرید مطمئن صنعتی</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-snug text-white">
                ارسال رایگان سفارش‌های بالای{" "}
                <Price
                  amount={SHIPPING_CONFIG.freeShippingThreshold}
                  iconClassName="size-5 mb-0.5"
                />
              </h2>
              <p className="max-w-md text-sm leading-6 text-white">
                تمامی ابزارهای برقی و اندازه‌گیری پیش از ارسال توسط واحد کنترل
                کیفیت بررسی شده و با بسته‌بندی ایمن به دست شما می‌رسند.
              </p>
            </div>
            <div>
              <ButtonLink
                href="/categories/power-tools"
                variant="outline"
                size="md"
                className="border-transparent bg-white text-ink hover:bg-white/90"
              >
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
