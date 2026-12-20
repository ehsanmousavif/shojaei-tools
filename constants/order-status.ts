import type { OrderStatus, PaymentStatus } from "@/types/order";

export type SemanticTone = "neutral" | "info" | "warning" | "success" | "danger";

export interface OrderStatusMeta {
  status: OrderStatus;
  label: string;
  description: string;
  tone: SemanticTone;
}

export const ORDER_WORKFLOW_STEPS: readonly OrderStatusMeta[] = [
  {
    status: "awaiting_payment",
    label: "در انتظار پرداخت",
    description: "سفارش ثبت اولیه شده و منتظر تسویه است.",
    tone: "warning",
  },
  {
    status: "registered_paid",
    label: "ثبت و پرداخت‌شده",
    description: "پرداخت تایید شده و سفارش در صف پردازش انبار قرار گرفته است.",
    tone: "info",
  },
  {
    status: "preparing",
    label: "در حال آماده‌سازی",
    description: "اقلام سفارش در حال کنترل فنی و بسته‌بندی ایمن هستند.",
    tone: "info",
  },
  {
    status: "ready_for_delivery",
    label: "آماده ارسال",
    description: "بسته آماده تحویل به واحد حمل‌ونقل است.",
    tone: "info",
  },
  {
    status: "out_for_delivery",
    label: "در حال ارسال",
    description: "سفارش تحویل پیک یا باربری شده و در مسیر مقصد است.",
    tone: "warning",
  },
  {
    status: "delivered",
    label: "تحویل‌شده",
    description: "سفارش با موفقیت به گیرنده تحویل داده شده است.",
    tone: "success",
  },
] as const;

export const ORDER_STATUS_META: Record<OrderStatus, OrderStatusMeta> = {
  awaiting_payment: ORDER_WORKFLOW_STEPS[0],
  registered_paid: ORDER_WORKFLOW_STEPS[1],
  preparing: ORDER_WORKFLOW_STEPS[2],
  ready_for_delivery: ORDER_WORKFLOW_STEPS[3],
  out_for_delivery: ORDER_WORKFLOW_STEPS[4],
  delivered: ORDER_WORKFLOW_STEPS[5],
  cancelled: {
    status: "cancelled",
    label: "لغوشده",
    description: "این سفارش پیش از ارسال لغو شده است.",
    tone: "danger",
  },
  payment_failed: {
    status: "payment_failed",
    label: "پرداخت ناموفق",
    description: "تراکنش بانکی این سفارش تکمیل نشده است.",
    tone: "danger",
  },
};

export const PAYMENT_STATUS_META: Record<
  PaymentStatus,
  { label: string; tone: SemanticTone }
> = {
  paid: { label: "پرداخت‌شده", tone: "success" },
  pending: { label: "در انتظار پرداخت", tone: "warning" },
  failed: { label: "ناموفق", tone: "danger" },
  refunded: { label: "بازگشت وجه", tone: "neutral" },
};

export function getOrderWorkflowStepIndex(status: OrderStatus): number {
  return ORDER_WORKFLOW_STEPS.findIndex((step) => step.status === status);
}
