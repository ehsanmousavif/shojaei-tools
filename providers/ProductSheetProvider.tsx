"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProductBySlug } from "@/data/products";
import { ProductDetailSheet } from "@/features/products/ProductDetailSheet";
import type { Product } from "@/types/product";

interface ProductSheetContextValue {
  activeProduct: Product | null;
  openProductSheet: (productOrSlug: Product | string) => void;
  closeProductSheet: () => void;
}

const ProductSheetContext = createContext<ProductSheetContextValue | null>(
  null
);

export function ProductSheetProvider({ children }: { children: ReactNode }) {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const openProductSheet = useCallback((productOrSlug: Product | string) => {
    const resolved =
      typeof productOrSlug === "string"
        ? getProductBySlug(productOrSlug) ?? null
        : productOrSlug;
    if (resolved) {
      setActiveProduct(resolved);
    }
  }, []);

  const closeProductSheet = useCallback(() => {
    setActiveProduct(null);
  }, []);

  const value = useMemo<ProductSheetContextValue>(
    () => ({
      activeProduct,
      openProductSheet,
      closeProductSheet,
    }),
    [activeProduct, openProductSheet, closeProductSheet]
  );

  return (
    <ProductSheetContext.Provider value={value}>
      {children}
      <ProductDetailSheet
        product={activeProduct}
        onSelectProduct={openProductSheet}
        onClose={closeProductSheet}
      />
    </ProductSheetContext.Provider>
  );
}

export function useProductSheet(): ProductSheetContextValue {
  const ctx = useContext(ProductSheetContext);
  if (!ctx) {
    throw new Error(
      "useProductSheet must be used inside ProductSheetProvider"
    );
  }
  return ctx;
}
