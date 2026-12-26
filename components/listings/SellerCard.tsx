import { ShieldCheckIcon } from "lucide-react";
import { Stars } from "@/components/reviews/Stars";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDate } from "@/lib/format";
import type { Listing } from "@/lib/types";

type Props = { seller: NonNullable<Listing["seller"]>; rating?: { average: number; total: number } };

export function SellerCard({ seller, rating }: Props) {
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
        {rating && rating.total > 0 && (
          <p className="flex items-center gap-1.5 text-sm">
            <Stars rating={rating.average} /> {rating.average} ({rating.total})
          </p>
        )}
        <p className="text-sm text-muted-foreground">Joined {formatDate(seller.createdAt)}</p>
      </div>
    </div>
  );
}
