import { company, products, services } from "@/data/content";

function resolveSiteOrigin() {
  const fromVite =
    typeof import.meta !== "undefined" &&
    typeof import.meta.env !== "undefined" &&
    typeof import.meta.env.VITE_SITE_URL === "string"
      ? import.meta.env.VITE_SITE_URL
      : "";
  const fromProcess =
    typeof process !== "undefined" && process.env && typeof process.env.SITE_URL === "string"
      ? process.env.SITE_URL
      : "";
  const raw = (fromVite || fromProcess || "https://skoorite.vercel.app").trim();
  return raw.replace(/\/+$/, "");
}

export const siteOrigin = resolveSiteOrigin();
export const organizationId = `${siteOrigin}/#organization`;

export function absoluteUrl(path: string) {
  if (path === "/") return `${siteOrigin}/`;
  return `${siteOrigin}${path.startsWith("/") ? path : `/${path}`}`;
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
      { property: "og:image:alt", content: "SkOORite — Automation, AI and custom software · Lagos" },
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
  "@id": organizationId,
  name: "Skoorite",
  legalName: company.legal,
  alternateName: "SkOORite",
  url: `${siteOrigin}/`,
  logo: `${siteOrigin}/favicon.svg`,
  image: `${siteOrigin}/og.jpg`,
  description:
    "Skoorite Limited designs workflow automation, applied AI, and custom software for businesses and individuals across Nigeria, Africa, and international markets.",
  slogan: company.tagline,
  email: company.email,
  telephone: ["+2348144676666", "+2348155969820"],
  identifier: company.rc,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  areaServed: ["Nigeria", "Africa", "International"],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+2348144676666",
    email: company.email,
    contactType: "customer service",
    availableLanguage: ["English"],
  },
  knowsAbout: [
    "Business process automation",
    "Workflow automation for businesses and individuals",
    "AI agents for defined business tasks",
    "Customer and revenue operations",
    "Business intelligence",
    "Custom software and product engineering",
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
