import { requireRole } from "@/lib/session";

export default async function UserDashboardPage() {
  const user = await requireRole("user");

  return (
    <>
      <h1 className="text-2xl font-bold">Buyer dashboard</h1>
      <p className="mt-2 text-muted-foreground">Welcome, {user.name}.</p>
    </>
  );
}
