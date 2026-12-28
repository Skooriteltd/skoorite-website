import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/content";
import { btnGhost, btnSolid } from "@/components/site/buttons";
import { cn } from "@/lib/cn";

/**
 * One tightly crafted two-sentence overview per product, grounded strictly in
 * the product facts in src/data/content.ts. Each pairs operational control with
 * the insight the product gives its operator. No invented claims or metrics.
 * Detailed modules, pricing, and capability lists live on /products/$slug.
 */
const overviews: Record<string, string> = {
  schoolplex:
    "Schoolplex gives schools one place to run result processing, fee tracking, and CBT for the term they are in, without asking staff to learn a whole system in one week. Results are released only after review, fees stay visible as they are paid, and a school starts with the module hurting most this term.",
  haulpad:
    "Haulpad is load-profitability software for independent carriers of about three to ten trucks, who still run on rate confirmations, WhatsApp, and spreadsheets. It puts fuel, deadhead, and driver pay in front of the accept button, so the decision to take, negotiate, or reject a load is made with the numbers in view.",
  virtuemint:
    "Virtuemint gives one trade a public site people can find and the operating workflow that trade actually uses, on one platform. Dental, legal, hospitality, auto, and realty operators each get their own vocabulary and workflow, with reporting drawn from their own authorised records.",
  sleet:
    "Sleet is dynamic QR infrastructure for codes on paper, packaging, and physical placements, keeping the printed symbol separate from its destination. Campaigns, routing rules, and links can change long after cartons leave the warehouse, and yield is measured against the placements actually put into the world.",
};

export function ProductsCatalog() {
  return (
    <div className="space-y-6 sm:space-y-8 lg:space-y-10">
      {products.map((product, index) => {
        const flipDesktop = index % 2 === 1;

        return (
          <article
            key={product.slug}
            id={product.slug}
            aria-labelledby={`product-heading-${product.slug}`}
            className="group scroll-mt-24 overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-[0_24px_60px_-36px_rgb(26_16_34_/_0.26)] transition-shadow duration-300 hover:shadow-[0_32px_72px_-34px_rgb(51_0_103_/_0.22)] lg:grid lg:grid-cols-12"
          >
            {/* Featured image stage: always first on mobile/tablet; alternates left/right on desktop */}
            <div
              className={cn(
                "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#231034] via-[#1a1022] to-[#120a19] p-5 sm:p-8 lg:col-span-7 lg:p-10 xl:p-12",
                flipDesktop && "lg:order-2",
              )}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:44px_44px]"
              />
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute size-72 rounded-full bg-forest/35 blur-3xl",
                  flipDesktop ? "-bottom-24 -left-20" : "-right-20 -top-24",
                )}
              />

              <Link
                to="/products/$slug"
                params={{ slug: product.slug }}
                aria-label={`Explore ${product.name}`}
                tabIndex={-1}
                className="relative block w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-bright"
              >
                <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-paper shadow-[0_28px_70px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/15 transition-transform duration-500 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                  <img
                    src={product.image.src}
                    alt={product.image.alt}
                    width={product.image.width}
                    height={product.image.height}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.018] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              </Link>
            </div>

            {/* Content column: name, overview, CTA */}
            <div
              className={cn(
                "flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-9 xl:p-10",
                flipDesktop && "lg:order-1",
              )}
            >
              <h2
                id={`product-heading-${product.slug}`}
                className="font-display text-3xl leading-[1.06] tracking-[-0.025em] text-ink sm:text-[2.25rem]"
              >
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  className="transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  {product.name}
                </Link>
              </h2>
              <p className="mt-4 text-[0.975rem] leading-7 text-muted sm:text-base sm:leading-[1.75]">
                {overviews[product.slug] ?? product.lede}
              </p>

              {/* Right reserve on phones keeps the wrapped/inline CTAs clear of the floating WhatsApp widget */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5 max-sm:pr-14">
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  className={cn(btnSolid, "px-4 text-sm")}
                >
                  Explore {product.name}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  search={{ product: product.slug }}
                  className={cn(btnGhost, "px-4 text-sm")}
                >
                  Request a demo
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
