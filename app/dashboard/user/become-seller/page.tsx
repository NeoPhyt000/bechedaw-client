import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { SellerApplicationForm } from "@/components/dashboard/SellerApplicationForm";
import { serverFetch } from "@/lib/api/server";
import { getUser, requireRole } from "@/lib/session";
import { formatDate } from "@/lib/format";
import type { SellerApplication } from "@/lib/types";

export const metadata: Metadata = { title: "Become a Seller | Bechedaw.com" };

export default async function BecomeSellerPage() {
  // After approval the buyer is a seller, so send them to their new dashboard.
  const user = await getUser();
  if (user?.role === "seller") redirect("/dashboard/seller");
  await requireRole("user");

  const application: SellerApplication | null = await serverFetch("/sellers/applications/mine");

  if (application?.status === "pending") {
    return (
      <PageTitle
        title="Your application is under review"
        text={`Sent on ${formatDate(application.createdAt)}. You can start selling after an admin approves it.`}
      />
    );
  }

  return (
    <>
      <PageTitle title="Become a seller" text="Tell us about your business. An admin reviews every application." />
      {application?.status === "rejected" && (
        <p className="mb-5 max-w-2xl rounded-lg bg-red-100 px-4 py-3 text-sm text-red-900">
          Your last application was not approved. You can correct your details and apply again.
        </p>
      )}
      <SellerApplicationForm />
    </>
  );
}
