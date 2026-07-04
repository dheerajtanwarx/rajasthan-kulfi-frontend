/**
 * Central brand & contact configuration for Rajasthan Kulfi Bhandar.
 * Edit these values to update the whole site.
 */
export const site = {
  name: "Rajasthan Kulfi Bhandar",
  shortName: "RKB",
  tagline: "Royal taste of Rajasthan in every scoop",
  established: 1965, // 60+ years of handmade kulfi
  description:
    "Rajasthan Kulfi Bhandar — 60 years of handmade kulfi, faluda, rabdi and milk shakes in Karnal, Haryana. Pure dairy, slow-cooked the traditional way. Order fresh on WhatsApp.",
  city: "Karnal",
  state: "Haryana",
  country: "India",

  // Contact
  phones: ["+91 98123 45678", "+91 98765 43210"],
  whatsapp:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919812345678", // digits only, intl format
  email: "hello@rajasthankulfi.com",
  address: {
    line1: "Kunjpura Road, Near Sector 13",
    line2: "Karnal, Haryana 132001",
    full: "Kunjpura Road, Near Sector 13, Karnal, Haryana 132001, India",
    mapsQuery: "Rajasthan+Kulfi+Bhandar+Karnal+Haryana",
    // Public embed of the area (Karnal). Replace with the exact place embed when available.
    mapsEmbed:
      "https://www.google.com/maps?q=Karnal,+Haryana+132001&output=embed",
  },
  hours: "Open daily · 11:00 AM – 11:00 PM",

  socials: {
    instagram: "https://instagram.com/rajasthankulfibhandar",
    facebook: "https://facebook.com/rajasthankulfibhandar",
  },

  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/story" },
  { label: "Bulk Orders", href: "/bulk-orders" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;
