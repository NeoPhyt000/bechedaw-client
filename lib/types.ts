export type Role = "admin" | "user" | "seller";
export type SellerStatus = "pending" | "approved" | "rejected";

export type Condition = "new" | "like-new" | "used" | "refurbished";
export type ListingStatus = "pending" | "approved" | "rejected" | "sold";

export type Category = {
  _id: string;
  name: string;
  description: string;
  image: string;
  isActive: boolean;
};

export type Listing = {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  categoryId: string;
  condition: Condition;
  location: string;
  status: ListingStatus;
  isFeatured: boolean;
  views: number;
  createdAt: string;
  category?: { _id: string; name: string };
  seller?: { _id: string; name: string; businessName?: string | null; profileImage?: string | null; createdAt: string };
};

// One page of search results.
export type ListingPage = {
  items: Listing[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
};

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: Role;
  sellerStatus?: SellerStatus | null;
};
