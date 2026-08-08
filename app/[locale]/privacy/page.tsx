import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { restaurant } from "@/data/restaurant";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return { title: dictionary.pages.privacy.title };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dictionary = await getDictionary(locale);

  const body =
    locale === "de"
      ? [
          `Diese Website wird betrieben von ${restaurant.legalName}, ${restaurant.address.street}, ${restaurant.address.postalCode} ${restaurant.address.city}, ${restaurant.address.country.de}, ${restaurant.email}.`,
          "Bei Nutzung der Website können technische Daten (z. B. IP-Adresse, Datum, Uhrzeit, Browser, Betriebssystem und abgerufene Seiten) zu Sicherheits- und Optimierungszwecken verarbeitet werden.",
          "Wenn Sie uns kontaktieren, verarbeiten wir nur die von Ihnen übermittelten Daten zur Bearbeitung Ihrer Anfrage.",
          "Ausführliche Datenschutzhinweise werden in einer späteren Phase vervollständigt. Bei Fragen wenden Sie sich bitte an die oben genannten Kontaktdaten.",
        ]
      : [
          `This website is operated by ${restaurant.legalName}, ${restaurant.address.street}, ${restaurant.address.postalCode} ${restaurant.address.city}, ${restaurant.address.country.en}, ${restaurant.email}.`,
          "When you use this website, technical data (such as IP address, date, time, browser, operating system, and pages retrieved) may be processed for security and optimization purposes.",
          "If you contact us, we process only the personal data you provide to handle your enquiry.",
          "A complete privacy statement will be finalized in a later phase. For questions, please contact us using the details above.",
        ];

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading title={dictionary.pages.privacy.title} />
      <div className="mt-8 max-w-3xl space-y-4 text-sm text-muted-foreground">
        {body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Container>
  );
}
