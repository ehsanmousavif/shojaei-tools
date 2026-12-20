import { toEnglishDigits } from "@/lib/format";
import type { AddressFormValues } from "@/types/customer";

export function normalizeMobilePhone(raw: string): string {
  return toEnglishDigits(raw).replace(/[\s-]/g, "");
}

export function validateIranMobile(raw: string): string | null {
  const normalized = normalizeMobilePhone(raw);
  if (!normalized) {
    return "لطفاً شماره موبایل خود را وارد کنید.";
  }
  if (!/^09\d{9}$/.test(normalized)) {
    return "شماره موبایل معتبر نیست. شماره باید ۱۱ رقم باشد و با ۰۹ شروع شود.";
  }
  return null;
}

export function validatePostalCode(raw: string): string | null {
  const normalized = toEnglishDigits(raw).replace(/[\s-]/g, "");
  if (!normalized) {
    return "کد پستی الزامی است.";
  }
  if (!/^\d{10}$/.test(normalized)) {
    return "کد پستی باید دقیقاً ۱۰ رقم بدون خط تیره باشد.";
  }
  return null;
}

export type AddressFormErrors = Partial<Record<keyof AddressFormValues, string>>;

export function validateAddressForm(values: AddressFormValues): AddressFormErrors {
  const errors: AddressFormErrors = {};

  if (!values.title.trim()) {
    errors.title = "عنوان نشانی (مثلاً کارگاه یا دفتر) را وارد کنید.";
  }

  if (values.recipientName.trim().length < 3) {
    errors.recipientName = "نام و نام خانوادگی گیرنده را کامل وارد کنید.";
  }

  const phoneError = validateIranMobile(values.phone);
  if (phoneError) {
    errors.phone = phoneError;
  }

  if (!values.province.trim()) {
    errors.province = "نام استان را وارد کنید.";
  }

  if (!values.city.trim()) {
    errors.city = "نام شهر را وارد کنید.";
  }

  if (values.fullAddress.trim().length < 12) {
    errors.fullAddress = "نشانی کامل پستی را با جزئیات کافی وارد کنید.";
  }

  const postalError = validatePostalCode(values.postalCode);
  if (postalError) {
    errors.postalCode = postalError;
  }

  return errors;
}
