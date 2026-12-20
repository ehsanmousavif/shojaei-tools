"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { INITIAL_ADDRESSES, INITIAL_CUSTOMER } from "@/data/customers";
import { findDiscountCode } from "@/data/discounts";
import { MOCK_ORDERS } from "@/data/orders";
import { PRODUCTS_BY_ID } from "@/data/products";
import { calculateCartTotals } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import type { CartItemData, CartTotals, DiscountCode } from "@/types/cart";
import type { Address, AddressFormValues, CustomerProfile } from "@/types/customer";
import type { Order, OrderItem } from "@/types/order";

const STORAGE_KEY = "shujaei_tools_storefront_v1";

interface StoreSnapshot {
  cartItems: CartItemData[];
  appliedDiscountCode: string | null;
  customer: CustomerProfile;
  addresses: Address[];
  orders: Order[];
  isAuthenticated: boolean;
}

const DEFAULT_SNAPSHOT: StoreSnapshot = {
  cartItems: [
    { productId: "prod-drill-18v", quantity: 1 },
    { productId: "prod-wrench-set-94", quantity: 1 },
  ],
  appliedDiscountCode: null,
  customer: INITIAL_CUSTOMER,
  addresses: [...INITIAL_ADDRESSES],
  orders: [...MOCK_ORDERS],
  isAuthenticated: true,
};

let clientSnapshotCache: StoreSnapshot | null = null;
const listeners = new Set<() => void>();

function readClientSnapshot(): StoreSnapshot {
  if (clientSnapshotCache) return clientSnapshotCache;
  if (typeof window === "undefined") return DEFAULT_SNAPSHOT;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoreSnapshot>;
      clientSnapshotCache = {
        cartItems: Array.isArray(parsed.cartItems)
          ? parsed.cartItems
          : DEFAULT_SNAPSHOT.cartItems,
        appliedDiscountCode:
          typeof parsed.appliedDiscountCode === "string"
            ? parsed.appliedDiscountCode
            : null,
        customer:
          parsed.customer && typeof parsed.customer.id === "string"
            ? parsed.customer
            : DEFAULT_SNAPSHOT.customer,
        addresses: Array.isArray(parsed.addresses)
          ? parsed.addresses
          : DEFAULT_SNAPSHOT.addresses,
        orders: Array.isArray(parsed.orders)
          ? parsed.orders
          : DEFAULT_SNAPSHOT.orders,
        isAuthenticated:
          typeof parsed.isAuthenticated === "boolean"
            ? parsed.isAuthenticated
            : DEFAULT_SNAPSHOT.isAuthenticated,
      };
      return clientSnapshotCache;
    }
  } catch {
    // Fall back to defaults when storage is unavailable or invalid
  }

  clientSnapshotCache = DEFAULT_SNAPSHOT;
  return clientSnapshotCache;
}

function getServerSnapshot(): StoreSnapshot {
  return DEFAULT_SNAPSHOT;
}

function writeSnapshot(updater: (prev: StoreSnapshot) => StoreSnapshot): void {
  const prev = readClientSnapshot();
  const next = updater(prev);
  clientSnapshotCache = next;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }

  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY) {
      clientSnapshotCache = null;
      listener();
    }
  }

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

interface DiscountApplyResult {
  ok: boolean;
  message: string;
}

interface PlaceOrderInput {
  addressId: string;
  outcome: "success" | "failed";
}

