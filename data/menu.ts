/**
 * Menu data scaffold — full items populated in Phase 4 from Menu-Amrutham.pdf.
 * Do not invent prices or dishes here.
 */

export type DietaryTag = "vegetarian" | "vegan" | "veganPossible" | "halal";

export type LocalizedString = {
  de: string;
  en?: string;
};

export type MenuCategory = {
  id: string;
  name: LocalizedString;
  order: number;
};

export type MenuItem = {
  id: string;
  number?: string;
  categoryId: string;
  name: LocalizedString;
  description?: LocalizedString;
  price: number | Array<{ label: string; amount: number }>;
  currency: "EUR";
  dietary?: DietaryTag[];
  allergens?: string[];
  additives?: string[];
  featured?: boolean;
  available?: boolean;
};

export const menuCategories: MenuCategory[] = [
  { id: "soups", name: { de: "Suppen", en: "Soups" }, order: 1 },
  {
    id: "veg-starters",
    name: { de: "Vorspeisen (Vegetarisches)", en: "Vegetarian Starters" },
    order: 2,
  },
  {
    id: "meat-starters",
    name: { de: "Vorspeisen (Fleischgerichte)", en: "Meat Starters" },
    order: 3,
  },
  { id: "salads", name: { de: "Salate", en: "Salads" }, order: 4 },
  { id: "sides", name: { de: "Beilagen", en: "Side Dishes" }, order: 5 },
  { id: "pizzas", name: { de: "Pizzen", en: "Pizzas" }, order: 6 },
  {
    id: "pasta",
    name: { de: "Italienische Nudelgerichte", en: "Italian Pasta Dishes" },
    order: 7,
  },
  {
    id: "gyros-potato",
    name: { de: "Gyros & Kartoffelgerichte", en: "Gyros & Potato Dishes" },
    order: 8,
  },
  {
    id: "schnitzel-burger",
    name: { de: "Schnitzel & Burger", en: "Schnitzel & Burgers" },
    order: 9,
  },
  {
    id: "thai",
    name: {
      de: "Thailändische Spezialitäten & Hummerkrabben",
      en: "Thai Specialties & Lobster Prawns",
    },
    order: 10,
  },
  {
    id: "asian-duck-chicken",
    name: {
      de: "Ente- & Huhn-Spezialitäten (Asiatisch)",
      en: "Duck & Chicken Specialties (Asian)",
    },
    order: 11,
  },
  {
    id: "tandoori",
    name: { de: "Indische Spezialitäten — Tandoori", en: "Tandoori Specialties" },
    order: 12,
  },
  {
    id: "veg-indian",
    name: { de: "Vegetarische indische Gerichte", en: "Vegetarian Indian Dishes" },
    order: 13,
  },
  {
    id: "chicken",
    name: { de: "Hähnchengerichte", en: "Chicken Dishes" },
    order: 14,
  },
  { id: "duck", name: { de: "Entengerichte", en: "Duck Dishes" }, order: 15 },
  { id: "lamb", name: { de: "Lammgerichte", en: "Lamb Dishes" }, order: 16 },
  { id: "fish", name: { de: "Fischgerichte", en: "Fish Dishes" }, order: 17 },
  {
    id: "biryani-rice",
    name: { de: "Biryani & Reisspezialitäten", en: "Biryani & Rice Specialties" },
    order: 18,
  },
  {
    id: "kids-bread",
    name: { de: "Kindergerichte & Indisches Brot", en: "Children's Dishes & Indian Bread" },
    order: 19,
  },
  { id: "desserts", name: { de: "Süßspeisen", en: "Desserts" }, order: 20 },
  {
    id: "soft-drinks",
    name: { de: "Alkoholfreie Getränke", en: "Soft Drinks" },
    order: 21,
  },
  {
    id: "alcoholic-drinks",
    name: { de: "Alkoholische Getränke", en: "Alcoholic Drinks" },
    order: 22,
  },
];

/** Populated in Phase 4 from the official menu PDF. */
export const menuItems: MenuItem[] = [];
