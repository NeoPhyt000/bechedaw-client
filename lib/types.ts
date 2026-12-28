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

// The logged-in person's own details, for the profile page.
export type Profile = {
  name: string;
  email: string;
  profileImage?: string | null;
  phone?: string | null;
  address?: string | null;
  role: Role;
  businessName?: string | null;
  businessDescription?: string | null;
};

// A seller account, as the admin sees it.
export type Seller = {
  _id: string;
  name: string;
  email: string;
  profileImage?: string | null;
  businessName?: string | null;
  sellerStatus: SellerStatus;
  isBanned: boolean;
  totalListings: number;
  createdAt: string;
};

export type SellerApplication = {
  _id: string;
  userId: string;
  businessName: string;
  businessDescription: string;
  hasDocument: boolean;
  status: SellerStatus;
  createdAt: string;
  user?: { name: string; email: string; profileImage?: string | null; role: Role };
};

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: Role;
  sellerStatus?: SellerStatus | null;
  wishlist?: string[]; // ids of the saved listings
  cart?: string[]; // ids of the listings in the cart
};

export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled" | "refunded";
export type OrderPaymentStatus = "unpaid" | "paid" | "failed" | "refunded";

export type Order = {
  _id: string;
  listingId: string;
  amount: number;
  status: OrderStatus;
  paymentStatus: OrderPaymentStatus;
  shippingAddress: { name: string; phone: string; address: string };
  createdAt: string;
  history?: { status: OrderStatus; date: string }[];
  listing?: { _id: string; title: string; images: string[] };
  buyer?: { _id: string; name: string; profileImage?: string | null };
  seller?: Listing["seller"];
  payment?: { transactionId: string; method: string; status: "paid" | "refunded" };
  refundRequest?: { reason: string; status: "pending" | "approved" | "declined"; createdAt: string };
  review?: { rating: number; comment: string; isRemoved: boolean; createdAt: string };
};

type Person = { _id: string; name: string; businessName?: string | null; profileImage?: string | null };

export type Review = {
  _id: string;
  orderId?: string; // only the buyer and the admin get this
  rating: number;
  comment: string;
  createdAt: string;
  listing?: { _id: string; title: string };
  reviewer?: Person;
  seller?: Person;
};

export type ReviewPage = { items: Review[]; pagination: ListingPage["pagination"] };

// The average rating of a seller, with their newest reviews.
export type SellerRating = { average: number; total: number; items: Review[] };

// Any account, as the admin sees it.
export type Account = Omit<Profile, "businessDescription"> & { _id: string; isBanned: boolean; createdAt: string };
export type AccountPage = { items: Account[]; pagination: ListingPage["pagination"] };
export type AccountDetails = { user: Account; orders: Order[]; listings: Listing[]; sales: Order[] };

export type OrderPage = { items: Order[]; pagination: ListingPage["pagination"] };

// One payment, as the admin sees it.
export type Payment = {
  _id: string;
  orderId: string;
  transactionId: string;
  amount: number;
  method: string;
  status: "pending" | "paid" | "failed" | "refunded";
  createdAt: string;
  buyer?: { name: string };
  seller?: { name: string };
};

export type PaymentPage = {
  items: Payment[];
  totals: { revenue: number; refunded: number };
  pagination: ListingPage["pagination"];
};

// ---------- Dashboard overviews ----------

export type ListingCounts = { active: number; pending: number; sold: number; rejected: number; total: number };

type MonthlyOrders = { month: string; orders: number; revenue: number }[];

export type BuyerStats = {
  totalOrders: number;
  totalSpent: number;
  wishlistCount: number;
  recentOrders: Order[];
  recentReviews: Review[];
};

export type SellerStats = {
  listings: ListingCounts;
  totalOrders: number;
  totalRevenue: number;
  pendingShipments: number;
  monthly: MonthlyOrders;
  recentOrders: Order[];
};

export type AdminStats = {
  totalUsers: number;
  sellers: { approved: number; pending: number; total: number };
  listings: ListingCounts;
  totalOrders: number;
  totalRevenue: number;
  pendingApplications: number;
  monthlyOrders: MonthlyOrders;
  monthlyListings: { month: string; listings: number }[];
  monthlyApplications: { month: string; approved: number; rejected: number }[];
  popularCategories: { name: string; total: number }[];
  topSellers: { _id: string; name: string; listings: number; orders: number; revenue: number }[];
};

// ---------- Bechedaw Assistant ----------

export type ChatMessage = { role: "user" | "assistant"; text: string; listings: Listing[] };
export type AssistantAnswer = { reply: string; listings: Listing[] };

// ---------- Notifications ----------

export type UserNotification = {
  _id: string;
  title: string;
  message: string;
  link: string;
  isRead: boolean;
  createdAt: string;
};
export type NotificationList = { items: UserNotification[]; unreadCount: number };
