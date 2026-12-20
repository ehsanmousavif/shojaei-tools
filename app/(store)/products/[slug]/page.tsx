import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ProductCard } from "@/components/shared/ProductCard";
import { ProductGallery } from "@/components/shared/ProductGallery";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getCategoryBySlug, getSubcategoryName } from "@/data/categories";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { ProductPurchasePanel } from "@/features/products/ProductPurchasePanel";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "محصول یافت نشد" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.categorySlug);
  const subcategoryName = getSubcategoryName(
    product.categorySlug,
    product.subcategorySlug
  );
  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <div className="py-8 sm:py-10">
      <Container>
        <Breadcrumbs
          items={[
            { label: "صفحه اصلی", href: "/" },
            { label: "محصولات", href: "/products" },
            ...(category
              ? [{ label: category.name, href: `/categories/${category.slug}` }]
              : []),
            { label: product.name },
          ]}
        />

        {/* Top Product Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Gallery */}
          <div className="lg:col-span-5">
            <ProductGallery
              productName={product.name}
              images={product.gallery}
              hasVideo={product.hasVideo}
              videoTitle={product.videoTitle}
              videoDuration={product.videoDuration}
              isOutOfStock={product.stockQuantity <= 0}
            />
          </div>

          {/* Info & Purchase Panel */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {category ? (
                  <Link href={`/categories/${category.slug}`}>
                    <Badge tone="neutral">{category.name}</Badge>
                  </Link>
                ) : null}
                {subcategoryName ? (
                  <Badge tone="brand">{subcategoryName}</Badge>
                ) : null}
                <span className="text-xs text-ink-muted">
                  برند: <strong className="text-ink">{product.brand}</strong>
                </span>
                <span className="text-xs text-ink-muted">
                  کد کالا:{" "}
                  <strong dir="ltr" className="font-mono text-ink">
                    {product.sku}
                  </strong>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold leading-snug text-ink">
                {product.name}
              </h1>

              <p className="text-sm sm:text-base leading-7 text-ink-secondary">
                {product.shortDescription}
              </p>
            </div>

            <ProductPurchasePanel product={product} />
          </div>
        </div>

        {/* Description & Technical Specifications */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="flex flex-col gap-3 rounded-xl bg-surface p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-lg font-bold text-ink">معرفی و توضیحات محصول</h2>
            <p className="text-sm sm:text-base leading-8 text-ink-secondary">
              {product.description}
            </p>
          </section>

          <section className="flex flex-col gap-4 rounded-xl bg-surface p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-lg font-bold text-ink">مشخصات فنی</h2>
            <dl className="divide-y divide-line">
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 py-3 text-sm first:pt-0 last:pb-0"
                >
                  <dt className="text-ink-muted">{spec.label}</dt>
                  <dd
                    dir={spec.ltr ? "ltr" : undefined}
                    className="font-semibold text-ink text-left"
                  >
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 ? (
          <section className="mt-14 pt-10 border-t border-line">
            <SectionHeader
              title="محصولات مرتبط و مکمل"
              subtitle="ابزارهای مشابه که ممکن است برای کارگاه شما کاربردی باشند"
              actionLabel={category ? `همه ${category.name}` : "همه محصولات"}
              actionHref={category ? `/categories/${category.slug}` : "/products"}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
