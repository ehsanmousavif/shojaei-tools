"use client";

import { Accordion } from "@heroui/react";
import {
  ChevronDown,
  PackageCheck,
  Phone,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { STORE_INFO } from "@/constants/store";
import { HOME_FAQ_ITEMS, type FaqItem } from "@/data/faq";

const FAQ_ICONS: Record<FaqItem["icon"], typeof ShoppingBag> = {
  "shopping-bag": ShoppingBag,
  truck: Truck,
  "shield-check": ShieldCheck,
  wrench: Wrench,
  "rotate-ccw": RotateCcw,
  "package-check": PackageCheck,
};

export function FaqSection() {
  return (
    <section
      aria-label="سوالات متداول فروشگاه ابزار شجاعی"
      className="bg-canvas py-14 sm:py-18 border-t border-line"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Right Column: Heading & Direct Support */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-start">
              <span className="text-xs font-semibold text-brand">
                راهنمای خرید و پشتیبانی
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
                سوالات متداول
              </h2>
              <p className="text-sm leading-7 text-ink-secondary">
                پاسخ پرتکرارترین پرسش‌های مشتریان درباره ثبت سفارش، ارسال،
                گارانتی و انتخاب ابزار مناسب کارگاه.
              </p>
            </div>

            <div className="rounded-2xl bg-surface p-4 text-center sm:text-start">
              <p className="text-sm font-bold text-ink">
                پاسخ سوال خود را پیدا نکردید؟
              </p>
              <p className="mt-1 text-xs leading-6 text-ink-secondary">
                کارشناسان فروش ابزار شجاعی در ساعات کاری پاسخگوی سوالات فنی شما
                هستند.
              </p>
              <a
                href={STORE_INFO.phoneHref}
                className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-dark px-4 text-xs font-semibold text-white transition-colors hover:bg-brand"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span dir="ltr">{STORE_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Left Column: HeroUI v3 Accordion */}
          <div className="lg:col-span-8">
            <Accordion
              variant="surface"
              defaultExpandedKeys={[HOME_FAQ_ITEMS[0].id]}
              className="w-full"
            >
              {HOME_FAQ_ITEMS.map((item) => {
                const Icon = FAQ_ICONS[item.icon];
                return (
                  <Accordion.Item key={item.id} id={item.id}>
                    <Accordion.Heading>
                      <Accordion.Trigger className="p-4 text-sm sm:text-base font-bold text-ink">
                        <span className="me-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-canvas text-brand">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="flex-1 leading-6">{item.question}</span>
                        <Accordion.Indicator className="ms-3 text-ink-muted">
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </Accordion.Indicator>
                      </Accordion.Trigger>
                    </Accordion.Heading>
                    <Accordion.Panel>
                      <Accordion.Body className="p-4 pt-0 ps-15 text-sm leading-7 text-ink-secondary">
                        {item.answer}
                      </Accordion.Body>
                    </Accordion.Panel>
                  </Accordion.Item>
                );
              })}
            </Accordion>
          </div>
        </div>
      </Container>
    </section>
  );
}
