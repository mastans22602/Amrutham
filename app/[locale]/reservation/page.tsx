import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PagePlaceholder } from "@/components/home/hero-shell";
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
  return { title: dictionary.pages.reservation.title };
}

export default async function ReservationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { dictionary } = await load(params);
  return (
    <PagePlaceholder
      title={dictionary.pages.reservation.title}
      description={dictionary.pages.reservation.comingSoon}
    />
  );
}
