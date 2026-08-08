import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { localePath } from "@/data/navigation";
import { restaurant } from "@/data/restaurant";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

/**
 * Phase 2 home shell — full premium hero composition lands in Phase 3.
 */
export function HeroShell({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <Container className="grid min-h-[70vh] items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <p className="font-display text-5xl font-semibold tracking-tight text-brown-900 sm:text-6xl">
            {restaurant.brand}
          </p>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-gold-700">
            {restaurant.tagline}
          </p>
          <h1 className="mt-6 max-w-xl font-display text-[length:var(--text-h1)] font-semibold text-brown-900">
            {dictionary.home.headline}
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            {dictionary.home.support}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={restaurant.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-gold-600 px-6 text-sm font-semibold text-cream-50 shadow-md transition-colors hover:bg-gold-700"
            >
              {dictionary.cta.orderOnline}
            </a>
            <Link
              href={localePath(locale, "/reservation")}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-border bg-secondary px-6 text-sm font-semibold text-brown-900 transition-colors hover:bg-ivory-200"
            >
              {dictionary.cta.reserveTable}
            </Link>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            {dictionary.home.comingSoon}
          </p>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-xl bg-brown-900 shadow-lg">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(224_176_96/0.35),transparent_55%),linear-gradient(160deg,#3b2a1c,#2a1c12)]" />
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="text-center">
              <Image
                src={restaurant.logoPath}
                alt=""
                width={112}
                height={112}
                className="mx-auto h-28 w-28 object-contain"
              />
              <p className="mt-4 font-display text-3xl text-cream-50">
                {restaurant.brand}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function PagePlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading title={title} description={description} />
    </Container>
  );
}
