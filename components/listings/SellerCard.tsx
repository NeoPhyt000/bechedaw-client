import { ShieldCheckIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDate } from "@/lib/format";
import type { Listing } from "@/lib/types";

type Props = { seller: NonNullable<Listing["seller"]> };

export function SellerCard({ seller }: Props) {
  const sellerName = seller.businessName || seller.name;

  return (
    <div className="flex items-center gap-3">
      <Avatar className="size-12">
        <AvatarImage src={seller.profileImage ?? undefined} alt="" />
        <AvatarFallback>{sellerName.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate font-medium">{sellerName}</p>
        <p className="flex items-center gap-1 text-sm text-primary">
          <ShieldCheckIcon className="size-4" /> Verified seller
        </p>
        <p className="text-sm text-muted-foreground">Joined {formatDate(seller.createdAt)}</p>
      </div>
    </div>
  );
}
