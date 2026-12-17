# Vet Icon (فيت آيكون) — Arabic RTL Homepage

Modern, responsive Arabic RTL veterinary platform homepage built from scratch with **React**, **Vite**, **Lucide Icons**, and modular CSS based on `Vet_Icon_Homepage_Implementation_Brief_EN.md`.

## Tech Stack

- **React 18** + **Vite 6**
- **lucide-react** for lightweight, consistent iconography
- **CSS Custom Properties + Modular Component CSS** with RTL logical properties (`dir="rtl"`, `lang="ar"`)
- **Cairo & Tajawal** Arabic typography

## Getting Started

### Prerequisites

- Node.js `>= 18`
- npm `>= 9`

### Installation & Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5173`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── assets/images/        # Local hero, banner, category, and sample product visuals
├── components/           # Reusable UI sections, cards, header, footer, and modals
├── data/
│   ├── navigation.js     # Header/footer links & placeholder route manifest
│   ├── heroSlides.js     # Exact 3-slide Hero Slider data
│   ├── services.js       # 4 Main Service Cards & 6 Platform Services
│   ├── categories.js     # Animal Categories & Veterinary Store Categories
│   └── products.js       # Structured API-ready sample product data & empty stats/best-sellers exports
└── styles/
    ├── tokens.css        # Brand color palette, spacing, radii, shadows, motion tokens
    └── global.css        # Base RTL rules, container, typography, reduced-motion support
```

## Implemented Sections & Data Integrity Notes

1. **Responsive Header** (`Header.jsx`): Sticky top bar with backdrop transition, Vet Icon logo, main Arabic navigation links, search modal, cart preview badge/drawer, login route placeholder, and mobile drawer.
2. **Three-Slide Hero Slider** (`HeroSlider.jsx`):
   - Slide 1: Veterinary Store (`تسوّق الآن` -> `/store`)
   - Slide 2: Veterinary Consultation (`احجز استشارة` -> `/consultations/book`)
   - Slide 3: Learning & Development (`استكشف الدورات` -> `/academy/courses`)
   - Smooth 750ms fade + RTL horizontal transition, staggered text entrance, subtle image scale, autoplay with pause on hover/focus/touch, RTL arrows, pagination tabs, touch swipe, keyboard navigation, and `prefers-reduced-motion` support.
3. **Statistics Bar** (`StatisticsBar.jsx`): Conditionally rendered only when `VERIFIED_STATISTICS` contains real verified data (currently empty/omitted per brief rules).
4. **Main Service Cards** (`MainServices.jsx`): 4 equal-height cards with supporting colors (Teal, Blue, Soft Orange, Warm Amber).
5. **New Arrivals** (`NewArrivals.jsx` + `ProductCard.jsx`): Uses clearly flagged sample layout cards (`IS_SAMPLE_CATALOG = true`, `price: null`) without inventing fake prices or stock counts; demonstrates available vs. unavailable disabled cart states.
6. **Services Overview** (`ServicesOverview.jsx`): 6 core platform services on a soft teal surface.
7. **Animal Categories** (`AnimalCategories.jsx`): 6 categories with subtle overlays and mobile horizontal scroll.
8. **Veterinary Store Categories** (`StoreCategories.jsx`): 4 clear store category cards.
9. **Best Sellers** (`BestSellers.jsx`): Conditionally rendered only when `BEST_SELLERS_PRODUCTS` has real sales data (currently empty/omitted per brief rules).
10. **Veterinary Academy Banner** (`AcademyBanner.jsx`) & **Service Provider Banner** (`ProviderBanner.jsx`).
11. **Footer** (`Footer.jsx`): Brand summary, service links, important links, and integration notice without fabricated social accounts.

## Placeholder Routes & Required Backend Integrations

All routes in `src/data/navigation.js` (`PLACEHOLDER_ROUTES`) are placeholder paths awaiting integration with your router and backend APIs:
- Store catalog, product detail, prices, discounts, stock, and checkout (`/store`, `/store/category/:slug`, `/store/product/:slug`, `/cart`)
- Authentication (`/login`)
- Consultation booking flow (`/consultations/book`, `/consultations`)
- Academy courses & enrollment (`/academy/courses`, `/academy`)
- News & reports (`/news`)
- Service provider onboarding (`/providers/join`)
- Platform service pages (`/services/*`)
- Animal category pages (`/animals/:slug`)
- Static legal/info pages & verified social media URLs (`/about`, `/privacy-policy`, `/terms`, `/contact`)
- Real analytics & sales metrics for `VERIFIED_STATISTICS` and `BEST_SELLERS_PRODUCTS` in `src/data/products.js`
