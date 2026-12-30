import { ProductCard } from "@/components/shared/ProductCard";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

interface ProductShelfProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
  products: readonly Product[];
  surfaceVariant?: "canvas" | "surface";
}

export function ProductShelf({
  title,
  subtitle,
  actionLabel = "مشاهده همه",
  actionHref = "/products",
  products,
  surfaceVariant = "canvas",
}: ProductShelfProps) {
  if (products.length === 0) return null;

  return (
    <section
      className={cn(
        "py-12 sm:py-16 bg-canvas",
        surfaceVariant === "surface" && "bg-canvas"
      )}
    >
      <Container>
        <SectionHeader
          title={title}
          subtitle={subtitle}
          actionLabel={actionLabel}
          actionHref={actionHref}
        />

        {/* Mobile (2–3 visible) & Tablet (3 visible) Horizontal Snap Carousel -> Desktop 4-col Grid */}
        <div className="scrollbar-none -mx-4 flex flex-nowrap items-stretch gap-2 overflow-x-auto px-4 pb-2 snap-x snap-mandatory scroll-smooth sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 lg:pb-0">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex w-[44vw] min-w-[164px] max-w-[196px] shrink-0 snap-start sm:w-[31vw] sm:max-w-[235px] lg:w-auto lg:min-w-0 lg:max-w-none"
            >
              <ProductCard product={product} className="w-full" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
