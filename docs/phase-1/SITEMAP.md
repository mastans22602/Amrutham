# Phase 1 — Sitemap & Page Specs

Locale pattern: `/[locale]/...` where `locale ∈ {en, de}`

```text
/
├── /de                          → Home (default market)
├── /en                          → Home
├── /[locale]/menu
├── /[locale]/about
├── /[locale]/reservation
├── /[locale]/order
├── /[locale]/location
├── /[locale]/contact
├── /[locale]/imprint
└── /[locale]/privacy
```

External destinations (linked, not reinvented):

- Order app: `https://amrutham.order.app.hd.digital`
- Reservation widget host: `https://reservation.dish.co/...`
- Directions: Google Maps / Apple Maps deep links to Neustadtstraße 22, 85368 Moosburg an der Isar

---

## Page compositions

### Home `/[locale]`

1. **Hero** — Logo, AMRUTHAM, tagline, one headline, short support line, Order + Reserve CTAs, full-bleed food visual
2. **Introduction** — Polished rewrite of existing welcome copy (no invented awards beyond source text handling)
3. **Signature dishes** — Curated featured items from verified menu (e.g. Tandoori, Biryani, Paneer)
4. **Food categories** — Visual links into menu categories
5. **Why Amrutham** — Vegetarian / vegan / Halal options, experienced chefs, warm atmosphere (from source)
6. **Services** — 6 service tiles
7. **Opening status + hours** — Dynamic open/closed (Europe/Berlin)
8. **Location teaser** — Address + map preview + directions
9. **Order / Reserve band** — Dual CTA section
10. **Footer**

> Hero budget: brand, one headline, one support sentence, CTA group, one dominant image. No stats/cards/overlays in first viewport.

### Menu `/[locale]/menu`

- Sticky category rail (desktop) / horizontal category chips (mobile)
- Search
- Dietary filters: Vegetarian, Vegan, Vegan possible, Halal (where tagged)
- Category sections with menu cards: number, name, description, price, dietary badges, allergen codes
- PDF download link (source menu)
- Sticky mobile Order CTA

### About `/[locale]/about`

- Brand story based on existing welcome content
- Cuisine focus + traditional dishes
- Dietary inclusivity (veg / vegan / Halal)
- Atmosphere / dining experience
- CTA to Menu / Reserve

### Reservation `/[locale]/reservation`

- Intro + hours reminder
- Form fields: name, email, phone, date, time, guests, message
- Validation, loading, success, error states
- Integration adapter for existing DISH reservation widget / API stub
- Fallback contact phone/email

### Order Online `/[locale]/order`

- Clear explanation of takeaway/delivery ordering
- Primary button to HD Digital order app
- Optional embedded/storefront launch pattern
- Menu preview teaser + hours

### Location `/[locale]/location`

- Address block
- Interactive/static map
- Directions CTA
- Opening hours + live status
- Parking note (self parking from services)
- Outside seating note

### Contact `/[locale]/contact`

- Email, phone, address
- Contact form (name, email, phone, subject, message)
- Hours sidebar
- Directions CTA

### Imprint `/[locale]/imprint`

Legal content from existing imprint:

- Annapurna Foods UG
- Sai Pathapati
- Neustadtstraße 22, 85368 Moosburg an der Isar, Deutschland
- Phone +49 8761 7293654
- Email info@amrutham-indisch.de
- Register: Amtsgericht München, Nr. 312958

### Privacy `/[locale]/privacy`

- Adapted from existing DISH privacy statement for Annapurna Foods UG
- GDPR-aligned contact processing notice
- Cookie note placeholder for future consent manager

---

## Navigation mapping (existing → new)

| Existing site | New IA |
|---|---|
| Home welcome | Home intro + About |
| Menu PDF download | Digital Menu page + PDF download |
| Online order food | Order Online page + global CTAs |
| Make your reservation | Reservation page |
| Opening times | Home + Location + dedicated hours component |
| Services | Home + About/Services section |
| Payment options | Footer + Location/About support section |
| Contact form | Contact page |
| Imprint / Privacy lightboxes | Dedicated legal pages |
| Language selector | Header LanguageSwitcher (EN/DE first) |

---

## Mobile IA priorities

1. Logo + hamburger / drawer
2. Sticky Order CTA
3. Menu browse with category chips + search
4. Call / Directions quick actions on Location & Contact
5. Touch targets ≥ 44px
