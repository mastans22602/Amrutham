import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { localePath, primaryNav } from "@/data/navigation";
import { restaurant } from "@/data/restaurant";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export function Footer({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-brown-900 text-cream-50">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src={restaurant.logoPath}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <div>
              <p className="font-display text-2xl font-semibold">{restaurant.brand}</p>
              <p className="text-xs uppercase tracking-[0.14em] text-gold-400">
                {restaurant.tagline}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm text-ivory-200">
            {restaurant.address.street}
            <br />
            {restaurant.address.postalCode} {restaurant.address.city}
            <br />
            {restaurant.address.country[locale]}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-400">
            Navigation
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {primaryNav.map((item) => (
              <li key={item.key}>
                <Link
                  href={localePath(locale, item.href)}
                  className="hover:text-gold-400"
                >
                  {dictionary.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-400">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`tel:${restaurant.phoneE164}`} className="hover:text-gold-400">
                {restaurant.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${restaurant.email}`} className="hover:text-gold-400">
                {restaurant.email}
              </a>
            </li>
            <li>
              <Link href={localePath(locale, "/imprint")} className="hover:text-gold-400">
                {dictionary.nav.imprint}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/privacy")} className="hover:text-gold-400">
                {dictionary.nav.privacy}
              </Link>
            </li>
          </ul>
          <a
            href={restaurant.orderOnlineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-gold-600 px-5 text-sm font-semibold text-cream-50 hover:bg-gold-700"
          >
            {dictionary.cta.orderOnline}
          </a>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-4 text-xs text-ivory-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {restaurant.brand}. {dictionary.footer.rights}
          </p>
          <p>{restaurant.legalName}</p>
        </Container>
      </div>
    </footer>
  );
}
