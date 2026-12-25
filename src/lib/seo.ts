import { company, products, services } from "@/data/content";

export const siteOrigin = "https://www.skoorite.com";

export function absoluteUrl(path: string) {
  if (path === "/") return `${siteOrigin}/`;
  return `${siteOrigin}${path}`;
}

export function pageMeta(title: string, description: string, path: string) {
  const url = absoluteUrl(path);
  const image = `${siteOrigin}/og.jpg`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: "SkOORite. Better systems. Better business." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteOrigin}/#organization`,
  name: "Skoorite",
  legalName: company.legal,
  alternateName: "SkOORite",
  url: `${siteOrigin}/`,
  logo: `${siteOrigin}/favicon.svg`,
  image: `${siteOrigin}/og.jpg`,
  description:
    "Skoorite Limited designs business automation, applied AI and custom software. Slogan: Better systems. Better business.",
  slogan: company.tagline,
  email: company.email,
  telephone: ["+2348144676666", "+2348155969820"],
  identifier: company.rc,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  areaServed: ["Nigeria", "Africa"],
  knowsAbout: [
    "Business process automation",
    "AI agents for defined business tasks",
    "Customer and revenue operations",
    "Business intelligence",
    "Custom software",
    "Schoolplex",
    "Haulpad",
    "Virtuemint",
    "Sleet",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Skoorite products and services",
    itemListElement: [
      ...products.map((product) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: product.name,
          description: product.summary,
          url: absoluteUrl(`/products/${product.slug}`),
        },
      })),
      ...services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: absoluteUrl(`/solutions/${service.slug}`),
        },
      })),
    ],
  },
};
