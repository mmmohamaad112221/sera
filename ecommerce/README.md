# ShopX – Next.js E‑Commerce Starter

A professional e‑commerce scaffold built with Next.js 14 App Router, Tailwind CSS, Prisma (SQLite), and Stripe Checkout.

## Quickstart

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

```bash
cp .env.example .env
# Edit STRIPE_SECRET_KEY (or leave empty to skip checkout)
```

3. Database setup:

```bash
npm run prisma:migrate -- --name init
npm run prisma:seed
```

4. Start dev server:

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Features
- Product grid and product detail pages
- Client-side cart state and cart page
- Stripe Checkout session API (test mode)
- Prisma ORM with SQLite and seed data
- Clean, responsive UI with Tailwind

## Notes
- Update `NEXT_PUBLIC_BASE_URL` in `.env` when deploying.
- Replace seed product images and data as needed.
- For production, switch Prisma datasource to a managed database.
