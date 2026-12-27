"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { BellIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { apiFetch } from "@/lib/api/client";
import { formatDateTime } from "@/lib/format";
import type { NotificationList } from "@/lib/types";

export function NotificationBell({ userId }: { userId: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const queryKey = ["notifications", userId];

  // Asks for new notifications every minute, and when the person comes back to this tab.
  const { data, isPending, refetch } = useQuery<NotificationList>({
    queryKey,
    queryFn: () => apiFetch("/notifications/mine"),
    refetchInterval: 60_000,
    retry: 1,
  });
  const unreadCount = data?.unreadCount ?? 0;

  // Opening the list counts as reading it. The dots stay until the next refresh, to show what is new.
  async function handleOpenChange(isOpen: boolean) {
    if (!isOpen) return;

    const { data: latest } = await refetch();
    if (!latest?.unreadCount) return;
    try {
      await apiFetch("/notifications/mine/read", { method: "PATCH" });
      queryClient.setQueryData<NotificationList>(queryKey, { ...latest, unreadCount: 0 });
    } catch {
      // The number on the bell stays, and the next opening tries again.
    }
  }

  return (
    <DropdownMenu onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} new` : "Notifications"}
            className="relative"
          />
        }
      >
        <BellIcon className="size-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-destructive px-1 text-xs font-semibold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="max-h-96 w-80 max-w-[calc(100vw-2rem)]">
        <p className="border-b px-2 py-2 text-sm font-semibold">Notifications</p>
        {!data && (
          <p className="px-2 py-8 text-center text-sm text-muted-foreground">
            {isPending ? "Loading..." : "Could not load your notifications."}
          </p>
        )}
        {data?.items.length === 0 && (
          <p className="px-2 py-8 text-center text-sm text-muted-foreground">You have no notifications yet</p>
        )}
        {data?.items.map((item) => (
          <DropdownMenuItem
            key={item._id}
            onClick={() => router.push(item.link)}
            className="cursor-pointer items-start gap-2.5 px-2 py-2.5"
          >
            <span
              className={`mt-1.5 size-2 shrink-0 rounded-full ${item.isRead ? "bg-transparent" : "bg-primary"}`}
              aria-hidden="true"
            />
            <span className="min-w-0 wrap-anywhere">
              <span className="block font-medium">
                {!item.isRead && <span className="sr-only">New: </span>}
                {item.title}
              </span>
              <span className="block text-muted-foreground">{item.message}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{formatDateTime(item.createdAt)}</span>
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
