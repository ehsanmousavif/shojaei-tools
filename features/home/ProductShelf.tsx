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
        "py-12 sm:py-16",
        surfaceVariant === "surface" ? "bg-surface/65" : "bg-canvas"
      )}
    >
      <Container>
        <SectionHeader
          title={title}
          subtitle={subtitle}
          actionLabel={actionLabel}
          actionHref={actionHref}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              className={
                surfaceVariant === "surface"
                  ? "bg-canvas hover:bg-canvas"
                  : undefined
              }
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
