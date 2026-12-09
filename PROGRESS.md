# WaterLink Frontend — Progress Tracker

> Last updated: 2026-11-28 (Navbar role-based, hero video, home UI polish session)
> Node: v22.14.0 | npm: 10.9.2 | Vite + React 18 + Tailwind

---

## Foundation (Previous session — DONE)

- [x] package.json, vite.config.js, tailwind.config.js, postcss.config.js, index.html
- [x] src/styles/tokens.css, globals.css — design tokens, dark mode
- [x] src/utils/constants.js, formatters.js, validators.js, commissionCalculator.js
- [x] src/data/categories.js (11 categories), providers.js (12 providers), plans.js, faqs.js, mockTransactions.js, strings.js
- [x] src/services/apiClient.js, authService.js, marketplaceService.js, requestService.js, bookingService.js, accountService.js, adminService.js
- [x] src/hooks/useDebounce.js, useFilters.js, useLocalStorage.js, useMediaQuery.js
- [x] src/context/AuthContext.jsx, ThemeContext.jsx, ToastContext.jsx, NotificationsContext.jsx
- [x] src/components/ui — Button, Input, Select, Textarea, Checkbox, Card, Badge, Modal, Drawer, Dropdown, Tabs, Stepper, Table, Pagination, Skeleton, Spinner, EmptyState, ErrorState, Avatar, RatingStars, StatCard, FileUpload, SearchBar, Breadcrumbs, MediaImage, index.js
- [x] src/components/feedback — ToastContainer, CookieBanner, ScrollToTop, ComplianceBanner
- [x] src/components/layout — Logo, Navbar, Footer, NotificationBell
- [x] src/components/marketplace — CategoryIcon, ProviderCard, CommissionCalculator, BookingStatusTracker, EmergencyWaterModal
- [x] src/layouts/PublicLayout.jsx, AuthLayout.jsx, DashboardLayout.jsx
- [x] public/ — favicon.svg, SVG placeholders for 11 categories, 12 providers, 1 hero, 1 banner, 1 water-placeholder

---

## Entry points (DONE)

- [x] src/main.jsx
- [x] src/App.jsx
- [x] src/routes/index.jsx (route config + role guards)

---

## Public Pages

- [x] Home (/)
- [x] Services (/services)
- [x] Category Detail (/services/:slug)
- [x] Provider Listing (/providers)
- [x] Provider Profile (/providers/:id)
- [x] How It Works (/how-it-works)
- [x] Pricing (/pricing)
- [x] For Providers (/for-providers)
- [x] For Business (/for-business)
- [x] About (/about)
- [x] Contact (/contact)
- [x] FAQ (/faq)
- [x] Terms of Service (/terms)
- [x] Privacy Policy (/privacy)
- [x] Commission Policy (/commission-policy)
- [x] 404 (*)

---

## Auth Pages

- [x] Login (/login)
- [x] Customer Register (/register)
- [x] Provider Register (/register/provider) — multi-step
- [x] Forgot Password (/forgot-password)

---

## Customer Pages

- [x] Dashboard (/customer)
- [x] New Request Wizard (/customer/requests/new)
- [x] My Requests (/customer/requests)
- [x] Request Detail + Quotes (/customer/requests/:id)
- [x] Compare Quotes (/customer/compare/:requestId)
- [x] Bookings List (/customer/bookings)
- [x] Booking Detail (/customer/bookings/:id) — 9-status tracker
- [x] Recurring Bookings (/customer/recurring)
- [x] Saved Addresses (/customer/addresses)
- [x] Payments & Invoices (/customer/payments)
- [x] Reviews (/customer/reviews)
- [x] Complaints & Disputes (/customer/disputes)
- [x] Notifications (/customer/notifications)
- [x] Profile (/customer/profile)
- [x] Support (/customer/support)

---

## Business Pages

- [x] Business Dashboard (/business)
- [x] Locations (/business/locations)
- [x] Expense Reports (/business/reports)
- [x] Supplier Performance (/business/suppliers)

---

## Provider Pages

