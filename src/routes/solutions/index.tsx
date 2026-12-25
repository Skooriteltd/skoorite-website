import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "Six Skoorite practices: business automation, AI for defined tasks, customer and revenue operations, reporting, custom software, and adoption with the team that will run it.";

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
        lede="Six commercial practices, one standard: business outcomes before technology. Choose the problem. We will recommend the right mix of rules, intelligence and engineering."
      />
      <div className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8">
        <ol>
          {services.map((service) => (
            <li key={service.slug} className="border-t border-line">
              <Link
                to="/solutions/$slug"
                params={{ slug: service.slug }}
                className="group grid gap-4 py-8 sm:grid-cols-12 sm:items-center"
              >
                <span className="font-display text-2xl text-brass sm:col-span-1">{service.index}</span>
                <span className="sm:col-span-4">
                  <span className="font-display text-2xl text-ink group-hover:text-forest">{service.title}</span>
                </span>
                <span className="text-sm text-muted sm:col-span-6">{service.summary}</span>
                <span className="sm:col-span-1 sm:justify-self-end">
                  <ArrowRight className="size-5 text-ink transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="border-t border-line py-12">
          <Link to="/contact" className={btnSolid}>
            Find the right solution
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
