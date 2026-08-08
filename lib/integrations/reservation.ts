import { restaurant } from "@/data/restaurant";

/**
 * Existing DISH reservation widget.
 * Custom form UI in Phase 6 will adapt to this destination / API stub.
 */
export const reservationIntegration = {
  provider: "dish" as const,
  widgetUrl: restaurant.reservationWidgetUrl,
};
