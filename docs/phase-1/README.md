# Phase 1 Complete — Review Gate

## What was created

| Artifact | Path |
|---|---|
| Architecture | `docs/phase-1/ARCHITECTURE.md` |
| Sitemap & page specs | `docs/phase-1/SITEMAP.md` |
| Design system | `docs/phase-1/DESIGN-SYSTEM.md` |
| Design tokens (CSS draft) | `docs/design-system/tokens.css` |
| Content inventory | `docs/phase-1/CONTENT-INVENTORY.md` |
| Verified business JSON | `docs/phase-1/verified-business-data.json` |
| Component map | `docs/phase-1/COMPONENT-MAP.md` |
| Menu source extract | `docs/phase-1/menu-source-text.txt` |
| Official logo (captured) | `public/brand/amrutham-logo.png` |
| Official menu PDF | `public/brand/Menu-Amrutham.pdf` |

## Decisions locked in Phase 1

- Next.js App Router + `[locale]` for EN/DE
- Content separated into `data/*`
- Order Online → existing HD Digital URL
- Reservation → existing DISH widget/adapter
- Full menu categories from PDF (including non-Indian sections present on the real menu)
- No fabricated reviews/awards/prices
- Gold / cream / brown / earthy green design tokens from logo

## Please verify before Phase 2

1. **Brand assets** — Confirm logo/PDF captures are acceptable, or re-attach higher-res logo + menu artwork
2. **Default locale** — Proposed default `/de` (Germany). Confirm or prefer `/en`
3. **Award language** — Existing site mentions award-like “preisgekröntes” phrasing; confirm omit vs keep
4. **Menu scope** — Confirm including Pizza/Pasta/Gyros/etc. from the official PDF (recommended: yes, source of truth)
5. **Reservation UX** — Confirm hybrid: custom form UI + DISH reservation backend/widget
6. **Reviews section** — Omit until real testimonials provided (recommended)

## Next: Phase 2

Project setup only:

- Scaffold Next.js + TypeScript + Tailwind + shadcn/ui
- Wire design tokens
- Create empty route/component shells
- No full page visual build yet beyond foundations
