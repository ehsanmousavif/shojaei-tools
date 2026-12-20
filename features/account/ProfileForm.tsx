"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatPhoneDisplay, toEnglishDigits } from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";

interface ProfileErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  nationalCode?: string;
}

export function ProfileForm() {
  const { customer, updateCustomerProfile } = useStore();
  const [firstName, setFirstName] = useState(customer.firstName);
  const [lastName, setLastName] = useState(customer.lastName);
  const [email, setEmail] = useState(customer.email ?? "");
  const [nationalCode, setNationalCode] = useState(customer.nationalCode ?? "");
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [savedNotice, setSavedNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: ProfileErrors = {};

    if (firstName.trim().length < 2) {
      nextErrors.firstName = "نام را به‌درستی وارد کنید.";
    }
    if (lastName.trim().length < 2) {
      nextErrors.lastName = "نام خانوادگی را به‌درستی وارد کنید.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "نشانی ایمیل معتبر نیست.";
    }
    const cleanNationalCode = toEnglishDigits(nationalCode).replace(/\D/g, "");
    if (cleanNationalCode && cleanNationalCode.length !== 10) {
      nextErrors.nationalCode = "کد ملی باید دقیقاً ۱۰ رقم باشد.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSavedNotice(false);
      return;
    }

    setErrors({});
    updateCustomerProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim() || undefined,
      nationalCode: cleanNationalCode || undefined,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink">
          اطلاعات حساب کاربری
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          مشخصات هویتی و اطلاعات تماس خود را مدیریت و به‌روزرسانی کنید.
        </p>
      </div>

      {savedNotice ? (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg bg-success-bg px-4 py-3 text-sm font-semibold text-success"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>اطلاعات پروفایل با موفقیت ذخیره شد.</span>
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5 rounded-xl bg-surface p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="profile-first-name"
            label="نام"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            error={errors.firstName}
            required
          />
          <Input
            id="profile-last-name"
            label="نام خانوادگی"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            error={errors.lastName}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="profile-phone"
            label="شماره موبایل"
            value={formatPhoneDisplay(customer.phone)}
            dir="ltr"
            disabled
            hint="شماره موبایل اصلی برای ورود و پیگیری سفارش استفاده می‌شود."
          />
          <Input
            id="profile-national-code"
            label="کد ملی (اختیاری)"
            placeholder="0019283746"
            dir="ltr"
            inputMode="numeric"
            maxLength={10}
            value={nationalCode}
            onChange={(e) => setNationalCode(e.target.value)}
            error={errors.nationalCode}
          />
        </div>

        <Input
          id="profile-email"
          label="پست الکترونیک (اختیاری)"
          type="email"
          dir="ltr"
          placeholder="name@example.ir"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />

        <div className="flex justify-end pt-2">
          <Button type="submit" variant="primary" size="md">
            ذخیره تغییرات پروفایل
          </Button>
        </div>
      </form>
    </div>
  );
}
