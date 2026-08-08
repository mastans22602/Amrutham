import { openingHours, type DayKey } from "@/data/opening-hours";

const dayKeys: DayKey[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/**
 * Returns open/closed status using Europe/Berlin local time.
 * Full UI wiring arrives in Phase 7.
 */
export function getOpenStatus(now = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: openingHours.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  const weekdayMap: Record<string, DayKey> = {
    Sun: "sunday",
    Mon: "monday",
    Tue: "tuesday",
    Wed: "wednesday",
    Thu: "thursday",
    Fri: "friday",
    Sat: "saturday",
  };

  const day = weekdayMap[weekday] ?? dayKeys[now.getDay()];
  const intervals = openingHours.schedule[day];
  const current = hour * 60 + minute;

  for (const interval of intervals) {
    const open = toMinutes(interval.open);
    const close = toMinutes(interval.close);
    if (current >= open && current < close) {
      return {
        isOpen: true as const,
        day,
        closesAt: interval.close,
        opensAt: null,
      };
    }
  }

  const nextOpen =
    intervals.find((interval) => current < toMinutes(interval.open))?.open ??
    null;

  return {
    isOpen: false as const,
    day,
    closesAt: null,
    opensAt: nextOpen,
  };
}
