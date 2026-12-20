import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

const FEATURED_HERO_PRODUCT_HREF =
  "/products/brushless-cordless-hammer-drill-18v-sh50";

export function HeroSection() {
  return (
    <section
      aria-label="معرفی محصول شاخص فروشگاه ابزار شجاعی"
      className="relative h-screen overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(to bottom, #000000 0%, #000000 50%, #1e1e1e 100%)",
      }}
    >
      <Container className="relative z-10 flex h-full flex-col items-center justify-between py-8 sm:py-10 lg:py-12">
        {/* Visual Stage: Monumental Brand Wordmark Behind Centerpiece Tool */}
        <div className="relative flex w-full flex-1 flex-col items-center justify-center">
          {/* Giant Background Brand Typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[4%] sm:top-[6%] lg:top-[5%] flex items-center justify-center select-none"
          >
            <div className="relative inline-flex items-baseline justify-center">
              <span className="whitespace-nowrap text-[clamp(3.25rem,11.5vw,9.5rem)] font-black leading-none tracking-tight text-white">
                ابزار شجاعی
              </span>
              <span className="mr-1.5 sm:mr-2.5 self-end pb-1 sm:pb-3 text-sm sm:text-xl lg:text-3xl font-bold text-brand-on-dark">
                ®
              </span>
            </div>
          </div>

          {/* Centerpiece Flagship Tool Overlapping the Wordmark */}
          <div className="relative z-10 mt-10 sm:mt-14 lg:mt-16 flex flex-col items-center">
            <div className="relative h-[40vh] sm:h-[44vh] lg:h-[48vh] max-h-[430px] min-h-[210px] aspect-[673/858]">
              <Image
                src="/images/hero-drill-cutout.png"
                alt="دریل چکشی شارژی براشلس ۱۸ ولت PRO-18V فروشگاه ابزار شجاعی"
                fill
                priority
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 320px, 360px"
                className="object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.85)]"
              />
            </div>

            {/* Grounded Contact Shadow Under Battery Base */}
            <div
              aria-hidden="true"
              className="-mt-3.5 h-4 w-44 sm:w-56 rounded-full bg-black/85 blur-md"
            />
          </div>
        </div>

        {/* Bottom-Centered Editorial Product Callout */}
        <div className="relative z-20 flex flex-col items-center text-center pb-2 sm:pb-4">
          <span className="inline-flex items-center rounded-md bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80">
            نسل جدید ابزار حرفه‌ای
          </span>

          <h1 className="mt-3 text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white leading-snug">
            دریل چکشی براشلس PRO-18V
            <span className="mt-1 block text-sm sm:text-lg lg:text-xl font-normal text-white/75">
              قدرت صنعتی برای کارگاه‌های تخصصی
            </span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={FEATURED_HERO_PRODUCT_HREF}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-7 text-xs sm:text-sm font-bold text-black transition-colors duration-150 hover:bg-brand hover:text-white"
            >
              <span>بررسی PRO-18V</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/products"
              className="inline-flex h-11 items-center justify-center rounded-full bg-brand px-6 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-hover"
            >
              مشاهده همه محصولات
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
