import type { Metadata } from "next";
import { AdminFilters } from "@/components/dashboard/AdminFilters";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { UsersTable } from "@/components/dashboard/UsersTable";
import { Pagination } from "@/components/shared/Pagination";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { readParams, type PageParams } from "@/lib/read-params";
import { requireRole } from "@/lib/session";
import type { AccountPage } from "@/lib/types";

export const metadata: Metadata = { title: "Manage Users | Bechedaw.com" };

const pagePath = "/dashboard/admin/users";

const statusOptions = [
  { value: "", label: "All accounts" },
  { value: "active", label: "Active" },
  { value: "banned", label: "Banned" },
];

export default async function ManageUsersPage({ searchParams }: { searchParams: PageParams }) {
  await requireRole("admin");
  const params = await readParams(searchParams, ["search", "status", "page"]);
  const { items, pagination }: AccountPage = await serverFetch(`/users?${new URLSearchParams(params)}`);

  function getPageUrl(page: number) {
    return `${pagePath}?${new URLSearchParams({ ...params, page: String(page) })}`;
  }

  return (
    <>
      <PageTitle title="Manage users" text={`${pagination.total} found`} />
      <AdminFilters
        key={JSON.stringify(params)}
        action={pagePath}
        placeholder="Search name or email"
        search={params.search}
        selects={[{ name: "status", label: "Account status", value: params.status, options: statusOptions }]}
      />
      {items.length === 0 ? (
        <StatusMessage title="No users found" text="Try another search or status." />
      ) : (
        <UsersTable users={items} />
      )}
      <Pagination page={pagination.page} totalPages={pagination.totalPages} getPageUrl={getPageUrl} />
    </>
  );
}
