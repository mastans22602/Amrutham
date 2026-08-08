import { restaurant } from "@/data/restaurant";

/**
 * Sticky mobile Order Online CTA — refined in later phases.
 */
export function StickyOrderCta({ label }: { label: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-cream-50/95 p-3 backdrop-blur md:hidden">
      <a
        href={restaurant.orderOnlineUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 w-full items-center justify-center rounded-md bg-gold-600 text-sm font-semibold text-cream-50 shadow-md"
      >
        {label}
      </a>
    </div>
  );
}
