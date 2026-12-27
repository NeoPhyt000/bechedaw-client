import Link from "next/link";
import { MobileSidebar } from "@/components/dashboard/MobileSidebar";
import { SidebarLinks } from "@/components/dashboard/SidebarLinks";
import { Logo } from "@/components/shared/Logo";
import { NotificationBell } from "@/components/shared/NotificationBell";
import { UserMenu } from "@/components/shared/UserMenu";
import { getDashboardLinks } from "@/lib/dashboard-links";
import { getUser } from "@/lib/session";

type Props = { children: React.ReactNode };

export default async function DashboardLayout({ children }: Props) {
  const user = await getUser();
  // Each page sends visitors to the login page by itself (see requireRole).
  if (!user) return children;

  const links = getDashboardLinks(user);

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-40 flex h-16 items-center gap-2 border-b bg-card px-4 lg:px-6">
        <MobileSidebar links={links} />
        <Logo />
        <div className="ml-auto flex items-center gap-4">
          <Link href="/" className="hidden text-sm text-muted-foreground hover:text-primary hover:underline sm:block">
            View website
          </Link>
          {/* The admin gets no notifications: everything to review is on the overview page. */}
          {user.role !== "admin" && <NotificationBell userId={user.id} />}
          <UserMenu user={user} />
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="hidden w-60 shrink-0 border-r bg-card p-4 lg:block">
          <SidebarLinks links={links} />
        </aside>
        <main className="min-w-0 flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
