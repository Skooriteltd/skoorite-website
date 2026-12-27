import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight } from "lucide-react";
import { products } from "@/data/content";
import { JsonLd } from "@/components/site/chrome";
import { ProductsCatalog } from "@/components/site/products-catalog";
import { ConnectExpertCta } from "@/components/site/connect-expert-cta";
import { absoluteUrl, organizationId, pageMeta } from "@/lib/seo";

const description =
  "Four software platforms built by Skoorite: Schoolplex for schools, Haulpad for US trucking carriers, Virtuemint for specialist trades, and Sleet for dynamic QR operations.";

export const Route = createFileRoute("/products")({
  head: () =>
    pageMeta(
      "Skoorite products — Schoolplex, Haulpad, Virtuemint and Sleet",
      description,
      "/products",
    ),
  component: ProductsPage,
});

const pad = (index: number) => String(index + 1).padStart(2, "0");

function ProductsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Skoorite Products",
          description,
          url: absoluteUrl("/products"),
          isPartOf: { "@id": organizationId },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: products.length,
            itemListElement: products.map((product, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "SoftwareApplication",
                name: product.name,
                applicationCategory: "BusinessApplication",
                description: product.summary,
                url: absoluteUrl(`/products/${product.slug}`),
                creator: { "@id": organizationId },
              },
            })),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Skoorite", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl("/products") },
          ],
        }}
      />

      <header className="relative overflow-hidden bg-paper">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-10 pb-8 sm:px-8 sm:pt-12 sm:pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <p className="kicker text-forest">Products</p>
            <span aria-hidden="true" className="h-3.5 w-px bg-line" />
            <span className="text-xs font-semibold tracking-[0.12em] uppercase text-muted">
              04 Operational Platforms
            </span>
          </div>

          <h1 className="display-lg mt-3.5 max-w-3xl text-ink">
            Intelligent software built for how teams actually work.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft sm:text-lg sm:leading-8">
            Four focused platforms engineered and operated by Skoorite—pairing workflow automation
            with operational intelligence for schools, carriers, specialist trades, and physical
            campaigns.
          </p>
        </div>
      </header>

      {/* Deep-plum anchor bar: on-page quick-jump navigation, flush between hero and catalog */}
      <nav
        aria-label="Jump to product"
        className="w-full border-y border-white/10 bg-[#22102E]"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-5 py-3.5 sm:gap-6 sm:px-8">
          <p
            aria-hidden="true"
            className="hidden shrink-0 items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60 md:flex"
          >
            <span>Platforms</span>
            <span className="h-4 w-px bg-white/15" />
          </p>
          <ul className="no-scrollbar -mx-5 flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {products.map((product, index) => (
              <li key={product.slug} className="shrink-0">
                <a
                  href={`#${product.slug}`}
                  className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-[border-color,background-color] duration-150 hover:border-white/30 hover:bg-white/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B36A]"
                >
                  <span className="text-xs font-semibold tabular-nums text-[#D8B36A]">
                    {pad(index)}
                  </span>
                  <span>{product.name}</span>
                  <ArrowDownRight
                    className="size-3.5 text-white/55 transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#D8B36A]"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="mx-auto w-full max-w-6xl px-5 pt-8 pb-10 sm:px-8 sm:pt-10 sm:pb-14 lg:pb-16">
        <ProductsCatalog />

        <ConnectExpertCta className="mt-16 sm:mt-20" />
      </section>
    </>
  );
}
