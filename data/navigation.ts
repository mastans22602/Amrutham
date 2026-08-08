import type { Locale } from "@/lib/i18n/config";

export type NavKey =
  | "home"
  | "menu"
  | "about"
  | "reservation"
  | "order"
  | "location"
  | "contact";

export const primaryNav: Array<{ key: NavKey; href: string }> = [
  { key: "home", href: "" },
  { key: "menu", href: "/menu" },
  { key: "about", href: "/about" },
  { key: "reservation", href: "/reservation" },
  { key: "order", href: "/order" },
  { key: "location", href: "/location" },
  { key: "contact", href: "/contact" },
];

export function localePath(locale: Locale, href = "") {
  return `/${locale}${href}`;
}
