import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { PRODUCTS } from "@/data/products";
import { AboutVideoSection } from "@/features/home/AboutVideoSection";
import { CategoriesShowcase } from "@/features/home/CategoriesShowcase";
import { FaqSection } from "@/features/home/FaqSection";
import { HeroSection } from "@/features/home/HeroSection";
import { ProductShelf } from "@/features/home/ProductShelf";
import { PromoBanners } from "@/features/home/PromoBanners";

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((product) => product.isFeatured).slice(
    0,
    4
  );
  const specialOffers = PRODUCTS.filter(
    (product) => product.isSpecialOffer && product.discountedPrice
  ).slice(0, 4);
  const popularProducts = PRODUCTS.filter((product) => product.isPopular).slice(
    0,
    4
  );
  const newArrivals = PRODUCTS.filter((product) => product.isNewArrival).slice(
    0,
    4
  );

  return (
    <>
      <HeroSection />

      <ScrollReveal>
        <CategoriesShowcase />
      </ScrollReveal>

      <ScrollReveal>
        <ProductShelf
          title="محصولات برگزیده شجاعی"
          subtitle="ابزارهای منتخب با بالاترین کیفیت ساخت و رضایت صنعت‌گران"
          actionLabel="مشاهده همه محصولات"
          actionHref="/products"
          products={featuredProducts}
          surfaceVariant="canvas"
        />
      </ScrollReveal>

      <ScrollReveal>
        <ProductShelf
          title="پیشنهادهای ویژه و تخفیف‌دار"
          subtitle="فرصت خرید ابزارهای تخصصی با قیمت استثنایی"
          actionLabel="همه تخفیف‌ها"
          actionHref="/products?discounted=true"
          products={specialOffers}
          surfaceVariant="canvas"
        />
      </ScrollReveal>

      <AboutVideoSection />

      <ScrollReveal>
        <PromoBanners />
      </ScrollReveal>

      <ScrollReveal>
        <ProductShelf
          title="پرفروش‌ترین ابزارها"
          subtitle="انتخاب اول کارگاه‌ها، تعمیرگاه‌ها و پیمانکاران ساختمانی"
          actionLabel="مشاهده پرفروش‌ها"
          actionHref="/products?sort=popular"
          products={popularProducts}
          surfaceVariant="canvas"
        />
      </ScrollReveal>

      <ScrollReveal>
        <ProductShelf
          title="جدیدترین محصولات فروشگاه"
          subtitle="تازه‌ترین ابزارآلات و تجهیزات اضافه‌شده به انبار"
          actionLabel="مشاهده جدیدترین‌ها"
          actionHref="/products?sort=newest"
          products={newArrivals}
          surfaceVariant="canvas"
        />
      </ScrollReveal>

      <ScrollReveal>
        <FaqSection />
      </ScrollReveal>
    </>
  );
}
