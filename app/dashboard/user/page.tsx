import { PageTitle } from "@/components/dashboard/PageTitle";
import { requireRole } from "@/lib/session";

export default async function UserDashboardPage() {
  const user = await requireRole("user");

  return <PageTitle title="Buyer dashboard" text={`Welcome, ${user.name}.`} />;
}
