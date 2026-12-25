import { requireRole } from "@/lib/session";

export default async function AdminDashboardPage() {
  const user = await requireRole("admin");

  return (
    <>
      <h1 className="text-2xl font-bold">Admin dashboard</h1>
      <p className="mt-2 text-muted-foreground">Welcome, {user.name}.</p>
    </>
  );
}
