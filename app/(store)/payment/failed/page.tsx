import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingState } from "@/components/shared/LoadingState";
import { Container } from "@/components/ui/Container";
import { PaymentResultView } from "@/features/payment/PaymentResultView";

export const metadata: Metadata = {
  title: "پرداخت ناموفق",
  description: "گزارش عدم تکمیل تراکنش پرداخت در فروشگاه ابزار شجاعی",
};

async function PaymentFailedContent({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const orderId =
    typeof params.orderId === "string" ? params.orderId : undefined;
  return <PaymentResultView variant="failed" orderId={orderId} />;
}

export default function PaymentFailedPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="py-10 sm:py-14">
      <Container>
        <Suspense fallback={<LoadingState variant="page" />}>
          <PaymentFailedContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </div>
  );
}
