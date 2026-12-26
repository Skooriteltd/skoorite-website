import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { whatsappHref } from "@/data/content";
import { ProductGrid } from "@/components/site/product-grid";
import { PageIntro } from "@/components/site/chrome";
import { btnGhost, btnLight, btnLine, btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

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

        <section className="mt-16 rounded-3xl bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="kicker text-brass-bright">Custom software</p>
              <h2 className="display-md mt-3 text-paper">Need a platform tailored to your own operation?</h2>
              <p className="mt-3 max-w-xl text-paper/80">
                The same engineering team behind these products builds custom portals, internal tools, and workflow
                systems for businesses and founders.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={btnLight}
              >
                Discuss your project
                <ArrowRight className="size-4" />
              </a>
              <Link to="/contact" className={btnLine}>
                Send a project brief
              </Link>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}
