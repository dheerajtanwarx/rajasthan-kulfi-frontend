import { site } from "@/lib/site";

/** Schema.org LocalBusiness / FoodEstablishment structured data. */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "IceCreamShop",
    name: site.name,
    image: `${site.url}/opengraph-image`,
    "@id": site.url,
    url: site.url,
    telephone: site.phones[0],
    priceRange: "₹₹",
    servesCuisine: ["Indian", "Desserts", "Kulfi", "Faluda"],
    foundingDate: String(site.established),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.city,
      addressRegion: site.state,
      postalCode: "132001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 29.6857,
      longitude: 76.9905,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday",
        "Friday", "Saturday", "Sunday",
      ],
      opens: "11:00",
      closes: "23:00",
    },
    sameAs: [site.socials.instagram, site.socials.facebook],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
