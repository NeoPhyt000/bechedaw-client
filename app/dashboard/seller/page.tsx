import { PageTitle } from "@/components/dashboard/PageTitle";
import { requireRole } from "@/lib/session";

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

  return <PageTitle title="Seller dashboard" text={`Welcome, ${user.name}.`} />;
}
