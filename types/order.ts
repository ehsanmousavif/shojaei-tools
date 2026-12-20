export type OrderStatus =
  | "awaiting_payment"
  | "registered_paid"
  | "preparing"
  | "ready_for_delivery"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "payment_failed";

export type PaymentStatus = "paid" | "pending" | "failed" | "refunded";

export interface OrderItem {
  productId: string;
  productSlug: string;
  productName: string;
  productImage: string;
  sku: string;
  salesUnit: string;
  quantity: number;
  unitPrice: number;
  discountedUnitPrice?: number;
}

export interface OrderDeliveryAddress {
  recipientName: string;
  phone: string;
  fullAddress: string;
  postalCode: string;
}

export interface OrderPaymentInfo {
  method: string;
  status: PaymentStatus;
  trackingCode?: string;
  paidAt?: string;
  gatewayName: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  createdAtLabel: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  shippingCost: number;
  totalAmount: number;
  deliveryAddress: OrderDeliveryAddress;
  payment: OrderPaymentInfo;
  statusNote?: string;
  updatedAtLabel: string;
}
