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
  return { title: dictionary.pages.imprint.title };
}

export default async function ImprintPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dictionary = await getDictionary(locale);

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading title={dictionary.pages.imprint.title} />
      <dl className="mt-8 max-w-2xl space-y-4 text-sm">
        <div>
          <dt className="font-semibold text-brown-900">
            {locale === "de" ? "Firmenname" : "Company"}
          </dt>
          <dd className="text-muted-foreground">{restaurant.legalName}</dd>
        </div>
        <div>
          <dt className="font-semibold text-brown-900">
            {locale === "de" ? "Vertreten durch" : "Represented by"}
          </dt>
          <dd className="text-muted-foreground">
            {restaurant.owner.firstName} {restaurant.owner.lastName}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-brown-900">
            {locale === "de" ? "Adresse" : "Address"}
          </dt>
          <dd className="text-muted-foreground">
            {restaurant.address.street}
            <br />
            {restaurant.address.postalCode} {restaurant.address.city}
            <br />
            {restaurant.address.country[locale]}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-brown-900">
            {locale === "de" ? "Telefon" : "Phone"}
          </dt>
          <dd className="text-muted-foreground">
            <a href={`tel:${restaurant.phoneE164}`}>{restaurant.phoneDisplay}</a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-brown-900">E-Mail</dt>
          <dd className="text-muted-foreground">
            <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-brown-900">
            {locale === "de" ? "Registereintrag" : "Register entry"}
          </dt>
          <dd className="text-muted-foreground">
            {restaurant.register.court}
            <br />
            {locale === "de" ? "Registernummer" : "Registration number"}:{" "}
            {restaurant.register.number}
          </dd>
        </div>
      </dl>
    </Container>
  );
}
