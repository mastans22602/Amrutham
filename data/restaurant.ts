export const restaurant = {
  name: "Amrutham Indisches Restaurant",
  brand: "Amrutham",
  tagline: "The Nectar of Indian Cuisine",
  legalName: "Annapurna Foods UG",
  owner: {
    firstName: "Sai",
    lastName: "Pathapati",
  },
  address: {
    street: "Neustadtstraße 22",
    postalCode: "85368",
    city: "Moosburg an der Isar",
    country: {
      de: "Deutschland",
      en: "Germany",
    },
    countryCode: "DE",
  },
  geo: {
    lat: 48.4764582,
    lng: 11.9369786,
  },
  phoneDisplay: "+49 8761 7293654",
  phoneE164: "+4987617293654",
  email: "info@amrutham-indisch.de",
  website: "https://amrutham-indisch.de",
  orderOnlineUrl: "https://amrutham.order.app.hd.digital",
  reservationWidgetUrl:
    "https://reservation.dish.co/widget/hydra-7debcb48-c96e-466e-9f4e-d570c20aaa9b",
  menuPdfPath: "/brand/Menu-Amrutham.pdf",
  logoPath: "/brand/amrutham-logo.png",
  register: {
    court: "Amtsgericht München",
    number: "312958",
    localTaxNumber: "312958",
  },
} as const;

export type Restaurant = typeof restaurant;
