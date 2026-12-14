# Frosty Clay Toys

Handmade clay toys shop with a New Year / Christmas look.
Next.js (App Router) + React 19 + TypeScript.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

- `src/lib/products.ts` – product data (edit here to add toys)
- `src/context/CartContext.tsx` – cart state (useReducer + localStorage)
- `src/components/` – Header, Hero, Catalog (filter / search / sort), ProductCard, CartDrawer, Snow
- `public/images/` – product photos (add a photo + an entry in products.ts to add a toy)
- `src/app/globals.css` – all styles
