# Product Requirements Document (PRD) — ShipYard

## 1. Product overview
**Product:** ShipYard — Everyday Gear Catalogue  
**Type:** Responsive web application  
**Current implementation:** Next.js, React, TypeScript, CSS, local sample data, and browser localStorage.

ShipYard provides a simple way to browse a curated catalogue of everyday products and inspect product details.

## 2. Problem statement
Visitors need a straightforward catalogue experience where they can find products without navigating a long unstructured list. They should be able to narrow the catalogue, compare basic prices, revisit favourites, and inspect product specifications.

## 3. Goals
- Present product information in a consistent card layout.
- Help visitors find products through search and category filters.
- Let visitors sort products by price or name.
- Let visitors save favourites between visits on the same browser.
- Provide a dedicated detail view for each product.
- Work on desktop and smaller screens.

## 4. Users
- **Catalogue visitor:** browses and searches the sample product collection.
- **Returning visitor:** uses saved favourites on the same browser.

No administrator, seller, or authenticated customer role is implemented.

## 5. Functional requirements
| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Browse products | Home page displays product cards with name, category, tagline, and price. |
| FR-02 | Search | Search matches product name, category, or tagline without case sensitivity. |
| FR-03 | Filter category | Selecting a category shows only matching products; All restores the full category set. |
| FR-04 | Sort | Visitor can select featured order, name A–Z, price low–high, or price high–low. |
| FR-05 | Save favourite | Visitor can save and unsave an individual product. |
| FR-06 | Persist favourites | Saved product IDs are restored from localStorage on the same browser. |
| FR-07 | Favourite-only view | Visitor can toggle a view containing only saved products. |
| FR-08 | Product details | Selecting a card opens its product detail route with description and specifications. |
| FR-09 | Unknown product | An invalid product ID displays the not-found experience. |
| FR-10 | Empty results | No-match state is shown with an action to clear filters. |

## 6. Non-functional requirements
- **Responsive:** layout should adapt to narrow and wide viewports.
- **Accessible:** controls have labels or accessible names; toggle state is exposed; keyboard focus remains visible.
- **Maintainable:** product shape is typed and UI responsibilities are split into reusable components.
- **Robust:** malformed local favourite data must not crash the page.
- **Privacy:** favourites remain in browser storage; the current app does not send them to a server.

## 7. Out of scope
Live inventory, backend APIs, database persistence, login/registration, role-based access, checkout, payment processing, order tracking, and AI recommendations are not part of this version.

## 8. Success criteria
The product is considered functionally complete for its current scope when all ten functional requirements can be demonstrated, the catalogue remains usable at mobile widths, favourites survive a same-browser refresh, and invalid product IDs reach the not-found state.

## 9. Assumptions and risks
- The catalogue is a small sample dataset maintained in source code.
- Browser storage can be unavailable or cleared by the visitor.
- Favourites do not synchronise between browsers or devices.
- Prices and product details are illustrative catalogue data, not live offers.

## 10. Future enhancements
A future release may add a backend API, database-backed inventory, accounts, cross-device saved items, product administration, checkout, and order management. These are roadmap ideas only.
