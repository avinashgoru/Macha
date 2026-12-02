# MACHÁ

**Ceremonial-grade matcha storefront and full-stack ordering platform.**

MACHÁ is a specialty Japanese tea café web application built with React 19 and Vite on the frontend and an Express and MongoDB REST API on the backend. It delivers an editorial storefront, interactive drink customization, cart and checkout workflows, and cookie-based session authentication.

![React](https://img.shields.io/badge/React-19.2-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=flat-square&logo=vite&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.19-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)

---

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Screenshots and Preview](#screenshots-and-preview)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Folder Structure](#folder-structure)
- [Installation and Setup](#installation-and-setup)
- [Available Scripts](#available-scripts)
- [Application Workflow](#application-workflow)
- [Development Status and Roadmap](#development-status-and-roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Project Links](#project-links)

---

## Project Overview

MACHÁ provides a digital storefront and ordering experience for a ceremonial matcha and Japanese tea café brand. It pairs a calm, editorial brand presence with practical café ordering flows—allowing customers to browse curated drinks, customize preparation options, manage favorites and cart items, and authenticate securely for checkout and account management.

### What It Solves

- **Structured Drink Customization:** Eliminates rigid menu items by supporting dynamic option groups (size, milk base, sweetness level, temperature, and serving style) with live unit and total price calculation.
- **Seamless Returning-User UX:** Remembers valid customization preferences across products and restores authenticated sessions via secure `HttpOnly` cookies.
- **Production-Oriented API Foundation:** Separates storefront UI from a hardened Express/MongoDB backend with explicit request validation, centralized error contracts, structured logging, and sensitive data redaction.

### Intended Users

- **Customers** exploring ceremonial matcha, hojicha, sencha, and seasonal drinks, customizing orders, and managing their profiles.
- **Developers** extending a decoupled React + Express + MongoDB e-commerce architecture with clean service and route boundaries.

---

## Key Features

### Implemented Features

#### Storefront & Menu Experience
- **Editorial Landing Page:** Hero section, curated best-sellers showcase, brand philosophy banner, and café information sections with JSON-LD `CafeOrCoffeeShop` structured metadata.
- **Interactive Menu & Filtering:** Filter drinks by category (`All`, `Matcha`, `Hojicha`, `Tea`, `Seasonal`), search across names, categories, and descriptions, and filter by saved favorites.
- **Drink Customization & Dynamic Pricing:** Configure product-specific options (size, milk type, sweetness, temperature, or cup/cone serving) with deterministic cart item keys and live INR (`₹`) pricing.
- **Organic Preference Memory:** Automatically applies previously selected options (such as milk or sweetness preferences) when viewing compatible drinks.
- **Resilient Media & Availability States:** Uses a `SafeImage` component with graceful fallback visuals when product photography is absent and disables ordering for unavailable (`Sold Out`) items.
- **Brand, Locations & Contact Pages:** Dedicated pages for sourcing philosophy (`/about`), upcoming café spaces (`/locations`), and accessible client-validated inquiries (`/contact`).

#### Cart, Checkout & Order Tracking (Client State)
- **Cart Management:** Add configured items, adjust quantities, remove items, and review order totals on `/order`.
- **Protected Checkout & Order Views:** Requires authentication to access `/order/checkout`, `/orders`, and `/orders/:orderId`, supporting pickup or delivery selection, client-side validation, order confirmation snapshots, and one-click reordering.

#### Authentication & Customer Account (Full-Stack)
- **Cookie-Based Session Auth:** Registration, login, logout, and automatic session restoration using `HttpOnly` cookies backed by a MongoDB `Session` collection.
- **Password Recovery & Security:** Forgot-password and reset-password flows using cryptographic tokens stored as SHA-256 hashes, plus authenticated password changes on `/account` with session invalidation across other devices.
- **Backend Profile & Address API:** REST endpoints for reading/updating customer profiles and managing multiple delivery addresses with single-default address invariants.

#### Backend Infrastructure & Security
- **Hardened Express Pipeline:** Configured with `helmet`, strict origin-based `cors` (`credentials: true`), `100kb` payload size caps, request correlation via `X-Request-Id`, and centralized error formatting.
- **Redacted Observability:** Structured logger with recursive redaction for sensitive keys (`password`, `token`, `authorization`, `cookie`).
- **SEO & Accessibility Foundations:** Route-level document title and Open Graph/Twitter meta management (`SEO.jsx`), `robots.txt`, optional build-time `sitemap.xml` generation, skip-to-content navigation, and accessible form error announcements.

### Planned / Stubbed Features

The following backend routes and integrations exist as architectural boundaries (returning `501 Not Implemented` on the server) and are scheduled for future implementation:

- Server-persisted product and category catalog APIs (`/api/v1/products`, `/api/v1/categories`)
- Server-persisted cart and checkout/order APIs (`/api/v1/cart`, `/api/v1/orders`)
- Backend contact form submission handler (`/api/v1/contact`) and email delivery integration for password recovery
- Frontend UI controls for editing profile fields and managing saved delivery addresses on `/account`
- Payment gateway integration and admin workflows

---

## Screenshots and Preview

> Application UI screenshots have not yet been added to this repository.

To improve visual onboarding for contributors and reviewers, consider adding screenshots (for example, under `docs/screenshots/`) covering:

1. **Home Page (`/`)** — Hero showcase and best-sellers grid
2. **Menu & Filtering (`/menu`)** — Category filters, search bar, and favorites toggle
3. **Product Customization (`/menu/:productId`)** — Option groups and dynamic pricing
4. **Order & Checkout (`/order`, `/order/checkout`)** — Cart summary and fulfillment form
5. **Authentication & Account (`/login`, `/account`)** — Auth forms and account security view

---

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19 (`react`, `react-dom`), React Router 7 (`react-router-dom`) |
| **Build & Bundling** | Vite 8, `@vitejs/plugin-react` |
| **Styling** | Modular vanilla CSS with custom design tokens (`variables.css`), fluid typography (`Playfair Display`, `Inter`), and co-located stylesheets |
| **Backend** | Node.js (ESM), Express 4 (`express`), `cors`, `helmet`, `cookie-parser`, `dotenv` |
| **Database & Auth** | MongoDB, Mongoose 9, `bcrypt`, Node `crypto` (SHA-256 token hashing) |
| **Linting & Formatting** | Oxlint (`oxlint` with React & Oxc rules), Prettier (`.prettierrc`) |
| **Testing** | Vitest, Supertest, `@vitest/coverage-v8` (backend unit and integration suites) |

---

## Project Architecture

MACHÁ is organized as a decoupled **frontend SPA** at the repository root and a **REST API service** inside `server/`:

### Frontend (`src/`)
- **Entry & Routing:** [src/main.jsx](src/main.jsx) wraps the app in `BrowserRouter` and `AuthProvider`. [src/App.jsx](src/App.jsx) eagerly loads `Home` and code-splits secondary and authenticated routes via `React.lazy` and `Suspense`, guarded by `ErrorBoundary` and `ProtectedRoute`.
- **State & Data Boundaries:**
  - `AuthContext` communicates with the backend through [src/services/apiClient.js](src/services/apiClient.js) and [src/services/auth.service.js](src/services/auth.service.js) with `credentials: 'include'`.
  - Cart (`useCart`), favorites (`useFavorites`), order snapshots (`useOrders`), and drink option preferences (`usePreferences`) currently run in React state alongside local catalog data in `src/data/products.js` via `productService.js`.
- **Design System:** Global tokens in [src/styles/variables.css](src/styles/variables.css) define the botanical green (`#344e41`) and warm cream (`#fdfcf8`) palette, spacing scale, shadows, and responsive breakpoints, paired with page- and component-level CSS files.

### Backend (`server/`)
- **Layered MVC + Service Pattern:** Routes (`/api/v1/*`) pass through `validate(schema)` and `authenticate` middleware into controllers, domain services (`auth.service.js`, `account.service.js`, `passwordRecovery.service.js`), and Mongoose models (`User`, `Session`, `PasswordResetToken`, `Product`, `Category`, `Cart`, `Order`).
- **API Documentation:** Detailed backend contracts, security policies, data model notes, and test strategies are documented in [server/README.md](server/README.md).

---

## Folder Structure

```text
Macha/
├── public/                         # Static public assets (favicon.svg, icons.svg, robots.txt)
├── scripts/
│   └── generate-sitemap.js         # Prebuild script generating public/sitemap.xml when VITE_SITE_URL is set
├── server/                         # Express + MongoDB backend service
│   ├── src/
│   │   ├── config/                 # Environment validation (env.js) and Mongoose connection (database.js)
│   │   ├── controllers/            # HTTP controllers (auth, account, health)
│   │   ├── middleware/             # authenticate, validate, requestId, requestLogger, errorHandler
│   │   ├── models/                 # Mongoose schemas (User, Session, PasswordResetToken, Product, Category, Cart, Order)
│   │   ├── routes/                 # Versioned /api/v1 route definitions
│   │   ├── services/               # Auth, account, and password recovery business logic
│   │   ├── utils/                  # AppError, asyncHandler, redacted logger, notImplemented stub
│   │   ├── validators/             # Request validation schemas for auth and account endpoints
│   │   ├── app.js                  # Express application setup and middleware pipeline
│   │   └── server.js               # Database boot sequence and graceful shutdown handlers
│   ├── tests/
│   │   ├── integration/            # Supertest API, security, logging, auth, and account tests
│   │   ├── unit/                   # Isolated unit tests for schemas, services, and middleware
│   │   └── setup.js                # Test environment bootstrap
│   ├── .env.example                # Backend environment variable template
│   ├── package.json                # Backend scripts and dependencies
│   ├── README.md                   # Detailed backend foundation documentation
│   └── vitest.config.js            # Vitest configuration
├── src/                            # React frontend application
│   ├── assets/                     # Images (hero, products), fonts, icons, logos
│   ├── components/                 # Reusable UI components (buttons, cards, common, footer, forms, navigation)
│   ├── config/                     # Normalized Vite environment config
│   ├── context/                    # AuthContext provider and hook
│   ├── data/                       # Static catalog, best sellers, locations, navigation, and footer data
│   ├── hooks/                      # Custom hooks (useCart, useFavorites, useOrders, usePreferences)
│   ├── pages/                      # Route-level page components and styles
│   ├── sections/                   # Home page sections (Hero, BestSellers, BrandBanner, Information)
│   ├── services/                   # apiClient, auth.service, productService
│   ├── styles/                     # Design tokens and global stylesheets
│   ├── utils/                      # Currency formatter (INR) and client logger
│   ├── App.jsx                     # Root component and route configuration
│   └── main.jsx                    # Application entry point
├── .env.example                    # Frontend environment variable template
├── .oxlintrc.json                  # Oxlint configuration
├── .prettierrc                     # Prettier formatting configuration
├── index.html                      # HTML entry document and default SEO metadata
├── package.json                    # Frontend scripts and dependencies
├── README.md                       # Project documentation
└── vite.config.js                  # Vite configuration
```

---

## Installation and Setup

### Prerequisites

- **Node.js** (v18+ recommended for native `node --watch` support in the backend dev script)
- **npm** (included with Node.js)
- **MongoDB** (local MongoDB instance or remote MongoDB URI for running the backend server)

### 1. Clone the Repository

```bash
git clone https://github.com/avinashgoru/Macha.git
cd Macha
```

### 2. Configure and Start the Backend (`server/`)

```bash
cd server
npm install
```

Copy `server/.env.example` to `server/.env` and configure your local environment values:

```bash
cp .env.example .env
```

> On Windows PowerShell, use `Copy-Item .env.example .env`.

| Variable | Required | Default | Description |
|---|---|---|---|
| `NODE_ENV` | No | `development` | Runtime mode (`development`, `production`, or `test`) |
| `PORT` | No | `5000` | Port the Express server listens on |
| `CLIENT_URL` | Prod only | `http://localhost:5173` (dev fallback) | Allowed frontend origin for CORS |
| `MONGODB_URI` | **Yes** | — | MongoDB connection string (e.g., `mongodb://127.0.0.1:27017/macha`; `127.0.0.1` is rejected in `production`) |
| `SESSION_TTL_MS` | No | `604800000` | Session cookie and record lifetime in ms (7 days) |
| `COOKIE_NAME` | No | `macha_session` | Name of the `HttpOnly` session cookie |
| `PASSWORD_RESET_TTL_MS` | No | `3600000` | Password reset token lifetime in ms (1 hour) |

Start the backend development server (ensure MongoDB is running first):

```bash
npm run dev
```

The API will listen on `http://localhost:5000` under `/api/v1`.

### 3. Configure and Start the Frontend (Repository Root)

In a separate terminal from the project root:

```bash
npm install
```

Optionally copy `.env.example` to `.env` if you want to override defaults:

```bash
cp .env.example .env
```

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_SITE_URL` | No | `""` | Canonical site URL used for meta tags and `sitemap.xml` generation during `prebuild` |
| `VITE_API_BASE_URL` | No | `http://localhost:5000` | Base URL for backend API requests |

Start the Vite development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser to view the application.

> **Security Note:** Never commit `.env` or `.env.local` files containing real database credentials or secrets. The root [.gitignore](.gitignore) excludes `.env` and `.env.local` files—always verify `git status` before committing changes.

---

## Available Scripts

### Frontend (`package.json`)

| Command | Underlying Script | Purpose |
|---|---|---|
| `npm run dev` | `vite` | Starts the Vite development server with HMR at `http://localhost:5173` |
| `npm run prebuild` | `node scripts/generate-sitemap.js` | Automatically runs before `build` to generate `public/sitemap.xml` if `VITE_SITE_URL` is set |
| `npm run build` | `vite build` | Bundles the production frontend into `dist/` |
| `npm run lint` | `oxlint` | Runs Oxlint checks across the frontend codebase |
| `npm run preview` | `vite preview` | Serves the production build locally for verification |

### Backend (`server/package.json`)

Run these commands inside the `server/` directory:

| Command | Underlying Script | Purpose |
|---|---|---|
| `npm run dev` | `node --watch src/server.js` | Starts the Express server in watch mode |
| `npm start` | `node src/server.js` | Starts the Express server in standard mode |
| `npm test` | `vitest run` | Runs the backend unit and integration test suite once |
| `npm run test:watch` | `vitest` | Runs Vitest in interactive watch mode |
| `npm run test:coverage` | `vitest run --coverage` | Executes backend tests and outputs V8 coverage reports |

---

## Application Workflow

1. **Discover & Browse:** Visitors land on `/` to explore the brand story and best-sellers, then navigate to `/menu` to filter drinks by category, search terms, or favorites.
2. **Customize & Add to Order:** Selecting a product opens `/menu/:productId`, where customers pick options (such as size, milk, sweetness, or temperature), see real-time price updates, and add configured items to their cart while saving preferences for subsequent drinks.
3. **Review Cart:** Opening `/order` displays line items with selected options, quantity controls, item removal, and subtotal calculation.
4. **Authenticate:** Attempting to proceed to `/order/checkout`, `/orders`, or `/account` without an active session redirects through `ProtectedRoute` to `/login` (with links to `/register` and `/forgot-password`), preserving the intended destination for post-login redirect.
5. **Checkout & Order History:** Authenticated users complete pickup or delivery details on `/order/checkout`, receive a generated order reference (`MACHA-XXXXXX`), and can inspect past orders or trigger a reorder from `/orders` and `/orders/:orderId`.
6. **Manage Account:** Authenticated users view profile details and update their password on `/account`.

---

## Development Status and Roadmap

| Area | Status | Notes |
|---|---|---|
| Frontend Storefront, Menu, Cart, Checkout UI | **Completed** | Uses local catalog data (`src/data/products.js`) and client-side state hooks |
| Frontend Auth & Account Pages | **Completed** | Integrated with `/api/v1/auth/*` and `/api/v1/account/*` via `AuthContext` |
| Backend Core, Security, Logging & Models | **Completed** | Express middleware, Mongoose schemas, and Vitest test suites |
| Backend Auth & Customer Account APIs | **Completed** | Register, login, logout, password reset, profile, and address CRUD |
| Backend Catalog, Cart, Order & Contact APIs | **Planned (`501`)** | Route placeholders defined in `server/src/routes/`; persistence pending |
| Payment Processing & Email Delivery | **Planned** | Password recovery uses a mockable service boundary; payments not yet integrated |

---

## Contributing

Contributions are welcome. To propose changes cleanly:

1. Fork the repository and clone your fork locally.
2. Create a feature branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. Make focused changes following existing code and styling conventions (`.prettierrc` and `.oxlintrc.json`).
4. Run quality checks before committing:
   ```bash
   # Frontend lint & build check
   npm run lint
   npm run build

   # Backend test suite
   cd server
   npm test
   ```
5. Commit your changes and open a pull request against `main` describing what changed and why.

---

## License

Licensing information has not yet been provided for this repository (no `LICENSE` file is currently present).

---

## Project Links

- **Repository:** [https://github.com/avinashgoru/Macha](https://github.com/avinashgoru/Macha)
- **Issue Tracker:** [https://github.com/avinashgoru/Macha/issues](https://github.com/avinashgoru/Macha/issues)
- **Backend Documentation:** [server/README.md](server/README.md)
