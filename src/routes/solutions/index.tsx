import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "Six services from Skoorite: business process automation, AI agents, customer and revenue operations, business intelligence, custom software, and AI adoption.";

export const Route = createFileRoute("/solutions/")({
  head: () => pageMeta("Skoorite solutions — automation, AI and custom software", description, "/solutions"),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <PageIntro
        kicker="Solutions"
        title="Practical systems for the work that slows you down."
        lede="Six services. We start with the business or personal workflow problem and choose the simplest technology that solves it."
      />
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.slug}
              className="flex flex-col overflow-hidden rounded-3xl border border-line bg-card"
            >
              <Link
                to="/solutions/$slug"
                params={{ slug: service.slug }}
                className="group block aspect-[16/9] overflow-hidden bg-paper-2"
              >
                <img
                  src={service.image.src}
                  alt={service.image.alt}
                  width={service.image.width}
                  height={service.image.height}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-2xl text-brass">{service.index}</span>
                  <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-forest">{service.shortTimeline}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl text-ink">
                  <Link to="/solutions/$slug" params={{ slug: service.slug }} className="hover:text-forest">
                    {service.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">{service.summary}</p>
                <p className="mt-4 flex-1 border-t border-line pt-4 text-sm text-ink-soft">
                  <span className="font-semibold text-ink">Typical first deliverable: </span>
                  {service.firstDeliverable}
                </p>
                <Link
                  to="/solutions/$slug"
                  params={{ slug: service.slug }}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-forest hover:underline"
                >
                  View {service.nav.toLowerCase()}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-10">
          <Link to="/contact" className={btnSolid}>
            Scope your project
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
