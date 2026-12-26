import { ActionButton } from "@/components/dashboard/ActionButton";
import { BanButton } from "@/components/dashboard/BanButton";
import { LinkButton } from "@/components/shared/LinkButton";
import { AccountStatusBadge } from "@/components/shared/StatusBadge";
import { UserCell } from "@/components/shared/UserCell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { Account } from "@/lib/types";

export function UsersTable({ users }: { users: Account[] }) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">User</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead className="pr-4 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user._id}>
              <TableCell className="pl-4">
                <UserCell name={user.name} text={user.email} image={user.profileImage} />
              </TableCell>
              <TableCell>{user.phone || "Not given"}</TableCell>
              <TableCell>
                <AccountStatusBadge isBanned={user.isBanned} />
              </TableCell>
              <TableCell>{formatDate(user.createdAt)}</TableCell>
              <TableCell className="pr-4">
                <div className="flex justify-end gap-2">
                  <LinkButton href={`/dashboard/admin/users/${user._id}`} variant="outline">
                    View
                  </LinkButton>
                  {!user.isBanned && (
                    <ActionButton
                      label="Make seller"
                      path={`/users/${user._id}/promote`}
                      method="PATCH"
                      successText={`${user.name} is now a seller`}
                    />
                  )}
                  <BanButton user={user} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
