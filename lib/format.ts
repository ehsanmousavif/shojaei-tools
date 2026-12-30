const PERSIAN_DIGITS = [
  "۰",
  "۱",
  "۲",
  "۳",
  "۴",
  "۵",
  "۶",
  "۷",
  "۸",
  "۹",
] as const;

export function toPersianDigits(input: string | number): string {
  return String(input).replace(
    /\d/g,
    (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit,
  );
}

export function toEnglishDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (char) => String(char.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (char) => String(char.charCodeAt(0) - 1632));
}

export function formatNumber(value: number): string {
  // Peyda renders U+066C (٬) as a high apostrophe; use U+002C (,) so the separator sits on the baseline
  const formatted = Math.round(value)
    .toLocaleString("fa-IR")
    .replaceAll("٬", ",");
  return toPersianDigits(formatted);
}

export function formatPrice(amount: number): string {
  return `${formatNumber(amount)} تومان`;
}

export function calculateDiscountPercent(
  price: number,
  discountedPrice?: number,
): number {
  if (!discountedPrice || discountedPrice >= price || price <= 0) {
    return 0;
  }
  return Math.round(((price - discountedPrice) / price) * 100);
}

export function formatPhoneDisplay(phone: string): string {
  const digits = toEnglishDigits(phone).replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("09")) {
    return toPersianDigits(
      `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`,
    );
  }
  return toPersianDigits(phone);
}

export function formatCountdown(totalSeconds: number): string {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return toPersianDigits(
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`,
  );
}
