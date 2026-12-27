import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services, whatsappHref } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { ServiceCard } from "@/components/site/service-card";
import { btnGhost, btnLight, btnLine, btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "Six services from Skoorite: business process automation, AI agents, customer and revenue operations, business intelligence, custom software, and AI adoption.";

export const Route = createFileRoute("/solutions/")({
  head: () =>
    pageMeta("Skoorite solutions — automation, AI and custom software", description, "/solutions"),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <PageIntro
        kicker="Solutions"
        title="Practical systems for the work that slows you down."
        lede="Six focused services built around real operational bottlenecks. We choose the simplest technology that solves the problem and hand it over so your team owns it."
        actions={
          <>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={btnSolid}>
              Discuss your project
              <ArrowRight className="size-4" />
            </a>
            <Link to="/approach" className={btnGhost}>
              How we work
            </Link>
          </>
        }
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {services.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              headingLevel="h2"
              className="ring-line"
            />
          ))}
        </div>

        <section className="mt-16 rounded-3xl bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="kicker text-brass-bright">Not sure which service fits?</p>
              <h2 className="display-md mt-3 text-paper">
                Start with the bottleneck, not the category.
              </h2>
              <p className="mt-3 max-w-xl text-paper/80">
                Tell us which manual process costs you the most time. We will recommend whether it
                needs workflow automation, an AI step, or a focused custom tool.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={btnLight}>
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
