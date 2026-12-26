import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/site/product-grid";
import { PageIntro } from "@/components/site/chrome";
import { btnLight } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "Schoolplex for schools, Haulpad for small carriers, Virtuemint for a specific trade, and Sleet for printed QR codes. Four products from Skoorite.";

export const Route = createFileRoute("/products")({
  head: () => pageMeta("Skoorite products — Schoolplex, Haulpad, Virtuemint, Sleet", description, "/products"),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageIntro
        kicker="Products"
        title="Software built for specific industries."
        lede="Schoolplex runs a school term. Haulpad judges a load. Virtuemint fits a trade. Sleet keeps a printed code useful after the ink is dry. Open one. If it is the right shape, start there."
      />
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <ProductGrid />
        <section className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl bg-forest px-6 py-10 text-paper sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 className="font-display text-3xl">Need a platform of your own?</h2>
            <p className="mt-2 max-w-xl text-paper/80">
              These products come from the same engineering practice we bring to client work. If your sector is not on the list, we can still build the system.
            </p>
          </div>
          <Link to="/contact" search={{ need: "product-engineering" }} className={btnLight}>
            Discuss a product
            <ArrowRight className="size-4" />
          </Link>
        </section>
      </div>
    </>
  );
}
