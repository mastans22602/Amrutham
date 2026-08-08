import Image from "next/image";
import Link from "next/link";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Container } from "@/components/ui/container";
import { localePath, primaryNav } from "@/data/navigation";
import { restaurant } from "@/data/restaurant";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export function Navbar({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-cream-50/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link
          href={localePath(locale)}
          className="flex items-center gap-3"
          aria-label={`${restaurant.brand} home`}
        >
          <Image
            src={restaurant.logoPath}
            alt={`${restaurant.brand} logo`}
            width={44}
            height={44}
            className="h-11 w-11 object-contain"
            priority
          />
          <span className="hidden sm:block">
            <span className="block font-display text-xl font-semibold leading-none text-brown-900">
              {restaurant.brand}
            </span>
            <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.14em] text-gold-700">
              {restaurant.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.key}
              href={localePath(locale, item.href)}
              className="rounded-md px-3 py-2 text-sm font-medium text-brown-800 transition-colors hover:bg-ivory-100 hover:text-brown-900"
            >
              {dictionary.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} />
          <a
            href={restaurant.orderOnlineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center justify-center rounded-md bg-gold-600 px-5 text-sm font-semibold text-cream-50 shadow-md transition-colors hover:bg-gold-700 md:inline-flex"
          >
            {dictionary.cta.orderOnline}
          </a>
          <MobileNav locale={locale} dictionary={dictionary} />
        </div>
      </Container>
    </header>
  );
}
