"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { Locale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  locale,
  labels = { de: "DE", en: "EN" },
}: {
  locale: Locale;
  labels?: Record<Locale, string>;
}) {
  const pathname = usePathname();

  return (
    <div
      className="inline-flex items-center gap-1 rounded-md border border-border bg-secondary/70 p-1"
      role="group"
      aria-label="Language"
    >
      {locales.map((item) => {
        const href = pathname
          ? pathname.replace(`/${locale}`, `/${item}`)
          : `/${item}`;
        const active = item === locale;
        return (
          <Link
            key={item}
            href={href}
            hrefLang={item}
            className={cn(
              "min-h-8 rounded px-2.5 text-xs font-semibold transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
            aria-current={active ? "true" : undefined}
          >
            {labels[item]}
          </Link>
        );
      })}
    </div>
  );
}
