import { restaurant } from "@/data/restaurant";

/**
 * External ordering destination (existing HD Digital storefront).
 * Future: AI assistant / n8n can wrap this with validated order intents.
 */
export const orderingIntegration = {
  provider: "hd-digital" as const,
  storefrontUrl: restaurant.orderOnlineUrl,
  featureFlags: {
    aiAssistant: false,
    whatsappOrdering: false,
    voiceOrdering: false,
  },
};

export type OrderIntent = {
  locale: "de" | "en";
  items: Array<{
    menuItemId: string;
    quantity: number;
    notes?: string;
  }>;
  customer?: {
    name?: string;
    phone?: string;
    email?: string;
  };
  channel?: "web" | "whatsapp" | "voice" | "assistant";
};
