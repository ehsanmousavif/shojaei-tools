import type { DiscountCode } from "@/types/cart";

export const DISCOUNT_CODES: readonly DiscountCode[] = [
  {
    code: "SHUJAEI10",
    title: "۱۰ درصد تخفیف ویژه خرید ابزار",
    type: "percentage",
    value: 10,
    minOrderAmount: 2_000_000,
    maxDiscountAmount: 1_500_000,
  },
  {
    code: "ABZAR500",
    title: "۵۰۰٬۰۰۰ تومان تخفیف سفارش کارگاهی",
    type: "fixed",
    value: 500_000,
    minOrderAmount: 4_000_000,
  },
  {
    code: "FIRST15",
    title: "۱۵ درصد تخفیف اولین سفارش",
    type: "percentage",
    value: 15,
    minOrderAmount: 1_500_000,
    maxDiscountAmount: 1_200_000,
  },
] as const;

export function findDiscountCode(code: string): DiscountCode | undefined {
  const normalized = code.trim().toUpperCase();
  return DISCOUNT_CODES.find((item) => item.code === normalized);
}
