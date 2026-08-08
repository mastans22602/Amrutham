"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { localePath, primaryNav } from "@/data/navigation";
import { restaurant } from "@/data/restaurant";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export function MobileNav({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? dictionary.nav.closeMenu : dictionary.nav.openMenu}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {open ? (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-16 z-50 border-b border-border bg-cream-50 p-4 shadow-lg"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {primaryNav.map((item) => (
              <Link
                key={item.key}
                href={localePath(locale, item.href)}
                className="rounded-md px-3 py-3 text-base font-medium text-brown-900 hover:bg-ivory-100"
                onClick={() => setOpen(false)}
              >
                {dictionary.nav[item.key]}
              </Link>
            ))}
          </nav>
          <a
            href={restaurant.orderOnlineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex min-h-12 items-center justify-center rounded-md bg-gold-600 px-5 text-sm font-semibold text-cream-50"
            onClick={() => setOpen(false)}
          >
            {dictionary.cta.orderOnline}
          </a>
        </div>
      ) : null}
    </div>
  );
}
