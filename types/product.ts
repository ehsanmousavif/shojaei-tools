export interface ProductImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
  ltr?: boolean;
}

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  shortDescription: string;
  description: string;
  categorySlug: string;
  subcategorySlug: string;
  price: number;
  discountedPrice?: number;
  stockQuantity: number;
  salesUnit: string;
  image: string;
  gallery: ProductImage[];
  hasVideo?: boolean;
  videoTitle?: string;
  videoDuration?: string;
  specifications: ProductSpecification[];
  isFeatured?: boolean;
  isPopular?: boolean;
  isNewArrival?: boolean;
  isSpecialOffer?: boolean;
  popularityScore: number;
  createdAt: string;
}

export type ProductSortOption =
  | "newest"
  | "popular"
  | "price_asc"
  | "price_desc"
  | "discount";

export interface ProductFilterState {
  category?: string;
  subcategory?: string;
  query?: string;
  inStockOnly?: boolean;
  discountedOnly?: boolean;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  sort?: ProductSortOption;
  page?: number;
}