interface StoreContextValue {
  cartItems: CartItemData[];
  totals: CartTotals;
  appliedDiscount: DiscountCode | null;
  customer: CustomerProfile;
  addresses: Address[];
  orders: Order[];
  isAuthenticated: boolean;
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getCartQuantity: (productId: string) => number;
  applyDiscountCode: (code: string) => DiscountApplyResult;
  removeDiscountCode: () => void;
  updateCustomerProfile: (
    updates: Pick<
      CustomerProfile,
      "firstName" | "lastName" | "email" | "nationalCode"
    >
  ) => void;
  addAddress: (values: AddressFormValues) => Address;
  updateAddress: (id: string, values: AddressFormValues) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  signInWithPhone: (phone: string) => void;
  signOut: () => void;
  placeSimulatedOrder: (input: PlaceOrderInput) => Order | null;
  getOrderByIdFromStore: (id: string) => Order | undefined;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    readClientSnapshot,
    getServerSnapshot
  );

  const appliedDiscount = useMemo(
    () =>
      snapshot.appliedDiscountCode
        ? findDiscountCode(snapshot.appliedDiscountCode) ?? null
        : null,
    [snapshot.appliedDiscountCode]
  );

  const totals = useMemo(
    () => calculateCartTotals(snapshot.cartItems, PRODUCTS_BY_ID, appliedDiscount),
    [snapshot.cartItems, appliedDiscount]
  );

  const addToCart = useCallback((productId: string, quantity = 1) => {
    const product = PRODUCTS_BY_ID.get(productId);
    if (!product || product.stockQuantity <= 0 || quantity <= 0) return;

    writeSnapshot((prev) => {
      const existing = prev.cartItems.find((item) => item.productId === productId);
      const nextCartItems = existing
        ? prev.cartItems.map((item) =>
            item.productId === productId
              ? {
                  ...item,
                  quantity: Math.min(product.stockQuantity, item.quantity + quantity),
                }
              : item
          )
        : [
            ...prev.cartItems,
            { productId, quantity: Math.min(product.stockQuantity, quantity) },
          ];
      return { ...prev, cartItems: nextCartItems };
    });
  }, []);

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    const product = PRODUCTS_BY_ID.get(productId);
    if (!product) return;

    writeSnapshot((prev) => {
      if (quantity <= 0) {
        return {
          ...prev,
          cartItems: prev.cartItems.filter((item) => item.productId !== productId),
        };
      }
      const bounded = Math.min(product.stockQuantity, quantity);
      return {
        ...prev,
        cartItems: prev.cartItems.map((item) =>
          item.productId === productId ? { ...item, quantity: bounded } : item
        ),
      };
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    writeSnapshot((prev) => ({
      ...prev,
      cartItems: prev.cartItems.filter((item) => item.productId !== productId),
    }));
  }, []);

  const clearCart = useCallback(() => {
    writeSnapshot((prev) => ({
      ...prev,
      cartItems: [],
      appliedDiscountCode: null,
    }));
  }, []);

  const getCartQuantity = useCallback(
    (productId: string) =>
      snapshot.cartItems.find((item) => item.productId === productId)?.quantity ?? 0,
    [snapshot.cartItems]
  );

  const applyDiscountCode = useCallback(
    (rawCode: string): DiscountApplyResult => {
      const trimmed = rawCode.trim();
      if (!trimmed) {
        return { ok: false, message: "لطفاً کد تخفیف را وارد کنید." };
      }

      const found = findDiscountCode(trimmed);
      if (!found) {
        return { ok: false, message: "کد تخفیف واردشده معتبر نیست." };
      }

      if (totals.subtotalAfterProductDiscount < found.minOrderAmount) {
        return {
          ok: false,
          message: `حداقل مبلغ سبد خرید برای این کد ${formatPrice(found.minOrderAmount)} است.`,
        };
      }

      writeSnapshot((prev) => ({
        ...prev,
        appliedDiscountCode: found.code,
      }));
      return { ok: true, message: `کد «${found.title}» با موفقیت اعمال شد.` };
    },
    [totals.subtotalAfterProductDiscount]
  );

  const removeDiscountCode = useCallback(() => {
    writeSnapshot((prev) => ({
      ...prev,
      appliedDiscountCode: null,
    }));
  }, []);

  const updateCustomerProfile = useCallback(
    (
      updates: Pick<
        CustomerProfile,
        "firstName" | "lastName" | "email" | "nationalCode"
      >
    ) => {
      writeSnapshot((prev) => ({
        ...prev,
        customer: {
          ...prev.customer,
          ...updates,
        },
      }));
    },
    []
  );

  const addAddress = useCallback((values: AddressFormValues): Address => {
    const newAddress: Address = {
      ...values,
      id: `addr-${Date.now()}`,
    };

    writeSnapshot((prev) => {
      const shouldBeDefault = values.isDefault || prev.addresses.length === 0;
      const normalizedPrev = shouldBeDefault
        ? prev.addresses.map((addr) => ({ ...addr, isDefault: false }))
        : prev.addresses;
      return {
        ...prev,
        addresses: [{ ...newAddress, isDefault: shouldBeDefault }, ...normalizedPrev],
      };
    });

    return newAddress;
  }, []);

  const updateAddress = useCallback((id: string, values: AddressFormValues) => {
    writeSnapshot((prev) => ({
      ...prev,
      addresses: prev.addresses.map((addr) => {
        if (addr.id === id) {
          return { ...addr, ...values };
        }
        return values.isDefault ? { ...addr, isDefault: false } : addr;
      }),
    }));
  }, []);

  const deleteAddress = useCallback((id: string) => {
    writeSnapshot((prev) => {
      const filtered = prev.addresses.filter((addr) => addr.id !== id);
      if (filtered.length > 0 && !filtered.some((addr) => addr.isDefault)) {
        filtered[0] = { ...filtered[0], isDefault: true };
      }
      return { ...prev, addresses: filtered };
    });
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    writeSnapshot((prev) => ({
      ...prev,
      addresses: prev.addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      })),
    }));
  }, []);

  const signInWithPhone = useCallback((phone: string) => {
    writeSnapshot((prev) => ({
      ...prev,
      customer: { ...prev.customer, phone },
      isAuthenticated: true,
    }));
  }, []);

  const signOut = useCallback(() => {
    writeSnapshot((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
  }, []);

  const placeSimulatedOrder = useCallback(
    ({ addressId, outcome }: PlaceOrderInput): Order | null => {
      if (snapshot.cartItems.length === 0) return null;
      const selectedAddress =
        snapshot.addresses.find((addr) => addr.id === addressId) ??
        snapshot.addresses[0];
      if (!selectedAddress) return null;

      const orderItems: OrderItem[] = [];
      for (const item of snapshot.cartItems) {
        const product = PRODUCTS_BY_ID.get(item.productId);
        if (!product) continue;
        orderItems.push({
          productId: product.id,
          productSlug: product.slug,
          productName: product.name,
          productImage: product.image,
          sku: product.sku,
          salesUnit: product.salesUnit,
          quantity: item.quantity,
          unitPrice: product.price,
          discountedUnitPrice: product.discountedPrice,
        });
      }

      if (orderItems.length === 0) return null;

      const randomSuffix = String(Math.floor(1000 + Math.random() * 9000));
      const orderNumber = `SHJ-1405-${randomSuffix}`;
      const isSuccess = outcome === "success";
      const totalDiscount =
        totals.productDiscountTotal + totals.couponDiscountTotal;

      const newOrder: Order = {
        id: orderNumber,
        orderNumber,
        createdAt: new Date().toISOString().slice(0, 10),
        createdAtLabel: "۱۴۰۵/۰۹/۲۸ — همین الان",
        updatedAtLabel: "۱۴۰۵/۰۹/۲۸ — همین الان",
        status: isSuccess ? "registered_paid" : "payment_failed",
        items: orderItems,
        subtotal: totals.originalSubtotal,
        discountAmount: totalDiscount,
        couponCode: appliedDiscount?.code,
        shippingCost: totals.shippingCost,
        totalAmount: totals.payableTotal,
        deliveryAddress: {
          recipientName: selectedAddress.recipientName,
          phone: selectedAddress.phone,
          fullAddress: `${selectedAddress.province}، ${selectedAddress.city}، ${selectedAddress.fullAddress}`,
          postalCode: selectedAddress.postalCode,
        },
        payment: {
          method: "پرداخت آنلاین بانکی",
          status: isSuccess ? "paid" : "failed",
          trackingCode: isSuccess
            ? String(Math.floor(1000000000 + Math.random() * 9000000000))
            : undefined,
          paidAt: isSuccess ? "۱۴۰۵/۰۹/۲۸ — همین الان" : undefined,
          gatewayName: "درگاه پرداخت شاپرک (شبیه‌سازی رابط کاربری)",
        },
        statusNote: isSuccess
          ? "پرداخت آزمایشی با موفقیت ثبت شد و سفارش در صف پردازش انبار قرار گرفت."
          : "پرداخت آزمایشی تکمیل نشد. می‌توانید مجدداً از سبد خرید اقدام نمایید.",
      };

      writeSnapshot((prev) => ({
        ...prev,
        orders: [newOrder, ...prev.orders],
        cartItems: isSuccess ? [] : prev.cartItems,
        appliedDiscountCode: isSuccess ? null : prev.appliedDiscountCode,
      }));

      return newOrder;
    },
    [appliedDiscount, snapshot.addresses, snapshot.cartItems, totals]
  );

  const getOrderByIdFromStore = useCallback(
    (id: string) => snapshot.orders.find((order) => order.id === id),
    [snapshot.orders]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cartItems: snapshot.cartItems,
      totals,
      appliedDiscount,
      customer: snapshot.customer,
      addresses: snapshot.addresses,
      orders: snapshot.orders,
      isAuthenticated: snapshot.isAuthenticated,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      getCartQuantity,
      applyDiscountCode,
      removeDiscountCode,
      updateCustomerProfile,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      signInWithPhone,
      signOut,
      placeSimulatedOrder,
      getOrderByIdFromStore,
    }),
    [
      snapshot,
      totals,
      appliedDiscount,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      getCartQuantity,
      applyDiscountCode,
      removeDiscountCode,
      updateCustomerProfile,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      signInWithPhone,
      signOut,
      placeSimulatedOrder,
      getOrderByIdFromStore,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
