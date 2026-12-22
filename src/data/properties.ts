import { locations, types } from "@/config";
export interface Property {
  id: string;
  slug: string;
  referenceId: string;
  title: string;
  description: string;
  propertyType: (typeof types)[number];
  location: (typeof locations)[number];
  monthlyRent: number;
  securityDeposit: number;
  bedrooms: number;
  bathrooms: number;
  builtUpArea: number;
  furnishingStatus: "Furnished" | "Semi-furnished" | "Unfurnished";
  parking: boolean;
  amenities: string[];
  images: string[];
  tenantPreferences?: string;
  availableFrom: string;
  availabilityStatus: "Available" | "Upcoming";
  isFeatured: boolean;
  createdAt: string;
  mapLink?: string;
}
const samples = [
  [
    "Courtyard House",
    0,
    0,
    25000,
    3,
    1650,
    4,
    "A shaded veranda opens onto a private garden.",
  ],
  [
    "The Balcony Residence",
    1,
    1,
    18000,
    2,
    1040,
    5,
    "A bright corner flat with an open living and dining area.",
  ],
  [
    "Palm Grove Villa",
    2,
    2,
    42000,
    4,
    2450,
    2,
    "A family villa with a sheltered terrace and private drive.",
  ],
  [
    "West Hill Cottage",
    4,
    0,
    21000,
    2,
    1350,
    0,
    "A tiled roof and a quiet porch frame this compact home.",
  ],
  [
    "Seabreeze Heights",
    7,
    1,
    35000,
    3,
    1720,
    1,
    "A spacious apartment with a west-facing balcony.",
  ],
  [
    "Garden Lane House",
    5,
    0,
    14000,
    2,
    950,
    0,
    "A small garden borders the front porch.",
  ],
  [
    "City Studio",
    8,
    1,
    11500,
    1,
    620,
    3,
    "A compact flat with a separate bedroom.",
  ],
  [
    "Banyan Villa",
    6,
    2,
    32000,
    3,
    2000,
    2,
    "An open courtyard brings daylight into both floors.",
  ],
  [
    "North Park Flats",
    3,
    1,
    22000,
    2,
    1180,
    1,
    "A light-filled apartment with two balconies.",
  ],
  [
    "Coconut Lane",
    0,
    2,
    48000,
    4,
    2800,
    2,
    "A generous family home with a garden terrace.",
  ],
  [
    "Hillview Terrace",
    4,
    1,
    16000,
    2,
    910,
    5,
    "A simple flat with a covered utility area.",
  ],
  [
    "Orchid House",
    1,
    0,
    27000,
    3,
    1600,
    4,
    "A calm residential retreat with a study upstairs.",
  ],
  [
    "Green Court",
    2,
    1,
    19500,
    2,
    1100,
    1,
    "A garden-facing flat with an airy lounge.",
  ],
  [
    "Tile House",
    3,
    0,
    23000,
    3,
    1450,
    0,
    "A traditional home with a shaded sit-out.",
  ],
  [
    "Riverbend Villa",
    5,
    2,
    30000,
    3,
    1950,
    2,
    "A detached home with space for outdoor dining.",
  ],
] as const;
export const mockProperties: Property[] = samples.map(
  (
    [title, l, t, monthlyRent, bedrooms, builtUpArea, image, description],
    i,
  ) => {
    const upcoming = i % 5 === 2;
    return {
      title,
      description,
      id: String(i + 1),
      slug: title.toLowerCase().replaceAll(" ", "-"),
      referenceId: "RC-" + String(i + 1).padStart(3, "0"),
      location: locations[l],
      propertyType: types[t],
      monthlyRent,
      securityDeposit: monthlyRent * 3,
      bedrooms,
      bathrooms: bedrooms,
      builtUpArea,
      furnishingStatus: (
        ["Semi-furnished", "Furnished", "Unfurnished"] as const
      )[i % 3],
      parking: bedrooms > 1,
      amenities: t === 1 ? ["Lift", "Balcony"] : ["Garden", "Terrace"],
      images: ["/" + image + ".webp", "/8.webp"],
      availabilityStatus: upcoming ? "Upcoming" : "Available",
      availableFrom: upcoming ? "2027-02-01" : "2026-12-01",
      isFeatured: i < 4,
      createdAt: "2026-11-" + String(10 + i),
    };
  },
);
