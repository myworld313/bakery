# Sunday Loaf

A website for a neighborhood bakery in Tampa. Customers browse the menu, add items to a cart, choose a pickup time and pay online with Stripe.

I designed it in Figma first, then built it with React, TypeScript and Tailwind CSS. The menu and orders live in a Supabase (Postgres) database.

## Features

- **Live menu.** Products load from the database. Filter them by category (pastries, breads, sweets). Sold-out items can't be added.
- **Cart.** Add, remove and change quantities in a slide-out drawer. The cart is saved in the browser, so it survives a reload.
- **Pickup checkout.** Customers enter their name and contact details and choose a pickup time in Tampa time, from 1 hour to 14 days ahead. Daylight-saving changes are handled.
- **Stripe payments.** Customers pay on Stripe's hosted page, then land on an order page that confirms when the payment goes through.
- **Responsive.** Laid out for phone, tablet and desktop, down to 360px wide.
- **Accessible.** Semantic HTML, keyboard-friendly menus and dialogs, and reduced motion for people who ask for it.

## How checkout works

The browser never decides what an order costs.

1. Before checkout, the cart re-checks current prices and stock with the database.
2. The browser sends only product ids and quantities to the `create-checkout` Supabase Edge Function.
3. That function looks up the prices on the server, saves the order and returns a Stripe Checkout link.
4. After payment, the `stripe-webhook` Edge Function marks the order as paid.
5. The order page checks the order's status and empties the cart once payment is confirmed.

## Tech stack

| Area | Tools |
| --- | --- |
| Front end | React 19, TypeScript, React Router |
| Styling | Tailwind CSS v4, with design tokens from Figma |
| Build | Vite |
| Data | Supabase (Postgres), with generated TypeScript types |
| Payments | Stripe Checkout, through Supabase Edge Functions |
| Quality | oxlint, Node's built-in test runner, GitHub Actions |

## Project structure

```
src/
  cart/         cart state, browser storage, price checks, pickup times, checkout call
  components/   page sections (Hero, Featured, Footer…) and the cart drawer and checkout form
  layout/       shared layout: header, footer, cart
  lib/          Supabase client and generated database types
  pages/        Home and the order confirmation page
  routes/       routes
tests/          cart and pickup-time tests
```

## Run it locally

You need Node 24 and a Supabase project.

```bash
npm install
cp .env.example .env.local   # then add your Supabase URL and publishable key
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Lint with oxlint |
| `npm test` | Run the cart tests |

## Quality checks

Every pull request into `main` must pass these checks before it can merge:

- **Build and lint:** lint, tests and a full type-checked build
- **CodeQL:** GitHub's security scan of the JavaScript and TypeScript
- **Environment files and npm advisories:** fails if a `.env` file is committed or a dependency has a high-severity advisory

Work moves from a `coder` branch to `agents`, then into `main` through a reviewed pull request.

## Design

The design system started in Figma. Colors, type sizes and spacing are design tokens in `src/index.css` that mirror the Figma file. Headings use EB Garamond and body text uses Karla.
