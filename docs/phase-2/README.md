# Phase 2 — Project Setup

## What was created

- Next.js 16 + React 19 + TypeScript + Tailwind CSS 4 app
- Locale routing: `/de`, `/en` with middleware redirect
- Design tokens wired (`styles/tokens.css` → `app/globals.css`)
- Brand fonts: Cormorant Garamond + Source Sans 3
- Reusable layout shells: Navbar, MobileNav, Footer, LanguageSwitcher, StickyOrderCta
- Page route shells for all IA pages + Imprint/Privacy content from verified data
- Data modules: `restaurant`, `opening-hours`, `services`, `payments`, `menu` categories, `navigation`
- API stubs: `/api/health`, `/api/contact`, `/api/reservation`
- Integration adapters for HD Digital ordering + DISH reservation
- `.env.example` for future webhook configuration

## What to test before Phase 3

1. `npm run dev` → open `/` (redirects to `/de`) and `/en`
2. Language switcher preserves path
3. Mobile nav opens/closes; sticky Order CTA visible on small screens
4. Menu page lists all category shells from the official PDF taxonomy
5. Imprint shows Annapurna Foods UG legal details
6. Order CTAs open `https://amrutham.order.app.hd.digital`
7. `npm run lint`, `npm run typecheck`, `npm run build` succeed

## Intentionally not built yet

- Full premium Home visual composition (Phase 3)
- Structured menu items/search/filters (Phase 4)
- About/services polish (Phase 5)
- Reservation/contact forms (Phase 6)
- Dynamic open-status UI (Phase 7)
