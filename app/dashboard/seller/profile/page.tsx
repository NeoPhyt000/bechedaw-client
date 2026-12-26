import type { Metadata } from "next";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { ProfileForm } from "@/components/dashboard/ProfileForm";
import { serverFetch } from "@/lib/api/server";
import { requireApprovedSeller } from "@/lib/session";

export const metadata: Metadata = { title: "Profile | Bechedaw.com" };

export default async function SellerProfilePage() {
  await requireApprovedSeller();
  const profile = await serverFetch("/users/me");

  return (
    <>
      <PageTitle title="Profile" />
      <ProfileForm profile={profile} />
    </>
  );
}
