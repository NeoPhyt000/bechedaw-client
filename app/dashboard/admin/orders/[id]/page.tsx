import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ActionButton } from "@/components/dashboard/ActionButton";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { OrderInfo } from "@/components/orders/OrderInfo";
import { InfoBox } from "@/components/shared/InfoBox";
import { LinkButton } from "@/components/shared/LinkButton";
import { UserCell } from "@/components/shared/UserCell";
import { serverFetch } from "@/lib/api/server";
import { formatPrice } from "@/lib/format";
import { requireRole } from "@/lib/session";
import type { Order } from "@/lib/types";

export const metadata: Metadata = { title: "Order Details | Bechedaw.com" };

type Props = { params: Promise<{ id: string }> };

export default async function AdminOrderPage({ params }: Props) {
  await requireRole("admin");
  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) notFound();

  const order: Order | null = await serverFetch(`/orders/admin/${id}`, { allowNotFound: true });
  if (!order) notFound();

  return (
    <>
      <PageTitle title="Order details" text={`Order ID: ${order._id}`}>
        <div className="flex flex-wrap gap-2">
          {order.refundRequest?.status === "pending" && (
            <ActionButton
              label="Decline request"
              path={`/orders/admin/${order._id}/decline-refund`}
              method="PATCH"
              successText="Refund request declined"
            />
          )}
          {order.paymentStatus === "paid" && (
            <ActionButton
              label="Refund"
              path={`/payments/orders/${order._id}/refund`}
              method="POST"
              successText="Order refunded"
              confirm={{
                title: "Refund this order?",
                text: `${formatPrice(order.amount)} goes back to the buyer's card. This cannot be undone.`,
              }}
            />
          )}
        </div>
      </PageTitle>

      <OrderInfo order={order}>
        {order.buyer && (
          <InfoBox title="Buyer">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <UserCell name={order.buyer.name} text={order.shippingAddress.phone} image={order.buyer.profileImage} />
              <LinkButton href={`/dashboard/admin/users/${order.buyer._id}`} variant="outline">
                View account
              </LinkButton>
            </div>
          </InfoBox>
        )}
      </OrderInfo>
    </>
  );
}
