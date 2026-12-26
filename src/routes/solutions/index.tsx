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
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <div className="hidden grid-cols-12 gap-4 pb-3 text-xs font-semibold uppercase tracking-wider text-muted lg:grid">
          <span className="col-span-1">#</span>
          <span className="col-span-3">Service</span>
          <span className="col-span-4">What it solves</span>
          <span className="col-span-3">Typical first deliverable</span>
          <span className="col-span-1 text-right">Details</span>
        </div>
        <ol>
          {services.map((service) => (
            <li key={service.slug} className="border-t border-line">
              <Link
                to="/solutions/$slug"
                params={{ slug: service.slug }}
                className="group grid gap-4 py-8 lg:grid-cols-12 lg:items-start"
              >
                <span className="font-display text-2xl text-brass lg:col-span-1">{service.index}</span>
                <span className="lg:col-span-3">
                  <span className="block font-display text-2xl text-ink group-hover:text-forest">{service.title}</span>
                  <span className="mt-1 block text-xs font-medium uppercase tracking-wider text-forest">
                    {service.timeline}
                  </span>
                </span>
                <span className="text-sm leading-6 text-muted lg:col-span-4">{service.summary}</span>
                <span className="text-sm leading-6 text-ink-soft lg:col-span-3">{service.firstDeliverable}</span>
                <span className="lg:col-span-1 lg:justify-self-end">
                  <ArrowRight className="size-5 text-ink transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="border-t border-line py-12">
          <Link to="/contact" className={btnSolid}>
            Scope your project
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
