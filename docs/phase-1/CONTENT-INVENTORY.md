# Phase 1 — Content Inventory (Source of Truth)

All facts below are verified from the existing website and/or official Menu PDF.  
Anything missing is marked **PLACEHOLDER** — do not invent.

---

## Restaurant identity

| Field | Value | Source |
|---|---|---|
| Brand name | Amrutham | Site + Menu |
| Legal / display name | Amrutham Indisches Restaurant | Site |
| Tagline | The Nectar of Indian Cuisine | Menu artwork |
| Legal entity | Annapurna Foods UG | Imprint |
| Contact person (imprint) | Sai Pathapati | Imprint |
| Street | Neustadtstraße 22 | Site / Imprint |
| City | 85368 Moosburg an der Isar | Site |
| Country | Germany / Deutschland | Site |
| Phone | +49 8761 7293654 (`+4987617293654`) | Site meta |
| Email | info@amrutham-indisch.de | Site |
| Coordinates | 48.4764582, 11.9369786 | Site map |
| Register court | Amtsgericht München | Imprint |
| Registration number | 312958 | Imprint |
| Local tax number | 312958 | Imprint |

---

## Opening hours (Europe/Berlin)

| Day | Hours |
|---|---|
| Monday | 11:00–14:00, 17:00–22:00 |
| Tuesday | 17:00–22:00 |
| Wednesday | 11:00–14:00, 17:00–22:00 |
| Thursday | 11:00–14:00, 17:00–22:00 |
| Friday | 11:00–14:00, 17:00–22:00 |
| Saturday | 12:00–22:00 |
| Sunday | 12:00–22:00 |

Dynamic UI requirement: show **OPEN NOW / CLOSED** with next open/close time in German local time.

---

## Services (exact)

- Catering
- Delivery
- Outside seating
- Self parking
- Takeaway
- Wedding receptions

---

## Payment options (exact)

- Cash
- Contactless payment
- Mastercard
- PayPal
- VISA
- Maestro
- EC Card

---

## Ordering & reservation destinations

| Capability | Destination |
|---|---|
| Order Online | https://amrutham.order.app.hd.digital |
| Reservation widget | https://reservation.dish.co/widget/hydra-7debcb48-c96e-466e-9f4e-d570c20aaa9b |
| Menu PDF | https://cdn.website.dish.co/media/ce/25/10072742/Menu-Amrutham.pdf |
| Logo | https://cdn.website.dish.co/media/27/8d/10058096/Amrutham-Indisches-Restaurant-Amrutham-logo-JPG.jpg |

---

## About / welcome copy (source themes to preserve)

From existing site (EN/DE):

- Welcome to Amrutham Indisches Restaurant in Moosburg an der Isar
- Delicious Indian cuisine
- Experienced chefs preparing traditional dishes
- Ice cream & Tiramisu for dessert lovers
- Large selection of Halal, vegan, and vegetarian dishes
- Beer, cocktails, smoothies, and wine
- Cozy / stylish restaurant atmosphere
- Takeaway & delivery available
- Outside area and parking
- Event support

**Copy caution:** Source text includes “preisgekröntes Fast Food” / award-like phrasing. Treat carefully in rewrite — either omit promotional award language or keep only if legal/marketing owner confirms. Do not invent additional awards.

**Do not invent:** founding year, chef names, review scores, customer counts, certifications.

---

## Menu categories (from Menu-Amrutham.pdf — preserve all)

Indian-focused categories requested in brief **plus** additional categories present on the official menu:

1. Soups / Suppen
2. Vegetarian Starters / Vorspeisen (Vegetarisches)
3. Meat Starters / Vorspeisen (Fleischgerichte)
4. Salads / Salate
5. Side dishes / Beilagen
6. Pizzas / Pizzen
7. Italian pasta dishes / Italienische Nudelgerichte
8. Gyros & potato dishes / Gyros & Kartoffelgerichte
9. Schnitzel & Burger
10. Thai specialties & lobster prawns / Thailändische Spezialitäten & Hummerkrabben
11. Duck & chicken specialties (Asian) / Ente- & Huhn-Spezialitäten (Asiatisch)
12. Indian specialties — Tandoori
13. Vegetarian Indian dishes
14. Chicken dishes / Hähnchengerichte
15. Duck dishes / Entengerichte
16. Lamb dishes / Lammgerichte
17. Fish dishes / Fischgerichte
18. Biryani & rice specialties
19. Children's dishes & Indian bread
20. Desserts / Süßspeisen
21. Soft drinks / Alkoholfreie Getränke
22. Alcoholic drinks / Alkoholische Getränke

> Full extracted text: `docs/phase-1/menu-source-text.txt`  
> Structured `data/menu.ts` is Phase 4 work — do not invent items/prices.

### Allergen legend (source)

A gluten · B crustaceans · C eggs · D fish · E peanuts · F soy · G milk/lactose · H nuts · I celery · J mustard · K sesame · L sulphites · M lupin · N molluscs  

Additives 1–13 as listed in PDF footer.

---

## Testimonials / reviews

**PLACEHOLDER — not present as structured reviews on scraped content.**  
Do not fabricate testimonials. If a reviews section is desired in UI, use a clearly marked “Reviews coming soon” or omit until real reviews are provided.

---

## Parking information

Source lists **Self parking** as a service.  
Detailed parking instructions: **PLACEHOLDER** (do not invent street parking rules).

---

## Languages

Existing site supports many languages via DISH platform.  
New site v1: **German + English** with architecture for more.

Menu text is primarily German with some English dish names/descriptions in the PDF — keep DE as source of truth; add EN only where available.

---

## Machine-readable snapshot

See `docs/phase-1/verified-business-data.json`.
