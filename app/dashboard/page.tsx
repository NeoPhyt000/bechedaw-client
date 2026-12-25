import { redirect } from "next/navigation";
import { getUser } from "@/lib/session";

// Sends each user to the dashboard for their role.
export default async function DashboardPage() {
  const user = await getUser();
  if (!user) redirect("/login");
  redirect(`/dashboard/${user.role}`);
}
