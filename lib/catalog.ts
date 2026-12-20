import { PAGINATION_CONFIG, SHIPPING_CONFIG } from "@/constants/store";
import { calculateDiscountPercent } from "@/lib/format";
import type { CartItemData, CartTotals, DiscountCode } from "@/types/cart";
import type {
  Product,
  ProductFilterState,
  ProductSortOption,
  StockStatus,
} from "@/types/product";

export function getStockStatus(quantity: number): StockStatus {
  if (quantity <= 0) return "out_of_stock";
  if (quantity <= 4) return "low_stock";
  return "in_stock";
}

export function getEffectivePrice(product: Product): number {
  return product.discountedPrice ?? product.price;
}

export function filterAndSortProducts(
  products: readonly Product[],
  filters: ProductFilterState
): Product[] {
  const normalizedQuery = filters.query?.trim().toLowerCase() ?? "";

  const filtered = products.filter((product) => {
    if (filters.category && product.categorySlug !== filters.category) {
      return false;
    }

    if (filters.subcategory && product.subcategorySlug !== filters.subcategory) {
      return false;
    }

    if (filters.inStockOnly && product.stockQuantity <= 0) {
      return false;
    }

    if (filters.discountedOnly && !product.discountedPrice) {
      return false;
    }

    if (filters.brand && product.brand !== filters.brand) {
      return false;
    }

    const effectivePrice = getEffectivePrice(product);
    if (filters.minPrice !== undefined && effectivePrice < filters.minPrice) {
      return false;
    }

    if (filters.maxPrice !== undefined && effectivePrice > filters.maxPrice) {
      return false;
    }

    if (normalizedQuery) {
      const searchable = [
        product.name,
        product.brand,
        product.sku,
        product.shortDescription,
        product.description,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  const sortBy: ProductSortOption = filters.sort ?? "popular";

  return [...filtered].sort((a, b) => {
    // Keep available products slightly preferred only when sorting by popularity
    switch (sortBy) {
      case "newest":
        return b.createdAt.localeCompare(a.createdAt);
      case "price_asc":
        return getEffectivePrice(a) - getEffectivePrice(b);
      case "price_desc":
        return getEffectivePrice(b) - getEffectivePrice(a);
      case "discount":
        return (
          calculateDiscountPercent(b.price, b.discountedPrice) -
          calculateDiscountPercent(a.price, a.discountedPrice)
        );
      case "popular":
      default:
        return b.popularityScore - a.popularityScore;
    }
  });
}

export function paginateItems<T>(
  items: readonly T[],
  page: number,
  perPage: number = PAGINATION_CONFIG.productsPerPage
): {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
} {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * perPage;

  return {
    items: items.slice(start, start + perPage),
    currentPage,
    totalPages,
    totalItems,
  };
}

export function calculateCartTotals(
  cartItems: readonly CartItemData[],
  productsById: ReadonlyMap<string, Product>,
  appliedDiscount: DiscountCode | null
): CartTotals {
  let itemCount = 0;
  let originalSubtotal = 0;
  let subtotalAfterProductDiscount = 0;

  for (const item of cartItems) {
    const product = productsById.get(item.productId);
    if (!product || item.quantity <= 0) continue;

    itemCount += item.quantity;
    originalSubtotal += product.price * item.quantity;
    subtotalAfterProductDiscount += getEffectivePrice(product) * item.quantity;
  }

  const productDiscountTotal = Math.max(
    0,
    originalSubtotal - subtotalAfterProductDiscount
  );

  let couponDiscountTotal = 0;
  if (
    appliedDiscount &&
    subtotalAfterProductDiscount >= appliedDiscount.minOrderAmount
  ) {
    if (appliedDiscount.type === "percentage") {
      const rawDiscount = Math.round(
        (subtotalAfterProductDiscount * appliedDiscount.value) / 100
      );
      couponDiscountTotal = appliedDiscount.maxDiscountAmount
        ? Math.min(rawDiscount, appliedDiscount.maxDiscountAmount)
        : rawDiscount;
    } else {
      couponDiscountTotal = Math.min(
        appliedDiscount.value,
        subtotalAfterProductDiscount
      );
    }
  }

  const netMerchandise = Math.max(
    0,
    subtotalAfterProductDiscount - couponDiscountTotal
  );

  const isFreeShipping =
    itemCount > 0 && netMerchandise >= SHIPPING_CONFIG.freeShippingThreshold;
  const shippingCost =
    itemCount === 0 || isFreeShipping ? 0 : SHIPPING_CONFIG.standardCost;
  const freeShippingRemaining = Math.max(
    0,
    SHIPPING_CONFIG.freeShippingThreshold - netMerchandise
  );

  return {
    itemCount,
    originalSubtotal,
    productDiscountTotal,
    subtotalAfterProductDiscount,
    couponDiscountTotal,
    shippingCost,
    isFreeShipping,
    freeShippingRemaining,
    payableTotal: netMerchandise + shippingCost,
  };
}
