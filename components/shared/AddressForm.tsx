"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { toEnglishDigits } from "@/lib/format";
import {
  validateAddressForm,
  type AddressFormErrors,
} from "@/lib/validation";
import type { AddressFormValues } from "@/types/customer";

interface AddressFormProps {
  initialValues?: AddressFormValues;
  submitLabel?: string;
  onSubmit: (values: AddressFormValues) => void;
  onCancel?: () => void;
}

const EMPTY_ADDRESS: AddressFormValues = {
  title: "",
  recipientName: "",
  phone: "",
  province: "تهران",
  city: "تهران",
  fullAddress: "",
  postalCode: "",
  isDefault: false,
};

export function AddressForm({
  initialValues,
  submitLabel = "ذخیره نشانی",
  onSubmit,
  onCancel,
}: AddressFormProps) {
  const [values, setValues] = useState<AddressFormValues>(
    initialValues ?? EMPTY_ADDRESS
  );
  const [errors, setErrors] = useState<AddressFormErrors>({});

  function updateField<K extends keyof AddressFormValues>(
    field: K,
    value: AddressFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized: AddressFormValues = {
      ...values,
      phone: toEnglishDigits(values.phone).replace(/[\s-]/g, ""),
      postalCode: toEnglishDigits(values.postalCode).replace(/[\s-]/g, ""),
    };
    const nextErrors = validateAddressForm(normalized);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    onSubmit(normalized);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-xl bg-surface p-5 sm:p-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          id="address-title"
          label="عنوان نشانی"
          placeholder="مثلاً: کارگاه اصلی، دفتر مرکزی"
          value={values.title}
          onChange={(e) => updateField("title", e.target.value)}
          error={errors.title}
          required
        />
        <Input
          id="address-recipient"
          label="نام و نام خانوادگی گیرنده"
          placeholder="نام کامل تحویل‌گیرنده سفارش"
          value={values.recipientName}
          onChange={(e) => updateField("recipientName", e.target.value)}
          error={errors.recipientName}
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          id="address-phone"
          label="شماره تماس گیرنده"
          placeholder="09123456789"
          dir="ltr"
          inputMode="tel"
          value={values.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          error={errors.phone}
          required
        />
        <Input
          id="address-province"
          label="استان"
          placeholder="تهران"
          value={values.province}
          onChange={(e) => updateField("province", e.target.value)}
          error={errors.province}
          required
        />
        <Input
          id="address-city"
          label="شهر"
          placeholder="تهران"
          value={values.city}
          onChange={(e) => updateField("city", e.target.value)}
          error={errors.city}
          required
        />
      </div>

      <Textarea
        id="address-full"
        label="نشانی کامل پستی"
        placeholder="خیابان، کوچه، پلاک، طبقه و واحد را دقیق وارد کنید..."
        value={values.fullAddress}
        onChange={(e) => updateField("fullAddress", e.target.value)}
        error={errors.fullAddress}
        required
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
        <Input
          id="address-postal"
          label="کد پستی ۱۰ رقمی"
          placeholder="3319845123"
          dir="ltr"
          inputMode="numeric"
          maxLength={10}
          value={values.postalCode}
          onChange={(e) => updateField("postalCode", e.target.value)}
          error={errors.postalCode}
          required
        />

        <label className="flex h-11 items-center gap-2.5 rounded-lg bg-canvas px-3.5 text-sm font-medium text-ink cursor-pointer">
          <input
            type="checkbox"
            checked={values.isDefault}
            onChange={(e) => updateField("isDefault", e.target.checked)}
            className="h-4 w-4 accent-brand rounded cursor-pointer"
          />
          <span>انتخاب به‌عنوان نشانی پیش‌فرض ارسال</span>
        </label>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-end gap-3">
        {onCancel ? (
          <Button variant="outline" size="md" onClick={onCancel}>
            انصراف
          </Button>
        ) : null}
        <Button type="submit" variant="primary" size="md">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
