import { PageTitle } from "@/components/dashboard/PageTitle";
import { requireRole } from "@/lib/session";

export default async function AdminDashboardPage() {
  const user = await requireRole("admin");

  return <PageTitle title="Admin dashboard" text={`Welcome, ${user.name}.`} />;
}
