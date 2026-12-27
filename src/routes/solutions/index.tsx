import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services, whatsappHref } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { ServiceCard } from "@/components/site/service-card";
import { btnGhost, btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";
import { ConnectExpertCta } from "@/components/site/connect-expert-cta";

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

        <ConnectExpertCta className="mt-16" />
      </section>
    </>
  );
}
