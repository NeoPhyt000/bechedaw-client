import { requireRole } from "@/lib/session";

export default async function SellerDashboardPage() {
  const user = await requireRole("seller");

  if (user.sellerStatus !== "approved") {
    const isRejected = user.sellerStatus === "rejected";

    return (
      <>
        <h1 className="text-2xl font-bold">
          {isRejected ? "Your seller account was not approved" : "Your seller account is under review"}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {isRejected
            ? "You cannot create listings with this account."
            : "You can create listings after an admin approves your account."}
        </p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Seller dashboard</h1>
      <p className="mt-2 text-muted-foreground">Welcome, {user.name}.</p>
    </>
  );
}
