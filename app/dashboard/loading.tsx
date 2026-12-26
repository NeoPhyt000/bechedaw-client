import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div role="status" aria-label="Loading" className="space-y-6">
      <Skeleton className="h-8 w-52" />
      <Skeleton className="h-72 w-full rounded-xl" />
    </div>
  );
}
