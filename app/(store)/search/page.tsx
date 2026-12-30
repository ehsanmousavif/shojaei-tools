import type { Metadata } from "next";
import { Suspense } from "react";
import { Search } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingState } from "@/components/shared/LoadingState";
import { SearchBar } from "@/components/shared/SearchBar";
import { Container } from "@/components/ui/Container";
import { PRODUCTS } from "@/data/products";
import { ProductCatalogView } from "@/features/catalog/ProductCatalogView";
import { filterAndSortProducts } from "@/lib/catalog";
import { toPersianDigits } from "@/lib/format";

export const metadata: Metadata = {
  title: "جستجوی محصولات",
  description: "جستجو در میان ابزارآلات تخصصی فروشگاه ابزار شجاعی",
};

async function SearchResultsContent({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim() : "";

  const matches = query
    ? filterAndSortProducts(PRODUCTS, { query })
    : [];

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl bg-surface p-4">
        <div className="mb-4 flex flex-col items-center gap-1 text-center sm:items-start sm:text-start">
          <h1 className="text-2xl font-extrabold text-ink">
            {query ? `نتایج جستجو برای «${query}»` : "جستجوی محصولات"}
          </h1>
          <p className="text-sm text-ink-secondary">
            {query
              ? `${toPersianDigits(matches.length)} محصول مطابق با عبارت جستجو یافت شد.`
              : "نام ابزار، برند یا کد کالا را در کادر زیر وارد کنید."}
          </p>
        </div>
        <div className="max-w-2xl">
          <SearchBar key={query} initialQuery={query} />
        </div>
      </div>

      {!query ? (
        <EmptyState
          icon={<Search className="h-7 w-7" aria-hidden="true" />}
          title="عبارتی برای جستجو وارد کنید"
          description="می‌توانید نام ابزار (مانند دریل، مینی‌فرز، اینورتر جوش، ترکمتر)، نام برند یا کد فنی کالا را جستجو کنید."
          actionLabel="مشاهده همه محصولات"
          actionHref="/products"
        />
      ) : matches.length === 0 ? (
        <EmptyState
          icon={<Search className="h-7 w-7" aria-hidden="true" />}
          title={`نتیجه‌ای برای «${query}» پیدا نشد`}
          description="املای کلمه را بررسی کنید، عبارت کوتاه‌تری جستجو نمایید یا از فهرست کامل محصولات بازدید کنید."
          actionLabel="مشاهده همه محصولات"
          actionHref="/products"
        />
      ) : (
        <ProductCatalogView
          key={query}
          products={PRODUCTS}
          initialQuery={query}
          showCategoryNavigation={false}
          emptyTitle="با فیلترهای انتخاب‌شده کالایی باقی نماند"
          emptyDescription="برای مشاهده نتایج جستجو، فیلترهای جانبی را پاک کنید."
        />
      )}
    </div>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="py-8 sm:py-10">
      <Container>
        <Breadcrumbs
          items={[
            { label: "صفحه اصلی", href: "/" },
            { label: "جستجوی محصولات" },
          ]}
        />

        <Suspense fallback={<LoadingState variant="grid" count={4} />}>
          <SearchResultsContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </div>
  );
}
