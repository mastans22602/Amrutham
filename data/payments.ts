export const paymentMethods = [
  { id: "cash", name: { de: "Barzahlung", en: "Cash" } },
  {
    id: "contactless",
    name: { de: "Kontaktloses Bezahlen", en: "Contactless payment" },
  },
  { id: "mastercard", name: { de: "Mastercard", en: "Mastercard" } },
  { id: "paypal", name: { de: "PayPal", en: "PayPal" } },
  { id: "visa", name: { de: "VISA", en: "VISA" } },
  { id: "maestro", name: { de: "Maestro", en: "Maestro" } },
  { id: "ec-card", name: { de: "EC-Karte", en: "EC Card" } },
] as const;
