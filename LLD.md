# Low-Level Design (LLD) — ShipYard

## 1. Technology
- Next.js App Router
- React function components and hooks
- TypeScript
- CSS
- Browser localStorage

## 2. Data model
The `Product` interface in `app/data/products.ts` defines:
- `id: string` — stable route and lookup identifier.
- `name: string` — display name.
- `tagline: string` — short catalogue description.
- `price: number` — numeric price used for sorting and display.
- `category` — one of Sneakers, Audio, Wearables, or Gadgets.
- `emoji`, `accent` — visual presentation fields.
- `description` — detail-page description.
- `specs: string[]` — product specification list.

The module exports the sample `products` array and `getProduct(id)`, which returns the matching product or `undefined`.

## 3. Component design
### Home page — `app/page.tsx`
Imports `products` and passes the collection to `Catalog`.

### Catalog — `app/components/Catalog.tsx`
State:
- `query`: current search text.
- `category`: selected category or All.
- `sort`: featured, price-low, price-high, or name.
- `favorites`: array of saved product IDs.
- `favoritesOnly`: whether to show only saved items.
- `favoritesLoaded`: prevents the initial empty state from overwriting saved favourites before loading completes.

Derived values:
- `categories`: unique categories plus All.
- `visibleProducts`: products filtered by search, category, and favourite selection, then sorted according to the selected sort mode.

Search checks the lower-case product name, tagline, and category. Sorting copies the filtered array before sorting, so the imported source array is not mutated.

Favourite behaviour:
1. On mount, read the `shipyard.favorites.v1` key from localStorage.
2. Parse the value and accept it only when it is an array of strings.
3. Toggle a product ID using a functional state update.
4. After initial loading, serialize the favourites array back to localStorage.
5. Catch storage or JSON errors and log them rather than crashing the catalogue.

### Product card — `app/components/ProductCard.tsx`
Receives `product`, `isFavorite`, and `onToggleFavorite` as props. It renders a link to `/products/{id}` and a separate accessible favourite button.

### Detail route — `app/products/[id]/page.tsx`
Uses `generateStaticParams` to create paths for the sample product IDs. The page awaits the dynamic route params, calls `getProduct(id)`, and invokes Next.js `notFound()` when no record exists.

## 4. Interaction and state rules
- Search input updates `query` on change.
- Category and sort selects update their corresponding state.
- Saved toggle updates `favoritesOnly`.
- Favourite buttons add or remove IDs from `favorites`.
- Clear filters resets search, category, and favourites-only mode.
- When no products match, an empty-state message and clear-filters action are shown.

## 5. Error and edge-case handling
- Invalid or malformed saved-favourites JSON is ignored safely.
- localStorage read/write failures are caught and logged.
- Unknown product IDs show the framework's not-found page.
- Empty search results show a helpful empty state.
- Favourite persistence is browser-local; clearing browser storage removes it.

## 6. Important implementation constraints
There are no API request handlers, server middleware, database models, SQL tables, authentication flows, or payment operations in the current implementation. HTTP status-code behaviour for a custom backend is therefore outside the current design.
