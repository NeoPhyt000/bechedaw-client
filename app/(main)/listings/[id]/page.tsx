import { MapPinIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/listings/BuyBox";
import { ImageGallery } from "@/components/listings/ImageGallery";
import { SellerCard } from "@/components/listings/SellerCard";
import { ViewCounter } from "@/components/listings/ViewCounter";
import { WishlistButton } from "@/components/listings/WishlistButton";
import { SellerReviews } from "@/components/reviews/SellerReviews";
import { getListing, getSellerReviews } from "@/lib/api/public";
import { conditionLabels, formatDate, formatPrice } from "@/lib/format";
import { getUser } from "@/lib/session";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = await getListing((await params).id);
  return { title: listing ? `${listing.title} | Bechedaw.com` : "Listing not found" };
}

export default async function ListingPage({ params }: Props) {
  const { id } = await params;
  const [listing, user] = await Promise.all([getListing(id), getUser()]);
  if (!listing) notFound();

  // The page still works when the reviews cannot be loaded.
  const rating = listing.seller ? await getSellerReviews(listing.seller._id).catch(() => null) : null;

  const details = [
    { label: "Condition", value: conditionLabels[listing.condition] },
    { label: "Category", value: listing.category?.name ?? "Other" },
    { label: "Posted", value: formatDate(listing.createdAt) },
    { label: "Views", value: listing.views },
  ];

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <ViewCounter listingId={listing._id} />
      <nav aria-label="Breadcrumb" className="mb-5 flex gap-2 text-sm text-muted-foreground">
        <Link href="/listings" className="shrink-0 hover:text-primary hover:underline">
          Listings
        </Link>
        {listing.category && (
          <>
            <span aria-hidden="true">/</span>
            <Link href={`/listings?category=${listing.category._id}`} className="hover:text-primary hover:underline">
              {listing.category.name}
            </Link>
          </>
        )}
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0">
          <ImageGallery images={listing.images} title={listing.title} />
        </div>

        {/* On phones this comes right after the photos, before the description. */}
        <div className="min-w-0 self-start rounded-xl border bg-card p-6 lg:row-span-3">
          <p className="text-3xl font-bold text-primary">{formatPrice(listing.price)}</p>
          <h1 className="mt-2 text-xl font-semibold wrap-anywhere">{listing.title}</h1>
          <p className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPinIcon className="size-4 shrink-0" /> {listing.location}
          </p>

          <dl className="my-6 divide-y border-y text-sm">
            {details.map((detail) => (
              <div key={detail.label} className="flex justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">{detail.label}</dt>
                <dd className="text-right font-medium">{detail.value}</dd>
              </div>
            ))}
          </dl>

          <BuyBox listing={listing} user={user} />
          <WishlistButton listing={listing} user={user} showLabel />

          {listing.seller && (
            <section className="mt-6 border-t pt-5">
              <h2 className="mb-3 text-sm font-semibold">Seller</h2>
              <SellerCard seller={listing.seller} rating={rating ?? undefined} />
            </section>
          )}
        </div>

        <section className="min-w-0">
          <h2 className="text-lg font-semibold">Description</h2>
          <p className="mt-2 max-w-prose leading-relaxed wrap-anywhere whitespace-pre-line">{listing.description}</p>
        </section>

        {rating && <SellerReviews rating={rating} />}
      </div>
    </main>
  );
}
