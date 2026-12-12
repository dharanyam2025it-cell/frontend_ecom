# Forma — considered goods for everyday

A responsive React storefront connected to the existing Forma product API.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

The app uses `https://backend-ecom-ruzt.onrender.com` by default. To point it at another compatible API, create a local `.env` file:

```env
VITE_API_BASE_URL=https://your-api.example
```

Then run `npm run build` for a production build or `npm run preview` to serve it locally.

## Store API integration

The frontend uses the existing API contracts without backend changes:

- `POST /api/register` and `POST /api/login`
- `GET /products?maxlimit=20` and `GET /product?pid=<id>`
- `POST /products`, `PATCH /product/:id`, and `DELETE /product/:id`

Product reads and management require a bearer JWT. The API requires sign-in to browse products; sellers and admins can access the studio, while the API remains authoritative for role and product ownership checks. Public registration only offers the supported `buyer` and `seller` roles. Admin accounts must already exist on the backend.

The API currently has no cart, checkout, order, or category endpoints. Search and sorting operate on the products returned by the API, and the shopping bag is frontend-only for the current browser session. No checkout action is presented.

The checked-in backend product schema does not declare the `sellerId` field that its product controllers use to enforce seller ownership. The studio sends the documented mutation requests and surfaces backend rejections; reliable seller editing/deletion requires the backend schema and ownership data to be aligned.

## Authentication and session

The login response returns a JWT that the frontend holds in `sessionStorage` (not a password or a persistent browser credential). The token is automatically attached to API requests, checked for expiry on app startup, and cleared when a protected API request returns `401`. Authorization failures are shown without treating client-side role state as a substitute for backend checks.

## Project structure

```text
src/
  components/  Shared navigation, product, form, modal, and loading components
  context/     Authentication, cart, and toast providers
  hooks/       Context hooks
  layouts/     Shared site layout
  pages/       Home, catalog, product, auth, cart, and seller studio
  routes/      Role-protected routes
  services/    Axios configuration and API services
  utils/       Error handling, JWT decoding, and price formatting
```
