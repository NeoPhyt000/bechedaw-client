# Bechedaw Client

The website of **Bechedaw.com**, a community marketplace in Bangladesh for buying and selling pre-owned goods.

- **Live site:** https://bechedaw-client-gilt.vercel.app
- **Server repository:** https://github.com/NeoPhyt000/bechedaw-server

## Purpose

People often sell used things in social media groups, where buyers cannot check the seller and payments are risky. Bechedaw puts everything in one place: an admin approves every seller and every listing, buyers pay online by card, and only people who received an order can write a review.

## Test accounts

| Role | Email | Password |
| --- | --- | --- |
| User (buyer) | buyer@bechedaw.com | Buyer123 |
| Seller | seller@bechedaw.com | Seller123 |
| Admin | admin@bechedaw.com | Given in the submission form, because this repository is public |

Payments use Stripe test mode. Pay with card `4242 4242 4242 4242`, any future date and any CVC. No real money is charged.

## Key features

**Everyone**
- Search listings, and filter them by category, price, condition and location
- Log in with email or Google
- Ask the AI assistant for a product in English, Bangla or Banglish

**Buyers**
- Buy one product with Buy Now, or pay for many products at once from the cart
- Follow each order from confirmed to delivered, and ask for a refund
- Download a PDF receipt, save products to a wishlist and review sellers
- Get a notification when a payment is successful or a saved product gets cheaper
- Apply to become a seller

**Sellers**
- Add and edit listings with up to 5 photos
- See sales and revenue charts, and mark orders as shipped

**Admin**
- Approve or reject sellers and listings, and choose the featured ones
- Ban users and suspend sellers
- Manage categories, orders, refunds, transactions and reviews
- See charts for the whole platform

## Built with

| Package | Used for |
| --- | --- |
| next, react, typescript | The website |
| tailwindcss, shadcn, @base-ui/react | Design and components |
| lucide-react, motion | Icons and animation |
| better-auth | Login and sessions |
| react-hook-form, @hookform/resolvers, zod | Forms and validation |
| @tanstack/react-query | Notifications |
| recharts | Dashboard charts |
| @react-pdf/renderer | PDF receipts |
| sonner | Short messages after an action |

## Run locally

1. Start the [server](https://github.com/NeoPhyt000/bechedaw-server) first
2. `npm install`
3. Copy `.env.example` to `.env`
4. `npm run dev`
5. Open http://localhost:3000

| Variable | Value |
| --- | --- |
| `API_URL` | Address of the server, for example `http://localhost:5000` |

## Folders

```
app/          pages: public site, login and register, and the three dashboards
components/   parts of the pages, grouped by feature
lib/          API calls, session, types and validation
```
