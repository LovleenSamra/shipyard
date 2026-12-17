# High-Level Design (HLD) — ShipYard

## 1. Purpose
ShipYard is a responsive product-catalogue web application. It lets visitors browse a small set of sample products, search and filter the catalogue, sort results, save favourites in the current browser, and open a product detail page.

## 2. Scope and system boundary
The current version is a frontend application. Product records are stored in a TypeScript data module and favourites are stored in browser localStorage.

Included:
- Product catalogue and product detail views.
- Search by product name, category, or tagline.
- Category filtering and sorting by featured order, name, or price.
- Favourite selection and persistence in the same browser.
- Responsive presentation and accessible interaction states.

Not included in the current version:
- A backend service or REST API.
- A database or shared inventory.
- User accounts, authentication, or cross-device favourites.
- Checkout, orders, or payment processing.
- Live LLM/AI features.

## 3. Architecture
The application uses Next.js App Router, React, TypeScript, and CSS.

```text
Browser
  |
  v
Next.js application
  |
  +--> Home route (app/page.tsx)
  |      |
  |      v
  |    Catalog client component
  |      |-- search / category / sort state
  |      |-- favourite state <--> browser localStorage
  |      |
  |      v
  |    ProductCard components
  |
  +--> Product detail route (/products/[id])
         |
         v
       Product data module (app/data/products.ts)
```

## 4. Main components
- **Home route:** loads the local product collection and renders the catalogue.
- **Catalog:** manages interactive search, category, sort, and favourite filters.
- **ProductCard:** displays a product summary and a link to its detail page.
- **Product detail route:** reads the product ID from the route and displays its description and specifications; unknown IDs use Next.js not-found handling.
- **Product data module:** defines the Product TypeScript interface, sample records, and lookup helper.
- **Browser localStorage:** persists favourite product IDs on the same browser.

## 5. Main data flow
1. The home route imports the sample product array.
2. The array is passed to Catalog as a prop.
3. Catalog derives the visible products from the current search, category, sort, and favourites state.
4. ProductCard renders each visible record.
5. A favourite action updates React state; an effect saves the updated IDs to localStorage.
6. Selecting a product navigates to its dynamic detail route, which looks up the ID in the same local data module.

## 6. Quality attributes
- **Usability:** clear search, filter, sort, and empty-state feedback.
- **Accessibility:** semantic controls, labels, visible focus states, and pressed states for toggle buttons.
- **Maintainability:** typed product records and reusable React components.
- **Performance:** small local dataset; filtering and sorting happen in the browser.
- **Responsiveness:** CSS adapts the layout to smaller screens.

## 7. Constraints and future architecture
The sample catalogue is static and local. A production version could introduce a backend API, persistent database, authentication, inventory management, and checkout. Those services are future work and are not represented as implemented in this repository.
