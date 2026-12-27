import type { Metadata } from "next";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { SellerOverview } from "@/components/dashboard/SellerOverview";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Seller Dashboard | Bechedaw.com" };

export default async function SellerDashboardPage() {
  const user = await requireRole("seller");

  if (user.sellerStatus === "rejected") {
    return (
      <PageTitle title="Your seller account was not approved" text="You cannot create listings with this account." />
    );
  }
  if (user.sellerStatus !== "approved") {
    return (
      <PageTitle
        title="Your seller account is under review"
        text="You can create listings after an admin approves your account."
      />
    );
  }

  return (
    <>
      <PageTitle title="Seller dashboard" text={`Welcome, ${user.name}.`} />
      <SellerOverview />
    </>
  );
}
