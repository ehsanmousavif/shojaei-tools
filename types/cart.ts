export interface CartItemData {
  productId: string;
  quantity: number;
}

export type DiscountType = "percentage" | "fixed";

export interface DiscountCode {
  code: string;
  title: string;
  type: DiscountType;
  value: number;
  minOrderAmount: number;
  maxDiscountAmount?: number;
}

export interface CartTotals {
  itemCount: number;
  originalSubtotal: number;
  productDiscountTotal: number;
  subtotalAfterProductDiscount: number;
  couponDiscountTotal: number;
  shippingCost: number;
  isFreeShipping: boolean;
  freeShippingRemaining: number;
  payableTotal: number;
}
