"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, RefreshCw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AUTH_CONFIG } from "@/constants/store";
import {
  formatCountdown,
  formatPhoneDisplay,
  toEnglishDigits,
} from "@/lib/format";
import { useStore } from "@/providers/StoreProvider";

interface VerifyOtpFormProps {
  phone: string;
}

export function VerifyOtpForm({ phone }: VerifyOtpFormProps) {
  const router = useRouter();
  const { signInWithPhone } = useStore();
  const [digits, setDigits] = useState<string[]>(
    Array.from({ length: AUTH_CONFIG.otpLength }, () => "")
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(
    AUTH_CONFIG.otpResendSeconds
  );
  const [error, setError] = useState<string | null>(null);
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  function handleDigitChange(index: number, raw: string) {
    const cleaned = toEnglishDigits(raw).replace(/\D/g, "");
    setError(null);

    if (!cleaned) {
      setDigits((prev) => prev.map((d, i) => (i === index ? "" : d)));
      return;
    }

    // Handle paste of full OTP code
    if (cleaned.length > 1) {
      const next = Array.from(
        { length: AUTH_CONFIG.otpLength },
        (_, i) => cleaned[i] ?? ""
      );
      setDigits(next);
      const focusIdx = Math.min(cleaned.length, AUTH_CONFIG.otpLength - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    setDigits((prev) => prev.map((d, i) => (i === index ? cleaned : d)));
    if (index < AUTH_CONFIG.otpLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, key: string) {
    if (key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handleResend() {
    if (secondsLeft > 0) return;
    setSecondsLeft(AUTH_CONFIG.otpResendSeconds);
    setDigits(Array.from({ length: AUTH_CONFIG.otpLength }, () => ""));
    setError(null);
    setResendMessage("کد تایید جدید به‌صورت آزمایشی بازنشانی شد.");
    inputRefs.current[0]?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = digits.join("");

    if (code.length < AUTH_CONFIG.otpLength) {
      setError("لطفاً تمامی ارقام کد تایید را وارد کنید.");
      return;
    }

    setError(null);
    setIsLoading(true);

    window.setTimeout(() => {
      if (code === "00000") {
        setIsLoading(false);
        setError("کد تایید واردشده نادرست است. لطفاً مجدداً بررسی کنید.");
        return;
      }

      signInWithPhone(phone);
      router.push("/account");
    }, 650);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-2 text-2xl font-extrabold text-ink">
          تایید شماره موبایل
        </h1>
        <p className="text-sm leading-6 text-ink-secondary">
          کد تایید ۵ رقمی به شماره{" "}
          <strong dir="ltr" className="font-bold text-ink">
            {formatPhoneDisplay(phone)}
          </strong>{" "}
          ارسال شد (رابط آزمایشی).
        </p>
        <Link
          href="/auth/login"
          className="inline-flex w-fit items-center gap-1 text-xs font-semibold text-brand hover:text-brand-hover"
        >
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span>ویرایش شماره موبایل</span>
        </Link>
      </div>

      {error ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg bg-danger-bg p-3.5 text-xs leading-5 text-danger"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      {resendMessage ? (
        <div className="rounded-lg bg-success-bg p-3 text-xs font-medium text-success">
          {resendMessage}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div
          dir="ltr"
          className="flex items-center justify-between gap-2 sm:gap-3"
          role="group"
          aria-label="ارقام کد تایید"
        >
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={AUTH_CONFIG.otpLength}
              value={digit}
              onChange={(e) => handleDigitChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e.key)}
              aria-label={`رقم ${index + 1} کد تایید`}
              disabled={isLoading}
              className="h-13 w-full rounded-lg border border-line bg-surface text-center text-xl font-bold text-ink transition-colors focus:border-brand focus:bg-canvas"
            />
          ))}
        </div>

        <div className="flex items-center justify-between text-xs">
          {secondsLeft > 0 ? (
            <span className="text-ink-secondary">
              ارسال مجدد کد تا{" "}
              <strong dir="ltr" className="font-mono font-bold text-ink">
                {formatCountdown(secondsLeft)}
              </strong>{" "}
              دیگر
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="inline-flex items-center gap-1.5 font-semibold text-brand hover:text-brand-hover cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ارسال مجدد کد تایید</span>
            </button>
          )}
          <span className="text-ink-muted">
            کد پیشنهادی: {AUTH_CONFIG.demoOtpHint}
          </span>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isLoading}
        >
          {isLoading ? "در حال بررسی کد..." : "تایید و ورود به حساب"}
        </Button>
      </form>

      <div className="rounded-lg bg-surface p-3.5 text-xs leading-5 text-ink-muted">
        برای مشاهده حالت خطای کد نامعتبر، عدد{" "}
        <span dir="ltr" className="font-mono font-semibold text-ink">
          00000
        </span>{" "}
        و برای ورود موفق هر کد ۵ رقمی دیگر (مانند{" "}
        <span dir="ltr" className="font-mono font-semibold text-ink">
          12345
        </span>
        ) را وارد کنید.
      </div>
    </div>
  );
}
