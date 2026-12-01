# SkillNest — From Campus to the World

**Your Skills. Your Income. Your Future.**

SkillNest is a student-powered skill marketplace. Talented students and skilled individuals sell services; buyers hire them. The platform takes a transparent **10% commission** on completed orders (sellers keep 90% — a ৳1,000 order = ৳100 commission, ৳900 to the seller).

Launch campus: **University of Barishal, Bangladesh** · Currency: **BDT (৳)** · Stack: React + TypeScript + Vite + Tailwind CSS + Supabase.

## Demo vs real

This repository ships in **demo mode** by default (`VITE_DEMO_MODE=true`, no Supabase credentials). Demo mode:

- Uses realistic sample sellers, services, orders and reviews — every demo surface is labelled **DEMO**.
- Auth is local (demo accounts below); sessions live in the browser only.
- Payments use a clearly labelled demo provider — **no real money moves**.
- Statistics and testimonials in demo mode are sample data, not live platform data.

Real Supabase Auth, database, realtime and payments require the setup in [Supabase setup](#supabase-setup) and merchant onboarding for bKash / Nagad / SSLCommerz. **Do not claim payments or auth are live until they are configured and tested.**

## Demo accounts (password: `demo123`)

| Role | Email |
| --- | --- |
| Admin | `admin@skillnest.demo` |
| Seller | `seller@skillnest.demo` |
| Buyer | `buyer@skillnest.demo` |

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # TypeScript check + production build
npm run preview  # preview the production build
```

## Project structure

```
src/
  components/  layout/ (Navbar, Footer, DashboardLayout)
               ui/ (Logo, SmartImage, Stars, StatCard, StatusPill)
               marketplace/ (ServiceCard)
               dashboard/ (OrderList, MessagesPanel)
  pages/       Home, About, ExploreServices, ServiceDetails, Login, Register,
               SellerDashboard, BuyerDashboard, AdminDashboard, Contact, Legal
  contexts/    AuthContext (demo auth + roles), StoreContext (demo store, localStorage)
  services/    payment.ts (provider adapters: Demo live, bKash/Nagad/SSLCommerz placeholders)
  lib/         supabase.ts (graceful demo fallback when env is missing)
  data/        demo.ts (sample sellers, 12 services, orders, reviews)
  utils/       format.ts (BDT formatting, 10% commission split)
  types/       index.ts
supabase/
  migrations/  001_initial_schema.sql (15 tables + RLS)
  functions/   calculate-commission/ (Edge Function, idempotent)
public/        favicon.svg, robots.txt, sitemap.xml
.github/workflows/deploy.yml   GitHub Pages deploy
```

## Supabase setup

1. Create a project at https://supabase.com and install the CLI: `npm i -g supabase`
2. Copy the environment file and fill in your own values (never commit real keys):
   ```bash
   cp .env.example .env.local
   ```
   Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_DEMO_MODE=false`.
3. Link and push the schema:
   ```bash
   supabase link --project-ref <your-project-ref>
   supabase db push
   ```
   This runs `supabase/migrations/001_initial_schema.sql` (profiles, seller_profiles, services, categories, orders, order_messages, reviews, transactions, commissions, withdrawals, featured_services, subscriptions, notifications, disputes, platform_settings — all with Row Level Security).
4. Deploy the commission Edge Function:
   ```bash
   supabase functions deploy calculate-commission
   supabase secrets set SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
   ```
5. In Supabase Auth, enable Email auth and set the site URL to your GitHub Pages URL. Create Storage buckets `service-images` and `portfolio` (public read, authenticated write) for service/portfolio uploads.
6. Replace the demo auth in `src/contexts/AuthContext.tsx` and the demo store in `src/contexts/StoreContext.tsx` with Supabase queries — the types in `src/types/index.ts` already match the schema.

## Payments

- Architecture: `src/services/payment.ts` defines a `PaymentProvider` interface. Only the `DemoPaymentProvider` is implemented in the browser build.
- bKash, Nagad and SSLCommerz adapters are placeholders that throw until merchant onboarding is complete and a server-side adapter is deployed. Never put secret API keys in frontend code and never store card details.
- Commission is calculated once per completed order (see the Edge Function; unique `commissions.order_id` prevents duplicate deductions). Seller earnings are released only after the order is Completed and approved.
- Until a gateway is live, use the admin-confirmed manual payment workflow: the buyer pays outside the platform, an admin confirms receipt, and the order moves to Payment Confirmed.

## Deploy to GitHub Pages

The Vite `base` is `/skillnest/` and routing uses `HashRouter`, so the static build works on GitHub Pages.

```bash
git init
git add .
git commit -m "SkillNest — initial marketplace build"
git branch -M main
git remote add origin https://github.com/imonbu/skillnest.git
git push -u origin main
```

Then in the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`. The site will be live at `https://imonbu.github.io/skillnest/`.

Supabase and its Edge Functions are hosted separately — GitHub Pages only serves the static frontend.

## Testing checklist

- [ ] `npm run build` passes with no TypeScript errors.
- [ ] Home, Explore, Service details, About, Contact, Login, Register load; mobile menu works; no horizontal overflow on a 360px viewport.
- [ ] Explore filters (search, category, max price, rating), sorting and pagination work.
- [ ] Demo logins work for admin / seller / buyer; protected routes redirect logged-out users to Login; a buyer cannot open `/admin`.
- [ ] Seller: create a service (goes to Pending, needs admin approval), view earnings breakdown (৳1,000 → ৳100 / ৳900), request a withdrawal.
- [ ] Buyer: place a demo order, request a revision, accept completed work.
- [ ] Admin: approve a pending service and seller, approve/pay a withdrawal, change the commission rate and see the example update.
- [ ] After connecting Supabase: run the migrations, test RLS (a seller cannot approve their own account or edit commissions; a buyer cannot read another buyer's orders), and test the commission Edge Function on a completed order.

## License

SkillNest — built for the University of Barishal launch. All rights reserved.