- [x] Provider Dashboard (/provider)
- [x] Business Profile & Portfolio (/provider/profile)
- [x] Documents & Verification (/provider/verification)
- [x] Services & Areas (/provider/services)
- [x] Enquiries Inbox (/provider/enquiries)
- [x] Submit Quotation (/provider/enquiries/:requestId/quote)
- [x] Bookings & Status Updates (/provider/bookings)
- [x] Earnings & Settlements (/provider/earnings)
- [x] Subscription (/provider/subscription)
- [x] Reviews (/provider/reviews)
- [x] Analytics (/provider/analytics)

---

## Admin Pages

- [x] Admin Dashboard (/admin)
- [x] Customers (/admin/customers)
- [x] Providers Directory (/admin/providers)
- [x] Verification Queue (/admin/verification)
- [x] Service Categories (/admin/categories)
- [x] Booking Monitor (/admin/bookings)
- [x] Commission Config (/admin/commissions)
- [x] Subscriptions (/admin/subscriptions)
- [x] Ads Manager (/admin/ads)
- [x] Payments & Refunds (/admin/payments)
- [x] Disputes (/admin/disputes)
- [x] Fraud & Alerts (/admin/fraud)
- [x] Audit Log (/admin/audit-log)

---

## Final Steps

- [x] npm run build — zero errors
- [x] Fixed StatCard JSX-vs-component icon crash on all 4 dashboards + EarningsPage
- [x] Added ErrorBoundary around App, PublicLayout, AuthLayout, and DashboardLayout
- [x] Upgraded DashboardLayout (collapsible sidebar, topbar search, user menu, mobile drawer)
- [x] Upgraded Customer, Provider, Business, and Admin dashboard homes with charts, tables, skeletons, and interactive actions
- [x] Fixed Button (`fullWidth`, `aqua`), Badge (`info`, status helpers), Table (sticky header, zebra/hover, empty state), EmptyState (`message` fallback), and invalid `bg-surface-50` classes
- [x] Mapped uploaded service images in `src/data/images.js` (and `serviceImages.js`) across Home, Services, CategoryDetail, ProviderCard, ProviderProfile, NewRequestWizard, CustomerDashboard, HowItWorks, ForProviders, ForBusiness, About, Pricing, Login, and Register
- [x] Fixed Navbar single-line alignment (`whitespace-nowrap`) at 1024px & 1280px+ with drawer below 1024px
- [x] Redesigned DashboardLayout (260px/72px grouped sidebar, active accent bar, bottom user/plan card, 68px topbar, spacious content padding) and upgraded Card, StatCard, Table, Input, Select, and all 4 role dashboards

---

## 2026-11-28 Session — Navbar, Hero Video, Home UI Polish

### Task 1 — Role-based Navbar (DONE)

- [x] **`src/config/navLinks.js`** — single source of truth rewritten with exact spec links per role:
  - Visitor: Services, Find Providers, How It Works, Pricing, For Providers, For Business
  - Customer: Services, Find Providers, My Requests, My Bookings, Pricing (CTA: "Need Water Now")
  - Business: same as Customer + Business Dashboard (CTA: "New Request")
  - Provider: Dashboard, Enquiries, Bookings, Earnings, Subscription (no CTA)
  - Admin: Dashboard, Providers, Verification Queue, Bookings, Disputes, Analytics (no CTA)
  - User menus: Customer (5 items), Business (7 items + Locations/Expense Reports), Provider (4 items), Admin (2 items) — Logout always appended
- [x] **`src/components/layout/Navbar.jsx`** — full rewrite:
  - Single component reads AuthContext; no role-specific JSX duplication
  - Visitor: Login (ghost) + Sign Up (teal accent), no bell, no user menu
  - Customer/Business: teal CTA button with Zap icon, notification bell, theme toggle, user menu
  - Provider: bell, theme toggle, user menu (no CTA)
  - Admin: bell, theme toggle, user menu, admin-aware notification links (no CTA)
  - `whitespace-nowrap` on all nav links — no overlap at 1920/1440/1280/1100px
  - Below 1024px: hamburger drawer with same role-specific links
  - Active link highlight: aqua text + aqua-50 background
  - User menu: closes on outside click + Escape, keyboard arrow navigation, focus returns to trigger on Escape, truncates long names cleanly, shows role label
  - Menu icons: context-aware (Dashboard→LayoutDashboard, Address→MapPin, Payment→Wallet, etc.)
  - Logout navigates to `/` (visitor state)
  - `max-w-[1440px]` container prevents overflow at all breakpoints

