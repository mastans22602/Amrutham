export const openingHours = {
  timezone: "Europe/Berlin",
  schedule: {
    monday: [
      { open: "11:00", close: "14:00" },
      { open: "17:00", close: "22:00" },
    ],
    tuesday: [{ open: "17:00", close: "22:00" }],
    wednesday: [
      { open: "11:00", close: "14:00" },
      { open: "17:00", close: "22:00" },
    ],
    thursday: [
      { open: "11:00", close: "14:00" },
      { open: "17:00", close: "22:00" },
    ],
    friday: [
      { open: "11:00", close: "14:00" },
      { open: "17:00", close: "22:00" },
    ],
    saturday: [{ open: "12:00", close: "22:00" }],
    sunday: [{ open: "12:00", close: "22:00" }],
  },
} as const;

export type DayKey = keyof typeof openingHours.schedule;
