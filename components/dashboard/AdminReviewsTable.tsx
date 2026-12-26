import { ActionButton } from "@/components/dashboard/ActionButton";
import { Stars } from "@/components/reviews/Stars";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { Review } from "@/lib/types";

export function AdminReviewsTable({ reviews }: { reviews: Review[] }) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Review</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead>Buyer</TableHead>
            <TableHead>Seller</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="pr-4 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reviews.map((review) => (
            <TableRow key={review._id}>
              <TableCell className="pl-4 whitespace-normal">
                <div className="w-72 text-sm wrap-anywhere">
                  <p className="font-medium">{review.listing?.title}</p>
                  <p className="mt-1 text-muted-foreground">{review.comment}</p>
                </div>
              </TableCell>
              <TableCell>
                <Stars rating={review.rating} />
              </TableCell>
              <TableCell>{review.reviewer?.name}</TableCell>
              <TableCell>{review.seller?.businessName || review.seller?.name}</TableCell>
              <TableCell>{formatDate(review.createdAt)}</TableCell>
              <TableCell className="pr-4 text-right">
                <ActionButton
                  label="Remove"
                  path={`/reviews/${review._id}`}
                  method="DELETE"
                  successText="Review removed"
                  confirm={{
                    title: "Remove this review?",
                    text: "It will disappear from the website, and the buyer cannot review this order again.",
                  }}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
