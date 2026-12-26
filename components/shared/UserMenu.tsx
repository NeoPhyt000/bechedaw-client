"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { getOrdersPath } from "@/lib/dashboard-links";
import type { SessionUser } from "@/lib/types";

export function UserMenu({ user }: { user: SessionUser }) {
  const router = useRouter();
  const isApprovedSeller = user.role === "seller" && user.sellerStatus === "approved";
  const canEditProfile = user.role !== "seller" || isApprovedSeller;

  async function handleLogout() {
    const { error } = await authClient.signOut();
    if (error) {
      toast.error("Could not log out. Please try again.");
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Open account menu" className="cursor-pointer rounded-full">
        <Avatar>
          <AvatarImage src={user.image ?? undefined} alt="" />
          <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <div className="border-b px-2 py-1.5 text-sm">
          <p className="truncate font-medium">{user.name}</p>
          <p className="truncate text-muted-foreground">{user.email}</p>
        </div>
        <DropdownMenuItem onClick={() => router.push("/dashboard")}>Dashboard</DropdownMenuItem>
        {isApprovedSeller && (
          <DropdownMenuItem onClick={() => router.push("/dashboard/seller/listings")}>My Listings</DropdownMenuItem>
        )}
        {user.role !== "admin" && (
          <DropdownMenuItem onClick={() => router.push(getOrdersPath(user.role))}>My Orders</DropdownMenuItem>
        )}
        {canEditProfile && (
          <DropdownMenuItem onClick={() => router.push(`/dashboard/${user.role}/profile`)}>
            Profile Settings
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
