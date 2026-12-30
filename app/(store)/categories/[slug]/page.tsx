import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { LoadingState } from "@/components/shared/LoadingState";
import { Container } from "@/components/ui/Container";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { ProductCatalogView } from "@/features/catalog/ProductCatalogView";

export async function generateStaticParams() {
  return CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "دسته‌بندی یافت نشد" };
  }
  return {
    title: category.name,
    description: category.description,
  };
}

async function CategoryCatalogContent({
  categorySlug,
  searchParams,
}: {
  categorySlug: string;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const query = await searchParams;
  const subcategory =
    typeof query.subcategory === "string" ? query.subcategory : undefined;

  return (
    <ProductCatalogView
      key={`${categorySlug}-${subcategory ?? "all"}`}
      products={PRODUCTS}
      categorySlug={categorySlug}
      initialSubcategory={subcategory}
      emptyTitle="محصولی در این زیردسته یافت نشد"
      emptyDescription="فیلترهای فعال را پاک کنید یا زیردسته دیگری را انتخاب نمایید."
    />
  );
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="py-8 sm:py-10">
      <Container>
        <Breadcrumbs
          items={[
            { label: "صفحه اصلی", href: "/" },
            { label: "محصولات", href: "/products" },
            { label: category.name },
          ]}
        />

        <div className="mb-8 rounded-2xl bg-surface p-4 text-center sm:text-start">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink">
            {category.name}
          </h1>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-6 text-ink-secondary sm:mx-0">
            {category.description}
          </p>
        </div>

        <Suspense fallback={<LoadingState variant="grid" count={4} />}>
          <CategoryCatalogContent
            categorySlug={category.slug}
            searchParams={searchParams}
          />
        </Suspense>
      </Container>
    </div>
  );
}
