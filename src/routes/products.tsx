import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { whatsappHref } from "@/data/content";
import { ProductGrid } from "@/components/site/product-grid";
import { PageIntro } from "@/components/site/chrome";
import { btnGhost, btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";
import { ConnectExpertCta } from "@/components/site/connect-expert-cta";

const description =
  "Four software platforms built by Skoorite: Schoolplex for schools, Haulpad for US trucking carriers, Virtuemint for specialist trades, and Sleet for dynamic QR operations.";

export const Route = createFileRoute("/products")({
  head: () => pageMeta("Skoorite products — Schoolplex, Haulpad, Virtuemint and Sleet", description, "/products"),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageIntro
        kicker="Products"
        title="Focused software platforms built for specific industries."
        lede="Alongside bespoke client systems, Skoorite builds and operates four dedicated platforms for schools, trucking carriers, specialist trades, and dynamic QR campaigns."
        actions={
          <>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={btnSolid}
            >
              Discuss a product
              <ArrowRight className="size-4" />
            </a>
            <Link to="/solutions" className={btnGhost}>
              Explore custom services
            </Link>
          </>
        }
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <ProductGrid />

        <ConnectExpertCta className="mt-16" />
      </section>
    </>
  );
}
