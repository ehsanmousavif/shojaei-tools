import type { Metadata } from "next";
import { MOCK_ORDERS, getOrderById } from "@/data/orders";
import { OrderDetailView } from "@/features/orders/OrderDetailView";

export async function generateStaticParams() {
  return MOCK_ORDERS.map((order) => ({ id: order.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `جزئیات سفارش ${id}`,
    description: "مشاهده اقلام، مراحل ارسال و اطلاعات پرداخت سفارش",
  };
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const staticOrder = getOrderById(id);

  return <OrderDetailView orderId={id} initialOrder={staticOrder} />;
}
