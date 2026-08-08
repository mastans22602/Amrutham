# Phase 1 — Design System

**Brand:** Amrutham — The Nectar of Indian Cuisine  
**Direction:** Modern premium Indian hospitality — warm gold, cream ivory, deep brown, soft earthy green accents. Traditional influence, contemporary UI.

Inspired by the official Amrutham logo (antique gold peacock emblem) and menu/brand artwork language.

---

## 1. Design principles

1. **Brand first** — Logo + wordmark are hero-level signals
2. **One composition per viewport** — especially Home hero
3. **Appetizing photography** — real food as visual anchors
4. **Generous whitespace** — premium, uncluttered
5. **Subtle motion** — presence, not noise; honor `prefers-reduced-motion`
6. **Mobile-native** — restaurant traffic is phone-first
7. **Scannable menu** — hierarchy over decoration

### Avoid

- Purple/indigo AI clichés, cream+terracotta newspaper tropes
- Flat single-color pages
- Cheap template card grids in the hero
- Excessive gradients, glow, pill spam, multi-layer shadows
- Old-fashioned “ethnic restaurant clipart” aesthetics

---

## 2. Color tokens

Derived from logo gold sampling + hospitality neutrals.

| Token | Hex | Role |
|---|---|---|
| `--color-gold-400` | `#E0B060` | Primary antique gold |
| `--color-gold-500` | `#D0A050` | Rich Indian gold (primary actions) |
| `--color-gold-600` | `#B8842F` | Hover / emphasis gold |
| `--color-gold-700` | `#8F6420` | Pressed gold |
| `--color-cream-50` | `#FFF9EF` | Soft pale yellow / page wash |
| `--color-ivory-100` | `#F7F0E4` | Warm ivory surfaces |
| `--color-ivory-200` | `#EFE4D2` | Borders / subtle panels |
| `--color-brown-800` | `#3B2A1C` | Deep brown text / headings |
| `--color-brown-900` | `#2A1C12` | Near-ink brown |
| `--color-green-700` | `#4F5D3A` | Earthy green accent (veg badges, soft ornaments) |
| `--color-green-100` | `#E7EBD9` | Soft green wash |
| `--color-neutral-500` | `#7A6E60` | Secondary text |
| `--color-neutral-300` | `#D9D0C3` | Dividers |
| `--color-white` | `#FFFFFF` | Cards / elevated surfaces |
| `--color-success` | `#2F6B3A` | Form success |
| `--color-danger` | `#9B2C2C` | Form errors |
| `--color-focus` | `#B8842F` | Focus ring |

### Semantic aliases

```css
--background: var(--color-cream-50);
--foreground: var(--color-brown-900);
--primary: var(--color-gold-500);
--primary-foreground: var(--color-brown-900);
--secondary: var(--color-ivory-100);
--accent: var(--color-green-700);
--muted: var(--color-ivory-200);
--muted-foreground: var(--color-neutral-500);
--border: color-mix(in srgb, var(--color-gold-500) 22%, var(--color-ivory-200));
--ring: var(--color-focus);
--card: var(--color-white);
--hero-overlay: color-mix(in srgb, var(--color-brown-900) 45%, transparent);
```

### Background atmosphere

- Soft radial warm wash (cream → ivory)
- Optional subtle paper/linen texture at very low opacity
- Occasional thin gold ornamental hairlines (not heavy mandala wallpaper)

---

## 3. Typography

Expressive, non-default pairing (avoid Inter/Roboto/Arial/system as primary).

| Role | Suggested font | Notes |
|---|---|---|
| Display / brand | **Cormorant Garamond** | Elegant serif for AMRUTHAM, section titles |
| Body / UI | **Source Sans 3** | Clean modern readability for menus & forms |
| Accent / labels | **Source Sans 3** uppercase tracking | Category labels, eyebrow text |

### Scale

