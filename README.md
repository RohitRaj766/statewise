# StateWise — India State & District Analytics Platform

A production-grade SaaS dashboard built with Next.js 15, TypeScript, and Tailwind CSS, showcasing Indian states and districts data with a professional analytics interface.

**Live Demo:** [Deploy to Vercel (see below)](#deployment)  
**Repository:** This project

---

## Project Overview

StateWise is a comprehensive analytics platform for exploring India's 36 states/union territories and 766+ districts. It demonstrates senior-level frontend engineering with a focus on clean architecture, performance, accessibility, and exceptional UX.

---

## Architecture Decisions

### Why App Router?
Next.js App Router was chosen for its server-first model — landing page and auth pages are server components for fast initial loads. Dashboard pages use client components only where interactivity requires it (data fetching, animations, state).

### Service Layer Pattern
All API calls go through `src/services/`. Components never call APIs directly. This makes the data layer independently testable and swappable. A **fallback dataset** is included so the app works even when the external API is rate-limited.

### Zustand for Auth
Auth state uses Zustand with `persist` middleware (localStorage). This avoids React Context's re-render footprint for global auth state and makes the store easy to test in isolation.

### TanStack Query for Data
React Query handles all server state: caching, background refetching, retry logic, and stale-while-revalidate. This keeps component code clean — no manual loading/error state management.

### Compound Component Pattern
The `StatesTable` component uses the custom `useStatesTable` hook for search/sort/pagination logic, keeping the component purely presentational with business logic separated.

---

## Folder Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Landing page (Server Component)
│   ├── signin/page.tsx     # Sign in
│   ├── signup/page.tsx     # Sign up
│   ├── dashboard/          # Protected dashboard routes
│   │   ├── layout.tsx      # Dashboard layout (auth guard)
│   │   ├── page.tsx        # Overview
│   │   ├── states/         # States & Districts table
│   │   ├── analytics/      # Visual analytics
│   │   └── settings/       # User settings
│   └── layout.tsx          # Root layout (providers)
│
├── components/
│   ├── common/             # Button, Input, Badge, Skeleton, ErrorBoundary, Toast
│   ├── layout/             # Navbar, Footer
│   ├── landing/            # HeroSection, FeaturesSection, AboutSection
│   ├── auth/               # SignInForm, SignUpForm, PasswordInput, PasswordStrength
│   ├── dashboard/          # Sidebar, Header, StatsCards, StatesTable, pages
│   └── providers/          # QueryProvider, ToastProvider
│
├── hooks/                  # useAuth, useStates, useTheme, useToast
├── services/               # api.ts (axios instance), stateApi.ts (API + fallback)
├── store/                  # authStore.ts (Zustand)
├── lib/                    # utils.ts, validations.ts (Zod)
├── types/                  # TypeScript interfaces
├── constants/              # App-wide constants, nav items, features
└── styles/                 # globals.css
```

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16 (App Router) | Framework |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 4 | Styling |
| Framer Motion | 12 | Animations |
| TanStack Query | 5 | Server state / caching |
| Axios | 1.x | HTTP client |
| React Hook Form | 7 | Form management |
| Zod | 3 | Schema validation |
| Zustand | 5 | Client state (auth) |
| Lucide React | latest | Icons |

---

## Features

- **Landing Page** — Hero, Features (6 cards), About/Stats, Timeline, Footer
- **Auth** — Sign In & Sign Up with React Hook Form + Zod validation, password strength meter, show/hide toggle, loading states
- **Auth Simulation** — localStorage persistence, Zustand store, protected routes, auto-redirect
- **Dashboard** — Stats cards, sortable/searchable/paginated table, analytics bar chart, settings
- **Dark Mode** — System, light, dark with localStorage persistence
- **Responsive** — Mobile-first, collapsible sidebar, mobile drawer nav
- **Accessibility** — Semantic HTML, ARIA attributes, keyboard navigation, focus states, screen reader labels
- **Error Handling** — ErrorBoundary, fallback UI, API error states, offline fallback data
- **Performance** — Server Components where possible, React Query caching, animated skeletons

---

## Setup Instructions

```bash
# Clone the repository
git clone <repo-url>
cd statewise

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000).

**Demo credentials:** Any email + any password (min 8 characters). No real backend.

---

## API Integration

Uses the public [Co-WIN API](https://cdn-api.co-vin.in/api/v2/admin/location) for Indian state/district data:

- `GET /states` — all states
- `GET /districts/{stateId}` — districts for a state

District counts are fetched in parallel batches of 5 to respect rate limits. A comprehensive fallback dataset is included for all 36 states in case the API is unavailable.

---

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repository to Vercel for automatic deployments.

No environment variables required for the base deployment.

---

## Trade-offs

1. **No real backend** — Auth is simulated with localStorage. In production, this would be replaced with a JWT-based auth service (NextAuth.js, Clerk, or custom).

2. **Fallback data** — The Co-WIN API can be rate-limited. The fallback ensures the app always works, but data freshness is not guaranteed during API downtime.

3. **No SSR for dashboard** — Dashboard data is fetched client-side via React Query. Server-side prefetching could improve initial load but adds complexity with auth token handling.

4. **No real-time updates** — WebSocket or polling could keep district data live but adds significant complexity for this demo scope.

---

## Future Improvements

- [ ] Real authentication (NextAuth.js / Clerk)
- [ ] Server-side data prefetching for dashboard pages
- [ ] District-level drill-down pages
- [ ] Map visualization (react-simple-maps or Leaflet)
- [ ] CSV/Excel export
- [ ] Data comparison view (state vs state)
- [ ] Offline support with PWA/service worker
- [ ] Unit and integration tests (Vitest + Testing Library)
- [ ] E2E tests (Playwright)
- [ ] CI/CD pipeline with automated testing

---

## Author

Built as a Senior Frontend Engineer assignment demonstrating production-grade Next.js architecture.
