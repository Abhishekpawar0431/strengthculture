import { site } from "@/config/site";
import { addressIsComplete, geo, openingHoursSpecification, priceRange } from "@/lib/business";

/**
 * schema.org HealthClub data for search engines (local results, Maps).
 * Each property is added only once its value is filled in: placeholders are left out.
 */
export function StructuredData() {
  const c = site.contact;
  const a = c.address;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    "@id": `${site.url}/#gym`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/og-image.jpg`,
  };
  if (c.phone) data.telephone = c.phone;
  if (c.email) data.email = c.email;
  if (addressIsComplete) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: [a.street, a.area].filter(Boolean).join(", "),
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.pinCode.replace(/\s/g, ""),
      addressCountry: a.country,
    };
  }
  if (geo) data.geo = { "@type": "GeoCoordinates", latitude: geo.latitude, longitude: geo.longitude };
  if (openingHoursSpecification) data.openingHoursSpecification = openingHoursSpecification;
  if (priceRange) data.priceRange = priceRange;
  if (c.directionsUrl) data.hasMap = c.directionsUrl;
  const sameAs = site.social.map((s) => s.href).filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
