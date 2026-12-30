"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, Pause, Play, Volume2, Wrench } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { STORE_INFO } from "@/constants/store";

const HIGHLIGHTS = [
  { value: "+۱۵ سال", label: "تجربه تخصصی تامین ابزارآلات صنعتی و کارگاهی" },
  { value: "۱۰۰٪ اصلی", label: "ضمانت اصالت و کنترل فنی پیش از ارسال" },
  { value: "سراسر ایران", label: "بسته‌بندی ایمن و ارسال سریع به تمام استان‌ها" },
  { value: "گارانتی معتبر", label: "ضمانت رسمی شرکتی و خدمات پس از فروش مطمئن" },
] as const;

export function AboutVideoSection() {
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  return (
    <section
      aria-label="درباره فروشگاه ابزار شجاعی و معرفی ویدیویی"
      className="bg-canvas py-14 sm:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Right Column (RTL Start): Store Story & Technical Highlights */}
          <ScrollReveal variant="right" className="lg:col-span-6">
            <div className="flex flex-col items-center gap-5 text-center sm:items-start sm:text-start">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-soft px-3.5 py-1.5 text-xs font-bold text-brand">
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                <span>درباره {STORE_INFO.name}</span>
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-ink">
                انتخاب حرفه‌ای‌ها برای تجهیز دقیق کارگاه و پروژه
              </h2>

              <p className="text-sm sm:text-base leading-8 text-ink-secondary">
                فروشگاه ابزار شجاعی با تمرکز بر نیاز واقعی صنعت‌گران،
                تعمیرکاران و پیمانکاران ساختمانی، مجموعه‌ای گلچین‌شده از
                ابزارآلات برقی، شارژی، دستی، جوشکاری و اندازه‌گیری را با مشاوره
                تخصصی و قیمت شفاف عرضه می‌کند. هر دستگاه پیش از ارسال توسط
                کارشناسان فنی از نظر سلامت فیزیکی و عملکرد بررسی می‌شود.
              </p>

              <div className="grid w-full grid-cols-2 gap-3 pt-2">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item.value}
                    className="flex flex-col items-center gap-1 rounded-2xl bg-surface p-4 text-center sm:items-start sm:text-start"
                  >
                    <span className="text-lg font-extrabold text-brand">
                      {item.value}
                    </span>
                    <span className="text-xs leading-5 text-ink-secondary">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2 sm:justify-start">
                <ButtonLink href="/products" variant="secondary" size="lg">
                  <span>مشاهده کاتالوگ محصولات</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                  <CheckCircle2
                    className="h-4 w-4 text-brand shrink-0"
                    aria-hidden="true"
                  />
                  <span>پشتیبانی تخصصی پیش از خرید</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Left Column (RTL End): Interactive Video Showcase */}
          <ScrollReveal variant="left" delayMs={120} className="lg:col-span-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-dark ring-1 ring-black/10">
              <Image
                src="/images/hero-workshop.jpg"
                alt="ویدیوی معرفی کارگاه تست و کنترل کیفیت فروشگاه ابزار شجاعی"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover transition-transform duration-700 ${
                  isPlayingPreview ? "scale-105 opacity-45" : "opacity-80"
                }`}
              />

              {/* Subtle bottom gradient for crisp controls readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.22) 55%, rgba(0,0,0,0.35) 100%)",
                }}
              />

              {/* Top Video Meta Badge */}
              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2 text-xs text-white/90">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-black/55 px-3 py-1 font-semibold backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-brand" />
                  <span>ویدیوی معرفی فروشگاه</span>
                </span>
                <span className="rounded-xl bg-black/55 px-3 py-1 font-mono text-[11px] backdrop-blur-sm">
                  ۰۲:۳۰
                </span>
              </div>

              {/* Center Play / Active Preview State */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white">
                <button
                  type="button"
                  onClick={() => setIsPlayingPreview((prev) => !prev)}
                  aria-label={
                    isPlayingPreview
                      ? "توقف پیش‌نمایش ویدیو"
                      : "پخش ویدیوی معرفی فروشگاه ابزار شجاعی"
                  }
                  className="flex h-16 w-16 sm:h-18 sm:w-18 items-center justify-center rounded-full bg-brand text-white transition-transform duration-200 hover:scale-105 hover:bg-brand-hover cursor-pointer"
                >
                  {isPlayingPreview ? (
                    <Pause className="h-7 w-7 fill-current" aria-hidden="true" />
                  ) : (
                    <Play
                      className="h-7 w-7 fill-current translate-x-[-1px]"
                      aria-hidden="true"
                    />
                  )}
                </button>

                {isPlayingPreview ? (
                  <div className="mt-4 max-w-sm rounded-2xl bg-black/65 p-4 text-xs leading-5 text-white/90 backdrop-blur-sm">
                    <p className="font-bold">پیش‌نمایش پخش‌کننده ویدیو فعال است</p>
                    <p className="mt-0.5 text-white/70">
                      پس از اتصال به سرویس رسانه بک‌اند، ویدیوی HD معرفی انبار و
                      تست ابزار در این بخش پخش می‌شود.
                    </p>
                  </div>
                ) : null}
              </div>

              {/* Bottom Caption & Progress Bar */}
              <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2 text-white">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="truncate font-semibold">
                    آشنایی با استانداردهای کنترل فنی و ارسال ابزار شجاعی
                  </span>
                  <Volume2 className="h-4 w-4 shrink-0 text-white/75" aria-hidden="true" />
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/25">
                  <div
                    className={`h-full rounded-full bg-brand transition-all duration-700 ${
                      isPlayingPreview ? "w-2/5" : "w-0"
                    }`}
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
