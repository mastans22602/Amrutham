# Phase 1 — Architecture

**Project:** Amrutham — The Nectar of Indian Cuisine  
**Type:** Premium restaurant website redesign  
**Stack:** Next.js (App Router) · TypeScript · React · Tailwind CSS · shadcn/ui · Lucide  
**Locale baseline:** English + German (i18n-ready)  
**Content source of truth:** [amrutham-indisch.de](https://amrutham-indisch.de/?lang=en) + `Menu-Amrutham.pdf`

---

## 1. Product goals

Rebuild the existing DISH-template restaurant site into a modern, premium, mobile-first hospitality experience while preserving verified business content, menu data, services, payments, hours, and ordering/reservation destinations.

**Do not invent:** awards, ratings, reviews, prices, menu items, certifications, or private owner details beyond imprint requirements.

---

## 2. Information architecture

### Primary navigation

| Label (EN) | Label (DE) | Route | Purpose |
|---|---|---|---|
| Home | Start | `/[locale]` | Brand hero + discovery |
| Menu | Speisekarte | `/[locale]/menu` | Full digital menu |
| About | Über uns | `/[locale]/about` | Story, dietary options, atmosphere |
| Reservation | Reservierung | `/[locale]/reservation` | Table booking |
| Order Online | Online bestellen | `/[locale]/order` | Ordering CTA → existing HD Digital order app |
| Location | Standort | `/[locale]/location` | Map, hours, parking, directions |
| Contact | Kontakt | `/[locale]/contact` | Contact form + details |

### Utility / legal

| Label (EN) | Label (DE) | Route |
|---|---|---|
| Imprint | Impressum | `/[locale]/imprint` |
| Privacy Policy | Datenschutz | `/[locale]/privacy` |

### Persistent CTAs

- Header: **Order Online** (primary), **Reserve** (secondary)
- Mobile sticky bar: Order Online
- Footer: Order + Reserve + Contact

---

## 3. Application architecture

```text
apps/web (Next.js App Router)
├── app/
│   ├── [locale]/                 # en | de
│   │   ├── layout.tsx            # Navbar, Footer, i18n provider, SEO
│   │   ├── page.tsx              # Home
│   │   ├── menu/page.tsx
│   │   ├── about/page.tsx
│   │   ├── reservation/page.tsx
│   │   ├── order/page.tsx
│   │   ├── location/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── imprint/page.tsx
│   │   └── privacy/page.tsx
│   ├── api/                      # API-ready stubs for future n8n/AI
│   │   ├── contact/route.ts
│   │   ├── reservation/route.ts
│   │   └── health/route.ts
│   ├── robots.ts
│   ├── sitemap.ts
│   └── opengraph-image.tsx
├── components/
│   ├── layout/                   # Navbar, MobileNav, Footer, LanguageSwitcher
│   ├── home/                     # Hero, Intro, Signature, WhyUs CTAs
│   ├── menu/                     # MenuShell, CategoryNav, MenuCard, Filters
│   ├── restaurant/               # OpeningHours, Services, Payments, Location
│   ├── forms/                    # ReservationForm, ContactForm
│   ├── ui/                       # shadcn primitives + brand Button/Badge
│   └── seo/                      # JsonLd, PageMeta helpers
├── data/                         # Content separated from UI
│   ├── restaurant.ts
│   ├── menu.ts
│   ├── menu-categories.ts
│   ├── services.ts
│   ├── opening-hours.ts
│   ├── payments.ts
│   └── navigation.ts
├── lib/
│   ├── i18n/                     # dictionaries, locale utils
│   ├── hours.ts                  # Europe/Berlin open/closed logic
│   ├── menu.ts                   # search/filter helpers
│   ├── seo.ts
│   └── integrations/             # order + reservation destinations
├── styles/
│   └── tokens.css                # Design tokens / CSS variables
└── public/
    ├── brand/                    # Logo, ornamental motifs
    └── images/                   # Optimized food photography
```

### Routing strategy

- Locale prefix: `/en/...`, `/de/...`
- Default locale redirect: `/` → `/de` (primary market is Germany) or `/en` based on `Accept-Language` with explicit switcher override
- Canonical URLs per locale page

### Component principles

- No monolithic page components
- Pages compose section components
- Data imported from `data/*`, never hardcoded prices/copy in JSX
- Forms share validation patterns and loading/error/success states
- Cards used only where interaction or scannable grouping benefits UX (especially menu items)

---

## 4. Data model (content layer)

### `Restaurant`

```ts
type Restaurant = {
  name: string
  legalName: string
  tagline: string
  address: PostalAddress
  geo: { lat: number; lng: number }
  phoneE164: string
  email: string
  website: string
  orderOnlineUrl: string
  reservationWidgetId: string
  register: { court: string; number: string; taxNumber?: string }
}
```

### `MenuItem`

```ts
type DietaryTag = 'vegetarian' | 'vegan' | 'veganPossible' | 'halal'

type MenuItem = {
  id: string                 // stable slug, e.g. "soup-01-dal"
  number?: string            // printed menu number when present
  categoryId: string
  name: { de: string; en?: string }
  description?: { de: string; en?: string }
  price: number | PriceVariant[]
  currency: 'EUR'
  dietary?: DietaryTag[]
  allergens?: string[]       // a–n codes from menu legend
  additives?: string[]       // numeric codes from menu legend
  featured?: boolean
  available?: boolean
}
```

### `OpeningInterval`

```ts
type DayKey = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'

type OpeningHours = {
  timezone: 'Europe/Berlin'
  schedule: Record<DayKey, Array<{ open: string; close: string }>>
}
```

Verified business facts are locked in `docs/phase-1/verified-business-data.json`.

---

## 5. Integrations (v1 behavior)

| Capability | Existing destination | v1 approach |
|---|---|---|
| Order Online | `https://amrutham.order.app.hd.digital` | Dedicated Order page + CTAs open/embed destination; no invented payments |
| Reservation | DISH widget `hydra-7debcb48-c96e-466e-9f4e-d570c20aaa9b` | Polished on-site form UX + submit to existing reservation mechanism / API stub |
| Contact | Email `info@amrutham-indisch.de` | Validated form → API route (email/webhook-ready) |
| Map / Directions | Google Maps coords `48.4764582, 11.9369786` | Embedded map + directions deep link |
| Menu PDF download | Existing Menu PDF | Optional download alongside digital menu |

---

## 6. Future AI / n8n readiness (not built in v1)

Reserved API shapes (stubs only):

```text
POST /api/orders/intent        → validate cart against menu.ts → n8n webhook
POST /api/assistant/chat       → AI ordering assistant gateway
POST /api/whatsapp/confirm     → confirmation bridge
POST /api/reservations         → reservation provider adapter
```

Frontend will keep:

- Stable menu item IDs
- Cart/order intent types in `lib/integrations/ordering.ts`
- Feature flags for assistant / WhatsApp CTAs (off by default)

---

## 7. i18n architecture

- Dictionaries: `lib/i18n/dictionaries/{en,de}.ts` for UI chrome
- Menu names/descriptions: bilingual fields on menu data (DE is source; EN where available from PDF/site)
- Do **not** machine-translate the full menu in v1 unless source EN exists
- Language switcher in header preserves current path

---

## 8. SEO & structured data plan

Per page:

- Unique title + meta description
- Open Graph / Twitter cards
- Canonical + `hreflang` (`en`, `de`, `x-default`)

Sitewide JSON-LD:

- `Restaurant` / `FoodEstablishment`
- `PostalAddress`, `GeoCoordinates`
- `OpeningHoursSpecification`
- `Menu` / `MenuSection` / `MenuItem` (from structured menu data)
- `AcceptsReservations`, `hasMenu`, `paymentAccepted`, `servesCuisine`

No fabricated `aggregateRating`.

---

## 9. Accessibility baseline

- Semantic landmarks (`header`, `nav`, `main`, `footer`)
- One `h1` per page; logical heading order
- Visible focus rings using brand gold
- Keyboard-accessible mobile nav + menu filters
- Form labels, errors linked via `aria-describedby`
- Respect `prefers-reduced-motion`
- Contrast checked against cream/gold/brown tokens

---

## 10. Performance budget (targets)

- LCP: hero image optimized via `next/image`
- CLS: reserved media aspect ratios
- Minimal client JS: menu filters/search and forms as client islands
- Lazy-load below-fold imagery
- Fonts: self-hosted or `next/font` with subsetting

---

## 11. Phase delivery map

| Phase | Deliverable |
|---|---|
| 1 | Architecture, sitemap, design system, content inventory |
| 2 | Next.js project scaffold + tokens + shadcn base |
| 3 | Home page composition |
| 4 | Menu data + interactive menu UX |
| 5 | About + Services + Payments |
| 6 | Reservation + Contact forms |
| 7 | Location + dynamic Opening Hours |
| 8 | Responsive polish (320–1920) |
| 9 | SEO + a11y pass |
| 10 | Production build audit + README case study |

---

## 12. Brand asset notes

- Official live-site logo captured to `public/brand/amrutham-logo.png`
- Official menu PDF captured to `public/brand/Menu-Amrutham.pdf`
- User-uploaded high-res logo/menu artwork were **not available** in this Cloud Agent workspace at Phase 1 start; architecture proceeds with official site assets. Higher-res attachments should replace logo assets in Phase 2 when provided.
