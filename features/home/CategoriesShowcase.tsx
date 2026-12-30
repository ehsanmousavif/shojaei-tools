"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronLeft } from "lucide-react";
import CircularCarousel, {
  type CircularCarouselItem,
} from "@/components/shared/CircularCarousel";
import { Container } from "@/components/ui/Container";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { toPersianDigits } from "@/lib/format";

export function CategoriesShowcase() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const carouselItems = useMemo<CircularCarouselItem[]>(
    () =>
      CATEGORIES.map((category) => {
        const count = PRODUCTS.filter(
          (product) => product.categorySlug === category.slug,
        ).length;

        return {
          src: category.image,
          alt: category.name,
          title: category.name,
          subtitle: `${toPersianDigits(count)} محصول تخصصی`,
        };
      }),
    [],
  );

  const activeCategory = CATEGORIES[activeIndex] ?? CATEGORIES[0];

  function handleItemClick(_item: CircularCarouselItem, index: number) {
    const clickedCategory = CATEGORIES[index];
    if (!clickedCategory) return;

    if (index === activeIndex) {
      router.push(`/categories/${clickedCategory.slug}`);
    } else {
      setActiveIndex(index);
    }
  }

  return (
    <section
      aria-label="دسته‌بندی‌های اصلی محصولات"
      className="bg-canvas py-14 sm:py-18 text-ink"
    >
      <Container>
        <div className="mb-6 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:flex-wrap sm:items-end sm:gap-4 sm:text-start">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <span className="text-xs font-semibold text-brand">
              انتخاب تخصصی بر اساس کاربری
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              دسته‌بندی‌های اصلی محصولات
            </h2>
            <p className="text-sm text-ink-secondary">
              برای مرور دسته‌بندی‌ها بکشید و برای ورود به دسته فعال کلیک کنید
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
          >
            <span>مشاهده همه کالاها</span>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>

      {/* 3D Circular Carousel — White Stage, Transparent Tool Cutouts, Generous Spacing */}
      <div className="relative h-[440px] sm:h-[500px] lg:h-[540px] w-full bg-canvas">
        <CircularCarousel
          items={carouselItems}
          cardWidth={300}
          gap={280}
          tilt={-15}
          perspective={1420}
          speed={10}
          momentum={0.75}
          parallax={0.16}
          stretch={0.65}
          captions={true}
          cornerRadius={16}
          innerShade={1}
          fadeColor="#ffffff"
          onChange={setActiveIndex}
          onItemClick={handleItemClick}
          className="text-ink"
        />
      </div>

      {/* Active Category Quick Action & Subcategory Links */}
      <Container className="mt-4 flex flex-col items-center gap-4 text-center">
        {activeCategory ? (
          <>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {activeCategory.subcategories.map((sub) => (
                <Link
                  key={sub.id}
                  href={`/categories/${activeCategory.slug}?subcategory=${sub.slug}`}
                  className="rounded-xl bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface-strong hover:text-ink"
                >
                  {sub.name}
                </Link>
              ))}
            </div>

            <Link
              href={`/categories/${activeCategory.slug}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              <span>مشاهده</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        ) : null}
      </Container>
    </section>
  );
}
