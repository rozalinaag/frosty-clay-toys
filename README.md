# Frosty Clay Toys

Link - https://frosty-clay-toys.vercel.app 
Online shop for handmade clay toys and New Year ornaments by master Rozalina Agisheva.
Built with **Next.js (App Router) + React 19 + TypeScript**.

![Frosty Clay Toys – home page](docs/preview-top.png)

<details>
<summary>Full page preview</summary>

![Frosty Clay Toys – full page](docs/preview-full.png)

</details>

> The preview uses system fonts; the live site loads *Mountains of Christmas* and *Nunito* from Google Fonts.

## Features

- Festive New Year design: falling snow, garland, warm colours
- Product catalog with cards, category filters, search and sorting
- Shopping cart (drawer) saved in the browser, free-shipping progress bar
- Pre-orders: the cart is sent to the shop owner via WhatsApp
- "Custom orders" section – toys made from a customer's photo or sketch
- Responsive layout, English language

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Project structure

- `src/lib/products.ts` – product data (names, prices, descriptions, photos)
- `src/lib/contact.ts` – WhatsApp number used for orders
- `src/context/CartContext.tsx` – cart state (useReducer + localStorage)
- `src/components/` – Header, Hero, Catalog, ProductCard, CartDrawer, Snow, Sections
- `public/images/` – product photos
- `src/app/globals.css` – all styles

## Add a new toy

1. Put a photo (about 800×1000 px, JPG) into `public/images/`.
2. Add an entry to the `PRODUCTS` array in `src/lib/products.ts`.

## Deploy

The easiest way is [Vercel](https://vercel.com): import this GitHub repository, keep the default
settings and click **Deploy**. Every `git push` to `main` then updates the live site automatically.
