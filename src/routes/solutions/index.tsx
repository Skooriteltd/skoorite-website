import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { services, whatsappHref } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnGhost, btnLight, btnLine, btnSolid } from "@/components/site/buttons";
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
        lede="Six focused services built around real operational bottlenecks. We choose the simplest technology that solves the problem and hand it over so your team owns it."
        actions={
          <>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={btnSolid}
            >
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
            <article
              key={service.slug}
              className="flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition-colors hover:border-forest/30"
            >
              <Link
                to="/solutions/$slug"
                params={{ slug: service.slug }}
                className="group block aspect-[16/10] overflow-hidden bg-ink"
              >
                <img
                  src={service.image.src}
                  alt={service.image.alt}
                  width={service.image.width}
                  height={service.image.height}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-2xl text-brass">{service.index}</span>
                  <span className="whitespace-nowrap rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
                    {service.shortTimeline}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
                  <Link to="/solutions/$slug" params={{ slug: service.slug }} className="hover:text-forest">
                    {service.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">{service.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-ink-soft">
                  {service.points.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-forest" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-2xl bg-paper px-4 py-3 text-xs leading-5 text-ink-soft">
                  <span className="font-semibold text-ink">First deliverable: </span>
                  {service.firstDeliverable}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                  <Link
                    to="/solutions/$slug"
                    params={{ slug: service.slug }}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline"
                  >
                    Explore service
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    to="/contact"
                    search={{ service: service.slug }}
                    className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink"
                  >
                    Request scope
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-16 rounded-3xl bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="kicker text-brass-bright">Not sure which service fits?</p>
              <h2 className="display-md mt-3 text-paper">Start with the bottleneck, not the category.</h2>
              <p className="mt-3 max-w-xl text-paper/80">
                Tell us which manual process costs you the most time. We will recommend whether it needs workflow
                automation, an AI step, or a focused custom tool.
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