| Token | Size | Weight | Use |
|---|---|---|---|
| `--text-display` | clamp(2.5rem, 5vw, 4.5rem) | 600 | Brand / hero |
| `--text-h1` | clamp(2rem, 3vw, 3rem) | 600 | Page titles |
| `--text-h2` | clamp(1.5rem, 2.2vw, 2rem) | 600 | Sections |
| `--text-h3` | 1.25rem | 600 | Cards / categories |
| `--text-body` | 1rem / 1.625 | 400 | Paragraphs |
| `--text-small` | 0.875rem | 400 | Meta, allergens |
| `--text-price` | 1.05rem | 600 | Menu prices |

Letter-spacing: slightly open for brand wordmark; normal for body.

---

## 4. Spacing, radius, elevation

```css
--space-1: 0.25rem;
--space-2: 0.5rem;
--space-3: 0.75rem;
--space-4: 1rem;
--space-5: 1.5rem;
--space-6: 2rem;
--space-8: 3rem;
--space-10: 4rem;
--space-12: 6rem;

--radius-sm: 0.375rem;
--radius-md: 0.75rem;
--radius-lg: 1rem;
--radius-xl: 1.5rem;

--shadow-sm: 0 1px 2px rgb(42 28 18 / 0.06);
--shadow-md: 0 8px 24px rgb(42 28 18 / 0.08);
--shadow-lg: 0 16px 40px rgb(42 28 18 / 0.12);
```

Use radius thoughtfully — rounded, not bubbly. Menu cards: `md`. Buttons: `md`. Hero: no card chrome.

---

## 5. Components (system inventory)

### Buttons

| Variant | Style |
|---|---|
| `primary` | Gold fill, deep brown text, hover darken gold |
| `secondary` | Ivory/cream fill, gold border |
| `ghost` | Transparent, gold underline/hover |
| `order` | High-emphasis primary used for Order Online |
| `link` | Text link with focus ring |

Min height: 44px mobile.

### Badges

- Vegetarian (green)
- Vegan (deeper green outline)
- Halal (brown/gold)
- Allergen code chips (neutral, small)

### Cards

- Menu item rows/cards: light surface, soft shadow, gold hairline
- Service tiles: icon + title + one sentence (interaction containers OK)
- Avoid decorative cardification of static content

### Forms

- Labels above fields
- Warm ivory inputs, gold focus ring
- Inline error text in danger color
- Success banner in soft green wash

### Navigation

- Desktop: transparent-to-solid on scroll, logo left, links center/right, CTAs right
- Mobile: drawer with brand header + full-height links + Order CTA
- Language switcher: compact EN | DE

### Section heading pattern

```text
[small gold label]
[serif H2]
[one supporting sentence]
```

---

## 6. Motion language

| Motion | Behavior |
|---|---|
| Hero entrance | Fade + slight upward translate (logo → title → CTAs) |
| Section reveal | Soft fade on scroll (once) |
| Menu cards | Staggered opacity on category enter |
| Image hover | Slow scale `1.03` max |
| Buttons | Color/shadow 150–200ms |
| Nav | Backdrop/blur transition on scroll |

Disabled when `prefers-reduced-motion: reduce`.

---

## 7. Iconography

- Lucide icons for UI (phone, map, clock, utensils, leaf, etc.)
- Brand peacock logo only for brand moments (header, hero, footer, favicon)
- Do not replace logo with generic icons

---

## 8. Imagery guidance

- Dominant full-bleed hero food photography (Indian dishes, thali, tandoori, biryani)
- Warm lighting, shallow depth where possible
- No floating sticker badges on hero media
- Alt text descriptive and non-spammy

---

## 9. Responsive breakpoints

Align with Tailwind defaults + explicit QA widths:

| Name | Width |
|---|---|
| xs | 320 |
| sm | 375 / 390 / 414 |
| md | 768 |
| lg | 1024 |
| xl | 1280 |
| 2xl | 1440 / 1920 |

Layout rules:

- Hero stacks: media behind/above on mobile; brand + CTAs readable over/against media
- Menu: single column cards on mobile; denser list on desktop
- Forms: single column until `md`

---

## 10. Token file location (Phase 2 wiring)

Implementation file planned:

`styles/tokens.css` → imported from global CSS / Tailwind `@theme`.

Phase 1 ships the token draft in `docs/design-system/tokens.css` for review before scaffold.
