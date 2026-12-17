# ShipYard — Everyday Gear Catalogue

ShipYard is a responsive product catalogue built with **Next.js App Router, React, TypeScript, and CSS**.

## Features
- Browse a typed catalogue of products and open a dedicated details page for each product.
- Search by product name, category, or tagline.
- Filter by category and sort by featured order, name, or price.
- Save and unsave favourite products; favourites persist in browser local storage.
- View an empty state when no products match the selected filters.
- Responsive layout and keyboard-visible focus states.

## Project structure
- `app/page.tsx` — catalogue home page.
- `app/components/Catalog.tsx` — client-side search, filters, sorting, and favourites.
- `app/components/ProductCard.tsx` — reusable product card.
- `app/data/products.ts` — Product TypeScript interface and sample product data.
- `app/products/[id]/page.tsx` — dynamic product detail route and static route parameters.
- `app/globals.css` — responsive styling.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm run start
```

## Concepts demonstrated
React component composition, state and effect hooks, controlled inputs, derived data with memoization, client-side filtering and sorting, browser storage, dynamic routing, static route generation, typed data modelling, responsive CSS, and accessible interaction states.

## Data and limitations
The catalogue currently uses local sample data. It does not connect to a live inventory API, database, authentication provider, or payment service.
