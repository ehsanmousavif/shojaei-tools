"use client";

import { useMemo, useState } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { CategoryNavigation } from "@/components/shared/CategoryNavigation";
import { EmptyState } from "@/components/shared/EmptyState";
import { Pagination } from "@/components/shared/Pagination";
import { ProductCard } from "@/components/shared/ProductCard";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { PAGINATION_CONFIG, PRODUCT_SORT_OPTIONS } from "@/constants/store";
import { getAllBrands } from "@/data/products";
import { filterAndSortProducts, paginateItems } from "@/lib/catalog";
import { toPersianDigits } from "@/lib/format";
import type { Product, ProductSortOption } from "@/types/product";

interface ProductCatalogViewProps {
  products: readonly Product[];
  categorySlug?: string;
  initialSubcategory?: string;
  initialQuery?: string;
  initialSort?: ProductSortOption;
  initialDiscountedOnly?: boolean;
  initialInStockOnly?: boolean;
  showCategoryNavigation?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

const ALL_BRANDS = getAllBrands();

export function ProductCatalogView({
  products,
  categorySlug,
  initialSubcategory,
  initialQuery,
  initialSort = "popular",
  initialDiscountedOnly = false,
  initialInStockOnly = false,
  showCategoryNavigation = true,
  emptyTitle = "محصولی مطابق با فیلترهای انتخابی یافت نشد",
  emptyDescription = "می‌توانید فیلترها را تغییر دهید یا همه محصولات فروشگاه را مشاهده کنید.",
}: ProductCatalogViewProps) {
  const [subcategory, setSubcategory] = useState<string | undefined>(
    initialSubcategory
  );
  const [sort, setSort] = useState<ProductSortOption>(initialSort);
  const [inStockOnly, setInStockOnly] = useState<boolean>(initialInStockOnly);
  const [discountedOnly, setDiscountedOnly] = useState<boolean>(
    initialDiscountedOnly
  );
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  const availableBrands = useMemo(() => {
    const scoped = categorySlug
      ? products.filter((p) => p.categorySlug === categorySlug)
      : products;
    const set = new Set(scoped.map((p) => p.brand));
    return ALL_BRANDS.filter((brand) => set.has(brand));
  }, [products, categorySlug]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        category: categorySlug,
        subcategory,
        query: initialQuery,
        inStockOnly,
        discountedOnly,
        brand: selectedBrand || undefined,
        sort,
      }),
    [
      products,
      categorySlug,
      subcategory,
      initialQuery,
      inStockOnly,
      discountedOnly,
      selectedBrand,
      sort,
    ]
  );

  const paginated = useMemo(
    () =>
      paginateItems(
        filteredProducts,
        currentPage,
        PAGINATION_CONFIG.productsPerPage
      ),
    [filteredProducts, currentPage]
  );

  const hasActiveFilters = Boolean(
    subcategory || inStockOnly || discountedOnly || selectedBrand
  );

  function resetFilters() {
    setSubcategory(undefined);
    setInStockOnly(false);
    setDiscountedOnly(false);
    setSelectedBrand("");
    setSort("popular");
    setCurrentPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      {showCategoryNavigation ? (
        <CategoryNavigation
          activeCategorySlug={categorySlug}
          activeSubcategorySlug={subcategory}
          onSelectSubcategory={(nextSub) => {
            setSubcategory(nextSub);
            setCurrentPage(1);
          }}
        />
      ) : null}

      {/* Filter & Sort Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-canvas px-3.5 text-sm font-semibold text-ink lg:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>فیلترها</span>
            </button>

            <span className="text-sm font-semibold text-ink-secondary">
              نمایش{" "}
              <strong className="font-bold text-ink">
                {toPersianDigits(filteredProducts.length)}
              </strong>{" "}
              محصول
            </span>
          </div>

          <div className="flex items-center gap-3">
            {hasActiveFilters ? (
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>حذف فیلترها</span>
              </Button>
            ) : null}

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-xs font-medium text-ink-muted">
                مرتب‌سازی:
              </span>
              <Select
                aria-label="مرتب‌سازی محصولات"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as ProductSortOption);
                  setCurrentPage(1);
                }}
                options={PRODUCT_SORT_OPTIONS}
                className="h-10 min-w-40"
              />
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div
          className={`${
            mobileFiltersOpen ? "flex" : "hidden"
          } lg:flex flex-wrap items-center gap-3 border-t border-line pt-4`}
        >
          <label className="inline-flex h-10 items-center gap-2 rounded-xl bg-canvas px-3.5 text-sm font-medium text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => {
                setInStockOnly(e.target.checked);
                setCurrentPage(1);
              }}
              className="h-4 w-4 accent-brand cursor-pointer"
            />
            <span>فقط کالاهای موجود</span>
          </label>

          <label className="inline-flex h-10 items-center gap-2 rounded-xl bg-canvas px-3.5 text-sm font-medium text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={discountedOnly}
              onChange={(e) => {
                setDiscountedOnly(e.target.checked);
                setCurrentPage(1);
              }}
              className="h-4 w-4 accent-brand cursor-pointer"
            />
            <span>فقط کالاهای تخفیف‌دار</span>
          </label>

          {availableBrands.length > 0 ? (
            <Select
              aria-label="فیلتر بر اساس برند"
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
                setCurrentPage(1);
              }}
              options={[
                { value: "", label: "همه برندها" },
                ...availableBrands.map((brand) => ({
                  value: brand,
                  label: `برند: ${brand}`,
                })),
              ]}
              className="h-10 min-w-44"
            />
          ) : null}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {paginated.items.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
            {paginated.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            currentPage={paginated.currentPage}
            totalPages={paginated.totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </>
      ) : (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          actionLabel={hasActiveFilters ? "پاک کردن فیلترها" : "مشاهده همه محصولات"}
          onAction={hasActiveFilters ? resetFilters : undefined}
          actionHref={hasActiveFilters ? undefined : "/products"}
        />
      )}
    </div>
  );
}
