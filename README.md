# ظبطهالك (Zabthalahak) — Frontend

Arabic-first (RTL), founder-operated 3D-printing e-commerce & business management platform.
Founder & store manager: **لؤي رائد**.

This repo currently contains the **storefront + admin dashboard frontend only**, built with React + Vite + Tailwind CSS, running against local mock JSON data. The backend (Node.js/Express/MongoDB) has not been started yet — see [Status](#status) and [Next Steps](#next-steps) below.

---

## Status

**What's built (frontend, mock-data stage):**

- Storefront: home, products list/detail, printers list/detail + inquiry form, cart, checkout, order confirmation, order tracking, custom-request form/confirmation/status tracking, about, login/register, profile, 404.
- Admin dashboard: dashboard home, orders list/detail, custom requests list/detail, products list/form, categories, inventory, printers list/form, customers list/detail, reports, audit log, settings.
- Cross-cutting: auth context (mocked via `localStorage`), cart context, light/dark theme with flash-of-theme prevention, protected admin routes (redirects to `/login` if not an authenticated admin), RTL Arabic layout throughout.
- Data layer: `src/services/api.js` reads from `public/mock-data/*.json` — a temporary stand-in for real API calls, already shaped so swapping to the real backend later is mostly a matter of changing this one file.

**Known temporary/mock behavior (expected to be replaced by the backend, not bugs):**

- Auth stores users and plain-text passwords in `localStorage` — this is a placeholder only and must never reach production.
- All writes (creating orders, custom requests, products, etc.) don't currently persist anywhere real — they either don't persist or only touch local state.
- No image upload handling yet — product images are placeholders/URLs.
- No environment-based API base URL yet (`api.js` is hardcoded to `/mock-data`).

## Tech Stack

- React 19, React Router 7
- Vite
- Tailwind CSS 3 (CSS-variable-based theme tokens, dark mode via `class` strategy)
- ESLint (flat config)

Planned backend (per project spec): Node.js, Express.js, MongoDB (Mongoose), modular monolith architecture.

## Getting Started

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev       # start dev server (Vite)
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

Demo accounts (mock auth, seeded automatically on first load into `localStorage`):

| Role     | Identifier            | Password  |
|----------|------------------------|-----------|
| Admin    | `admin@zabthalahak.com`| `admin123`|
| Customer | `01012345678`          | `123456`  |

## Project Structure

```text
src/
├── components/     # shared + storefront-specific presentational components
├── features/       # auth, cart, theme — context providers
├── hooks/          # useFetch, etc.
├── layouts/        # StorefrontLayout, AdminLayout
├── pages/
│   ├── storefront/
│   └── admin/
├── routes/         # AppRoutes.jsx — all route definitions
├── services/       # api.js — data access layer (mock JSON today, real API later)
└── utils/
public/mock-data/   # temporary JSON "database" consumed by services/api.js
```

## Next Steps

### 1. Ship this frontend as-is (this week)
- [ ] `git init`, commit, create GitHub repo **`zabthalahak-frontend`**, push.
- [ ] Deploy the mock-data version to Vercel (or Netlify) as a live demo/portfolio piece.
- [ ] Add a favicon and social preview (OG) image/meta tags to `index.html`.
- [ ] Quick pass on `NotFound.jsx`, empty states, and loading states in the admin pages you haven't stress-tested yet.

### 2. Build the backend (separate repo: `zabthalahak-backend`)
Following the architecture in the project spec: Node.js + Express + MongoDB, modular monolith, `modules/{auth,users,products,categories,cart,orders,payments,custom-requests,printers,reviews,inventory,admin}`, REST API under `/api/v1/...`, consistent success/error response envelope, JWT-based auth with bcrypt-hashed passwords, role-based access (`ADMIN` vs `CUSTOMER`).

### 3. Wire frontend to the real backend
- [ ] Replace `src/services/api.js`'s mock `fetch('/mock-data/...')` calls with real HTTP calls to the backend (base URL from an environment variable, e.g. `VITE_API_URL`).
- [ ] Replace the `localStorage`-based `AuthContext` with real JWT auth (login/register hitting the backend, token stored appropriately, refresh handling).
- [ ] Remove the seeded mock admin/customer accounts once real auth is live.
- [ ] Add proper error/loading UI where `useFetch` currently swallows errors silently.

### 4. Before real customers use it
- [ ] Environment variables / secrets management, HTTPS, basic rate limiting on the backend.
- [ ] Real image hosting/upload for products and printers.
- [ ] Manual payment-confirmation workflow wired end-to-end (per the business model — no payment gateway in v1).