### Task 2 — Hero Video Background (DONE)

- [x] **`src/pages/public/HomePage.jsx`** — hero section:
  - `<video autoPlay muted loop playsInline preload="metadata">` with `src="/videos/VEDIO_SERVICE.mp4"`
  - `poster={SITE_IMAGES.heroBg}` (truck image) used as poster and onError fallback
  - `object-cover` + `absolute inset-0 w-full h-full` — fills hero behind content
  - `opacity: 0.45` — video visible but not distracting
  - Dark navy gradient overlay: `from-navy-950/88 via-navy-900/78 to-aqua-900/60` — text contrast maintained
  - `prefers-reduced-motion`: shows static poster image instead of video
  - `onError` → `setVideoError(true)` → MediaImage fallback with truck poster
  - Native `<img>` inside `<video>` as double fallback for no-video browsers
  - `minHeight: clamp(560px, 85vh, 820px)` — no layout shift, sensible desktop height
  - "Every Water Need." kept on one line with `whitespace-nowrap`
  - Search input placeholder in `slate-400` (neutral gray)
  - Trust strip (bg-navy-900) immediately below hero

### Home UI Polish (DONE)

- [x] Section vertical spacing: `py-20 sm:py-24` (80–96px) consistently applied
- [x] Category cards: `aspect-[16/10]` images, 88% overlay gradient, aqua icon badge, hover scale + border highlight
- [x] Provider CTA section: even padding, body copy, two CTA buttons (primary + outline)
- [x] Testimonial cards: explicit `p-5` padding, flex layout with `mt-auto` footer
- [x] Stats bar: `py-14`, grid gap-8 for breathing room
- [x] Emergency CTA: amber stays only here (not on nav CTA button)
- [x] Search input: `placeholder:text-slate-400` for neutral placeholder color
- [x] All sections: `focus-visible` rings on interactive elements
- [x] `npm run build` — ✅ zero errors, 2124 modules transformed

---

## Comprehensive UI Polish Audit (2026-11-28 Continuation)

### 1. Service Category Cards (Home & /services) — [DONE]
- [x] **Reusable `ServiceCard` Component** (`src/components/marketplace/ServiceCard.jsx`):
  - Image fills card with `object-cover`, 4:3 aspect ratio (`aspect-[4/3]`), 20px radius (`rounded-[20px]`), 1px border, soft shadow.
  - Readability: Bottom gradient overlay covering lower 55% (transparent to ~88% dark navy) + text-shadow. White semi-bold title, white 80% opacity description line, frosted teal chip for category icon.
  - Hover: image slow zoom (scale 1.06, 400ms), 4px card lift (`hover:-translate-y-1`), animated bottom-right arrow sliding in. Focus-visible ring.
  - Watermark crop: STP/ETP (`treatment`) image has `object-[center_85%] scale-[1.12]` plus top-right gradient overlay to crop out third-party watermark ("3D Aqua").
  - Clean gradient placeholders: Stripped all baked-in `<text>` tags from all 11 category SVG placeholders in `public/images/categories/`.
  - 12-Card Grid balance: 4 cols (desktop), 3 cols (laptop), 2 cols (tablet), 1 col (mobile) — divisible by 12 on every breakpoint with zero empty slots.
  - 12th Card CTA: `ServiceCardCTA` ("Can't find your service? Post a custom requirement") with teal gradient leading to `/customer/requests/new`.
  - Navigation: `scroll-margin-top: 80px` on sections ensures sticky navbar never covers headings.
  - Reused on Home (`HomePage.jsx`), Services (`ServicesPage.jsx`), Customer Wizard (`NewRequestWizard.jsx`), and Dashboard (`CustomerDashboard.jsx`).

