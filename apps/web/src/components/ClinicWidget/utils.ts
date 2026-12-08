// array of day keys in order from Sunday to Saturday
export const DAY_KEYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

// mapping of day keys to their labels
export const DAY_LABELS: Record<string, string> = {
  sunday: "Sunday",
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
};

// export format for phone numbers
export const formatPhone = (phone: string) =>
  phone
    .replace("+45", "")
    .replace(/(\d{2})(?=\d)/g, "$1 ")
    .trim();

// to minutes from "HH:MM" format
const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

// type for representing daily opening hours
type DayHours = {
  day: string | null;
  open: string | null;
  close: string | null;
};

// export function to check if the clinic is open now based on daily opening hours
export const isPhoneOpenNow = (phoneHours: DayHours[] | null | undefined) => {
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Europe/Copenhagen" }),
  );
  const today = DAY_KEYS[now.getDay()];
  const entry = phoneHours?.find((h) => h.day === today);
  if (!entry?.open || !entry?.close) return false;

  const current = now.getHours() * 60 + now.getMinutes();
  return current >= toMinutes(entry.open) && current <= toMinutes(entry.close);
};
