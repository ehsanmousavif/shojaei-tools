import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingState } from "@/components/shared/LoadingState";
import { Container } from "@/components/ui/Container";
import { PaymentResultView } from "@/features/payment/PaymentResultView";

export const metadata: Metadata = {
  title: "پرداخت موفق",
  description: "تایید پرداخت و ثبت موفق سفارش در فروشگاه ابزار شجاعی",
};

async function PaymentSuccessContent({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const orderId =
    typeof params.orderId === "string" ? params.orderId : undefined;
  return <PaymentResultView variant="success" orderId={orderId} />;
}

export default function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="py-10 sm:py-14">
      <Container>
        <Suspense fallback={<LoadingState variant="page" />}>
          <PaymentSuccessContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </div>
  );
}
