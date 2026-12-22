export const locations = [
  "Chevayur",
  "Thondayad",
  "Malaparamba",
  "Nadakkavu",
  "West Hill",
  "Kakkodi",
  "Pantheerankavu",
  "Beach Road",
  "Mavoor Road",
] as const;
export const types = ["Independent house", "Apartment", "Villa"] as const;
export const site = {
  brand: "rentora",
  city: "Calicut",
  locale: "en-IN",
  phone: "",
  whatsapp: "",
  email: "",
  socials: [] as { name: string; url: string }[],
  video: "",
};
export const money = (amount: number) =>
  amount.toLocaleString(site.locale, {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
export const validPhone = (value: string) => /^\+[1-9]\d{9,14}$/.test(value);
