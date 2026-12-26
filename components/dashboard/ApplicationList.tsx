import { ActionButton } from "@/components/dashboard/ActionButton";
import { DocumentButton } from "@/components/dashboard/DocumentButton";
import { UserCell } from "@/components/shared/UserCell";
import { formatDate } from "@/lib/format";
import type { SellerApplication } from "@/lib/types";

export function ApplicationList({ applications }: { applications: SellerApplication[] }) {
  return (
    <ul className="divide-y rounded-xl border bg-card">
      {applications.map((application) => (
        <li key={application._id} className="flex flex-wrap items-start justify-between gap-4 p-4">
          <div className="min-w-0 flex-1 basis-72 space-y-2">
            <UserCell
              name={application.user?.name ?? "Deleted user"}
              text={application.user?.email ?? ""}
              image={application.user?.profileImage}
            />
            {application.businessName ? (
              <div className="text-sm">
                <p className="font-medium wrap-anywhere">{application.businessName}</p>
                <p className="max-w-prose wrap-anywhere text-muted-foreground">{application.businessDescription}</p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Registered as a seller, no business details given.</p>
            )}
            <p className="text-xs text-muted-foreground">Applied {formatDate(application.createdAt)}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {application.hasDocument && <DocumentButton applicationId={application._id} />}
            <ActionButton
              label="Approve"
              variant="default"
              path={`/sellers/${application.userId}/status`}
              method="PATCH"
              body={{ status: "approved" }}
              successText="Seller approved"
            />
            <ActionButton
              label="Reject"
              path={`/sellers/${application.userId}/status`}
              method="PATCH"
              body={{ status: "rejected" }}
              successText="Application rejected"
              confirm={{ title: "Reject this application?", text: "This person will not be able to sell products." }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
