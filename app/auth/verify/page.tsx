import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingState } from "@/components/shared/LoadingState";
import { VerifyOtpForm } from "@/features/auth/VerifyOtpForm";

export const metadata: Metadata = {
  title: "تایید کد یک‌بارمصرف",
  description: "تایید شماره موبایل جهت ورود به فروشگاه ابزار شجاعی",
};

async function VerifyOtpContent({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const phone =
    typeof params.phone === "string" && params.phone.trim()
      ? params.phone.trim()
      : "09123456789";

  return <VerifyOtpForm phone={phone} />;
}

export default function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Suspense fallback={<LoadingState variant="list" count={2} />}>
      <VerifyOtpContent searchParams={searchParams} />
    </Suspense>
  );
}
