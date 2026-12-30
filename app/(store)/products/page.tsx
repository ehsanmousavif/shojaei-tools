import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { LoadingState } from "@/components/shared/LoadingState";
import { Container } from "@/components/ui/Container";
import { PRODUCTS } from "@/data/products";
import { ProductCatalogView } from "@/features/catalog/ProductCatalogView";
import type { ProductSortOption } from "@/types/product";

export const metadata: Metadata = {
  title: "همه محصولات",
  description:
    "مشاهده، فیلتر و مقایسه کامل ابزارآلات برقی، دستی، اندازه‌گیری، جوشکاری و کارگاهی فروشگاه ابزار شجاعی",
};

const VALID_SORTS: readonly ProductSortOption[] = [
  "popular",
  "newest",
  "price_asc",
  "price_desc",
  "discount",
];

function parseSortParam(value?: string): ProductSortOption {
  return VALID_SORTS.includes(value as ProductSortOption)
    ? (value as ProductSortOption)
    : "popular";
}

async function ProductsCatalogContent({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const sortParam = typeof params.sort === "string" ? params.sort : undefined;
  const discountedOnly = params.discounted === "true";
  const inStockOnly = params.inStock === "true";

  return (
    <ProductCatalogView
      key={`${sortParam ?? "popular"}-${String(discountedOnly)}-${String(inStockOnly)}`}
      products={PRODUCTS}
      initialSort={parseSortParam(sortParam)}
      initialDiscountedOnly={discountedOnly}
      initialInStockOnly={inStockOnly}
    />
  );
}

export default function ProductsPage({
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
            { label: "همه محصولات" },
          ]}
        />

        <div className="mb-8 flex flex-col items-center gap-2 text-center sm:items-start sm:text-start">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink">
            فهرست محصولات فروشگاه
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-ink-secondary">
            ابزار مورد نیاز خود را بر اساس دسته‌بندی، برند، موجودی و قیمت فیلتر
            و مقایسه کنید. کالاهای ناموجود برای اطلاع از مشخصات فنی قابل مشاهده
            هستند.
          </p>
        </div>

        <Suspense fallback={<LoadingState variant="grid" count={8} />}>
          <ProductsCatalogContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </div>
  );
}
