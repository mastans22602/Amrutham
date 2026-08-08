import type { Locale } from "./config";
import de from "@/messages/de.json";
import en from "@/messages/en.json";

const dictionaries = {
  de,
  en,
} as const;

export type Dictionary = typeof en;

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale];
}
