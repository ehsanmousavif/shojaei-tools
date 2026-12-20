import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { cn } from "@/lib/cn";

interface CategoryNavigationProps {
  activeCategorySlug?: string;
  activeSubcategorySlug?: string;
  onSelectSubcategory?: (subcategorySlug: string | undefined) => void;
  className?: string;
}

export function CategoryNavigation({
  activeCategorySlug,
  activeSubcategorySlug,
  onSelectSubcategory,
  className,
}: CategoryNavigationProps) {
  const activeCategory = CATEGORIES.find(
    (category) => category.slug === activeCategorySlug
  );

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {/* Main categories strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <Link
          href="/products"
          className={cn(
            "shrink-0 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors",
            !activeCategorySlug
              ? "bg-dark text-white"
              : "bg-surface text-ink-secondary hover:bg-surface-strong hover:text-ink"
          )}
        >
          همه محصولات
        </Link>
        {CATEGORIES.map((category) => {
          const isActive = category.slug === activeCategorySlug;
          return (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className={cn(
                "shrink-0 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors",
                isActive
                  ? "bg-brand text-white"
                  : "bg-surface text-ink-secondary hover:bg-surface-strong hover:text-ink"
              )}
            >
              {category.name}
            </Link>
          );
        })}
      </div>

      {/* Subcategories strip when inside a category */}
      {activeCategory && activeCategory.subcategories.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 rounded-lg bg-surface p-2.5">
          <span className="px-2 text-xs font-semibold text-ink-muted">
            زیردسته‌ها:
          </span>
          {onSelectSubcategory ? (
            <>
              <button
                type="button"
                onClick={() => onSelectSubcategory(undefined)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  !activeSubcategorySlug
                    ? "bg-dark text-white"
                    : "bg-canvas text-ink-secondary hover:text-ink"
                )}
              >
                همه {activeCategory.shortName}
              </button>
              {activeCategory.subcategories.map((sub) => {
                const isSubActive = sub.slug === activeSubcategorySlug;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => onSelectSubcategory(sub.slug)}
                    className={cn(
                      "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                      isSubActive
                        ? "bg-brand-soft text-brand"
                        : "bg-canvas text-ink-secondary hover:text-ink"
                    )}
                  >
                    {sub.name}
                  </button>
                );
              })}
            </>
          ) : (
            activeCategory.subcategories.map((sub) => (
              <Link
                key={sub.id}
                href={`/categories/${activeCategory.slug}?subcategory=${sub.slug}`}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                  sub.slug === activeSubcategorySlug
                    ? "bg-brand-soft text-brand"
                    : "bg-canvas text-ink-secondary hover:text-ink"
                )}
              >
                {sub.name}
              </Link>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}