### 2. Full Home Page Sections — [DONE]
- [x] Hero & Navbar: Approved structure untouched (video background, chips, search bar, trust strip).
- [x] How It Works: 5 numbered steps (Requirement, Quotations, Compare, Book & Pay, Review) with icon badges and connecting gradient line.
- [x] Featured Providers: `ProviderCard` with avatar/photo, rating stars, verified document badge, service area, starting price, and amber "Sponsored" tag only when sponsored.
- [x] Why WaterLink / Trust: 7 trust principles in an icon grid (Verified providers, Potable vs Non-Potable, Transparent commission, Genuine reviews, No sold badges, Labelled ads, Free for customers).
- [x] Provider & Business CTA bands: Gradient backgrounds with clear CTA buttons.
- [x] Pricing Teaser: 3 tier comparison cards with link to full `/pricing`.
- [x] FAQ Preview: Interactive accordion with top 4 questions and "View All FAQs" link.
- [x] Final CTA Band: High-contrast gradient band with "Get Started Free" and "Browse Services".
- [x] Footer: Redesigned with brand description, 4 link columns (Services, Company, For Providers, Legal), contact info, social icons, copyright, and compliance badge.
- [x] Scroll reveal: `RevealSection` / `useScrollReveal.jsx` fade-up animations (respects `prefers-reduced-motion`).

### 3. Public Pages Polish — [DONE]
- [x] `/services`: Grid of 11 `ServiceCard`s + 12th `ServiceCardCTA`.
- [x] `/services/:category`: Hero with category photo, services list, target segment badges, and verified providers matching that category.
- [x] `/providers`: 280px left filters sidebar (Search, Category, City, Potability, Rating, Verified/Available checkboxes, Reset) + right grid with sort, count, pagination, and empty state.
- [x] `/providers/:id`: Comprehensive profile with verification status, documents review, equipment, portfolio, and verified reviews.
- [x] `/how-it-works`: 5-step pipeline walkthrough with clear icons and call to action.
- [x] `/pricing`: Provider & customer plans with the recommended plan highlighted (aqua glow, "Recommended" badge, primary CTA) + interactive commission calculator.
- [x] `/for-providers`: Hero with category image, value propositions, and provider onboarding link.
- [x] `/for-business`: B2B & apartment management features with multi-site procurement overview.
- [x] `/about`: Vision, mission, and core compliance principles.
- [x] `/contact`: Support desk contacts and simulated contact ticket submission.
- [x] `/faq`: Accordion grouped by category with fixed group title rendering.
- [x] Legal pages: `/terms`, `/privacy`, `/commission-policy` cleanly formatted.
- [x] `/login` & `/register`: Split layout with side photography from `public/images` and one-click demo role accounts.

### 4. Dashboards (Customer, Business, Provider, Admin) — [DONE]
- [x] Shared `DashboardLayout`: 260px grouped sidebar (collapsible to 72px, drawer on mobile), 68px top bar with search, notification bell, user dropdown, `max-w-7xl` content with 24–36px padding.
- [x] Stat cards in 4/2/1 column responsive grids with colored accent bars.
- [x] Data tables with 56px (`h-14`) row heights, sticky headers, and hover/empty states.
- [x] Charts 288px to 320px tall (`h-72 sm:h-80`) with custom tooltips.
- [x] Full skeleton loaders, error states, and empty states.

### 5. Images Requiring Upload / Replacement by User
1. **`public/images/services/additional-services.jpg`** — Needed for "Additional Services" category card (currently cleanly displaying SVG gradient fallback with Waves icon).
2. **`public/images/services/STP_ETP_SERVICE.jpg`** — Worth replacing to eliminate the third-party watermark ("3D Aqua") permanently (currently cropped via CSS `object-position` & overlay).

---

## Demo Accounts

| Role     | Email                    | Password |
|----------|--------------------------|----------|
| Customer | customer@demo.com        | demo123  |
| Business | business@demo.com        | demo123  |
| Provider | provider@demo.com        | demo123  |
| Admin    | admin@demo.com           | demo123  |
| Visitor  | (not logged in)          | —        |
