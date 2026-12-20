"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { normalizeMobilePhone, validateIranMobile } from "@/lib/validation";

export function LoginForm() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const validationError = validateIranMobile(phone);
    if (validationError) {
      setFieldError(validationError);
      return;
    }

    const normalized = normalizeMobilePhone(phone);
    setFieldError(null);
    setIsLoading(true);

    // Frontend-only simulated latency before moving to OTP screen
    window.setTimeout(() => {
      if (normalized === "09000000000") {
        setIsLoading(false);
        setServerError(
          "ارسال کد تایید موقتاً با خطا مواجه شد. لطفاً چند لحظه دیگر تلاش کنید."
        );
        return;
      }

      router.push(`/auth/verify?phone=${encodeURIComponent(normalized)}`);
    }, 650);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <Smartphone className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-2 text-2xl font-extrabold text-ink">
          ورود یا ثبت‌نام
        </h1>
        <p className="text-sm leading-6 text-ink-secondary">
          شماره موبایل خود را وارد کنید تا کد تایید یک‌بارمصرف برای شما نمایش
          داده شود.
        </p>
      </div>

      {serverError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg bg-danger-bg p-3.5 text-xs leading-5 text-danger"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          id="login-phone"
          label="شماره موبایل"
          placeholder="09123456789"
          dir="ltr"
          inputMode="tel"
          autoComplete="tel"
          maxLength={11}
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (fieldError) setFieldError(null);
          }}
          error={fieldError ?? undefined}
          hint="شماره ۱۱ رقمی خود را با ۰۹ وارد کنید."
          disabled={isLoading}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isLoading}
        >
          {isLoading ? "در حال بررسی..." : "دریافت کد تایید"}
        </Button>
      </form>

      <div className="rounded-lg bg-surface p-3.5 text-xs leading-5 text-ink-muted">
        این بخش صرفاً رابط کاربری ورود با رمز یک‌بارمصرف است و در این مرحله
        پیامک واقعی ارسال نمی‌شود. برای تست حالت خطا می‌توانید شماره{" "}
        <span dir="ltr" className="font-mono font-semibold text-ink">
          09000000000
        </span>{" "}
        را امتحان کنید.
      </div>
    </div>
  );
}
