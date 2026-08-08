import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PagePlaceholder } from "@/components/home/hero-shell";
import { Container } from "@/components/ui/container";
import { restaurant } from "@/data/restaurant";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

async function load(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, dictionary: await getDictionary(locale) };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { dictionary } = await load(params);
  return { title: dictionary.pages.order.title };
}

export default async function OrderPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dictionary } = await load(params);
  return (
    <>
      <PagePlaceholder
        title={dictionary.pages.order.title}
        description={dictionary.pages.order.comingSoon}
      />
      <Container className="pb-16">
        <a
          href={restaurant.orderOnlineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-gold-600 px-6 text-sm font-semibold text-cream-50 shadow-md hover:bg-gold-700"
        >
          {dictionary.pages.order.launch}
        </a>
      </Container>
    </>
  );
}
