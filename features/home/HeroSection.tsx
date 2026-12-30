"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { STORE_INFO } from "@/constants/store";
import { HeroBrandMarquee } from "@/features/home/HeroBrandMarquee";
import { useProductSheet } from "@/providers/ProductSheetProvider";

const FEATURED_HERO_PRODUCT_SLUG =
  "brushless-cordless-hammer-drill-18v-sh50";

export function HeroSection() {
  const { openProductSheet } = useProductSheet();

  return (
    <section
      aria-label="معرفی فروشگاه ابزار شجاعی"
      className="relative h-screen min-h-[620px] overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(to bottom, #000000 0%, #000000 50%, #8E1523 100%)",
      }}
    >
      <Container className="relative z-10 flex h-full max-w-[1400px] flex-col items-center justify-center gap-7 sm:gap-8 pt-12 pb-16 sm:pt-14 sm:pb-20">
        {/* Centered Composition: Large drill holds solo, then as it moves to center «ابزار شجاعی» fades in together and parts cleanly around it */}
        <div className="flex w-full flex-col items-center gap-4 sm:gap-5">
          <h1 className="hero-lockup flex w-full items-center justify-center select-none">
            <span className="hero-anim-right relative z-10 whitespace-nowrap text-[length:var(--hero-em)] font-black leading-none tracking-tight text-white">
              ابزار
            </span>

            <div className="hero-anim-center relative z-20 flex shrink-0 flex-col items-center">
              <div className="relative w-[var(--hero-drill-w)] aspect-[673/858]">
                <Image
                  src="/images/hero-drill-cutout.png"
                  alt="دریل چکشی شارژی براشلس ۱۸ ولت PRO-18V فروشگاه ابزار شجاعی"
                  fill
                  priority
                  sizes="(max-width: 640px) 125px, (max-width: 1024px) 205px, 230px"
                  className="object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.85)]"
                />
              </div>

              {/* Grounded Contact Shadow Under Battery Base */}
              <div
                aria-hidden="true"
                className="hero-anim-shadow -mt-3 h-3.5 w-28 sm:w-44 rounded-full bg-black/75 blur-md"
              />
            </div>

            <span className="hero-anim-left relative z-10 whitespace-nowrap text-[length:var(--hero-em)] font-black leading-none tracking-tight text-white">
              شجاعی
            </span>
          </h1>

          <p className="hero-anim-subtitle relative z-20 text-center text-sm sm:text-base md:text-lg font-medium text-white/80">
            {STORE_INFO.tagline}
          </p>
        </div>

        <div className="hero-anim-actions relative z-20 inline-grid grid-cols-2 items-stretch gap-3">
          <Button
            aria-label="مشاهده محصول شاخص PRO-18V"
            onPress={() => openProductSheet(FEATURED_HERO_PRODUCT_SLUG)}
            className="h-11! min-h-11! w-full! rounded-lg! bg-white! px-5! sm:px-6! text-xs sm:text-sm font-bold text-black! transition-colors duration-150 hover:bg-black! hover:text-white!"
          >
            <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
              <span>مشاهده محصول</span>
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
          </Button>

          <Button className="h-11! min-h-11! w-full! rounded-lg! bg-black! p-0! text-xs sm:text-sm font-semibold text-white! ring-1 ring-inset ring-white/20 transition-colors duration-150 hover:bg-white! hover:text-black!">
            <Link
              href="/products"
              className="inline-flex h-full w-full items-center justify-center px-5 sm:px-6 whitespace-nowrap"
            >
              همه محصولات
            </Link>
          </Button>
        </div>
      </Container>

      <HeroBrandMarquee />
    </section>
  );
}
