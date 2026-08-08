import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PagePlaceholder } from "@/components/home/hero-shell";
import { menuCategories } from "@/data/menu";
import { Container } from "@/components/ui/container";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const dictionary = await getDictionary(localeParam);
  return {
    title: dictionary.pages.menu.title,
    description: dictionary.pages.menu.description,
  };
}

export default async function MenuPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dictionary = await getDictionary(locale);

  return (
    <>
      <PagePlaceholder
        title={dictionary.pages.menu.title}
        description={dictionary.pages.menu.comingSoon}
      />
      <Container className="pb-16">
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {menuCategories.map((category) => (
            <li
              key={category.id}
              className="rounded-md border border-border bg-card px-4 py-3 text-sm text-brown-800"
            >
              {category.name[locale] ?? category.name.de}
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
